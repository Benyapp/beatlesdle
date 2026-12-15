// Datos del juego. Formato canciones: Título|álbum|año de primer lanzamiento|voz principal|compositor
// J=John P=Paul G=George R=Ringo C=cover (canción de otro autor)
const ALBUMS = {
  PPM: "Please Please Me", WTB: "With the Beatles", HDN: "A Hard Day's Night",
  BFS: "Beatles for Sale", HLP: "Help!", RS: "Rubber Soul", RV: "Revolver",
  SP: "Sgt. Pepper's", MMT: "Magical Mystery Tour", WA: "Álbum Blanco",
  YS: "Yellow Submarine", AR: "Abbey Road", LIB: "Let It Be", SG: "Sencillo / EP"
};

const SONG_DATA = `
I Saw Her Standing There|PPM|1963|P|P
Misery|PPM|1963|JP|JP
Anna (Go to Him)|PPM|1963|J|C
Chains|PPM|1963|G|C
Boys|PPM|1963|R|C
Ask Me Why|PPM|1963|J|J
Please Please Me|PPM|1963|J|J
Love Me Do|PPM|1962|PJ|JP
P.S. I Love You|PPM|1962|P|P
Baby It's You|PPM|1963|J|C
Do You Want to Know a Secret|PPM|1963|G|J
A Taste of Honey|PPM|1963|P|C
There's a Place|PPM|1963|JP|J
Twist and Shout|PPM|1963|J|C
It Won't Be Long|WTB|1963|J|J
All I've Got to Do|WTB|1963|J|J
All My Loving|WTB|1963|P|P
Don't Bother Me|WTB|1963|G|G
Little Child|WTB|1963|JP|JP
Till There Was You|WTB|1963|P|C
Please Mister Postman|WTB|1963|J|C
Roll Over Beethoven|WTB|1963|G|C
Hold Me Tight|WTB|1963|P|P
You Really Got a Hold on Me|WTB|1963|J|C
I Wanna Be Your Man|WTB|1963|R|JP
Devil in Her Heart|WTB|1963|G|C
Not a Second Time|WTB|1963|J|J
Money (That's What I Want)|WTB|1963|J|C
A Hard Day's Night|HDN|1964|J|J
I Should Have Known Better|HDN|1964|J|J
If I Fell|HDN|1964|JP|J
I'm Happy Just to Dance with You|HDN|1964|G|J
And I Love Her|HDN|1964|P|P
Tell Me Why|HDN|1964|J|J
Can't Buy Me Love|HDN|1964|P|P
Any Time at All|HDN|1964|J|J
I'll Cry Instead|HDN|1964|J|J
Things We Said Today|HDN|1964|P|P
When I Get Home|HDN|1964|J|J
You Can't Do That|HDN|1964|J|J
I'll Be Back|HDN|1964|J|J
No Reply|BFS|1964|J|J
I'm a Loser|BFS|1964|J|J
Baby's in Black|BFS|1964|JP|JP
Rock and Roll Music|BFS|1964|J|C
I'll Follow the Sun|BFS|1964|P|P
Mr. Moonlight|BFS|1964|J|C
Kansas City / Hey-Hey-Hey-Hey!|BFS|1964|P|C
Eight Days a Week|BFS|1964|J|JP
Words of Love|BFS|1964|JP|C
Honey Don't|BFS|1964|R|C
Every Little Thing|BFS|1964|JP|P
I Don't Want to Spoil the Party|BFS|1964|J|J
What You're Doing|BFS|1964|P|P
Everybody's Trying to Be My Baby|BFS|1964|G|C
Help!|HLP|1965|J|J
The Night Before|HLP|1965|P|P
You've Got to Hide Your Love Away|HLP|1965|J|J
I Need You|HLP|1965|G|G
Another Girl|HLP|1965|P|P
You're Going to Lose That Girl|HLP|1965|J|J
Ticket to Ride|HLP|1965|J|J
Act Naturally|HLP|1965|R|C
It's Only Love|HLP|1965|J|J
You Like Me Too Much|HLP|1965|G|G
Tell Me What You See|HLP|1965|PJ|P
I've Just Seen a Face|HLP|1965|P|P
Yesterday|HLP|1965|P|P
Dizzy Miss Lizzy|HLP|1965|J|C
Drive My Car|RS|1965|P|P
Norwegian Wood (This Bird Has Flown)|RS|1965|J|J
You Won't See Me|RS|1965|P|P
Nowhere Man|RS|1965|J|J
Think for Yourself|RS|1965|G|G
The Word|RS|1965|J|JP
Michelle|RS|1965|P|P
What Goes On|RS|1965|R|JPR
Girl|RS|1965|J|J
I'm Looking Through You|RS|1965|P|P
In My Life|RS|1965|J|J
Wait|RS|1965|JP|JP
If I Needed Someone|RS|1965|G|G
Run for Your Life|RS|1965|J|J
Taxman|RV|1966|G|G
Eleanor Rigby|RV|1966|P|P
I'm Only Sleeping|RV|1966|J|J
Love You To|RV|1966|G|G
Here, There and Everywhere|RV|1966|P|P
Yellow Submarine|RV|1966|R|P
She Said She Said|RV|1966|J|J
Good Day Sunshine|RV|1966|P|P
And Your Bird Can Sing|RV|1966|J|J
For No One|RV|1966|P|P
Doctor Robert|RV|1966|J|J
I Want to Tell You|RV|1966|G|G
Got to Get You into My Life|RV|1966|P|P
Tomorrow Never Knows|RV|1966|J|J
Sgt. Pepper's Lonely Hearts Club Band|SP|1967|P|P
With a Little Help from My Friends|SP|1967|R|JP
Lucy in the Sky with Diamonds|SP|1967|J|J
Getting Better|SP|1967|P|P
Fixing a Hole|SP|1967|P|P
She's Leaving Home|SP|1967|PJ|P
Being for the Benefit of Mr. Kite!|SP|1967|J|J
Within You Without You|SP|1967|G|G
When I'm Sixty-Four|SP|1967|P|P
Lovely Rita|SP|1967|P|P
Good Morning Good Morning|SP|1967|J|J
A Day in the Life|SP|1967|JP|JP
Magical Mystery Tour|MMT|1967|P|P
The Fool on the Hill|MMT|1967|P|P
Blue Jay Way|MMT|1967|G|G
Your Mother Should Know|MMT|1967|P|P
I Am the Walrus|MMT|1967|J|J
Hello, Goodbye|MMT|1967|P|P
Strawberry Fields Forever|MMT|1967|J|J
Penny Lane|MMT|1967|P|P
Baby, You're a Rich Man|MMT|1967|J|JP
All You Need Is Love|MMT|1967|J|J
Back in the U.S.S.R.|WA|1968|P|P
Dear Prudence|WA|1968|J|J
Glass Onion|WA|1968|J|J
Ob-La-Di, Ob-La-Da|WA|1968|P|P
The Continuing Story of Bungalow Bill|WA|1968|J|J
While My Guitar Gently Weeps|WA|1968|G|G
Happiness Is a Warm Gun|WA|1968|J|J
Martha My Dear|WA|1968|P|P
I'm So Tired|WA|1968|J|J
Blackbird|WA|1968|P|P
Piggies|WA|1968|G|G
Rocky Raccoon|WA|1968|P|P
Don't Pass Me By|WA|1968|R|R
Why Don't We Do It in the Road?|WA|1968|P|P
I Will|WA|1968|P|P
Julia|WA|1968|J|J
Birthday|WA|1968|PJ|JP
Yer Blues|WA|1968|J|J
Mother Nature's Son|WA|1968|P|P
Sexy Sadie|WA|1968|J|J
Helter Skelter|WA|1968|P|P
Long, Long, Long|WA|1968|G|G
Revolution 1|WA|1968|J|J
Honey Pie|WA|1968|P|P
Savoy Truffle|WA|1968|G|G
Cry Baby Cry|WA|1968|J|J
Good Night|WA|1968|R|J
Only a Northern Song|YS|1969|G|G
All Together Now|YS|1969|P|P
Hey Bulldog|YS|1969|J|J
It's All Too Much|YS|1969|G|G
Come Together|AR|1969|J|J
Something|AR|1969|G|G
Maxwell's Silver Hammer|AR|1969|P|P
Oh! Darling|AR|1969|P|P
Octopus's Garden|AR|1969|R|R
I Want You (She's So Heavy)|AR|1969|J|J
Here Comes the Sun|AR|1969|G|G
Because|AR|1969|JPG|J
You Never Give Me Your Money|AR|1969|P|P
Sun King|AR|1969|J|J
Mean Mr. Mustard|AR|1969|J|J
Polythene Pam|AR|1969|J|J
She Came In Through the Bathroom Window|AR|1969|P|P
Golden Slumbers|AR|1969|P|P
Carry That Weight|AR|1969|P|P
The End|AR|1969|P|P
Her Majesty|AR|1969|P|P
Two of Us|LIB|1970|PJ|P
Dig a Pony|LIB|1970|J|J
Across the Universe|LIB|1969|J|J
I Me Mine|LIB|1970|G|G
Let It Be|LIB|1970|P|P
I've Got a Feeling|LIB|1970|PJ|JP
One After 909|LIB|1970|JP|J
The Long and Winding Road|LIB|1970|P|P
For You Blue|LIB|1970|G|G
Get Back|LIB|1969|P|P
From Me to You|SG|1963|JP|JP
Thank You Girl|SG|1963|JP|JP
She Loves You|SG|1963|JP|JP
I'll Get You|SG|1963|JP|JP
I Want to Hold Your Hand|SG|1963|JP|JP
This Boy|SG|1963|J|J
I Call Your Name|SG|1964|J|J
Long Tall Sally|SG|1964|P|C
Matchbox|SG|1964|R|C
I Feel Fine|SG|1964|J|J
She's a Woman|SG|1964|P|P
Yes It Is|SG|1965|J|J
I'm Down|SG|1965|P|P
Day Tripper|SG|1965|JP|J
We Can Work It Out|SG|1965|PJ|JP
Paperback Writer|SG|1966|P|P
Rain|SG|1966|J|J
Lady Madonna|SG|1968|P|P
The Inner Light|SG|1968|G|G
Hey Jude|SG|1968|P|P
Revolution|SG|1968|J|J
Don't Let Me Down|SG|1969|J|J
The Ballad of John and Yoko|SG|1969|J|J
Old Brown Shoe|SG|1969|G|G
You Know My Name (Look Up the Number)|SG|1970|JP|JP
Free as a Bird|SG|1995|JPG|J
Real Love|SG|1996|J|J
Now and Then|SG|2023|J|J
`;

// Canciones solistas: Título|artista (J/P/G/R)|proyecto|álbum (o "Sencillo")|año
const SOLO_DATA = `
Give Peace a Chance|J|Plastic Ono Band|Sencillo|1969
Cold Turkey|J|Plastic Ono Band|Sencillo|1969
Instant Karma! (We All Shine On)|J|Plastic Ono Band|Sencillo|1970
Mother|J|Solista|John Lennon/Plastic Ono Band|1970
Working Class Hero|J|Solista|John Lennon/Plastic Ono Band|1970
Isolation|J|Solista|John Lennon/Plastic Ono Band|1970
God|J|Solista|John Lennon/Plastic Ono Band|1970
Love|J|Solista|John Lennon/Plastic Ono Band|1970
Imagine|J|Solista|Imagine|1971
Jealous Guy|J|Solista|Imagine|1971
Gimme Some Truth|J|Solista|Imagine|1971
Oh My Love|J|Solista|Imagine|1971
How Do You Sleep?|J|Solista|Imagine|1971
Oh Yoko!|J|Solista|Imagine|1971
Crippled Inside|J|Solista|Imagine|1971
Happy Xmas (War Is Over)|J|Plastic Ono Band|Sencillo|1971
Mind Games|J|Solista|Mind Games|1973
Out the Blue|J|Solista|Mind Games|1973
Whatever Gets You thru the Night|J|Solista|Walls and Bridges|1974
#9 Dream|J|Solista|Walls and Bridges|1974
Nobody Loves You (When You're Down and Out)|J|Solista|Walls and Bridges|1974
Stand by Me|J|Solista|Rock 'n' Roll|1975
(Just Like) Starting Over|J|Solista|Double Fantasy|1980
Watching the Wheels|J|Solista|Double Fantasy|1980
Woman|J|Solista|Double Fantasy|1980
Beautiful Boy (Darling Boy)|J|Solista|Double Fantasy|1980
Cleanup Time|J|Solista|Double Fantasy|1980
I'm Losing You|J|Solista|Double Fantasy|1980
Nobody Told Me|J|Solista|Milk and Honey|1984
Grow Old with Me|J|Solista|Milk and Honey|1984
Maybe I'm Amazed|P|Solista|McCartney|1970
Every Night|P|Solista|McCartney|1970
Junk|P|Solista|McCartney|1970
That Would Be Something|P|Solista|McCartney|1970
Another Day|P|Solista|Sencillo|1971
Uncle Albert/Admiral Halsey|P|Paul y Linda|Ram|1971
Too Many People|P|Paul y Linda|Ram|1971
Dear Boy|P|Paul y Linda|Ram|1971
Heart of the Country|P|Paul y Linda|Ram|1971
Monkberry Moon Delight|P|Paul y Linda|Ram|1971
The Back Seat of My Car|P|Paul y Linda|Ram|1971
Hi, Hi, Hi|P|Wings|Sencillo|1972
My Love|P|Wings|Red Rose Speedway|1973
Live and Let Die|P|Wings|Sencillo|1973
Band on the Run|P|Wings|Band on the Run|1973
Jet|P|Wings|Band on the Run|1973
Let Me Roll It|P|Wings|Band on the Run|1973
Bluebird|P|Wings|Band on the Run|1973
Nineteen Hundred and Eighty Five|P|Wings|Band on the Run|1973
Listen to What the Man Said|P|Wings|Venus and Mars|1975
Silly Love Songs|P|Wings|Wings at the Speed of Sound|1976
Let 'Em In|P|Wings|Wings at the Speed of Sound|1976
Mull of Kintyre|P|Wings|Sencillo|1977
With a Little Luck|P|Wings|London Town|1978
Goodnight Tonight|P|Wings|Sencillo|1979
Wonderful Christmastime|P|Solista|Sencillo|1979
Coming Up|P|Solista|McCartney II|1980
Ebony and Ivory|P|Solista|Tug of War|1982
Here Today|P|Solista|Tug of War|1982
Say Say Say|P|Solista|Pipes of Peace|1983
No More Lonely Nights|P|Solista|Give My Regards to Broad Street|1984
My Brave Face|P|Solista|Flowers in the Dirt|1989
Calico Skies|P|Solista|Flaming Pie|1997
Fine Line|P|Solista|Chaos and Creation in the Backyard|2005
My Sweet Lord|G|Solista|All Things Must Pass|1970
What Is Life|G|Solista|All Things Must Pass|1970
Isn't It a Pity|G|Solista|All Things Must Pass|1970
Beware of Darkness|G|Solista|All Things Must Pass|1970
All Things Must Pass|G|Solista|All Things Must Pass|1970
Wah-Wah|G|Solista|All Things Must Pass|1970
Run of the Mill|G|Solista|All Things Must Pass|1970
Awaiting on You All|G|Solista|All Things Must Pass|1970
I'd Have You Anytime|G|Solista|All Things Must Pass|1970
Bangla Desh|G|Solista|Sencillo|1971
Give Me Love (Give Me Peace on Earth)|G|Solista|Living in the Material World|1973
Living in the Material World|G|Solista|Living in the Material World|1973
Dark Horse|G|Solista|Dark Horse|1974
Ding Dong, Ding Dong|G|Solista|Dark Horse|1974
You|G|Solista|Extra Texture|1975
Crackerbox Palace|G|Solista|Thirty Three & 1/3|1976
This Song|G|Solista|Thirty Three & 1/3|1976
Blow Away|G|Solista|George Harrison|1979
Faster|G|Solista|George Harrison|1979
All Those Years Ago|G|Solista|Somewhere in England|1981
Got My Mind Set on You|G|Solista|Cloud Nine|1987
When We Was Fab|G|Solista|Cloud Nine|1987
Handle with Care|G|Traveling Wilburys|Traveling Wilburys Vol. 1|1988
End of the Line|G|Traveling Wilburys|Traveling Wilburys Vol. 1|1988
Any Road|G|Solista|Brainwashed|2002
Marwa Blues|G|Solista|Brainwashed|2002
Sentimental Journey|R|Solista|Sentimental Journey|1970
Beaucoups of Blues|R|Solista|Beaucoups of Blues|1970
It Don't Come Easy|R|Solista|Sencillo|1971
Back Off Boogaloo|R|Solista|Sencillo|1972
Photograph|R|Solista|Ringo|1973
You're Sixteen|R|Solista|Ringo|1973
Oh My My|R|Solista|Ringo|1973
I'm the Greatest|R|Solista|Ringo|1973
Only You (And You Alone)|R|Solista|Goodnight Vienna|1974
No No Song|R|Solista|Goodnight Vienna|1974
Goodnight Vienna|R|Solista|Goodnight Vienna|1974
Snookeroo|R|Solista|Goodnight Vienna|1974
A Dose of Rock 'n' Roll|R|Solista|Ringo's Rotogravure|1976
Hey! Baby|R|Solista|Ringo's Rotogravure|1976
Wrack My Brain|R|Solista|Stop and Smell the Roses|1981
Weight of the World|R|Solista|Time Takes Time|1992
Never Without You|R|Solista|Ringo Rama|2003
Liverpool 8|R|Solista|Liverpool 8|2008
`;

// Modo emoji: 4 emojis por canción, de la pista más difícil a la más fácil (se revelan de a uno)
const EMOJI = {
  "Yellow Submarine": "🐠🌊⚓🟡",
  "Here Comes the Sun": "😊🌅👉☀️",
  "Let It Be": "🌙🕯️👩‍🦳🙏",
  "Hey Jude": "😢😊👋🧔",
  "Help!": "😰📞🙋‍♂️🆘",
  "Blackbird": "🌙🪶⚫🐦",
  "Octopus's Garden": "🌊🪸🌱🐙",
  "Strawberry Fields Forever": "🌳♾️🌾🍓",
  "Penny Lane": "🚒💈🛣️🪙",
  "Eight Days a Week": "❤️🗓️➕8️⃣",
  "A Hard Day's Night": "🐶💼🌙😩",
  "Ticket to Ride": "👋👩🚂🎟️",
  "Lucy in the Sky with Diamonds": "🚣☁️👧💎",
  "Come Together": "🎸👞👫🤝",
  "Something": "🎸💞🤷❔",
  "Revolution": "📢🌍✊🔄",
  "I Am the Walrus": "🥚🐧🙋‍♂️🦭",
  "Twist and Shout": "🕺🎶📣🌀",
  "Can't Buy Me Love": "💎🚫💵❤️",
  "All You Need Is Love": "📡🌍🎺❤️",
  "Yesterday": "😔🕰️⬅️📅",
  "Back in the U.S.S.R.": "🏖️✈️🔙🪆",
  "Drive My Car": "⭐🙋‍♀️🔑🚗",
  "Norwegian Wood (This Bird Has Flown)": "🛁🔥🪵❄️",
  "Taxman": "🧾👔🏛️💸",
  "Paperback Writer": "📮📚✍️📖",
  "Rain": "😎☀️☂️🌧️",
  "Here, There and Everywhere": "💞📍➡️🌍",
  "Get Back": "🌵🏠🏃‍♂️🔙",
  "Day Tripper": "🧳🚗🚶‍♀️☀️",
  "I Want to Hold Your Hand": "😍🙏✋🤝",
  "She Loves You": "😊👩❤️🫵",
  "Love Me Do": "🥺💌🙋‍♂️❤️",
  "Golden Slumbers": "👶🎵😴🥇",
  "Sun King": "💃😊👑☀️",
  "Piggies": "🍴👔🐷🐷",
  "Rocky Raccoon": "🤠🔫🪨🦝",
  "Mother Nature's Son": "🌼🌳👩‍🌾👦",
  "Birthday": "🎁🎈🎉🎂",
  "Ob-La-Di, Ob-La-Da": "🎤🏪💍👶",
  "Helter Skelter": "🔝🔄⬇️🎢",
  "When I'm Sixty-Four": "🧶👴6️⃣4️⃣",
  "With a Little Help from My Friends": "🎤🤏🆘👫",
  "The Fool on the Hill": "🌍🔄🤡⛰️",
  "Magical Mystery Tour": "🎩🐇✨🚌",
  "Glass Onion": "🦭🍓🪟🧅",
  "Dear Prudence": "🌼☀️👩✉️",
  "Across the Universe": "📝🌧️↔️🌌",
  "The Long and Winding Road": "🚪🌧️〰️🛣️",
  "Two of Us": "🏠🚗2️⃣👬",
  "Nowhere Man": "🗺️🤷🚫👨",
  "Michelle": "🎸💋🥖👩",
  "Eleanor Rigby": "😔⛪🍚👵",
  "Good Day Sunshine": "🌳😊👍☀️",
  "Tomorrow Never Knows": "🧘💭🤷📅",
  "While My Guitar Gently Weeps": "🌍💧😢🎸",
  "Savoy Truffle": "🍬🍮🦷🍫",
  "I'm So Tired": "🚬🌙😩😴",
  "Don't Let Me Down": "🏢💍⬇️🙏",
  "Lady Madonna": "🧦🍼👶👩‍🍼",
  "Hello, Goodbye": "✅❌😢👋",
  "Baby, You're a Rich Man": "🎒💰👨👶",
  "Being for the Benefit of Mr. Kite!": "🔥🤹🐴🎪",
  "Lovely Rita": "🍵🅿️👮‍♀️😍",
  "Free as a Bird": "🏠🌤️🕊️🆓",
  "Now and Then": "🎹🕯️⏳🔁",
  "And Your Bird Can Sing": "💍🎸🐦🎤",
  "Girl": "🎶💭😍👧",
  "Within You Without You": "🪕🧘➕➖"
};

// Toques personales
const ALBUM_NOTES = { "Sgt. Pepper's": "el álbum que te regalé" };
const SONG_NOTES = {
  "Here, There and Everywhere": "Esta es tu favorita.",
  "Get Back": "La que inspiró a crear los JoJos."
};

// Conciertos y presentaciones: nombre|ciudad|país|continente|año|tipo de recinto|dato
const CONCERT_DATA = `
Fiesta de St Peter's Church|Liverpool|Reino Unido|Europa|1957|Aire libre|Ese día, con los Quarrymen, John conoció a Paul.
Indra Club|Hamburgo|Alemania|Europa|1960|Club|Su primera noche en Hamburgo, el 17 de agosto de 1960.
Kaiserkeller|Hamburgo|Alemania|Europa|1960|Club|Ahí conocieron a Ringo, que tocaba con Rory Storm and the Hurricanes.
Litherland Town Hall|Liverpool|Reino Unido|Europa|1960|Salón|El show del 27 de diciembre de 1960 se recuerda como el despegue de la banda en Liverpool.
Cavern Club|Liverpool|Reino Unido|Europa|1961|Club|Tocaron cerca de 300 veces en este sótano entre 1961 y 1963.
Star-Club|Hamburgo|Alemania|Europa|1962|Club|Una grabación casera de sus shows de diciembre de 1962 salió en disco en 1977.
Royal Albert Hall|Londres|Reino Unido|Europa|1963|Sala de conciertos|Esa noche de abril de 1963 Paul conoció a la actriz Jane Asher.
Royal Command Performance|Londres|Reino Unido|Europa|1963|Teatro|John pidió que los asientos baratos aplaudieran y que el resto sacudiera sus joyas.
Olympia de París|París|Francia|Europa|1964|Teatro|Durante estas tres semanas supieron que "I Want to Hold Your Hand" era nº 1 en EE. UU.
The Ed Sullivan Show|Nueva York|Estados Unidos|Norteamérica|1964|Estudio de TV|Unos 73 millones de personas los vieron por televisión.
Washington Coliseum|Washington D. C.|Estados Unidos|Norteamérica|1964|Arena|Su primer concierto en EE. UU., con el escenario al centro y girando la batería entre canciones.
Carnegie Hall|Nueva York|Estados Unidos|Norteamérica|1964|Sala de conciertos|Dos shows el mismo día, justo después de Washington.
K.B. Hallen|Copenhague|Dinamarca|Europa|1964|Arena|Ringo estaba enfermo: tocó la batería Jimmie Nicol.
Princess Theatre|Hong Kong|Hong Kong|Asia|1964|Teatro|Su único paso por Hong Kong, también con Jimmie Nicol en la batería.
Centennial Hall|Adelaida|Australia|Oceanía|1964|Sala de conciertos|Se calcula que unas 300.000 personas salieron a recibirlos a la ciudad.
Festival Hall|Melbourne|Australia|Oceanía|1964|Sala de conciertos|Aquí Ringo volvió a la gira después de su amigdalitis.
Wellington Town Hall|Wellington|Nueva Zelanda|Oceanía|1964|Sala de conciertos|Su primera parada en Nueva Zelanda.
Cow Palace|San Francisco|Estados Unidos|Norteamérica|1964|Arena|Primer show de su primera gran gira por Norteamérica.
Hollywood Bowl|Los Ángeles|Estados Unidos|Norteamérica|1964|Anfiteatro|Se grabó y salió en disco en 1977.
Red Rocks Amphitheatre|Denver|Estados Unidos|Norteamérica|1964|Anfiteatro|Un anfiteatro entre rocas rojas, y uno de los pocos shows que no agotó entradas.
Empire Stadium|Vancouver|Canadá|Norteamérica|1964|Estadio|Su primer concierto en Canadá.
Gator Bowl|Jacksonville|Estados Unidos|Norteamérica|1964|Estadio|Se negaron a tocar si separaban al público por raza.
Velódromo Vigorelli|Milán|Italia|Europa|1965|Velódromo|Su primer concierto en Italia.
Plaza de Toros de Las Ventas|Madrid|España|Europa|1965|Plaza de toros|Su único paso por España fue en Madrid y Barcelona, en plazas de toros.
Plaza de Toros Monumental|Barcelona|España|Europa|1965|Plaza de toros|El cierre de la gira europea de 1965.
Shea Stadium|Nueva York|Estados Unidos|Norteamérica|1965|Estadio|Más de 55.000 personas: un récord para la época.
Empire Pool, Wembley|Londres|Reino Unido|Europa|1966|Arena|Su último concierto ante público pagado en el Reino Unido.
Circus-Krone-Bau|Múnich|Alemania|Europa|1966|Circo|Su regreso a Alemania, cuatro años después de Hamburgo.
Nippon Budokan|Tokio|Japón|Asia|1966|Arena|Hubo polémica por tocar en un recinto de artes marciales.
Rizal Memorial Stadium|Manila|Filipinas|Asia|1966|Estadio|Tras un supuesto desaire a Imelda Marcos, salieron del país en medio de tensiones.
Candlestick Park|San Francisco|Estados Unidos|Norteamérica|1966|Estadio|Su último concierto en gira, el 29 de agosto de 1966.
Our World (Abbey Road)|Londres|Reino Unido|Europa|1967|Estudio de TV|Estrenaron "All You Need Is Love" en la primera transmisión satelital mundial.
Concierto en la azotea de Apple|Londres|Reino Unido|Europa|1969|Azotea|Su última presentación en vivo; la policía terminó cortándola.
`;

// Escalera de palabras: objetivos (Beatles o canciones de 4 letras)
const TARGETS = {
  paul: "Paul McCartney", john: "John Lennon", help: "Help! (1965)",
  girl: "Girl, de Rubber Soul (1965)", rain: "Rain, lado B de Paperback Writer (1966)",
  wait: "Wait, de Rubber Soul (1965)", boys: "Boys, de Please Please Me (1963)"
};

const WORDS = `
able ache acid aged aide aids aims airs airy ajar akin ally alms also alto ammo amid ants apes arch area arms army arts ashy atom aunt auto avid away awed awry axes axis axle
baby back bade bags bail bait bake bald bale ball balm band bane bang bank bans bare bark barn bars base bash bask bass bath bats bawl bays bead beak beam bean bear beat beds beef been beep beer bees beet begs bell belt bend bent best bets bias bide bids bike bile bill bind bird bite bits blew blob blog blot blow blue blur boar boat bode body boil bold bolt bomb bond bone bony book boom boon boot bore born boss both bout bowl bows boys brag bran bras brat bred brew brim brow buck buds buff bugs bulb bulk bull bump bums bunk buns burn bury bush bust busy buys buzz byte
cafe cage cake calf call calm came camp cane cans cape caps card care carp cars cart case cash cast cats cave cell cent chap chat chef chew chin chip chop chow cite city clad clam clan clap claw clay clip clod clog clot club clue coal coat coax code coil coin coke cold colt comb come cone cook cool coop cope cops copy cord core cork corn cost cosy coup cove cows crab crew crib crop crow cube cubs cuff cult curb cure curl cute cuts
dads daft dais dame damp dams dare dark darn dart dash data date dawn days daze dead deaf deal dean dear debt deck deed deem deep deer dell demo dens dent deny desk dial dice died dies diet dime dine ding dips dire dirt disc dish disk diva dive dock does dogs doll dome done dons doom door dope dose dots dove down doze drab drag draw drew drip drop drug drum dual duck duct dude duel dues duet duke dull duly dumb dump dune dung dunk dusk dust duty
each earl earn ears ease east easy eats echo edge edit eggs else emit ends envy epic even ever evil exam exit eyed eyes
face fact fade fail fair fake fall fame fang fans fare farm fast fate fawn fear feat feed feel fees feet fell felt fend fern feud figs file fill film find fine fins fire firm fish fist fits five flag flap flat flaw flax flea fled flee flew flex flip flit flog flop flow foal foam foes fold folk fond font food fool foot ford fore fork form fort foul four fowl foxy frog from fuel full fume fund fuse fuss
gain gait gale gall game gang gaps gasp gate gave gawk gaze gear gems gene gift gild gill gilt girl girt gist give glad glee glen glib glow glue glum gnat gnaw goal goat gods goes gold golf gone gong good goof gore gory gosh gown grab gram gray grew grey grid grim grin grip grit grow grub gulf gull gulp gums guns guru gush gust guts guys
hack hail hair hale half hall halo halt hand hang hard hare harm harp hash hate haul have hawk haze hazy head heal heap hear heat heed heel heir held hell helm help hemp hens herb herd here hero hers hide high hike hill hilt hind hint hips hire hiss hits hive hoax hold hole holy home hood hoof hook hoop hoot hope hops horn hose host hour howl hubs huge hull hump hums hung hunk hunt hurl hurt hush huts hymn
icon idea idle idly idol inch info into ions iris iron isle itch item
jabs jack jade jail jams jars jaws jazz jean jeer jest jets jobs jock jogs john join joke jolt jots jowl joys judo jugs jump june junk jury just
keen keep kelp kept keys kick kids kill kiln kilt kind king kiss kite kits knee knew knit knob knot know
labs lace lack lacy lads lady laid lain lair lake lamb lame lamp land lane laps lard lark lash lass last late lava lawn laws lazy lead leaf leak lean leap left legs lend lens lent less lest liar lice lick lids lied lies life lift like lily limb lime limp line link lint lion lips lisp list live load loaf loan lobe lock loft logo logs lone long look loom loop loot lord lore lose loss lost lots loud lout love luck lull lump lung lure lurk lush lust
made maid mail main make male mall malt mane many maps mare mark mars mash mask mass mast mate math mats maul maze meal mean meat meek meet meld melt memo mend menu meow mere mesh mess mice mild mile milk mill mime mind mine mint miss mist mite mitt moan moat mock mode mold mole monk mood moon moor moot mope more moss most moth move much muck mugs mule mush musk must mute mutt myth
nags nail name nape naps navy near neat neck need neon nerd nest nets news newt next nice nick nine node nods none nook noon norm nose note noun nude nuts
oath oats obey odds odor oils oily okay omen omit once ones only onto ooze open oral orbs ouch ours oust outs oval oven over owed owes owls owns
pace pack pact pads page paid pail pain pair pale pall palm pals pane pang pans pant papa pare park part pass past path paul pave pawn paws pays peak peal pear peas peat peck peek peel peep peer pegs pelt pens pent perk pest pets pick pier pies pigs pike pile pill pine ping pink pins pint pipe pits pity plan play plea plod plot plow ploy plug plum plus pods poem poet poke pole poll polo pond pony pool poor pope pops pore pork port pose posh post pots pour pout pram pray prey prim prod prom prop pros pubs puck puff pull pulp pump punk puns pure purr push puts
quay quit quiz
race rack raft rage rags raid rail rain rake ramp rams rang rank rant rare rash rasp rate rats rave rays read real ream reap rear reed reef reek reel rein rely rent rest ribs rice rich ride rife rift rigs rind ring rink riot ripe rise risk rite road roam roar robe robs rock rode rods role roll roof rook room root rope rose rosy rots rout rows rubs ruby rude rugs ruin rule rump rums rune rung runs runt rush rust ruts
sack safe saga sage said sail sake sale salt same sand sane sang sank saps sash save saws says scan scar seal seam sear seas seat sect seed seek seem seen seep seer sees self sell send sent sets sewn shed shin ship shoe shop shot show shut sick side sift sigh sign silk sill silo silt sing sink sips sire site sits size skid skin skip skit slab slam slap slat slaw sled slew slid slim slip slit slob slop slot slow slug slum slur smog snag snap snip snob snot snow snub snug soak soap soar sobs sock soda sofa soft soil sold sole solo some song soon soot sore sort soul soup sour sown span spar spat spin spit spot spun spur stab stag star stay stem step stew stir stop stub stud stun such suck suit sulk sums sung sunk suns sure surf swam swan swap sway swim
tabs tack taco tact tags tail take tale talk tall tame tank tape taps tare tarp tart task taxi teak teal team tear teas teem teen tell temp tend tens tent term test text than that thaw thee them then they thin this thud thug thus tick tide tidy tied tier ties tile till tilt time tint tiny tips tire toad toes tofu toga toil told toll tomb tone tons took tool toot tops tore torn toss tote tour town toys tram trap tray tree trek trim trio trip trod trot true tuba tube tuck tuft tugs tuna tune turf turn tusk twig twin type
ugly undo unit unto upon urge used user uses
vain vale vane vans vary vase vast veal veer veil vein vent verb very vest veto vets vial vibe vice view vile vine visa void vole volt vote vows
wade wads wage wail wait wake walk wall wand want ward ware warm warn warp wars wart wary wash wasp watt wave wavy waxy ways weak wean wear webs weed week weep weld well welt went wept were west wets what when whim whip whom wick wide wife wigs wild will wilt wily wind wine wing wink wins wipe wire wiry wise wish wisp with wits woke wolf womb wont wood wool word wore work worm worn wove wrap wren writ
yank yard yarn yawn yeah year yell yelp yoga yoke yolk your yowl
zany zeal zero zest zinc zone zoom
`;
