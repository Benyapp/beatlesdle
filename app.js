{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const pad = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };
const dayNum = () => { const [y,m,d] = today().split('-').map(Number); return Math.round((Date.UTC(y,m-1,d) - Date.UTC(2026,11,15)) / 864e5) + 1; };
const hash = s => { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return h >>> 0; };
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
let toastT;
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1800); };
const copy = async text => { try { await navigator.clipboard.writeText(text); toast('Copiado. ¡Pégalo donde quieras!'); } catch (e) { toast('No se pudo copiar'); } };

/* ---------- datos ---------- */
const MEM = { J: 'John', P: 'Paul', G: 'George', R: 'Ringo', C: 'Cover' };
const lines = s => s.trim().split('\n').map(l => l.split('|'));
const SONGS = lines(SONG_DATA).map(([name, a, y, v, w], id) => ({ id, name, album: ALBUMS[a], year: +y, voc: [...v], wri: [...w] }));
const CONCERTS = lines(CONCERT_DATA).map(([name, city, country, cont, y, venue, fact], id) => ({ id, name, city, country, cont, year: +y, venue, fact }));
const FULL = { J: 'John Lennon', P: 'Paul McCartney', G: 'George Harrison', R: 'Ringo Starr' };
const SOLO = lines(SOLO_DATA).map(([name, artist, proj, album, y], id) => ({ id, name, artist, proj, album, year: +y }));
let soloArtist = 'all';
const era = y => y <= 1962 ? 'Inicios' : y <= 1964 ? 'Beatlemanía' : y <= 1966 ? 'Últimas giras' : 'Era de estudio';

/* ---------- comparaciones ---------- */
const eq = (a, b) => ({ cls: a === b ? 'ok' : 'bad' });
const sets = (a, b) => {
  const same = a.length === b.length && a.every(x => b.includes(x));
  return { cls: same ? 'ok' : a.some(x => b.includes(x)) ? 'part' : 'bad' };
};
const num = (g, t) => ({ cls: g === t ? 'ok' : Math.abs(g - t) <= 1 ? 'part' : 'bad', arrow: g === t ? '' : t > g ? ' ↑' : ' ↓' });
const alb = a => ALBUM_NOTES[a] ? `${a}, ${ALBUM_NOTES[a]}` : a;
const mask = n => n.replace(/[A-Za-z0-9]+/g, w => w[0] + '•'.repeat(w.length - 1));
const INITIALS = { label: 'Iniciales', text: t => `El título se ve así: ${mask(t.name)}` };
const names = a => a.map(x => MEM[x]).join(', ');
const EMO = { ok: '🟩', part: '🟨', bad: '🟥' };

const GAMES = {
  song: {
    title: 'Canción',
    q: '¿Cuál es la canción de hoy?',
    all: SONGS,
    place: 'Escribe una canción…',
    sub: s => `${alb(s.album)} · ${s.year}`,
    cols: [
      { h: 'Álbum', show: s => alb(s.album), cmp: (g, t) => eq(g.album, t.album) },
      { h: 'Año', show: s => s.year, cmp: (g, t) => num(g.year, t.year) },
      { h: 'Voz principal', show: s => names(s.voc), cmp: (g, t) => sets(g.voc, t.voc) },
      { h: 'Compositor', show: s => names(s.wri), cmp: (g, t) => sets(g.wri, t.wri) }
    ],
    hints: [
      { at: 3, label: 'Cantidad de palabras', text: t => `El título tiene ${t.name.split(/\s+/).length} palabra(s).` },
      { at: 5, label: 'Primera letra', text: t => `Empieza con "${t.name.replace(/^(The|A)\s/, '')[0]}" (sin contar "The" o "A").` },
      { at: 8, ...INITIALS }
    ],
    extra: t => {
      const q = encodeURIComponent(t.name + ' The Beatles');
      return `<p>${esc(alb(t.album))} · ${t.year} · voz: ${esc(names(t.voc))}</p>
        <p>Escúchala: <a href="https://open.spotify.com/search/${q}" target="_blank" rel="noopener">Spotify</a> · <a href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">YouTube</a></p>`;
    }
  },
  concert: {
    title: 'Concierto',
    q: '¿Cuál es el concierto o presentación de hoy?',
    all: CONCERTS,
    place: 'Escribe un lugar o ciudad…',
    sub: c => `${c.city} · ${c.year}`,
    cols: [
      { h: 'Año', show: c => c.year, cmp: (g, t) => num(g.year, t.year) },
      { h: 'País', show: c => c.country, cmp: (g, t) => eq(g.country, t.country) },
      { h: 'Continente', show: c => c.cont, cmp: (g, t) => eq(g.cont, t.cont) },
      { h: 'Recinto', show: c => c.venue, cmp: (g, t) => eq(g.venue, t.venue) },
      { h: 'Etapa', show: c => era(c.year), cmp: (g, t) => eq(era(g.year), era(t.year)) }
    ],
    hints: [
      { at: 3, label: 'Ciudad', text: t => `Fue en ${t.city}.` },
      { at: 6, label: 'Dato histórico', text: t => t.fact }
    ],
    extra: t => `<p>${esc(t.city)}, ${esc(t.country)} · ${t.year}</p><p>${esc(t.fact)}</p>`
  },
  solo: {
    title: 'Canción',
    all: SOLO,
    pool: () => soloArtist === 'all' ? SOLO : SOLO.filter(s => s.artist === soloArtist),
    variant: () => soloArtist,
    q: () => soloArtist === 'all' ? '¿Cuál es la canción solista de hoy? Puede ser de cualquiera de los cuatro.' : `¿Cuál es la canción de ${FULL[soloArtist]} de hoy?`,
    place: 'Escribe una canción…',
    sub: s => `${FULL[s.artist]} · ${s.album} · ${s.year}`,
    cols: [
      { h: 'Artista', show: s => FULL[s.artist], cmp: (g, t) => eq(g.artist, t.artist), mixOnly: true },
      { h: 'Proyecto', show: s => s.proj, cmp: (g, t) => eq(g.proj, t.proj) },
      { h: 'Álbum', show: s => s.album, cmp: (g, t) => eq(g.album, t.album) },
      { h: 'Año', show: s => s.year, cmp: (g, t) => num(g.year, t.year) }
    ],
    hints: [
      { at: 3, label: 'Cantidad de palabras', text: t => `El título tiene ${t.name.split(/\s+/).length} palabra(s).` },
      { at: 5, label: 'Primera letra', text: t => `Empieza con "${t.name.replace(/^(The|A)\s/, '').replace(/^[^A-Za-z0-9]+/, '')[0]}".` },
      { at: 8, ...INITIALS }
    ],
    extra: t => {
      const q = encodeURIComponent(t.name + ' ' + FULL[t.artist]);
      return `<p>${esc(FULL[t.artist])}${t.proj !== 'Solista' ? ` (${esc(t.proj)})` : ''} · ${esc(t.album)} · ${t.year}</p>
        <p>Escúchala: <a href="https://open.spotify.com/search/${q}" target="_blank" rel="noopener">Spotify</a> · <a href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">YouTube</a></p>`;
    }
  }
};
const SEG = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter() : null;
const emojiParts = s => SEG ? [...SEG.segment(s)].map(x => x.segment) : Array.from(s);
const EMOJI_POOL = SONGS.filter(s => EMOJI[s.name]);
GAMES.emoji = {
  title: 'Canción',
  all: SONGS,
  pool: () => EMOJI_POOL,
  search: () => SONGS,
  q: '¿Qué canción de los Beatles es esta?',
  clue: t => EMOJI[t.name],
  place: 'Escribe una canción…',
  sub: GAMES.song.sub,
  cols: [],
  hints: [
    { at: 4, label: 'Álbum', text: t => `Es de ${alb(t.album)} (${t.year}).` },
    { at: 6, label: 'Primera letra', text: GAMES.song.hints[1].text },
    { at: 8, ...INITIALS }
  ],
  extra: GAMES.song.extra
};
const poolOf = G => G.pool ? G.pool() : G.all;
const varOf = G => G.variant ? G.variant() : '';
const colsOf = G => G.cols.filter(c => !c.mixOnly || varOf(G) === 'all');
const qOf = G => typeof G.q === 'function' ? G.q() : G.q;

/* ---------- juego de adivinar (canción / concierto) ---------- */
const modes = { song: 'daily', concert: 'daily', solo: 'daily', emoji: 'daily', ladder: 'daily' };
const free = {};
const resetFree = key => { for (const k in free) if (k.startsWith(key)) free[k] = null; };
const TAB_NAMES = { song: 'Canción', concert: 'Concierto', solo: 'Solistas', emoji: 'Emoji', ladder: 'De palabra a Beatle' };

/* ---------- estadísticas ---------- */
const STAT_KEY = 'bdle:v1:stats';
const STAT_LABELS = { song: 'Canción', concert: 'Concierto', emoji: 'Emoji', 'solo-all': 'Solistas · los cuatro', 'solo-J': 'Solistas · John', 'solo-P': 'Solistas · Paul', 'solo-G': 'Solistas · George', 'solo-R': 'Solistas · Ringo', ladder: 'De palabra a Beatle' };
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };
function record(sk, won, score) {
  const all = store.get(STAT_KEY) || {};
  const s = all[sk] || { played: 0, wins: 0, streak: 0, best: 0, last: '', lastWin: '', dist: {} };
  if (s.last === today()) return;
  s.played++; s.last = today();
  if (won) {
    s.wins++;
    s.streak = s.lastWin === yesterday() ? s.streak + 1 : 1;
    s.best = Math.max(s.best, s.streak);
    s.lastWin = today();
    s.dist[score] = (s.dist[score] || 0) + 1;
  } else s.streak = 0;
  all[sk] = s; store.set(STAT_KEY, all);
}
function showStats(focus) {
  const all = store.get(STAT_KEY) || {};
  const keys = Object.keys(STAT_LABELS).filter(k => all[k]);
  const card = k => {
    const s = all[k], ent = Object.entries(s.dist).map(([n, c]) => [+n, c]).sort((a, b) => a[0] - b[0]);
    const max = Math.max(1, ...ent.map(e => e[1]));
    const avg = s.wins ? (ent.reduce((a, [n, c]) => a + n * c, 0) / s.wins).toFixed(1) : '–';
    const unit = k === 'ladder' ? 'pasos extra' : 'intentos';
    return `<section class="st${k === focus ? ' focus' : ''}"><h3>${esc(STAT_LABELS[k])}</h3>
      <div class="nums"><div><b>${s.played}</b>jugados</div><div><b>${s.wins}</b>ganados</div><div><b>${s.lastWin === today() || s.lastWin === yesterday() ? s.streak : 0}</b>racha</div><div><b>${s.best}</b>mejor racha</div><div><b>${avg}</b>promedio</div></div>
      ${ent.length ? `<p class="muted">Ganados según ${unit}</p>${ent.map(([n, c]) => `<div class="dist"><span>${n}</span><i style="width:${Math.max(8, c / max * 100)}%">${c}</i></div>`).join('')}` : ''}</section>`;
  };
  $('#statsBody').innerHTML = keys.length ? keys.map(card).join('') : '<p>Todavía no hay partidas diarias terminadas. ¡Juega el reto de hoy!</p>';
  $('#stats').showModal();
}

function guessState(key) {
  const G = GAMES[key], pool = poolOf(G), v = varOf(G);
  if (modes[key] === 'free') {
    const fk = key + v;
    if (!free[fk]) free[fk] = { ans: pool[Math.floor(Math.random() * pool.length)].id, guesses: [], hints: [] };
    return free[fk];
  }
  const sk = `bdle:v1:${key}${v ? '-' + v : ''}:${today()}`;
  let st = store.get(sk);
  if (!st) {
    const r = rng(hash(today() + key + v));
    st = { ans: pool[Math.floor(r() * pool.length)].id, guesses: [], hints: [] };
  }
  st.save = () => store.set(sk, { ans: st.ans, guesses: st.guesses, hints: st.hints });
  return st;
}

function segHTML(key) {
  return `<div class="seg" role="group" aria-label="Modo">
    <button data-mode="daily" aria-pressed="${modes[key] === 'daily'}">Diario #${dayNum()}</button>
    <button data-mode="free" aria-pressed="${modes[key] === 'free'}">Libre</button></div>`;
}

function renderGuess(key, fresh) {
  const G = GAMES[key], st = guessState(key), ans = G.all[st.ans];
  const won = st.guesses.includes(st.ans);
  const cols = colsOf(G), n = cols.length;
  const rows = st.guesses.slice().reverse().map((id, i) => {
    const g = G.all[id];
    return `<div class="row${i === 0 && fresh ? ' new' : ''}" style="--n:${n}">
      <div class="cell name ${id === st.ans ? 'ok' : 'bad'}">${esc(g.name)}</div>
      ${cols.map(c => { const r = c.cmp(g, ans); return `<div class="cell ${r.cls}">${esc(c.show(g))}${r.arrow || ''}</div>`; }).join('')}
    </div>`;
  }).join('');
  const hints = G.hints.map((h, i) => {
    const left = h.at - st.guesses.length, open = st.hints.includes(i) || won;
    return `<button class="hint${open ? ' open' : ''}" data-hint="${i}" ${left > 0 && !open ? 'disabled' : ''}>
      <b>${esc(h.label)}:</b> ${open ? esc(h.text(ans)) : left > 0 ? `en ${left} intento${left > 1 ? 's' : ''}` : 'toca para ver'}</button>`;
  }).join('');
  const note = SONG_NOTES[ans.name] && G.all !== CONCERTS && (won || st.hints.length) ? `<p class="note">${esc(SONG_NOTES[ans.name])}</p>` : '';
  const sk = key + (G.variant ? '-' + G.variant() : '');
  if (won && modes[key] === 'daily') record(sk, true, st.guesses.length);
  const winBox = won ? `<div class="win"><h2>¡${esc(ans.name)}!</h2>
      <p>Lo lograste en ${st.guesses.length} intento${st.guesses.length > 1 ? 's' : ''}.</p>${note}${G.extra(ans)}
      <div class="acts"><button class="btn main" id="share">Copiar resultado</button>
      <button class="btn" id="again">Jugar otra (libre)</button></div></div>` : '';
  $('#view').innerHTML = `
    <div class="bar">${segHTML(key)}<span class="muted">Intentos: ${st.guesses.length} <button class="btn small" data-stats="${sk}">Estadísticas</button></span></div>
    ${G.variant ? `<div class="seg pick" role="group" aria-label="Artista">${[['all', 'Los cuatro'], ['J', 'John'], ['P', 'Paul'], ['G', 'George'], ['R', 'Ringo']].map(([k, l]) =>
      `<button data-artist="${k}" aria-pressed="${G.variant() === k}">${l}</button>`).join('')}</div>` : ''}
    <p class="q">${esc(qOf(G))}</p>
    ${G.clue ? `<div class="clue" aria-label="Pista en emojis">${emojiParts(G.clue(ans)).map((e, i) => i < (won ? 4 : Math.min(4, st.guesses.length + 1)) ? `<span>${esc(e)}</span>` : '<span class="hid">?</span>').join('')}</div>
    ${won ? '' : `<p class="muted">Cada intento fallido revela un emoji más.</p>`}` : ''}
    ${won ? winBox : `<div class="search">
      <input id="gin" type="text" autocomplete="off" placeholder="${G.place}" aria-label="${G.place}" role="combobox" aria-expanded="false" aria-controls="sug">
      <ul id="sug" class="sug" role="listbox"></ul></div>`}
    <div class="hints">${hints}</div>
    ${won ? '' : note}
    ${!n ? (st.guesses.length ? `<div class="chips">${st.guesses.slice().reverse().map(id => `<span class="chip ${id === st.ans ? 'ok' : 'bad'}">${esc(G.all[id].name)}</span>`).join('')}</div>` : '')
    : st.guesses.length ? `<div class="board"><div class="grid">
      <div class="row" style="--n:${n}"><div class="th">${G.title}</div>${cols.map(c => `<div class="th">${c.h}</div>`).join('')}</div>
      ${rows}</div></div>` : ''}`;

  if (won) {
    $('#share').onclick = () => {
      const grid = n ? st.guesses.map(id => (id === st.ans ? '🟩' : '🟥') + cols.map(c => EMO[c.cmp(G.all[id], ans).cls]).join('')).join('\n')
        : st.guesses.map(id => id === st.ans ? '🟩' : '🟥').join('');
      const label = TAB_NAMES[key] + (G.variant && G.variant() !== 'all' ? ' · ' + FULL[G.variant()] : '');
      copy(`Beatlesdle · ${label} ${modes[key] === 'daily' ? '#' + dayNum() : '(libre)'}\n${st.guesses.length} intento(s)\n${grid}`);
    };
    $('#again').onclick = () => { modes[key] = 'free'; resetFree(key); renderGuess(key); };
  } else {
    bindSearch(key, st);
  }
  $('#view').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => {
    const i = +b.dataset.hint;
    if (!st.hints.includes(i)) { st.hints.push(i); st.save && st.save(); renderGuess(key); }
  });
}

function bindSearch(key, st) {
  const G = GAMES[key], inp = $('#gin'), ul = $('#sug');
  let list = [], sel = 0;
  const draw = () => {
    ul.innerHTML = list.map((it, i) => `<li role="option" id="o${i}" data-id="${it.id}" aria-selected="${i === sel}">${esc(it.name)}<small>${esc(G.sub(it))}</small></li>`).join('');
    inp.setAttribute('aria-expanded', list.length > 0);
    const cur = ul.children[sel]; if (cur) cur.scrollIntoView({ block: 'nearest' });
  };
  const pick = id => {
    st.guesses.push(id); st.save && st.save();
    renderGuess(key, true);
    const g = G.all[id];
    if (id === st.ans && G.all !== CONCERTS && SONG_NOTES[g.name]) {
      $('#spT').textContent = g.name;
      $('#spM').textContent = SONG_NOTES[g.name];
      $('#special').showModal();
      return;
    }
    const ni = $('#gin'); if (ni) ni.focus();
  };
  inp.oninput = () => {
    const q = norm(inp.value);
    sel = 0;
    list = !q ? [] : (G.search ? G.search() : poolOf(G)).filter(it => !st.guesses.includes(it.id) && (norm(it.name).includes(q) || (it.city && norm(it.city).includes(q))))
      .sort((a, b) => norm(a.name).indexOf(q) - norm(b.name).indexOf(q) || a.name.localeCompare(b.name)).slice(0, 8);
    draw();
  };
  inp.onkeydown = e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, list.length - 1); draw(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); draw(); }
    else if (e.key === 'Enter' && list[sel]) { e.preventDefault(); pick(list[sel].id); }
    else if (e.key === 'Escape') { list = []; draw(); }
  };
  ul.onclick = e => { const li = e.target.closest('li'); if (li) pick(+li.dataset.id); };
}

/* ---------- escalera de palabras ---------- */
const DICT = new Set(WORDS.trim().split(/\s+/));
const AZ = 'abcdefghijklmnopqrstuvwxyz';
const nbrs = w => { const out = []; for (let i = 0; i < 4; i++) for (const c of AZ) { if (c === w[i]) continue; const x = w.slice(0, i) + c + w.slice(i + 1); if (DICT.has(x)) out.push(x); } return out; };
const distCache = {};
const distTo = t => {
  if (distCache[t]) return distCache[t];
  const d = new Map([[t, 0]]), q = [t];
  while (q.length) { const w = q.shift(); for (const n of nbrs(w)) if (!d.has(n)) { d.set(n, d.get(w) + 1); q.push(n); } }
  return distCache[t] = d;
};
const TKEYS = Object.keys(TARGETS).filter(t => distTo(t).size > 20);
const NOSTART = new Set(['paul', 'john']);

function newLadder(r) {
  const order = TKEYS.slice().sort(() => r() - .5);
  for (const t of order) {
    const d = distTo(t);
    const cands = [...d].filter(([w, k]) => k >= 3 && k <= 5 && !NOSTART.has(w) && !TARGETS[w]).map(([w]) => w).sort();
    if (cands.length) return { target: t, chain: [cands[Math.floor(r() * cands.length)]], hints: 0, gave: false };
  }
}
function ladderState() {
  if (modes.ladder === 'free') return free.ladder || (free.ladder = newLadder(Math.random));
  const sk = `bdle:v1:ladder:${today()}`;
  const st = store.get(sk) || newLadder(rng(hash(today() + 'ladder')));
  st.save = () => store.set(sk, { target: st.target, chain: st.chain, hints: st.hints, gave: st.gave });
  return st;
}
const diff1 = (a, b) => { let n = 0; for (let i = 0; i < 4; i++) if (a[i] !== b[i]) n++; return n === 1; };
const bestPath = (from, t) => { const d = distTo(t), p = [from]; let w = from; while (w !== t) { w = nbrs(w).find(n => d.get(n) === d.get(w) - 1); p.push(w); } return p; };
const tiles = (w, prev, cls = '') => [...w].map((c, i) => `<span class="l ${cls}${prev && prev[i] !== c ? ' ch' : ''}">${esc(c)}</span>`).join('');

function renderLadder(msg = '') {
  const st = ladderState(), t = st.target, d = distTo(t);
  const last = st.chain[st.chain.length - 1], done = last === t;
  const par = d.get(st.chain[0]);
  const shown = st.gave && !done ? bestPath(last, t).slice(1) : [];
  const steps = st.chain.length - 1;
  if (modes.ladder === 'daily' && (done || st.gave)) record('ladder', done, steps - par);
  const chain = st.chain.map((w, i) => `<div class="word${done && i === st.chain.length - 1 ? ' done' : ''}">${tiles(w, st.chain[i - 1])}${i === 0 ? '<small>inicio</small>' : ''}</div>`).join('');
  const sol = shown.map((w, i) => `<div class="word" style="opacity:.55">${tiles(w, i ? shown[i - 1] : last)}</div>`).join('');
  $('#view').innerHTML = `
    <div class="bar">${segHTML('ladder')}<span class="muted">Pasos: ${steps} · mínimo posible: ${par} <button class="btn small" data-stats="ladder">Estadísticas</button></span></div>
    <div class="lad">
      <div class="goal"><span>Lleva <b>${esc(st.chain[0].toUpperCase())}</b> hasta <b>${esc(t.toUpperCase())}</b></span><span class="muted">${esc(TARGETS[t])}</span></div>
      <div class="chain">${chain}${sol}
        ${done ? '' : `<div class="gap">${st.gave ? 'Solución mostrada' : `A ${d.get(last)} cambio(s) del objetivo, como mínimo`}</div>
        <div class="word">${tiles(t, null, 'tg')}<small>objetivo</small></div>`}
      </div>
      ${done ? `<div class="win"><h2>¡Llegaste a ${esc(t.toUpperCase())}!</h2>
        <p>${steps} paso(s)${steps === par ? ', ¡perfecto, el mínimo posible!' : ` (el mínimo era ${par})`}${st.hints ? ` · ${st.hints} pista(s)` : ''}.</p>
        <div class="acts"><button class="btn main" id="share">Copiar resultado</button><button class="btn" id="again">Otra escalera (libre)</button></div></div>`
      : st.gave ? `<div class="row2"><button class="btn main" id="again">Otra escalera (libre)</button></div>`
      : `<form id="lf" autocomplete="off"><input id="lin" maxlength="4" placeholder="${esc(last.toUpperCase())}" aria-label="Siguiente palabra de 4 letras" autocapitalize="characters" spellcheck="false"><button class="btn main">Probar</button></form>
        <p class="err">${esc(msg)}</p>
        <div class="row2"><button class="btn" id="undo" ${st.chain.length < 2 ? 'disabled' : ''}>Deshacer</button>
        <button class="btn" id="hint">Pista</button><button class="btn" id="give">Rendirse</button></div>`}
    </div>`;
  const save = () => st.save && st.save();
  const again = $('#again'); if (again) again.onclick = () => { modes.ladder = 'free'; free.ladder = null; renderLadder(); };
  const share = $('#share'); if (share) share.onclick = () => copy(`Beatlesdle · De palabra a Beatle ${modes.ladder === 'daily' ? '#' + dayNum() : '(libre)'}\n${st.chain[0].toUpperCase()} → ${t.toUpperCase()} en ${steps} paso(s) (mínimo ${par})${st.hints ? `, ${st.hints} pista(s)` : ''}\n${'🟨'.repeat(steps - 1)}🟩`);
  if (done || st.gave) return;
  const inp = $('#lin'); inp.focus();
  $('#lf').onsubmit = e => {
    e.preventDefault();
    const w = inp.value.trim().toLowerCase();
    if (!/^[a-z]{4}$/.test(w)) return renderLadder('Escribe una palabra de 4 letras.');
    if (!diff1(last, w)) return renderLadder('Cambia exactamente una letra de la última palabra.');
    if (!DICT.has(w)) return renderLadder(`"${w.toUpperCase()}" no está en el diccionario.`);
    if (st.chain.includes(w)) return renderLadder('Esa palabra ya la usaste.');
    st.chain.push(w); save(); renderLadder();
  };
  $('#undo').onclick = () => { st.chain.pop(); save(); renderLadder(); };
  $('#hint').onclick = () => {
    const nx = bestPath(last, t)[1];
    st.hints++; save();
    renderLadder(`Pista: prueba con ${nx.toUpperCase()}.`);
  };
  $('#give').onclick = () => { st.gave = true; save(); renderLadder(); };
}

/* ---------- navegación ---------- */
let view = 'song';
function show(v, keepHash) {
  view = GAMES[v] || v === 'ladder' ? v : 'song';
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === view));
  if (!keepHash) history.replaceState(null, '', '#' + view);
  view === 'ladder' ? renderLadder() : renderGuess(view);
}
document.querySelector('.tabs').onclick = e => { const b = e.target.closest('button'); if (b) show(b.dataset.v); };
$('#view').addEventListener('click', e => {
  const st = e.target.closest('[data-stats]');
  if (st) return showStats(st.dataset.stats);
  const a = e.target.closest('[data-artist]');
  if (a) { soloArtist = a.dataset.artist; return show(view); }
  const b = e.target.closest('[data-mode]'); if (!b) return;
  modes[view] = b.dataset.mode;
  if (b.dataset.mode === 'free') resetFree(view);
  show(view);
});
addEventListener('hashchange', () => show(location.hash.slice(1), true));
show(location.hash.slice(1) || 'song', true);
}
