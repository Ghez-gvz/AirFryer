/* ============ utilità ============ */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const norm = s => (s || '').toString().toLowerCase()
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/['’`]/g, ' ').replace(/[^a-z0-9\s]/g, ' ')
  .replace(/\s+/g, ' ').trim();

const STOP = new Set(('come posso devo voglio vorrei fare cucino cucinare cuocere friggere friggo preparare '
  + 'il lo la i gli le un uno una di del della dei delle da in con per su al alla ai alle a e ed o che '
  + 'mio mia miei mie si no non piu molto bene buono buona cosa quanto quanti quante quanta tempo minuti '
  + 'gradi temperatura modalita friggitrice aria cosori ricetta').split(' '));

const stem = w => w.length > 5 ? w.slice(0, -1) : w;   // plurale/singolare all'italiana, alla buona

/* ============ motore di ricerca ============ */
function tokens(s) {
  return norm(s).split(' ').filter(w => w.length > 1 && !STOP.has(w));
}

/* sinonimi: il ricettario dice "ali", tu scrivi "alette" */
const SYN = {
  alette: ['ali', 'aletta'], ali: ['alette'], alucce: ['ali'], wings: ['ali', 'alette'],
  gamberetti: ['gamberi', 'gambero'], gamberi: ['gamberetti', 'gambero'], gambero: ['gamberetti', 'gamberi'],
  patatine: ['patate', 'patata'], patate: ['patatine', 'patata'], patata: ['patate', 'patatine'],
  coscette: ['bacchette', 'cosce', 'coscia'], fusi: ['bacchette', 'cosce', 'coscia'],
  cosce: ['coscia', 'bacchette'], coscia: ['cosce', 'bacchette'],
  wurstel: ['hot', 'dog'], manzo: ['bistecca', 'ribeye', 'controfiletto'],
  bistecca: ['manzo', 'ribeye', 'controfiletto'], dolci: ['dessert', 'torta', 'muffin'],
  dolce: ['dessert'], uova: ['uovo'], uovo: ['uova'], melanzana: ['melanzane'],
  pesce: ['tilapia', 'salmone', 'merluzzo'], maiale: ['braciola', 'braciole', 'lombo'],
  cavoletti: ['bruxelles'], mais: ['pannocchia'], pannocchia: ['mais']
};
const variants = t => [t].concat(SYN[t] || []);

function fields(f) {
  if (!f._f) f._f = {
    name:  tokens(f.name),
    alias: tokens((f.alias || []).join(' ')),
    group: tokens(f.group)
  };
  return f._f;
}

/* quanto si somigliano due parole: 0-10, tollerante su plurali e desinenze */
function tokMatch(t, h) {
  if (h === t) return 10;
  const n = Math.min(t.length, h.length);
  let i = 0; while (i < n && t[i] === h[i]) i++;
  if (i >= 4 && i >= n * 0.8 && i >= Math.max(t.length, h.length) * 0.6) return 6 + Math.min(3, i - 4);
  if (t.length >= 5 && h.includes(t)) return 4;
  return 0;
}

const W = { name: 1, alias: 0.85, group: 0.3 };

function score(food, qTok, flags) {
  const f = fields(food);
  let s = 0;
  for (const t of qTok) {
    let best = 0;
    variants(t).forEach((v, vi) => {
      const pen = vi ? 0.9 : 1;
      for (const field of ['name', 'alias', 'group'])
        for (const h of f[field]) best = Math.max(best, tokMatch(v, h) * W[field] * pen);
    });
    s += best;
  }
  if (!s) return 0;
  if (flags.frozen) s += food.frozen ? 8 : (food.mode === 'frozen' ? 6 : -4);
  if (flags.reheat) s += food.mode === 'reheat' ? 8 : 0;
  if (food.source === 'manuale') s += 0.5;
  return s;
}

function readFlags(q) {
  const n = norm(q);
  return {
    frozen: /surgelat|congelat|freezer|gelo/.test(n),
    reheat: /riscald|avanz|rigener|ieri/.test(n),
    crispy: /croccant|crispy|dorat|rosolat/.test(n),
    quick:  /veloce|fretta|rapid/.test(n)
  };
}

function search(q) {
  const qTok = tokens(q);
  if (!qTok.length) return { hits: [], flags: readFlags(q) };
  const flags = readFlags(q);
  const hits = FOODS.map(f => ({ f, s: score(f, qTok, flags) }))
    .filter(x => x.s > 4)
    .sort((a, b) => b.s - a.s);
  return { hits, flags };
}

/* ============ calcoli ============ */
function preheatMin(temp) {
  const r = PREHEAT_TABLE.find(x => temp >= x.min && temp <= x.max);
  return r ? r.minutes : (temp > 230 ? 4 : 2);
}

const QTY = [
  { k: 'Poca',    tMul: 0.9,  oilMul: 0.6 },
  { k: 'Normale', tMul: 1,    oilMul: 1 },
  { k: 'Pieno',   tMul: 1.18, oilMul: 1.35 }
];

function adjust(food, qi, flags) {
  const q = QTY[qi];
  let tMin = Math.max(1, Math.round(food.tMin * q.tMul));
  let tMax = Math.max(tMin, Math.round(food.tMax * q.tMul));
  let temp = food.temp;
  const extra = [];

  if (flags && flags.crispy && food.mode !== 'bake' && food.mode !== 'proof' && food.mode !== 'dry') {
    const m = MODES[food.mode];
    const up = Math.min(m.maxTemp, temp + 10);
    if (up > temp) { temp = up; extra.push('Per avere più croccantezza ho alzato di 10 °C: controlla 1-2 minuti prima della fine.'); }
    else extra.push('Sei già al massimo della modalità: per più croccantezza allunga di 1-2 minuti e scuoti bene a metà.');
  }
  if (qi === 2) extra.push('Cestello pieno: scuotilo almeno due volte e, se puoi, fai due infornate — il manuale avverte che il sovraccarico impedisce la rosolatura.');
  if (qi === 0) extra.push('Poca roba: controlla qualche minuto prima, le piccole quantità cuociono più in fretta.');

  const oil = (food.oil || [0, 0]).map(v => Math.round(v * q.oilMul));
  return { temp, tMin, tMax, oil, extra };
}

function oilText(oil) {
  const [a, b] = oil;
  if (!b) return { txt: 'Niente olio', drops: '—' };
  const label = a === b ? `${a} spruzzate` : `${a}-${b} spruzzate`;
  return { txt: label, drops: '•'.repeat(Math.min(b, 8)) };
}

/* ============ timer ============ */
let beepCtx;
function beep() {
  try {
    beepCtx = beepCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = beepCtx.currentTime;
    for (let i = 0; i < 3; i++) {
      const o = beepCtx.createOscillator(), g = beepCtx.createGain();
      o.type = 'sine'; o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, t0 + i * 0.45);
      g.gain.exponentialRampToValueAtTime(0.35, t0 + i * 0.45 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.45 + 0.35);
      o.connect(g).connect(beepCtx.destination);
      o.start(t0 + i * 0.45); o.stop(t0 + i * 0.45 + 0.4);
    }
  } catch (e) { /* niente audio, pazienza */ }
  if (navigator.vibrate) navigator.vibrate([250, 120, 250, 120, 400]);
}

function makeTimer(minutes, alt) {
  const el = document.createElement('div');
  el.className = 'timer';
  el.innerHTML = `<div class="t">--:--</div>
    <button class="go">▶ ${minutes} min</button>
    ${alt ? `<button class="alt2" title="${alt.label}">▶ ${alt.min} min</button>` : ''}
    <button class="rst">Reset</button>`;
  const out = $('.t', el), go = $('.go', el), rst = $('.rst', el);
  let left = minutes * 60, id = null;

  const draw = () => {
    out.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
  };
  const stop = () => { clearInterval(id); id = null; go.textContent = '▶ Riprendi'; };
  draw();

  go.onclick = () => {
    if (id) { stop(); return; }
    el.classList.remove('ring');
    go.textContent = '⏸ Pausa';
    id = setInterval(() => {
      left--; draw();
      if (left <= 0) { clearInterval(id); id = null; el.classList.add('ring'); go.textContent = '▶ Riavvia'; beep(); left = minutes * 60; }
    }, 1000);
  };
  rst.onclick = () => { if (id) clearInterval(id); id = null; left = minutes * 60; draw(); go.textContent = `▶ ${minutes} min`; el.classList.remove('ring'); };
  if (alt) $('.alt2', el).onclick = () => { minutes = alt.min; left = minutes * 60; draw(); if (id) { clearInterval(id); id = null; } go.textContent = `▶ ${minutes} min`; go.click(); };
  return el;
}

/* ============ render scheda ============ */
function cardHTML(food, a) {
  const m = MODES[food.mode];
  const ph = preheatMin(a.temp);
  const o = oilText(a.oil);
  const time = a.tMin === a.tMax ? `${a.tMin}` : `${a.tMin}-${a.tMax}`;
  const tips = [...(food.tips || []), ...a.extra];
  if (food.flip && !tips.some(t => /gira|scuot/i.test(t))) tips.unshift('Gira o scuoti a metà cottura.');

  return `<div class="card">
    <div class="card-head">
      <div>
        <h3>${food.name}</h3>
        <div class="src">${food.group} · riferimento per ${food.qty}${food.size && food.size !== '—' ? ' · ' + food.size : ''}</div>
      </div>
      <div style="text-align:right">
        <span class="badge mode">${m.name}</span>
        ${food.source === 'stima' ? '<br><span class="badge est" style="margin-top:5px">stima</span>' : ''}
      </div>
    </div>

    <div class="kpis">
      <div class="kpi"><div class="v">${a.temp}<small>°C</small></div><div class="l">Temperatura</div></div>
      <div class="kpi"><div class="v">${time}<small> min</small></div><div class="l">Tempo</div></div>
      <div class="kpi"><div class="v">${ph}<small> min</small></div><div class="l">Preriscalda</div></div>
      <div class="kpi"><div class="v">${a.oil[0] === a.oil[1] ? a.oil[0] : a.oil[0] + '-' + a.oil[1]}</div><div class="l">Spruzzate olio</div></div>
    </div>

    <div class="rows">
      <div class="row"><span class="k">Modalità</span><span class="v">${m.name} — ${m.it}</span></div>
      <div class="row"><span class="k">Olio</span><span class="v oil"><span class="drops">${o.drops}</span> ${o.txt}</span></div>
      <div class="row"><span class="k">Piatto crisper</span><span class="v">${m.crisper ? 'Sì, inserito' : 'No, toglilo'}</span></div>
      <div class="row"><span class="k">Ventola</span><span class="v">Velocità ${m.fan}${m.fan === 5 ? ' (Turbo)' : ''}</span></div>
    </div>

    <ul class="tips">${tips.map(t => `<li>${t}</li>`).join('')}</ul>
    <div class="slot"></div>
  </div>`;
}

function renderResult(food) {
  const res = $('#result');
  const flags = readFlags($('#q').value);
  const qi = +($('#qtySeg .is-on')?.dataset.q ?? 1);
  const a = adjust(food, qi, flags);
  res.innerHTML = cardHTML(food, a);
  $('.slot', res).replaceWith(makeTimer(a.tMax));
  $('#qtyRow').hidden = false;
  res.dataset.food = food.id;
}

function renderAlts(hits) {
  const box = $('#alts');
  if (hits.length < 2) { box.innerHTML = ''; return; }
  box.innerHTML = '<div class="alt-h">Forse intendevi</div>' + hits.slice(1, 5).map(h =>
    `<button class="alt" data-id="${h.f.id}">
       <span>${h.f.name}</span>
       <span class="meta">${MODES[h.f.mode].name} · ${h.f.temp}°C</span>
     </button>`).join('');
  $$('.alt', box).forEach(b => b.onclick = () => {
    renderResult(FOODS.find(f => f.id === b.dataset.id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function doSearch() {
  const q = $('#q').value;
  const { hits } = search(q);
  if (!q.trim()) { $('#result').innerHTML = ''; $('#alts').innerHTML = ''; $('#recipeHits').innerHTML = ''; $('#qtyRow').hidden = true; return; }
  if (!hits.length) {
    $('#qtyRow').hidden = true;
    $('#alts').innerHTML = '';
    $('#result').innerHTML = `<div class="empty">
      Non ho una scheda per “${q.replace(/</g, '&lt;')}”.<br><br>
      Prova con un nome più generico (“pesce bianco”, “verdure”, “crocchette”),
      oppure usa il <strong>convertitore Forno → AF</strong> se hai i dati di una ricetta da forno.
    </div>`;
    renderRecipeHits(q);
    return;
  }
  renderResult(hits[0].f);
  renderAlts(hits);
  renderRecipeHits(q);
}

/* ============ convertitore forno → friggitrice ============ */
const MODE_HINTS = [
  { re: /lievit|impast/,                                         mode: 'proof' },
  { re: /essicc|disidrat|jerky/,                                 mode: 'dry' },
  { re: /riscald|avanz|rigener/,                                 mode: 'reheat' },
  { re: /surgelat|congelat/,                                     mode: 'frozen' },
  { re: /gratin|gratinat|tostat|toast|sciogliere|grigliat|brucia/, mode: 'grill' },
  { re: /torta|dolc|biscott|muffin|cupcake|ciambell|crostat|plumcake|pane|pagnott|pizza|focacc|lievitat|brioche|sformato|cheesecake|budino|pasticc|lasagn|parmigian|cannellon|timball|pasta al forno|quiche|torta salata|flan|tiella/, mode: 'bake' },
  { re: /arrost|arrosto|porchett|patate al forno|verdure al forno|roast/, mode: 'roast' }
];

function guessMode(dish, temp) {
  const n = norm(dish);
  if (n) { for (const h of MODE_HINTS) if (h.re.test(n)) return h.mode; }
  if (temp <= 60) return 'dry';
  if (temp <= 100) return 'warm';
  if (temp <= 170) return 'bake';
  if (temp >= 215) return 'roast';
  return 'airfry';
}

function convert() {
  const dish = $('#cv-dish').value;
  const T = parseFloat($('#cv-temp').value);
  const M = parseFloat($('#cv-time').value);
  const vent = $('#cv-vent').checked;
  const box = $('#cv-result');

  if (!T || !M) { box.innerHTML = '<div class="empty">Inserisci temperatura e tempo del forno.</div>'; return; }

  const dropT = vent ? 5 : 10;              // il manuale indica 4-10 °C in meno
  const dropM = vent ? 0.85 : 0.80;         // il manuale indica -20% di tempo
  let temp = Math.round((T - dropT) / 5) * 5;
  let tMax = Math.max(1, Math.round(M * dropM));
  let tMin = Math.max(1, Math.round(tMax * 0.85));

  const modeId = guessMode(dish, temp);
  const m = MODES[modeId];
  const warn = [];

  if (temp > m.maxTemp) { warn.push(`La modalità ${m.name} arriva al massimo a ${m.maxTemp} °C: ho impostato quella.`); temp = m.maxTemp; }
  if (temp < m.minTemp) { warn.push(`La modalità ${m.name} parte da ${m.minTemp} °C: ho impostato quella.`); temp = m.minTemp; }
  if (tMax > m.maxTime) warn.push(`${m.name} arriva a ${m.maxTime} minuti: imposta ${m.maxTime} min e poi fai ripartire per i restanti ${tMax - m.maxTime}.`);

  const ph = preheatMin(temp);
  const match = search(dish).hits[0];

  box.innerHTML = `<div class="card" style="margin-top:14px">
    <div class="card-head">
      <div><h3>${dish.trim() ? dish.replace(/</g, '&lt;') : 'Conversione'}</h3>
        <div class="src">Da forno ${vent ? 'ventilato' : 'statico'} ${T} °C per ${M} min</div></div>
      <span class="badge mode">${m.name}</span>
    </div>
    <div class="kpis">
      <div class="kpi"><div class="v">${temp}<small>°C</small></div><div class="l">Temperatura</div></div>
      <div class="kpi"><div class="v">${tMin}-${tMax}<small> min</small></div><div class="l">Tempo</div></div>
      <div class="kpi"><div class="v">${ph}<small> min</small></div><div class="l">Preriscalda</div></div>
      <div class="kpi"><div class="v">${m.fan}</div><div class="l">Ventola</div></div>
    </div>
    <div class="rows">
      <div class="row"><span class="k">Modalità</span><span class="v">${m.name} — ${m.it}</span></div>
      <div class="row"><span class="k">Piatto crisper</span><span class="v">${m.crisper ? 'Sì, inserito' : 'No, toglilo'}</span></div>
      <div class="row"><span class="k">Regola usata</span><span class="v">−${dropT} °C e −${Math.round((1 - dropM) * 100)}% sul tempo</span></div>
    </div>
    <ul class="tips">
      <li>Controlla la cottura al minuto ${tMin}: il cestello è piccolo e cuoce più in fretta del forno.</li>
      <li>Gira o scuoti a metà cottura, cosa che nel forno non serviva.</li>
      <li>Se la teglia che usavi nel forno non entra nel cestello, dividi in due infornate invece di strapazzare tutto dentro.</li>
      ${warn.map(w => `<li>${w}</li>`).join('')}
      ${match ? `<li>Nel ricettario esiste una scheda per <strong>${match.f.name}</strong>: ${MODES[match.f.mode].name}, ${match.f.temp} °C, ${match.f.tMin === match.f.tMax ? match.f.tMin : match.f.tMin + '-' + match.f.tMax} min. In caso di dubbio fidati di quella.</li>` : ''}
    </ul>
    <div class="slot"></div>
  </div>`;
  $('.slot', box).replaceWith(makeTimer(tMax));
}

/* ============ tab statiche ============ */
function renderModes() {
  $('#modeList').innerHTML = Object.values(MODES).map(m => `
    <div class="mode-card">
      <div class="mh"><b>${m.name}</b><span>${m.it}</span></div>
      <p>${m.desc}</p>
      <div class="specs">
        <span class="spec">Default <b>${m.defTemp} °C</b> · <b>${fmtMin(m.defTime)}</b></span>
        <span class="spec">Range <b>${m.minTemp}-${m.maxTemp} °C</b></span>
        <span class="spec">Tempo <b>${fmtMin(m.minTime)}-${fmtMin(m.maxTime)}</b></span>
        <span class="spec">Ventola <b>${m.fan}</b></span>
        <span class="spec">Crisper <b>${m.crisper ? 'sì' : 'no'}</b></span>
      </div>
    </div>`).join('');

  $('#preheatTbl').innerHTML = PREHEAT_TABLE.map(r =>
    `<tr><td>${r.min}-${r.max} °C</td><td>${r.minutes} minuti</td></tr>`).join('');
}

function fmtMin(x) {
  if (x >= 1440) return (x / 1440) + ' giorni';
  if (x >= 60) return (x / 60 % 1 ? (x / 60).toFixed(1) : x / 60) + ' h';
  return x + ' min';
}

function renderAll(filter = '') {
  const f = norm(filter);
  const list = f ? FOODS.filter(x => norm([x.name, x.group, ...(x.alias || [])].join(' ')).includes(f)) : FOODS;
  const byGroup = {};
  list.forEach(x => (byGroup[x.group] = byGroup[x.group] || []).push(x));
  $('#allFoods').innerHTML = Object.keys(byGroup).map(g => `
    <h2 class="h2">${g}</h2>
    <table class="tbl"><thead><tr><th>Alimento</th><th>Modo</th><th>°C</th><th>min</th></tr></thead>
    <tbody>${byGroup[g].map(x => `<tr data-id="${x.id}" style="cursor:pointer">
      <td>${x.name}${x.source === 'stima' ? ' <span class="badge est">stima</span>' : ''}</td>
      <td>${MODES[x.mode].name}</td><td>${x.temp}</td>
      <td>${x.tMin === x.tMax ? x.tMin : x.tMin + '-' + x.tMax}</td></tr>`).join('')}
    </tbody></table>`).join('') || '<div class="empty">Nessun risultato.</div>';

  $$('#allFoods tr[data-id]').forEach(tr => tr.onclick = () => {
    $('#q').value = FOODS.find(f2 => f2.id === tr.dataset.id).name;
    showTab('cerca'); doSearch(); window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function renderTips() {
  $('#tipList').innerHTML = TIPS.map(t =>
    `<div class="card"><h3>${t.t}</h3><p style="margin:6px 0 0;font-size:14px;color:#ded5c8">${t.d}</p></div>`).join('');
}

const SUGGEST = ['alette di pollo', 'patatine surgelate', 'salmone', 'verdure al forno', 'bistecca', 'toast', 'riscaldare la pizza'];
function renderChips() {
  $('#chips').innerHTML = SUGGEST.map(s => `<button class="chip">${s}</button>`).join('');
  $$('#chips .chip').forEach(c => c.onclick = () => { $('#q').value = c.textContent; doSearch(); });
}


/* ============ ricette del ricettario ============ */
const RCATS = ['Tutte', 'Colazione', 'Piatti principali', 'Antipasti', 'Contorni', 'Dolci'];
let rcat = 'Tutte';

function recipeMode(r) {
  let id = guessMode(r.n + ' ' + r.c, r.temp);
  const fits = k => r.temp >= MODES[k].minTemp && r.temp <= MODES[k].maxTemp;
  if (!fits(id)) id = ['airfry', 'bake', 'roast', 'frozen'].find(fits) || id;
  return id;
}

function rHay(r) {
  if (!r._h) r._h = tokens([r.n, r.c, r.i.join(' ')].join(' '));
  return r._h;
}

function searchRecipes(q, limit) {
  const qTok = tokens(q);
  if (!qTok.length) return [];
  return RECIPES.map(r => {
    const nameTok = tokens(r.n), hay = rHay(r);
    let s = 0;
    for (const t of qTok) {
      let best = 0;
      variants(t).forEach((v, vi) => {
        const pen = vi ? 0.9 : 1;
        for (const h of nameTok) best = Math.max(best, tokMatch(v, h) * pen);
        for (const h of hay) best = Math.max(best, tokMatch(v, h) * 0.45 * pen);
      });
      s += best;
    }
    return { r, s };
  }).filter(x => x.s >= 7).sort((a, b) => b.s - a.s).slice(0, limit || 50);
}

function tbAdvice(r, tb) {
  if (!tb) return '';
  const bits = [];
  if (tb.tMin < r.tmin) bits.push(`il tuo libretto, per &ldquo;${tb.name.toLowerCase()}&rdquo;, sta su ${tb.tMin === tb.tMax ? tb.tMin : tb.tMin + '-' + tb.tMax} minuti: controlla gi&agrave; al minuto ${tb.tMin}`);
  else if (tb.tMax > r.tmax) bits.push(`il tuo libretto, per &ldquo;${tb.name.toLowerCase()}&rdquo;, arriva a ${tb.tMax} minuti: se a fine tempo non &egrave; pronto, prosegui`);
  if (Math.abs(tb.temp - r.temp) >= 10) bits.push(`per lo stesso alimento il libretto usa ${tb.temp} &deg;C invece di ${r.temp} &deg;C`);
  if (!bits.length) return `<li>Coincide con la scheda &ldquo;${tb.name}&rdquo; del tuo libretto: valori gi&agrave; adatti al Turbo Blaze.</li>`;
  return `<li>${bits.join('; ')}.</li>`;
}

/* quanto il libretto del Turbo Blaze e' piu' corto della ricetta */
function tbGap(r, tb) {
  if (!tb) return null;
  const rm = (r.tmin + r.tmax) / 2, fm = (tb.tMin + tb.tMax) / 2;
  return { ratio: rm / fm, check: tb.tMin, much: rm / fm >= 1.25 };
}

function recipeCard(r) {
  const m = MODES[recipeMode(r)];
  const tb = r.tb ? FOODS.find(f => f.id === r.tb) : null;
  const gap = tbGap(r, tb);
  const time = r.tmin === r.tmax ? r.tmin : r.tmin + '-' + r.tmax;
  return `<button class="alt" id="rBack" style="margin-bottom:12px">&larr; Torna all'elenco</button>
  <div class="card">
    <div class="card-head">
      <div><h3>${r.n}</h3>
        <div class="src">${r.c}${r.s ? ' &middot; ' + r.s : ''} &middot; ricettario pag. ${r.p}</div></div>
      <span class="badge mode">${m.name}</span>
    </div>
    ${gap && gap.much ? `<div class="warn">Il tuo libretto, per <strong>${tb.name.toLowerCase()}</strong>, indica
      ${tb.tMin === tb.tMax ? tb.tMin : tb.tMin + '-' + tb.tMax} minuti a ${tb.temp} &deg;C: molto meno dei ${time} della ricetta.
      <strong>Apri e controlla al minuto ${gap.check}</strong>, poi vai a vista.</div>` : ''}
    <div class="kpis">
      <div class="kpi"><div class="v">${r.temp}<small>&deg;C</small></div><div class="l">Temperatura</div></div>
      <div class="kpi"><div class="v">${time}<small> min</small></div><div class="l">Cottura ricetta</div></div>
      <div class="kpi"><div class="v">${r.prep || '&mdash;'}<small>${r.prep ? ' min' : ''}</small></div><div class="l">Preparazione</div></div>
      <div class="kpi"><div class="v">${preheatMin(r.temp)}<small> min</small></div><div class="l">Preriscalda</div></div>
    </div>
    <div class="rows">
      <div class="row"><span class="k">Modalit&agrave; suggerita</span><span class="v">${m.name} a ${r.temp} &deg;C${m.fan === 5 ? ' &middot; ventola 5' : ' &middot; ventola ' + m.fan}</span></div>
      ${r.preset ? `<div class="row"><span class="k">Preset originale</span><span class="v">${r.preset} &mdash; il Turbo Blaze non ce l'ha, imposta a mano</span></div>` : ''}
      ${tb ? `<div class="row"><span class="k">Nel tuo libretto</span><span class="v">${MODES[tb.mode].name} ${tb.temp} &deg;C &middot; ${tb.tMin === tb.tMax ? tb.tMin : tb.tMin + '-' + tb.tMax} min</span></div>` : ''}
      ${r.multi ? '<div class="row"><span class="k">Attenzione</span><span class="v">la ricetta cambia temperatura: segui i passi</span></div>' : ''}
    </div>
    <h4 class="rsec">Ingredienti</h4>
    <ul class="ing">${r.i.map(x => `<li>${x}</li>`).join('')}</ul>
    <h4 class="rsec">Procedimento</h4>
    <ol class="steps">${r.d.map(x => `<li>${x}</li>`).join('')}</ol>
    <ul class="tips">
      <li>Ricetta scritta per i modelli Premium/Smart: la temperatura &egrave; impostabile tal quale sul Turbo Blaze, ma la tua macchina scalda di pi&ugrave;.</li>
      ${tbAdvice(r, tb)}
      ${tb ? `<li>Scheda del libretto: <strong>${tb.name}</strong> &mdash; aprila dalla ricerca per i consigli dedicati.</li>` : ''}
    </ul>
    <div class="slot"></div>
  </div>`;
}

function openRecipe(p) {
  const r = RECIPES.find(x => x.p === p);
  if (!r) return;
  showTab('ricette');
  $('#recipeBrowse').hidden = true;
  const box = $('#recipeDetail');
  box.hidden = false;
  box.innerHTML = recipeCard(r);
  const tb = r.tb ? FOODS.find(f => f.id === r.tb) : null;
  const gap = tbGap(r, tb);
  $('.slot', box).replaceWith(gap && gap.much
    ? makeTimer(gap.check, { min: r.tmax, label: 'tempo pieno della ricetta' })
    : makeTimer(r.tmax || 10));
  $('#rBack').onclick = () => { box.hidden = true; $('#recipeBrowse').hidden = false; };
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderRecipeList() {
  const q = $('#rq').value;
  let list = q.trim() ? searchRecipes(q, 100).map(x => x.r) : RECIPES;
  if (rcat !== 'Tutte') list = list.filter(r => r.c === rcat);
  $('#recipeList').innerHTML = list.length
    ? list.map(r => `<button class="alt" data-p="${r.p}">
        <span>${r.n}</span>
        <span class="meta">${r.temp}&deg;C &middot; ${r.tmin === r.tmax ? r.tmin : r.tmin + '-' + r.tmax} min</span></button>`).join('')
    : '<div class="empty">Nessuna ricetta trovata.</div>';
  $$('#recipeList .alt').forEach(b => b.onclick = () => openRecipe(+b.dataset.p));
}

function renderRecipeCats() {
  $('#rcats').innerHTML = RCATS.map(c =>
    `<button class="chip${c === rcat ? ' is-on' : ''}" data-c="${c}">${c}</button>`).join('');
  $$('#rcats .chip').forEach(b => b.onclick = () => { rcat = b.dataset.c; renderRecipeCats(); renderRecipeList(); });
}

function renderPresets(filter) {
  const f = norm(filter || '');
  const groups = BOOK_PRESETS.map(g => ({
    g: g.g, rows: g.rows.filter(r => !f || norm(g.g + ' ' + r[0]).includes(f))
  })).filter(g => g.rows.length);
  $('#presetTbl').innerHTML = groups.map(g => `
    <h3 class="psub">${g.g}</h3>
    <table class="tbl"><tbody>${g.rows.map(r => `<tr>
      <td>${r[0]}</td><td style="white-space:nowrap">${r[1]} &deg;C</td>
      <td style="white-space:nowrap">${r[2]} min</td><td>${r[3]}</td></tr>`).join('')}</tbody></table>`).join('')
    || '<div class="empty">Nessun preset.</div>';
}

function renderRecipeHits(q) {
  const hits = searchRecipes(q, 6);
  const box = $('#recipeHits');
  if (!hits.length) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="alt-h">Ricette dal ricettario (${hits.length})</div>` + hits.map(h =>
    `<button class="alt" data-p="${h.r.p}"><span>${h.r.n}</span>
     <span class="meta">${h.r.temp}&deg;C &middot; ${h.r.tmin === h.r.tmax ? h.r.tmin : h.r.tmin + '-' + h.r.tmax} min</span></button>`).join('');
  $$('#recipeHits .alt').forEach(b => b.onclick = () => openRecipe(+b.dataset.p));
}


/* ============ autocompletamento ============ */
let acItems = [], acIdx = -1;

function acSuggest(q) {
  const qn = norm(q);
  if (qn.length < 2) return [];
  const qTok = tokens(q);
  const out = [];

  FOODS.forEach(f => {
    const f2 = fields(f);
    let best = 0, via = '';
    [...f2.name, ...f2.alias].forEach(h => {
      if (h.startsWith(qn.split(' ').pop())) best = Math.max(best, 9);
    });
    if (norm(f.name).includes(qn)) best = Math.max(best, 10);
    (f.alias || []).forEach(a => {
      if (norm(a).includes(qn) && best < 8) { best = 8; via = a; }
    });
    if (!best && qTok.length) best = Math.min(8, score(f, qTok, readFlags(q)) / 2);
    if (best >= 4) out.push({ kind: 'f', s: best, label: f.name, via,
      meta: `${MODES[f.mode].name} · ${f.temp}°C`, id: f.id });
  });

  searchRecipes(q, 6).forEach(h => out.push({
    kind: 'r', s: Math.min(9.5, h.s / 2.2), label: h.r.n,
    meta: `${h.r.temp}°C · ${h.r.tmin === h.r.tmax ? h.r.tmin : h.r.tmin + '-' + h.r.tmax} min`, id: h.r.p
  }));

  const seen = new Set();
  return out.sort((a, b) => b.s - a.s).filter(x => {
    const k = x.kind + x.label;
    if (seen.has(k)) return false;
    seen.add(k); return true;
  }).slice(0, 8);
}

function acRender(list) {
  const box = $('#ac');
  acItems = list; acIdx = -1;
  if (!list.length) { box.hidden = true; box.innerHTML = ''; return; }
  box.hidden = false;
  box.innerHTML = list.map((x, i) => `<button class="ac-it" data-i="${i}" type="button">
      <span class="ac-l">${x.label}${x.via ? ` <em>(${x.via})</em>` : ''}</span>
      <span class="ac-m">${x.kind === 'r' ? 'ricetta · ' : ''}${x.meta}</span>
    </button>`).join('');
  $$('.ac-it', box).forEach(b => {
    b.addEventListener('mousedown', e => e.preventDefault());   // non perdere il focus
    b.onclick = () => acPick(+b.dataset.i);
  });
}

function acClose() { const b = $('#ac'); b.hidden = true; b.innerHTML = ''; acItems = []; acIdx = -1; }

function acPick(i) {
  const x = acItems[i];
  if (!x) return;
  acClose();
  if (x.kind === 'r') { $('#q').blur(); openRecipe(x.id); return; }
  $('#q').value = x.label;
  $('#q').blur();
  doSearch();
}

function acMove(d) {
  if (!acItems.length) return;
  acIdx = (acIdx + d + acItems.length) % acItems.length;
  $$('#ac .ac-it').forEach((b, i) => b.classList.toggle('on', i === acIdx));
  const el = $(`#ac .ac-it[data-i="${acIdx}"]`);
  if (el) el.scrollIntoView({ block: 'nearest' });
}

/* ============ tab switching ============ */
function showTab(name) {
  $$('.tab').forEach(t => t.classList.toggle('is-on', t.dataset.tab === name));
  $$('.panel').forEach(p => p.classList.toggle('is-on', p.id === 'tab-' + name));
}

/* ============ avvio ============ */
let tId;
$('#q').addEventListener('input', () => {
  clearTimeout(tId);
  acRender(acSuggest($('#q').value));
  tId = setTimeout(doSearch, 120);
});
$('#q').addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); acMove(1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); acMove(-1); }
  else if (e.key === 'Escape') acClose();
  else if (e.key === 'Enter') {
    e.preventDefault();
    if (acIdx >= 0) acPick(acIdx);
    else { acClose(); e.target.blur(); doSearch(); }
  }
});
$('#q').addEventListener('focus', () => { if ($('#q').value.trim()) acRender(acSuggest($('#q').value)); });
$('#q').addEventListener('blur', () => setTimeout(acClose, 150));
$('#clear').onclick = () => { $('#q').value = ''; acClose(); doSearch(); $('#q').focus(); };
$$('.tab').forEach(t => t.onclick = () => showTab(t.dataset.tab));
$$('#qtySeg button').forEach(b => b.onclick = () => {
  $$('#qtySeg button').forEach(x => x.classList.remove('is-on'));
  b.classList.add('is-on');
  const id = $('#result').dataset.food;
  if (id) renderResult(FOODS.find(f => f.id === id));
});
$('#cv-go').onclick = convert;
$$('#cv-temp, #cv-time').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') convert(); }));
$('#browse').addEventListener('input', e => renderAll(e.target.value));
$('#presetFilter').addEventListener('input', e => renderPresets(e.target.value));
let rtId;
$('#rq').addEventListener('input', () => { clearTimeout(rtId); rtId = setTimeout(renderRecipeList, 120); });

renderChips(); renderModes(); renderAll(); renderTips();
renderRecipeCats(); renderRecipeList(); renderPresets();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
