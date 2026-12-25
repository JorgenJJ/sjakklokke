# Sjakklokke

En minimalistisk sjakklokke for 2 til 4 spillere, laget for å ligge på bordet mellom spillerne.

Åpne den på **https://klokke.jaernes.no**

- Ett felt per spiller. Trykk på ditt eget felt for å sende turen videre.
- Knappen i midten setter klokka på pause og åpner innstillingene: antall spillere, tid per spiller, tillegg per trekk, diagonale tall, lyd og fullskjerm.
- Skjermen holdes våken så lenge siden er åpen.
- Kan installeres som app. Første gang siden åpnes, tilbyr den installering; på iPhone gjøres det med «Legg til på Hjem-skjerm» fra Del-menyen.

## Drift

Siden er én statisk fil, `index.html`, uten byggesteg. Den hostes med GitHub Pages fra `main`-greinen, og `CNAME`-fila peker den til `klokke.jaernes.no`.

DNS hos domeneleverandøren:

| Type  | Navn     | Verdi                |
| ----- | -------- | -------------------- |
| CNAME | `klokke` | `jorgenjj.github.io` |

De to korte videoklippene som er bakt inn i `index.html`, er hentet fra [NoSleep.js](https://github.com/richtr/NoSleep.js) (MIT) og brukes bare der nettleseren ikke støtter Screen Wake Lock.
