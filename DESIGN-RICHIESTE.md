# Richieste di design di Luigi (per Francesco)

Aggiornato il 18/12/2026. Il design lo cura Francesco. Qui ci sono i desideri di Luigi e le prove già scartate, così non si rifanno.

## Deciso
- Il nome si scrive **wAIves**, con la w minuscola. "AI" è evidenziato.
- Il nome intero è **wAIves *of change***. "of change" va sotto wAIves, più piccolo, in corsivo elegante, centrato e largo da inizio a fine quanto wAIves (vedi `pagina/index.html`, classi `.logo .lw` e `.oc`).
- Ogni notizia mostra la data e l'ora di uscita ("16 dic · ore 19:28").

## Assetto attuale (scelto da Luigi la notte del 17-18/12)
- **Tema «Onda viva»**: fondo mare scuro (#04121C → #0E4A5C), schede in vetro (bianco al 7,5% con sfocatura), testo #EAF7F8. È il blocco CSS «tema Onda viva» in fondo allo `<style>` di `pagina/index.html`.
- **Sfondo «Luce sott'acqua»**: i riflessi di luce del fondo di una piscina. Sono due strati SVG (feTurbulence) che si spostano piano (`.oceano .luce`). Ha preso il posto delle onde disegnate, che Luigi trovava troppo stilizzate.
- **Animazioni** (prese da un reel indicato da Luigi, senza la parte pubblicitaria): il titolo «Cosa c'è da fare / provare / proteggerti / scoprire» con la parola che rotola, la frase del giorno sotto in corsivo, un bagliore che segue il mouse, le notizie che arrivano inclinate, la scheda principale che si inclina in 3D, le schede che si sollevano al passaggio. Chi ha «riduci movimento» attivo le vede ferme.
- **Filtri**: gli stessi 6 della pagina, con Proteggiti per la sicurezza.
- **Widget**: scuri anche loro (`widget/tema.json`). Il personale ha fondo #061B29 con accento rosso, il pubblico #08182E con accento azzurro #7FE3EA. Da ora non sono più sempre chiari.
- Le bozze sono nello spazio di design (Claude Design): https://claude.ai/artifact/B9nAhkqy9NAiSm1qYLdAzo

## Desiderio di Luigi (da realizzare)
- Logo **meno stilizzato e più artistico**, in un pezzo unico (onda e scritta non separate).
- Sfondo della pagina con **acqua vera, animata, ultra realistica** (mare cristallino caraibico), non un azzurro piatto. Sopra va l'effetto **vetro/specchio** (glass).
- Pochi colori, niente slogan promozionali.

## Già provato e scartato da Luigi (17/12)
- 9 loghi in SVG: pennellata, w come onda, onda che si arriccia, acqua dentro le lettere, scritta sull'onda, onda sopra la parola, onde a pennino, w fatta di onde, tutto in serif.
- Logo azzurro chiaro con riflesso e onde disegnate in CSS: "orrenda".
- Acqua generata in WebGL (caustiche): "che schifo".
- Video vero di mare dall'alto (Mixkit 8677) con riquadri in vetro: "ancora male".
- I file delle prove sono nella cartella del progetto (logo/).

Video gratuiti di acqua: Mixkit (licenza libera), file `https://assets.mixkit.co/videos/<id>/<id>-720.mp4`.
