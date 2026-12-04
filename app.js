(function () {
  'use strict';

  var BOOKS = window.BOOKS;
  var QB = window.QB;
  var CATS = window.CATS;
  var GROUPS = { children: [1, 2], confirm: [2, 4], student: [4, 7] };
  var KIDS_BOOKS = window.KIDS_BOOKS;
  var KID_EMOJI = { 1: '🌍', 2: '🌊', 7: '💪', 9: '🪨', 40: '⭐', 41: '🦁', 42: '🐑', 43: '🕊️' };
  var THEME_CATS = CATS.filter(function (c) { return c.id !== 'kids'; });

  var T = {
    da: {
      tagline: 'Test din paratviden om Bibelen',
      tab_level: 'Niveau', tab_group: 'Målgruppe', tab_theme: 'Tema', tab_books: 'Selvstudie',
      levelHelp: 'Vælg sværhedsgrad fra 1 (begynder) til 7 (ekspert). Du får spørgsmål tæt på det valgte niveau.',
      level: 'Niveau', easy: 'Begynder', hard: 'Ekspert',
      groupHelp: 'Vælg en målgruppe, og få spørgsmål i det passende niveau.',
      groups: { children: ['Børn', 'Niveau 1–2'], confirm: ['Konfirmander', 'Niveau 2–4'], student: ['Bibelstuderende', 'Niveau 4–7'] },
      themeHelp: 'Vælg ét eller flere temaer – eller ingen for alle temaer. Du kan også begrænse niveau og bøger.',
      from: 'Fra niveau', to: 'Til niveau',
      booksHelp: 'Vælg de bibelbøger, du har læst, og test, om du har forstået og husker indholdet.',
      booksHelpOpt: 'Valgfrit: test kun i bestemte bibelbøger. Ingen valgt = hele Bibelen.',
      booksSummary: 'Begræns til bestemte bøger', allBooks: 'alle bøger', nBooks: 'bøger valgt',
      all: 'Hele Bibelen', ot: 'Gamle Testamente', nt: 'Nye Testamente', none: 'Ryd valg',
      otTitle: 'Det Gamle Testamente', ntTitle: 'Det Nye Testamente',
      available: 'Spørgsmål til rådighed', noneAvail: 'Der er endnu ingen spørgsmål til dit valg.',
      howMany: 'Antal spørgsmål', start: 'Start quiz',
      question: 'Spørgsmål', of: 'af', score: 'Point',
      right: 'Rigtigt!', wrong: 'Ikke helt rigtigt.', correctWas: 'Det rigtige svar er markeret.',
      readMore: 'Læs i', note: 'Teologisk forklaring',
      next: 'Næste spørgsmål', finish: 'Se resultat',
      result: 'Dit resultat', again: 'Prøv igen', home: 'Til forsiden', back: '← Hjem',
      quitConfirm: 'Vil du forlade quizzen og gå til forsiden?',
      missed: 'Det her skal du læse igen', yourAnswer: 'Dit svar', correctAnswer: 'Rigtigt svar',
      perfect: 'Perfekt! Ikke en eneste fejl.',
      msgs: ['Godt klaret – bliv ved med at læse!', 'Rigtig flot – du kender din Bibel!', 'Rigtig godt – næsten ingen fejl.', 'Du er godt på vej. Læs og prøv igen!'],
      live: 'Live-quiz til events', liveHost: 'Start som quizmaster', liveJoin: 'Deltag med en kode',
      foot: 'Bibelsteder følger Bibelen 1992 (dansk) og NIV (engelsk).',
      kidsBanner: 'Børnekirke', kidsBannerSub: 'De store historier fra børnebibelen',
      kidsTitle: 'Børnekirke', kidsHelp: 'Hvilke historier vil du høre om? Tryk på dem, du vil have spørgsmål fra.',
      kidsStart: 'Lad os starte!', kidsHowMany: 'Hvor mange spørgsmål?',
      kidsNote: 'Vidste du?', kidsRight: 'Hurra! Rigtigt! 🎉', kidsWrong: 'Næsten! Det rigtige svar er markeret.',
      kidsResult: 'Du er sej!', kidsStars: 'stjerner',
      kidsMsgs: ['Du er en rigtig bibelhelt! 🏆', 'Fantastisk! Du kan mange historier! 🌟', 'Godt gået! Prøv igen og få flere stjerner! 💪', 'Flot forsøg! Lad os høre historierne igen! 📖'],
      kidsMissed: 'Hør de her historier igen', kidsAgain: 'Spil igen', kidsHome: 'Til forsiden'
    },
    en: {
      tagline: 'Test your Bible knowledge',
      tab_level: 'Level', tab_group: 'Audience', tab_theme: 'Theme', tab_books: 'Self-study',
      levelHelp: 'Choose a difficulty from 1 (beginner) to 7 (expert). You get questions close to the chosen level.',
      level: 'Level', easy: 'Beginner', hard: 'Expert',
      groupHelp: 'Pick an audience and get questions at the right level.',
      groups: { children: ['Children', 'Level 1–2'], confirm: ['Confirmation class', 'Level 2–4'], student: ['Bible students', 'Level 4–7'] },
      themeHelp: 'Pick one or more themes – or none for all themes. You can also limit level and books.',
      from: 'From level', to: 'To level',
      booksHelp: 'Select the Bible books you have read and test whether you understood and remember them.',
      booksHelpOpt: 'Optional: test only in certain Bible books. None selected = the whole Bible.',
      booksSummary: 'Limit to certain books', allBooks: 'all books', nBooks: 'books selected',
      all: 'Whole Bible', ot: 'Old Testament', nt: 'New Testament', none: 'Clear',
      otTitle: 'Old Testament', ntTitle: 'New Testament',
      available: 'Questions available', noneAvail: 'There are no questions for your selection yet.',
      howMany: 'Number of questions', start: 'Start quiz',
      question: 'Question', of: 'of', score: 'Score',
      right: 'Correct!', wrong: 'Not quite.', correctWas: 'The right answer is highlighted.',
      readMore: 'Read', note: 'Theological note',
      next: 'Next question', finish: 'See result',
      result: 'Your result', again: 'Try again', home: 'Back to start', back: '← Home',
      quitConfirm: 'Do you want to leave the quiz and go to the start page?',
      missed: 'Worth reading again', yourAnswer: 'Your answer', correctAnswer: 'Correct answer',
      perfect: 'Perfect! Not a single mistake.',
      msgs: ['Well done – keep reading!', 'Great job – you know your Bible!', 'Very good – almost no mistakes.', 'You are on your way. Read and try again!'],
      live: 'Live quiz for events', liveHost: 'Host as quizmaster', liveJoin: 'Join with a code',
      foot: 'Passages follow the Bibelen 1992 (Danish) and NIV (English).',
      kidsBanner: "Kids' church", kidsBannerSub: 'The big stories from the children’s Bible',
      kidsTitle: "Kids' church", kidsHelp: 'Which stories do you want to hear about? Tap the ones you want questions from.',
      kidsStart: "Let's go!", kidsHowMany: 'How many questions?',
      kidsNote: 'Did you know?', kidsRight: 'Hooray! Correct! 🎉', kidsWrong: 'Almost! The right answer is highlighted.',
      kidsResult: 'You are awesome!', kidsStars: 'stars',
      kidsMsgs: ['You are a real Bible hero! 🏆', 'Fantastic! You know so many stories! 🌟', 'Well done! Try again and get more stars! 💪', 'Good try! Let’s hear the stories again! 📖'],
      kidsMissed: 'Hear these stories again', kidsAgain: 'Play again', kidsHome: 'Back to start'
    }
  };

  var state = {
    lang: load('bq_lang', 'da'),
    mode: load('bq_mode', 'level'),
    level: parseInt(load('bq_level', '4'), 10) || 4,
    group: 'confirm',
    cats: new Set(jsonLoad('bq_cats', [])),
    lo: 1, hi: 7,
    books: new Set(jsonLoad('bq_books', [])),
    kidsBooks: new Set(jsonLoad('bq_kidsbooks', KIDS_BOOKS)),
    count: 10,
    view: 'home',       // home | kids | quiz | result
    playMode: 'level',  // den tilstand quizzen blev startet fra
    quiz: null
  };
  if (['level', 'group', 'theme', 'books'].indexOf(state.mode) < 0) state.mode = 'level';
  if (state.level < 1 || state.level > 7) state.level = 4;

  var app = document.getElementById('app');

  function load(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  function jsonLoad(k, d) { try { var v = JSON.parse(load(k, 'null')); return Array.isArray(v) ? v : d; } catch (e) { return d; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }
  function t() { return T[state.lang]; }
  function bookName(b) { return BOOKS[b - 1][state.lang === 'da' ? 0 : 1]; }
  function refText(q) {
    var r = q.ref ? ' ' + (state.lang === 'da' ? q.ref.replace(':', ',') : q.ref) : '';
    return bookName(q.b) + r;
  }
  function optText(q, k) { var d = q[state.lang]; return k === 0 ? d.a : d.w[k - 1]; }
  function lvlLabel(n) { return window.LEVELS[state.lang][n - 1]; }
  function catLabel(id) { var c = CATS.filter(function (x) { return x.id === id; })[0]; return c ? c[state.lang] : id; }
  function persist() {
    save('bq_books', JSON.stringify(Array.from(state.books)));
    save('bq_cats', JSON.stringify(Array.from(state.cats)));
    save('bq_kidsbooks', JSON.stringify(Array.from(state.kidsBooks)));
    save('bq_mode', state.mode); save('bq_level', String(state.level));
  }

  /* ---------- spørgsmål, der er set før, prioriteres lavere ---------- */
  var seen = new Set(jsonLoad('bq_seen', []));
  function markSeen(list) {
    list.forEach(function (q) { seen.add(q.id); });
    var arr = Array.from(seen);
    if (arr.length > 4000) { arr = arr.slice(arr.length - 4000); seen = new Set(arr); }
    save('bq_seen', JSON.stringify(arr));
  }

  /* ---------- udvælgelse ---------- */
  function poolFor(mode) {
    var books = state.books;
    if (mode === 'kids') return state.kidsBooks.size ? QB.pool({ cats: ['kids'], books: state.kidsBooks }) : [];
    if (mode === 'group') { var r = GROUPS[state.group]; return QB.pool({ lo: r[0], hi: r[1], books: books }); }
    if (mode === 'theme') return QB.pool({ cats: Array.from(state.cats), lo: Math.min(state.lo, state.hi), hi: Math.max(state.lo, state.hi), books: books });
    return QB.pool({ books: books });
  }
  function pickQuestions(mode) {
    var pool = poolFor(mode), n = state.count, list;
    if (mode === 'level') {
      list = pool.map(function (q) {
        return { q: q, d: Math.abs(q.l - state.level) + Math.random() * 1.5 + (seen.has(q.id) ? 3 : 0) };
      }).sort(function (a, b) { return a.d - b.d; }).slice(0, n).map(function (x) { return x.q; });
      return shuffle(list);
    }
    var fresh = pool.filter(function (q) { return !seen.has(q.id); });
    var old = pool.filter(function (q) { return seen.has(q.id); });
    return shuffle(shuffle(fresh).concat(shuffle(old)).slice(0, n));
  }

  /* ---------- fælles dele ---------- */
  function booksHtml(opts) {
    function chips(from, to) {
      var out = '';
      for (var i = from; i <= to; i++) {
        out += '<label class="chip"><input type="checkbox" data-book="' + i + '"' + (state.books.has(i) ? ' checked' : '') + '><span>' + esc(bookName(i)) + '</span></label>';
      }
      return out;
    }
    var s = t();
    return '<div class="toolbar">' +
      '<button type="button" class="btn" data-act="sel" data-v="all">' + s.all + '</button>' +
      '<button type="button" class="btn" data-act="sel" data-v="ot">' + s.ot + '</button>' +
      '<button type="button" class="btn" data-act="sel" data-v="nt">' + s.nt + '</button>' +
      '<button type="button" class="btn" data-act="sel" data-v="none">' + s.none + '</button></div>' +
      '<div class="testament">' + s.otTitle + '</div><div class="chips">' + chips(1, 39) + '</div>' +
      '<div class="testament">' + s.ntTitle + '</div><div class="chips">' + chips(40, 66) + '</div>';
  }

  function booksSummaryText() {
    var s = t();
    return s.booksSummary + ' · ' + (state.books.size ? state.books.size + ' ' + s.nBooks : s.allBooks);
  }

  function panelHtml() {
    var s = t();
    if (state.mode === 'level') {
      return '<div class="slider-box"><p class="help">' + s.levelHelp + '</p>' +
        '<output id="lvlOut">' + s.level + ' ' + state.level + '</output>' +
        '<small id="lvlName">' + lvlLabel(state.level) + '</small>' +
        '<input type="range" id="lvl" min="1" max="7" value="' + state.level + '" aria-label="' + s.level + '">' +
        '<div class="scale"><span>1 · ' + s.easy + '</span><span>7 · ' + s.hard + '</span></div></div>';
    }
    if (state.mode === 'group') {
      return '<p class="help">' + s.groupHelp + '</p><div class="groups">' +
        Object.keys(GROUPS).map(function (g) {
          return '<button type="button" class="gcard" data-act="group" data-v="' + g + '" aria-pressed="' + (state.group === g) + '">' +
            '<div><strong>' + s.groups[g][0] + '</strong><span>' + s.groups[g][1] + '</span></div></button>';
        }).join('') + '</div>';
    }
    if (state.mode === 'theme') {
      var lv = '';
      for (var i = 1; i <= 7; i++) lv += '<option value="' + i + '">' + i + ' · ' + lvlLabel(i) + '</option>';
      return '<p class="help">' + s.themeHelp + '</p><div class="themes">' +
        THEME_CATS.map(function (c) {
          return '<button type="button" class="theme" data-act="cat" data-v="' + c.id + '" aria-pressed="' + state.cats.has(c.id) + '">' +
            '<span class="ico" aria-hidden="true">' + c.icon + '</span><span>' + esc(c[state.lang]) + '</span></button>';
        }).join('') + '</div>' +
        '<div class="row2"><label class="sel"><span>' + s.from + '</span><select id="lo">' + lv + '</select></label>' +
        '<label class="sel"><span>' + s.to + '</span><select id="hi">' + lv + '</select></label></div>';
    }
    return '<p class="help">' + s.booksHelp + '</p>' + booksHtml();
  }

  function renderHome() {
    var s = t();
    state.view = 'home';
    document.body.classList.remove('kids');
    document.documentElement.lang = state.lang;
    document.getElementById('brandTag').textContent = s.tagline;
    document.getElementById('foot').textContent = s.foot;
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)); });
    var optBooks = state.mode === 'books' ? '' :
      '<details class="bookbox"' + (state.books.size ? ' open' : '') + '><summary id="bookSum">' + esc(booksSummaryText()) + '</summary>' +
      '<p class="help">' + s.booksHelpOpt + '</p>' + booksHtml() + '</details>';
    app.innerHTML =
      '<button type="button" class="kidsbanner" data-act="kids"><span class="kb-ico" aria-hidden="true">🧸</span>' +
      '<span class="kb-txt"><strong>' + s.kidsBanner + '</strong><small>' + s.kidsBannerSub + '</small></span><span class="kb-go" aria-hidden="true">›</span></button>' +
      '<section class="card">' +
      '<div class="tabs" role="tablist">' +
      ['level', 'group', 'theme', 'books'].map(function (m) {
        return '<button type="button" role="tab" class="tab" aria-selected="' + (state.mode === m) + '" data-act="mode" data-v="' + m + '">' + s['tab_' + m] + '</button>';
      }).join('') + '</div>' +
      '<div id="panel">' + panelHtml() + '</div>' + optBooks +
      '<div class="row"><span class="label">' + s.howMany + '</span><div class="seg">' +
      [5, 10, 15, 20].map(function (n) {
        return '<button type="button" class="segbtn" data-act="count" data-v="' + n + '" aria-pressed="' + (state.count === n) + '">' + n + '</button>';
      }).join('') + '</div></div>' +
      '<p id="avail" class="muted"></p>' +
      '<button type="button" id="startBtn" class="btn primary big" data-act="start">' + s.start + '</button>' +
      '</section>' +
      '<p class="live-link">' + s.live + ': <a href="host.html">' + s.liveHost + '</a> · <a href="play.html">' + s.liveJoin + '</a></p>';
    if (state.mode === 'theme') { document.getElementById('lo').value = state.lo; document.getElementById('hi').value = state.hi; }
    updateAvail();
  }

  function updateAvail() {
    var n = poolFor(state.view === 'kids' ? 'kids' : state.mode).length;
    var el = document.getElementById('avail');
    var btn = document.getElementById('startBtn');
    if (el) el.textContent = n ? t().available + ': ' + n : t().noneAvail;
    if (btn) btn.disabled = n === 0;
    var sum = document.getElementById('bookSum');
    if (sum) sum.textContent = booksSummaryText();
  }

  /* ---------- børnekirke ---------- */
  function renderKidsHome() {
    var s = t();
    state.view = 'kids';
    document.body.classList.add('kids');
    document.documentElement.lang = state.lang;
    app.innerHTML =
      '<button type="button" class="back" data-act="home">' + s.back + '</button>' +
      '<section class="card kidscard">' +
      '<div class="kids-hero"><div class="kh-emoji" aria-hidden="true">🧸📖🌈</div><h2>' + s.kidsTitle + '</h2><p>' + s.kidsHelp + '</p></div>' +
      '<div class="kchips">' + KIDS_BOOKS.map(function (b) {
        return '<label class="kchip"><input type="checkbox" data-kbook="' + b + '"' + (state.kidsBooks.has(b) ? ' checked' : '') + '><span><i aria-hidden="true">' + KID_EMOJI[b] + '</i>' + esc(bookName(b)) + '</span></label>';
      }).join('') + '</div>' +
      '<div class="row"><span class="label">' + s.kidsHowMany + '</span><div class="seg">' +
      [5, 10, 15].map(function (n) {
        return '<button type="button" class="segbtn" data-act="count" data-v="' + n + '" aria-pressed="' + (state.count === n) + '">' + n + '</button>';
      }).join('') + '</div></div>' +
      '<p id="avail" class="muted"></p>' +
      '<button type="button" id="startBtn" class="btn primary big" data-act="startkids">' + s.kidsStart + ' 🚀</button>' +
      '</section>';
    updateAvail();
  }

  /* ---------- quiz ---------- */
  function startQuiz(mode) {
    mode = mode || state.mode;
    var qs = pickQuestions(mode);
    if (!qs.length) return;
    markSeen(qs);
    state.playMode = mode;
    state.quiz = {
      items: qs.map(function (q) { return { q: q, order: shuffle([0, 1, 2, 3]) }; }),
      i: 0, score: 0, chosen: null, missed: []
    };
    state.view = 'quiz';
    document.body.classList.toggle('kids', mode === 'kids');
    try { history.pushState({ bq: 'quiz' }, ''); } catch (e) { /* ignore */ }
    renderQuiz();
    window.scrollTo(0, 0);
  }

  var KEYS = ['A', 'B', 'C', 'D'];
  var SHAPES = ['▲', '◆', '●', '■'];

  function splitEmoji(txt) {
    var m = /^((?:\p{Extended_Pictographic}️?(?:‍\p{Extended_Pictographic}️?)*)+)\s*/u.exec(txt);
    return m ? { e: m[1], t: txt.slice(m[0].length) } : { e: '', t: txt };
  }

  function quitQuiz(ask) {
    var z = state.quiz;
    if (ask && z && (z.i > 0 || z.chosen !== null) && state.view === 'quiz' && !confirm(t().quitConfirm)) return false;
    state.quiz = null;
    renderHome();
    window.scrollTo(0, 0);
    return true;
  }

  function renderQuiz() {
    var s = t(), z = state.quiz, it = z.items[z.i], q = it.q;
    var kids = state.playMode === 'kids';
    var answered = z.chosen !== null;
    var correctPos = it.order.indexOf(0);
    var qt = kids ? splitEmoji(q[state.lang].q) : { e: '', t: q[state.lang].q };
    var html = '<button type="button" class="back" data-act="quit">' + s.back + '</button><section class="card">' +
      '<div class="meta"><span>' + s.question + ' ' + (z.i + 1) + ' ' + s.of + ' ' + z.items.length + '</span><span>' +
      (kids ? '⭐ ' + z.score : s.score + ': ' + z.score) + '</span></div>' +
      '<div class="bar"><i style="width:' + ((z.i + (answered ? 1 : 0)) / z.items.length * 100) + '%"></i></div>' +
      (kids ? '' : '<span class="tag">' + esc(bookName(q.b)) + '</span>' + (q.c !== 'gen' ? '<span class="tag cat">' + esc(catLabel(q.c)) + '</span>' : '') + '<span class="tag">' + s.level + ' ' + q.l + '</span>') +
      (qt.e ? '<div class="qemoji" aria-hidden="true">' + qt.e + '</div>' : '') +
      '<h2 class="qtext">' + esc(qt.t) + '</h2><div class="options">';
    it.order.forEach(function (k, pos) {
      var cls = 'opt o' + pos;
      if (answered) {
        if (pos === correctPos) cls += ' correct';
        else if (pos === z.chosen) cls += ' wrong';
        else cls += ' dim';
      }
      html += '<button type="button" class="' + cls + '" data-act="answer" data-v="' + pos + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="k">' + (kids ? SHAPES[pos] : KEYS[pos]) + '</span><span>' + esc(optText(q, k)) + '</span></button>';
    });
    html += '</div>';
    if (answered) {
      var ok = z.chosen === correctPos;
      var x = q[state.lang].x;
      if (kids && x) x = x.replace(/^(vidste du|did you know)\??[\s:,–-]*/i, '').replace(/^./, function (c) { return c.toUpperCase(); });
      html += '<div class="feedback ' + (ok ? 'ok' : 'bad') + '" role="status">' + (ok ? (kids ? s.kidsRight : s.right) : (kids ? s.kidsWrong : s.wrong)) +
        '<small>' + (ok || kids ? '' : s.correctWas + ' ') + (kids ? '' : s.readMore + ' ' + esc(refText(q))) + '</small></div>' +
        (x ? '<div class="expl"><b>' + (kids ? '💡 ' + s.kidsNote : '💡 ' + s.note) + '</b><p>' + esc(x) + '</p></div>' : '') +
        '<button type="button" id="nextBtn" class="btn primary big" data-act="next">' + (z.i + 1 >= z.items.length ? s.finish : s.next) + '</button>';
    }
    html += '</section>';
    app.innerHTML = html;
    var nb = document.getElementById('nextBtn');
    if (nb) nb.focus();
  }

  function answer(pos) {
    var z = state.quiz;
    if (!z || z.chosen !== null) return;
    var it = z.items[z.i];
    z.chosen = pos;
    if (pos === it.order.indexOf(0)) z.score++;
    else z.missed.push({ q: it.q, chosenText: optText(it.q, it.order[pos]) });
    renderQuiz();
  }

  function next() {
    var z = state.quiz;
    if (z.i + 1 >= z.items.length) return renderResult();
    z.i++; z.chosen = null;
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function renderResult() {
    var s = t(), z = state.quiz, n = z.items.length, kids = state.playMode === 'kids';
    state.view = 'result';
    var pct = Math.round(z.score / n * 100);
    var html;
    if (kids) {
      var msg = pct === 100 ? s.kidsMsgs[0] : pct >= 70 ? s.kidsMsgs[1] : pct >= 40 ? s.kidsMsgs[2] : s.kidsMsgs[3];
      var stars = '';
      for (var i = 0; i < n; i++) stars += '<span class="' + (i < z.score ? 'on' : 'off') + '">⭐</span>';
      html = '<section class="card result kidsres"><div class="trophy" aria-hidden="true">🏆</div><h2>' + s.kidsResult + '</h2>' +
        '<div class="big">' + z.score + ' / ' + n + '</div><div class="pct">' + s.kidsStars + '</div>' +
        '<div class="stars" aria-hidden="true">' + stars + '</div><p><strong>' + msg + '</strong></p>';
    } else {
      var m = pct === 100 ? s.perfect : pct >= 85 ? s.msgs[1] : pct >= 65 ? s.msgs[2] : pct >= 40 ? s.msgs[0] : s.msgs[3];
      html = '<section class="card result"><p class="muted">' + s.result + '</p>' +
        '<div class="big">' + z.score + ' / ' + n + '</div><div class="pct">' + pct + '%</div><p><strong>' + m + '</strong></p>';
    }
    if (z.missed.length) {
      html += '<div class="review"><h3>' + (kids ? s.kidsMissed : s.missed) + '</h3>';
      z.missed.forEach(function (mm) {
        var d = mm.q[state.lang];
        html += '<div class="rev"><b>' + esc(kids ? splitEmoji(d.q).e + ' ' + splitEmoji(d.q).t : d.q) + '</b>' +
          (kids ? '' : '<div class="bad">' + s.yourAnswer + ': ' + esc(mm.chosenText) + '</div>') +
          '<div class="ok">' + s.correctAnswer + ': ' + esc(d.a) + '</div>' +
          (d.x ? '<div class="note">💡 ' + esc(d.x) + '</div>' : '') +
          (kids ? '' : '<div class="muted">' + s.readMore + ' ' + esc(refText(mm.q)) + '</div>') + '</div>';
      });
      html += '</div>';
    }
    html += '<div class="actions"><button type="button" class="btn primary big" data-act="again">' + (kids ? s.kidsAgain : s.again) + '</button>' +
      '<button type="button" class="btn" data-act="home">' + (kids ? s.kidsHome : s.home) + '</button></div></section>';
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  /* ---------- hændelser ---------- */
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act, v = el.dataset.v;
    if (act === 'mode') { state.mode = v; persist(); renderHome(); }
    else if (act === 'group') { state.group = v; renderHome(); }
    else if (act === 'cat') {
      if (state.cats.has(v)) state.cats.delete(v); else state.cats.add(v);
      persist(); el.setAttribute('aria-pressed', String(state.cats.has(v))); updateAvail();
    }
    else if (act === 'count') { state.count = parseInt(v, 10); document.querySelectorAll('[data-act="count"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === v)); }); }
    else if (act === 'sel') {
      var from = v === 'nt' ? 40 : 1, to = v === 'ot' ? 39 : 66;
      state.books = new Set();
      if (v !== 'none') for (var i = from; i <= to; i++) state.books.add(i);
      if (v === 'all' && state.mode !== 'books') state.books = new Set(); // uden for selvstudie = ingen begrænsning
      persist();
      document.querySelectorAll('[data-book]').forEach(function (c) { c.checked = state.books.has(parseInt(c.dataset.book, 10)); });
      updateAvail();
    }
    else if (act === 'start') startQuiz(state.mode);
    else if (act === 'startkids') startQuiz('kids');
    else if (act === 'kids') { renderKidsHome(); window.scrollTo(0, 0); }
    else if (act === 'answer') answer(parseInt(v, 10));
    else if (act === 'next') next();
    else if (act === 'again') startQuiz(state.playMode);
    else if (act === 'quit') { if (quitQuiz(true)) { try { if (history.state && history.state.bq) history.back(); } catch (e2) { /* ignore */ } } }
    else if (act === 'home') {
      if (state.view === 'result') { state.quiz = null; renderHome(); try { if (history.state && history.state.bq) history.back(); } catch (e3) { /* ignore */ } }
      else renderHome();
      window.scrollTo(0, 0);
    }
  });

  app.addEventListener('input', function (e) {
    if (e.target.id === 'lvl') {
      state.level = parseInt(e.target.value, 10);
      document.getElementById('lvlOut').textContent = t().level + ' ' + state.level;
      document.getElementById('lvlName').textContent = lvlLabel(state.level);
      persist();
    }
  });

  app.addEventListener('change', function (e) {
    var d = e.target.dataset || {};
    if (d.book) {
      var n = parseInt(d.book, 10);
      if (e.target.checked) state.books.add(n); else state.books.delete(n);
      persist(); updateAvail();
    } else if (d.kbook) {
      var k = parseInt(d.kbook, 10);
      if (e.target.checked) state.kidsBooks.add(k); else state.kidsBooks.delete(k);
      persist(); updateAvail();
    } else if (e.target.id === 'lo' || e.target.id === 'hi') {
      state.lo = parseInt(document.getElementById('lo').value, 10);
      state.hi = parseInt(document.getElementById('hi').value, 10);
      updateAvail();
    }
  });

  /* tilbage-knap/gestus på telefonen fører til forsiden */
  window.addEventListener('popstate', function () {
    if (state.view === 'quiz' || state.view === 'result') { state.quiz = null; renderHome(); window.scrollTo(0, 0); }
  });

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      state.lang = b.dataset.lang;
      save('bq_lang', state.lang);
      document.documentElement.lang = state.lang;
      document.querySelectorAll('.lang button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.lang === state.lang)); });
      document.getElementById('brandTag').textContent = t().tagline;
      document.getElementById('foot').textContent = t().foot;
      if (state.view === 'quiz') renderQuiz();
      else if (state.view === 'result') renderResult();
      else if (state.view === 'kids') renderKidsHome();
      else renderHome();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (state.view !== 'quiz' || !state.quiz || state.quiz.chosen !== null) return;
    var idx = ['1', '2', '3', '4'].indexOf(e.key);
    if (idx > -1) answer(idx);
  });

  renderHome();
})();
