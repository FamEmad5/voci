/* Voci — app logic */
(function () {
  'use strict';

  var SAVED_KEY = 'voci.saved.v1';
  var PREFS_KEY = 'voci.prefs.v1';
  var NOTES_KEY = 'voci.notes.v1';
  var COURSE_KEY = 'voci.course.v1';

  var app = document.getElementById('app');
  var overlay = document.getElementById('overlay');
  var toastEl = document.getElementById('toast');
  var savedCountEl = document.getElementById('savedCount');
  var installBtn = document.getElementById('installBtn');

  function read(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key));
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function byId(id) {
    for (var i = 0; i < STORIES.length; i++) if (STORIES[i].id === id) return STORIES[i];
    return null;
  }
  function lessonById(id) {
    if (typeof COURSE === 'undefined') return null;
    for (var i = 0; i < COURSE.length; i++) if (COURSE[i].id === id) return COURSE[i];
    return null;
  }
  function sentenceKey(storyId, i) { return storyId + ':' + i; }
  function imgSrc(story) {
    if (typeof STORY_IMAGES_A !== 'undefined' && STORY_IMAGES_A[story.id]) return STORY_IMAGES_A[story.id];
    if (typeof STORY_IMAGES_B !== 'undefined' && STORY_IMAGES_B[story.id]) return STORY_IMAGES_B[story.id];
    if (typeof STORY_IMAGES_C !== 'undefined' && STORY_IMAGES_C[story.id]) return STORY_IMAGES_C[story.id];
    if (typeof STORY_IMAGES_D !== 'undefined' && STORY_IMAGES_D[story.id]) return STORY_IMAGES_D[story.id];
    return story.img;
  }

  var prefs = Object.assign({ trans: 'en', rate: 0.9, voice: '', online: true }, read(PREFS_KEY, {}));
  var saved = read(SAVED_KEY, []);
  if (!Array.isArray(saved)) saved = [];
  var notes = read(NOTES_KEY, []);
  if (!Array.isArray(notes)) notes = [];
  var courseState = read(COURSE_KEY, { done: {}, scores: {} });
  if (!courseState.done) courseState = { done: {}, scores: {} };

  function savePrefs() { write(PREFS_KEY, prefs); }
  function saveSaved() { write(SAVED_KEY, saved); paintSavedCount(); }
  function saveNotes() { write(NOTES_KEY, notes); }
  function saveCourse() { write(COURSE_KEY, courseState); }

  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  function paintSavedCount() {
    savedCountEl.textContent = String(saved.length);
    savedCountEl.classList.toggle('zero', saved.length === 0);
  }

  /* ---------------- device speech ---------------- */
  var speech = {
    supported: typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined',
    voices: [],
    voice: null
  };

  function refreshVoices() {
    if (!speech.supported) return;
    var vs = window.speechSynthesis.getVoices() || [];
    speech.voices = vs.filter(function (v) { return /^it([-_]|$)/i.test(v.lang || ''); });
    if (!speech.voices.length) speech.voices = vs;
    var chosen = null;
    if (prefs.voice) {
      chosen = speech.voices.filter(function (v) { return v.name === prefs.voice; })[0] || null;
    }
    if (!chosen) {
      chosen = speech.voices.filter(function (v) { return /natural|premium|enhanced|google|siri|elsa|alice|isabella|diego|luca|federica/i.test(v.name || ''); })[0] || speech.voices[0] || null;
    }
    speech.voice = chosen;
    var status = document.getElementById('voiceStatus');
    if (status) status.textContent = voiceSummary();
    var sel = document.getElementById('voiceSelect');
    if (sel) fillVoiceSelect(sel);
  }

  function voiceSummary() {
    if (!speech.supported) return 'This browser cannot speak. You can still read the stories and use the correction.';
    if (!speech.voices.length) return 'No Italian voice found on this device. Story audio still works because it is recorded, but examples will use the default voice.';
    return 'Examples use: ' + (speech.voice ? speech.voice.name : 'default voice') + ' (' + speech.voices.length + ' voice' + (speech.voices.length > 1 ? 's' : '') + ' available)';
  }

  function speakLine(text, onend) {
    if (!speech.supported) { if (onend) onend(); return; }
    var done = false;
    var finish = function () { if (done) return; done = true; if (onend) onend(); };
    var words = String(text).split(/\s+/).length;
    var rate = Number(prefs.rate) || 0.9;
    /* some browsers never fire onend (paused tab, missing voice pack): don't hang */
    var guard = setTimeout(finish, Math.max(2500, Math.round(words * 720 / rate)));
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'it-IT';
    if (speech.voice) u.voice = speech.voice;
    u.rate = rate;
    u.pitch = 1;
    u.onend = function () { clearTimeout(guard); finish(); };
    u.onerror = function () { clearTimeout(guard); finish(); };
    window.speechSynthesis.speak(u);
  }

  /* ---------------- story narration (recorded studio voice) ---------------- */
  var audioCache = {};
  var audioEl = null;

  function loadNarration(storyId) {
    if (audioCache[storyId]) return Promise.resolve(audioCache[storyId]);
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'au-' + storyId + '.js';
      s.async = true;
      s.onload = function () {
        var key = 'AUDIO_' + storyId.toUpperCase().replace(/-/g, '_');
        /* the narration files declare a top-level const, which is a global
           binding but not a window property, so look it up both ways */
        var g = window[key];
        if (!g) {
          try { g = (0, eval)('typeof ' + key + ' !== "undefined" ? ' + key + ' : null'); } catch (e) { g = null; }
        }
        if (!g || !g.src) { reject(new Error('no audio')); return; }
        audioCache[storyId] = g;
        resolve(g);
      };
      s.onerror = function () { reject(new Error('audio not available')); };
      document.head.appendChild(s);
    });
  }

  function ensureAudio(src) {
    if (!audioEl) {
      audioEl = new Audio();
      audioEl.preload = 'auto';
    }
    if (audioEl.src !== src) audioEl.src = src;
    return audioEl;
  }

  var player = { active: false, storyId: null, mode: 'story', marks: null, stopAt: 0, token: 0 };

  function clearHighlight() {
    var els = document.querySelectorAll('.sentence.speaking');
    for (var i = 0; i < els.length; i++) els[i].classList.remove('speaking');
  }

  function highlight(storyId, index) {
    clearHighlight();
    var el = document.querySelector('.sentence[data-story="' + storyId + '"][data-i="' + index + '"]');
    if (el) {
      el.classList.add('speaking');
      if (el.scrollIntoView) {
        try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { el.scrollIntoView(); }
      }
    }
  }

  function indexAt(marks, t) {
    var idx = 0;
    for (var i = 0; i < marks.length; i++) { if (t + 0.05 >= marks[i]) idx = i; else break; }
    return idx;
  }

  function stopAll() {
    player.token++;
    player.active = false;
    player.storyId = null;
    if (speech.supported) window.speechSynthesis.cancel();
    if (audioEl) { try { audioEl.pause(); } catch (e) {} }
    clearHighlight();
    paintPlayButton();
  }

  function paintPlayButton() {
    var btn = document.getElementById('playAll');
    if (!btn) return;
    btn.innerHTML = player.active ? iconStop() + '<span>Stop</span>' : iconPlay() + '<span>Play story</span>';
    btn.classList.toggle('primary', !player.active);
  }

  function playRecorded(story, a, start, token) {
    var el = ensureAudio(a.src);
    player.marks = a.marks;
    el.currentTime = a.marks[start] || 0;
    el.playbackRate = Number(prefs.rate) || 1;
    var onTime = function () {
      if (token !== player.token) return;
      highlight(story.id, indexAt(a.marks, el.currentTime));
    };
    el.addEventListener('timeupdate', onTime);
    el.onended = function () {
      el.removeEventListener('timeupdate', onTime);
      if (token !== player.token) return;
      player.active = false;
      clearHighlight();
      paintPlayButton();
      toast('Fine della storia');
    };
    /* called straight from the tap so the browser counts it as a user gesture */
    el.play().catch(function () {
      el.removeEventListener('timeupdate', onTime);
      fallbackStoryTTS(story, start, token);
    });
  }

  function playStory(story, from) {
    stopAll();
    var token = ++player.token;
    var start = from || 0;
    player.active = true;
    player.storyId = story.id;
    paintPlayButton();
    highlight(story.id, start);

    if (audioCache[story.id]) {
      playRecorded(story, audioCache[story.id], start, token);
      return;
    }
    loadNarration(story.id).then(function (a) {
      if (token !== player.token) return;
      playRecorded(story, a, start, token);
    }).catch(function () {
      fallbackStoryTTS(story, start, token);
    });
  }

  /* used only if the recorded audio cannot load */
  function fallbackStoryTTS(story, start, token) {
    var i = start;
    function step() {
      if (token !== player.token) return;
      if (i >= story.lines.length) {
        player.active = false; clearHighlight(); paintPlayButton();
        return;
      }
      highlight(story.id, i);
      var text = story.lines[i].it;
      i++;
      speakLine(text, function () {
        if (token !== player.token) return;
        setTimeout(function () { if (token === player.token) step(); }, 260);
      });
    }
    step();
  }

  function playOne(story, a, index, token) {
    var el = ensureAudio(a.src);
    var start = a.marks[index] || 0;
    var end = (index + 1 < a.marks.length) ? a.marks[index + 1] : null;
    el.currentTime = start;
    el.playbackRate = Number(prefs.rate) || 1;
    var onTime = function () {
      if (token !== player.token) return;
      if (end !== null && el.currentTime >= end - 0.06) {
        el.pause();
        el.removeEventListener('timeupdate', onTime);
        player.active = false;
        clearHighlight();
        paintPlayButton();
      }
    };
    el.addEventListener('timeupdate', onTime);
    el.onended = function () {
      el.removeEventListener('timeupdate', onTime);
      if (token !== player.token) return;
      player.active = false; clearHighlight(); paintPlayButton();
    };
    el.play().catch(function () { speakLine(story.lines[index].it); });
  }

  function playSingle(story, index) {
    stopAll();
    var token = ++player.token;
    player.active = true;
    player.storyId = story.id;
    paintPlayButton();
    highlight(story.id, index);
    if (audioCache[story.id]) { playOne(story, audioCache[story.id], index, token); return; }
    loadNarration(story.id).then(function (a) {
      if (token !== player.token) return;
      playOne(story, a, index, token);
    }).catch(function () {
      speakLine(story.lines[index].it, function () {
        if (token === player.token) { player.active = false; clearHighlight(); paintPlayButton(); }
      });
    });
  }

  /* ---------------- saved sentences ---------------- */
  function isSaved(storyId, i) {
    var k = sentenceKey(storyId, i);
    return saved.some(function (s) { return s.id === k; });
  }

  function toggleSave(story, i) {
    var k = sentenceKey(story.id, i);
    var at = -1;
    for (var j = 0; j < saved.length; j++) if (saved[j].id === k) { at = j; break; }
    if (at >= 0) {
      saved.splice(at, 1);
      saveSaved();
      toast('Removed from saved');
    } else {
      var line = story.lines[i];
      saved.unshift({
        id: k, storyId: story.id, storyTitle: story.title,
        it: line.it, en: line.en, ar: line.ar, at: Date.now()
      });
      saveSaved();
      toast('Saved · ' + saved.length + ' total');
    }
    paintSaveButtons(story.id);
  }

  function paintSaveButtons(storyId) {
    var btns = document.querySelectorAll('.save-btn[data-story="' + storyId + '"]');
    for (var i = 0; i < btns.length; i++) {
      var idx = Number(btns[i].getAttribute('data-i'));
      var on = isSaved(storyId, idx);
      btns[i].classList.toggle('on', on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      btns[i].setAttribute('aria-label', on ? 'Remove sentence from saved' : 'Save sentence');
      btns[i].innerHTML = on ? iconStarOn() : iconStar();
    }
  }

  /* ---------------- icons ---------------- */
  function iconPlay() { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>'; }
  function iconStop() { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>'; }
  function iconSpeaker() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3l4.5-3.5v12L7 14.5H4z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>'; }
  function iconStar() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="m12 4 2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/></svg>'; }
  function iconStarOn() { return '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><path d="m12 4 2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/></svg>'; }
  function iconTrash() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M6.5 7l.8 12.2a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7"/></svg>'; }
  function iconArrow() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'; }
  function iconMic() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'; }
  function iconCheck() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>'; }
  function iconPen() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4l10-10a2.5 2.5 0 0 0-3.5-3.5L4.5 16.5z"/><path d="M13.5 6.5l4 4"/></svg>'; }

  /* ---------------- views: library ---------------- */
  function renderLibrary() {
    var sentences = STORIES.reduce(function (n, s) { return n + s.lines.length; }, 0);
    var savedByStory = {};
    saved.forEach(function (s) { savedByStory[s.storyId] = (savedByStory[s.storyId] || 0) + 1; });
    var doneCount = Object.keys(courseState.done || {}).length;

    var html = '';
    html += '<section class="hero">';
    html += '<p class="eyebrow">Italiano · A1–A2 · ' + STORIES.length + ' storie</p>';
    html += '<h1>Italian, one story at a time.</h1>';
    html += '<p>Short stories written for learners, read by a studio voice. Read along while a sentence is spoken, peek at the translation, keep the sentences you want to remember, write your own and get them corrected.</p>';
    html += '<div class="hero-stats">';
    html += '<div class="stat"><b>' + STORIES.length + '</b>stories</div>';
    html += '<div class="stat"><b>' + sentences + '</b>sentences</div>';
    html += '<div class="stat"><b>' + saved.length + '</b>saved</div>';
    html += '</div></section>';

    html += '<a class="course-banner" href="#/corso">';
    html += '<div class="cb-text"><p class="eyebrow">Corso completo</p><h2>Italiano A1, from the alphabet to the restaurant</h2>';
    html += '<p>16 lessons in the order of a standard A1 syllabus: sounds, greetings, articles, the present tense, prepositions, possessives, the daily routine, food, the city. Every lesson has a short test.</p></div>';
    html += '<div class="cb-side"><b>' + doneCount + '/' + (typeof COURSE !== 'undefined' ? COURSE.length : 16) + '</b><span>lessons done</span></div>';
    html += '</a>';

    html += '<div class="section-head"><h2>Library</h2><span>Tap a story to read and listen</span></div>';
    html += '<div class="grid">';
    STORIES.forEach(function (s) {
      var n = savedByStory[s.id] || 0;
      html += '<a class="card" href="#/story/' + s.id + '">';
      html += '<img class="card-img" src="' + imgSrc(s) + '" alt="Illustration for ' + esc(s.title) + '" loading="lazy" width="800" height="450">';
      html += '<div class="card-body">';
      html += '<div class="card-meta" style="padding-top:0"><span class="pill lvl">' + s.level + '</span><span class="pill">' + esc(s.theme) + '</span></div>';
      html += '<h3>' + esc(s.title) + '</h3>';
      html += '<div class="en">' + esc(s.en) + '</div>';
      html += '<div class="card-meta"><span>' + s.lines.length + ' sentences</span><span>·</span><span>' + s.minutes + ' min</span>';
      if (n) html += '<span class="card-progress">' + n + ' saved</span>';
      html += '</div></div></a>';
    });
    html += '</div>';
    return html;
  }

  function renderStory(story) {
    var idx = STORIES.indexOf(story);
    var next = STORIES[(idx + 1) % STORIES.length];
    var html = '';
    html += '<div class="reader">';
    html += '<a class="back" href="#/">' + iconArrow() + ' All stories</a>';
    html += '<div class="reader-hero">';
    html += '<img src="' + imgSrc(story) + '" alt="Illustration for ' + esc(story.title) + '" width="800" height="450">';
    html += '<div class="veil"></div>';
    html += '<div class="hero-text"><div class="tags"><span class="pill">' + story.level + '</span><span class="pill">' + story.lines.length + ' frasi</span></div>';
    html += '<h1>' + esc(story.title) + '</h1><div class="en">' + esc(story.en) + '</div></div></div>';

    html += '<div class="controls">';
    html += '<button class="btn primary" id="playAll" type="button">' + iconPlay() + '<span>Play story</span></button>';
    html += '<span class="ctrl-label">Speed</span><div class="seg" id="speedSeg">';
    [0.75, 0.9, 1].forEach(function (r) {
      html += '<button type="button" data-rate="' + r + '" aria-pressed="' + (Number(prefs.rate) === r ? 'true' : 'false') + '">' + (r === 1 ? '1×' : r + '×') + '</button>';
    });
    html += '</div>';
    html += '<span class="ctrl-label">Translation</span><div class="seg" id="transSeg">';
    [['off', 'Off'], ['en', 'EN'], ['ar', 'ع']].forEach(function (p) {
      html += '<button type="button" data-trans="' + p[0] + '" aria-pressed="' + (prefs.trans === p[0] ? 'true' : 'false') + '">' + p[1] + '</button>';
    });
    html += '</div></div>';

    html += '<ol class="sentences">';
    story.lines.forEach(function (line, i) {
      var on = isSaved(story.id, i);
      var tr = '';
      if (prefs.trans === 'en') tr = '<div class="tr">' + esc(line.en) + '</div>';
      if (prefs.trans === 'ar') tr = '<div class="tr ar" lang="ar">' + esc(line.ar) + '</div>';
      html += '<li class="sentence" data-story="' + story.id + '" data-i="' + i + '">';
      html += '<div class="it" lang="it" role="button" tabindex="0" aria-label="Play sentence ' + (i + 1) + '">' + esc(line.it) + '</div>';
      html += '<div class="acts">';
      html += '<button class="ibtn play-btn" type="button" data-story="' + story.id + '" data-i="' + i + '" aria-label="Play sentence ' + (i + 1) + '">' + iconSpeaker() + '</button>';
      html += '<button class="ibtn save-btn' + (on ? ' on' : '') + '" type="button" data-story="' + story.id + '" data-i="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + (on ? 'Remove sentence from saved' : 'Save sentence') + '">' + (on ? iconStarOn() : iconStar()) + '</button>';
      html += '</div>';
      html += tr;
      html += '</li>';
    });
    html += '</ol>';

    html += '<div class="glossary"><h2>Parole nuove · key words</h2><div class="words">';
    story.words.forEach(function (w) {
      var sub = prefs.trans === 'ar' ? w.ar : w.en;
      html += '<button class="word" type="button" data-word="' + esc(w.it) + '"><b lang="it">' + esc(w.it) + '</b><span' + (prefs.trans === 'ar' ? ' lang="ar" dir="rtl"' : '') + '>' + esc(sub) + '</span></button>';
    });
    html += '</div></div>';

    html += '<div class="next-story"><a class="btn" href="#/story/' + next.id + '">Next: ' + esc(next.title) + '</a>';
    html += '<a class="btn" href="#/saved">Saved sentences</a>';
    html += '<a class="btn" href="#/scrivi">Scrivi tu · write your own</a></div>';
    html += '</div>';
    return html;
  }

  /* ---------------- views: course ---------------- */
  function renderCourse() {
    var html = '';
    var done = Object.keys(courseState.done || {}).length;
    html += '<div class="hero" style="margin-bottom:22px"><p class="eyebrow">Corso · Livello A1</p><h1>Italiano A1, in order</h1>';
    html += '<p>Sixteen lessons that follow the topics of a standard A1 syllabus, written for this app. Each one has a short explanation, examples you can hear, and a test. The tests are practice, not a certificate.</p>';
    html += '<div class="hero-stats"><div class="stat"><b>' + COURSE.length + '</b>lessons</div>';
    html += '<div class="stat"><b>' + done + '</b>done</div>';
    html += '<div class="stat"><b>' + COURSE.reduce(function (n, l) { return n + l.quiz.length; }, 0) + '</b>questions</div></div></div>';

    html += '<ol class="lesson-list">';
    COURSE.forEach(function (l) {
      var isDone = courseState.done[l.id];
      var score = courseState.scores[l.id];
      html += '<li class="lesson-row' + (isDone ? ' done' : '') + '">';
      html += '<a href="#/lezione/' + l.id + '">';
      html += '<span class="lnum">' + (isDone ? iconCheck() : l.n) + '</span>';
      html += '<span class="ltext"><b>' + esc(l.title) + '</b><span>' + esc(l.en) + '</span></span>';
      html += '<span class="lmeta">' + (score != null ? score + '/' + l.quiz.length : l.quiz.length + ' domande') + '</span>';
      html += '</a></li>';
    });
    html += '</ol>';
    return html;
  }

  function renderLesson(l) {
    var idx = COURSE.indexOf(l);
    var next = COURSE[idx + 1];
    var html = '';
    html += '<div class="reader lesson">';
    html += '<a class="back" href="#/corso">' + iconArrow() + ' Corso A1</a>';
    html += '<p class="eyebrow">Lezione ' + l.n + ' · A1</p>';
    html += '<h1>' + esc(l.title) + '</h1>';
    html += '<p class="lesson-en">' + esc(l.en) + '</p>';
    html += '<div class="goal"><div><span class="goal-label">Obiettivo</span><p>' + esc(l.goal) + '</p></div>';
    html += '<div class="goal-ar" lang="ar" dir="rtl">' + esc(l.goalAr) + '</div></div>';

    l.sections.forEach(function (s) {
      html += '<section class="lsec">';
      html += '<h2>' + esc(s.h) + '</h2>';
      html += '<div class="lbody">' + s.body + '</div>';
      if (s.table) {
        html += '<div class="table-wrap"><table><thead><tr>';
        s.table.head.forEach(function (h) { html += '<th>' + esc(h) + '</th>'; });
        html += '</tr></thead><tbody>';
        s.table.rows.forEach(function (row) {
          html += '<tr>';
          row.forEach(function (cell, ci) {
            html += (ci === 0 ? '<th scope="row">' + esc(cell) + '</th>' : '<td>' + esc(cell) + '</td>');
          });
          html += '</tr>';
        });
        html += '</tbody></table></div>';
      }
      if (s.ar) html += '<p class="ar-note" lang="ar" dir="rtl">' + esc(s.ar) + '</p>';
      html += '</section>';
    });

    html += '<section class="lsec"><h2>Esempi</h2><ul class="examples">';
    l.examples.forEach(function (e, i) {
      html += '<li class="example"><button class="ibtn ex-play" type="button" data-text="' + esc(e.it) + '" aria-label="Play example">' + iconSpeaker() + '</button>';
      html += '<div><div class="ex-it" lang="it">' + esc(e.it) + '</div>';
      html += '<div class="ex-en">' + esc(e.en) + '</div>';
      html += '<div class="ex-ar" lang="ar" dir="rtl">' + esc(e.ar) + '</div></div></li>';
    });
    html += '</ul></section>';

    html += '<section class="lsec quiz" id="quiz" data-lesson="' + l.id + '"><h2>Test · ' + l.quiz.length + ' domande</h2>';
    html += '<ol class="qlist">';
    l.quiz.forEach(function (q, qi) {
      html += '<li class="qitem" data-qi="' + qi + '">';
      html += '<p class="qtext">' + esc(q.q) + '</p>';
      html += '<div class="qopts">';
      q.opts.forEach(function (o, oi) {
        html += '<label class="qopt"><input type="radio" name="q' + qi + '" value="' + oi + '"><span>' + esc(o) + '</span></label>';
      });
      html += '</div>';
      html += '<p class="qwhy" hidden></p>';
      html += '</li>';
    });
    html += '</ol>';
    html += '<div class="quiz-actions"><button class="btn primary" id="checkQuiz" type="button">Check answers</button>';
    html += '<span id="quizScore" class="quiz-score" aria-live="polite"></span></div>';
    html += '</section>';

    html += '<div class="next-story">';
    if (next) html += '<a class="btn" href="#/lezione/' + next.id + '">Next: ' + esc(next.title) + '</a>';
    html += '<a class="btn" href="#/corso">All lessons</a></div>';
    html += '</div>';
    return html;
  }

  /* ---------------- views: scrivi (notes, correction, pronunciation) ---------------- */
  var draft = { text: '', target: '', corrected: null };

  function renderWrite() {
    var html = '';
    html += '<div class="reader">';
    html += '<p class="eyebrow">Scrivi · parla</p>';
    html += '<h1>Write in Italian</h1>';
    html += '<p class="lead">Write a few sentences, then press <b>Correggi</b>. Voci checks spelling and a set of grammar rules learners usually get wrong, and shows you what it changed and why.</p>';

    html += '<div class="panel write-panel">';
    html += '<label class="lbl" for="noteText">Il tuo testo</label>';
    html += '<textarea id="noteText" class="note-input" lang="it" spellcheck="false" placeholder="Oggi sono andato al mercato e ho comprato...">' + esc(draft.text) + '</textarea>';
    html += '<div class="write-actions">';
    html += '<button class="btn primary" id="correctBtn" type="button">' + iconPen() + 'Correggi</button>';
    html += '<button class="btn" id="speakNote" type="button">' + iconSpeaker() + 'Ascolta</button>';
    html += '<button class="btn" id="saveNote" type="button">Salva nota</button>';
    html += '<button class="btn" id="clearNote" type="button">Pulisci</button>';
    html += '</div>';
    html += '<div id="corrOut" class="corr-out"></div>';
    html += '</div>';

    html += '<div class="panel pron-panel">';
    html += '<h2>Pronuncia</h2>';
    html += '<p class="hint">Read the sentence aloud. The browser turns your voice into text, and Voci compares it with the sentence word by word.</p>';
    html += '<div class="pron-target" id="pronTarget" lang="it">' + esc(draft.target || pickPronTarget()) + '</div>';
    html += '<div class="write-actions">';
    html += '<button class="btn primary" id="pronRecord" type="button">' + iconMic() + '<span>Registra</span></button>';
    html += '<button class="btn" id="pronNew" type="button">Un\'altra frase</button>';
    html += '<button class="btn" id="pronDictate" type="button">Dettare nel testo</button>';
    html += '</div>';
    html += '<div id="pronOut" class="pron-out"></div>';
    html += '</div>';

    html += '<div class="panel">';
    html += '<h2>Le tue note</h2>';
    if (!notes.length) {
      html += '<p class="hint">Nothing saved yet. Write something, correct it, then press <b>Salva nota</b>.</p>';
    } else {
      html += '<ul class="notes-list">';
      notes.forEach(function (n, i) {
        html += '<li class="note-item"><div class="note-text" lang="it">' + esc(n.text) + '</div>';
        if (n.corrected && n.corrected !== n.text) html += '<div class="note-corr" lang="it">' + esc(n.corrected) + '</div>';
        html += '<div class="note-meta">' + new Date(n.at).toLocaleDateString() + '</div>';
        html += '<div class="note-acts"><button class="ibtn note-play" type="button" data-i="' + i + '" aria-label="Play note">' + iconSpeaker() + '</button>';
        html += '<button class="ibtn note-open" type="button" data-i="' + i + '" aria-label="Edit note">' + iconPen() + '</button>';
        html += '<button class="ibtn note-del" type="button" data-i="' + i + '" aria-label="Delete note">' + iconTrash() + '</button></div></li>';
      });
      html += '</ul>';
    }
    html += '</div>';

    html += '<div class="panel disclosure">';
    html += '<h2>What happens to your text</h2>';
    if (window.VociAI && VociAI.ready()) {
      var ac = VociAI.cfg(), ap = VociAI.PROVIDERS[ac.provider];
      html += '<p><b>AI correction is on.</b> When you press Correggi, your text is sent to ' + esc(ap.label) + ' (' + esc(ap.host) + ') with your own API key. When you press "Ask AI for tips" after a pronunciation try, the target sentence and the words the recogniser heard are sent there too (never audio). ' + esc(ap.dataNote) + ' In this mode LanguageTool is not used. If the AI fails, the built-in rules run on the device.</p>';
    }
    html += '<p><b>Spelling check (built-in mode).</b> When you press Corregi and AI is off, your text is sent once to LanguageTool (api.languagetool.org), a free public service, to look for spelling mistakes. Nothing is stored by Voci. You can turn this off in Settings; the local grammar rules keep working.</p>';
    html += '<p><b>Pronunciation.</b> The recording is not saved by Voci. Your browser sends the audio to its own speech service (Google in Chrome) to turn it into text, and only the text comes back.</p>';
    html += '<p><b>Notes</b> stay in this browser only.</p>';
    html += '</div>';

    html += '</div>';
    return html;
  }

  function pickPronTarget() {
    var pool = [];
    saved.forEach(function (s) { pool.push(s.it); });
    STORIES.forEach(function (st) { st.lines.forEach(function (l) { pool.push(l.it); }); });
    if (!pool.length) return 'Mi chiamo Foma e sono egiziano.';
    return pool[Math.floor(Math.random() * pool.length)];
  }

  /* ---- correction ---- */
  function wordDiff(a, b) {
    var A = a.split(/(\s+)/).filter(function (x) { return x !== ''; });
    var B = b.split(/(\s+)/).filter(function (x) { return x !== ''; });
    var n = A.length, m = B.length;
    var dp = [];
    for (var i = 0; i <= n; i++) { dp.push(new Array(m + 1).fill(0)); }
    for (i = 1; i <= n; i++) {
      for (var j = 1; j <= m; j++) {
        dp[i][j] = A[i - 1] === B[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    var ops = [];
    var x = n, y = m;
    while (x > 0 && y > 0) {
      if (A[x - 1] === B[y - 1]) { ops.push({ t: 'same', v: B[y - 1] }); x--; y--; }
      else if (dp[x - 1][y] >= dp[x][y - 1]) { ops.push({ t: 'del', v: A[x - 1] }); x--; }
      else { ops.push({ t: 'add', v: B[y - 1] }); y--; }
    }
    while (x > 0) { ops.push({ t: 'del', v: A[x - 1] }); x--; }
    while (y > 0) { ops.push({ t: 'add', v: B[y - 1] }); y--; }
    return ops.reverse();
  }

  function diffHtml(before, after) {
    var ops = wordDiff(before, after);
    /* group neighbouring changes so a replacement always shows removed-then-added */
    var groups = [];
    var cur = null;
    ops.forEach(function (o) {
      if (o.t === 'same') { cur = null; groups.push({ same: true, items: [o] }); return; }
      if (!cur) { cur = { same: false, dels: [], adds: [] }; groups.push(cur); }
      if (o.t === 'del') cur.dels.push(o.v); else cur.adds.push(o.v);
    });
    var out = '';
    groups.forEach(function (g) {
      if (g.same) {
        g.items.forEach(function (o) {
          out += /^\s+$/.test(o.v) ? o.v : esc(o.v);
        });
        return;
      }
      var dels = g.dels.join(' ');
      var adds = g.adds.join(' ');
      if (dels) out += '<del>' + esc(dels) + '</del>';
      if (adds) out += (dels ? ' ' : '') + '<ins>' + esc(adds) + '</ins>';
      out += ' ';
    });
    return out.trim();
  }

  function issueListHtml(issues) {
    if (!issues.length) return '';
    var html = '<ul class="issues">';
    issues.forEach(function (it) {
      html += '<li class="issue ' + it.kind + '">';
      html += '<div class="issue-fix"><span class="bad">' + esc(it.original) + '</span> → <span class="good">' + esc(it.replacement) + '</span></div>';
      html += '<div class="issue-why">' + esc(it.why) + (it.online ? ' <span class="tag">LanguageTool</span>' : '') + '</div>';
      if (it.whyAr) html += '<div class="issue-ar" lang="ar" dir="rtl">' + esc(it.whyAr) + '</div>';
      html += '</li>';
    });
    html += '</ul>';
    return html;
  }

  function runCorrection() {
    var ta = document.getElementById('noteText');
    var out = document.getElementById('corrOut');
    if (!ta || !out) return;
    var text = ta.value;
    draft.text = text;
    if (!text.trim()) { out.innerHTML = '<p class="hint">Write something first.</p>'; return; }
    if (text.length > 8000) { out.innerHTML = '<p class="hint">Keep it under 8000 characters so the free service can handle it.</p>'; return; }

    if (window.VociAI && VociAI.ready()) {
      out.innerHTML = '<p class="hint">L\'AI sta controllando…</p>';
      VociAI.correct(text).then(function (r) {
        draft.corrected = r.corrected;
        var html = '<div class="corr-head"><h3>Testo corretto</h3><button class="btn small" id="applyCorr" type="button">Use corrected text</button></div>';
        html += '<div class="corr-text" lang="it">' + diffHtml(text, r.corrected) + '</div>';
        if (!r.issues.length) html += '<p class="ok-note">' + iconCheck() + ' Nessun errore trovato dall\'AI. It can still miss things, so read it once more.</p>';
        else { html += '<h3 class="issues-head">' + r.issues.length + ' correzion' + (r.issues.length === 1 ? 'e' : 'i') + '</h3>' + issueListHtml(r.issues); }
        if (r.tip || r.tipAr) html += '<div class="note ai-tip">' + (r.tip ? '<div>' + esc(r.tip) + '</div>' : '') + (r.tipAr ? '<div lang="ar" dir="rtl">' + esc(r.tipAr) + '</div>' : '') + '</div>';
        html += '<p class="hint tiny">Checked by AI (' + esc(r.model) + '). AI can be wrong: if a correction looks strange, ask your teacher or compare with the course.</p>';
        out.innerHTML = html;
        var ab = document.getElementById('applyCorr');
        if (ab) ab.onclick = function () { ta.value = r.corrected; draft.text = r.corrected; toast('Correzione applicata'); };
      }).catch(function (err) {
        runRuleCorrection(text, ta, out, 'The AI check failed (' + (err && err.message ? err.message : 'error') + '), so the built-in rules were used instead.');
      });
      return;
    }
    runRuleCorrection(text, ta, out, '');
  }

  function runRuleCorrection(text, ta, out, notice) {
    out.innerHTML = '<p class="hint">Controllo…</p>';
    var local = VociCorrect.localCheck(text);
    var step1 = VociCorrect.applyIssues(text, local);

    function finish(online, onlineIssues, onlineError) {
      var issues = local.concat(onlineIssues || []);
      draft.corrected = online;
      var html = '';
      html += '<div class="corr-head"><h3>Testo corretto</h3>';
      html += '<button class="btn small" id="applyCorr" type="button">Use corrected text</button></div>';
      html += '<div class="corr-text" lang="it">' + diffHtml(text, online) + '</div>';
      if (!issues.length) {
        html += '<p class="ok-note">' + iconCheck() + ' Nessun errore trovato tra quelli che Voci controlla. It does not prove the sentence is perfect: word order and style are not checked.</p>';
      } else {
        html += '<h3 class="issues-head">' + issues.length + ' correzion' + (issues.length === 1 ? 'e' : 'i') + '</h3>';
        html += issueListHtml(issues);
      }
      if (notice) html = '<p class="warn">' + esc(notice) + '</p>' + html;
      if (onlineError) {
        html += '<p class="hint">Online spelling check did not answer (' + esc(onlineError) + '), so only the local rules ran.</p>';
      }
      out.innerHTML = html;
      var applyBtn = document.getElementById('applyCorr');
      if (applyBtn) applyBtn.onclick = function () {
        ta.value = online;
        draft.text = online;
        toast('Correzione applicata');
      };
    }

    if (!prefs.online) { finish(step1, [], null); return; }
    VociCorrect.onlineCheck(step1).then(function (onlineIssues) {
      var final = VociCorrect.applyIssues(step1, onlineIssues);
      finish(final, onlineIssues, null);
    }).catch(function (err) {
      finish(step1, [], err && err.message ? err.message : 'network');
    });
  }

  /* ---- pronunciation ---- */
  var pron = { rec: null, active: false, mode: 'check' };

  /* In the Android app (Capacitor) the WebView has no speech recogniser, so a small shim
     gives the same events from the native speech plugin. In a browser nothing changes. */
  function isNative() {
    return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }
  function NativeSR() {
    var self = this, P = window.Capacitor.registerPlugin('SpeechRecognition');
    var last = '', handles = [], ended = false;
    self.lang = 'it-IT';
    function cleanup() { handles.forEach(function (h) { try { h.remove(); } catch (e) {} }); handles = []; }
    function finish() {
      if (ended) return; ended = true; cleanup();
      if (last && self.onresult) self.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: last }], { isFinal: true })] });
      if (self.onend) self.onend();
    }
    self.start = function () {
      P.requestPermissions().then(function (perm) {
        if (perm && perm.speechRecognition && perm.speechRecognition !== 'granted') {
          if (self.onerror) self.onerror({ error: 'not-allowed' }); return;
        }
        return Promise.all([
          P.addListener('partialResults', function (d) {
            var t = d && d.matches && d.matches[0];
            if (t) { last = t; if (self.onresult) self.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: t }], { isFinal: false })] }); }
          }),
          P.addListener('listeningState', function (d) { if (d && d.status === 'stopped') setTimeout(finish, 200); })
        ]).then(function (hs) {
          handles = hs;
          return P.start({ language: self.lang || 'it-IT', maxResults: 1, partialResults: true, popup: false });
        });
      }).catch(function (e) {
        cleanup();
        if (self.onerror) self.onerror({ error: /permission/i.test(String(e && e.message)) ? 'not-allowed' : 'network' });
      });
    };
    self.stop = function () { P.stop().catch(function () {}); setTimeout(finish, 600); };
  }
  function srCtor() {
    if (isNative()) return NativeSR;
    return window.SpeechRecognition || window.webkitSpeechRecognition;
  }
  function srSupport() {
    return !!srCtor();
  }

  function startRecognition(mode) {
    var Ctor = srCtor();
    var out = document.getElementById('pronOut');
    if (!Ctor) {
      out.innerHTML = '<p class="warn">This browser cannot listen. Open Voci in Chrome on Android or Safari on iPhone to use the pronunciation check.</p>';
      return;
    }
    if (pron.active && pron.rec) { try { pron.rec.stop(); } catch (e) {} }
    var target = mode === 'check' ? (document.getElementById('pronTarget').textContent || '') : '';
    var r = new Ctor();
    pron.rec = r;
    pron.active = true;
    pron.mode = mode;
    r.lang = 'it-IT';
    r.interimResults = true;
    r.continuous = false;
    r.maxAlternatives = 1;

    var btn = document.getElementById('pronRecord');
    if (btn) { btn.classList.add('recording'); btn.innerHTML = iconMic() + '<span>Ferma</span>'; }
    out.innerHTML = '<p class="hint listening">In ascolto… parla ora.</p>';

    var finalText = '';
    r.onresult = function (ev) {
      var interim = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var res = ev.results[i];
        if (res.isFinal) finalText += res[0].transcript + ' ';
        else interim += res[0].transcript + ' ';
      }
      var live = (finalText + interim).trim();
      if (live) out.innerHTML = '<p class="heard-live"><b>Ho sentito:</b> <span lang="it">' + esc(live) + '</span></p>';
    };
    r.onerror = function (ev) {
      pron.active = false;
      if (btn) { btn.classList.remove('recording'); btn.innerHTML = iconMic() + '<span>Registra</span>'; }
      var msg = ev.error === 'not-allowed' ? 'The microphone is blocked. Allow the microphone for this page in your browser settings and try again.'
        : ev.error === 'no-speech' ? 'I did not hear anything. Try again, a little closer to the microphone.'
        : ev.error === 'network' ? 'The speech service did not answer. Check your connection and try again.'
        : 'Recording stopped (' + ev.error + ').';
      out.innerHTML = '<p class="warn">' + esc(msg) + '</p>';
    };
    r.onend = function () {
      pron.active = false;
      if (btn) { btn.classList.remove('recording'); btn.innerHTML = iconMic() + '<span>Registra</span>'; }
      var heard = finalText.trim();
      if (!heard) return;
      if (pron.mode === 'dictate') {
        var ta = document.getElementById('noteText');
        if (ta) { ta.value = (ta.value ? ta.value + ' ' : '') + heard; draft.text = ta.value; }
        out.innerHTML = '<p class="hint">Aggiunto al testo. Press <b>Correggi</b> to check it.</p>';
        return;
      }
      renderPronResult(target, heard);
    };
    try { r.start(); } catch (e) {
      out.innerHTML = '<p class="warn">Could not start the microphone: ' + esc(e.message || 'unknown error') + '</p>';
    }
  }

  function renderPronResult(target, heard) {
    var out = document.getElementById('pronOut');
    var res = VociCorrect.compare(target, heard);
    var wordsHtml = '';
    res.pieces.forEach(function (p) {
      if (!p.word) { wordsHtml += p.text; return; }
      wordsHtml += p.ok ? '<span class="w-ok">' + esc(p.text) + '</span>' : '<span class="w-bad">' + esc(p.text) + '</span>';
    });
    var verdict = res.score >= 90 ? 'Ottimo, si capisce benissimo.'
      : res.score >= 70 ? 'Buono: qualche parola non è arrivata chiara.'
      : res.score >= 40 ? 'Metà strada: riascolta la frase e riprova più lentamente.'
      : 'Riprova: il riconoscitore ha capito poco. Ascolta prima la frase.';

    var html = '';
    html += '<div class="pron-score"><b>' + res.score + '%</b><span>' + res.matched + ' / ' + res.total + ' parole riconosciute</span></div>';
    html += '<p class="pron-verdict">' + esc(verdict) + '</p>';
    html += '<div class="pron-words" lang="it">' + wordsHtml + '</div>';
    html += '<p class="heard"><b>Ho sentito:</b> <span lang="it">' + esc(heard) + '</span></p>';
    if (res.extra.length) html += '<p class="hint">In più: ' + esc(res.extra.join(', ')) + '</p>';
    html += '<div class="pron-actions2"><button class="btn small" id="pronListen" type="button">' + iconSpeaker() + 'Ascolta la frase</button>';
    html += '<button class="btn small" id="pronAgain" type="button">Riprova</button></div>';
    html += '<p class="hint tiny">The check only knows which words the recogniser heard. It cannot judge your accent, rhythm or intonation, and a word you said well can still be marked red if the recogniser guessed another word.</p>';
    if (window.VociAI && VociAI.ready()) html += '<div class="pron-actions2"><button class="btn small primary" id="pronAI" type="button">Ask AI for tips</button></div><div id="pronAIOut"></div>';
    out.innerHTML = html;

    var aiBtn = document.getElementById('pronAI');
    if (aiBtn) aiBtn.onclick = function () {
      var box = document.getElementById('pronAIOut');
      box.innerHTML = '<p class="hint">L\'AI sta guardando…</p>';
      VociAI.pronounce(target, heard).then(function (r) {
        var h = '<div class="note ai-tip">';
        if (r.summary) h += '<div>' + esc(r.summary) + '</div>';
        if (r.summaryAr) h += '<div lang="ar" dir="rtl">' + esc(r.summaryAr) + '</div>';
        h += '</div>';
        if (r.tips.length) {
          h += '<ul class="issues">';
          r.tips.forEach(function (t) {
            h += '<li class="issue style"><div class="issue-fix"><span class="good" lang="it">' + esc(t.word) + '</span>' + (t.heard ? ' <span class="bad" lang="it">' + esc(t.heard) + '</span>' : '') + '</div>';
            h += '<div class="issue-why">' + esc(t.tip) + '</div>';
            if (t.tipAr) h += '<div class="issue-ar" lang="ar" dir="rtl">' + esc(t.tipAr) + '</div></li>';
            else h += '</li>';
          });
          h += '</ul>';
        }
        h += '<p class="hint tiny">AI (' + esc(r.model) + ') sees only the two texts, not your voice, so these are guesses from what the recogniser heard.</p>';
        box.innerHTML = h;
      }).catch(function (err) {
        box.innerHTML = '<p class="warn">The AI did not answer (' + esc(err && err.message ? err.message : 'error') + ').</p>';
      });
    };

    var listen = document.getElementById('pronListen');
    if (listen) listen.onclick = function () { speakLine(target); };
    var again = document.getElementById('pronAgain');
    if (again) again.onclick = function () { startRecognition('check'); };
  }

  /* ---------------- views: saved ---------------- */
  function renderSaved() {
    var html = '';
    html += '<div class="hero" style="margin-bottom:22px"><p class="eyebrow">Your collection</p><h1>Saved sentences</h1>';
    html += '<p>Everything you saved lives in this browser only. Nothing is uploaded anywhere.</p></div>';

    if (!saved.length) {
      html += '<div class="empty"><h2>Nothing saved yet</h2><p>Open a story and tap the star next to a sentence you want to keep.</p>';
      html += '<p style="margin-top:14px"><a class="btn primary" href="#/">Go to the stories</a></p></div>';
      return html;
    }

    html += '<div class="saved-toolbar">';
    html += '<button class="btn primary" type="button" id="practiceBtn">Practice these</button>';
    html += '<button class="btn" type="button" id="exportBtn">Export as JSON</button>';
    html += '<button class="btn" type="button" id="clearBtn">Clear all</button>';
    html += '</div>';

    html += '<ul class="saved-list">';
    saved.forEach(function (s, i) {
      var tr = prefs.trans === 'ar'
        ? '<div class="tr ar" lang="ar">' + esc(s.ar) + '</div>'
        : '<div class="tr">' + esc(s.en) + '</div>';
      html += '<li class="saved-item">';
      html += '<div class="it" lang="it">' + esc(s.it) + '</div>';
      html += tr;
      html += '<div class="src"><a href="#/story/' + s.storyId + '">' + esc(s.storyTitle) + '</a></div>';
      html += '<div class="acts">';
      html += '<button class="ibtn saved-play" type="button" data-i="' + i + '" aria-label="Play sentence">' + iconSpeaker() + '</button>';
      html += '<button class="ibtn saved-del" type="button" data-i="' + i + '" aria-label="Remove sentence">' + iconTrash() + '</button>';
      html += '</div></li>';
    });
    html += '</ul>';
    return html;
  }

  /* ---------------- views: settings ---------------- */
  function renderSettings() {
    var html = '';
    html += '<div class="hero" style="margin-bottom:22px"><p class="eyebrow">Voci</p><h1>Settings</h1>';
    html += '<p>Small adjustments. They stay on this device.</p></div>';

    html += '<div class="panel"><h2>Translation language</h2>';
    html += '<div class="row"><div><div class="lbl">Show translations in</div><div class="hint">The reader shows one translation under each Italian sentence.</div></div>';
    html += '<div class="seg" id="settingsTrans">';
    [['en', 'English'], ['ar', 'العربية'], ['off', 'Off']].forEach(function (p) {
      html += '<button type="button" data-trans="' + p[0] + '" aria-pressed="' + (prefs.trans === p[0] ? 'true' : 'false') + '">' + p[1] + '</button>';
    });
    html += '</div></div></div>';

    html += '<div class="panel"><h2>Audio</h2>';
    html += '<div class="row"><div><div class="lbl">Story speed</div><div class="hint">The stories are recorded at a calm pace. This slows them down or speeds them up.</div></div>';
    html += '<input type="range" id="rateRange" min="0.6" max="1.2" step="0.05" value="' + prefs.rate + '" aria-label="Speaking speed">';
    html += '<span id="rateVal" style="font-variant-numeric:tabular-nums;min-width:44px">' + Number(prefs.rate).toFixed(2) + '×</span></div>';
    html += '<div class="row"><div><div class="lbl">Device voice (examples, words, your notes)</div><div class="hint" id="voiceStatus">' + esc(voiceSummary()) + '</div></div></div>';
    html += '<div class="row"><div><div class="lbl">Choose the device voice</div><div class="hint">The stories always use the recorded studio voice. Everything else uses this voice.</div></div>';
    html += '<div class="voice-row"><select id="voiceSelect" aria-label="Device voice"></select><button class="btn small" id="voicePreview" type="button">Prova</button></div></div>';
    html += '</div>';

    html += '<div class="panel"><h2>Correction</h2>';
    html += '<div class="row"><div><div class="lbl">Online spelling check</div><div class="hint">Sends your text to LanguageTool (api.languagetool.org) when you press Corregi. Turn it off and only the local grammar rules run.</div></div>';
    html += '<button class="btn" id="onlineToggle" type="button" aria-pressed="' + (prefs.online ? 'true' : 'false') + '">' + (prefs.online ? 'On' : 'Off') + '</button></div></div>';

    var ai = VociAI.cfg(), aip = VociAI.PROVIDERS[ai.provider];
    html += '<div class="panel" id="aiPanel"><h2>AI correction (your own key)</h2>';
    html += '<p>Optional. Paste a free API key and Correggi uses a strong AI model, with reasons in English and Arabic. The key stays in this browser or app only. It is not in the code and not on GitHub. The built-in rules are the fallback.</p>';
    html += '<div class="row"><div><div class="lbl">Service</div></div><div class="seg" id="aiProvider">';
    Object.keys(VociAI.PROVIDERS).forEach(function (k) {
      html += '<button type="button" data-prov="' + k + '" aria-pressed="' + (ai.provider === k ? 'true' : 'false') + '">' + esc(VociAI.PROVIDERS[k].label) + '</button>';
    });
    html += '</div></div>';
    html += '<div class="row col"><div><div class="lbl"><label for="aiKey">API key</label></div><div class="hint">Get a free key at <a href="' + aip.keyUrl + '" target="_blank" rel="noopener">' + esc(aip.keyUrl.replace('https://', '')) + '</a>. ' + (ai.key ? 'A key is saved on this device (hidden).' : 'No key saved yet.') + '</div></div>';
    html += '<input id="aiKey" class="text-input" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (ai.key ? '•••••••• (saved, paste a new one to replace)' : 'Paste your key here') + '"></div>';
    html += '<div class="row col"><div><div class="lbl"><label for="aiModel">Model (optional)</label></div><div class="hint">Leave empty for the default (' + esc(aip.models[0]) + '). If a model is busy or missing, Voci tries ' + esc(aip.models.slice(1).join(', ')) + '.</div></div>';
    html += '<input id="aiModel" class="text-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(ai.model || '') + '" placeholder="' + esc(aip.models[0]) + '"></div>';
    html += '<div class="write-actions"><button class="btn primary" id="aiSave" type="button">Save and test</button>';
    html += '<button class="btn" id="aiToggle" type="button" aria-pressed="' + (ai.enabled !== false ? 'true' : 'false') + '">' + (ai.enabled !== false ? 'AI on' : 'AI off') + '</button>';
    html += '<button class="btn" id="aiRemove" type="button">Remove key</button></div>';
    html += '<div id="aiStatus" class="hint" role="status"></div>';
    html += '<div class="note" style="margin-top:12px"><b>What is sent.</b> Only the text you write (and, if you ask for pronunciation tips, the target sentence plus what the recogniser heard), to ' + esc(aip.label) + ' (' + esc(aip.host) + '), only when you press the button. ' + esc(aip.dataNote) + '</div></div>';

    html += '<div class="panel"><h2>Your data</h2>';
    html += '<div class="row"><div><div class="lbl">' + saved.length + ' saved sentence' + (saved.length === 1 ? '' : 's') + ' · ' + notes.length + ' note' + (notes.length === 1 ? '' : 's') + '</div><div class="hint">Stored in this browser\'s local storage. Clearing site data deletes them.</div></div>';
    html += '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="exportBtn2">Export</button><button class="btn" type="button" id="clearBtn2">Clear</button></div></div></div>';

    html += '<div class="panel"><h2>About</h2>';
    html += '<p>Voci is a reader and a small course for Italian learners: ' + STORIES.length + ' original stories with recorded narration, a 16-lesson A1 course with tests, a correction page and a pronunciation check. It installs to your home screen and works offline after the first visit.</p>';
    html += '<div class="note" style="margin-top:14px"><b>What is honest about it.</b> The stories are read by a recorded neural voice, so they sound the same on every device. The correction is not a complete grammar checker: it catches spelling and a fixed set of learner mistakes, and it says so when it finds nothing. The pronunciation check only knows what the browser\'s speech service heard. Live conversation with an AI tutor, like TalkPal\'s chat, needs a paid service per message and is not included.</div>';
    html += '<p style="margin-top:14px;font-size:13px">Contact: famemad9@gmail.com</p>';
    html += '</div>';
    return html;
  }

  function fillVoiceSelect(sel) {
    var html = '';
    if (!speech.voices.length) html += '<option value="">No voices found</option>';
    speech.voices.forEach(function (v) {
      html += '<option value="' + esc(v.name) + '"' + (speech.voice && speech.voice.name === v.name ? ' selected' : '') + '>' + esc(v.name) + ' · ' + esc(v.lang) + '</option>';
    });
    sel.innerHTML = html;
  }

  /* ---------------- practice overlay ---------------- */
  var practice = { order: [], index: 0, revealed: false };

  function openPractice() {
    if (!saved.length) { toast('Save a sentence first'); return; }
    practice.order = saved.map(function (_, i) { return i; });
    for (var i = practice.order.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = practice.order[i]; practice.order[i] = practice.order[j]; practice.order[j] = t;
    }
    practice.index = 0;
    practice.revealed = false;
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    paintPractice();
  }

  function closePractice() {
    overlay.classList.add('hidden');
    overlay.innerHTML = '';
    document.body.style.overflow = '';
    stopAll();
  }

  function paintPractice() {
    var item = saved[practice.order[practice.index]];
    if (!item) { closePractice(); return; }
    var tr = prefs.trans === 'ar'
      ? '<div class="card-tr ar" lang="ar">' + (practice.revealed ? esc(item.ar) : '&nbsp;') + '</div>'
      : '<div class="card-tr">' + (practice.revealed ? esc(item.en) : '&nbsp;') + '</div>';

    var html = '';
    html += '<div class="practice">';
    html += '<div class="top"><h2>Practice</h2><button class="ibtn" type="button" id="pClose" aria-label="Close practice">✕</button></div>';
    html += '<div class="card-it" lang="it">' + esc(item.it) + '</div>';
    html += tr;
    html += '<div class="actions">';
    html += '<button class="btn primary" type="button" id="pPlay">' + iconSpeaker() + ' Listen</button>';
    html += '<button class="btn" type="button" id="pReveal">' + (practice.revealed ? 'Hide translation' : 'Show translation') + '</button>';
    html += '<button class="btn" type="button" id="pNext">Next</button>';
    html += '</div>';
    html += '<div class="progress">' + (practice.index + 1) + ' / ' + practice.order.length + ' · from ' + esc(item.storyTitle) + '</div>';
    html += '</div>';
    overlay.innerHTML = html;

    document.getElementById('pPlay').onclick = function () {
      var story = byId(item.storyId);
      if (story) playSingle(story, Number(String(item.id).split(':')[1]));
      else speakLine(item.it);
    };
    document.getElementById('pReveal').onclick = function () { practice.revealed = !practice.revealed; paintPractice(); };
    document.getElementById('pNext').onclick = function () {
      practice.index = (practice.index + 1) % practice.order.length;
      practice.revealed = false;
      paintPractice();
    };
    document.getElementById('pClose').onclick = closePractice;
  }

  /* ---------------- export / clear ---------------- */
  function exportSaved() {
    if (!saved.length && !notes.length) { toast('Nothing to export yet'); return; }
    var data = JSON.stringify({ app: 'Voci', exported: new Date().toISOString(), sentences: saved, notes: notes }, null, 2);
    try {
      var blob = new Blob([data], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'voci-sentences.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      toast('Downloaded voci-sentences.json');
    } catch (e) {
      toast('Could not export in this browser');
    }
  }

  function clearSaved() {
    if (!saved.length && !notes.length) { toast('Nothing to clear'); return; }
    if (!window.confirm('Delete all saved sentences and notes? This cannot be undone.')) return;
    saved = [];
    notes = [];
    saveSaved();
    saveNotes();
    route();
    toast('Cleared');
  }

  /* ---------------- routing ---------------- */
  var currentStory = null;
  var currentLesson = null;

  function route() {
    stopAll();
    var hash = (location.hash || '').replace(/^#/, '');
    if (!hash) hash = '/';
    var parts = hash.split('/').filter(Boolean);
    var navKey = 'library';
    var html = '';

    currentStory = null;
    currentLesson = null;

    if (parts[0] === 'story' && parts[1] && byId(parts[1])) {
      var story = byId(parts[1]);
      currentStory = story;
      app.innerHTML = renderStory(story);
      wireStory(story);
    } else if (parts[0] === 'corso') {
      navKey = 'corso';
      app.innerHTML = renderCourse();
    } else if (parts[0] === 'lezione' && parts[1] && lessonById(parts[1])) {
      navKey = 'corso';
      currentLesson = lessonById(parts[1]);
      app.innerHTML = renderLesson(currentLesson);
      wireLesson(currentLesson);
    } else if (parts[0] === 'scrivi') {
      navKey = 'scrivi';
      app.innerHTML = renderWrite();
      wireWrite();
    } else if (parts[0] === 'saved') {
      navKey = 'saved';
      app.innerHTML = renderSaved();
      wireSaved();
    } else if (parts[0] === 'settings') {
      navKey = 'settings';
      app.innerHTML = renderSettings();
      wireSettings();
    } else {
      app.innerHTML = renderLibrary();
    }

    var links = document.querySelectorAll('.nav a');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('data-nav') === navKey) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    }
    paintSavedCount();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function wireStory(story) {
    /* warm the recorded narration so the first tap can start it inside the tap */
    loadNarration(story.id).then(function (a) { ensureAudio(a.src); }).catch(function () {});
    var playAll = document.getElementById('playAll');
    if (playAll) playAll.onclick = function () {
      if (player.active && player.storyId === story.id) stopAll();
      else playStory(story, 0);
    };

    var speedSeg = document.getElementById('speedSeg');
    if (speedSeg) speedSeg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-rate]');
      if (!b) return;
      prefs.rate = Number(b.getAttribute('data-rate'));
      savePrefs();
      if (audioEl) audioEl.playbackRate = prefs.rate;
      var btns = speedSeg.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', btns[i] === b ? 'true' : 'false');
    });

    var transSeg = document.getElementById('transSeg');
    if (transSeg) transSeg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-trans]');
      if (!b) return;
      prefs.trans = b.getAttribute('data-trans');
      savePrefs();
      route();
    });
  }

  function wireLesson(l) {
    var check = document.getElementById('checkQuiz');
    if (check) check.onclick = function () {
      var right = 0;
      var quizEl = document.getElementById('quiz');
      var items = quizEl.querySelectorAll('.qitem');
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var qi = Number(item.getAttribute('data-qi'));
        var q = l.quiz[qi];
        var picked = item.querySelector('input:checked');
        var why = item.querySelector('.qwhy');
        var opts = item.querySelectorAll('.qopt');
        for (var k = 0; k < opts.length; k++) opts[k].classList.remove('right', 'wrong');
        if (!picked) {
          why.hidden = false;
          why.innerHTML = '<span class="q-answer">Risposta: ' + esc(q.opts[q.a]) + '</span> — ' + esc(q.why);
          continue;
        }
        var val = Number(picked.value);
        if (val === q.a) { right++; opts[val].classList.add('right'); }
        else { opts[val].classList.add('wrong'); opts[q.a].classList.add('right'); }
        why.hidden = false;
        why.innerHTML = (val === q.a ? '<span class="q-right">Giusto.</span> ' : '<span class="q-wrong">Risposta giusta: ' + esc(q.opts[q.a]) + '.</span> ') + esc(q.why);
      }
      var scoreEl = document.getElementById('quizScore');
      scoreEl.textContent = right + ' / ' + l.quiz.length;
      courseState.done[l.id] = true;
      courseState.scores[l.id] = right;
      saveCourse();
      if (right === l.quiz.length) toast('Tutte giuste. Bravo.');
    };
  }

  function wireSaved() {
    var practiceBtn = document.getElementById('practiceBtn');
    if (practiceBtn) practiceBtn.onclick = openPractice;
    var exportBtn = document.getElementById('exportBtn');
    if (exportBtn) exportBtn.onclick = exportSaved;
    var clearBtn = document.getElementById('clearBtn');
    if (clearBtn) clearBtn.onclick = clearSaved;
  }

  function wireWrite() {
    var ta = document.getElementById('noteText');
    var correctBtn = document.getElementById('correctBtn');
    if (correctBtn) correctBtn.onclick = runCorrection;

    if (ta) ta.addEventListener('input', function () { draft.text = ta.value; });

    var speak = document.getElementById('speakNote');
    if (speak) speak.onclick = function () {
      var text = ta ? ta.value.trim() : '';
      if (!text) { toast('Write something first'); return; }
      stopAll();
      speakLine(text);
    };

    var save = document.getElementById('saveNote');
    if (save) save.onclick = function () {
      var text = ta ? ta.value.trim() : '';
      if (!text) { toast('Write something first'); return; }
      notes.unshift({ text: text, corrected: draft.corrected && draft.corrected !== text ? draft.corrected : '', at: Date.now() });
      saveNotes();
      toast('Nota salvata');
      route();
    };

    var clear = document.getElementById('clearNote');
    if (clear) clear.onclick = function () {
      draft.text = ''; draft.corrected = null;
      if (ta) ta.value = '';
      var out = document.getElementById('corrOut');
      if (out) out.innerHTML = '';
    };

    var recBtn = document.getElementById('pronRecord');
    if (recBtn) recBtn.onclick = function () {
      if (pron.active) { try { pron.rec.stop(); } catch (e) {} return; }
      startRecognition('check');
    };
    var newBtn = document.getElementById('pronNew');
    if (newBtn) newBtn.onclick = function () {
      var t = pickPronTarget();
      draft.target = t;
      var el = document.getElementById('pronTarget');
      if (el) el.textContent = t;
      var out = document.getElementById('pronOut');
      if (out) out.innerHTML = '';
    };
    var dictBtn = document.getElementById('pronDictate');
    if (dictBtn) dictBtn.onclick = function () {
      if (pron.active) { try { pron.rec.stop(); } catch (e) {} return; }
      startRecognition('dictate');
    };
  }

  function wireSettings() {
    var seg = document.getElementById('settingsTrans');
    if (seg) seg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-trans]');
      if (!b) return;
      prefs.trans = b.getAttribute('data-trans');
      savePrefs();
      route();
    });

    var range = document.getElementById('rateRange');
    var val = document.getElementById('rateVal');
    if (range) range.addEventListener('input', function () {
      prefs.rate = Number(range.value);
      if (val) val.textContent = Number(prefs.rate).toFixed(2) + '×';
      savePrefs();
    });

    var sel = document.getElementById('voiceSelect');
    if (sel) {
      fillVoiceSelect(sel);
      sel.addEventListener('change', function () {
        prefs.voice = sel.value;
        speech.voice = speech.voices.filter(function (v) { return v.name === sel.value; })[0] || speech.voice;
        savePrefs();
        var status = document.getElementById('voiceStatus');
        if (status) status.textContent = voiceSummary();
      });
    }
    var preview = document.getElementById('voicePreview');
    if (preview) preview.onclick = function () {
      stopAll();
      speakLine('Buongiorno, questa è la voce che leggerà gli esempi.');
    };

    var toggle = document.getElementById('onlineToggle');
    if (toggle) toggle.onclick = function () {
      prefs.online = !prefs.online;
      savePrefs();
      toggle.textContent = prefs.online ? 'On' : 'Off';
      toggle.setAttribute('aria-pressed', prefs.online ? 'true' : 'false');
    };

    var provSeg = document.getElementById('aiProvider');
    if (provSeg) provSeg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-prov]');
      if (!b) return;
      var c = VociAI.cfg();
      if (c.provider !== b.getAttribute('data-prov')) { c.provider = b.getAttribute('data-prov'); c.key = ''; c.model = ''; VociAI.save(c); }
      route();
    });
    var aiStatus = document.getElementById('aiStatus');
    var aiSave = document.getElementById('aiSave');
    if (aiSave) aiSave.onclick = function () {
      var c = VociAI.cfg();
      var k = document.getElementById('aiKey').value.trim();
      if (k) c.key = k;
      c.model = document.getElementById('aiModel').value.trim();
      c.enabled = true;
      if (!c.key) { aiStatus.textContent = 'Paste a key first.'; return; }
      VociAI.save(c);
      document.getElementById('aiKey').value = '';
      aiStatus.textContent = 'Testing…';
      VociAI.test().then(function (m) { aiStatus.textContent = 'Works. Using ' + m + '.'; toast('AI connected'); })
        .catch(function (err) { aiStatus.textContent = 'Saved, but the test failed: ' + (err && err.message ? err.message : 'error') + (err && (err.status === 400 || err.status === 401 || err.status === 403) ? ' (check the key)' : ''); });
    };
    var aiToggle = document.getElementById('aiToggle');
    if (aiToggle) aiToggle.onclick = function () {
      var c = VociAI.cfg(); c.enabled = c.enabled === false; VociAI.save(c); route();
    };
    var aiRemove = document.getElementById('aiRemove');
    if (aiRemove) aiRemove.onclick = function () {
      if (!window.confirm('Remove the saved API key from this device?')) return;
      VociAI.clear(); route(); toast('Key removed');
    };

    var e1 = document.getElementById('exportBtn2');
    if (e1) e1.onclick = exportSaved;
    var c1 = document.getElementById('clearBtn2');
    if (c1) c1.onclick = clearSaved;
  }

  /* one delegated listener for the whole app, wired once */
  app.addEventListener('click', function (e) {
    var playBtn = e.target.closest('.play-btn');
    if (playBtn && currentStory) {
      playSingle(currentStory, Number(playBtn.getAttribute('data-i')));
      return;
    }
    var saveBtn = e.target.closest('.save-btn');
    if (saveBtn && currentStory) {
      toggleSave(currentStory, Number(saveBtn.getAttribute('data-i')));
      return;
    }
    var word = e.target.closest('.word');
    if (word) {
      stopAll();
      speakLine(word.getAttribute('data-word'));
      return;
    }
    var line = e.target.closest('.sentence .it');
    if (line && currentStory) {
      var li = line.closest('.sentence');
      playSingle(currentStory, Number(li.getAttribute('data-i')));
      return;
    }
    var ex = e.target.closest('.ex-play');
    if (ex) {
      stopAll();
      speakLine(ex.getAttribute('data-text'));
      return;
    }
    var play = e.target.closest('.saved-play');
    if (play) {
      var item = saved[Number(play.getAttribute('data-i'))];
      if (item) {
        var st = byId(item.storyId);
        stopAll();
        if (st) playSingle(st, Number(String(item.id).split(':')[1]));
        else speakLine(item.it);
      }
      return;
    }
    var del = e.target.closest('.saved-del');
    if (del) {
      saved.splice(Number(del.getAttribute('data-i')), 1);
      saveSaved();
      route();
      toast('Removed');
      return;
    }
    var nPlay = e.target.closest('.note-play');
    if (nPlay) {
      var nt = notes[Number(nPlay.getAttribute('data-i'))];
      if (nt) { stopAll(); speakLine(nt.text); }
      return;
    }
    var nOpen = e.target.closest('.note-open');
    if (nOpen) {
      var note = notes[Number(nOpen.getAttribute('data-i'))];
      if (note) {
        draft.text = note.text;
        draft.corrected = note.corrected || null;
        location.hash = '#/scrivi';
        route();
      }
      return;
    }
    var nDel = e.target.closest('.note-del');
    if (nDel) {
      notes.splice(Number(nDel.getAttribute('data-i')), 1);
      saveNotes();
      route();
      toast('Nota cancellata');
    }
  });

  app.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var it = e.target.closest('.sentence .it');
    if (!it || !currentStory) return;
    e.preventDefault();
    var li = it.closest('.sentence');
    playSingle(currentStory, Number(li.getAttribute('data-i')));
  });

  /* ---------------- install prompt + service worker ---------------- */
  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.classList.remove('hidden');
  });
  installBtn.addEventListener('click', function () {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(function () {
      deferredPrompt = null;
      installBtn.classList.add('hidden');
    });
  });
  window.addEventListener('appinstalled', function () {
    installBtn.classList.add('hidden');
    toast('Voci installed');
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.classList.contains('hidden')) closePractice();
  });

  if (speech.supported) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  window.addEventListener('hashchange', route);
  paintSavedCount();
  route();
})();
