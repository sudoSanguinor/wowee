/* Wowee minds-on and talk-about-it moments, shared by every world (see DESIGN.md).
   Added to each world's page by scripts/build.mjs, so worlds/ stays a byte-for-byte mirror of the artifacts.
   - Guess first: an article's "How big?" / "How far?" / "How long ago?" answer stays hidden until the kid
     has made a guess and taps "Check my guess".
   - Talk about it: one question per article to ask someone nearby.
   - Quiz: a wrong first answer gets a second try before the answer is shown. The build puts each world's
     answers in window.WOWEE_QUIZ (question text -> index of the right option). */
(function () {
  'use strict';
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  var norm = function (s) { return String(s || '').replace(/\s+/g, ' ').trim(); };
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }

  var TALK = [
    'Tell someone nearby one thing on this page that surprised you.',
    'What question would you ask a scientist about this? Ask a grown-up what they think.',
    'What does this remind you of? How is it the same, and how is it different? Talk it over with someone.',
    'Draw a picture of what you just read about, and show it to someone.',
    'Explain this page to someone in your own words, as if they had never heard of it.'
  ];

  function enhanceArticle(body) {
    if (!body || body.querySelector('.wowee-talk')) return;
    var title = body.querySelector('#atitle');
    var name = title ? norm(title.textContent) : 'this';

    // Guess first
    var size = body.querySelector('.size');
    var label = size && size.querySelector('b');
    var answer = size && size.querySelector(':scope > span');
    if (label && answer && /^how\b/i.test(norm(label.textContent))) {
      size.classList.add('wowee-guess');
      answer.hidden = true;
      // Read-aloud reads every .s span (and, in Space, every [data-read] box), hidden or not.
      // Take the answer out of the reading until the kid has guessed.
      var spoken = [answer].concat(Array.prototype.slice.call(answer.querySelectorAll('.s')))
        .filter(function (el) { return el.classList.contains('s'); });
      spoken.forEach(function (el) { el.classList.remove('s'); });
      var readLabel = size.getAttribute('data-read');
      if (readLabel !== null) size.removeAttribute('data-read');
      answer.setAttribute('tabindex', '-1');
      var ask = document.createElement('p');
      ask.className = 'wowee-guess-ask';
      ask.textContent = 'Guess first! Say your guess out loud, then check.';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wowee-guess-btn';
      btn.textContent = 'Check my guess';
      btn.addEventListener('click', function () {
        answer.hidden = false;
        spoken.forEach(function (el) { el.classList.add('s'); });
        if (readLabel !== null) size.setAttribute('data-read', readLabel);
        ask.remove();
        btn.remove();
        size.classList.remove('wowee-guess');
        answer.focus();
      });
      size.appendChild(ask);
      size.appendChild(btn);
    }

    // Talk about it
    var talk = document.createElement('aside');
    talk.className = 'wowee-talk';
    talk.setAttribute('aria-label', 'Talk about it');
    talk.innerHTML = '<b>Talk about it</b><p></p>';
    talk.querySelector('p').textContent = TALK[hash(name) % TALK.length];
    var before = body.querySelector('.next') || body.querySelector('.src');
    if (before) body.insertBefore(talk, before); else body.appendChild(talk);
  }

  ready(function () {
    var sheet = document.getElementById('sheet');
    if (sheet) {
      var run = function () { enhanceArticle(sheet.querySelector('.body')); };
      run();
      new MutationObserver(run).observe(sheet, { childList: true });
    }

    // Quiz: a second try before the answer is shown.
    var quiz = document.getElementById('quiz');
    var answers = window.WOWEE_QUIZ || {};
    if (!quiz) return;
    quiz.addEventListener('click', function (e) {
      var opt = e.target.closest('.opt');
      if (!opt || !quiz.contains(opt)) return;
      var opts = opt.parentElement;
      if (opts.dataset.woweeTried === 'done') return; // second try: let the world take it from here
      var q = quiz.querySelector('.q');
      var right = q ? answers[norm(q.textContent)] : undefined;
      if (right === undefined) return; // unknown question: leave the world's quiz as it is
      if (Number(opt.dataset.o) === right) { opts.dataset.woweeTried = 'done'; return; }
      if (opts.dataset.woweeTried) return;
      // First wrong answer: don't reveal yet.
      e.stopImmediatePropagation();
      e.preventDefault();
      opts.dataset.woweeTried = 'once';
      opt.disabled = true;
      opt.classList.add('wowee-tried');
      var fb = quiz.querySelector('.fb');
      if (fb) fb.textContent = 'Not quite. Think about what you read, then try one more time.';
    }, true);
  });
})();
