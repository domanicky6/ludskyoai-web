/* hry.html – skript hier (2/3). Súbory sa načítavajú za sebou a zdieľajú globálny rozsah. */
'use strict';
/* =====================================================================
   ÚVOD HRY
   ===================================================================== */
function renderIntro(g) {
  document.title = g.title + ' – Hry – Ľudsky o AI';
  var st = save.stars[g.id] || 0, best = save.best[g.id] || 0;
  var h = '<section class="play" style="max-width:1080px"><div class="bar"><button type="button" class="btn sm" data-go="">← Všetky hry</button>' + (best ? '<span class="pill" style="background:#fff;border:2px solid var(--ink)">' + starsHtml(st) + '&nbsp; Rekord ' + best + ' b.</span>' : '') + '</div>' +
    '<div class="intro"><div class="art" style="--c:' + g.light + '"><span class="big-emo" aria-hidden="true">' + g.emoji + '</span>' + ludko('hi', 170) + '</div>' +
    '<div class="info"><span class="tag" style="align-self:flex-start">' + esc(g.age.toUpperCase()) + ' · ' + g.min + ' MIN' + (g.timer ? ' · NA ČAS' : '') + '</span><h1 id="ititle" tabindex="-1">' + esc(g.title) + '</h1>' +
    '<div class="say-box">' + esc(g.intro) + spkBtn(g.intro) + '</div>' +
    '<ol class="how">' + g.how.map(function (x, i) { return '<li><span class="n">' + (i + 1) + '</span><span>' + esc(x) + '</span></li>'; }).join('') + '</ol>' +
    '<div class="learn"><span style="font-size:1.5rem" aria-hidden="true">💡</span><span>Naučíš sa: ' + esc(g.learn) + '</span></div>' +
    (g.routes ? '<div class="routes" role="radiogroup" aria-label="Trasa">' + Object.keys(CLIMB_ROUTES).map(function (k) { var r = CLIMB_ROUTES[k], on = (prefs.route || 'kopec') === k; return '<button type="button" role="radio" aria-checked="' + on + '" class="route' + (on ? ' on' : '') + '" data-route="' + k + '"><span class="re" aria-hidden="true">' + r.emoji + '</span><span><b>' + esc(r.name) + '</b><small>' + esc(r.sub) + '</small></span></button>'; }).join('') + '</div>' : '') +
    (g.timer || g.calmable ? '<label class="switch"><input type="checkbox" id="calm"' + (prefs.calm ? ' checked' : '') + '><span class="sw" aria-hidden="true"></span><span>' + (g.calmable ? 'Pokojný režim – pomalší pás' : 'Pokojný režim – bez časomiery') + '</span></label>' : '') +
    '<div style="display:flex;flex-wrap:wrap;gap:.8rem;margin-top:.3rem"><button type="button" class="btn yel" id="startBtn" style="min-height:4rem;font-size:1.3rem;padding:0 2.2rem">▶ ' + (st ? 'Hrať znova' : 'Hrať') + '</button></div>' +
    '</div></div></section>';
  main.innerHTML = h;
  var c = $('#calm'); if (c) c.onchange = function () { prefs.calm = c.checked; store(PREFS, prefs); sfx('click'); };
  $$('.route', main).forEach(function (b) { b.onclick = function () { prefs.route = b.getAttribute('data-route'); store(PREFS, prefs); sfx('click'); $$('.route', main).forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }); }; });
  $('#startBtn').onclick = function () { sfx('pop'); start(g); };
  cleanup.push(followEyes(main));
  focusMain('#startBtn');
  autoSpeak(g.intro);
}

/* =====================================================================
   HRA – kostra
   ===================================================================== */
function start(g) {
  clearAll(); G = g;
  if (window.ludStat) ludStat('hra-start/' + g.id);
  R = { i: 0, points: 0, correct: 0, streak: 0, results: [], busy: false };
  if (g.type === 'bin' || g.type === 'pick') R.items = shuffle(POOLS[g.id]).slice(0, g.size);
  if (g.type === 'word') R.items = shuffle(WORDS).slice(0, g.size - 1).concat([TWIST]);
  if (g.type === 'nauc') {
    var fr = shuffle(TRAIN_POOL.filter(function (t) { return t.ok === 'Ovocie'; })).slice(0, 3);
    var vg = shuffle(TRAIN_POOL.filter(function (t) { return t.ok === 'Zelenina'; })).slice(0, 3);
    R.train = shuffle(fr.concat(vg)); R.labels = []; R.items = R.train;
    R.test = shuffle(shuffle(TEST_POOL.filter(function (t) { return t.ok === 'Ovocie'; })).slice(0, 2).concat(shuffle(TEST_POOL.filter(function (t) { return t.ok === 'Zelenina'; })).slice(0, 2)));
  }
  if (g.type === 'senior') { R.items = SENIOR; R.asked = {}; R.q = null; R.cat = 'den'; }
  main.innerHTML = '<section class="play"><div class="bar"><button type="button" class="btn sm" data-go="">← Všetky hry</button>' +
    '<div class="hud"><span class="pill streak" id="streak" hidden></span><span class="pill pts" id="pts" aria-label="Body">0 b.</span></div></div>' +
    '<div class="ptitle"><span class="e" aria-hidden="true">' + g.emoji + '</span><h1>' + esc(g.title) + '</h1></div>' +
    '<div class="pdots" id="pdots" role="img"></div>' +
    '<div class="stage"><div class="side"><div class="lk" id="lk"></div><div class="bubble" id="bubble" aria-live="polite"></div></div><div class="content" id="content"></div></div></section>';
  try { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) {}
  if (g.type === 'nauc') naucStep();
  else if (g.type === 'chyby') chybyGame();
  else if (g.type === 'pexeso') pexesoGame();
  else if (g.type === 'riskuj') riskujGame();
  else if (g.type === 'pas') pasGame();
  else if (g.type === 'climb') climbGame();
  else if (g.type === 'senior') seniorRender();
  else step();
}
function setL(expr, say, bg, anim) {
  var lk = $('#lk'), b = $('#bubble'); if (!lk) return;
  lk.innerHTML = ludko(expr, 150, anim || ''); b.style.setProperty('--bb', bg || '#EEECFF');
  b.innerHTML = say === '…' ? '<span class="dots" aria-label="Ľudko premýšľa"><i></i><i></i><i></i></span>' : esc(say);
}
function dots() {
  var n = R.items.length, h = '';
  for (var i = 0; i < n; i++) { var r = R.results[i]; h += '<i class="' + (r === true ? 'ok' : r === false ? 'bad' : (i === R.i ? 'cur' : '')) + '"></i>'; }
  var d = $('#pdots'); if (d) { d.innerHTML = h; d.setAttribute('aria-label', 'Otázka ' + Math.min(R.i + 1, n) + ' z ' + n); }
}
function hud(gain) {
  var p = $('#pts'); if (!p) return;
  p.innerHTML = R.points + ' b.' + (gain ? '<span class="gain">+' + gain + '</span>' : '');
  var s = $('#streak');
  if (R.streak >= 2) { s.hidden = false; s.textContent = '🔥 Séria ×' + R.streak; s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); } else s.hidden = true;
}
function score(ok, timeBonus) {
  R.streak = ok ? R.streak + 1 : 0;
  var gain = ok ? 100 + Math.min(100, (R.streak - 1) * 25) + (timeBonus || 0) : 0;
  R.points += gain; if (ok) R.correct++;
  R.results[R.i] = ok; hud(gain); dots();
  return gain;
}

/* ---------- časomiera ---------- */
function startTimer(sec, onEnd) {
  var bar = $('#tbar'); if (!bar) return;
  var t0 = performance.now(), last = sec;
  R.deadline = t0 + sec * 1000;
  var loop = function (now) {
    var left = Math.max(0, R.deadline - now), f = left / (sec * 1000);
    bar.style.width = (f * 100) + '%';
    bar.style.background = f > 0.5 ? '#28C840' : (f > 0.25 ? '#FEBC2E' : '#FF5F57');
    var s = Math.ceil(left / 1000); if (s !== last && s <= 3 && s > 0) sfx('tick'); last = s;
    if (left <= 0) { timerRaf = 0; onEnd(); return; }
    timerRaf = requestAnimationFrame(loop);
  };
  timerRaf = requestAnimationFrame(loop);
}
function stopTimer() { if (timerRaf) { cancelAnimationFrame(timerRaf); timerRaf = 0; } }
function timeBonus() { if (!G.timer || prefs.calm || !R.deadline) return 0; return Math.max(0, Math.round((R.deadline - performance.now()) / (G.timer * 1000) * 50)); }
function timed() { return G.timer && !prefs.calm; }

/* =====================================================================
   BINÁRNE OTÁZKY, VYMYSLENÁ VETA, DOPLŇ SLOVO
   ===================================================================== */
function step() {
  var item = R.items[R.i]; R.busy = false; R.deadline = 0; dots();
  var c = $('#content'), h = timed() ? '<div class="timer" aria-hidden="true"><i id="tbar"></i></div>' : '';
  if (G.type === 'bin') {
    var A = G.labels[0], B = G.labels[1];
    h += '<div class="qcard swipe slide" id="qcard"><span class="k">' + esc(item.kind) + '</span><p class="qtext">' + esc(item.text) + '</p>' + spkBtn(item.text) +
      '<span class="lean l" style="background:' + A.c + '">' + A.i + ' ' + esc(A.t) + '</span><span class="lean r" style="background:' + B.c + '">' + esc(B.t) + ' ' + B.i + '</span></div>' +
      '<div class="swipehint" aria-hidden="true"><span>👈</span> potiahni kartu alebo ťukni <span>👉</span></div>' +
      '<div class="choices" id="choices"><button type="button" class="choice" style="--c:' + A.c + '" data-a="1"><span class="i" aria-hidden="true">' + A.i + '</span>' + esc(A.t) + '<kbd>1</kbd></button>' +
      '<button type="button" class="choice" style="--c:' + B.c + '" data-a="0"><span class="i" aria-hidden="true">' + B.i + '</span>' + esc(B.t) + '<kbd>2</kbd></button></div><div id="fbw"></div>';
    c.innerHTML = h;
    $$('#choices .choice').forEach(function (b) { b.onclick = function () { binAnswer(b.getAttribute('data-a') === '1'); }; });
    swipe($('#qcard'));
    R.keys = function (e) { if (R.busy) return; if (e.key === '1' || e.key === 'ArrowLeft') binAnswer(true); if (e.key === '2' || e.key === 'ArrowRight') binAnswer(false); };
    setL('think', R.streak >= 2 ? 'Séria! Pokračuj!' : (R.i === 0 ? 'Čo myslíš?' : pick(['Hmm… a toto?', 'Čo povieš?', 'Rozhodni sa!'])), '#EEECFF');
    autoSpeak(item.text);
    if (timed()) startTimer(G.timer, function () { binAnswer(null); });
  } else if (G.type === 'pick') {
    h += '<div class="slide" style="display:flex;flex-direction:column;gap:.35rem"><span class="mono" style="font-weight:700;font-size:.8rem;color:var(--mut)">OTÁZKA PRE AI</span><strong style="font-size:clamp(1.2rem,3vw,1.45rem)">„' + esc(item.q) + '“</strong></div>' +
      '<span style="font-weight:700;color:var(--ink2)">🤖 AI odpovedala takto. Jedna veta nie je pravda. Ťukni na ňu:</span><div id="sents" style="display:flex;flex-direction:column;gap:.7rem">' +
      item.s.map(function (t, i) { return '<button type="button" class="sent slide" style="animation-delay:' + (i * 0.08) + 's" data-i="' + i + '"><span class="n">' + (i + 1) + '</span><span class="tx">' + esc(t) + '</span></button>'; }).join('') + '</div><div id="fbw"></div>';
    c.innerHTML = h;
    $$('#sents .sent').forEach(function (b) { b.onclick = function () { pickAnswer(+b.getAttribute('data-i')); }; });
    R.keys = function (e) { if (R.busy) return; var n = parseInt(e.key, 10); if (n >= 1 && n <= item.s.length) pickAnswer(n - 1); };
    setL('think', 'Hmm… kde je chyba?', '#EEECFF');
    autoSpeak(item.q + '. ' + item.s.join(' '));
    if (timed()) startTimer(G.timer, function () { pickAnswer(null); });
  } else if (G.type === 'word') {
    var opts = shuffle(item.o.map(function (o) { return o[0]; })); if (item.special) opts.push(item.special);
    R.opts = opts;
    h += '<div class="typed slide"><span class="lbl">AI PÍŠE…</span>' + esc(item.pre) + ' <span class="blank" id="blank"><span class="caret"></span></span>' + esc(item.post) + '</div>' +
      '<span style="font-weight:800;font-size:1.1rem">Ktoré slovo napíše AI ako ďalšie?</span>' +
      '<div class="words" id="words">' + opts.map(function (o, i) { return '<button type="button" class="word pop' + (o === item.special ? ' special' : '') + '" style="animation-delay:' + (i * 0.07) + 's" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div><div id="fbw"></div>';
    c.innerHTML = h;
    $$('#words .word').forEach(function (b) { b.onclick = function () { wordAnswer(+b.getAttribute('data-i')); }; });
    R.keys = function (e) { if (R.busy) return; var n = parseInt(e.key, 10); if (n >= 1 && n <= opts.length) wordAnswer(n - 1); };
    setL('think', R.i === 0 ? 'Ktoré slovo príde?' : pick(['Hádaj so mnou!', 'Hmm… ktoré slovo?', 'Čo by som napísal?']), '#EEECFF');
    autoSpeak(item.pre + ' … Ktoré slovo napíše AI?');
  }
}

function swipe(card) {
  if (!card) return;
  var x0 = null, dx = 0, id = null, L = $('.lean.l', card), Rr = $('.lean.r', card);
  card.addEventListener('pointerdown', function (e) {
    if (R.busy || e.target.closest('.spk') || e.button > 0) return;
    x0 = e.clientX; dx = 0; id = e.pointerId; card.classList.add('dragging');
    try { card.setPointerCapture(id); } catch (x) {}
  });
  card.addEventListener('pointermove', function (e) {
    if (x0 === null || e.pointerId !== id) return;
    dx = e.clientX - x0;
    card.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 18) + 'deg)';
    L.style.opacity = Math.max(0, Math.min(1, -dx / 90)); Rr.style.opacity = Math.max(0, Math.min(1, dx / 90));
  });
  var end = function () {
    if (x0 === null) return;
    card.classList.remove('dragging'); x0 = null;
    L.style.opacity = 0; Rr.style.opacity = 0;
    if (Math.abs(dx) > 90 && !R.busy) {
      sfx('whoosh');
      card.style.transition = 'transform .35s ease'; card.style.transform = 'translateX(' + (dx > 0 ? 40 : -40) + 'px) rotate(' + (dx > 0 ? 3 : -3) + 'deg)';
      binAnswer(dx < 0);
      setTimeout(function () { card.style.transform = ''; }, 250);
    } else { card.style.transition = 'transform .3s cubic-bezier(.2,.9,.3,1.4)'; card.style.transform = ''; }
    setTimeout(function () { card.style.transition = ''; }, 400);
    dx = 0;
  };
  card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
}

function feedback(ok, title, why, extra, gain) {
  var item = R.items[R.i], last = R.i + 1 >= R.items.length;
  var h = '<div class="fb ' + (ok ? 'ok' : 'bad') + '" role="status"><span class="t"><span aria-hidden="true">' + (ok ? '🎉' : '💡') + '</span>' + esc(title) + (gain ? ' <span class="mono" style="font-size:1rem">+' + gain + ' b.</span>' : '') + '</span>' +
    '<span class="w">' + esc(why) + '</span>' + (extra || '') + '</div>' +
    '<div class="nextrow"><button type="button" class="btn dark" id="nextBtn">' + (last ? 'Výsledok ★' : 'Ďalej →') + '</button></div>';
  var w = $('#fbw'); w.innerHTML = h;
  var nb = $('#nextBtn'); nb.onclick = function () { sfx('click'); next(); };
  setTimeout(function () { nb.focus({ preventScroll: true }); try { w.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) {} }, 120);
  R.keys = function (e) { if (e.key === 'Enter' && document.activeElement !== nb) { e.preventDefault(); next(); } };
  announce(title + '. ' + why);
  autoSpeak(title + '. ' + why);
  if (ok) { sfx('ok'); confettiAt($('#lk'), 26); } else { sfx('bad'); buzz(70); }
}
function next() {
  stopSpeak();
  if (R.i + 1 < R.items.length) { R.i++; step(); try { $('.stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); } catch (e) {} }
  else finish(R.correct, R.items.length, R.points);
}
function moodAfter(ok) {
  if (ok) setL('happy', CHEERS[(R.i + R.streak) % CHEERS.length], '#C9F2D2', 'jump');
  else setL('oops', OOPS[R.i % OOPS.length], '#FFD6D3', 'shake');
}

function binAnswer(v) {
  if (R.busy) return; R.busy = true; stopTimer();
  var item = R.items[R.i], ok = v === item.a, tb = ok ? timeBonus() : 0, gain = score(ok, tb), timeout = v === null;
  $$('#choices .choice').forEach(function (b) { b.disabled = true; var isRight = (b.getAttribute('data-a') === '1') === item.a; b.style.opacity = isRight ? '1' : '.35'; if (isRight) b.classList.add('pop'); });
  var card = $('#qcard'); card.classList.remove('swipe', 'slide'); void card.offsetWidth; card.classList.add(ok ? 'pop' : 'shake');
  var lab = G.labels[item.a ? 0 : 1];
  card.insertAdjacentHTML('beforeend', '<span class="stamp" style="background:' + lab.c + '">' + lab.i + ' ' + esc(lab.s) + '</span>');
  card.style.borderColor = ok ? 'var(--grn)' : 'var(--red)';
  var hint = $('.swipehint'); if (hint) hint.remove();
  moodAfter(ok);
  var title;
  if (timeout) title = 'Čas vypršal! ' + (G.id === 'podvod' ? (item.a ? 'Bol to podvod.' : 'Toto bolo v poriadku.') : '');
  else if (G.id === 'podvod') title = (ok ? 'Správne! ' : 'Pozor! ') + (item.a ? 'Je to podvod.' : 'Toto je v poriadku.');
  else if (G.id === 'robot') title = (ok ? 'Správne! ' : 'Nie celkom. ') + (item.a ? 'Napísal to človek.' : 'Napísala to AI.');
  else title = (ok ? 'Správne! ' : 'Hmm, zamysli sa. ') + (item.a ? 'Toto môžeš povedať.' : 'Toto si nechaj pre seba.');
  var extra = (item.signs ? '<span class="s"><b>Znaky: </b>' + esc(item.signs) + '</span>' : '') + (item.src ? '<span class="src">Zdroj: ' + esc(item.src) + '</span>' : '');
  feedback(ok, title, item.why, extra, gain);
}
function pickAnswer(v) {
  if (R.busy) return; R.busy = true; stopTimer();
  var item = R.items[R.i], ok = v === item.wrong, tb = ok ? timeBonus() : 0, gain = score(ok, tb);
  $$('#sents .sent').forEach(function (b, i) {
    b.disabled = true;
    if (i === item.wrong) { b.classList.add('wrong', ok ? 'pop' : 'shake'); b.insertAdjacentHTML('beforeend', '<span style="margin-left:auto;font-size:1.3rem" aria-hidden="true">❌</span>'); }
    else if (i === v) b.classList.add('mine');
    else b.style.opacity = '.7';
  });
  moodAfter(ok);
  var title = v === null ? 'Čas vypršal! Vymyslená je červená veta.' : (ok ? 'Našiel si ju!' : 'Táto veta bola pravdivá. Vymyslená je tá červená.');
  feedback(ok, title, item.why, '', gain);
}
function wordAnswer(i) {
  if (R.busy) return; R.busy = true;
  var item = R.items[R.i], chosen = R.opts[i], topWord = item.special || item.o[0][0], ok = chosen === topWord;
  var gain = score(ok, 0);
  $$('#words .word').forEach(function (b, j) { b.disabled = true; b.style.opacity = j === i ? '1' : '.4'; if (j === i) b.classList.add(ok ? 'pop' : 'shake'); });
  // AI „dopíše“ slovo
  var blank = $('#blank'), w = item.special ? '???' : item.o[0][0], k = 0;
  blank.innerHTML = '<span class="caret"></span>';
  var typeIt = function () {
    if (!blank.isConnected) return;
    k++; blank.innerHTML = esc(w.slice(0, k)) + (k < w.length ? '<span class="caret"></span>' : ''); sfx('type');
    if (k < w.length) setTimeout(typeIt, reduce ? 0 : 70);
  };
  setTimeout(typeIt, 250);
  moodAfter(ok);
  var rows = item.o.slice().sort(function (a, b) { return b[1] - a[1]; });
  var bars = '<div class="bars" style="margin-top:.3rem">' + rows.map(function (o, j) {
    var isTop = !item.special && j === 0, mine = o[0] === chosen;
    return '<div class="brow' + (isTop ? ' top' : '') + '"><span class="nm">' + esc(o[0]) + (isTop ? '<small>AI vyberie</small>' : '') + (mine ? '<small>tvoj tip</small>' : '') + '</span><span class="tr"><i data-w="' + o[1] + '%"></i></span><span class="pc">' + o[1] + ' %</span></div>';
  }).join('') + '</div><span class="note">Ako veľmi si AI verí pri každom slove. Čísla sú ukážkové, aby bolo vidieť princíp.</span>';
  var title = item.special ? (ok ? 'Presne tak! AI to nemôže vedieť.' : 'Pozor, AI tvoju babku nepozná!') : (ok ? 'Trafil si! AI napíše „' + topWord + '“.' : 'AI by napísala „' + topWord + '“.');
  feedback(ok, title, item.why, bars, gain);
  setTimeout(function () { $$('.brow .tr i').forEach(function (b, j) { setTimeout(function () { b.style.width = b.getAttribute('data-w'); }, j * 120); }); }, 80);
}

/* =====================================================================
   NAUČ ĽUDKA
   ===================================================================== */
function naucStep() {
  var n = R.labels.length, total = R.train.length; R.i = n; R.busy = false;
  var dd = '';
  for (var i = 0; i < total; i++) dd += '<i class="' + (i < n ? 'ok' : (i === n ? 'cur' : '')) + '"></i>';
  $('#pdots').innerHTML = dd; $('#pdots').setAttribute('aria-label', 'Príklad ' + Math.min(n + 1, total) + ' z ' + total);
  if (n >= total) return naucExam();
  var it = R.train[n], c = $('#content');
  var inO = [], inZ = [];
  R.labels.forEach(function (l, i) { (l === 'Ovocie' ? inO : inZ).push('<span class="' + (l !== R.train[i].ok ? 'x' : '') + '">' + esc(R.train[i].name) + '</span>'); });
  if (!$('#train')) {
    c.innerHTML = '<div class="train" id="train"><div id="cardslot" style="min-height:17rem;display:flex;align-items:center;justify-content:center"></div>' +
      '<span class="hint" id="nhint"></span>' +
      '<div class="baskets"><button type="button" class="basket" style="--c:#FFD6D3;--c2:#FFB3AE" data-l="Ovocie" aria-label="Košík Ovocie"><span class="bi" aria-hidden="true">🧺</span><strong>Ovocie</strong><span class="got" id="gotO"></span></button>' +
      '<button type="button" class="basket" style="--c:#C9F2D2;--c2:#9BE5AB" data-l="Zelenina" aria-label="Košík Zelenina"><span class="bi" aria-hidden="true">🧺</span><strong>Zelenina</strong><span class="got" id="gotZ"></span></button></div></div>';
    $$('.basket').forEach(function (b) { b.onclick = function () { naucLabel(b.getAttribute('data-l'), null); }; });
  }
  $('#gotO').innerHTML = inO.join(''); $('#gotZ').innerHTML = inZ.join('');
  $('#cardslot').innerHTML = '<div class="fcard pop" id="fcard" aria-label="' + esc(it.name) + '">' + food(it, 120) + '<span class="nm">' + esc(it.name) + '</span>' + feats(it) + '</div>';
  $('#nhint').textContent = n === 0 ? '👆 Potiahni obrázok do košíka – alebo ťukni na košík' : 'Ešte ' + (total - n) + ' ' + plural(total - n, 'príklad', 'príklady', 'príkladov');
  setL('learn', n === 0 ? 'Nauč ma to!' : (n < 3 ? pick(['Aha! Zapamätám si.', 'Super, ďalší!']) : (n < 5 ? 'Už to skoro viem!' : 'Posledný!')), '#EEECFF');
  dragCard($('#fcard'));
  R.keys = function (e) { if (R.busy) return; if (e.key === '1' || e.key === 'ArrowLeft') naucLabel('Ovocie', null); if (e.key === '2' || e.key === 'ArrowRight') naucLabel('Zelenina', null); };
  autoSpeak(n === 0 ? 'Je ' + it.name + ' ovocie, alebo zelenina? Potiahni obrázok do košíka.' : it.name);
}
function dragCard(card) {
  var sx, sy, id = null, over = null, baskets = $$('.basket');
  var hit = function (x, y) { var f = null; baskets.forEach(function (b) { var r = b.getBoundingClientRect(); if (x > r.left && x < r.right && y > r.top - 20 && y < r.bottom + 20) f = b; }); return f; };
  card.addEventListener('pointerdown', function (e) {
    if (R.busy || e.button > 0) return;
    sx = e.clientX; sy = e.clientY; id = e.pointerId; card.classList.remove('pop'); card.classList.add('dragging');
    try { card.setPointerCapture(id); } catch (x) {} sfx('click');
  });
  card.addEventListener('pointermove', function (e) {
    if (id === null || e.pointerId !== id) return;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    card.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (dx / 25) + 'deg) scale(1.04)';
    var b = hit(e.clientX, e.clientY);
    if (b !== over) { if (over) over.classList.remove('over'); if (b) { b.classList.add('over'); sfx('tick'); } over = b; }
  });
  var up = function () {
    if (id === null) return; id = null; card.classList.remove('dragging');
    if (over) { var l = over.getAttribute('data-l'); over.classList.remove('over'); over = null; naucLabel(l, card); }
    else { card.style.transition = 'transform .35s cubic-bezier(.2,.9,.3,1.4)'; card.style.transform = ''; setTimeout(function () { card.style.transition = ''; }, 380); }
  };
  card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up);
}
function naucLabel(l, fromCard) {
  if (R.busy) return; R.busy = true;
  var card = fromCard || $('#fcard'), basket = $('.basket[data-l="' + l + '"]');
  sfx('pop');
  var done = function () { R.labels.push(l); basket.classList.remove('pop'); void basket.offsetWidth; basket.classList.add('pop'); naucStep(); };
  if (reduce || !card || !card.animate) return done();
  var cr = card.getBoundingClientRect(), br = basket.getBoundingClientRect();
  var cur = getComputedStyle(card).transform; cur = cur === 'none' ? '' : cur;
  var dx = (br.left + br.width / 2) - (cr.left + cr.width / 2), dy = (br.top + br.height / 2) - (cr.top + cr.height / 2);
  var m = new DOMMatrix(cur || undefined);
  var anim = card.animate([{ transform: cur || 'none' }, { transform: 'translate(' + (m.e + dx) + 'px,' + (m.f + dy) + 'px) scale(.15) rotate(20deg)', opacity: 0.2 }], { duration: 380, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
  anim.onfinish = done;
}
function naucExam() {
  R.busy = true; R.keys = null;
  var c = $('#content'), lines = R.train.map(function (t, i) { return '<span style="animation-delay:' + (i * 0.12) + 's">' + esc(t.name) + ' → ' + R.labels[i] + '</span>'; }).join('');
  c.innerHTML = '<div class="brain"><span class="gear" aria-hidden="true">🧠</span><strong style="font-size:1.3rem">Ľudko sa učí z tvojich príkladov…</strong><div class="lines">' + lines + '</div></div>';
  setL('think', '…', '#EEECFF');
  autoSpeak('Ľudko sa učí z tvojich príkladov.');
  var items = R.test, res = [];
  wait(1900).then(function () {
    c.innerHTML = '<strong style="font-size:1.35rem">Skúška! Ľudko háda veci, ktoré ešte nevidel:</strong><div class="exam" id="exam"></div><div id="examEnd"></div>';
    setL('think', 'Hmm… to poznám?', '#EEECFF');
    var chain = Promise.resolve();
    items.forEach(function (t, i) {
      chain = chain.then(function () {
        var g = guess(t, R.train, R.labels), ok = g.label === t.ok; res.push(ok);
        $('#exam').insertAdjacentHTML('beforeend', '<div class="res" id="res' + i + '"><div class="top">' + food(t, 54) + '<strong>' + esc(t.name) + '</strong></div><span class="wait">Ľudko premýšľa…</span></div>');
        sfx('pop');
        return wait(850).then(function () {
          var el = $('#res' + i);
          el.classList.add(ok ? 'ok' : 'bad');
          el.innerHTML = '<div class="top">' + food(t, 54) + '<strong>' + esc(t.name) + '</strong></div>' +
            '<span class="g">Pripomína mu: <b>' + esc(g.like.join(', ')) + '</b></span><span class="g">Dal do košíka: <b>' + g.label + '</b></span>' +
            '<span class="v">' + (ok ? '✅ Správne!' : '❌ Chyba! Je to ' + t.ok.toLowerCase() + '.') + '</span>';
          if (ok) { sfx('ok'); setL('happy', pick(['Uhádol som!', 'Juchú!', 'Viem to!']), '#C9F2D2', 'jump'); confettiAt(el, 18); }
          else { sfx('bad'); setL('oops', 'Ups, popletil som sa!', '#FFD6D3', 'shake'); }
          return wait(650);
        });
      });
    });
    chain.then(function () {
      var cor = res.filter(Boolean).length, mistakes = R.labels.filter(function (l, i) { return l !== R.train[i].ok; }).length;
      R.correct = cor; R.points = cor * 100; hud(cor ? cor * 100 : 0);
      var lesson = mistakes > 0
        ? 'Ľudka si ' + mistakes + '× naučil zle. A on sa to tak naozaj naučil. AI je taká dobrá, aké dobré sú príklady.'
        : 'Ľudko porovnáva farbu, či je to sladké a či to rastie na strome. Nové veci zaradí podľa toho, čomu sa najviac podobajú. Presne takto sa z príkladov učí aj skutočná AI!';
      if (mistakes === 0 && cor < 4) lesson += ' Niekedy sa však pomýli aj tak, lebo videl len 6 príkladov. Skutočná AI potrebuje milióny.';
      $('#examEnd').innerHTML = '<div class="fb ' + (cor >= 3 ? 'ok' : 'bad') + '" style="margin-top:.9rem"><span class="t">Ľudko uhádol ' + cor + ' zo 4</span><span class="w">' + esc(lesson) + '</span></div>' +
        '<div class="nextrow" style="margin-top:.9rem"><button type="button" class="btn yel" id="nextBtn">Pozrieť hviezdičky ★</button></div>';
      var nb = $('#nextBtn'); nb.onclick = function () { finish(cor, 4, cor * 100); }; nb.focus({ preventScroll: true });
      try { nb.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) {}
      autoSpeak('Ľudko uhádol ' + cor + ' zo štyroch. ' + lesson);
      announce('Ľudko uhádol ' + cor + ' zo 4.');
    });
  });
}

/* =====================================================================
   SENIORI
   ===================================================================== */
function seniorRender() {
  var c = $('#content'), askedN = Object.keys(R.asked).length;
  $('#pdots').innerHTML = [0, 1, 2].map(function (i) { return '<i class="' + (i < askedN ? 'ok' : '') + '"></i>'; }).join('');
  $('#pdots').setAttribute('aria-label', 'Vyskúšali ste ' + askedN + ' otázok, cieľ sú 3');
  var q = R.q === null ? null : SENIOR[R.q];
  var qbtn = function (x) { var i = SENIOR.indexOf(x); return '<button type="button" class="sqq' + (R.q === i ? ' cur' : '') + '" data-q="' + i + '"><span>' + esc(x.q) + '</span><span style="flex:none;font-size:1.4rem;color:#E8A400" aria-hidden="true">' + (R.asked[i] ? '★' : '›') + '</span></button>'; };
  var chat = q ? '<div class="chat" id="chat"><div class="tb" aria-hidden="true"><i style="width:12px;height:12px;border-radius:50%;background:#FF5F57;display:block"></i><i style="width:12px;height:12px;border-radius:50%;background:#FEBC2E;display:block"></i><i style="width:12px;height:12px;border-radius:50%;background:#28C840;display:block"></i></div><div class="in"><div class="me">' + esc(q.q) + '</div><div class="ai" id="ai" aria-live="polite"></div><div id="tip"></div></div></div>' : '';
  var h = '<strong style="font-size:1.3rem">Vyberte si tému a ťuknite na otázku:</strong>' +
    '<div class="scats" role="tablist">' + SENIOR_CATS.map(function (k) { return '<button type="button" role="tab" class="scat' + (R.cat === k.id ? ' on' : '') + '" aria-selected="' + (R.cat === k.id) + '" data-cat="' + k.id + '"><span aria-hidden="true">' + k.ico + '</span> ' + esc(k.name) + '</button>'; }).join('') + '</div>' +
    SENIOR.filter(function (x) { return x.cat === R.cat; }).map(qbtn).join('') + chat +
    '<div id="sfin"></div>' +
    '<div class="tips3"><div style="background:#C9F2D2"><b>Pýtajte sa obyčajne,</b> ako by ste sa pýtali človeka.</div><div style="background:#FFF3CF"><b>Dôležité veci si overte</b> – zdravie, peniaze, úrady.</div><div style="background:#FFD6D3"><b>Nikdy nezadávajte</b> heslá, PIN ani čísla kariet.</div></div>' +
    '<span style="font-size:1.08rem;line-height:1.55;color:var(--ink2)">Vyskúšať môžete napríklad ChatGPT (chatgpt.com), Gemini (gemini.google.com) alebo Copilot (copilot.microsoft.com). Základné verzie sú zadarmo.</span>';
  c.innerHTML = h;
  $$('.sqq', c).forEach(function (b) { b.onclick = function () { seniorAsk(+b.getAttribute('data-q')); }; });
  $$('.scat', c).forEach(function (b) { b.onclick = function () { sfx('click'); R.cat = b.getAttribute('data-cat'); R.q = null; if (R.iv) { clearInterval(R.iv); R.iv = 0; } stopSpeak(); seniorRender(); }; });
  if (!q) setL('hi', askedN ? 'Skúste ďalšiu tému!' : 'Opýtajte sa ma!', '#EEECFF');
  seniorFin(!q);
}
function seniorFin(show) {
  var n = Object.keys(R.asked).length, f = $('#sfin'); if (!f) return;
  f.innerHTML = show && n > 0 ? (n < 3 ? '<span class="note" style="font-size:1rem">Vyskúšali ste ' + n + ' z 3 otázok. Ešte ' + (3 - n) + ' a máte všetky hviezdičky!</span> ' : '') + '<button type="button" class="btn yel pop" id="sDone" style="margin-top:.5rem">Hotovo – pozrieť hviezdičky ★</button>' : '';
  var d = $('#sDone'); if (d) d.onclick = function () { finish(Math.min(n, 3), 3, n * 100); };
}
function seniorAsk(i) {
  if (R.iv) { clearInterval(R.iv); R.iv = 0; }
  stopSpeak(); sfx('click');
  R.q = i; R.asked[i] = true; R.points = Object.keys(R.asked).length * 100; hud(0);
  seniorRender();
  var full = SENIOR[i].a, ai = $('#ai'), k = 0;
  setL('think', 'Píšem odpoveď…', '#EEECFF');
  try { $('.chat').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) {}
  var done = function () {
    ai.innerHTML = esc(full);
    $('#tip').innerHTML = '<div class="pop" style="background:#FFF3CF;border-radius:16px;padding:1rem;font-size:1.15rem;line-height:1.5"><b>Ľudkov tip: </b>' + esc(SENIOR[i].tip) + spkBtnInline(full + ' ' + SENIOR[i].tip) + '</div>';
    setL('happy', Object.keys(R.asked).length < 3 ? 'Skúste ďalšiu otázku!' : 'Výborne! Môžete pokračovať alebo skončiť.', '#C9F2D2', 'jump');
    sfx('ok'); seniorFin(true);
    autoSpeak(full);
  };
  if (reduce) return done();
  R.iv = setInterval(function () {
    if (!ai.isConnected) { clearInterval(R.iv); R.iv = 0; return; }
    k = Math.min(full.length, k + 2);
    ai.innerHTML = esc(full.slice(0, k)) + '<span class="caret"></span>'; if (k % 6 === 0) sfx('type');
    if (k >= full.length) { clearInterval(R.iv); R.iv = 0; done(); }
  }, 32);
}
function spkBtnInline() { return ''; }

/* =====================================================================
   ĽUDKO NA VRCHOL (výstup s otázkami)
   ===================================================================== */
var CLIMB_ROUTES = {
  kopec: { name: 'Kopec za školou', sub: 'pre deti od 6 rokov · 6 ríms', n: 6, top: 'Vrchol kopca', alt0: 350, alt1: 610, snow: false, emoji: '⛰️' },
  gerlach: { name: 'Gerlachovský štít', sub: 'od 10 rokov · 10 ríms · najvyšší vrch Slovenska', n: 10, top: 'Gerlachovský štít', alt0: 1650, alt1: 2655, snow: true, emoji: '🏔️' }
};
var CLIMBQ = {
  kopec: [
    { q: 'Čo je umelá inteligencia (AI)?', a: ['Počítačový program, ktorý sa učí z príkladov', 'Živý robot s ozajstným mozgom', 'Kúzelník schovaný v počítači'], w: 'AI je program. Naučil sa veľa vecí z príkladov, ale nie je živý.' },
    { q: 'Môžeš AI povedať svoje heslo?', a: ['Nie, heslo je tajné', 'Áno, AI je kamarát', 'Len polovicu hesla'], w: 'Heslo nepatrí nikomu, ani AI. Pozná ho len rodič.' },
    { q: 'Môže sa AI pomýliť?', a: ['Áno, aj AI sa mýli', 'Nie, nikdy', 'Len v nedeľu'], w: 'AI sa mýli a niekedy si aj vymyslí. Preto sa oplatí overovať.' },
    { q: 'Keď ťa niečo trápi, komu to povieš?', a: ['Dospelému, ktorému verím', 'Len chatbotu', 'Nikomu'], w: 'S trápením ti najlepšie pomôže mama, ocko, učiteľ alebo iný dospelý.' },
    { q: 'Ako sa AI učí?', a: ['Z veľmi veľa príkladov', 'Celý deň spí', 'Učí sa sama od seba z ničoho'], w: 'AI potrebuje veľa príkladov. Presne tak, ako keď si učil Ľudka.' },
    { q: 'Smieš nahrať fotku kamaráta do AI?', a: ['Len s jeho dovolením', 'Kedykoľvek', 'Áno, keď nevidí'], w: 'Fotka patrí kamarátovi. Najprv sa opýtaj jeho aj rodiča.' },
    { q: 'Napíšeš do chatu, kde bývaš?', a: ['Radšej nie', 'Áno, celú adresu', 'Aj s fotkou domu'], w: 'Adresa je súkromná. Na internet nepatrí.' },
    { q: 'AI povie: „V Tatrách žijú tučniaky.“ Čo urobíš?', a: ['Overím si to', 'Hneď uverím', 'Poviem to celej triede'], w: 'Tučniaky v Tatrách nežijú! AI si to vymyslela. Dobre, že overuješ.' },
    { q: 'Má AI pocity ako človek?', a: ['Nie, je to program', 'Áno, presne ako ja', 'Len keď prší'], w: 'AI môže písať milo, ale necíti ako človek.' },
    { q: 'Na čo je AI dobrá?', a: ['Vysvetliť, prečo je obloha modrá', 'Strážiť moje heslo', 'Rozhodovať za mňa o všetkom'], w: 'AI ti vie veľa vecí vysvetliť. Rozhoduješ však ty.' },
    { q: 'Môže AI nakresliť obrázok?', a: ['Áno, niektoré AI to vedia', 'Nie, nikdy', 'Len ceruzkou na papier'], w: 'Niektoré AI vedia vytvoriť obrázok podľa toho, čo im napíšeš.' },
    { q: 'Kto rozhoduje, čo je pre teba dobré?', a: ['Ja a moji blízki', 'AI', 'Reklama v mobile'], w: 'AI môže poradiť, ale rozhoduješ ty s ľuďmi, ktorí ťa majú radi.' }
  ],
  gerlach: [
    { q: 'Čo je „halucinácia“ AI?', a: ['Keď si AI vymyslí nepravdu, ktorá znie isto', 'Keď AI zaspí', 'Chyba na obrazovke'], w: 'AI niekedy plynule napíše niečo, čo nie je pravda.' },
    { q: 'Ako jazykový model (napr. ChatGPT) píše text?', a: ['Háda najpravdepodobnejšie ďalšie slovo', 'Kopíruje jednu knihu', 'Číta myšlienky'], w: 'Model stále odhaduje, ktoré slovo sa najviac hodí ďalej.' },
    { q: 'Čo je deepfake?', a: ['Falošné video, foto alebo hlas vytvorený AI', 'Hlboká studňa', 'Druh hesla'], w: 'Deepfake vyzerá ako skutočný človek, ale je vyrobený.' },
    { q: 'Ako najlepšie overíš fakt od AI?', a: ['Porovnám ho so spoľahlivým zdrojom', 'Opýtam sa AI znova rovnako', 'Netreba nič overovať'], w: 'Hľadaj iný spoľahlivý zdroj: encyklopédiu, úrad alebo odborníka.' },
    { q: '„Vnuk“ volá z nového čísla a súrne chce peniaze. Čo urobíš?', a: ['Zavolám mu na číslo, ktoré poznám', 'Hneď pošlem peniaze', 'Nadiktujem číslo karty'], w: 'AI vie napodobniť hlas. Vždy over cez známe číslo.' },
    { q: 'Prečo môže byť AI k niekomu nespravodlivá?', a: ['Učila sa z textov, v ktorých boli predsudky', 'Lebo je zlá', 'To sa nikdy nestane'], w: 'Keď sú v dátach predsudky, AI ich môže zopakovať.' },
    { q: 'Domáca úloha a AI – čo je fér?', a: ['Nechať si vysvetliť látku a napísať úlohu sám', 'Odovzdať text od AI ako svoj', 'Nečítať, čo AI napísala'], w: 'AI je dobrý učiteľ, ale učiť sa musíš ty.' },
    { q: 'Prečo pôsobí chatbot ako človek?', a: ['Napodobňuje, ako píšu ľudia', 'Má dušu', 'Vnútri sedí človek'], w: 'Naučil sa z ľudských textov, preto znie ľudsky.' },
    { q: 'Čo do AI nevkladať?', a: ['Osobné údaje a heslá', 'Otázku z dejepisu', 'Recept na koláč'], w: 'Osobné údaje, heslá a fotky iných si nechaj pre seba.' },
    { q: 'Môže AI napodobniť hlas človeka?', a: ['Áno, aj z krátkej nahrávky', 'Nie, nikdy', 'Len hlas robota'], w: 'Preto si v rodine dohodnite bezpečné slovo.' },
    { q: 'Video so známou osobnosťou sľubuje istý zisk z investície. Čo to je?', a: ['Pravdepodobne podvod', 'Istá vec', 'Treba hneď investovať'], w: 'Istý zisk neexistuje. Firmu si over na subjekty.nbs.sk.' },
    { q: 'Kto zodpovedá za to, čo s pomocou AI vytvoríš a zverejníš?', a: ['Ja', 'AI', 'Nikto'], w: 'Za to, čo zverejníš, zodpovedáš ty. Aj keď ti pomáhala AI.' },
    { q: 'Čo je „prompt“?', a: ['Zadanie alebo otázka, ktorú napíšeš AI', 'Typ počítača', 'Chyba AI'], w: 'Čím jasnejší prompt, tým lepšia odpoveď.' },
    { q: 'AI ti povie niečo o včerajšej udalosti. Čo platí?', a: ['Nemusí to vedieť, mohla sa učiť zo starších dát', 'Vždy vie všetko najnovšie', 'Vidí budúcnosť'], w: 'AI sa učí z dát do určitého dátumu. Novinky si over v správach.' }
  ]
};

function climbGame() {
  var route = CLIMB_ROUTES[prefs.route] ? prefs.route : 'kopec', RT = CLIMB_ROUTES[route], N = RT.n;
  var stage = $('.stage'); stage.classList.add('runmode');
  $('#pdots').hidden = true;
  var VW = 400, VH = 520, pts = [];
  for (var i = 0; i <= N; i++) {
    var f = i / N, y = 486 - f * 400, sw = 120 * (1 - f * 0.92);
    pts.push({ x: i === N ? 200 : 200 + (i % 2 ? 1 : -1) * sw, y: y });
  }
  var S = { lvl: 0, mistakes: 0, correct: 0, asked: 0, pool: shuffle(CLIMBQ[route]), qi: 0, t0: performance.now(), busy: false, done: false, iv: 0 };
  function alt(l) { return Math.round(RT.alt0 + (RT.alt1 - RT.alt0) * l / N); }
  var mt = 'M0 ' + VH + ' L0 470 L60 400 L95 420 L140 300 L165 320 L200 70 L235 300 L265 285 L310 390 L345 370 L400 450 L' + VW + ' ' + VH + ' Z';
  var snow = RT.snow ? '<path d="M200 70 L178 160 L190 150 L200 168 L212 148 L223 160 Z" fill="#fff" stroke="#17153B" stroke-width="3" stroke-linejoin="round"/>' : '';
  var road = 'M' + pts.map(function (p) { return p.x + ' ' + p.y; }).join(' L');
  var ledges = pts.map(function (p, i) {
    if (i === 0) return '<g><rect x="' + (p.x - 34) + '" y="' + (p.y - 4) + '" width="68" height="14" rx="6" fill="#8A6A45" stroke="#17153B" stroke-width="3"/><text x="' + p.x + '" y="' + (p.y + 30) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#17153B" font-family="Montserrat,sans-serif">ŠTART</text></g>';
    if (i === N) return '<g id="flag" class="cflag"><line x1="' + p.x + '" y1="' + p.y + '" x2="' + p.x + '" y2="' + (p.y - 54) + '" stroke="#17153B" stroke-width="4"/><path class="cf" d="M' + p.x + ' ' + (p.y - 54) + ' l38 10 l-38 12 Z" fill="#FF5F57" stroke="#17153B" stroke-width="2.5"/></g>';
    return '<g id="ld' + i + '"><ellipse cx="' + p.x + '" cy="' + (p.y + 4) + '" rx="30" ry="9" fill="#A29BFE" stroke="#17153B" stroke-width="3"/><circle class="lc" cx="' + p.x + '" cy="' + (p.y + 4) + '" r="11" fill="#fff" stroke="#17153B" stroke-width="2.5"/><text class="lt" x="' + p.x + '" y="' + (p.y + 9) + '" text-anchor="middle" font-size="13" font-weight="900" fill="#17153B" font-family="Montserrat,sans-serif">' + i + '</text></g>';
  }).join('');
  var lk = ludko('hi', 78).replace('<svg class="ludko', '<svg x="-39" y="-56" height="58" class="ludko');
  $('#content').innerHTML = '<div class="climb">' +
    '<div class="cscene"><div class="runhud" style="margin-bottom:.6rem"><span class="pill rh" id="cAlt">📍 ' + esc(RT.name) + '</span><span class="pill rh" id="cLvl">Rímsa 0 / ' + N + '</span><span class="pill rh" id="cTime">⏱ 0:00</span></div>' +
    '<svg id="csvg" viewBox="0 0 ' + VW + ' ' + VH + '" role="img" aria-label="Hora, na ktorú lezie Ľudko">' +
    '<defs><linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8DBDF0"/><stop offset="1" stop-color="#E8F6FF"/></linearGradient></defs>' +
    '<rect width="' + VW + '" height="' + VH + '" fill="url(#csky)"/><circle cx="335" cy="70" r="26" fill="#FFE27A"/>' +
    '<g class="ccloud"><ellipse cx="70" cy="90" rx="34" ry="12" fill="#fff"/><ellipse cx="92" cy="82" rx="22" ry="12" fill="#fff"/></g>' +
    '<g class="ccloud c2"><ellipse cx="300" cy="150" rx="30" ry="10" fill="#fff"/><ellipse cx="318" cy="143" rx="18" ry="10" fill="#fff"/></g>' +
    '<path d="' + mt + '" fill="' + (RT.snow ? '#8E96AB' : '#79AE92') + '" stroke="#17153B" stroke-width="3" stroke-linejoin="round"/>' + snow +
    '<path d="' + road + '" fill="none" stroke="#17153B" stroke-width="3" stroke-dasharray="7 7" opacity=".55"/>' + ledges +
    '<g id="climber" class="climber" style="transform:translate(' + pts[0].x + 'px,' + pts[0].y + 'px)"><g id="cl-in">' + lk + '</g></g>' +
    '</svg></div>' +
    '<div class="cpanel" id="cpanel"></div></div>';
  var climber = $('#climber'), cin = $('#cl-in');
  function moveTo(l) { var p = pts[l]; climber.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px)'; }
  function face(expr) { cin.innerHTML = ludko(expr, 78).replace('<svg class="ludko', '<svg x="-39" y="-56" height="58" class="ludko'); }
  function fmt(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  S.iv = setInterval(function () { var e = $('#cTime'); if (!e) { clearInterval(S.iv); return; } if (!S.done) e.textContent = '⏱ ' + fmt((performance.now() - S.t0) / 1000); }, 500);
  cleanup.push(function () { clearInterval(S.iv); });
  function hud() {
    $('#cLvl').textContent = (S.lvl === N ? '🚩 Vrchol!' : 'Rímsa ' + S.lvl + ' / ' + N);
    $('#cAlt').textContent = '📍 ' + alt(S.lvl) + ' m n. m.';
    for (var i = 1; i < N; i++) { var g = $('#ld' + i); if (!g) continue; var c = $('.lc', g), t = $('.lt', g); if (i <= S.lvl) { c.setAttribute('fill', '#28C840'); t.textContent = '✓'; } }
    var p = $('#pts'); if (p) p.textContent = (S.correct * 100) + ' b.';
  }
  function ask() {
    if (S.qi >= S.pool.length) { S.pool = S.pool.concat(shuffle(CLIMBQ[route])); }
    var it = S.pool[S.qi++], opts = shuffle(it.a.map(function (t, i) { return { t: t, ok: i === 0 }; }));
    S.cur = it; S.opts = opts; S.busy = false; S.asked++;
    var left = N - S.lvl;
    $('#cpanel').innerHTML = '<div class="cq slide"><span class="mono" style="font-weight:700;font-size:.78rem;color:var(--mut)">RÍMSA ' + (S.lvl + 1) + ' · DO VRCHOLU ' + left + ' ' + plural(left, 'KROK', 'KROKY', 'KROKOV') + '</span>' +
      '<strong class="cqt">' + esc(it.q) + '</strong>' + spkBtn(it.q + ' ' + opts.map(function (o, i) { return (i + 1) + ': ' + o.t; }).join('. ')) +
      '<div class="copts">' + opts.map(function (o, i) { return '<button type="button" class="copt pop" style="animation-delay:' + (i * 0.07) + 's" data-i="' + i + '"><span class="n">' + 'ABC'[i] + '</span><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div></div><div id="cfb"></div>';
    $$('#cpanel .copt').forEach(function (b) { b.onclick = function () { answer(+b.getAttribute('data-i')); }; });
    R.keys = function (e) { if (S.busy) return; var n = parseInt(e.key, 10); if (n >= 1 && n <= opts.length) answer(n - 1); var k = (e.key || '').toLowerCase(); if ('abc'.indexOf(k) >= 0 && k) answer('abc'.indexOf(k)); };
    autoSpeak(it.q + ' ' + opts.map(function (o) { return o.t; }).join('. Alebo: '));
    if (innerWidth < 820 && S.asked > 1) { try { $('#cpanel').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) {} }
  }
  function answer(i) {
    if (S.busy || !S.opts[i]) return; S.busy = true;
    var ok = S.opts[i].ok;
    $$('#cpanel .copt').forEach(function (b, j) { b.disabled = true; if (S.opts[j].ok) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); else b.style.opacity = '.45'; });
    if (ok) {
      S.correct++; S.lvl++; sfx('ok'); face('happy');
      cin.classList.remove('hop', 'slip'); void cin.getBBox(); cin.classList.add('hop');
      moveTo(S.lvl); hud();
      setTimeout(function () { confettiAt(climber, 22); }, 600);
      if (S.lvl >= N) return summit();
      $('#cfb').innerHTML = '<div class="fb ok"><span class="t">🎉 ' + esc(pick(['Hore o rímsu!', 'Výborne, lezieme!', 'Super krok!', 'Správne!'])) + '</span><span class="w">' + esc(S.cur.w) + '</span></div><div class="nextrow"><button type="button" class="btn dark" id="cNext">Ďalšia rímsa ⬆</button></div>';
      autoSpeak('Správne! ' + S.cur.w);
    } else {
      S.mistakes++; sfx('bad'); buzz(80); face('oops');
      cin.classList.remove('hop', 'slip'); void cin.getBBox(); cin.classList.add('slip');
      $('#cfb').innerHTML = '<div class="fb bad"><span class="t">🪨 Ups, Ľudkovi sa šmyklo!</span><span class="w">Správne je: <b>' + esc(S.cur.a[0]) + '</b>. ' + esc(S.cur.w) + '</span><span class="s">Nevadí, Ľudko ostáva na rímse a skúsi inú otázku.</span></div><div class="nextrow"><button type="button" class="btn dark" id="cNext">Skúsiť znova ⬆</button></div>';
      autoSpeak('Správne je: ' + S.cur.a[0] + '. ' + S.cur.w);
    }
    var nb = $('#cNext'); nb.onclick = function () { sfx('click'); face('learn'); ask(); };
    setTimeout(function () { nb.focus({ preventScroll: true }); }, 100);
    R.keys = function (e) { if (e.key === 'Enter' && document.activeElement !== nb) { e.preventDefault(); nb.click(); } };
  }
  function summit() {
    S.done = true; clearInterval(S.iv);
    var secs = Math.round((performance.now() - S.t0) / 1000);
    var fl = $('#flag'); if (fl) fl.classList.add('up');
    face('star'); sfx('win'); confetti(160);
    $('#cpanel').innerHTML = '<div class="fb ok pop"><span class="t">🚩 Ľudko je na vrchole – ' + esc(RT.top) + ', ' + RT.alt1 + ' m!</span><span class="w">Výstup trval ' + fmt(secs) + ' a pošmyklo sa mu ' + S.mistakes + '×.</span></div>';
    autoSpeak('Hurá! Ľudko je na vrchole!');
    setTimeout(function () {
      var st = S.mistakes <= 1 ? 3 : (S.mistakes <= 3 ? 2 : 1);
      var p = S.correct * 100 + Math.max(0, (route === 'gerlach' ? 400 : 240) - secs) + (route === 'gerlach' ? 300 : 0);
      finish(S.correct, S.asked, p, { stars: st, sub: 'Trasa ' + RT.name + ': ' + fmt(secs) + ', pošmyknutia: ' + S.mistakes + '.', goal: 'Na 3 ★ sa Ľudkovi smie pošmyknúť najviac raz.' });
    }, reduce ? 300 : 2600);
  }
  hud(); ask();
  setTimeout(function () { var b = $('#cpanel .copt'); if (b) b.focus({ preventScroll: true }); }, 80);
}

/* =====================================================================
   NÁJDI CHYBY AI (hľadanie chýb na obrázku)
   ===================================================================== */
var S_ = '#17153B';
var CHYBY = [
  { name: 'Fotka z dovolenky', svg:
    '<rect width="400" height="300" fill="#9FD8FF"/><circle cx="60" cy="50" r="24" fill="#FFE27A" stroke="' + S_ + '" stroke-width="3"/>' +
    '<rect y="150" width="400" height="70" fill="#4FA3D9"/><path d="M0 162 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>' +
    '<path d="M0 205 Q120 190 220 205 T400 200 V300 H0 Z" fill="#F3D9A4" stroke="' + S_ + '" stroke-width="3"/>' +
    // vták s tromi krídlami
    '<g stroke="' + S_ + '" stroke-width="3" fill="none" stroke-linecap="round"><path d="M276 62 q12 -14 24 0"/><path d="M300 62 q12 -14 24 0"/><path d="M288 66 q12 -16 24 -2"/></g><ellipse cx="300" cy="66" rx="7" ry="4" fill="' + S_ + '"/>' +
    // palma, ktorá sa vznáša
    '<path d="M346 222 Q352 170 332 120" stroke="#8A5A3B" stroke-width="12" fill="none" stroke-linecap="round"/><g fill="#28C840" stroke="' + S_ + '" stroke-width="2.5"><path d="M332 120 q-40 -10 -54 14 q30 -6 54 -14Z"/><path d="M332 120 q40 -16 58 6 q-30 -4 -58 -6Z"/><path d="M332 120 q-10 -36 -36 -40 q20 18 36 40Z"/><path d="M332 120 q20 -34 46 -30 q-26 10 -46 30Z"/></g><ellipse cx="350" cy="252" rx="26" ry="6" fill="rgba(23,21,59,.25)"/>' +
    // tieň smerom k slnku
    '<ellipse cx="130" cy="272" rx="52" ry="8" fill="rgba(23,21,59,.3)"/>' +
    // dievča
    '<rect x="176" y="222" width="12" height="46" rx="5" fill="#F2C9A0" stroke="' + S_ + '" stroke-width="2.5"/><rect x="194" y="222" width="12" height="46" rx="5" fill="#F2C9A0" stroke="' + S_ + '" stroke-width="2.5"/>' +
    '<rect x="162" y="160" width="58" height="68" rx="16" fill="#FF9F43" stroke="' + S_ + '" stroke-width="3"/>' +
    '<text x="191" y="198" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="9" font-weight="900" fill="' + S_ + '" textLength="50" lengthAdjust="spacingAndGlyphs">DOVLONKEA</text>' +
    '<path d="M166 172 Q150 196 158 214" stroke="#F2C9A0" stroke-width="9" fill="none" stroke-linecap="round"/>' +
    '<path d="M216 170 Q236 150 244 120" stroke="#F2C9A0" stroke-width="9" fill="none" stroke-linecap="round"/>' +
    '<g stroke="#E2B48A" stroke-width="4" stroke-linecap="round"><line x1="246" y1="112" x2="236" y2="96"/><line x1="247" y1="111" x2="241" y2="92"/><line x1="248" y1="110" x2="247" y2="90"/><line x1="249" y1="110" x2="253" y2="91"/><line x1="250" y1="111" x2="259" y2="94"/><line x1="251" y1="113" x2="263" y2="101"/></g><circle cx="248" cy="115" r="8" fill="#F2C9A0" stroke="' + S_ + '" stroke-width="2"/>' +
    '<circle cx="191" cy="138" r="24" fill="#F2C9A0" stroke="' + S_ + '" stroke-width="3"/><path d="M167 136 Q168 108 191 110 Q216 108 216 138 Q206 122 191 124 Q176 122 167 136Z" fill="#5A3A28" stroke="' + S_ + '" stroke-width="2.5"/>' +
    '<circle cx="183" cy="140" r="3" fill="' + S_ + '"/><circle cx="199" cy="140" r="3" fill="' + S_ + '"/><path d="M184 150 Q191 156 198 150" stroke="' + S_ + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    errs: [
      { x: 249, y: 102, t: '6 prstov', w: 'Ruka má šesť prstov. AI dlho kreslila ruky zle, lebo ich na fotkách vidí v tisíckach rôznych polôh.' },
      { x: 191, y: 196, t: 'Popletený nápis', w: 'Nápis „DOVLONKEA“ nedáva zmysel. AI kreslí písmená ako tvary, nie ako slová.' },
      { x: 300, y: 64, t: 'Vták s tromi krídlami', w: 'Vták má tri krídla. AI nevie, ako vták naozaj vyzerá. Kreslí podľa toho, čo videla na množstve obrázkov, a niekedy to popletie.' },
      { x: 348, y: 232, t: 'Palma sa vznáša', w: 'Palma nestojí na piesku. Jej kmeň končí nad zemou. Tieň je ďaleko pod ňou.' },
      { x: 130, y: 272, t: 'Tieň k slnku', w: 'Slnko je vľavo, takže tieň by mal padať doprava. Tu padá smerom k slnku.' }
    ] },
  { name: 'Kuchyňa', svg:
    '<rect width="400" height="300" fill="#FFF3CF"/><rect y="236" width="400" height="64" fill="#E9D5B5" stroke="' + S_ + '" stroke-width="3"/>' +
    // okno: deň a noc naraz
    '<rect x="40" y="30" width="60" height="90" fill="#9FD8FF" stroke="' + S_ + '" stroke-width="3"/><circle cx="68" cy="62" r="13" fill="#FFE27A"/>' +
    '<rect x="100" y="30" width="60" height="90" fill="#17153B" stroke="' + S_ + '" stroke-width="3"/><circle cx="132" cy="58" r="11" fill="#FFF3CF"/><circle cx="138" cy="54" r="10" fill="#17153B"/><circle cx="114" cy="92" r="1.6" fill="#fff"/><circle cx="148" cy="84" r="1.6" fill="#fff"/><circle cx="124" cy="104" r="1.6" fill="#fff"/>' +
    // hodiny s dvomi dvanástkami
    '<circle cx="300" cy="62" r="32" fill="#fff" stroke="' + S_ + '" stroke-width="3"/><g font-family="Montserrat,sans-serif" font-size="11" font-weight="900" fill="' + S_ + '" text-anchor="middle"><text x="300" y="44">12</text><text x="300" y="90">12</text><text x="322" y="66">3</text><text x="278" y="66">9</text></g><line x1="300" y1="62" x2="300" y2="48" stroke="' + S_ + '" stroke-width="3" stroke-linecap="round"/><line x1="300" y1="62" x2="312" y2="66" stroke="' + S_ + '" stroke-width="3" stroke-linecap="round"/>' +
    // stôl a hrnček vo vzduchu
    '<rect x="150" y="176" width="190" height="12" rx="4" fill="#B07A4F" stroke="' + S_ + '" stroke-width="3"/><rect x="160" y="188" width="10" height="50" fill="#B07A4F" stroke="' + S_ + '" stroke-width="2.5"/><rect x="320" y="188" width="10" height="50" fill="#B07A4F" stroke="' + S_ + '" stroke-width="2.5"/>' +
    '<rect x="192" y="138" width="26" height="24" rx="4" fill="#FF5F57" stroke="' + S_ + '" stroke-width="3"/><path d="M218 144 q12 0 12 8 q0 8 -12 8" stroke="' + S_ + '" stroke-width="3" fill="none"/><ellipse cx="205" cy="176" rx="13" ry="2.5" fill="rgba(23,21,59,.25)"/>' +
    '<rect x="260" y="160" width="40" height="16" rx="3" fill="#fff" stroke="' + S_ + '" stroke-width="2.5"/>' +
    // stolička s jednou nohou
    '<rect x="52" y="140" width="10" height="62" rx="3" fill="#8A5A3B" stroke="' + S_ + '" stroke-width="2.5"/><rect x="52" y="196" width="62" height="10" rx="3" fill="#8A5A3B" stroke="' + S_ + '" stroke-width="2.5"/><rect x="78" y="206" width="10" height="32" fill="#8A5A3B" stroke="' + S_ + '" stroke-width="2.5"/>' +
    // mačka s dvomi chvostami
    '<path d="M300 246 Q322 230 318 206" stroke="#FF9F43" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M300 248 Q330 250 338 226" stroke="#FF9F43" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="276" cy="256" rx="30" ry="15" fill="#FF9F43" stroke="' + S_ + '" stroke-width="3"/><circle cx="246" cy="244" r="13" fill="#FF9F43" stroke="' + S_ + '" stroke-width="3"/><path d="M237 236 l2 -12 l8 8 M249 232 l6 -10 l4 12" fill="#FF9F43" stroke="' + S_ + '" stroke-width="2.5" stroke-linejoin="round"/><circle cx="242" cy="243" r="2" fill="' + S_ + '"/><circle cx="250" cy="243" r="2" fill="' + S_ + '"/>',
    errs: [
      { x: 100, y: 75, r: 62, t: 'Deň aj noc naraz', w: 'V jednom okne je deň so slnkom, v druhom noc s mesiacom. AI nechápe, že je to jedno okno a jedna obloha.' },
      { x: 300, y: 62, r: 36, t: 'Dve dvanástky', w: 'Hodiny majú hore aj dole číslo 12. AI si pamätá, ako hodiny vyzerajú, ale nevie, ako fungujú.' },
      { x: 208, y: 156, t: 'Hrnček vo vzduchu', w: 'Hrnček sa vznáša nad stolom. Tieň je na stole, hrnček nie.' },
      { x: 83, y: 222, t: 'Stolička na jednej nohe', w: 'Stolička má len jednu nohu v strede. Takto by sa prevrátila.' },
      { x: 322, y: 228, t: 'Mačka s dvomi chvostami', w: 'Mačka má dva chvosty. AI niekedy zdvojí časti zvierat.' }
    ] },
  { name: 'Ulica v meste', svg:
    '<rect width="400" height="300" fill="#BFE7FF"/><rect x="20" y="40" width="150" height="196" fill="#C97B5A" stroke="' + S_ + '" stroke-width="3"/>' +
    [52, 92].map(function (y) { return [36, 76, 136].map(function (x) { return '<rect x="' + x + '" y="' + y + '" width="22" height="26" fill="#9FD8FF" stroke="' + S_ + '" stroke-width="2.5"/>'; }).join(''); }).join('') +
    '<rect x="36" y="160" width="22" height="26" fill="#9FD8FF" stroke="' + S_ + '" stroke-width="2.5"/><rect x="136" y="160" width="22" height="26" fill="#9FD8FF" stroke="' + S_ + '" stroke-width="2.5"/>' +
    '<rect x="78" y="140" width="28" height="44" rx="3" fill="#8A5A3B" stroke="' + S_ + '" stroke-width="3"/><circle cx="100" cy="164" r="2.5" fill="#FEBC2E"/>' +
    '<rect y="236" width="400" height="12" fill="#D6D4EA" stroke="' + S_ + '" stroke-width="2"/><rect y="248" width="400" height="52" fill="#6E6A66"/><g fill="#fff">' + [10, 90, 170, 250, 330].map(function (x) { return '<rect x="' + x + '" y="272" width="40" height="5"/>'; }).join('') + '</g>' +
    // STOP
    '<rect x="203" y="140" width="6" height="96" fill="#8E96AB" stroke="' + S_ + '" stroke-width="2"/><polygon points="194,110 218,110 234,126 234,148 218,164 194,164 178,148 178,126" fill="#FF5F57" stroke="' + S_ + '" stroke-width="3"/><text x="206" y="142" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="14" font-weight="900" fill="#fff">SOTP</text>' +
    // lampa, ktorá nestojí na zemi
    '<rect x="352" y="80" width="7" height="128" fill="#4A4775" stroke="' + S_ + '" stroke-width="2"/><path d="M355 80 q0 -18 -20 -18" stroke="#4A4775" stroke-width="6" fill="none"/><ellipse cx="330" cy="64" rx="12" ry="6" fill="#FFE27A" stroke="' + S_ + '" stroke-width="2.5"/>' +
    // auto s hranatým kolesom
    '<path d="M236 266 v-18 q4 -10 16 -12 l12 -14 h44 l14 14 q14 2 16 12 v18 z" fill="#28C840" stroke="' + S_ + '" stroke-width="3" stroke-linejoin="round"/><rect x="270" y="226" width="16" height="12" fill="#9FD8FF" stroke="' + S_ + '" stroke-width="2"/><rect x="290" y="226" width="16" height="12" fill="#9FD8FF" stroke="' + S_ + '" stroke-width="2"/>' +
    '<circle cx="258" cy="268" r="11" fill="' + S_ + '"/><circle cx="258" cy="268" r="4" fill="#D6D4EA"/><rect x="304" y="257" width="22" height="22" fill="' + S_ + '"/><rect x="312" y="265" width="6" height="6" fill="#D6D4EA"/>' +
    // pes s piatimi nohami
    '<ellipse cx="60" cy="226" rx="26" ry="11" fill="#B07A4F" stroke="' + S_ + '" stroke-width="3"/><circle cx="88" cy="214" r="10" fill="#B07A4F" stroke="' + S_ + '" stroke-width="3"/><path d="M92 206 l6 -6" stroke="' + S_ + '" stroke-width="3"/><circle cx="91" cy="213" r="2" fill="' + S_ + '"/>' +
    '<g stroke="' + S_ + '" stroke-width="4" stroke-linecap="round">' + [40, 50, 60, 70, 80].map(function (x) { return '<line x1="' + x + '" y1="234" x2="' + x + '" y2="246"/>'; }).join('') + '</g><path d="M34 222 q-12 -8 -10 -18" stroke="' + S_ + '" stroke-width="3" fill="none"/>',
    errs: [
      { x: 92, y: 162, r: 32, t: 'Dvere vo vzduchu', w: 'Dvere sú na poschodí a nevedú k nim žiadne schody. Na prízemí dvere chýbajú.' },
      { x: 206, y: 137, t: 'Nápis SOTP', w: 'Na značke je „SOTP“ namiesto „STOP“. Písmená sú pre AI často len tvary.' },
      { x: 355, y: 222, t: 'Lampa nestojí na zemi', w: 'Stĺp lampy končí nad chodníkom. Nemá sa o čo oprieť.' },
      { x: 315, y: 268, t: 'Hranaté koleso', w: 'Auto má jedno koleso okrúhle a druhé hranaté. Skutočné auto by takto neišlo.' },
      { x: 60, y: 236, r: 36, t: 'Pes s piatimi nohami', w: 'Pes má päť nôh. AI niekedy pridá alebo uberie časti tela.' }
    ] }
];

if (/[?&]test\b/.test(location.search)) window.CHYBY_TEST = CHYBY.map(function (c) { return c.errs.map(function (e) { return [e.x, e.y]; }); });
