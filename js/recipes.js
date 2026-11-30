/* ===================================================================
   Ricette del ricettario Cosori (ed. IT) tenute nell'app.
   Il ricettario e' scritto per i modelli Premium e Smart (CP158-AF,
   CP137-AF, CS158-AF, CS137-AF), non per il Turbo Blaze. Qui restano
   solo quelle i cui valori sono confermati dal libretto del Turbo
   Blaze per lo stesso alimento e lo stesso taglio: temperatura entro
   15 gradi e tempo dentro il 25%. Le altre 89 sono state tolte perche'
   non verificabili su questa macchina.
   Testo estratto dal PDF e non modificato.
   =================================================================== */

const RECIPES = [
{
"p": 13,
"n": "Muffin al Caffè Streusel",
"c": "Colazione",
"s": "6 muffins",
"prep": 10,
"temp": 175,
"tmin": 12,
"tmax": 12,
"preset": null,
"multi": false,
"i": [
"MOLLICA DECORATA",
"13 g di zucchero bianco",
"16 g di zucchero di canna",
"1 g di cannella",
"2 g di sale",
"14 g di burro non salato, sciolto",
"24 g di farina per tutti gli usi",
"MUFFIN",
"90 g di farina per tutti gli usi",
"53 g di zucchero di canna",
"4 g di lievito in polvere",
"1 g di bicarbonato di sodio",
"2 g di cannella",
"1 g di sale",
"112 g di panna acida",
"42 g di burro non salato, sciolto",
"1 uovo",
"4 ml di estratto di vaniglia",
"Spray da cucina antiaderente"
],
"d": [
"Mescolare tutti gli ingredienti per la mollica fino a formare briciole grossolane e mettere da parte.",
"Unire la farina, lo zucchero di canna, il lievito, il bicarbonato, la cannella e il sale in una grande ciotola.",
"Sbattere insieme la panna acida, il burro, l'uovo e la vaniglia in una ciotola separata fino a quando non sono ben amalgamati.",
"Mescolare gli ingredienti bagnati asciugandoli fino a quando non sono ben combinati.",
"Selezionare Preheat sulla friggitrice ad Aria Cosori, regolare a 175° C e premere Avvia/Pausa.",
"Ungere le tazze di muffin con lo spray da cucina e versare la pastella finché le tazze sono piene a ¾.",
"Cospargere la parte superiore dei muffin con la copertura delle briciole.",
"Mettere le tazze dei muffin nella friggitrice preriscaldata. Potrebbe essere necessario lavorare in gruppi.",
"Cuocere i muffin a 175° C per 12 minuti."
],
"tb": "muffin",
"why": "muffin al caffe: stessi muffin, Bake, tempi 12 contro 10-13 del libretto"
},
{
"p": 23,
"n": "Polpette di Agnello Mediterraneo",
"c": "Piatti principali",
"s": "3 porzioni",
"prep": 35,
"temp": 205,
"tmin": 10,
"tmax": 10,
"preset": "Bistecca",
"multi": false,
"i": [
"454 g di agnello macinato",
"3 spicchi d'aglio tritati",
"5 g di sale",
"1 g di pepe nero",
"2 g di menta appena tritata",
"2 g di cumino macinato",
"3 ml di salsa piccante",
"1 g di peperoncino in polvere",
"1 scalogno tritato",
"8 g di prezzemolo tritato finemente",
"15 ml di succo di limone fresco",
"2 g di scorza di limone",
"10 ml di olio d'oliva"
],
"d": [
"Mescolare insieme l'agnello, l'aglio, il sale, il pepe, la menta, il cumino, la salsa piccante, il peperoncino in polvere, lo scalogno, il prezzemolo, il succo di limone e la scorza di limone ben combinati.",
"Formare 9 palline con la miscela di agnello e lasciare raffreddare in frigorifero per 30 minuti.",
"Selezionare Preheat sulla friggitrice ad Aria Cosori e premere Avvia/Pausa.",
"Ricoprire le polpette di olio d'oliva e metterle nella friggitrice preriscaldata.",
"Selezionare Bistecca, regolare il tempo a 10 minuti e premere Avvia/Pausa."
],
"tb": "polpette",
"why": "polpette di agnello: scheda Polpette, 205 contro 200 gradi, 10 contro 10-14 min"
},
{
"p": 24,
"n": "Polpette Giapponesi",
"c": "Piatti principali",
"s": "4 porzioni",
"prep": 15,
"temp": 205,
"tmin": 10,
"tmax": 10,
"preset": "Bistecca",
"multi": false,
"i": [
"Carne macinata da 453 g",
"15 ml di olio di sesamo",
"18 g di pasta di miso",
"10 foglie di menta fresca tritate finemente",
"4 scalogni, tritati finemente",
"5 g di sale",
"1 g di pepe nero",
"45 ml di salsa di soia",
"45 ml di mirino",
"45 ml di acqua",
"3 g di zucchero di canna"
],
"d": [
"Mescolare insieme la carne macinata di manzo, l'olio di sesamo, la pasta di miso, le foglie di menta, gli scalogni, il sale e il pepe finché tutto è ben incorporato.",
"Aggiungere una piccola quantità di olio di sesamo alle mani e formare il composto di polpette da 51 mm. Dovreste ricavare circa 8 polpette.",
"Lasciare le polpette in frigorifero per 10 minuti.",
"Creare la salsa mescolando insieme la salsa di soia, mirin, acqua e zucchero di canna. Poi mettere da parte.",
"Selezionare Preheat sulla friggitrice ad Aria Cosori e premere Avvia/Pausa.",
"Disporre le polpette refrigerate nella friggitrice preriscaldata.",
"Selezionare Bistecca, regolare il tempo a 10 minuti e premere Avvia/Pausa.",
"Liberamente spugnare le polpette con la salsa ogni 2 minuti."
],
"tb": "polpette",
"why": "polpette giapponesi: scheda Polpette, 205 contro 200 gradi, 10 contro 10-14 min"
},
{
"p": 30,
"n": "Pollo al Limone Miele",
"c": "Piatti principali",
"s": "2 porzioni",
"prep": 60,
"temp": 195,
"tmin": 15,
"tmax": 15,
"preset": "Pollo",
"multi": false,
"i": [
"45 ml di miele, più altro da versare a pioggia",
"15 ml di salsa di soia",
"1 limone spremuto",
"2 spicchi d'aglio tritati",
"4 cosce di pollo con osso e pelle liscia",
"Sale a piacere",
"Fette di limone per guarnire"
],
"d": [
"Unire miele, salsa di soia, succo di limone e aglio in una ciotola e mescolare. Immergere le cosce di pollo e marinare per un massimo di 1 ora.",
"Selezionare Preheat sulla friggitrice ad Aria Cosori, regolare a 195° C e premere Avvia/Pausa.",
"Mettere le cosce di pollo nella friggitrice preriscaldata.",
"Selezionare Pollo, regolare il tempo a 15 minuti e premere Avvia/Pausa.",
"Rimuovere i cestelli dalla friggitrice quando mancano 5 minuti sul timer. Imbottire il pollo con altra marinata e rimettere i cestini per terminare la cottura.",
"Condire con sale, un filo di miele e guarnire con fettine di limone."
],
"tb": "cosce-pollo",
"why": "cosce di pollo con osso e pelle: identico taglio della scheda, 195 contro 200 gradi"
},
{
"p": 40,
"n": "Salmone Glassato Teriyaki",
"c": "Piatti principali",
"s": "2 porzioni",
"prep": 10,
"temp": 175,
"tmin": 8,
"tmax": 8,
"preset": "Frutti Di Mare",
"multi": false,
"i": [
"SALSA TERIYAKI",
"118 ml di salsa di soia",
"50 g di zucchero",
"1 g di zenzero grattugiato",
"1 spicchio d'aglio schiacciato",
"60 ml di succo d'arancia",
"SALMONE",
"2 filetti di salmone (5 once)",
"20 ml di olio vegetale",
"Sale e pepe bianco a piacere"
],
"d": [
"Unire tutti gli ingredienti della salsa Teriyaki in un piccolo contenitore per la salsa.",
"Portare ad ebollizione la salsa, ridurre della metà e poi lasciarla raffreddare.",
"Selezionare Preheat sulla friggitrice ad Aria Cosori, regolare a 175° C e premere Avvia/Pausa.",
"Ricoprire il salmone con olio e condire con sale e pepe bianco.",
"Mettere il salmone nella friggitrice preriscaldata con la pelle rivolta verso il basso. Selezionare Frutti di mare, regolare a 8 minuti e premere Avvia/Pausa.",
"Al termine, rimuovere il salmone dalla friggitrice e lasciare riposare per 5 minuti, poi glassare con la salsa teriyaki.",
"Servire su un letto di riso bianco o con verdure grigliate."
],
"tb": "salmone",
"why": "filetto di salmone: 175 contro 190 gradi, 8 min dentro il 6-10 del libretto"
},
{
"p": 41,
"n": "Salmone al Burro e Limone",
"c": "Piatti principali",
"s": "2 porzioni",
"prep": 3,
"temp": 175,
"tmin": 8,
"tmax": 8,
"preset": "Frutti Di Mare",
"multi": false,
"i": [
"2 filetti di salmone (6 once)",
"Sale e pepe, a piacere",
"Spray da cucina antiaderente",
"30 g di burro",
"30 ml di succo di limone fresco",
"1 spicchio d'aglio grattugiato",
"6 ml di salsa Worcestershire"
],
"d": [
"Condire il salmone a piacere con sale e pepe.",
"Selezionare Preheat sulla friggitrice ad Aria Cosori, regolare a 175° C e premere Avvia/Pausa.",
"Spruzzare i cestelli della friggitrice preriscaldata con uno spray da cucina e mettere il pesce all'interno.",
"Selezionare Frutti di mare e premere Avvia/Pausa.",
"Unire il burro, il succo di limone, l'aglio e la salsa Worcestershire in una piccola casseruola e scioglierli a fuoco basso per circa 1 minuto.",
"Servire i filetti di salmone con il riso e condire con la salsa al burro e limone."
],
"tb": "salmone",
"why": "filetto di salmone: 175 contro 190 gradi, 8 min dentro il 6-10 del libretto"
},
{
"p": 42,
"n": "Gamberetti Stile Cajun",
"c": "Piatti principali",
"s": "2-3 porzioni",
"prep": 3,
"temp": 190,
"tmin": 5,
"tmax": 5,
"preset": "Gamberetto",
"multi": false,
"i": [
"6 g di sale",
"2 g di paprika affumicata",
"2 g di aglio in polvere",
"2 g di condimento italiano",
"2 g di peperoncino in polvere",
"1 cipolla in polvere",
"1 g di pepe di Caienna",
"1 g di pepe nero",
"1 g di timo essiccato",
"454 g di gamberetti grossi, pelati e preparati",
"30 ml di olio d'oliva",
"Spicchi di lime, per servire"
],
"d": [
"Selezionare Preheat sulla friggitrice ad Aria Cosori, regolare a 190° C e premere Avvia/Pausa.",
"Unire tutti i condimenti in una grande ciotola e mettere da parte.",
"Passare i gamberetti con olio d'oliva fino finché i non saranno ricoperti uniformemente.",
"Cospargere il composto del condimento sui gamberetti e mescolare finché non sono ben coperti.",
"Mettere i gamberetti nella friggitrice preriscaldata.",
"Selezionare Gamberetto, regolare il tempo a 5 minuti e premere Avvia/Pausa.",
"Scuotere i cestelli a metà cottura (la funzione Promemoria di Scuotimento ti dirà quando!).",
"Servire con spicchi di lime."
],
"tb": "gamberetti",
"why": "gamberetti: 190 gradi e 5 minuti in entrambe le fonti"
},
{
"p": 51,
"n": "Mini Pizza ai Pepperoni",
"c": "Piatti principali",
"s": "1 porzione",
"prep": 3,
"temp": 160,
"tmin": 10,
"tmax": 10,
"preset": null,
"multi": false,
"i": [
"1 impasto per pizza pre- confezionato (178 mm)",
"Olio d'oliva, per spazzolare",
"60 g di salsa marinara",
"5-6 fette di peperoni",
"85 g di mozzarella grattugiata",
"25 g di parmigiano"
],
"d": [
"Selezionare Preheat sulla friggitrice ad Aria Cosori, regolare a 160° C e premere Avvia/Pausa.",
"Spazzolare la parte superiore della crosta della pizza con l’olio d'oliva.",
"Mettere la crosta della pizza nella friggitrice preriscaldata e cuocere per 10 minuti a 160° C.",
"Aggiungere la salsa marinara, le fette di peperoni, la mozzarella e il parmigiano nei 5 minuti rimasti sul timer, poi terminare la cottura."
],
"tb": "pizza",
"why": "pizza da 178 mm contro i 20 cm della scheda, 160 contro 165 gradi, 10 contro 10-12 min"
},
{
"p": 93,
"n": "Mais Tostato",
"c": "Contorni",
"s": "2 porzioni",
"prep": 2,
"temp": 205,
"tmin": 10,
"tmax": 10,
"preset": "Ortaggi Da Radice",
"multi": false,
"i": [
"1 spiga di grano, bucce e sete rimosse, tagliate a metà",
"14 g di burro fuso",
"2 g di sale"
],
"d": [
"Selezionare Preheat sulla friggitrice ad Aria Cosori e premere Avvia/Pausa.",
"Spennellare il burro fuso su tutto il mais e condire con il sale.",
"Mettere il mais nella friggitrice ad aria preriscaldata.",
"Selezionare Ortaggi da Radice, regolare il tempo a 10 minuti e premere Avvia/Pausa.",
"Capovolgere il mais a metà cottura (la funzione Promemoria di Scuotimento ti dirà quando!)."
],
"tb": "pannocchia",
"why": "pannocchia: 205 contro 195 gradi, 10 min dentro l 8-12 del libretto"
},
{
"p": 99,
"n": "Cavoletti di Bruxelles con Pancetta",
"c": "Contorni",
"s": "2-4 porzioni",
"prep": 5,
"temp": 205,
"tmin": 8,
"tmax": 8,
"preset": "Ortaggi Da Radice",
"multi": false,
"i": [
"284 g di cavoletti di Bruxelles dimezzati",
"2 pancette a strisce, a dadini",
"20 ml di olio d'oliva",
"2 g di aglio in polvere",
"Sale e pepe, a piacere",
"5 g di parmigiano grattugiato fresco"
],
"d": [
"Selezionare Preheat sulla friggitrice ad Aria Cosori e premere Avvia/Pausa.",
"Tagliare i gambi dai cavoletti di Bruxelles, poi tagliarli a metà.",
"Unire le metà dei cavoletti di Bruxelles, la pancetta a dadini, l'olio d'oliva, l'aglio in polvere, il sale e il pepe in una ciotola e mescola insieme.",
"Aggiungere la miscela alla friggitrice preriscaldata.",
"Selezionare Ortaggi da Radice, regolare il tempo a 8 minuti, poi premere Avvia/Pausa. Assicurarsi di scuotere i cestelli a metà cottura (la funzione Promemoria di Scuotimento ti dirà quando!).",
"Grattugiare il parmigiano per guarnire, poi servire."
],
"tb": "cavoletti",
"why": "cavoletti di Bruxelles: 205 contro 215 gradi, 8 min dentro l 8-12 del libretto"
},
{
"p": 101,
"n": "Panini alla Cannella",
"c": "Dolci",
"s": "p r o d u c e 8 - 1 0 pa n i n i a l l a c a n n e l l a",
"prep": 80,
"temp": 165,
"tmin": 12,
"tmax": 12,
"preset": null,
"multi": false,
"i": [
"GLASSARE AL FORMAGGIO",
"CREMOSO",
"120 g di crema di formaggio a temperatura ambiente",
"120 g di zucchero a velo",
"114 g di burro non salato a temperatura ambiente",
"3 ml di estratto di vaniglia",
"PANINI ALLA CANNELLA",
"237 ml di latte caldo",
"57 g di burro non salato, sciolto",
"50 g di zucchero bianco",
"½ pacchetto di lievito secco attivo",
"280 g di farina per tutti gli usi e oltre per spolverare",
"2 g di lievito per dolci",
"6 g di sale",
"57 g di burro non salato, ammorbidito",
"100 g di zucchero di canna scuro",
"7 g di cannella in polvere"
],
"d": [
"Mescolare insieme tutti gli ingredienti glassati fino a quando non sono ben combinati e non sono presenti grumi. Poi accantonare.",
"Unire il latte caldo, il burro fuso, lo zucchero bianco e il lievito secco attivo in una grande ciotola e lasciare agire per 1 minuto.",
"Mescolare 240 g di farina per tutti gli usi fino a quando non è ben combinata. Coprire con un asciugamano per 1 ora e metterla in una zona calda della casa.",
"Mescolare la farina rimanente, il lievito e il sale.",
"Amalgamare l'impasto su una superficie infarinata e stenderlo con uno spessore di 6 mm.",
"Spalmare il burro ammorbidito sull'impasto e cospargere sopra lo zucchero scuro e la cannella.",
"Avvolgere i rotoli di cannella iniziando dal lato lungo, fino a formare un ceppo di pasta.",
"Tagliare l'impasto in fette da 25 a 38 mm, metterlo su una teglia leggermente imburrata e coprire con un asciugamano per 30 minuti.",
"Selezionare Preheat sulla friggitrice ad Aria Cosori, regolare a 165° C e premere Avvia/Pausa.",
"Mettere i rotoli di cannella su carta da forno e nella friggitrice preriscaldata.",
"Cuocere i panini alla cannella a 165° C per 12 minuti.",
"Distribuire la glassa di crema di formaggio sulla parte superiore quando sono cotti."
],
"tb": "involtini-cannella",
"why": "involtini alla cannella: 165 gradi in entrambe, 12 min dentro il 12-15 del libretto"
}
];
