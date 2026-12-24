/* Ľudsky o AI / AI Sanely – pomocník Ľudko vpravo dole (SK aj EN podľa <html lang>; rovnaký súbor v ludskyoai-web aj aisanely-web).
   Statický rozcestník: podľa toho, kto si, ťa pošle na správnu stránku. Žiadna AI, nič sa neposiela.
   Pamätá si len jednu vec (localStorage 'ludskyoai-pomocnik' / 'aisanely-guide'): že ti už raz ponúkol pomoc, aby ťa neotravoval. */
(function () {
  'use strict';
  if (window.__ludGuide) return; window.__ludGuide = 1;
  var me = document.currentScript && document.currentScript.src;
  var ROOT = me ? me.replace(/assets\/guide\.js.*$/, '') : '/';
  var EN = /^en/i.test(document.documentElement.lang || '');
  var KEY = EN ? 'aisanely-guide' : 'ludskyoai-pomocnik';
  var here = location.pathname.replace(/\/index\.html$/, '/');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stat = function (n) { try { window.ludStat && window.ludStat((EN ? 'guide/' : 'pomocnik/') + n); } catch (e) {} };
  var MAIL = EN ? 'info@aisanely.com' : 'info@ludskyoai.sk', IG = EN ? 'aisanely' : 'ludskyoai';
  var T = EN ? {
    hi: 'Hi, I\u2019m Ludko.', ask: 'What can I help you with?', here: 'You are here \u00b7 ', open: 'Ludko the helper: where to next?', close: 'Close the helper',
    tip: 'Not sure where to start? I can help.', tipX: 'Close',
    foot: 'Can\u2019t find what you need? Email <a href="mailto:' + MAIL + '">' + MAIL + '</a> or message <a href="https://www.instagram.com/' + IG + '/">@' + IG + '</a> on Instagram.',
    paths: [['zaciatok', '\ud83c\udf31', 'I\u2019m new to AI', '7 short steps, no jargon', 'start.html'], ['deti', '\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67', 'I have kids', 'How to talk about AI at every age', 'parents.html'],
      ['skola', '\ud83c\udfeb', 'I teach', 'Ready-made lessons and games', 'schools.html'], ['hry', '\ud83c\udfae', 'I want to play', '12 games about AI, kids too', 'games.html'],
      ['senior', '\ud83d\udc75', 'I help a grandparent', 'Printable cheat sheet and a first chat with AI', 'seniors.html'], ['podvod', '\ud83d\udee1\ufe0f', 'I worry about scams', 'Learn to spot them in a game', 'games.html#nastrahy']],
    faq: [['Is it free?', 'Yes. The whole site, the games and the PDFs are free. No sign-up needed.'],
      ['What do you store about me?', 'Nothing that identifies you. No cookies, no accounts. Game progress stays in your browser. <a href="' + ROOT + 'privacy.html">More about privacy</a>'],
      ['Who is behind this?', 'The Instagram account AI Sanely. We check every news item and always give the source and date. <a href="' + ROOT + '#verify">How we verify</a>'],
      ['I found a mistake', 'Thank you! Email us at <a href="mailto:' + MAIL + '">' + MAIL + '</a>. We publish fixes on the <a href="' + ROOT + 'corrections.html">Corrections</a> page.']]
  } : {
    hi: 'Ahoj, som \u013dudko.', ask: 'S \u010d\u00edm ti pom\u00f4\u017eem?', here: 'Si tu \u00b7 ', open: 'Pomocn\u00edk \u013dudko: kam \u010falej?', close: 'Zavrie\u0165 pomocn\u00edka',
    tip: 'Nevie\u0161, kde za\u010da\u0165? Porad\u00edm.', tipX: 'Zavrie\u0165 ponuku',
    foot: 'Nena\u0161iel si, \u010do h\u013ead\u00e1\u0161? Nap\u00ed\u0161 n\u00e1m na <a href="mailto:' + MAIL + '">' + MAIL + '</a> alebo na Instagrame <a href="https://www.instagram.com/' + IG + '/">@' + IG + '</a>.',
    paths: [['zaciatok', '\ud83c\udf31', 'S AI za\u010d\u00ednam', '7 kr\u00e1tkych krokov bez technick\u00fdch slov', 'zaciatok.html'], ['deti', '\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67', 'M\u00e1m deti', 'Ako sa o AI rozpr\u00e1va\u0165 pod\u013ea veku', 'rodicia.html'],
      ['skola', '\ud83c\udfeb', 'U\u010d\u00edm', 'Hotov\u00e9 hodiny a hry pre cel\u00fa triedu', 'skoly.html'], ['hry', '\ud83c\udfae', 'Chcem sa zahra\u0165', '12 hier o AI, aj pre deti', 'hry.html'],
      ['senior', '\ud83d\udc75', 'Pom\u00e1ham babke \u010di dedkovi', '\u0164ah\u00e1k na tla\u010d a prv\u00fd rozhovor s AI', 'tahak-seniori.html'], ['podvod', '\ud83d\udee1\ufe0f', 'Boj\u00edm sa podvodov', 'Nau\u010d\u00ed\u0161 sa ich spozna\u0165 v hre', 'hry.html#nastrahy']],
    faq: [['Je to zadarmo?', '\u00c1no. Cel\u00fd web, hry aj PDF s\u00fa zadarmo. Netreba sa nikde registrova\u0165.'],
      ['\u010co o mne uklad\u00e1te?', 'Ni\u010d, \u010do by \u0165a prezradilo. Nem\u00e1me cookies ani \u00fa\u010dty. Pokrok v hr\u00e1ch zost\u00e1va len v tvojom prehliada\u010di. <a href="' + ROOT + 'sukromie.html">Viac o s\u00fakrom\u00ed</a>'],
      ['Kto stoj\u00ed za str\u00e1nkou?', 'Instagram \u013dudsky o AI. Novinky overujeme a pri ka\u017edej uv\u00e1dzame zdroj a d\u00e1tum. <a href="' + ROOT + '#overujeme">Ako overujeme</a>'],
      ['Na\u0161iel som chybu', '\u010eakujeme! Nap\u00ed\u0161 n\u00e1m na <a href="mailto:' + MAIL + '">' + MAIL + '</a>. Opravy zverej\u0148ujeme na str\u00e1nke <a href="' + ROOT + 'opravy.html">Opravy</a>.']]
  };
  var PATHS = T.paths.map(function (p) { return { id: p[0], e: p[1], t: p[2], s: p[3], h: p[4] }; });
  var FAQ = T.faq;

  var face = '<svg viewBox="66 66 168 154" width="34" height="31" aria-hidden="true"><rect x="70" y="70" width="160" height="146" rx="30" fill="#A29BFE" stroke="#17153B" stroke-width="6"/><rect x="76" y="108" width="148" height="102" rx="26" fill="#fff"/><circle cx="97" cy="89" r="7" fill="#FF5F57"/><circle cx="117" cy="89" r="7" fill="#FEBC2E"/><circle cx="137" cy="89" r="7" fill="#28C840"/><ellipse cx="128" cy="152" rx="10" ry="13" fill="#17153B"/><ellipse cx="172" cy="152" rx="10" ry="13" fill="#17153B"/><path d="M134 178 Q150 194 166 178" stroke="#17153B" stroke-width="6" fill="none" stroke-linecap="round"/></svg>';

  var css = '' +
    '.lg{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:60;font-family:Montserrat,system-ui,sans-serif;color:#17153B}' +
    '.lg-btn{width:62px;height:62px;border-radius:50%;border:3px solid #17153B;background:#FEBC2E;box-shadow:4px 4px 0 #17153B;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:transform .15s}' +
    '.lg-btn:hover{transform:translate(-2px,-2px)}.lg-btn:focus-visible{outline:3px solid #A29BFE;outline-offset:3px}' +
    '.lg-btn .x{font-size:1.6rem;font-weight:900;line-height:1}' +
    '.lg-tip{position:absolute;right:0;bottom:76px;width:max-content;max-width:min(240px,calc(100vw - 40px));background:#fff;border:3px solid #17153B;border-radius:16px 16px 4px 16px;box-shadow:4px 4px 0 #17153B;padding:.6rem .8rem;font-weight:700;font-size:.95rem;line-height:1.35;animation:lgIn .35s ease both}' +
    '.lg-tip button{all:unset;cursor:pointer;margin-left:.4rem;font-weight:900;color:#4A4775}' +
    '.lg-panel{position:absolute;right:0;bottom:76px;width:min(380px,calc(100vw - 32px));max-height:min(620px,calc(100vh - 110px));overflow:auto;background:#fff;border:3px solid #17153B;border-radius:22px;box-shadow:6px 6px 0 #17153B;padding:1.1rem 1.1rem 1rem;animation:lgIn .25s ease both}' +
    '.lg-h{display:flex;gap:.7rem;align-items:center;margin:0 0 .8rem}.lg-h b{display:block;font-size:1.15rem}.lg-h span{color:#4A4775;font-size:.95rem}' +
    '.lg-paths{display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin:0 0 .9rem;padding:0;list-style:none}' +
    '.lg-paths a{display:flex;flex-direction:column;gap:.15rem;height:100%;box-sizing:border-box;text-decoration:none;color:#17153B;border:2px solid #17153B;border-radius:14px;padding:.6rem .65rem;background:#fff;transition:background .15s,transform .15s}' +
    '.lg-paths a:hover,.lg-paths a:focus-visible{background:#FFF3CF;transform:translate(-1px,-1px)}' +
    '.lg-paths .e{font-size:1.35rem;line-height:1}.lg-paths b{font-size:.92rem;line-height:1.25}.lg-paths small{font-size:.78rem;line-height:1.3;color:#4A4775}' +
    '.lg-paths a[aria-current]{background:#EEECFF}.lg-paths a[aria-current] small::before{content:"' + T.here + '";font-weight:800}' +
    '.lg-faq details{border-top:1px solid #E6E5F0;padding:.5rem 0}.lg-faq summary{cursor:pointer;font-weight:800;font-size:.95rem;list-style-position:inside}' +
    '.lg-faq p{margin:.4rem 0 .2rem;font-size:.92rem;line-height:1.5;color:#36335E}.lg-faq a{color:#17153B;font-weight:700}' +
    '.lg-foot{border-top:1px solid #E6E5F0;margin-top:.3rem;padding-top:.7rem;font-size:.85rem;color:#4A4775;line-height:1.5}.lg-foot a{color:#17153B;font-weight:700}' +
    '@keyframes lgIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){.lg-tip,.lg-panel{animation:none}.lg-btn,.lg-paths a{transition:none}}' +
    '@media print{.lg{display:none}}' +
    '@media (max-width:420px){.lg-btn{width:56px;height:56px}.lg-tip,.lg-panel{bottom:70px}}';

  function el(tag, attrs, html) { var n = document.createElement(tag); for (var k in attrs) n.setAttribute(k, attrs[k]); if (html != null) n.innerHTML = html; return n; }
  var st = el('style', {}, css); document.head.appendChild(st);

  var box = el('div', { 'class': 'lg' });
  var btn = el('button', { type: 'button', 'class': 'lg-btn', 'aria-expanded': 'false', 'aria-controls': 'lgPanel', 'aria-label': T.open }, face);
  var panel = el('div', { 'class': 'lg-panel', id: 'lgPanel', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'lgTitle', hidden: '' });

  function isHere(h) { var p = (ROOT + h).replace(/^https?:\/\/[^/]+/, '').split('#')[0]; return h.indexOf('#') < 0 && p === here; }
  panel.innerHTML =
    '<div class="lg-h">' + face.replace('width="34" height="31"', 'width="46" height="42"') + '<div><b id="lgTitle">' + T.hi + '</b><span>' + T.ask + '</span></div></div>' +
    '<ul class="lg-paths">' + PATHS.map(function (p) {
      return '<li><a href="' + ROOT + p.h + '" data-lg="' + p.id + '"' + (isHere(p.h) ? ' aria-current="page"' : '') + '><span class="e" aria-hidden="true">' + p.e + '</span><b>' + p.t + '</b><small>' + p.s + '</small></a></li>';
    }).join('') + '</ul>' +
    '<div class="lg-faq">' + FAQ.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div>' +
    '<p class="lg-foot">' + T.foot + '</p>';

  box.appendChild(panel); box.appendChild(btn); document.body.appendChild(box);

  var tip = null;
  function hideTip() { if (tip) { tip.remove(); tip = null; } }
  function open(on) {
    hideTip();
    panel.hidden = !on;
    btn.setAttribute('aria-expanded', on);
    btn.innerHTML = on ? '<span class="x" aria-hidden="true">✕</span>' : face;
    btn.setAttribute('aria-label', on ? T.close : T.open);
    if (on) { remember(); stat('otvoreny'); var f = panel.querySelector('a:not([aria-current])'); if (f) f.focus({ preventScroll: true }); }
  }
  function remember() { try { localStorage.setItem(KEY, '1'); } catch (e) {} }
  btn.addEventListener('click', function (e) { e.stopPropagation(); open(panel.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });
  document.addEventListener('click', function (e) { if (!panel.hidden && !box.contains(e.target)) open(false); });
  panel.addEventListener('click', function (e) {
    var a = e.target.closest('[data-lg]'); if (a) { stat('cesta/' + a.getAttribute('data-lg')); if (a.hasAttribute('aria-current')) { e.preventDefault(); open(false); } }
    var s = e.target.closest('summary'); if (s) stat('otazka/' + (FAQ.map(function (f) { return f[0]; }).indexOf(s.textContent) + 1));
  });

  // One gentle offer per browser, only after the visitor has had time to look around and is not typing.
  var seen = false; try { seen = localStorage.getItem(KEY) === '1'; } catch (e) { seen = true; }
  if (!seen) setTimeout(function () {
    if (!panel.hidden || document.hidden) return;
    var a = document.activeElement; if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) return;
    tip = el('div', { 'class': 'lg-tip', role: 'status' }, T.tip + ' <button type="button" aria-label="' + T.tipX + '">✕</button>');
    tip.querySelector('button').onclick = function (e) { e.stopPropagation(); hideTip(); remember(); };
    tip.addEventListener('click', function (e) { e.stopPropagation(); open(true); });
    box.insertBefore(tip, btn);
    remember();
    setTimeout(hideTip, reduce ? 15000 : 12000);
  }, 9000);
})();
