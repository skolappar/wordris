# Wordris

Ordtetris där bokstäver faller och ska bilda ordet i mitten. Bokstäverna samlas i boken när du klarar ett ord.

![Wordris](public/kort.png)

**Spela:** https://wordris.skolappar.org · **På Skolappar:** [skolappar.org/app/wordris](https://www.skolappar.org/app/wordris) · öppen källkod (MIT)

## Läroplanen

Wordris följer Lgr22 och tränar det här centrala innehållet:

- **Svenska, åk 1–3 – Läsa och skriva:** Gemensam och enskild läsning. Sambandet mellan ljud och bokstav. Strategier för att avkoda, förstå och tolka ord, begrepp och texter. (SV.1-3.1.1)

## Om Skolappar

Wordris är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Wordris körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Vad du kan göra

- **Bilda ord** av fallande bokstäver på en spelplan med 7 × 12 rutor. Orden är högst sju
  bokstäver och kommer från fem kategorier: kända figurer, städer, djur, mat och julord.
- **Styr** med piltangenterna och håll in mellanslag för att släppa snabbt. På mobil och
  surfplatta finns stora knappar under spelplanen.
- **Boken**: styr en bokstav dit för att spara den. Tryck på en sparad bokstav så läses den upp.
- **Elden**: bokstäver som når elden brinner upp. När tio bokstäver har brunnit är spelet slut.
- **Smart slump**: de flesta nya bokstäver hör till ordet. En bränd bokstav kommer bara
  tillbaka om ordet fortfarande behöver den.
- **Tre hastigheter**: lätt, normal och svår.
- **Uppläsning** av händelser med webbläsarens svenska röst. Ljudet går att stänga av.
- Paus, starta om, poäng och antal klarade ord.

## Kom igång

```bash
npm install
npm run dev        # utvecklingsserver
npm run build      # produktionsbygge till dist/
npm run build:dev  # bygge i utvecklingsläge
npm run preview    # förhandsgranska bygget
npm run lint       # eslint
```

Docker-bygget använder Node 22. Spellogiken har tester i `src/models/*.test.ts`. De körs med
`npx vitest run`, eftersom det inte finns något npm-skript för dem.

## Docker

```bash
docker build -t wordris .
docker run --rm -p 8080:8080 wordris
```

Bygget serveras av nginx med `deploy/nginx.conf`.

## Integritet

- Inget konto, ingen inloggning, inga kakor och ingen analys.
- Inga anrop till externa servrar, och ingenting sparas på enheten (ingen `localStorage`).
- Uppläsningen använder webbläsarens inbyggda talsyntes (`speechSynthesis`).
- Typsnittet Fredoka följer med appen (`public/fonts/`).

## Struktur

```
index.html                      startskärm, metadata
src/
  pages/Index.tsx               sidan med spelet
  controllers/useGameController.ts  spelloop, tangentbord, händelser
  models/GameModel.ts           spelregler: fall, bok, eld, ord, bokstavsurval
  models/SoundModel.ts          uppläsning
  constants/gameConstants.ts    planens storlek, hastigheter, max antal brända
  constants/wordBank.ts         ordlistan
  components/GameBoard/         spelplan, hastighet, ljudknapp, touchkontroller
  components/SidePanel/         sparade och brända bokstäver
deploy/nginx.conf               nginx-konfiguration för containern
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
