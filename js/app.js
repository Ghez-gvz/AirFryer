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
    for (const field of ['name', 'alias', 'group'])
      for (const h of f[field]) best = Math.max(best, tokMatch(t, h) * W[field]);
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

function makeTimer(minutes) {
  const el = document.createElement('div');
  el.className = 'timer';
  el.innerHTML = `<div class="t">--:--</div>
    <button class="go">▶ ${minutes} min</button>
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
  if (!q.trim()) { $('#result').innerHTML = ''; $('#alts').innerHTML = ''; $('#qtyRow').hidden = true; return; }
  if (!hits.length) {
    $('#qtyRow').hidden = true;
    $('#alts').innerHTML = '';
    $('#result').innerHTML = `<div class="empty">
      Non ho una scheda per “${q.replace(/</g, '&lt;')}”.<br><br>
      Prova con un nome più generico (“pesce bianco”, “verdure”, “crocchette”),
      oppure usa il <strong>convertitore Forno → AF</strong> se hai i dati di una ricetta da forno.
    </div>`;
    return;
  }
  renderResult(hits[0].f);
  renderAlts(hits);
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

/* ============ tab switching ============ */
function showTab(name) {
  $$('.tab').forEach(t => t.classList.toggle('is-on', t.dataset.tab === name));
  $$('.panel').forEach(p => p.classList.toggle('is-on', p.id === 'tab-' + name));
}

/* ============ avvio ============ */
let tId;
$('#q').addEventListener('input', () => { clearTimeout(tId); tId = setTimeout(doSearch, 120); });
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') { e.target.blur(); doSearch(); } });
$('#clear').onclick = () => { $('#q').value = ''; doSearch(); $('#q').focus(); };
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

renderChips(); renderModes(); renderAll(); renderTips();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
