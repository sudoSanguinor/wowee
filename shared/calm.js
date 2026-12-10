/* Wowee "Calm and comfy" settings, shared by every world.
   Added to each world's page by scripts/build.mjs, so worlds/ stays a byte-for-byte mirror of the artifacts.
   Settings live only in this device's localStorage (keys start with "wowee-"); nothing is sent anywhere.
   - Moving pictures: on or off (WCAG 2.2.2 Pause, Stop, Hide).
   - Sounds: on or off, shared across worlds.
   - Text size and roomy spacing (WCAG 1.4.4 and 1.4.12 values).
   - A calm wrap-up at the end of each section: a natural place to stop (see DESIGN.md). */
(function () {
  'use strict';
  var KEY = { motion: 'wowee-motion', sound: 'wowee-sound', size: 'wowee-size', spacing: 'wowee-spacing' };
  // Each world keeps its own "<prefix>-sound" key. Seeding them before the world's script runs
  // keeps the sound choice the same in every world.
  var WORLD_SOUND_KEYS = ['space-sound', 'ocean-sound', 'animals-sound', 'longago-sound', 'history-sound'];
  var SIZES = { normal: 1, big: 1.15, bigger: 1.3 };

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var reduceMotion = false;
  try { reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var state = {
    motion: get(KEY.motion) || (reduceMotion ? 'off' : 'on'),
    sound: get(KEY.sound),
    size: SIZES[get(KEY.size)] ? get(KEY.size) : 'normal',
    spacing: get(KEY.spacing) === 'roomy' ? 'roomy' : 'normal'
  };
  if (state.sound === 'on' || state.sound === 'off') {
    WORLD_SOUND_KEYS.forEach(function (k) { set(k, state.sound); });
  }

  var root = document.documentElement;
  function apply() {
    root.classList.toggle('wowee-still', state.motion === 'off');
    root.classList.toggle('wowee-roomy', state.spacing === 'roomy');
    root.style.setProperty('--wowee-zoom', SIZES[state.size]);
    root.classList.toggle('wowee-zoomed', state.size !== 'normal');
  }
  apply();

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    var sndbtn = document.getElementById('sndbtn');
    var soundIsOn = function () { return !sndbtn || sndbtn.getAttribute('aria-pressed') === 'true'; };
    // Remember sound changes made with the world's own button, too.
    if (sndbtn) sndbtn.addEventListener('click', function () {
      setTimeout(function () { state.sound = soundIsOn() ? 'on' : 'off'; set(KEY.sound, state.sound); draw(); }, 0);
    });

    /* ---------- the panel ---------- */
    var open = document.createElement('button');
    open.type = 'button';
    open.className = 'btn alt wowee-calm-open';
    open.setAttribute('aria-haspopup', 'dialog');
    open.textContent = 'Calm and comfy';
    var acts = sndbtn ? sndbtn.parentElement : null;
    if (acts) acts.insertBefore(open, sndbtn); else { open.classList.add('wowee-float'); document.body.appendChild(open); }

    var dlg = document.createElement('dialog');
    dlg.className = 'wowee-calm';
    dlg.setAttribute('aria-labelledby', 'wowee-calm-title');
    var rows = [
      ['motion', 'Moving pictures', [['on', 'On'], ['off', 'Off']]],
      ['sound', 'Sounds', [['on', 'On'], ['off', 'Off']]],
      ['size', 'Text size', [['normal', 'Normal'], ['big', 'Big'], ['bigger', 'Bigger']]],
      ['spacing', 'Spacing', [['normal', 'Normal'], ['roomy', 'Roomy']]]
    ];
    dlg.innerHTML = '<h2 id="wowee-calm-title">Calm and comfy</h2>' +
      '<p class="wowee-calm-lede">Make this page just right for you. Your choices work in every world.</p>' +
      rows.map(function (r) {
        return '<div class="wowee-calm-row" role="group" aria-labelledby="wc-' + r[0] + '">' +
          '<span id="wc-' + r[0] + '">' + r[1] + '</span><div class="wowee-calm-seg">' +
          r[2].map(function (o) {
            return '<button type="button" data-k="' + r[0] + '" data-v="' + o[0] + '" aria-pressed="false">' + o[1] + '</button>';
          }).join('') + '</div></div>';
      }).join('') +
      '<p class="wowee-calm-tip">Tired eyes or wiggly legs? It’s a great time for a break. Wowee will be right here.</p>' +
      '<button type="button" class="wowee-calm-done">Done</button>';
    document.body.appendChild(dlg);

    function draw() {
      var cur = { motion: state.motion, sound: soundIsOn() ? 'on' : 'off', size: state.size, spacing: state.spacing };
      dlg.querySelectorAll('[data-k]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(cur[b.dataset.k] === b.dataset.v));
      });
    }

    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) { dlg.close(); return; } // click on the backdrop
      var b = e.target.closest('button');
      if (!b) return;
      if (b.classList.contains('wowee-calm-done')) { dlg.close(); return; }
      var k = b.dataset.k, v = b.dataset.v;
      if (!k) return;
      if (k === 'sound') {
        state.sound = v; set(KEY.sound, v);
        if (sndbtn && (v === 'on') !== soundIsOn()) sndbtn.click();
      } else {
        state[k] = v; set(KEY[k], v); apply();
      }
      draw();
    });
    open.addEventListener('click', function () {
      draw();
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      var first = dlg.querySelector('[aria-pressed="true"]');
      if (first) first.focus();
    });
    dlg.addEventListener('close', function () { open.focus(); });

    /* ---------- natural stopping points ---------- */
    // Some worlds have more than one <main> (one per browse mode), so watch them all.
    var mains = document.querySelectorAll('main');
    if (!mains.length) return;
    function sections() {
      return Array.prototype.filter.call(document.querySelectorAll('main section'), function (s) { return s.querySelector('h2'); });
    }
    function wrapText(s) {
      var name = s.querySelector('h2').textContent.trim();
      var cards = s.querySelectorAll('.card');
      var seen = s.querySelectorAll('.card.seen').length;
      var all = cards.length > 0 && seen === cards.length;
      return {
        all: all,
        head: all ? 'You explored all of ' + name + '!' : 'End of ' + name,
        body: all
          ? 'Tell someone one thing you found here, or draw it. This is a great place to stop for today.'
          : 'Tell someone one thing you found here. You can stop for now, or keep exploring.'
      };
    }
    var busy = false;
    function addWraps() {
      if (busy) return;
      busy = true;
      sections().forEach(function (s) {
        var w = s.querySelector('.wowee-wrap');
        var t = wrapText(s);
        if (!w) {
          // Put it in the section's content column (the part that holds the heading and cards).
          var box = s.querySelector('h2');
          while (box.parentElement && box.parentElement !== s) box = box.parentElement;
          if (box.parentElement !== s) box = s;
          else if (box.tagName === 'H2' || box.tagName === 'BUTTON') box = s;
          w = document.createElement('aside');
          w.className = 'wowee-wrap';
          w.setAttribute('aria-label', 'Stopping point');
          w.innerHTML = '<p class="wowee-wrap-head"></p><p class="wowee-wrap-body"></p>';
          box.appendChild(w);
        }
        if (w.dataset.all !== String(t.all)) {
          w.dataset.all = String(t.all);
          w.querySelector('.wowee-wrap-head').textContent = t.head;
          w.querySelector('.wowee-wrap-body').textContent = t.body;
        }
      });
      busy = false;
    }
    addWraps();
    // Worlds redraw their sections (browse modes, reading levels) and mark cards as seen; keep up with that.
    var pending = false;
    var mo = new MutationObserver(function () {
      if (pending || busy) return;
      pending = true;
      requestAnimationFrame(function () { pending = false; addWraps(); });
    });
    Array.prototype.forEach.call(mains, function (m) {
      mo.observe(m, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    });
  });
})();
