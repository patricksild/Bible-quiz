# Bibelquiz

Tosproget (dansk/engelsk) Bibelquiz til bibelskole, menighed og børnekirke. Ren statisk webside – kan lægges på GitHub Pages.

## Indhold

| Fil | Hvad |
|---|---|
| `index.html` | Øvemodus: niveau 1–7, målgruppe, tema, selvstudie (vælg de bibelbøger, du har læst) og Børnekirke |
| `host.html` | Live-quiz: quizmaster / storskærm |
| `play.html` | Live-quiz: deltagerne på mobil (kode, sprog, brugernavn, 4 svarknapper) |
| `questions.js` | Spørgsmålsbanken (2244 spørgsmål, dansk + engelsk, alle 66 bøger, med forklaringer) |
| `firebase-config.js` | Dine Firebase-oplysninger (kun nødvendig til live-quizzen) – **overskriv ikke din egen med den fra zip-filen** |
| `database_rules.json` | Sikkerhedsregler til Firebase |

Øvemodus virker med det samme uden opsætning. Live-quizzen kræver et gratis Firebase-projekt (se nederst).

## Øvemodus

- **Niveau** – 7 niveauer fra *Begynder* til *Ekspert*. De mindre profeter (Hosea–Malakias) indgår først fra niveau 4.
- **Målgruppe** – Børn (niveau 1–2), Konfirmander (2–4), Bibelstuderende (4–7).
- **Tema** – vælg ét eller flere temaer: *Blandet*, *Personer og steder*, *Geografi og rejser* (inkl. hvad stederne hedder i dag), *Tidslinje* (rækkefølge), *Relationer*, *Bibelvers* (hvor står det – og hvad står der), *Hovedpersoner* (fx de store profeter). Niveauinterval kan indsnævres.
- **Selvstudie** – vælg de bøger, du har læst, og bliv testet i netop dem.
- **Børnekirke** – eget legende udseende med de store børnebibel-historier fra 1 og 2 Mosebog, Dommerbogen, 1 Samuelsbog og evangelierne (Mattæus, Markus, Lukas, Johannes). Vælg hvilke historier der skal med.
- Under *Niveau*, *Målgruppe* og *Tema* kan man under "Begræns til bestemte bøger" også vælge, hvilke bibelbøger der testes i.
- **← Hjem** øverst under en quiz fører tilbage til forsiden (virker også med telefonens tilbage-knap).
- Efter hvert svar vises en kort **teologisk forklaring** (i Børnekirke: "Vidste du?").
- Siden husker, hvilke spørgsmål du har set, og trækker nye først, så du ikke kører de samme igennem hele tiden.

## Live-quiz (storskærm + mobil)

1. Åbn `host.html` på computeren, der er koblet til storskærmen. Vælg sprog for skærmen, antal spørgsmål, svartid (10–30 sek.), **temaer** (fx Personer og steder, Geografi, Tidslinje, Relationer, Bibelvers, Børnekirke), niveauinterval og – om ønsket – **bøger**. Tryk *Opret quiz*.
2. Storskærmen viser en 5-cifret kode og en QR-kode. Deltagerne åbner `play.html` (eller scanner QR-koden), vælger sprog og et midlertidigt brugernavn.
3. Tryk *Start*. Spørgsmålet vises på storskærmen på quizmasterens sprog og på hver mobil på deltagerens eget sprog.
4. Point: rigtigt svar giver 600 + op til 400 efter hurtighed, og den hurtigste med rigtigt svar får 200 ekstra. Efter hvert spørgsmål vises facit og den teologiske forklaring.
5. **Afslut quiz** (knap nederst på skærmen) giver mulighed for at vise vinderne nu, afbryde og slette quizzen eller fortsætte – praktisk hvis niveauet er for svært.
6. Til sidst vises top 3 på podiet.

Hvis storskærmens fane lukkes ved et uheld, kan quizzen genoptages fra opsætningsskærmen på samme computer.

### Opsætning af Firebase (kun første gang)

1. Gå til <https://console.firebase.google.com> og opret et projekt (Google Analytics kan slås fra).
2. **Authentication → Get started → Sign-in method → Anonymous → Enable.** Under *Settings → Authorized domains* skal `DITBRUGERNAVN.github.io` stå.
3. **Build → Realtime Database → Create database** (fx `europe-west1`, *locked mode*).
4. Fanen **Rules:** indsæt indholdet af `database_rules.json` og tryk *Publish*.
5. **Project settings → Your apps → Web (`</>`)**: registrér en app og kopiér `firebaseConfig` ind i `firebase-config.js`.

### Grænse på 100 samtidige deltagere

Firebases gratisplan (Spark) tillader **100 samtidige forbindelser**, og quizmasterens skærm tæller som én. Til events med over ca. 95 deltagere skal projektet opgraderes til Blaze (betaling efter forbrug – typisk få kroner for en aften; sæt et budget-alarm). Se <https://firebase.google.com/docs/database/usage/limits>.

## Opdatér siden på GitHub

Upload de ændrede filer til dit repository (Add file → Upload files, samme filnavne). **Behold din egen `firebase-config.js`.** Hvis en telefon eller computer viser gamle spørgsmål, så genindlæs siden (Ctrl+Shift+R, eller træk ned på mobil). Live-quizzen fortæller selv, hvis en deltager har en forældet side.

## Tilføj spørgsmål

I `questions.js`, én linje pr. spørgsmål, nederst i filen:

```js
add("gen", 40, 2, "2:1", ["Hvor blev Jesus født?", "Betlehem", ["Nazaret","Jerusalem","Kapernaum"], "Kort forklaring på dansk."],
                         ["Where was Jesus born?", "Bethlehem", ["Nazareth","Jerusalem","Capernaum"], "Short explanation in English."]);
```

Tema (`gen`, `pp`, `geo`, `time`, `rel`, `verse`, `char`, `kids`), bog (1–66), niveau (1–7), kapitel:vers, dansk, engelsk. Svarrækkefølgen blandes automatisk. Børnekirke-spørgsmål starter med en emoji og bruges kun til bøgerne 1, 2, 7, 9 og 40–43.

Bibelvers gengives med egne ord (parafrase), fordi Bibelen 1992 og NIV er ophavsretsbeskyttede.
