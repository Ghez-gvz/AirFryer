# Cosa cucino? — Cosori Turbo Blaze 6 L

Web app personale per la friggitrice ad aria **Cosori Turbo Blaze 6 L**.
Tutto statico (HTML + CSS + un po' di JavaScript): niente server, niente account,
funziona anche offline una volta aperta.

## Cosa fa

- **Cerca** — scrivi cosa vuoi cucinare (“alette di pollo croccanti”, “patatine surgelate”,
  “riscaldare la pizza”) e ottieni modalità, temperatura, tempo, minuti di preriscaldamento,
  spruzzate d'olio e consigli pratici. C'è anche un timer con suoneria.
- **Forno → AF** — converte temperatura e tempo di una ricetta da forno nei valori per la
  Cosori, scegliendo da sé la modalità più sensata in base al piatto.
- **Funzioni** — scheda di tutte le 10 modalità (default, range, ventola, crisper),
  tabella del preriscaldamento ed elenco completo degli alimenti.
- **Consigli** — i suggerimenti dello chef dal ricettario.

## Da dove vengono i dati

Dal ricettario ufficiale in dotazione (edizione italiana, pagg. 42-49): tabelle delle funzioni
di cottura, tabella del preriscaldamento, tabelle degli alimenti e consigli dello chef.

Due cose **non** vengono dal manuale e sono mie estrapolazioni:

- le schede marcate con il badge `stima` (alimenti non presenti nelle tabelle originali);
- il **conteggio delle spruzzate d'olio**, calcolato su uno spruzzino normale
  (~1 ml a spruzzata) e sulla quantità di riferimento di ogni scheda;
- la regolazione automatica dei tempi in base alla quantità nel cestello
  (Poca −10%, Pieno +18%).

In cucina vince sempre il controllo a vista: i tempi sono un punto di partenza.

## Come si usa in locale

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000
```

Da telefono conviene aggiungerla alla schermata Home: è una PWA, quindi parte a schermo
intero e continua a funzionare senza rete.

## Struttura

```
index.html             pagina unica con le quattro schede
css/style.css          stile
js/data.js             dati: modalità, preriscaldamento, alimenti, consigli
js/app.js              ricerca, calcoli, convertitore, timer
sw.js                  service worker per l'uso offline
manifest.webmanifest   per l'installazione come app
```

Per aggiungere un alimento basta una voce in `FOODS` dentro `js/data.js`.
