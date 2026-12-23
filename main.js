(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (rm) document.documentElement.classList.add('rm');

  /* ------------------------------------------------------------------
     Ray's avatar: faceless, swappable costume layers (data-k = costume)
  ------------------------------------------------------------------ */
  // Anatomy helpers: tapered limbs and shaped torsos (left side drawn, right side mirrored)
  var ARM = 'M64 112Q46 112 41 134L36 198L57 204L67 150Z',
      HAND = 'M35 200Q46 196 58 204Q58 218 47 221Q36 218 35 200Z',
      LEG = 'M67 200H99L95 292H71Z',
      SHOE = 'M70 290H98L103 303Q104 308 98 308H67Q61 308 64 303Z',
      TORSO = 'M58 120Q60 108 80 108H120Q140 108 142 120L138 208Q100 216 62 208Z';
  function fl(f) { return f === 'sk' ? 'class="sk"' : 'fill="' + f + '"'; }
  function M(d, f, x) { x = x || ''; return '<path d="' + d + '" ' + fl(f) + ' ' + x + '/><path d="' + d + '" ' + fl(f) + ' ' + x + ' transform="translate(200 0) scale(-1 1)"/>'; }
  function T(f) { return '<path d="' + TORSO + '" fill="' + f + '"/>'; }

  function rayAvatar(costume) {
    return '<svg class="ray" data-c="' + (costume || 'suit') + '" viewBox="0 0 200 330" role="img" aria-label="Ray, a faceless cartoon character">' +
    '<ellipse cx="100" cy="312" rx="56" ry="9" fill="#000" opacity=".28"/>' +
    '<g class="rig">' +
    // Doctor Stack cape (behind)
    '<g data-k="stack"><path d="M58 112C14 160 8 262 26 312L174 312C192 262 186 160 142 112Z" fill="#E2D293"/><path d="M58 112C14 160 8 262 26 312L60 312C50 250 56 180 70 130Z" fill="#B8A55E" opacity=".7"/></g>' +
    // SUIT: Ray's own look, dark blazer over a white open-collar shirt
    '<g data-k="suit">' + M(LEG, '#2B2F45') + M('M85 206L83 288', 'none', 'stroke="#3D4262" stroke-width="2"') + M(SHOE, '#4A2F1E') +
      M(ARM, '#22263A') + M(HAND, 'sk') + T('#22263A') +
      '<path d="M82 110L100 156L118 110Z" fill="#F6F6F6"/>' +
      '<path d="M82 110L72 112L88 172L98 160ZM118 110L128 112L112 172L102 160Z" fill="#2E3452"/>' +
      '<path d="M84 110L92 118L100 112L108 118L116 110" fill="none" stroke="#DADCEA" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M116 150L126 148L124 156Z" fill="#E2D293"/>' +
      '<circle cx="100" cy="182" r="2.2" fill="#8A8FB0"/><circle cx="100" cy="196" r="2.2" fill="#8A8FB0"/>' +
    '</g>' +
    // CAPTAIN ABACUS
    '<g data-k="cap">' + M(LEG, '#1D3A6E') + M(SHOE, '#0E1C3A') + M(ARM, '#1D3A6E') + M(HAND, '#E2D293') + T('#1D3A6E') +
      '<path d="M60 146H140V153H60ZM60 160H140V167H60Z" fill="#E2D293" opacity=".9"/><path d="M60 160H140V167H60Z" fill="#F6F6F6" opacity=".85"/>' +
      '<path d="M62 196H138V208H62Z" fill="#0E1C3A"/><path d="M93 196H107V208H93Z" fill="#E2D293"/>' +
      '<g transform="translate(40 180)"><circle r="38" fill="#16204E"/><circle r="31" fill="none" stroke="#E2D293" stroke-width="5"/><circle r="23" fill="#F6F6F6"/><circle r="16" fill="#16204E"/><path d="M-10 9L0-11L10 9M-5.5 2.5H5.5" stroke="#E2D293" stroke-width="3.6" fill="none" stroke-linecap="square" stroke-linejoin="miter"/></g>' +
    '</g>' +
    // IRON FOUNDER: royal-blue armour, gold trim, diamond core
    '<g data-k="iron">' + M(LEG, '#3547B5') + M('M69 244H98L95 292H71Z', '#D9A93A') + M(SHOE, '#B88A22') + M(ARM, '#3547B5') + M('M42 160L62 164L57 204L36 198Z', '#D9A93A') + M(HAND, '#E2C060') + T('#3547B5') +
      '<path d="M70 116H130L122 166H78Z" fill="#D9A93A"/><path d="M76 174H124L120 204H80Z" fill="#D9A93A"/>' +
      '<path d="M48 114L76 106L74 134L50 136ZM152 114L124 106L126 134L150 136Z" fill="#D9A93A"/>' +
      '<path d="M100 120L120 144L100 168L80 144Z" fill="#3DE0B0" opacity=".28" class="core"/><path d="M100 128L113 144L100 160L87 144Z" fill="#8A6A1A"/><path d="M100 132L109 144L100 156L91 144Z" fill="#3DE0B0" class="core"/><path d="M100 138L104 144L100 150L96 144Z" fill="#D5FFF2"/>' +
    '</g>' +
    // DOCTOR STACK
    '<g data-k="stack">' + M(SHOE, '#3A2418') +
      '<path d="M60 190H140L150 296H50Z" fill="#1F3F8F"/>' +
      '<path d="M64 114L38 150L28 212L62 216L70 150Z" fill="#1F3F8F"/><path d="M136 114L162 150L172 212L138 216L130 150Z" fill="#1F3F8F"/>' +
      '<ellipse cx="46" cy="224" rx="9" ry="11" class="sk"/><ellipse cx="154" cy="224" rx="9" ry="11" class="sk"/>' +
      T('#1F3F8F') +
      '<path d="M82 110L100 166L118 110" fill="none" stroke="#E2D293" stroke-width="3"/><path d="M76 110L100 190L124 110" fill="none" stroke="#2C58C0" stroke-width="6" opacity=".7"/>' +
      '<path d="M62 188H138V201H62Z" fill="#2C2448"/><circle cx="100" cy="120" r="6" fill="#E2D293"/>' +
      '<g transform="translate(46 228)"><circle r="32" fill="#5CFF9A" opacity=".15"/><g class="rune"><circle r="27" fill="none" stroke="#5CFF9A" stroke-width="3" stroke-dasharray="9 5"/><circle r="18" fill="none" stroke="#5CFF9A" stroke-width="2" stroke-dasharray="3 5"/></g><path d="M-9 0H9M0-9V9" stroke="#5CFF9A" stroke-width="2" opacity=".8"/></g>' +
      '<g transform="translate(154 228)"><circle r="32" fill="#5CFF9A" opacity=".15"/><g class="rune rev"><circle r="27" fill="none" stroke="#5CFF9A" stroke-width="3" stroke-dasharray="9 5"/><circle r="18" fill="none" stroke="#5CFF9A" stroke-width="2" stroke-dasharray="3 5"/></g><path d="M-9 0H9M0-9V9" stroke="#5CFF9A" stroke-width="2" opacity=".8"/></g>' +
    '</g>' +
        // THE INCREDIBLE REFURBER: enormous, ripped, shirtless builder with a hi-vis harness, torn work shorts and a sledgehammer
    '<g data-k="build"><g transform="translate(100 308) scale(1.1) translate(-100 -308)">' +
      M('M56 200H100L98 240L92 252L96 262L66 262L62 250L56 236Z', '#6B5642') + M('M58 254Q58 244 64 244H96Q98 244 98 252L96 292H62Z', '#3DDC7A') +
      M('M60 288H100L106 304Q107 309 100 309H60Q54 309 56 303Z', '#3A2A1E') +
      '<path d="M32 126Q40 98 78 98H122Q160 98 168 126L148 212Q100 226 52 212Z" fill="#3DDC7A"/>' +
      '<path d="M100 122V214" stroke="#176B3A" stroke-opacity=".95" stroke-width="2.8"/>' +
      '<path d="M58 124Q80 112 98 130L98 152Q78 164 58 150ZM142 124Q120 112 102 130L102 152Q122 164 142 150Z" fill="#176B3A" fill-opacity=".16"/>' +
      '<path d="M58 152Q78 164 98 152M102 152Q122 164 142 152" fill="none" stroke="#176B3A" stroke-opacity=".95" stroke-width="2.8"/>' +
      '<path d="M84 168H98M102 168H116M82 184H98M102 184H118M82 200H98M102 200H118" stroke="#176B3A" stroke-opacity=".95" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M44 130Q60 120 74 134M156 130Q140 120 126 134" fill="none" stroke="#176B3A" stroke-opacity=".9" stroke-width="2.6"/>' +
      M('M46 106Q10 100 6 146Q4 178 16 204L58 216L72 150Z', '#3DDC7A') +
      M('M22 132Q40 146 34 184', 'none', 'stroke="#176B3A" stroke-opacity=".95" stroke-width="3"') + M('M14 168Q34 176 50 170', 'none', 'stroke="#176B3A" stroke-opacity=".9" stroke-width="2.6"') +
      '<path d="M163 130H171V282H163Z" fill="#7A5230"/><path d="M138 102H196L200 108V136L196 140H138L134 136V108Z" fill="#8D9AA6"/><path d="M134 116H200V124H134Z" fill="#6D7A86"/>' +
      M('M8 200Q34 190 60 210Q62 234 34 238Q8 236 8 200Z', '#3DDC7A') +
      '<path d="M62 100L84 212L74 214L50 104ZM138 100L116 212L126 214L150 104Z" fill="#2FBF6A"/><path d="M68 150L80 150M120 150L132 150M72 180L82 180M118 180L128 180" stroke="#E8E8F0" stroke-width="4"/>' +
      '<path d="M50 200H150V214H50Z" fill="#3A2A1E"/><path d="M62 208H82V226H62ZM118 208H138V226H118Z" fill="#5A4030"/>' +
    '</g></g>' +
    // BLACK TOWER: midnight armour, gold visor, tower emblem, crossed arms
    '<g data-k="tower">' + M(LEG, '#14141C') + M(SHOE, '#0A0A10') +
      '<path d="M84 212V286M116 212V286" stroke="#E2D293" stroke-width="2.5" opacity=".85"/>' + T('#14141C') +
      '<path d="M92 122H108V180H92Z" fill="#E2D293"/><path d="M96 130H99V138H96ZM101 130H104V138H101ZM96 146H99V154H96ZM101 146H104V154H101ZM96 162H99V170H96ZM101 162H104V170H101Z" fill="#14141C"/>' +
      '<path d="M62 198H138" stroke="#E2D293" stroke-width="2.5"/>' +
      '<path d="M48 114L76 106L72 138L48 134ZM152 114L124 106L128 138L152 134Z" fill="#E2D293"/>' +
      M('M64 112Q46 112 41 134L38 172L60 176L67 140Z', '#14141C') +
      '<path d="M48 166L132 140" stroke="#E2D293" stroke-width="26" stroke-linecap="round"/><path d="M48 166L132 140" stroke="#14141C" stroke-width="21" stroke-linecap="round"/>' +
      '<path d="M152 166L68 140" stroke="#E2D293" stroke-width="26" stroke-linecap="round"/><path d="M152 166L68 140" stroke="#14141C" stroke-width="21" stroke-linecap="round"/>' +
      '<circle cx="132" cy="140" r="11" fill="#14141C" stroke="#E2D293" stroke-width="2"/><circle cx="68" cy="140" r="11" fill="#14141C" stroke="#E2D293" stroke-width="2"/>' +
    '</g>' +
    // neck + head + hair (common)
    '<path d="M90 96H110L113 118H87Z" class="sk"/>' +
    '<ellipse cx="100" cy="68" rx="29" ry="35" class="sk"/>' +
    '<path class="hair" d="M71 66C66 44 74 34 86 33L82 14L96 28L104 10L112 28L124 16L120 34C132 38 136 50 129 66C126 56 120 50 100 50C80 50 74 56 71 66Z" fill="#14141A"/>' +
    // top layers
    '<path data-k="cap" d="M69 70C66 42 80 33 100 33C120 33 134 42 131 70C124 56 114 50 100 50C86 50 76 56 69 70Z" fill="#1D3A6E"/>' +
    '<path data-k="cap" d="M93 47L100 35L107 47M96 43H104" stroke="#E2D293" stroke-width="2.4" fill="none" stroke-linejoin="miter"/>' +
    '<g data-k="iron" class="helmet"><ellipse cx="100" cy="68" rx="33" ry="39" fill="#3547B5"/><path d="M78 74Q100 52 122 74L116 100Q100 110 84 100Z" fill="#C9CFE8"/><path d="M82 68H118V73H82Z" fill="#3DE0B0"/><path d="M96 30L100 18L104 30Z" fill="#D9A93A"/></g>' +
    '<g data-k="build"><path d="M64 56C64 26 136 26 136 56Z" fill="#F6F6F6"/><path d="M58 52H142V61H58Z" fill="#F6F6F6"/><path d="M94 28H106V54H94Z" fill="#2FBF6A"/><path d="M66 42H134V47H66Z" fill="#2FBF6A" opacity=".9"/></g>' +
    '<g data-k="tower"><ellipse cx="100" cy="68" rx="32" ry="38" fill="#14141C"/><path d="M95 20H105V42H95Z" fill="#14141C"/><path d="M80 64H120L118 73H82Z" fill="#E2D293"/><path d="M92 106Q100 112 108 106" fill="none" stroke="#E2D293" stroke-width="2.4"/></g>' +
    '</g></svg>';
  }

  var HEROES = [
    { id: 'cap', c: 'cap', tag: "Abacus Assemble", name: 'CAPTAIN ABACUS', cap: 'Viewings. Refurbs. Refinances. He can do this all day', sub: 'Leading the Abacus team since 2019' },
    { id: 'iron', c: 'iron', tag: "Earth's Finest Property Builder", name: 'IRON FOUNDER', cap: 'Genius. Ex-engineer. Property developer. AI early adopter', sub: 'Some people see a run down house. Ray sees what it could become' },
    { id: 'stack', c: 'stack', tag: "Guardian of the Spreadsheet", name: 'DOCTOR STACK', cap: 'Ray sees 14,000,605 possible futures whenever he stacks a potential property', sub: 'Calm under pressure, patient with people, always three moves ahead' },
    { id: 'build', c: 'build', tag: "Foreman of Fortune", name: 'THE INCREDIBLE REFURBER', cap: "That's my secret. I'm always refurbishing", sub: 'Walls come down. Value goes up' },
    { id: 'tower', c: 'tower', tag: "Protector of the Portfolio", name: 'BLACK TOWER', cap: "He didn't inherit a kingdom. He built one, property by property", sub: 'Abacus forever' }
  ];

  /* Each hero gets their own alien-turf ground colours */
  // [top, bush, soil1, soil2, soil3, pebbles, flower1, flower2]
  var GROUNDS = {
    cap:   ['#3A9A86', '#52C9A6', '#4A3A6A', '#3F3160', '#352A55', '#6A58A0', '#FFD76A', '#F6F6F6'],
    iron:  ['#3B4466', '#4F5C8C', '#262C48', '#20263E', '#1A2036', '#3D4670', '#3DE0B0', '#8AA0C0'],
    stack: ['#5B3FA0', '#8A63E0', '#3A2870', '#2F2060', '#261A50', '#5A42A0', '#5CFF9A', '#F6F6F6'],
    build: ['#B9733A', '#D9923F', '#7A4A2C', '#6A3F26', '#5A341F', '#9A6038', '#FFD76A', '#F6F6F6'],
    tower: ['#1D2A4A', '#2E4A7A', '#141C36', '#10172E', '#0C1226', '#26335A', '#9FD8FF', '#F6F6F6']
  };

  /* ------------------------------------------------------------------
     Helpers: sparkles, bursts, flashes
  ------------------------------------------------------------------ */
  var STAR = '<svg viewBox="-10 -10 20 20" fill="currentColor" aria-hidden="true"><use href="#star"/></svg>';
  function fillSparkles(f) {
    var n = +f.dataset.n || 8, col = f.dataset.color || '#FFD76A', ring = f.dataset.ring;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = 'sp'; s.innerHTML = STAR;
      var size = 8 + Math.random() * 14;
      if (ring) {
        var a = (i / n) * Math.PI * 2, r = 120 + Math.random() * 70;
        s.style.left = Math.cos(a) * r + 'px'; s.style.top = Math.sin(a) * r * 0.8 + 'px';
      } else {
        s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 100 + '%';
      }
      s.style.setProperty('--s', size + 'px');
      s.style.setProperty('--c', col);
      s.style.setProperty('--dl', (-Math.random() * 3).toFixed(2) + 's');
      s.style.setProperty('--t', (1.8 + Math.random() * 2).toFixed(2) + 's');
      f.appendChild(s);
    }
  }
  function burst(host, x, y) {
    if (rm) return;
    for (var i = 0; i < 14; i++) {
      var s = document.createElement('span');
      s.className = 'sp burst'; s.innerHTML = STAR;
      var a = (i / 14) * Math.PI * 2 + Math.random() * 0.4, d = 70 + Math.random() * 80;
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      s.style.setProperty('--s', 10 + Math.random() * 14 + 'px');
      s.style.setProperty('--c', i % 2 ? '#FFD76A' : '#F6F6F6');
      host.appendChild(s);
      setTimeout(function (el) { el.remove(); }.bind(null, s), 950);
    }
  }
  function flashAndBurst(stick, slot) {
    var fl = $('.flash', stick);
    if (fl && !rm) { fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); }
    var sr = stick.getBoundingClientRect(), r = slot.getBoundingClientRect();
    burst(stick, r.left - sr.left + r.width / 2, r.top - sr.top + r.height * 0.45);
  }
  function restart(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function setCostume(svg, c) { svg.setAttribute('data-c', c); }

  /* ------------------------------------------------------------------
     Setup
  ------------------------------------------------------------------ */
  $$('.ray-slot').forEach(function (s) { s.innerHTML = rayAvatar('suit'); });
  $$('.sparkfield').forEach(fillSparkles);
  // ground layers (one per hero, cross-faded); tiled so they fill any width
  var groundsEl = $('#grounds');
  Object.keys(GROUNDS).forEach(function (k, i) {
    var g = GROUNDS[k], n = document.createElement('div');
    n.innerHTML = '<svg class="gl' + (i === 0 ? ' on' : '') + '" data-h="' + k + '" style="--g1:' + g[0] + ';--g2:' + g[1] + ';--s1:' + g[2] + ';--s2:' + g[3] + ';--s3:' + g[4] + ';--pb:' + g[5] + ';--f1:' + g[6] + ';--f2:' + g[7] + '"><defs><pattern id="gp-' + k + '" width="390" height="230" patternUnits="userSpaceOnUse"><use href="#ground" width="390" height="230"/></pattern></defs><rect width="100%" height="100%" fill="url(#gp-' + k + ')"/></svg>';
    groundsEl.appendChild(n.firstChild);
  });
  function scaleGrounds() {
    var k = groundsEl.clientHeight / 230 || 1;
    $$('pattern', groundsEl).forEach(function (p) { p.setAttribute('patternTransform', 'scale(' + k.toFixed(3) + ')'); });
  }
  scaleGrounds();
  // lit windows on the tower facade
  var lit = $('#lit'), seed = 7, lh = '';
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  for (var wy = 347; wy < 1300; wy += 40) for (var wx = 45; wx < 340; wx += 30) {
    if (Math.abs(wx + 10 - 195) < 112 && wy > 560 && wy < 860) { rnd(); continue; }
    if (rnd() > 0.82) lh += '<rect x="' + wx + '" y="' + wy + '" width="20" height="26" rx="3"/>';
  }
  if (lit) lit.innerHTML = lh;

  var NS = 'http://www.w3.org/2000/svg';
  function wideify(svg, repeat) {
    svg.setAttribute('preserveAspectRatio', 'xMidYMax meet'); svg.style.overflow = 'visible';
    var kids = Array.prototype.slice.call(svg.children).filter(function (e) { return e.tagName !== 'defs'; });
    var dec = document.createElementNS(NS, 'g'), inBands = true, first = true;
    kids.forEach(function (k) {
      if (inBands && k.tagName === 'rect' && +k.getAttribute('width') === 390) {
        k.setAttribute('x', '-4000'); k.setAttribute('width', '8390');
        if (first) { k.setAttribute('y', '-4000'); k.setAttribute('height', String(4000 + +k.getAttribute('height'))); first = false; }
      } else { inBands = false; if (repeat) dec.appendChild(k); }
    });
    if (!repeat) return;
    [-2, -1, 1, 2].forEach(function (k) {
      var c = dec.cloneNode(true);
      Array.prototype.slice.call(c.querySelectorAll('.ctr,.spin')).forEach(function (e) { e.remove(); });
      var odd = Math.abs(k) % 2 === 1;
      c.setAttribute('transform', k > 0 ? (odd ? 'translate(' + 390 * (k + 1) + ' 0) scale(-1 1)' : 'translate(' + 390 * k + ' 0)') : (odd ? 'scale(-1 1)' : 'translate(' + 390 * k + ' 0)'));
      svg.appendChild(c);
    });
    svg.appendChild(dec);
  }
  $$('.rbg, .open .scene-art, .finale .scene-art').forEach(function (v) { wideify(v, true); });
  wideify($('.world-art'), false);
  $('.world-art').setAttribute('preserveAspectRatio', 'xMidYMin meet');

  /* Roster */
  var rStick = $('#rosterStick'), rRaySvg = $('#rosterRay svg'),
      badge = $('#badge'), btag = $('#btag'), rcap = $('#rcap'), rMain = $('#rcapMain'), rSub = $('#rcapSub'),
      rbgs = $$('.rbg'), dots = $('#rdots');
  HEROES.forEach(function () { dots.appendChild(document.createElement('i')); });
  var heroIdx = -1;
  function setHero(i, doBurst) {
    if (i === heroIdx) return;
    var first = heroIdx < 0; heroIdx = i;
    var h = HEROES[i];
    setCostume(rRaySvg, h.c);
    badge.textContent = h.name; restart(badge, 'in');
    btag.textContent = h.tag; restart(btag, 'in');
    rMain.textContent = h.cap; rSub.textContent = h.sub; restart(rcap, 'in');
    rbgs.forEach(function (b) { b.classList.toggle('on', b.dataset.h === h.id); });
    $$('.gl', groundsEl).forEach(function (g) { g.classList.toggle('on', g.dataset.h === h.id); });
    $$('i', dots).forEach(function (d, k) { d.classList.toggle('on', k === i); });
    if (doBurst && !first) flashAndBurst(rStick, $('#rosterRay'));
  }

  /* Finale */
  var fStick = $('.finale .stick'), fSvg = $('#finaleRay svg'), team = $('#team'), liftTimer;
  setCostume(fSvg, 'iron');
  // team figures
  var SK = ['#C98F5B', '#E0B48A', '#A8734A', '#D6A06E'];
  function fig(o) {
    var sk = o.sk, h = o.hair, top = o.top, bot = o.bot || '#2B2F45';
    var s = '<svg viewBox="0 0 60 140" aria-hidden="true"><ellipse cx="30" cy="136" rx="22" ry="4" fill="#000" opacity=".28"/>';
    if (o.long) s += '<path d="M14 22C12 6 24 2 32 3C42 4 48 12 46 24L48 56L36 50L24 50L12 56Z" fill="' + h + '"/>';
    if (o.dress) s += '<rect x="21" y="118" width="7" height="16" rx="3" fill="' + sk + '"/><rect x="32" y="118" width="7" height="16" rx="3" fill="' + sk + '"/><path d="M14 86H46L54 124H6Z" fill="' + bot + '"/>';
    else s += '<rect x="17" y="84" width="11" height="48" rx="5" fill="' + bot + '"/><rect x="32" y="84" width="11" height="48" rx="5" fill="' + bot + '"/>';
    s += '<rect x="6" y="40" width="9" height="40" rx="4.5" fill="' + top + '"/><rect x="45" y="40" width="9" height="40" rx="4.5" fill="' + top + '"/>' +
         '<circle cx="10.5" cy="82" r="5" fill="' + sk + '"/><circle cx="49.5" cy="82" r="5" fill="' + sk + '"/>' +
         '<rect x="12" y="38" width="36" height="56" rx="12" fill="' + top + '"/>';
    if (o.vest) s += '<path d="M12 50Q12 38 24 38H27L30 94H12ZM48 50Q48 38 36 38H33L30 94H48Z" fill="#F08A24"/><rect x="12" y="62" width="36" height="4" fill="#E8E8F0"/><rect x="12" y="78" width="36" height="4" fill="#E8E8F0"/>';
    s += '<rect x="25" y="30" width="10" height="12" rx="4" fill="' + sk + '"/><ellipse cx="30" cy="22" rx="13" ry="16" fill="' + sk + '"/>';
    if (!o.hat) s += o.long ? '<path d="M17 22C15 9 24 5 32 5C41 5 45 12 43 22C41 14 36 11 30 11C24 11 19 14 17 22Z" fill="' + h + '"/>'
                            : '<path d="M17 20C17 8 26 5 32 5C40 5 44 11 43 20C40 13 36 11 30 11C24 11 20 14 17 20Z" fill="' + h + '"/>';
    else s += '<path d="M16 17C16 1 44 1 44 17Z" fill="' + o.hat + '"/><rect x="13" y="15" width="34" height="4" rx="2" fill="' + o.hat + '"/>';
    return s + '</svg>';
  }
  // c = centre x as a CSS length; h = height in --u units; fig is centred on c
  function pos(o, g, c, bottom, h, z, op) {
    return '<div class="fig" data-g="' + g + '" style="left:' + c + ';bottom:' + bottom + ';height:calc(var(--u)*' + h + ');z-index:' + z + (op != null ? ';--o:' + op : '') + '">' + fig(o) + '</div>';
  }
  function cu(x) { return 'calc(50% + var(--u)*' + x + ')'; }     // beside Ray, in Ray-relative units
  function cw(f) { return 'calc(50% + var(--hw)*' + f + ')'; }    // across the whole width
  var teamHTML = '';
  // family: right next to Ray (Oscar, Chloe on his left, Kat on his right)
  teamHTML += pos({ sk: '#D9A878', hair: '#2A1E16', top: '#2F6FB0', bot: '#2B2F45' }, 1, cu(-0.165), '0', .21, 4);
  teamHTML += pos({ sk: '#E3B88F', hair: '#3A2418', top: '#E0B0D0', bot: '#E0B0D0', long: 1, dress: 1 }, 1, cu(-0.088), '0', .19, 5);
  teamHTML += pos({ sk: '#E3B88F', hair: '#2A1810', top: '#C25B86', bot: '#C25B86', long: 1, dress: 1 }, 1, cu(0.108), '0', .27, 5);
  // the Abacus team + Vadim (behind, spread)
  var TT = [
    { sk: SK[1], hair: '#14141A', top: '#2C4A8A' }, { sk: SK[0], hair: '#2A1E16', top: '#C9A54A', long: 1 },
    { sk: SK[2], hair: '#14141A', top: '#2A8A8A', long: 1, dress: 1, bot: '#2A8A8A' }, { sk: SK[3], hair: '#5A3A24', top: '#8A2F4A' },
    { sk: SK[1], hair: '#C9A54A', top: '#5A5F78' }, { sk: SK[0], hair: '#1B1B22', top: '#6A4A9A' }
  ], TF = [-.86, -.6, -.36, .4, .64, .88];
  TT.forEach(function (o, i) { teamHTML += pos(o, 1, cw(TF[i]), 'calc(var(--vh)*.05)', .21, 2); });
  // builders: three rows spanning the full width, fading into the background
  var BH = ['#F2C230', '#F6F6F6', '#F08A24'], BS = [SK[0], SK[1], SK[2], SK[3]];
  [[15, .15, .105, .5, 1], [14, .12, .155, .32, 0], [13, .095, .2, .2, 0]].forEach(function (row, r) {
    for (var i = 0; i < row[0]; i++) {
      var f = -1.08 + (2.16 * i) / (row[0] - 1) + (r % 2 ? .03 : 0);
      teamHTML += pos({ sk: BS[(i + r) % 4], hair: '#14141A', top: '#4A4F66', vest: 1, hat: BH[(i + r) % 3] }, 2, cw(f.toFixed(3)), 'calc(var(--vh)*' + row[2] + ')', row[1], row[4], row[3]);
    }
  });
  team.innerHTML = teamHTML;

  /* Party: balloons, confetti and bunting for the ending */
  var party = $('#party'), PC = ['#FFD76A', '#FF6B8A', '#6FD0FF', '#B79CFF', '#7CF0B0', '#FFB35A', '#F6F6F6'];
  (function () {
    var h = '', i;
    for (i = 0; i < 9; i++) {
      var c = PC[i % PC.length], gold = i % 4 === 0;
      h += '<div class="balloon" style="--x:' + (4 + i * 11) + '%;--w:' + (46 + (i % 3) * 12) + 'px;--d:' + (9 + (i % 4) * 2.2).toFixed(1) + 's;--dl:' + (-i * 1.7).toFixed(1) + 's"><svg viewBox="0 0 40 74"><ellipse cx="20" cy="22" rx="17" ry="21" fill="' + (gold ? '#E2D293' : c) + '"/><path d="M20 43L15 50H25Z" fill="' + (gold ? '#E2D293' : c) + '"/><path d="M20 50Q12 60 20 72" stroke="#fff" stroke-opacity=".55" fill="none"/><ellipse cx="12.5" cy="13" rx="3.5" ry="7" fill="#fff" opacity=".35"/>' + (gold ? '<path d="M12 30L20 12L28 30M15 24H25" stroke="#0A0D26" stroke-width="3" fill="none"/>' : '') + '</svg></div>';
    }
    for (i = 0; i < 48; i++) {
      h += '<i class="confetti" style="--x:' + (Math.random() * 100).toFixed(1) + '%;--w:' + (5 + Math.random() * 5).toFixed(1) + 'px;--c:' + PC[i % PC.length] + ';--d:' + (5 + Math.random() * 5).toFixed(1) + 's;--dl:' + (-Math.random() * 9).toFixed(1) + 's;--r:' + (360 + Math.random() * 720).toFixed(0) + 'deg;--sw:' + (Math.random() * 60 - 30).toFixed(0) + 'px"></i>';
    }
    party.insertAdjacentHTML('beforeend', h);
  })();
  function confettiBurst(x, y, n) {
    if (rm) return;
    for (var i = 0; i < (n || 40); i++) {
      var p = document.createElement('i');
      p.className = 'confetti fly';
      var a = -Math.PI / 2 + (Math.random() - .5) * 2.2, d = 120 + Math.random() * 260;
      p.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--w:' + (5 + Math.random() * 6).toFixed(1) + 'px;--c:' + PC[i % PC.length] + ';--dx:' + (Math.cos(a) * d).toFixed(0) + 'px;--dy:' + (Math.sin(a) * d).toFixed(0) + 'px;--r:' + (Math.random() * 900).toFixed(0) + 'deg';
      party.appendChild(p);
      setTimeout(function (e) { e.remove(); }.bind(null, p), 2100);
    }
  }
  /* ------------------------------------------------------------------
     Scroll engine (tracks = tall sections with a sticky stage)
  ------------------------------------------------------------------ */
  var tracks = $$('.track'), world = $('#world'), parEls = $$('[data-par]'), vh = window.innerHeight;
  var tl = {};
  tracks.forEach(function (t) { t._step = -1; tl[t.dataset.name] = t; });

  function onStep(t, step) {
    var name = t.dataset.name;
    t.dataset.step = step;
    if (name === 'roster') { setHero(step, true); return; }
    $$('.cap', t).forEach(function (c) {
      var s = +c.dataset.s, u = c.dataset.until ? +c.dataset.until : s;
      c.classList.toggle('on', step >= s && step <= u);
    });
    if (name === 'finale') {
      clearTimeout(liftTimer);
      var was = fSvg.getAttribute('data-c');
      if (step === 0) {
        setCostume(fSvg, 'iron'); fSvg.classList.remove('lift'); team.classList.remove('s1', 's2');
        liftTimer = setTimeout(function () { fSvg.classList.add('lift'); flashAndBurst(fStick, $('#finaleRay')); }, rm ? 0 : 1200);
      } else {
        fSvg.classList.add('lift');
        if (was !== 'suit') { setCostume(fSvg, 'suit'); flashAndBurst(fStick, $('#finaleRay')); }
        team.classList.toggle('s1', step >= 1); team.classList.toggle('s2', step >= 2);
        if (step >= 3 && !t._party) { t._party = 1; var fr = fStick.getBoundingClientRect(); confettiBurst(fr.width * .12, fr.height * .95, 46); confettiBurst(fr.width * .88, fr.height * .95, 46); }
        if (step < 3) t._party = 0;
      }
    }
  }

  fStick.addEventListener('click', function (e) { if (tl.finale._step >= 3) { var r = fStick.getBoundingClientRect(); confettiBurst(e.clientX - r.left, e.clientY - r.top, 34); } });

  var ticking = false;
  function update() {
    ticking = false;
    var i, t, r, p, n, step;
    for (i = 0; i < tracks.length; i++) {
      t = tracks[i]; r = t.getBoundingClientRect();
      if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) continue;
      var total = Math.max(1, r.height - vh);
      p = Math.min(1, Math.max(0, -r.top / total));
      n = +t.dataset.steps;
      step = Math.min(n - 1, Math.floor(p * n));
      if (step !== t._step) { t._step = step; onStep(t, step); }
      if (t.dataset.name === 'descent' && !rm) {
        var dist = Math.max(0, world.offsetHeight - vh);
        world.style.transform = 'translate3d(0,' + (-p * dist).toFixed(1) + 'px,0)';
      }
    }
    if (!rm) {
      for (i = 0; i < parEls.length; i++) {
        var pr = parEls[i].closest('section').getBoundingClientRect();
        if (pr.bottom > 0 && pr.top < vh) parEls[i].style.transform = 'translateY(' + (-pr.top * parEls[i].dataset.par).toFixed(1) + 'px)';
      }
    }
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', function () { vh = window.innerHeight; scaleGrounds(); req(); });

  if (rm) {
    // Show final states, static roster cards
    $$('.cap').forEach(function (c) { c.classList.add('on'); });
    setCostume(fSvg, 'suit'); team.classList.add('s1', 's2');
    var rt = tl.roster;
    rt.innerHTML = '';
    HEROES.forEach(function (h) {
      var d = document.createElement('div');
      d.className = 'rm-card'; d.dataset.h = h.id;
      d.innerHTML = '<div class="badge">' + h.name + '</div><p class="btag in">' + h.tag + '</p><div class="ray-slot">' + rayAvatar(h.c) + '</div>' +
        '<p class="cap">' + h.cap + '</p><p class="sub">' + h.sub + '</p>';
      rt.appendChild(d);
    });
  } else {
    setHero(0, false);
    onStep(tl.open, 0); tl.open._step = 0;
    onStep(tl.descent, 0); tl.descent._step = 0;
    onStep(tl.finale, 0); tl.finale._step = 0;
    clearTimeout(liftTimer);
    update();
  }

  /* ------------------------------------------------------------------
     Messages
  ------------------------------------------------------------------ */
  var HAIR = ['#14141A', '#2A1E16', '#5A3A24', '#1B1B22'], BG = ['#E2D293', '#C9DCA8', '#E8C39E', '#B9C4E8'];
  function memberAvatar(i) {
    var k = i % 4;
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="' + BG[k] + '"/>' +
      '<path d="M14 100C14 74 30 66 50 66C70 66 86 74 86 100Z" fill="' + ['#2C4A8A', '#4B5286', '#8A2F4A', '#2c2448'][k] + '"/>' +
      '<rect x="43" y="52" width="14" height="18" rx="5" fill="' + SK[k] + '"/>' +
      '<ellipse cx="50" cy="40" rx="19" ry="23" fill="' + SK[k] + '"/>' +
      '<path d="M30 38C28 22 38 15 51 15C63 15 72 22 70 38C66 28 60 24 50 24C40 24 33 28 30 38Z" fill="' + HAIR[k] + '"/></svg>';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var msgs = window.MESSAGES || [], frames = $('#frames');
  msgs.forEach(function (m, i) {
    var b = document.createElement('button');
    b.className = 'frame'; b.type = 'button';
    b.setAttribute('aria-haspopup', 'dialog');
    var thumb = (m.image && m.type === 'photo') ? '<img src="' + esc(m.image) + '" alt="" loading="lazy">' : memberAvatar(i);
    b.innerHTML = '<div class="mat"><div class="thumb">' + thumb + '</div><div class="nm">' + esc(m.from) + '</div><div class="open">Tap to open</div></div>';
    var im = $('img', b);
    if (im) im.addEventListener('error', function () { $('.thumb', b).innerHTML = memberAvatar(i); });
    b.addEventListener('click', function () { openModal(m, b); });
    frames.appendChild(b);
  });

  var modal = $('#modal'), card = $('#modalCard'), body = $('#modalBody'), opener = null;
  function textBlock(m) {
    return '<p class="mtext">' + esc(m.text) + '</p><p class="sig">' + esc(m.from) + '</p>';
  }
  function openModal(m, from) {
    opener = from;
    var html = '<h3 class="mname" id="modalName">' + esc(m.from) + '</h3>';
    if (m.type === 'video' && m.video) {
      html += '<video class="mvideo" controls playsinline preload="metadata" data-enc="' + esc(m.video) + '"' + (m.poster ? ' data-poster="' + esc(m.poster) + '"' : '') + ' aria-label="' + esc('Video greeting from ' + m.from) + '"></video>' +
        (m.image ? '<img class="mimg mgap" data-enc="' + esc(m.image) + '" alt="' + esc('Photo from ' + m.from) + '">' : '');
    } else if (m.image && m.type === 'photo') {
      html += '<img class="mimg" src="' + esc(m.image) + '" alt="' + esc('Photo from ' + m.from) + '">' + (m.text ? '<p class="mcap">' + esc(m.text) + '</p>' : '') + '<p class="sig">' + esc(m.from) + '</p>';
    } else if (m.image && m.type === 'handwritten') {
      card.classList.add('hwcard');
      html += '<div class="zoom" id="zoom"><div class="ink" id="ink"><img src="' + esc(m.image) + '" alt="' + esc(m.text || 'Handwritten note from ' + m.from) + '"></div></div><p class="zhint">Tap the letter to zoom, pinch on mobile.</p><button class="inktoggle" id="inktoggle" type="button" aria-pressed="false">Switch to light ink</button>';
    } else html += textBlock(m);
    body.innerHTML = html;
    var img = $('img', body);
    if (img && m.type !== 'video') img.addEventListener('error', function () { body.innerHTML = '<h3 class="mname" id="modalName">' + esc(m.from) + '</h3>' + textBlock(m); });
    // resolve (and decrypt, if needed) media after the pop-up is built
    var AM = window.ABACUS_MEDIA;
    $$('[data-enc]', body).forEach(function (el) {
      AM.resolve(el.dataset.enc).then(function (u) {
        if (el.tagName === 'VIDEO') { el.src = u; if (el.dataset.poster) AM.resolve(el.dataset.poster).then(function (p) { el.poster = p; }); }
        else el.src = u;
      }, function () { body.innerHTML = '<h3 class="mname" id="modalName">' + esc(m.from) + '</h3>' + textBlock(m); });
    });
    var z = $('#zoom');
    if (z) z.addEventListener('click', function () { z.classList.toggle('z'); });
    var ink = $('#ink');
    if (ink) {
      var u = 'url("' + m.image.replace(/"/g, '%22') + '")';
      ink.style.webkitMaskImage = u; ink.style.maskImage = u;
      var tg = $('#inktoggle');
      var sysDark = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
      card.classList.toggle('hwdark', sysDark);
      tg.setAttribute('aria-pressed', sysDark); tg.textContent = sysDark ? 'Switch to dark ink' : 'Switch to light ink';
      tg.addEventListener('click', function () {
        var dk = card.classList.toggle('hwdark');
        tg.setAttribute('aria-pressed', dk); tg.textContent = dk ? 'Switch to dark ink' : 'Switch to light ink';
      });
    }
    modal.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    card.scrollTop = 0; card.focus();
  }
  function closeModal() {
    if (modal.hidden) return;
    var vd = $('video', body); if (vd) vd.pause();
    modal.hidden = true; body.innerHTML = ''; card.classList.remove('hwcard', 'hwdark');
    document.documentElement.style.overflow = '';
    if (opener) opener.focus();
  }
  modal.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key === 'Tab') {
      var f = $$('button,[href],[tabindex]:not([tabindex="-1"])', card).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) { e.preventDefault(); card.focus(); return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === card)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

})();
