# Sjakklokke

En minimalistisk sjakklokke for 2 til 8 spillere, laget for å ligge på bordet mellom spillerne.

Åpne den på **https://klokke.jaernes.no**

- Ett felt per spiller. Trykk på ditt eget felt for å sende turen videre.
- Med 2 og 4 spillere deles skjermen i halvdeler og kvarter. Med 4 spillere står tallene diagonalt mot hjørnene. Med 3, eller 5 og flere (velg «N» og skriv antallet), deles den i like store kakestykker ut fra midten, og tallene plasseres og snus slik at de blir størst mulig i hvert stykke.
- Hold knappen i midten inne i ett sekund for bare å stoppe klokka. Et vanlig trykk setter klokka på pause og åpner innstillingene: antall spillere, tid per spiller, tillegg per trekk, lyd og fullskjerm.
- Lyd velges med tre knapper: ingen lyd, vibrasjon, eller lyd (som også vibrerer). Hold «Lyd» inne i ett sekund for å velge mellom en liten bjelle og et kort pip.
- Når en spiller går tom for tid, stopper klokka og ringer. Alle tidene blir stående synlige, og knappen i midten utvider seg til en pille med to valg. Pillen legger seg langs en delelinje på brettet, der det er plass.
  - Sløyfen starter på nytt med samme innstillinger. Den må trykkes to ganger.
  - «+1» åpner valget om ekstratid: til den spilleren, til alle, eller ingen. Der velges også hvor mye ekstratid som gis.
- En spiller som har gått tom for tid får en rød prikk over tallene sine, én for hver gang.
- Skjermen holdes våken så lenge siden er åpen.
- Virker uten nett etter første besøk.
- Kan installeres som app. Første gang siden åpnes, tilbyr den installering; på iPhone gjøres det med «Legg til på Hjem-skjerm» fra Del-menyen.

## Drift

Siden er én statisk fil, `index.html`, uten byggesteg. Den hostes med GitHub Pages fra `main`-greinen, og `CNAME`-fila peker den til `klokke.jaernes.no`.

Maks antall spillere settes i `CONFIG.maxPlayers` øverst i skriptet i `index.html`.

`sw.js` lagrer siden, ikonene og skriftene på enheten. Selve siden hentes alltid fersk når det er nett, så en ny versjon av `index.html` trenger ingen endring i `sw.js`. Legger du til nye filer som må virke uten nett, føres de opp i `FILES` der.

DNS hos domeneleverandøren:

| Type  | Navn     | Verdi                |
| ----- | -------- | -------------------- |
| CNAME | `klokke` | `jorgenjj.github.io` |

Skriftene i `fonts/` er Big Shoulders Display og Schibsted Grotesk, begge under SIL Open Font License.

De to korte videoklippene som er bakt inn i `index.html`, er hentet fra [NoSleep.js](https://github.com/richtr/NoSleep.js) (MIT) og brukes bare der nettleseren ikke støtter Screen Wake Lock.
