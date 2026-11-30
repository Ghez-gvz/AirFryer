/* ====================================================================
   DATI — Cosori Turbo Blaze 6 L
   Tutto ciò che è marcato source:'manuale' viene dal ricettario
   ufficiale (pagg. 42-49, edizione IT). Ciò che è marcato
   source:'stima' è una mia estrapolazione ragionata: usalo come
   punto di partenza e controlla la cottura.
   ==================================================================== */

/* --- Funzioni di cottura (pagg. 43-44) --------------------------- */
const MODES = {
  airfry: {
    id: 'airfry', name: 'Air Fry', it: 'Friggitrice ad Aria',
    desc: 'Funzione di cottura generale, ottimale per alimenti croccanti: alette di pollo, hamburger, patatine fritte.',
    defTime: 10, defTemp: 195, minTemp: 150, maxTemp: 230,
    minTime: 1, maxTime: 60, fan: 5, crisper: true
  },
  roast: {
    id: 'roast', name: 'Roast', it: 'Arrostire',
    desc: 'Temperatura leggermente più alta per rifinire i piatti e dare sapore e consistenza arrostita a verdure e carni.',
    defTime: 12, defTemp: 220, minTemp: 175, maxTemp: 230,
    minTime: 1, maxTime: 60, fan: 5, crisper: true
  },
  grill: {
    id: 'grill', name: 'Grill', it: 'Grigliare',
    desc: 'Temperatura elevata per rifinire, sciogliere i formaggi, tostare o scottare le carni.',
    defTime: 5, defTemp: 230, minTemp: 220, maxTemp: 230,
    minTime: 1, maxTime: 30, fan: 5, crisper: true
  },
  frozen: {
    id: 'frozen', name: 'Frozen', it: 'Congelato',
    desc: 'Temperatura più elevata per rendere croccanti i surgelati: crocchette, patatine, crocchette di pollo.',
    defTime: 14, defTemp: 200, minTemp: 150, maxTemp: 230,
    minTime: 1, maxTime: 30, fan: 5, crisper: true
  },
  reheat: {
    id: 'reheat', name: 'Reheat', it: 'Riscaldare',
    desc: 'Funzione ottimale per riscaldare gli avanzi senza seccarli.',
    defTime: 5, defTemp: 200, minTemp: 150, maxTemp: 220,
    minTime: 1, maxTime: 60, fan: 4, crisper: true
  },
  bake: {
    id: 'bake', name: 'Bake', it: 'Cuocere al Forno',
    desc: 'La soluzione ideale per muffin, torte e prodotti da forno.',
    defTime: 20, defTemp: 165, minTemp: 125, maxTemp: 205,
    minTime: 1, maxTime: 60, fan: 3, crisper: true
  },
  dry: {
    id: 'dry', name: 'Dry', it: 'Asciugare / Essiccare',
    desc: 'Essicca frutta, carne e salumi, come un normale disidratatore.',
    defTime: 360, defTemp: 55, minTemp: 35, maxTemp: 95,
    minTime: 15, maxTime: 1440, fan: 1, crisper: true
  },
  proof: {
    id: 'proof', name: 'Proof', it: 'Lievitare',
    desc: 'Per far lievitare gli impasti o fermentare lo yogurt.',
    defTime: 60, defTemp: 30, minTemp: 30, maxTemp: 45,
    minTime: 15, maxTime: 720, fan: 1, crisper: false
  },
  preheat: {
    id: 'preheat', name: 'Preheat', it: 'Preriscaldamento',
    desc: 'Garantisce una cottura più omogenea per gli alimenti.',
    defTime: 4, defTemp: 205, minTemp: 75, maxTemp: 230,
    minTime: 2, maxTime: 10, fan: 4, crisper: true
  },
  warm: {
    id: 'warm', name: 'Warm', it: 'Mantieni caldo',
    desc: 'Mantiene le pietanze a temperatura ideale prima di servirle.',
    defTime: 30, defTemp: 75, minTemp: 75, maxTemp: 75,
    minTime: 1, maxTime: 60, fan: 2, crisper: true
  }
};

/* --- Tabella preriscaldamento (pag. 42) -------------------------- */
const PREHEAT_TABLE = [
  { min: 175, max: 230, minutes: 4 },
  { min: 115, max: 170, minutes: 3 },
  { min: 75,  max: 110, minutes: 2 }
];

/* --- Alimenti ----------------------------------------------------
   oil = [min, max] spruzzate di olio con lo spruzzino, per la
   quantità di riferimento indicata. Modello mio (1 spruzzata ~ 1 ml),
   non presente nel manuale.
   ------------------------------------------------------------------ */
const FOODS = [
/* ===== POLLAME ===== */
{ id:'petto-pollo', name:'Petto di pollo (senza osso)', group:'Pollame', mode:'airfry',
  temp:200, tMin:15, tMax:18, qty:'4-6 pezzi, 225-285 g', size:'—', oil:[4,6], flip:true, source:'manuale',
  alias:['petto','pollo','petti di pollo','chicken breast','fesa','sovracoscia disossata'],
  tips:['Gira a metà cottura.','Lascia riposare 5-10 minuti prima di tagliarlo, così i succhi si ridistribuiscono.','Al cuore deve arrivare a 75 °C.'] },
{ id:'coscette-pollo', name:'Coscette di pollo', group:'Pollame', mode:'airfry',
  temp:200, tMin:14, tMax:16, qty:'6 pezzi', size:'—', oil:[2,3], flip:true, source:'manuale',
  alias:['coscette','fusi','fusi di pollo','drumstick','cosciotti'],
  tips:['Gira a metà cottura.','Pelle verso l\'alto negli ultimi minuti per renderla croccante.'] },
{ id:'cosce-pollo', name:'Cosce di pollo (non disossate)', group:'Pollame', mode:'airfry',
  temp:200, tMin:12, tMax:14, qty:'4 pezzi', size:'—', oil:[2,3], flip:true, source:'manuale',
  alias:['cosce','coscia','sovracosce','sovracoscia','thigh'],
  tips:['Parti con la pelle verso il basso, gira a metà.'] },
{ id:'alette-pollo', name:'Alette di pollo', group:'Pollame', mode:'airfry',
  temp:200, tMin:16, tMax:18, qty:'0,9 kg', size:'—', oil:[3,4], flip:true, source:'manuale',
  alias:['alette','ali','ali di pollo','wings','chicken wings','alucce'],
  tips:['Asciuga bene le alette prima di condirle: più sono asciutte, più vengono croccanti.','Scuoti il cestello a metà cottura.'] },
{ id:'pollo-intero', name:'Pollo intero', group:'Pollame', mode:'airfry',
  temp:180, tMin:55, tMax:90, qty:'2,3 kg', size:'—', oil:[8,12], flip:true, source:'manuale',
  alias:['pollo intero','pollo arrosto','gallina','whole chicken'],
  tips:['Inizia con il petto verso il basso e gira a circa metà cottura.','Togli il piatto crisper se serve spazio in altezza.','Al cuore 75 °C; lascia riposare 10 minuti.'] },
{ id:'nuggets', name:'Crocchette / nuggets di pollo (surgelati)', group:'Surgelati', mode:'frozen',
  temp:195, tMin:7, tMax:9, qty:'285-680 g', size:'—', oil:[0,0], flip:true, frozen:true, source:'manuale',
  alias:['nuggets','crocchette di pollo','polpette di pollo','bocconcini di pollo','chicken nuggets'],
  tips:['Niente olio: sono già pre-fritti.','Scuoti il cestello a metà.','Non scongelare: cuoci da congelati.'] },

/* ===== MANZO ===== */
{ id:'costata', name:'Costata con osso', group:'Manzo', mode:'grill',
  temp:230, tMin:8, tMax:8, qty:'340 g', size:'2,5 cm', oil:[2,2], flip:true, source:'manuale',
  alias:['costata','bistecca con osso','ribeye','entrecote','fiorentina'],
  tips:['Tira fuori la carne 30 minuti prima: cuoce più in fretta e in modo uniforme.','Gira a metà.','Riposo di 5-10 minuti prima di tagliare.'] },
{ id:'spiedini-manzo', name:'Spiedini di manzo', group:'Manzo', mode:'grill',
  temp:230, tMin:6, tMax:8, qty:'450 g', size:'cubetti da 2,5 cm', oil:[3,4], flip:true, source:'manuale',
  alias:['spiedini','spiedino','kebab','arrosticini','stecchini'],
  tips:['Usa spiedini corti che stiano nel cestello, meglio in metallo.','Gira a metà cottura.'] },
{ id:'hamburger', name:'Hamburger', group:'Manzo', mode:'grill',
  temp:225, tMin:7, tMax:10, qty:'6 pezzi da 110 g', size:'1,25-1,90 cm', oil:[0,2], flip:true, source:'manuale',
  alias:['hamburger','burger','svizzera','medaglioni di carne','polpette schiacciate'],
  tips:['Non schiacciare con la paletta durante la cottura.','Formaggio sopra nell\'ultimo minuto: si scioglie perfettamente.'] },
{ id:'bistecca', name:'Bistecca di manzo', group:'Manzo', mode:'grill',
  temp:230, tMin:9, tMax:15, qty:'0,45-0,9 kg', size:'2,5 cm', oil:[2,3], flip:true, source:'manuale',
  alias:['bistecca','steak','controfiletto','filetto di manzo','tagliata','roast beef'],
  tips:['Carne a temperatura ambiente da 30 minuti.','9-11 min per al sangue, 12-15 per ben cotta (dipende dallo spessore).','Riposo 5-10 minuti.'] },

/* ===== MAIALE E AGNELLO ===== */
{ id:'costolette-maiale', name:'Costolette di maiale (con osso)', group:'Maiale e agnello', mode:'roast',
  temp:220, tMin:5, tMax:12, qty:'4 pezzi', size:'spessore 1,25-3,80 cm', oil:[2,3], flip:true, source:'manuale',
  alias:['costolette di maiale','braciole','braciola','costine','nodino','pork chop'],
  tips:['Il tempo cambia molto con lo spessore: 5-6 min se sottili, 10-12 se spesse.','Gira a metà.'] },
{ id:'filetto-maiale', name:'Filetto di maiale', group:'Maiale e agnello', mode:'airfry',
  temp:195, tMin:18, tMax:22, qty:'0,45 kg', size:'intero', oil:[3,4], flip:true, source:'manuale',
  alias:['filetto di maiale','lonza','arista','pork tenderloin'],
  tips:['Gira a metà cottura.','Riposo di 5-10 minuti prima di affettare.'] },
{ id:'pancetta', name:'Pancetta / bacon', group:'Maiale e agnello', mode:'airfry',
  temp:165, tMin:5, tMax:7, qty:'6 fette', size:'intere', oil:[0,0], flip:false, source:'manuale',
  alias:['pancetta','bacon','guanciale','fette di pancetta'],
  tips:['Niente olio: il grasso esce da solo.','Fette in un solo strato, senza sovrapporle.','Svuota il grasso dal cestello se fai più infornate.'] },
{ id:'polpette', name:'Polpette', group:'Maiale e agnello', mode:'airfry',
  temp:200, tMin:10, tMax:14, qty:'15-18 pezzi', size:'5 cm', oil:[3,4], flip:true, source:'manuale',
  alias:['polpette','polpettine','meatball','polpetta'],
  tips:['Scuoti il cestello a metà cottura.','Lasciale distanziate: se si toccano non rosolano.'] },
{ id:'hotdog', name:'Hot dog / würstel', group:'Maiale e agnello', mode:'airfry',
  temp:195, tMin:4, tMax:5, qty:'4 pezzi', size:'2,5 cm', oil:[0,1], flip:true, source:'manuale',
  alias:['hot dog','hotdog','wurstel','würstel','salsicce di wurstel'],
  tips:['Incidi la superficie per evitare che scoppino.'] },
{ id:'costolette-agnello', name:'Costolette di agnello', group:'Maiale e agnello', mode:'airfry',
  temp:195, tMin:6, tMax:9, qty:'5-6 pezzi', size:'2,5 cm', oil:[2,3], flip:true, source:'manuale',
  alias:['agnello','costolette di agnello','carrè di agnello','abbacchio'],
  tips:['Gira a metà cottura.','Riposo di 5 minuti.'] },
{ id:'salsicce', name:'Salsicce fresche', group:'Maiale e agnello', mode:'airfry',
  temp:190, tMin:12, tMax:15, qty:'4-6 pezzi', size:'intere', oil:[0,0], flip:true, source:'stima',
  alias:['salsiccia','salsicce','luganega','sausage'],
  tips:['Non bucarle: restano più succose (ma controlla che non scoppino).','Gira a metà cottura.','Niente olio: il grasso basta e avanza.'] },

/* ===== PESCE ===== */
{ id:'salmone', name:'Filetto di salmone', group:'Pesce e frutti di mare', mode:'airfry',
  temp:190, tMin:6, tMax:10, qty:'220 g', size:'2,5 cm', oil:[2,2], flip:false, source:'manuale',
  alias:['salmone','filetto di salmone','trancio di salmone','salmon'],
  tips:['Pelle verso il basso, non serve girarlo.','6-7 min per il cuore rosato, 9-10 per ben cotto.'] },
{ id:'pesce-bianco', name:'Filetto di pesce bianco', group:'Pesce e frutti di mare', mode:'airfry',
  temp:195, tMin:8, tMax:12, qty:'170-220 g', size:'spessore 2,5-5 cm', oil:[2,3], flip:false, source:'manuale',
  alias:['pesce bianco','merluzzo','orata','branzino','platessa','nasello','filetto di pesce','spigola'],
  tips:['Carta forno sotto se il filetto è delicato: non si attacca e non si sfalda.'] },
{ id:'aragosta', name:'Coda di aragosta', group:'Pesce e frutti di mare', mode:'airfry',
  temp:195, tMin:5, tMax:10, qty:'6 pezzi', size:'—', oil:[2,3], flip:false, source:'manuale',
  alias:['aragosta','astice','coda di aragosta','lobster'],
  tips:['Incidi il guscio e apri a libro prima della cottura.','Burro o olio in superficie a metà.'] },
{ id:'gamberetti', name:'Gamberetti', group:'Pesce e frutti di mare', mode:'airfry',
  temp:190, tMin:5, tMax:5, qty:'570 g', size:'grandi', oil:[2,3], flip:true, source:'manuale',
  alias:['gamberetti','gamberi','mazzancolle','shrimp','scampi'],
  tips:['Cottura lampo: controlla a 4 minuti, oltre diventano gommosi.','Scuoti il cestello a metà.'] },
{ id:'bastoncini-pesce', name:'Filetti / bastoncini di pesce surgelati', group:'Surgelati', mode:'frozen',
  temp:200, tMin:8, tMax:8, qty:'450 g', size:'—', oil:[0,0], flip:true, frozen:true, source:'manuale',
  alias:['bastoncini di pesce','bastoncini findus','filetti di pesce surgelati','fish stick','cotoletta di pesce'],
  tips:['Da congelati, senza scongelare.','Gira a metà.'] },

/* ===== PATATE ===== */
{ id:'patatine-sottili', name:'Patatine fritte (taglio sottile)', group:'Patate', mode:'airfry',
  temp:205, tMin:13, tMax:15, qty:'0,70 kg', size:'0,6 cm', oil:[4,6], flip:true, source:'manuale',
  alias:['patatine','patatine fritte','french fries','patate fritte','julienne','patatine sottili','fries'],
  tips:['Se sono patate fresche: ammollo in acqua fredda 30 min, poi asciuga benissimo.','Scuoti il cestello 2 volte durante la cottura.','Sala a fine cottura.'] },
{ id:'patatine-spesse', name:'Patatine fritte (taglio spesso) / a spicchi', group:'Patate', mode:'airfry',
  temp:215, tMin:12, tMax:14, qty:'0,70 kg', size:'1,25 cm', oil:[5,7], flip:true, source:'manuale',
  alias:['patate a spicchi','spicchi','patatine spesse','steak fries','patate a bastoncino','wedges'],
  tips:['Scuoti il cestello a metà.','Non riempire oltre metà cestello o non diventano croccanti.'] },
{ id:'patate-dolci', name:'Patate dolci', group:'Patate', mode:'airfry',
  temp:200, tMin:11, tMax:13, qty:'0,70 kg', size:'0,6 cm', oil:[4,5], flip:true, source:'manuale',
  alias:['patate dolci','patata dolce','batata','sweet potato'],
  tips:['Scuoti a metà cottura.'] },
{ id:'patate-forno', name:'Patate al forno (intere)', group:'Patate', mode:'bake',
  temp:195, tMin:28, tMax:32, qty:'250-285 g', size:'intere', oil:[2,3], flip:true, source:'manuale',
  alias:['patate al forno','patata al cartoccio','patate intere','baked potato'],
  tips:['Buca la buccia con la forchetta prima di infornare.','Gira a metà cottura.'] },
{ id:'crocchette-patate', name:'Crocchette di patate (surgelate)', group:'Surgelati', mode:'frozen',
  temp:200, tMin:10, tMax:10, qty:'0,70 kg', size:'—', oil:[0,0], flip:true, frozen:true, source:'manuale',
  alias:['crocchette di patate','hash brown','rosti','patate duchessa','tater tots'],
  tips:['Niente olio.','Scuoti il cestello a metà.'] },

/* ===== VERDURE ===== */
{ id:'pannocchia', name:'Pannocchia di mais', group:'Verdure', mode:'airfry',
  temp:195, tMin:8, tMax:12, qty:'4 pannocchie', size:'intere', oil:[3,4], flip:true, source:'manuale',
  alias:['pannocchia','mais','granturco','corn'],
  tips:['Gira a metà cottura.'] },
{ id:'verdure-radice', name:'Verdure a radice miste', group:'Verdure', mode:'roast',
  temp:220, tMin:8, tMax:10, qty:'4 tazze (~500 g)', size:'cubetti da 2,5 cm', oil:[4,5], flip:true, source:'manuale',
  alias:['verdure a radice','carote','patate e carote','verdure miste','tuberi','sedano rapa','pastinaca','verdure al forno'],
  tips:['Cubetti tutti della stessa misura: cuociono insieme.','Scuoti il cestello a metà.'] },
{ id:'broccoli', name:'Broccoli', group:'Verdure', mode:'roast',
  temp:220, tMin:5, tMax:7, qty:'4 tazze', size:'cimette piccole', oil:[3,4], flip:true, source:'manuale',
  alias:['broccoli','broccolo','cavolfiore','cimette'],
  tips:['Se le cimette sono molto asciutte, una spruzzata in più evita che si bruciacchino le punte.'] },
{ id:'cavoletti', name:'Cavoletti di Bruxelles', group:'Verdure', mode:'airfry',
  temp:215, tMin:8, tMax:12, qty:'0,70 kg', size:'divisi in quattro', oil:[4,5], flip:true, source:'manuale',
  alias:['cavoletti','cavolini','bruxelles','brussels sprouts'],
  tips:['Taglio verso il basso all\'inizio, poi scuoti a metà.'] },
{ id:'zucchine', name:'Zucchine / zucca', group:'Verdure', mode:'airfry',
  temp:195, tMin:6, tMax:8, qty:'4 tazze', size:'fette da 2,5 cm', oil:[3,4], flip:true, source:'manuale',
  alias:['zucchine','zucchina','zucca','melanzane','squash','peperoni'],
  tips:['Sala a fine cottura: il sale prima fa uscire acqua e le ammorbidisce.','Scuoti a metà.'] },

/* ===== SURGELATI ===== */
{ id:'pizza', name:'Pizza (surgelata o fresca farcita)', group:'Surgelati', mode:'bake',
  temp:165, tMin:10, tMax:12, qty:'250 g', size:'20 cm', oil:[0,1], flip:false, frozen:true, source:'manuale',
  alias:['pizza','pizzetta','focaccia farcita','margherita'],
  tips:['Deve stare nel cestello senza toccare la resistenza: max ~20 cm.','Se vuoi il bordo più colorito, ultimi 2 minuti in Grill.'] },
{ id:'patatine-surgelate', name:'Patatine fritte surgelate', group:'Surgelati', mode:'frozen',
  temp:200, tMin:12, tMax:16, qty:'0,5-0,7 kg', size:'—', oil:[0,0], flip:true, frozen:true, source:'stima',
  alias:['patatine surgelate','patate surgelate','patatine da freezer','french fries surgelate','patatine congelate','patatine fritte surgelate'],
  tips:['Da congelate, senza scongelare e senza olio: sono gia pre-fritte.','Scuoti il cestello due volte.','Un solo strato: se sono ammucchiate restano molli.','Sala appena escono.'] },
{ id:'crocchette', name:'Crocchette (surgelate)', group:'Surgelati', mode:'frozen',
  temp:205, tMin:8, tMax:10, qty:'12-16 pezzi', size:'5-7,5 cm', oil:[0,0], flip:true, frozen:true, source:'manuale',
  alias:['crocchette','supplì','arancini','panzerotti','olive ascolane','frittura mista surgelata'],
  tips:['Da congelate, senza scongelare.','Scuoti il cestello a metà.'] },
{ id:'mozzarelline', name:'Bastoncini di mozzarella', group:'Surgelati', mode:'frozen',
  temp:200, tMin:6, tMax:7, qty:'570 g', size:'2,5 cm', oil:[0,0], flip:true, frozen:true, source:'manuale',
  alias:['mozzarella in carrozza','bastoncini di mozzarella','mozzarelline','mozzarella sticks'],
  tips:['Occhio al tempo: se straborda il formaggio hai esagerato di un minuto.'] },
{ id:'anelli-cipolla', name:'Anelli di cipolla', group:'Surgelati', mode:'frozen',
  temp:200, tMin:8, tMax:8, qty:'0,45 kg', size:'spessore 1,25 cm', oil:[0,0], flip:true, frozen:true, source:'manuale',
  alias:['anelli di cipolla','onion rings','cipolla fritta'],
  tips:['Un solo strato, scuoti a metà.'] },

/* ===== PRODOTTI DA FORNO ===== */
{ id:'involtini-cannella', name:'Involtini alla cannella', group:'Prodotti da forno', mode:'bake',
  temp:165, tMin:12, tMax:15, qty:'9 pezzi', size:'—', oil:[0,0], flip:false, source:'manuale',
  alias:['cinnamon roll','involtini alla cannella','girelle','brioche','cornetti'],
  tips:['Glassa solo dopo la cottura.'] },
{ id:'biscotti', name:'Biscotti', group:'Prodotti da forno', mode:'bake',
  temp:190, tMin:11, tMax:13, qty:'8-9 pezzi', size:'rotelle da 7,5 cm', oil:[0,0], flip:false, source:'manuale',
  alias:['biscotti','cookies','frollini','biscotto'],
  tips:['Carta forno sotto.','Escono ancora morbidi: induriscono raffreddandosi.'] },
{ id:'muffin', name:'Cupcake / muffin', group:'Prodotti da forno', mode:'bake',
  temp:160, tMin:10, tMax:13, qty:'9 pezzi', size:'—', oil:[0,0], flip:false, source:'manuale',
  alias:['muffin','cupcake','tortine','dolcetti','madeleine'],
  tips:['Pirottini in carta o silicone.','Prova stecchino: deve uscire asciutto.'] },
{ id:'quick-bread', name:'Quick bread / panini veloci', group:'Prodotti da forno', mode:'bake',
  temp:165, tMin:20, tMax:20, qty:'teglia per mini pagnotte', size:'7,5 x 13 x 5 cm', oil:[0,0], flip:false, source:'manuale',
  alias:['pane','pagnotta','plumcake salato','panini','quick bread','banana bread'],
  tips:['Se la superficie colorisce troppo presto, coprila con un foglio di alluminio.'] },
{ id:'torta', name:'Torta', group:'Prodotti da forno', mode:'bake',
  temp:165, tMin:20, tMax:20, qty:'stampo da 20 cm', size:'rotelle da 20 cm', oil:[0,0], flip:false, source:'manuale',
  alias:['torta','cake','ciambella','crostata','dolce'],
  tips:['Stampo da max 20 cm.','Prova stecchino prima di sfornare.'] },
{ id:'toast', name:'Toast / pane tostato', group:'Prodotti da forno', mode:'grill',
  temp:220, tMin:4, tMax:6, qty:'4 fette di pane bianco', size:'—', oil:[0,0], flip:true, source:'manuale',
  alias:['toast','pane tostato','bruschetta','crostini','tramezzino caldo'],
  tips:['Gira a metà per entrambi i lati.','Se metti formaggio sopra, bastano 3 minuti.'] },

/* ===== VARIE / FUNZIONI SPECIALI ===== */
{ id:'avanzi', name:'Avanzi in generale', group:'Varie', mode:'reheat',
  temp:200, tMin:3, tMax:5, qty:'1 porzione', size:'—', oil:[0,1], flip:false, source:'manuale',
  alias:['avanzi','riscaldare','riscaldare avanzi','rigenerare','ieri sera','resti'],
  tips:['Patatine, alette e fritti: 200 °C per 3 minuti, tornano croccanti.','Proteine e verdure: 160-190 °C, tempi più lunghi e temperatura più bassa.','In ogni caso le proteine vanno riscaldate ad almeno 75 °C.'] },
{ id:'pizza-avanzata', name:'Pizza avanzata', group:'Varie', mode:'reheat',
  temp:180, tMin:3, tMax:4, qty:'1-2 fette', size:'—', oil:[0,0], flip:false, source:'stima',
  alias:['pizza avanzata','fetta di pizza','pizza di ieri','pizza riscaldata'],
  tips:['Fondo croccante e mozzarella che si scioglie di nuovo senza seccarsi.'] },
{ id:'frutta-essiccata', name:'Frutta / carne da essiccare', group:'Varie', mode:'dry',
  temp:55, tMin:360, tMax:360, qty:'un solo strato', size:'fette sottili', oil:[0,0], flip:false, source:'manuale',
  alias:['essiccare','disidratare','frutta secca','jerky','chips di frutta','mele essiccate'],
  tips:['Fette sottili e tutte uguali, in un solo strato, con il piatto crisper inserito.','Se marini qualcosa che può sgocciolare, foderamento con carta forno.'] },
{ id:'lievitazione', name:'Far lievitare un impasto', group:'Varie', mode:'proof',
  temp:30, tMin:60, tMax:60, qty:'1 ciotola', size:'—', oil:[0,0], flip:false, source:'manuale',
  alias:['lievitare','lievitazione','impasto','pasta della pizza','yogurt','far lievitare'],
  tips:['Togli il piatto crisper e usa una ciotola che entri nel cestello.','Copri bene con pellicola, altrimenti l\'impasto fa la crosta.','Se la ricetta dice "in luogo caldo", lascia 30 °C.'] }
];

/* --- Consigli dallo Chef (pagg. 48-49) --------------------------- */
const TIPS = [
  { t:'Troppo cibo insieme', d:'Un cestello sovraccarico impedisce la rosolatura e allunga i tempi. Meglio due infornate che una strapiena.' },
  { t:'Due alimenti per volta', d:'Puoi cuocere due cose insieme se richiedono stessa temperatura e stesso tempo, e se i sapori non si contaminano.' },
  { t:'Spruzzare con olio', d:'Evita gli spray da cucina con propellenti: rovinano il rivestimento. Usa uno spruzzino riempito con il tuo olio. Una spruzzata di olio prima della cottura esalta doratura e croccantezza.' },
  { t:'Lasciare riposare', d:'Carne spessa fuori dal frigo 30 minuti prima di cuocerla. Dopo la cottura, bistecche e pollame riposano 5-10 minuti prima di essere serviti.' },
  { t:'Conversione delle ricette', d:'Dal forno tradizionale alla friggitrice: abbassa la temperatura di 4-10 °C e riduci il tempo del 20%. Esempio del manuale: 175 °C per 20 min diventano 160 °C per 16 min.' },
  { t:'Pulizia facile', d:'Fodera piatto o cestello con alluminio, carta forno o tappetino in silicone. MAI carta forno nel cestello senza cibo sopra: rischio incendio.' },
  { t:'Usare sempre il guanto da forno', d:'Cestello e piatto crisper restano caldissimi durante e dopo la cottura.' },
  { t:'Alimenti surgelati', d:'Ali, patatine, taquitos e simili vanno cotti da congelati, senza olio aggiunto. Le verdure surgelate invece vanno scongelate e asciugate prima, altrimenti diventano molli.' },
  { t:'Tecnica di impanatura', d:'Farina, poi uovo, poi pangrattato, schiacciando bene perché aderisca. Così l\'impanatura resta croccante e non vola via con la ventola.' },
  { t:'Riscaldare e dare nuova croccantezza', d:'Fritti e patatine: 200 °C per 3 minuti in modalità crisp. Proteine e verdure: 160-190 °C, più a lungo. Le proteine vanno sempre riscaldate ad almeno 75 °C.' },
  { t:'Disidratazione (DRY)', d:'Funziona come un normale disidratatore, con il piatto crisper inserito. Per marinate appiccicose, fodera con carta forno.' },
  { t:'Proof (lievitazione)', d:'Usa una ciotola che entri nel cestello (togli il piatto crisper) e avvolgila nella pellicola per evitare la crosta.' },
  { t:'Piatto crisper', d:'Solleva gli alimenti per un flusso d\'aria a 360°: va usato quasi sempre. Toglilo solo per alimenti molto grandi, ciotole o ricette speciali.' },
  { t:'Preriscaldamento', d:'Preriscalda sempre prima di mettere il cibo dentro, a meno che la friggitrice non sia già calda da una cottura precedente. Senza preriscaldamento il cibo non cuoce in modo uniforme.' }
];

/* --- Tabella "Giocare con i Preset" (ricettario Cosori, pagg. 5-6) ----
   Attenzione: sono i preset dei modelli Premium/Smart (CP158-AF, CP137-AF,
   CS158-AF, CS137-AF), non del Turbo Blaze. Valgono come riferimento
   incrociato; per il Turbo Blaze fa fede la tabella del suo libretto.
   --------------------------------------------------------------------- */
const BOOK_PRESETS = [
  { g:'Bistecca', rows:[
    ['Bistecca: ribeye, controfiletto, filetto', 205, '6 (al sangue) / 8 (media) / 10 (ben cotta)', ''],
    ['Hamburger', 205, '10', ''],
    ['Polpette di manzo', 205, '8', ''],
    ['Salsiccia', 205, '8-12', ''],
    ['Braciola di maiale, senza osso', 205, '12-14', ''],
    ['Braciola di maiale, con osso', 205, '16-18', '']]},
  { g:'Frutti di mare', rows:[
    ['Salmone', 175, '8', ''],
    ['Tilapia', 175, '6-8', ''],
    ['Pesce spada', 175, '8-10', '']]},
  { g:'Gamberetto', rows:[
    ['Gamberetto', 190, '6-10', 'agitare'],
    ['Gamberi giganti', 190, '8-10', 'agitare']]},
  { g:'Bacon', rows:[
    ['Bacon', 160, '6-8', ''],
    ['Pancetta', 160, '10', ''],
    ['Prosciutto di Parma', 160, '6', '']]},
  { g:'Pollo', rows:[
    ['Ali di pollo', 195, '20-25', 'agitare'],
    ['Coscia di pollo / bacchetta', 195, '25', ''],
    ['Coscia di pollo, senza osso e pelle', 195, '10-12', ''],
    ['Coscia di pollo, con osso e pelle', 195, '20-30', ''],
    ['Petto di pollo, senza pelle', 180, '12-14', '']]},
  { g:'Patatine fritte', rows:[
    ['Spicchi di patate', 175, '25-30', 'agitare'],
    ['Patata piccola', 175, '20-25', 'capovolgere'],
    ['Patatine fritte fresche', 195, '25-30', 'agitare'],
    ['Patata dolce', 195, '25-30', 'capovolgere']]},
  { g:'Verdure', rows:[
    ['Broccoli', 150, '8', 'agitare'],
    ['Cavolfiore', 150, '10', 'agitare'],
    ['Zucchine', 150, '10', 'agitare']]},
  { g:'Ortaggi da radice', rows:[
    ['Carote', 205, '12', 'agitare'],
    ['Cavoletti di Bruxelles', 205, '8', 'agitare'],
    ['Zucca', 205, '10', 'agitare'],
    ['Mais', 205, '8-12', 'capovolgere']]},
  { g:'Desserts', rows:[
    ['Muffins', 150, '15', ''],
    ['Torta', 150, '30', ''],
    ['Cupcakes', 150, '15', ''],
    ['Brownies', 160, '30', '']]},
  { g:'Pane', rows:[
    ['Pane di mais', 150, '25-30', ''],
    ['Panini alla cannella', 165, '15', ''],
    ['Formaggio alla griglia', 160, '8', ''],
    ['Pane tostato', 160, '8', '']]},
  { g:'Alimenti surgelati', rows:[
    ['Crocchette di pollo', 175, '10', 'agitare'],
    ['Anelli di cipolla', 175, '10', 'agitare']]}
];
