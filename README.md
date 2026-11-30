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
- **Ricette** — le 100 ricette del ricettario Cosori, con ingredienti, procedimento,
  temperatura, tempi, porzioni e la modalità corrispondente sul Turbo Blaze.
  Filtrabili per categoria e per ingrediente.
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

### Compatibilità delle ricette col Turbo Blaze

Verificata, non stimata:

- le 100 ricette stanno fra 150 e 205 °C, quindi **sono tutte impostabili tali e quali**
  sul Turbo Blaze (Air Fry 150-230, Bake 125-205, Frozen 150-230, Reheat 150-220).
  Nessuna ricetta richiede valori fuori portata.
- **non esiste una conversione uniforme** fra i due libretti: confrontando i 26 alimenti
  presenti in entrambi, la differenza di temperatura va da −15 a +70 °C e il rapporto
  dei tempi da 0,44 a 1,50 (solo 5 coppie su 26 entro il ±15%). Per questo l'app non
  applica nessuna formula automatica: sarebbe inventata.
- dove il libretto del Turbo Blaze copre lo stesso alimento (**58 ricette su 100**),
  la scheda ricetta mostra i valori ufficiali del tuo modello accanto a quelli della
  ricetta. Le associazioni sono state riviste a una a una; piatti impanati, ripieni o
  composti non hanno corrispondenza e restano senza riferimento.
- in **33 di quelle 58** la ricetta cuoce almeno il 25% più a lungo di quanto il tuo
  libretto preveda per lo stesso alimento (le ali di pollo: 30 minuti contro 16-18).
  In quei casi la scheda apre con un avviso in evidenza e **il timer parte dal minuto
  del primo controllo**, non dal tempo pieno della ricetta; un secondo pulsante tiene
  comunque il tempo originale.
- le 61 ricette che dicono "Selezionare Pollo/Bistecca/..." usano preset che il Turbo
  Blaze non ha: la scheda lo segnala e indica modalità, temperatura e tempo da impostare
  a mano.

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

Da telefono conviene aggiungerla alla schermata Home: è una PWA, quindi parte a schermo
intero e continua a funzionare senza rete.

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
