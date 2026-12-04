/* Voci — app logic */
(function () {
  'use strict';

  var SAVED_KEY = 'voci.saved.v1';
  var PREFS_KEY = 'voci.prefs.v1';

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
  function sentenceKey(storyId, i) { return storyId + ':' + i; }
  function imgSrc(story) {
    if (typeof STORY_IMAGES_A !== 'undefined' && STORY_IMAGES_A[story.id]) return STORY_IMAGES_A[story.id];
    if (typeof STORY_IMAGES_B !== 'undefined' && STORY_IMAGES_B[story.id]) return STORY_IMAGES_B[story.id];
    return story.img;
  }

  var prefs = Object.assign({ trans: 'en', rate: 0.9 }, read(PREFS_KEY, {}));
  var saved = read(SAVED_KEY, []);
  if (!Array.isArray(saved)) saved = [];

  function savePrefs() { write(PREFS_KEY, prefs); }
  function saveSaved() { write(SAVED_KEY, saved); paintSavedCount(); }

  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  function paintSavedCount() {
    savedCountEl.textContent = String(saved.length);
    savedCountEl.classList.toggle('zero', saved.length === 0);
  }

  /* ---------------- speech ---------------- */
  var speech = {
    supported: typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined',
    voice: null,
    italianVoices: 0
  };

  function refreshVoices() {
    if (!speech.supported) return;
    var vs = window.speechSynthesis.getVoices() || [];
    var it = vs.filter(function (v) { return /^it([-_]|$)/i.test(v.lang || ''); });
    speech.italianVoices = it.length;
    speech.voice = it.filter(function (v) {
      return /natural|premium|enhanced|google/i.test(v.name || '');
    })[0] || it[0] || null;
    var status = document.getElementById('voiceStatus');
    if (status) status.textContent = voiceSummary();
  }

  function voiceSummary() {
    if (!speech.supported) return 'This browser cannot speak. You can still read the stories.';
    if (!speech.italianVoices) return 'No Italian voice found on this device. Sentences will still play with your default voice, which may sound wrong.';
    return 'Using: ' + (speech.voice ? speech.voice.name : 'Italian voice') + ' (' + speech.italianVoices + ' Italian voice' + (speech.italianVoices > 1 ? 's' : '') + ' available)';
  }

  if (speech.supported) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  var runToken = 0;
  var player = { active: false, storyId: null };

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

  function speakLine(text, onend) {
    if (!speech.supported) { if (onend) onend(); return; }
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'it-IT';
    if (speech.voice) u.voice = speech.voice;
    u.rate = Number(prefs.rate) || 0.9;
    u.pitch = 1;
    u.onend = function () { if (onend) onend(); };
    u.onerror = function () { if (onend) onend(); };
    window.speechSynthesis.speak(u);
  }

  function stopAll() {
    runToken++;
    if (speech.supported) window.speechSynthesis.cancel();
    player.active = false;
    player.storyId = null;
    clearHighlight();
    paintPlayButton();
  }

  function paintPlayButton() {
    var btn = document.getElementById('playAll');
    if (!btn) return;
    btn.innerHTML = player.active ? iconStop() + '<span>Stop</span>' : iconPlay() + '<span>Play story</span>';
    btn.classList.toggle('primary', !player.active);
  }

  function playStory(story, from) {
    if (!speech.supported) { toast('This browser cannot speak. Try Chrome, Edge or Safari.'); return; }
    stopAll();
    var token = ++runToken;
    player.active = true;
    player.storyId = story.id;
    paintPlayButton();
    var i = from || 0;

    function step() {
      if (token !== runToken) return;
      if (i >= story.lines.length) {
        player.active = false;
        clearHighlight();
        paintPlayButton();
        toast('Fine della storia');
        return;
      }
      highlight(story.id, i);
      var text = story.lines[i].it;
      i++;
      speakLine(text, function () {
        if (token !== runToken) return;
        setTimeout(function () { if (token === runToken) step(); }, 320);
      });
    }
    step();
  }

  function playSingle(story, index) {
    if (!speech.supported) { toast('This browser cannot speak. Try Chrome, Edge or Safari.'); return; }
    stopAll();
    var token = ++runToken;
    highlight(story.id, index);
    speakLine(story.lines[index].it, function () {
      if (token === runToken) clearHighlight();
    });
  }

  /* ---------------- saved sentences ---------------- */
  function isSaved(storyId, i) {
    var k = sentenceKey(storyId, i);
    return saved.some(function (s) { return s.id === k; });
  }

  function toggleSave(story, i) {
    var k = sentenceKey(storyIdOf(story), i);
    var at = -1;
    for (var j = 0; j < saved.length; j++) if (saved[j].id === k) { at = j; break; }
    if (at >= 0) {
      saved.splice(at, 1);
      saveSaved();
      toast('Removed from saved');
    } else {
      var line = story.lines[i];
      saved.unshift({
        id: k,
        storyId: story.id,
        storyTitle: story.title,
        it: line.it,
        en: line.en,
        ar: line.ar,
        at: Date.now()
      });
      saveSaved();
      toast('Saved · ' + saved.length + ' total');
    }
    paintSaveButtons(story.id);
  }

  function storyIdOf(story) { return story.id; }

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

  /* ---------------- views ---------------- */
  function renderLibrary() {
    var sentences = STORIES.reduce(function (n, s) { return n + s.lines.length; }, 0);
    var savedByStory = {};
    saved.forEach(function (s) { savedByStory[s.storyId] = (savedByStory[s.storyId] || 0) + 1; });

    var html = '';
    html += '<section class="hero">';
    html += '<p class="eyebrow">Italiano · A1–A2 · ' + STORIES.length + ' storie</p>';
    html += '<h1>Italian, one story at a time.</h1>';
    html += '<p>Short stories written for learners. Read along while a sentence is spoken, peek at the translation when you need it, and keep the sentences you want to remember.</p>';
    html += '<div class="hero-stats">';
    html += '<div class="stat"><b>' + STORIES.length + '</b>stories</div>';
    html += '<div class="stat"><b>' + sentences + '</b>sentences</div>';
    html += '<div class="stat"><b>' + saved.length + '</b>saved</div>';
    html += '</div></section>';

    html += '<div class="section-head"><h2>Library</h2><span>Tap a story to read and listen</span></div>';
    html += '<div class="grid">';
    STORIES.forEach(function (s) {
      var n = savedByStory[s.id] || 0;
      html += '<a class="card" href="#/story/' + s.id + '">';
      html += '<img class="card-img" src="' + imgSrc(s) + '" alt="Illustration for ' + esc(s.title) + '" loading="lazy" width="1200" height="675">';
      html += '<div class="card-body">';
      html += '<div class="card-meta" style="padding-top:0"><span class="pill lvl">' + s.level + '</span><span class="pill">' + esc(s.theme) + '</span></div>';
      html += '<h3>' + esc(s.title) + '</h3>';
      html += '<div class="en">' + esc(s.en) + '</div>';
      html += '<div class="card-meta"><span>' + s.lines.length + ' sentences</span><span>·</span><span>' + s.minutes + ' min</span>';
      if (n) html += '<span class="card-progress">' + n + ' saved</span>';
      html += '</div></div></a>';
    });
    html += '</div>';

    if (!speech.supported) {
      html += '<div class="panel" style="margin-top:26px"><div class="note"><b>Audio is not available in this browser.</b> Everything else works: text, translation, saved sentences. Open Voci in Chrome, Edge or Safari for the audio.</div></div>';
    }
    return html;
  }

  function renderStory(story) {
    var idx = STORIES.indexOf(story);
    var next = STORIES[(idx + 1) % STORIES.length];
    var html = '';
    html += '<div class="reader">';
    html += '<a class="back" href="#/">' + iconArrow() + ' All stories</a>';
    html += '<div class="reader-hero">';
    html += '<img src="' + imgSrc(story) + '" alt="Illustration for ' + esc(story.title) + '" width="1200" height="675">';
    html += '<div class="veil"></div>';
    html += '<div class="hero-text"><div class="tags"><span class="pill">' + story.level + '</span><span class="pill">' + story.lines.length + ' frasi</span></div>';
    html += '<h1>' + esc(story.title) + '</h1><div class="en">' + esc(story.en) + '</div></div></div>';

    html += '<div class="controls">';
    html += '<button class="btn primary" id="playAll" type="button">' + iconPlay() + '<span>Play story</span></button>';
    html += '<span class="ctrl-label">Speed</span><div class="seg" id="speedSeg">';
    [0.75, 0.9, 1.05].forEach(function (r) {
      html += '<button type="button" data-rate="' + r + '" aria-pressed="' + (Number(prefs.rate) === r ? 'true' : 'false') + '">' + (r === 1.05 ? '1×' : r + '×') + '</button>';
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
    html += '<a class="btn" href="#/saved">Saved sentences</a></div>';
    html += '</div>';
    return html;
  }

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
    html += '<div class="row"><div><div class="lbl">Speaking speed</div><div class="hint">0.9× is a calm reading pace.</div></div>';
    html += '<input type="range" id="rateRange" min="0.6" max="1.2" step="0.05" value="' + prefs.rate + '" aria-label="Speaking speed">';
    html += '<span id="rateVal" style="font-variant-numeric:tabular-nums;min-width:44px">' + Number(prefs.rate).toFixed(2) + '×</span></div>';
    html += '<div class="row"><div><div class="lbl">Voice</div><div class="hint" id="voiceStatus">' + esc(voiceSummary()) + '</div></div></div>';
    html += '</div>';

    html += '<div class="panel"><h2>Your data</h2>';
    html += '<div class="row"><div><div class="lbl">' + saved.length + ' saved sentence' + (saved.length === 1 ? '' : 's') + '</div><div class="hint">Stored in this browser\'s local storage. Clearing site data deletes them.</div></div>';
    html += '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="exportBtn2">Export</button><button class="btn" type="button" id="clearBtn2">Clear</button></div></div></div>';

    html += '<div class="panel"><h2>About</h2>';
    html += '<p>Voci is a small reader for Italian learners: five original stories, read-along audio, translation and a personal sentence collection. It installs to your home screen and works offline after the first visit.</p>';
    html += '<div class="note" style="margin-top:14px"><b>What is free and what is not.</b> Everything in Voci runs on your device and costs nothing: the stories, the audio (your browser\'s built-in Italian voice), the saved sentences. Live conversation practice with an AI tutor, like TalkPal\'s chat, needs a paid AI service per message, so it is not included here.</div>';
    html += '<p style="margin-top:14px;font-size:13px">Contact: famemad9@gmail.com</p>';
    html += '</div>';
    return html;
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

    document.getElementById('pPlay').onclick = function () { speakLine(item.it); };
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
    if (!saved.length) { toast('Nothing to export yet'); return; }
    var data = JSON.stringify({ app: 'Voci', exported: new Date().toISOString(), sentences: saved }, null, 2);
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
    if (!saved.length) { toast('Nothing to clear'); return; }
    if (!window.confirm('Delete all ' + saved.length + ' saved sentences? This cannot be undone.')) return;
    saved = [];
    saveSaved();
    route();
    toast('Saved sentences cleared');
  }

  /* ---------------- routing ---------------- */
  function route() {
    stopAll();
    var hash = (location.hash || '').replace(/^#/, '');
    if (!hash || hash === '/') hash = '/';
    var parts = hash.split('/').filter(Boolean);
    var navKey = 'library';
    var html = '';

    currentStory = null;
    if (parts[0] === 'story' && parts[1] && byId(parts[1])) {
      var story = byId(parts[1]);
      currentStory = story;
      html = renderStory(story);
      navKey = 'library';
      app.innerHTML = html;
      wireStory(story);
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
      var btns = speedSeg.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', btns[i] === b ? 'true' : 'false');
      if (player.active) playStory(story, 0);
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

  function wireSaved() {
    var practiceBtn = document.getElementById('practiceBtn');
    if (practiceBtn) practiceBtn.onclick = openPractice;
    var exportBtn = document.getElementById('exportBtn');
    if (exportBtn) exportBtn.onclick = exportSaved;
    var clearBtn = document.getElementById('clearBtn');
    if (clearBtn) clearBtn.onclick = clearSaved;
  }

  /* one delegated listener for the whole app, wired once */
  var currentStory = null;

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
      speakLine(word.getAttribute('data-word'));
      return;
    }
    var line = e.target.closest('.sentence .it');
    if (line && currentStory) {
      var li = line.closest('.sentence');
      playSingle(currentStory, Number(li.getAttribute('data-i')));
      return;
    }
    var play = e.target.closest('.saved-play');
    if (play) {
      var item = saved[Number(play.getAttribute('data-i'))];
      if (item) { stopAll(); speakLine(item.it); }
      return;
    }
    var del = e.target.closest('.saved-del');
    if (del) {
      saved.splice(Number(del.getAttribute('data-i')), 1);
      saveSaved();
      route();
      toast('Removed');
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

    var e1 = document.getElementById('exportBtn2');
    if (e1) e1.onclick = exportSaved;
    var c1 = document.getElementById('clearBtn2');
    if (c1) c1.onclick = clearSaved;
  }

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

  /* icons: PNG data URIs for the surfaces that need raster (iOS home screen) */
  if (typeof APP_ICON_192 !== 'undefined') {
    var apple = document.createElement('link');
    apple.rel = 'apple-touch-icon';
    apple.href = APP_ICON_192;
    document.head.appendChild(apple);
  }

  window.addEventListener('hashchange', route);
  paintSavedCount();
  route();
})();
