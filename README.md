# Beatlesdle

Juego diario para fans de los Beatles, al estilo Wordle / Loldle / Pokedle.

## Modos

- **Canción**: adivina la canción del día con pistas por álbum, año, voz principal y compositor.
- **Concierto**: adivina el concierto o presentación del día (año, país, continente, recinto, etapa).
- **Solistas**: canción del día de John, Paul, George o Ringo, o de cualquiera de los cuatro.
- **De palabra a Beatle**: escalera de palabras en inglés, cambiando una letra a la vez hasta llegar a PAUL, JOHN, HELP…

Cada modo tiene un reto **Diario** (se guarda en el navegador) y un modo **Libre**.

## Jugar en local

Son archivos estáticos: abre `index.html` con cualquier servidor local, por ejemplo:

```
npx http-server .
```

## Publicar en GitHub Pages

1. Sube el repositorio a GitHub.
2. En *Settings → Pages*, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. En un minuto queda en `https://<tu-usuario>.github.io/<repo>/`.

## Editar los datos

Todas las canciones, conciertos y palabras están en `data.js`.

Juego hecho por fans, sin relación con The Beatles ni con Apple Corps.
