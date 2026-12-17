# WAIves · dati e widget

Le notizie AI di WAIves ("onde di cambiamento sull'AI") e il widget per iPhone che le mostra.
Il repository è **pubblico**: qui c'è solo quello che va anche sulla pagina pubblica, niente dell'area privata.

## Cosa c'è

| File | Cosa contiene | Chi lo cambia |
| --- | --- | --- |
| `data.json` | Le ultime 12 notizie per il widget | Il motore di WAIves, da solo, alle 6:20, 14:20 e 20:20 (non modificarlo a mano) |
| `widget/tema.json` | Il design del widget: colori, scritte, nomi e colori delle categorie | Francesco e Luigi |
| `widget/widget.js` | Il codice del widget, uguale per l'edizione personale e quella pubblica | Francesco e Luigi |

## Cambiare il design

- **Colori e scritte**: modifica `widget/tema.json`. Ogni widget lo rilegge da solo entro un'ora: la modifica arriva a tutti (Luigi, Francesco, widget personale e pubblico).
  - `personale` e `pubblica`: `scritta` (max 10 lettere), `fondo`, `accento`, `strato1` e `strato2` (le due carte sotto la pila).
  - `carta` (la carta davanti), `inchiostro` (il testo), `categorie` (nome max 24 lettere e colore).
  - I colori sono nel formato `#RRGGBB`. Un valore sbagliato viene ignorato e resta quello di base.
  - Tieni le due edizioni ben diverse: il personale e il pubblico non vanno confusi.
- **Struttura** (un pezzo nuovo, un'altra disposizione): modifica `widget/widget.js`. La riga `const PUB = false;` vale per l'edizione personale; il widget pubblico usa lo stesso file con `const PUB = true;`. I due widget di Luigi vengono aggiornati in automatico; il proprio widget ognuno lo aggiorna chiedendolo al suo Claude.

## Aggiungere il widget sul proprio iPhone

Nell'app Claude (iOS 26.4 o successivo) scrivi:

> Crea un widget per iPhone con il codice di https://github.com/Brain-Condiviso/waives-dati/blob/main/widget/widget.js nell'edizione pubblica (`const PUB = true;`). Le notizie e il design li legge da solo da questo repository: non serve nessuna attività pianificata.

Poi tieni premuta la schermata Home, aggiungi "Widgets" di Claude e scegli il widget.
