# Cosa cucino? — Cosori Turbo Blaze 6 L

Web app personale per la friggitrice ad aria **Cosori Turbo Blaze 6 L**.
Tutto statico (HTML + CSS + un po' di JavaScript): niente server, niente account,
funziona anche offline una volta aperta.

## Cosa fa

- **Cerca** — scrivi cosa vuoi cucinare (“alette di pollo croccanti”, “patatine surgelate”,
  “riscaldare la pizza”), con autocompletamento cliccabile mentre scrivi (schede e ricette,
  navigabile anche da tastiera), e ottieni modalità, temperatura, tempo, minuti di preriscaldamento,
  spruzzate d'olio e consigli pratici, più le ricette del ricettario che contengono
  quell'ingrediente. C'è anche un timer con suoneria.
- **Ricette** — le ricette del ricettario Cosori **confermate dal libretto del Turbo Blaze**:
  11 su 100. Ingredienti, procedimento, temperatura, tempi, porzioni, timer, e per ciascuna
  il motivo per cui è rimasta.
- **Forno → AF** — converte temperatura e tempo di una ricetta da forno nei valori per la
  Cosori, scegliendo da sé la modalità più sensata in base al piatto.
- **Funzioni** — scheda di tutte le 10 modalità (default, range, ventola, crisper),
  tabella del preriscaldamento, tabella dei preset del ricettario ed elenco completo
  degli alimenti.
- **Consigli** — i suggerimenti dello chef dal libretto.

## Da dove vengono i dati

Due fonti diverse, sempre distinte nell'interfaccia:

1. **Libretto del Turbo Blaze** (ed. italiana, pagg. 42-49) — funzioni di cottura,
   preriscaldamento, tabelle degli alimenti, consigli dello chef. È la fonte giusta
   per questa macchina.
2. **Ricettario Cosori** per i modelli CP158-AF / CP137-AF / CS158-AF / CS137-AF
   (Premium e Smart) — le 100 ricette e la tabella “Giocare con i Preset”.
   Il Turbo Blaze è una macchina diversa e più potente: le ricette restano
   ottimi riferimenti, ma conviene controllare la cottura 2-3 minuti prima.
   Testo estratto automaticamente dal PDF e non riscritto.

### Perché ci sono solo 11 ricette

Il ricettario è scritto per Premium e Smart, non per il Turbo Blaze, e i due libretti non
sono convertibili uno nell'altro: sui 26 alimenti presenti in entrambi la differenza di
temperatura va da −15 a +70 °C e il rapporto dei tempi da 0,44 a 1,50. Nessuna formula
può colmare quel divario senza inventare.

Quindi l'app tiene solo le ricette **corroborate da due fonti Cosori indipendenti**: il
ricettario e il libretto del Turbo Blaze devono indicare, per lo stesso alimento e lo
stesso taglio, una temperatura che differisce al massimo di 15 °C e tempi entro il 25%.
Sono 11. Le altre 89 sono state tolte:

- 42 non hanno alcun riscontro nel libretto del Turbo Blaze (tofu croccante, stromboli,
  uovo allo scotch, soufflé…): nessun modo di verificarle;
- 42 sono in contrasto col libretto (le ali di pollo: 30 minuti contro 16-18);
- 5 avevano un accostamento mio troppo grossolano (braciole **senza** osso accostate alla
  scheda "con osso", patate dolci a 25 mm contro 6 mm, gamberi impanati nel cocco…).

Restano nel repository: `git show 8423dcd:js/recipes.js` contiene tutte e 100 le ricette
estratte dal PDF, se un domani servissero.

Non vengono da nessun manuale, e sono estrapolazioni mie:

- le schede alimento marcate col badge `stima`;
- il **conteggio delle spruzzate d'olio**, calcolato su uno spruzzino normale
  (~1 ml a spruzzata) e sulla quantità di riferimento di ogni scheda;
- la regolazione dei tempi in base alla quantità nel cestello (Poca −10%, Pieno +18%);
- l'abbinamento ricetta → modalità del Turbo Blaze e l'accostamento ricetta → scheda del libretto.

In cucina vince sempre il controllo a vista: i tempi sono un punto di partenza.

## Come si usa in locale

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000
```

## Installarla sul telefono

L'app è una PWA completa: manifest, service worker, icone 192/512 e apple-touch-icon.
Servita da un host HTTPS si installa sulla schermata Home e funziona **senza rete**
(verificato: a rete staccata la pagina si ricarica con tutti i dati).

- **Android / Chrome**: menu ⋮ → *Installa app* (o *Aggiungi a schermata Home*).
- **iPhone / Safari**: Condividi → *Aggiungi alla schermata Home*.

Serve un'origine HTTPS vera: dal link di un artifact di Claude il service worker è
bloccato dalla sandbox, quindi si ottiene solo un segnalibro che apre claude.ai.
Con GitHub Pages (repository pubblico) o un qualsiasi host statico si ottiene invece
l'app vera e propria.

## Struttura

```
index.html             pagina unica con le cinque schede
css/style.css          stile
js/data.js             modalità, preriscaldamento, alimenti, consigli, preset
js/recipes.js          le 100 ricette (generate dal PDF del ricettario)
js/app.js              ricerca, calcoli, convertitore, timer
sw.js                  service worker per l'uso offline
manifest.webmanifest   per l'installazione come app
```

Per aggiungere un alimento basta una voce in `FOODS` dentro `js/data.js`.
