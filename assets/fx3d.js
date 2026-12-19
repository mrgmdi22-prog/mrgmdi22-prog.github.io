/* fx3d.js — يجعل الأزرار والأيقونات والإيموجي بارزة مجسّمة (3D) في صفحات الاختبارات.
   لا يغيّر ألوان الصفحة؛ يضيف لمعة علوية وظلاً سفلياً وضغطة عند النقر. */
(function () {
  if (window.__fx3d) return; window.__fx3d = 1;

  var css = [
    /* الأزرار البارزة */
    '.fx3d{position:relative;box-shadow:inset 0 2px 0 rgba(255,255,255,.7),inset 0 -4px 0 rgba(0,0,0,.14),0 4px 0 rgba(0,0,0,.17),0 9px 16px -6px rgba(0,0,0,.34)!important;transition:transform .12s ease,box-shadow .12s ease,filter .12s ease!important}',
    '.fx3d.fx3g{background-image:linear-gradient(180deg,rgba(255,255,255,.38) 0%,rgba(255,255,255,.08) 48%,rgba(0,0,0,.05) 100%)!important}',
    '.fx3d.fx3m:not(:disabled):hover{transform:translateY(-2px)}',
    '.fx3d:not(:disabled):hover{filter:brightness(1.03)}',
    '.fx3d:not(:disabled):active{box-shadow:inset 0 2px 5px rgba(0,0,0,.22),0 1px 0 rgba(0,0,0,.10)!important}',
    '.fx3d.fx3m:not(:disabled):active{transform:translateY(2px)}',
    '.fx3d:disabled{box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 2px 0 rgba(0,0,0,.07)!important}',
    /* الحاويات الملوّنة للأيقونات */
    '.fx3c{box-shadow:inset 0 2px 0 rgba(255,255,255,.6),inset 0 -3px 0 rgba(0,0,0,.12),0 4px 8px -2px rgba(0,0,0,.25)!important}',
    /* الأيقونات والإيموجي */
    '.fx3i{filter:drop-shadow(0 2px 0 rgba(0,0,0,.24)) drop-shadow(0 4px 3px rgba(0,0,0,.24))}',
    '.fx3e{display:inline-block;filter:drop-shadow(0 2px 0 rgba(0,0,0,.22)) drop-shadow(0 4px 4px rgba(0,0,0,.26));transform:translateZ(0)}',
    '@media (prefers-reduced-motion:reduce){.fx3d{transition:none!important}.fx3d.fx3m:hover,.fx3d.fx3m:active{transform:none}}',
    '@media print{.fx3d,.fx3c{box-shadow:none!important;background-image:none!important}.fx3i,.fx3e{filter:none!important}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'fx3d-style'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  var BTN = 'button,.btn,[role="button"],input[type="button"],input[type="submit"],input[type="reset"],a.btn,a.qbtn,a.choice,.qbtn,a .go';
  var SKIP = 'script,style,noscript,textarea,input,select,option,svg,math,code,pre,[contenteditable],[contenteditable] *,.fx3e,.no3d,.no3d *';
  var EMO = /(\p{Extended_Pictographic}(?:\uFE0F|\u20E3|[\u{1F3FB}-\u{1F3FF}]|\u200D\p{Extended_Pictographic}\uFE0F?)*)/u;
  var EMOg = /(\p{Extended_Pictographic}(?:\uFE0F|\u20E3|[\u{1F3FB}-\u{1F3FF}]|\u200D\p{Extended_Pictographic}\uFE0F?)*)/gu;

  function clear(c) { return !c || c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c); }

  function doBtn(el) {
    if (el.__fx) return; el.__fx = 1;
    if (el.closest('.no3d')) return;
    var cs = getComputedStyle(el);
    if (cs.display === 'none') { el.__fx = 0; return; }
    var hasBg = !clear(cs.backgroundColor) || cs.backgroundImage !== 'none';
    var hasBorder = parseFloat(cs.borderTopWidth) > 0 && !clear(cs.borderTopColor) && cs.borderTopStyle !== 'none';
    if (!hasBg && !hasBorder) return;               /* زر نصّي شفاف: يبقى كما هو */
    el.classList.add('fx3d');
    if (cs.backgroundImage === 'none') el.classList.add('fx3g');
    if (cs.transform === 'none' || cs.transform === '') el.classList.add('fx3m');
    /* الشارات والدوائر الملوّنة الصغيرة داخل الزر (مثل أرقام الأقسام) */
    el.querySelectorAll('*').forEach(function (k) {
      if (k.closest('svg') || k.classList.contains('fx3e')) return;
      var r = k.getBoundingClientRect(); if (!r.width || r.width > 60 || r.height > 60 || r.width < 14) return;
      var kc = getComputedStyle(k);
      if (!clear(kc.backgroundColor) && kc.backgroundColor !== cs.backgroundColor && parseFloat(kc.borderRadius) >= 6) k.classList.add('fx3c');
    });
  }

  /* الروابط المصمّمة على شكل زر أو كبسولة */
  function doLink(a) {
    if (a.__fl) return;
    var r = a.getBoundingClientRect();
    if (!r.width) return;                          /* مخفي الآن: نعيد المحاولة لاحقاً */
    a.__fl = 1;
    if (r.height > 72 || a.closest('.no3d,nav p,p,li:not([class])')) return;
    var cs = getComputedStyle(a);
    if (cs.display === 'inline' || parseFloat(cs.borderRadius) < 8) return;
    doBtn(a);
  }

  function doIcon(svg) {
    if (svg.__fx) return; svg.__fx = 1;
    if (svg.closest('.no3d')) return;
    var r = svg.getBoundingClientRect();
    var w = r.width || parseFloat(svg.getAttribute('width')) || 0;
    var h = r.height || parseFloat(svg.getAttribute('height')) || 0;
    if (!w && !h) { svg.__fx = 0; return; }        /* لم تُرسم بعد */
    if (w > 72 || h > 72) return;                  /* رسومات وأشكال الأسئلة لا تُمسّ */
    svg.classList.add('fx3i');
    var p = svg.parentElement;
    if (p && !p.matches(BTN) && !p.classList.contains('fx3c')) {
      var pr = p.getBoundingClientRect(), cs = getComputedStyle(p);
      if (pr.width && pr.width <= 96 && pr.height <= 96 && !clear(cs.backgroundColor) && parseFloat(cs.borderRadius) > 0)
        p.classList.add('fx3c');
    }
  }

  function doEmoji(root) {
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !EMO.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var list = [], n;
    while ((n = tw.nextNode())) list.push(n);
    list.forEach(function (t) {
      var parts = t.nodeValue.split(EMOg);
      if (parts.length < 2) return;
      var f = document.createDocumentFragment();
      parts.forEach(function (s, i) {
        if (!s) return;
        if (i % 2) { var sp = document.createElement('span'); sp.className = 'fx3e'; sp.setAttribute('aria-hidden', 'false'); sp.textContent = s; f.appendChild(sp); }
        else f.appendChild(document.createTextNode(s));
      });
      t.parentNode.replaceChild(f, t);
    });
  }

  var pending = false;
  function scan() {
    pending = false;
    if (!document.body) return;
    try {
      document.querySelectorAll(BTN).forEach(doBtn);
      document.querySelectorAll('a:not(.fx3d)').forEach(doLink);
      document.querySelectorAll('svg:not(svg svg)').forEach(doIcon);
      doEmoji(document.body);
    } catch (e) { /* لا نعطّل الصفحة أبداً */ }
  }
  function later() { if (!pending) { pending = true; requestAnimationFrame(function () { setTimeout(scan, 30); }); } }

  function start() {
    scan();
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === 'childList') {
          var only = true;
          for (var j = 0; j < m.addedNodes.length; j++) {
            var a = m.addedNodes[j];
            if (!(a.nodeType === 1 && a.classList.contains('fx3e')) && !(a.nodeType === 3 && m.target.classList && m.target.classList.contains('fx3e'))) { only = false; break; }
          }
          if (m.addedNodes.length && !only) { later(); return; }
        } else if (m.type === 'attributes') { later(); return; }
      }
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'style'] });
    document.addEventListener('click', later, true);
    window.addEventListener('load', later);
    window.addEventListener('resize', later);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
