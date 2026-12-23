/* Passcode door + media unlock.
   Honest note: this is a front door, not a vault. The page itself is public; only the files
   ending in .enc (AES-GCM, key from the passcode via PBKDF2) are scrambled without the code. */
(function () {
  'use strict';
  var root = document.documentElement, gate = document.getElementById('gate');
  var PASS = null, cache = {}, ITER = 150000;
  var MIME = { mp4: 'video/mp4', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg' };

  function decrypt(buf, pass) {
    var b = new Uint8Array(buf), salt = b.slice(0, 16), iv = b.slice(16, 28), ct = b.slice(28), s = crypto.subtle;
    return s.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']).then(function (km) {
      return s.deriveKey({ name: 'PBKDF2', salt: salt, iterations: ITER, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    }).then(function (key) { return s.decrypt({ name: 'AES-GCM', iv: iv }, key, ct); });
  }

  // Used by main.js: returns a URL for a path, decrypting *.enc files with the passcode
  window.ABACUS_MEDIA = {
    resolve: function (path) {
      if (!/\.enc$/.test(path)) return Promise.resolve(path);
      if (cache[path]) return cache[path];
      var ext = path.replace(/\.enc$/, '').split('.').pop().toLowerCase();
      return (cache[path] = fetch(path).then(function (r) { if (!r.ok) throw new Error('fetch'); return r.arrayBuffer(); })
        .then(function (buf) { return decrypt(buf, PASS); })
        .then(function (plain) { return URL.createObjectURL(new Blob([plain], { type: MIME[ext] || 'application/octet-stream' })); }));
    }
  };

  function unlockUI(instant) {
    root.classList.remove('locked');
    if (!gate) return;
    if (instant) { gate.remove(); return; }
    gate.classList.add('open');
    setTimeout(function () { gate.remove(); window.dispatchEvent(new Event('resize')); }, 1500);
  }

  try { PASS = sessionStorage.getItem('abacus-pass'); } catch (e) {}
  if (!gate) { root.classList.remove('locked'); return; }

  var code = '', busy = false, dots = gate.querySelectorAll('#code i'), status = document.getElementById('gateStatus');
  function paint() { dots.forEach(function (d, i) { d.classList.toggle('on', i < code.length); }); }
  function say(t, cls) { status.textContent = t; status.className = 'status ' + (cls || ''); }

  function check(pass) {
    return fetch('assets/gate.enc').then(function (r) { return r.arrayBuffer(); }).then(function (buf) { return decrypt(buf, pass); })
      .then(function (p) { return new TextDecoder().decode(p) === 'abacus-ok'; }, function () { return false; });
  }
  function submit() {
    if (busy) return; busy = true; say('Checking…');
    if (!window.crypto || !crypto.subtle) { say('Please open this page over https', 'bad'); busy = false; return; }
    check(code).then(function (ok) {
      if (ok) {
        PASS = code; try { sessionStorage.setItem('abacus-pass', code); } catch (e) {}
        say('ACCESS GRANTED', 'good'); gate.classList.add('granted');
        setTimeout(function () { unlockUI(false); }, 700);
      } else {
        say('ACCESS DENIED', 'bad'); gate.classList.remove('shake'); void gate.offsetWidth; gate.classList.add('shake');
        code = ''; paint(); busy = false;
      }
    });
  }
  function press(k) {
    if (busy) return;
    if (k === 'del') code = code.slice(0, -1); else if (k === 'clr') code = ''; else if (code.length < 4) code += k;
    paint(); if (code.length && status.className.indexOf('bad') > -1) say('');
    if (code.length === 4) setTimeout(submit, 180);
  }
  gate.querySelector('#keys').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) press(b.dataset.k); });
  document.addEventListener('keydown', function (e) {
    if (!document.getElementById('gate')) return;
    if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); else if (e.key === 'Escape') press('clr');
  });

  if (PASS) { check(PASS).then(function (ok) { if (ok) unlockUI(true); else { PASS = null; } }); }
})();
