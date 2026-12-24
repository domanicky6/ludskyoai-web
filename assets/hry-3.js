/* hry.html – skript hier (3/3). Súbory sa načítavajú za sebou a zdieľajú globálny rozsah. */
'use strict';
function chybyGame() {
  var S = { sc: 0, found: [], miss: 0, hints: 0, total: 0, busy: false };
  function scene() {
    var c = CHYBY[S.sc]; S.found = []; S.busy = false;
    $('#pdots').innerHTML = CHYBY.map(function (_, i) { return '<i class="' + (i < S.sc ? 'ok' : (i === S.sc ? 'cur' : '')) + '"></i>'; }).join('');
    $('#content').innerHTML = '<div class="chhead"><span class="mono" style="font-weight:700;font-size:.8rem;color:var(--mut)">OBRÁZOK ' + (S.sc + 1) + ' Z ' + CHYBY.length + ' · „VYTVORILA HO AI“</span>' +
      '<strong style="font-size:1.3rem">' + esc(c.name) + ': nájdi 5 chýb</strong></div>' +
      '<div class="chfound" id="chf">' + c.errs.map(function () { return '<i></i>'; }).join('') + '</div>' +
      '<div class="chpic"><svg id="chsvg" viewBox="0 0 400 300" role="img" aria-label="Obrázok, na ktorom treba nájsť chyby">' + c.svg + '<g id="chmarks"></g></svg></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.7rem;align-items:center"><button type="button" class="btn sm" id="chHint">💡 Pomôcka</button><span class="note" style="font-size:.95rem">Ťukni priamo na chybu na obrázku.</span></div>' +
      '<div id="chfb" aria-live="polite"></div>';
    var svg = $('#chsvg');
    svg.addEventListener('pointerdown', function (e) {
      if (S.busy) return;
      var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      var p = pt.matrixTransform(svg.getScreenCTM().inverse());
      var best = -1, bd = 1e9;
      c.errs.forEach(function (er, i) { if (S.found.indexOf(i) >= 0) return; var d = Math.hypot(er.x - p.x, er.y - p.y) - ((er.r || 30) - 30); if (d < bd) { bd = d; best = i; } });
      var tol = (svg.getBoundingClientRect().width < 500 ? 40 : 30);
      if (best >= 0 && bd <= tol) hit(best); else missAt(p.x, p.y);
    });
    $('#chHint').onclick = function () {
      var left = c.errs.map(function (_, i) { return i; }).filter(function (i) { return S.found.indexOf(i) < 0; }); if (!left.length) return;
      var er = c.errs[pick(left)]; S.hints++; sfx('click');
      $('#chmarks').insertAdjacentHTML('beforeend', '<circle class="chhint" cx="' + er.x + '" cy="' + er.y + '" r="40" fill="none" stroke="#FEBC2E" stroke-width="5"/>');
      setTimeout(function () { var h = $('.chhint'); if (h) h.remove(); }, 1600);
      setL('think', 'Pozri sa sem!', '#FFF3CF');
    };
    R.keys = null;
    setL('think', S.sc === 0 ? 'Tento obrázok je od AI. Vidíš chyby?' : 'Ďalší obrázok! Hľadaj!', '#EEECFF');
  }
  function hit(i) {
    var c = CHYBY[S.sc], er = c.errs[i]; S.found.push(i); S.total++;
    $('#chmarks').insertAdjacentHTML('beforeend', '<g class="chmark"><circle cx="' + er.x + '" cy="' + er.y + '" r="26" fill="rgba(40,200,64,.18)" stroke="#28C840" stroke-width="5"/><circle cx="' + (er.x + 22) + '" cy="' + (er.y - 22) + '" r="11" fill="#17153B"/><text x="' + (er.x + 22) + '" y="' + (er.y - 18) + '" text-anchor="middle" font-size="12" font-weight="900" fill="#fff" font-family="Montserrat,sans-serif">' + S.found.length + '</text></g>');
    var dd = $$('#chf i'); if (dd[S.found.length - 1]) dd[S.found.length - 1].className = 'on';
    sfx('ok'); confettiAt($('#chsvg'), 14);
    $('#chfb').innerHTML = '<div class="fb ok"><span class="t">🔍 ' + esc(er.t) + '</span><span class="w">' + esc(er.w) + '</span></div>';
    var p = $('#pts'); if (p) p.textContent = (S.total * 100) + ' b.';
    if (S.found.length === c.errs.length) {
      S.busy = true; setL('star', 'Všetkých 5!', '#C9F2D2', 'jump');
      var last = S.sc + 1 >= CHYBY.length;
      $('#chfb').insertAdjacentHTML('beforeend', '<div class="nextrow" style="margin-top:.8rem"><button type="button" class="btn dark" id="chNext">' + (last ? 'Výsledok ★' : 'Ďalší obrázok →') + '</button></div>');
      var nb = $('#chNext'); nb.focus({ preventScroll: true });
      try { nb.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) {}
      nb.onclick = function () {
        if (last) {
          var bad = S.miss + S.hints, st = bad <= 3 ? 3 : (bad <= 8 ? 2 : 1);
          finish(15, 15, Math.max(0, 1500 - S.miss * 30 - S.hints * 60), { stars: st, sub: 'Našiel si všetkých 15 chýb. Vedľa: ' + S.miss + '×, pomôcky: ' + S.hints + '.', goal: 'Na 3 ★ smieš ťuknúť vedľa alebo použiť pomôcku najviac 3×.' });
        } else { S.sc++; scene(); try { $('.stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); } catch (e) {} }
      };
    } else setL('happy', pick(['Mám ťa!', 'Dobré oko!', 'Presne!', 'Super!']), '#C9F2D2', 'jump');
  }
  function missAt(x, y) {
    S.miss++; sfx('bad');
    $('#chmarks').insertAdjacentHTML('beforeend', '<text class="chmiss" x="' + x + '" y="' + (y + 8) + '" text-anchor="middle" font-size="24" font-weight="900" fill="#FF5F57" stroke="#fff" stroke-width="1">✕</text>');
    var m = $$('.chmiss'); var l = m[m.length - 1]; setTimeout(function () { if (l) l.remove(); }, 800);
    setL('oops', 'Tu je všetko v poriadku.', '#FFD6D3');
  }
  scene();
}

/* =====================================================================
   PEXESO O AI
   ===================================================================== */
var PEXESO = [
  ['🤖', 'Chatbot', 'Program, s ktorým si píšeš ako s človekom'],
  ['✍️', 'Prompt', 'Otázka alebo zadanie, ktoré napíšeš AI'],
  ['🌀', 'Halucinácia', 'Keď si AI vymyslí nepravdu a znie isto'],
  ['🎭', 'Deepfake', 'Falošné video, fotka alebo hlas od AI'],
  ['📚', 'Dáta', 'Príklady, z ktorých sa AI učí'],
  ['🔑', 'Heslo', 'Tajomstvo, ktoré AI nikdy nepovieš'],
  ['🔎', 'Overiť', 'Pozrieť, či to tvrdí aj iný spoľahlivý zdroj'],
  ['🧑‍🏫', 'Dospelý, ktorému veríš', 'Komu povieš, keď ťa niečo na internete vystraší']
];
function pexesoGame() {
  var pairs = shuffle(PEXESO).slice(0, 6), cards = [];
  pairs.forEach(function (p, i) { cards.push({ id: i, kind: 't', p: p }); cards.push({ id: i, kind: 'm', p: p }); });
  cards = shuffle(cards);
  var S = { open: [], done: 0, moves: 0, lock: false };
  $('#pdots').innerHTML = pairs.map(function () { return '<i></i>'; }).join('');
  $('#content').innerHTML = '<strong style="font-size:1.25rem">Nájdi dvojice: pojem a jeho vysvetlenie</strong>' +
    '<div class="pexo" id="pexo">' + cards.map(function (c, i) {
      return '<button type="button" class="pcard" data-i="' + i + '" aria-label="Karta ' + (i + 1) + ', otočená"><span class="pin"><span class="pf pback" aria-hidden="true"><span class="pl">' + ludko('happy', 46) + '</span></span>' +
        '<span class="pf pfront ' + (c.kind === 't' ? 'pt' : 'pm') + '">' + (c.kind === 't' ? '<span class="pe">' + c.p[0] + '</span><b>' + esc(c.p[1]) + '</b>' : '<span>' + esc(c.p[2]) + '</span>') + '</span></span></button>';
    }).join('') + '</div><div class="note" id="pmoves" style="font-size:1rem">Ťahy: 0</div>';
  var els = $$('#pexo .pcard');
  els.forEach(function (b) { b.onclick = function () { flip(+b.getAttribute('data-i')); }; });
  setL('hi', 'Otoč dve karty!', '#EEECFF');
  R.keys = null;
  function flip(i) {
    var c = cards[i], el = els[i];
    if (S.lock || c.done || S.open.indexOf(i) >= 0) return;
    sfx('click'); el.classList.add('flip'); el.setAttribute('aria-label', c.kind === 't' ? c.p[1] : c.p[2]);
    S.open.push(i);
    if (S.open.length < 2) return;
    S.moves++; $('#pmoves').textContent = 'Ťahy: ' + S.moves;
    var a = cards[S.open[0]], b = cards[S.open[1]];
    if (a.id === b.id) {
      a.done = b.done = true; S.done++;
      S.open.forEach(function (k) { els[k].classList.add('match'); els[k].disabled = true; });
      S.open = []; sfx('ok'); confettiAt(el, 16);
      var d = $$('#pdots i')[S.done - 1]; if (d) d.className = 'ok';
      var pt = $('#pts'); if (pt) pt.textContent = (S.done * 100) + ' b.';
      setL('happy', a.p[0] + ' ' + a.p[1] + ' = ' + a.p[2].toLowerCase().replace(/^\S/, function (x) { return x; }), '#C9F2D2', 'jump');
      if (S.done === pairs.length) {
        var st = S.moves <= 10 ? 3 : (S.moves <= 15 ? 2 : 1);
        setTimeout(function () { finish(pairs.length, pairs.length, Math.max(100, 1200 - (S.moves - 6) * 60), { stars: st, sub: 'Všetkých ' + pairs.length + ' dvojíc za ' + S.moves + ' ' + plural(S.moves, 'ťah', 'ťahy', 'ťahov') + '.', goal: 'Na 3 ★ to zvládni najviac na 10 ťahov.' }); }, reduce ? 200 : 1300);
      }
    } else {
      S.lock = true; setL('think', pick(['Hmm, to nie je dvojica.', 'Skús si zapamätať, kde čo je!', 'Takmer!']), '#EEECFF');
      setTimeout(function () { S.open.forEach(function (k) { els[k].classList.remove('flip'); els[k].setAttribute('aria-label', 'Karta ' + (k + 1) + ', otočená'); }); S.open = []; S.lock = false; }, reduce ? 300 : 1100);
    }
  }
}

/* =====================================================================
   RISKUJ O AI
   ===================================================================== */
var RISKUJ = [
  { c: 'Ako AI funguje', i: '🧠', q: [
    { v: 100, q: 'Z čoho sa AI učí?', a: ['Z príkladov a dát', 'Z kúziel', 'Sama od seba z ničoho'], w: 'AI potrebuje veľmi veľa príkladov.' },
    { v: 200, q: 'Ako jazykový model píše text?', a: ['Háda najpravdepodobnejšie ďalšie slovo', 'Kopíruje jednu knihu', 'Číta myšlienky'], w: 'Model stále odhaduje, ktoré slovo sa najviac hodí ďalej.' },
    { v: 300, q: 'Prečo môže AI odpovedať nespravodlivo?', a: ['V dátach, z ktorých sa učila, boli predsudky', 'Lebo je zlá', 'To sa nikdy nestane'], w: 'AI opakuje to, čo videla v dátach. Aj chyby a predsudky.' }] },
  { c: 'Súkromie', i: '🔒', q: [
    { v: 100, q: 'Čo AI nikdy nepovieš?', a: ['Svoje heslo', 'Obľúbenú farbu', 'Otázku z matiky'], w: 'Heslo nepatrí nikomu.' },
    { v: 200, q: 'Kedy môžeš nahrať do AI fotku kamaráta?', a: ['Len s jeho dovolením', 'Kedykoľvek', 'Keď sa nepozerá'], w: 'Fotka patrí kamarátovi.' },
    { v: 300, q: 'Prečo nepísať na internet, že ste celá rodina na dovolenke?', a: ['Prezradíš, že doma nikto nie je', 'Je to zakázané zákonom', 'AI by sa urazila'], w: 'Zlodej by vedel, že byt je prázdny.' }] },
  { c: 'Podvody', i: '🚨', q: [
    { v: 100, q: 'SMS: „Vyhral si iPhone! Zadaj číslo karty.“ Čo to je?', a: ['Podvod', 'Výhra', 'Darček od banky'], w: 'Skutočná výhra nikdy nechce číslo tvojej karty.' },
    { v: 200, q: '„Vnuk“ volá z nového čísla a súrne chce peniaze. Čo urobíš?', a: ['Zavolám mu na číslo, ktoré poznám', 'Hneď pošlem', 'Nadiktujem číslo karty'], w: 'AI vie napodobniť hlas. Vždy over cez známe číslo.' },
    { v: 300, q: 'Čo je deepfake?', a: ['Falošné video, foto alebo hlas vytvorený AI', 'Hlboká studňa', 'Nový mobil'], w: 'Deepfake vyzerá ako skutočný človek, ale je vyrobený.' }] },
  { c: 'AI v škole', i: '🏫', q: [
    { v: 100, q: 'AI ti pomáha s úlohou. Čo je fér?', a: ['Nechať si vysvetliť látku a napísať úlohu sám', 'Odovzdať text od AI ako svoj', 'Vôbec sa neučiť'], w: 'AI je dobrý učiteľ, ale učiť sa musíš ty.' },
    { v: 200, q: 'AI ti povie fakt do referátu. Čo urobíš?', a: ['Overím ho v inom zdroji', 'Hneď ho použijem', 'Vymyslím si k nemu zdroj'], w: 'AI sa môže mýliť, over si to.' },
    { v: 300, q: 'Kto zodpovedá za referát, s ktorým pomohla AI?', a: ['Ja', 'AI', 'Pani učiteľka'], w: 'Za to, čo odovzdáš, zodpovedáš ty.' }] }
];
var TEAMC = ['#FF5F57', '#28C840', '#FEBC2E', '#A29BFE'];
function riskujGame() {
  var S = { teams: [], turn: 0, used: {}, asked: 0, ok: 0 };
  $('#pdots').innerHTML = '';
  function setup() {
    $('#content').innerHTML = '<strong style="font-size:1.3rem">Koľko tímov hrá?</strong><p class="note" style="font-size:1rem;margin:0">Doma pokojne 1 hráč, v triede 2 – 4 tímy. Tímy sa striedajú v odpovediach.</p>' +
      '<div class="rteams">' + [1, 2, 3, 4].map(function (n) { return '<button type="button" class="rtb" data-n="' + n + '"><b>' + n + '</b><span>' + (n === 1 ? 'hráč' : 'tímy') + '</span></button>'; }).join('') + '</div>';
    $$('.rtb').forEach(function (b) { b.onclick = function () { var n = +b.getAttribute('data-n'); S.teams = []; for (var i = 0; i < n; i++) S.teams.push({ n: n === 1 ? 'Ty' : 'Tím ' + (i + 1), p: 0, c: TEAMC[i] }); sfx('pop'); board(); }; });
    setL('hi', 'Vitaj v Riskuj o AI!', '#EEECFF');
  }
  function score() {
    return '<div class="rscore">' + S.teams.map(function (t, i) { return '<span class="rsc' + (i === S.turn ? ' on' : '') + '" style="--c:' + t.c + '"><b>' + esc(t.n) + '</b>' + t.p + ' b.</span>'; }).join('') + '</div>';
  }
  function board() {
    var left = 12 - S.asked;
    $('#content').innerHTML = score() + (S.teams.length > 1 ? '<strong style="font-size:1.15rem">Na rade: <span style="background:' + S.teams[S.turn].c + ';border:2px solid var(--ink);border-radius:999px;padding:.1rem .7rem">' + esc(S.teams[S.turn].n) + '</span> – vyber si otázku</strong>' : '<strong style="font-size:1.15rem">Vyber si kategóriu a body</strong>') +
      '<div class="rboard">' + RISKUJ.map(function (k) { return '<div class="rcol"><div class="rcat"><span aria-hidden="true">' + k.i + '</span>' + esc(k.c) + '</div>' + k.q.map(function (q, j) { var id = k.c + j, u = S.used[id]; return '<button type="button" class="rtile' + (u ? ' used ' + (u === 1 ? 'ok' : 'bad') : '') + '" data-id="' + esc(id) + '"' + (u ? ' disabled aria-label="Použité"' : ' aria-label="' + esc(k.c) + ' za ' + q.v + ' bodov"') + '>' + (u ? (u === 1 ? '✓' : '✕') : q.v) + '</button>'; }).join('') + '</div>'; }).join('') + '</div>' +
      '<span class="note">Zostáva ' + left + ' ' + plural(left, 'otázka', 'otázky', 'otázok') + '.</span>';
    $$('.rtile').forEach(function (b) { if (!b.disabled) b.onclick = function () { ask(b.getAttribute('data-id')); }; });
    if (!left) return end();
    setL('hi', S.teams.length > 1 ? S.teams[S.turn].n + ', vyber si!' : 'Vyber si otázku!', '#EEECFF');
  }
  function ask(id) {
    var k, q; RISKUJ.forEach(function (kk) { kk.q.forEach(function (qq, j) { if (kk.c + j === id) { k = kk; q = qq; } }); });
    var opts = shuffle(q.a.map(function (t, i) { return { t: t, ok: i === 0 }; })), team = S.teams[S.turn];
    sfx('pop');
    $('#content').innerHTML = score() + '<div class="rq2 pop"><div class="rqh"><span>' + k.i + ' ' + esc(k.c) + '</span><b>' + q.v + ' b.</b></div>' +
      (S.teams.length > 1 ? '<span class="note" style="font-size:.95rem">Odpovedá: <b>' + esc(team.n) + '</b></span>' : '') +
      '<strong class="cqt">' + esc(q.q) + '</strong><div class="copts">' + opts.map(function (o, i) { return '<button type="button" class="copt" data-i="' + i + '"><span class="n">' + 'ABC'[i] + '</span><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div><div id="rfb"></div></div>';
    setL('think', 'Za ' + q.v + ' bodov!', '#FFF3CF');
    var done = false;
    var ans = function (i) {
      if (done) return; done = true;
      var ok = opts[i].ok; S.asked++; if (ok) { S.ok++; team.p += q.v; }
      S.used[id] = ok ? 1 : 2;
      $$('.rq2 .copt').forEach(function (b, j) { b.disabled = true; if (opts[j].ok) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); else b.style.opacity = '.45'; });
      if (ok) { sfx('ok'); confettiAt($('.rq2'), 30); setL('happy', '+' + q.v + ' pre ' + team.n + '!', '#C9F2D2', 'jump'); } else { sfx('bad'); setL('oops', 'Tentoraz nie.', '#FFD6D3', 'shake'); }
      var pp = $('#pts'); if (pp) pp.textContent = S.teams.reduce(function (a, t) { return a + t.p; }, 0) + ' b.';
      $('#rfb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '"><span class="t">' + (ok ? '🎉 Správne! +' + q.v : '💡 Správne je: ' + esc(q.a[0])) + '</span><span class="w">' + esc(q.w) + '</span></div><div class="nextrow" style="margin-top:.8rem"><button type="button" class="btn dark" id="rNext">Späť na tabuľu →</button></div>';
      var nb = $('#rNext'); nb.focus({ preventScroll: true });
      nb.onclick = function () { S.turn = (S.turn + 1) % S.teams.length; sfx('click'); board(); };
      R.keys = function (e) { if (e.key === 'Enter' && document.activeElement !== nb) { e.preventDefault(); nb.click(); } };
    };
    $$('.rq2 .copt').forEach(function (b) { b.onclick = function () { ans(+b.getAttribute('data-i')); }; });
    R.keys = function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= 3) ans(n - 1); };
  }
  function end() {
    var top = S.teams.slice().sort(function (a, b) { return b.p - a.p; }), r = S.ok / 12;
    var st = r >= 0.8 ? 3 : (r >= 0.5 ? 2 : (S.ok ? 1 : 0));
    var sub = S.teams.length > 1 ? (top[0].p === top[1].p ? 'Remíza! ' : 'Vyhral ' + top[0].n + ' s ' + top[0].p + ' bodmi! ') + 'Spolu správne: ' + S.ok + ' z 12.' : 'Správne ' + S.ok + ' z 12.';
    finish(S.ok, 12, top[0].p, { stars: st, sub: sub, goal: 'Na 3 ★ treba spolu aspoň 10 správnych odpovedí.' });
  }
  setup();
}

/* =====================================================================
   TRIEDIACI PÁS
   ===================================================================== */
var PAS = [
  { t: 'Mama z uloženého čísla: „Kúpiš cestou chlieb?“', k: 0, w: 'Známe číslo, bežná prosba, žiadne peniaze. V poriadku.' },
  { t: 'Banka v oficiálnej aplikácii: platba 12 € v obchode, kde si práve nakupoval.', k: 0, w: 'Platba, o ktorej vieš, v oficiálnej aplikácii. V poriadku.' },
  { t: 'Pani učiteľka v EduPage: „Zajtra nezabudnite pastelky.“', k: 0, w: 'Správa zo školskej aplikácie od známeho človeka. V poriadku.' },
  { t: 'Kamarát v triednej skupine: „Kto ide poobede na futbal?“', k: 0, w: 'Bežná správa od kamaráta. V poriadku.' },
  { t: 'Spolužiak: „Vraj zajtra nebude škola!“', k: 1, w: 'Možno je to pravda, možno nie. Over si to na stránke školy alebo u učiteľa.' },
  { t: 'Video: na Štrbskom plese videli tigra.', k: 1, w: 'Video môže byť upravené alebo vytvorené AI. Over si to v správach.' },
  { t: 'AI tvrdí: „Dunaj je najdlhšia rieka Európy.“', k: 1, w: 'AI sa mýli, najdlhšia je Volga. Fakty od AI si over.' },
  { t: 'Fotka: slávny futbalista v ružových šatách na námestí.', k: 1, w: 'Taká fotka môže byť vytvorená AI. Pozri, kto ju zverejnil ako prvý.' },
  { t: '„Vyhral si iPhone! Klikni a zadaj číslo karty.“', k: 2, w: 'Skutočná výhra nikdy nechce číslo tvojej karty. Podvod.' },
  { t: '„Ahoj mami, mám nové číslo. Pošli mi peniaze, je to súrne.“', k: 2, w: 'Nové číslo + peniaze + zhon = typický podvod.' },
  { t: '„Vaša zásielka čaká. Doplaťte 1,99 € na odkaze.“', k: 2, w: 'Falošný kuriér. Odkaz chce údaje z karty.' },
  { t: '„Investuj 250 € a o mesiac máš garantovaný zisk!“', k: 2, w: 'Garantovaný zisk neexistuje. Podvod.' },
  { t: 'Hlas vnuka v telefóne: „Nehovor to rodičom, pošli peniaze.“', k: 2, w: 'AI vie napodobniť hlas. Tajnosť a peniaze = podvod.' }
];
var BINS = [{ t: 'V poriadku', i: '✅', c: '#C9F2D2' }, { t: 'Over si', i: '🔎', c: '#FFF3CF' }, { t: 'Podvod', i: '🚨', c: '#FFD6D3' }];
function pasGame() {
  var items = shuffle(shuffle(PAS.filter(function (p) { return p.k === 0; })).slice(0, 3).concat(shuffle(PAS.filter(function (p) { return p.k === 1; })).slice(0, 3), shuffle(PAS.filter(function (p) { return p.k === 2; })).slice(0, 4)));
  var calm = !!prefs.calm, S = { i: -1, ok: 0, res: [], x: 0, busy: false, raf: 0, last: 0, T: calm ? 13 : 9 };
  $('#pdots').innerHTML = items.map(function () { return '<i></i>'; }).join('');
  $('#content').innerHTML = '<strong style="font-size:1.2rem">Roztrieď správy skôr, ako dôjdu na koniec pásu!</strong>' +
    '<div class="belt"><div class="belt-track"></div><div class="belt-card" id="bcard"></div><div class="belt-end" aria-hidden="true">🗑️</div></div>' +
    '<div class="bins">' + BINS.map(function (b, i) { return '<button type="button" class="bin" style="--c:' + b.c + '" data-k="' + i + '"><span class="bi" aria-hidden="true">' + b.i + '</span><b>' + b.t + '</b><kbd>' + (i + 1) + '</kbd></button>'; }).join('') + '</div>' +
    '<div id="pfb" aria-live="polite"></div>';
  $$('.bin').forEach(function (b) { b.onclick = function () { sort(+b.getAttribute('data-k')); }; });
  R.keys = function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= 3) sort(n - 1); };
  var card = $('#bcard'), belt = $('.belt');
  function next() {
    S.i++;
    if (S.i >= items.length) return end();
    var d = $$('#pdots i'); d.forEach(function (x, j) { x.className = j < S.i ? (S.res[j] ? 'ok' : 'bad') : (j === S.i ? 'cur' : ''); });
    card.className = 'belt-card'; card.style.opacity = '1';
    card.innerHTML = '<span class="mono" style="font-size:.7rem;font-weight:700;color:var(--mut)">SPRÁVA ' + (S.i + 1) + ' / ' + items.length + '</span>' + esc(items[S.i].t);
    S.x = 0; S.busy = false; S.last = performance.now(); place();
    setL('think', pick(['Kam s tým?', 'Čo myslíš?', 'Rýchlo, triedime!']), '#EEECFF');
    S.raf = requestAnimationFrame(loop);
  }
  function place() { var W = belt.clientWidth - card.offsetWidth - 50; card.style.transform = 'translateX(' + (S.x * Math.max(0, W)) + 'px)'; }
  function loop(now) {
    if (!card.isConnected || S.busy) return;
    var dt = Math.min(0.05, (now - S.last) / 1000); S.last = now;
    S.x += dt / S.T; place();
    if (S.x >= 1) { sort(-1); return; }
    S.raf = requestAnimationFrame(loop);
  }
  cleanup.push(function () { cancelAnimationFrame(S.raf); });
  function sort(k) {
    if (S.busy || S.i < 0 || S.i >= items.length) return; S.busy = true; cancelAnimationFrame(S.raf);
    var it = items[S.i], ok = k === it.k; S.res[S.i] = ok; if (ok) S.ok++;
    var pp = $('#pts'); if (pp) pp.textContent = (S.ok * 100) + ' b.';
    if (k >= 0) {
      var bin = $$('.bin')[k], br = bin.getBoundingClientRect(), cr = card.getBoundingClientRect();
      card.style.transition = 'transform .45s cubic-bezier(.5,0,.75,0), opacity .45s';
      card.style.transform = 'translate(' + (br.left + br.width / 2 - cr.width / 2 - belt.getBoundingClientRect().left) + 'px,' + (br.top - cr.top + 20) + 'px) scale(.3)';
      card.style.opacity = '0';
      bin.classList.remove('pop'); void bin.offsetWidth; bin.classList.add('pop');
    } else { card.style.transition = 'opacity .4s'; card.style.opacity = '0'; }
    if (ok) { sfx('ok'); setL('happy', pick(CHEERS), '#C9F2D2', 'jump'); } else { sfx('bad'); buzz(70); setL('oops', k < 0 ? 'Ušlo nám to!' : 'Ups!', '#FFD6D3', 'shake'); }
    var B = BINS[it.k];
    $('#pfb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '"><span class="t">' + (ok ? '🎉 Správne: ' : (k < 0 ? '⏱ Nestihol si. Patrí do: ' : '💡 Patrí do: ')) + B.i + ' ' + B.t + '</span><span class="w">' + esc(it.w) + '</span></div>';
    setTimeout(function () { card.style.transition = ''; if (card.isConnected) next(); }, reduce ? 300 : (ok ? 1700 : 2900));
  }
  function end() {
    var st = S.ok >= 9 ? 3 : (S.ok >= 6 ? 2 : (S.ok ? 1 : 0));
    finish(S.ok, items.length, S.ok * 100, { stars: st, sub: 'Správne roztriedených ' + S.ok + ' z ' + items.length + ' správ.', goal: 'Na 3 ★ treba aspoň 9 správnych.' });
  }
  setTimeout(next, 500);
}

/* =====================================================================
   KONIEC KOLA
   ===================================================================== */
function finish(correct, total, points, opt) {
  stopTimer(); R.keys = null; R.busy = true; opt = opt || {};
  if (window.ludStat) ludStat('hra-koniec/' + G.id);
  var st0 = $('.stage'); if (st0) st0.classList.remove('runmode');
  var id = G.id, stars = opt.stars != null ? opt.stars : (correct === total ? 3 : (correct / total >= 0.6 ? 2 : (correct > 0 ? 1 : 0)));
  var prevBest = save.best[id] || 0, prevStars = save.stars[id] || 0;
  save.best[id] = Math.max(prevBest, points); save.stars[id] = Math.max(prevStars, stars); store(STORE, save);
  var record = points > prevBest && prevBest > 0, badgeNew = stars === 3 && prevStars < 3;
  var gi = GAMES.indexOf(G), nx = GAMES[(gi + 1) % GAMES.length];
  if (G.aud === 'kids') { var kids = GAMES.filter(function (g) { return g.aud === 'kids'; }); var ki = kids.indexOf(G); nx = kids[ki + 1] || byId('vrchol'); }
  var ADV = ['vrchol', 'chyby', 'pexeso', 'riskuj', 'pas'], ai = ADV.indexOf(G.id);
  if (ai >= 0) nx = byId(ADV[ai + 1] || 'podvod');
  var titles = ['Skús to ešte raz!', 'Dobrý začiatok!', 'Skvelá práca!', 'Perfektné!'];
  var sub = opt.sub ? opt.sub : G.type === 'senior' ? 'Vyskúšali ste ' + Object.keys(R.asked).length + ' ' + plural(Object.keys(R.asked).length, 'otázku', 'otázky', 'otázok') : (G.type === 'nauc' ? 'Ľudko uhádol ' + correct + ' zo ' + total : 'Správne ' + correct + ' z ' + total);
  $('#pdots').innerHTML = ''; $('#streak').hidden = true;
  var h = '<div class="end"><div class="bigstars" aria-label="' + stars + ' z 3 hviezdičiek"><span>★</span><span>★</span><span>★</span></div>' +
    '<span class="tt">' + titles[stars] + '</span><span style="font-size:1.1rem;color:var(--ink2)">' + sub + '</span>' +
    '<span class="score"><span id="cnt">0</span> b.</span>' + (opt.goal && stars < 3 ? '<span class="note" style="font-size:.95rem">' + esc(opt.goal) + '</span>' : '') +
    (record ? '<span class="flag pop glow" style="animation-delay:1.1s">🏆 Nový rekord!</span>' : '') +
    (badgeNew ? '<span class="newbadge pop" style="animation-delay:1.3s"><span class="ico glow" style="background:' + G.light + '" aria-hidden="true">' + G.badgeIco + '</span>Nový odznak: „' + esc(G.badge) + '“!</span>' : '') +
    '<div class="lesson slide" style="animation-delay:.8s"><b>💡 Zapamätaj si: </b>' + esc(G.lesson) + '</div>' +
    '<div class="talk slide" style="animation-delay:1s"><b>💬 POROZPRÁVAJTE SA</b>' + esc(G.talk) + '</div>' +
    (TAHAK[G.id] ? '<a class="note slide" href="tahak-seniori.html" style="animation-delay:1.1s;font-weight:700;font-size:1rem">' + TAHAK[G.id] + '</a>' : '') +
    '<div class="endbtns"><button type="button" class="btn yel" id="again">↻ Hrať znova</button>' +
    '<button type="button" class="btn" id="nextG">Ďalej: ' + nx.emoji + ' ' + esc(nx.title) + ' →</button>' +
    '<button type="button" class="btn lil" id="share">📣 Vyzvi kamaráta</button></div></div>';
  $('#content').innerHTML = h;
  setL('star', stars === 3 ? 'Si hviezda!' : (stars ? 'Ide ti to!' : 'Skúsime znova?'), '#FFF3CF', 'jump');
  // hviezdy postupne so zvukom
  $$('.bigstars span').forEach(function (s, i) {
    if (i < stars) setTimeout(function () { s.classList.add('on'); s.style.animationDelay = '0s'; sfx('star', i); if (i === stars - 1 && stars >= 2) { sfx('win'); confetti(stars === 3 ? 160 : 70); } }, reduce ? 0 : 350 + i * 330);
  });
  // počítadlo bodov
  var cnt = $('#cnt'), t0 = performance.now(), dur = reduce ? 1 : 900;
  (function up(now) { var f = Math.min(1, (now - t0) / dur); cnt.textContent = Math.round(points * (1 - Math.pow(1 - f, 3))); if (f < 1 && cnt.isConnected) requestAnimationFrame(up); })(t0);
  $('#again').onclick = function () { sfx('pop'); start(G); };
  $('#nextG').onclick = function () { sfx('click'); go(nx.id); };
  $('#share').onclick = function () {
    var txt = 'Získal(a) som ' + points + ' bodov v hre „' + G.title + '“ na Ľudsky o AI. Prekonáš ma?', url = location.href.split('#')[0] + '#' + G.id, b = this;
    try {
      if (navigator.share) { navigator.share({ text: txt, url: url }).catch(function () {}); return; }
      navigator.clipboard.writeText(txt + ' ' + url).then(function () { b.textContent = '✓ Skopírované – pošli to ďalej!'; }, function () {});
    } catch (e) {}
  };
  updStars(stars > prevStars);
  try { $('.stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); } catch (e) {}
  setTimeout(function () { var a = $('#again'); if (a) a.focus({ preventScroll: true }); }, 300);
  announce(titles[stars] + ' ' + sub + '. ' + points + ' bodov.');
  autoSpeak(titles[stars] + ' ' + sub + '. Zapamätaj si: ' + G.lesson);
}

/* štart */
updStars();
route();

