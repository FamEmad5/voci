/* Voci — Italian correction helpers.
   Layer 1: a local rule engine for the mistakes learners at A1–A2 actually make.
   Layer 2: an optional online spell check with LanguageTool (only when the user presses Corregi).
   Neither layer is a full grammar checker: it changes what it can explain. */
(function (global) {
  'use strict';

  var ACCENTS = { 'à':'a','á':'a','è':'e','é':'e','ì':'i','í':'i','ò':'o','ó':'o','ù':'u','ú':'u','î':'i','ï':'i','û':'u' };
  function stripAccents(s) {
    return String(s || '').replace(/[àáèéìíòóùúîïû]/g, function (c) { return ACCENTS[c] || c; });
  }
  function norm(s) {
    return stripAccents(String(s || '').toLowerCase())
      .replace(/[’‘]/g, "'")
      .replace(/[.,;:!?"«»()\[\]]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  var ART = {
    'a':  { 'il':'al','lo':'allo',"l'":"all'",'la':'alla','i':'ai','gli':'agli','le':'alle' },
    'di': { 'il':'del','lo':'dello',"l'":"dell'",'la':'della','i':'dei','gli':'degli','le':'delle' },
    'da': { 'il':'dal','lo':'dallo',"l'":"dall'",'la':'dalla','i':'dai','gli':'dagli','le':'dalle' },
    'in': { 'il':'nel','lo':'nello',"l'":"nell'",'la':'nella','i':'nei','gli':'negli','le':'nelle' },
    'su': { 'il':'sul','lo':'sullo',"l'":"sull'",'la':'sulla','i':'sui','gli':'sugli','le':'sulle' }
  };

  var MASC_A = ['problema','problemi','sistema','programma','tema','cinema','clima','pianeta','poema','dramma',
    'autista','turista','artista','giornalista','dentista','ottimista','pessimista','analista','collega','atleta',
    'idioma','schema','fantasma','diploma','telegramma','panorama','poeta','pilota','musicista','farmacista','pilota'];

  var ACCENT_WORDS = {
    'perche':'perché','piu':'più','cosi':'così','citta':'città','pero':'però','gia':'già','puo':'può',
    'lunedi':'lunedì','martedi':'martedì','mercoledi':'mercoledì','giovedi':'giovedì','venerdi':'venerdì',
    'universita':'università','qualita':'qualità','felicita':'felicità','difficolta':'difficoltà',
    'possibilita':'possibilità','societa':'società','verita':'verità','attivita':'attività','realta':'realtà',
    'liberta':'libertà','caffe':'caffè','ventitre':'ventitré'
  };

  var PARTICIPLES = ['andato','andata','andati','andate','venuto','venuta','venuti','venute','arrivato','arrivata',
    'arrivati','arrivate','partito','partita','partiti','partite','tornato','tornata','tornati','tornate',
    'uscito','uscita','usciti','uscite','entrato','entrata','entrati','entrate','rimasto','rimasta','rimasti',
    'rimaste','nato','nata','nati','nate','morto','morta','morti','morte','stato','stata','stati','state',
    'diventato','diventata','diventati','diventate','rimasto','restato','restata'];

  var ADJ_AFTER_E = ['stanco','stanca','stanchi','stanche','contento','contenta','felice','pronto','pronta',
    'sicuro','sicura','italiano','italiana','egiziano','egiziana','grande','piccolo','piccola','bello','bella',
    'bravo','brava','simpatico','simpatica','alto','alta','basso','bassa','giovane','vecchio','vecchia',
    'nuovo','nuova','importante','possibile','difficile','facile','vero','falso','mio','mia','tuo','tua','suo','sua',
    'nostro','vostro','qui','qua','li','la','molto','poco','troppo','sempre','ancora','adesso','oggi'];

  var HO_TO_SONO = { 'ho':'sono','hai':'sei','ha':'è','abbiamo':'siamo','avete':'siete','hanno':'sono' };
  var SONO_TO_HO = { 'sono':'ho','sei':'hai','è':'ha','siamo':'abbiamo','siete':'avete' };
  var SUBJ_VERB = { 'io':'sono','tu':'sei','lui':'è','lei':'è','noi':'siamo','voi':'siete','loro':'sono' };

  function capLike(original, replacement) {
    if (!original || !replacement) return replacement;
    if (original.charAt(0) === original.charAt(0).toUpperCase() && original.charAt(0) !== original.charAt(0).toLowerCase()) {
      return replacement.charAt(0).toUpperCase() + replacement.slice(1);
    }
    return replacement;
  }

  function localCheck(text) {
    var issues = [];
    var t = String(text || '');
    function add(start, end, original, replacement, kind, why, whyAr) {
      if (original === replacement) return;
      issues.push({ start: start, end: end, original: original, replacement: replacement,
        kind: kind, why: why, whyAr: whyAr || '' });
    }

    /* 1. a il / di la / in il ... -> one word */
    t.replace(/\b(a|di|da|in|su)\s+(il|lo|la|l'|i|gli|le)\b/gi, function (m, prep, art, off) {
      var rep = ART[prep.toLowerCase()] && ART[prep.toLowerCase()][art.toLowerCase()];
      if (rep) add(off, off + m.length, m, rep, 'grammar',
        '“' + prep + ' + ' + art + '” becomes one word: ' + rep + '.', 'حرف الجر بيتحد مع الأداة في كلمة واحدة.');
      return m;
    });

    /* 2. article + vowel -> apostrophe */
    t.replace(/\b(la|lo|una)\s+([aeiouàèéìòù][a-zàèéìòù']*)/gi, function (m, art, word, off) {
      var a = art.toLowerCase(), w = word.toLowerCase();
      if (a === 'una') {
        if (MASC_A.indexOf(w) >= 0) return m;
        add(off, off + m.length, m, capLike(m, "un'" + word), 'grammar',
          'Feminine words starting with a vowel take “un’”: un’' + word + '.',
          'الكلمة مؤنث وبتدأ بحرف متحرك، فبتاخد un’');
      } else {
        add(off, off + m.length, m, capLike(m, "l'" + word), 'grammar',
          'Words starting with a vowel take “l’”: l’' + word + '.', 'الكلمة بتبدأ بحرف متحرك، فالأداة بتبقى l’');
      }
      return m;
    });

    /* 3. della amica -> dell'amica */
    t.replace(/\b(della|dello|nella|nello|sulla|sullo|alla|allo|dalla|dallo|questa|questo|quella|quello)\s+([aeiou][a-zàèéìòù']*)/gi, function (m, word, next, off) {
      var w = word.toLowerCase();
      var rep = w.slice(0, -1) + "'" + next;
      add(off, off + m.length, m, capLike(m, rep), 'grammar',
        'Before a vowel, ' + word + ' loses its last letter: ' + rep + '.', 'قبل حرف متحرك، الكلمة بتخسر آخر حرف.');
      return m;
    });

    /* 4. un studente -> uno studente, il studente -> lo studente, i studenti -> gli studenti, i amici -> gli amici */
    var SCOM = '(s[bcdfglmnpqrtvz][a-zàèéìòù]+|z[a-zàèéìòù]+|gn[a-zàèéìòù]+|ps[a-zàèéìòù]+|x[a-zàèéìòù]+|y[a-zàèéìòù]+|i[aeiou])';
    t.replace(new RegExp('\\bun\\s+' + SCOM, 'gi'), function (m, w, off) {
      add(off, off + m.length, m, capLike(m, 'uno ' + w), 'grammar', 'Before s+consonant, z, gn, ps, x, y use “uno”.', 'قبل s+ساكن أو z أو gn بنقول uno.');
      return m;
    });
    t.replace(new RegExp('\\bil\\s+' + SCOM, 'gi'), function (m, w, off) {
      add(off, off + m.length, m, capLike(m, 'lo ' + w), 'grammar', 'Before s+consonant, z, gn, ps, x, y use “lo”.', 'قبل s+ساكن أو z أو gn بنقول lo.');
      return m;
    });
    t.replace(new RegExp('\\bi\\s+' + SCOM, 'gi'), function (m, w, off) {
      add(off, off + m.length, m, capLike(m, 'gli ' + w), 'grammar', 'Masculine plural before a vowel or s+consonant takes “gli”.', 'الجمع المذكر بياخد gli.');
      return m;
    });
    t.replace(/\bi\s+([aeiou][a-zàèéìòù]+)/gi, function (m, w, off) {
      add(off, off + m.length, m, capLike(m, 'gli ' + w), 'grammar', 'Masculine plural before a vowel takes “gli”.', 'الجمع المذكر قبل حرف متحرك بياخد gli.');
      return m;
    });
    t.replace(/\bun'\s*([a-zàèéìòù]+)/gi, function (m, w, off) {
      if (/a$/.test(w) && MASC_A.indexOf(w.toLowerCase()) < 0) return m;
      add(off, off + m.length, m, capLike(m, 'un ' + w), 'grammar', 'Masculine words take “un” without the apostrophe.', 'المذكر بياخد un من غير فاصلة عليا.');
      return m;
    });

    /* 5. missing accents on common words */
    t.replace(/\b[a-z]+\b/gi, function (m, off) {
      var low = m.toLowerCase();
      if (!ACCENT_WORDS.hasOwnProperty(low)) return m;
      if (m !== low) return m;
      add(off, off + m.length, m, ACCENT_WORDS[low], 'spelling',
        'This word needs an accent: ' + ACCENT_WORDS[low] + '.', 'الكلمة محتاجة أكسنت.');
      return m;
    });

    /* 6. fixed spellings */
    var FIXED = [
      [/\bqual\s*['’]\s*è/gi, 'qual è', '“Qual è” has no apostrophe.', 'qual è من غير فاصلة عليا.'],
      [/\bqual\s*['’]\s*e\b/gi, 'qual è', '“Qual è” has no apostrophe.', 'qual è من غير فاصلة عليا.'],
      [/\bun\s+p[oò]['’]?\b/gi, "un po'", '“Un po’” is written with an apostrophe.', 'بنكتب un po’ بفاصلة عليا.'],
      [/\bdaccordo\b/gi, "d'accordo", '“D’accordo” takes an apostrophe.', 'd’accordo بفاصلة عليا.'],
      [/\bsopratutto\b/gi, 'soprattutto', 'Double t: soprattutto.', 'بـ t مضعّفة: soprattutto.'],
      [/\bperchè\b/gi, 'perché', 'The accent is é: perché.', 'الأكسنت é: perché.'],
      [/\be\s*['’](?=\s|$)/gi, 'è', '“È” (is) is written with a grave accent, no apostrophe.', 'è بلا فاصلة عليا.'],
      [/\bE\s*['’](?=\s|$)/g, 'È', '“È” (is) is written with a grave accent, no apostrophe.', 'è بلا فاصلة عليا.']
    ];
    FIXED.forEach(function (f) {
      t.replace(f[0], function (m, off) {
        add(off, off + m.length, m, capLike(m, f[1]), 'spelling', f[2], f[3]);
        return m;
      });
    });

    /* 7. ho andato -> sono andato */
    t.replace(/\b(ho|hai|ha|abbiamo|avete|hanno)\s+([a-zàèéìòù]+)\b/gi, function (m, aux, part, off) {
      if (PARTICIPLES.indexOf(part.toLowerCase()) < 0) return m;
      var rep = HO_TO_SONO[aux.toLowerCase()] + ' ' + part;
      add(off, off + m.length, m, rep, 'grammar',
        'Verbs of movement and change take essere: ' + rep + '.', 'أفعال الحركة بتاخد essere مش avere.');
      return m;
    });

    /* 8. participle agrees with the subject (only when the subject is a pronoun) */
    t.replace(/\b(io|tu|lui|lei|noi|voi|loro)\s+(sono|sei|è|siamo|siete)\s+([a-zàèéìòù]+)\b/gi, function (m, subj, aux, part, off) {
      var p = part.toLowerCase();
      if (PARTICIPLES.indexOf(p) < 0) return m;
      var base = p.slice(0, -1);
      var s = subj.toLowerCase();
      var want;
      if (s === 'io' || s === 'lui' || s === 'tu') want = base + 'o';
      else if (s === 'lei') want = base + 'a';
      else want = base + 'i';
      if (want === p || s === 'tu') return m;
      add(off, off + m.length, m, subj + ' ' + aux + ' ' + want, 'grammar',
        'The participle agrees with the subject: ' + want + '.', 'اسم المفعول لازم يطابق الفاعل.');
      return m;
    });

    /* 9. pronoun + wrong form of essere */
    t.replace(/\b(io|tu|lui|lei|noi|voi|loro)\s+(sono|sei|è|siamo|siete)\b/gi, function (m, subj, verb, off) {
      var s = subj.toLowerCase(), v = verb.toLowerCase();
      if (SUBJ_VERB[s] === v) return m;
      add(off, off + m.length, m, subj + ' ' + SUBJ_VERB[s], 'grammar',
        '“' + subj + '” goes with “' + SUBJ_VERB[s] + '”.', 'الضمير ده لازم ياخد الفعل ده.');
      return m;
    });

    /* 10. “lui e andato” -> “lui è andato” (e vs è) */
    t.replace(/\b(io|tu|lui|lei|noi|voi|loro)\s+e\s+([a-zàèéìòù]+)\b/gi, function (m, subj, word, off) {
      var w = word.toLowerCase();
      if (PARTICIPLES.indexOf(w) < 0 && ADJ_AFTER_E.indexOf(w) < 0) return m;
      add(off, off + m.length, m, subj + ' è ' + word, 'grammar',
        'Here it is the verb “è” (is), not “e” (and).', 'هنا المقصود الفعل è مش حرف العطف e.');
      return m;
    });

    /* 11. age: sono 25 anni -> ho 25 anni ; lei a 25 anni -> ha 25 anni */
    t.replace(/\b(sono|sei|è|siamo|siete)\s+(\d{1,3})\s+ann[oi]\b/gi, function (m, aux, num, off) {
      var rep = SONO_TO_HO[aux.toLowerCase()] + ' ' + num + ' anni';
      add(off, off + m.length, m, rep, 'grammar',
        'Age uses avere: “ho ' + num + ' anni”.', 'العمر بيتقال بـ avere: ho ' + num + ' anni.');
      return m;
    });
    t.replace(/\b(io|tu|lui|lei|noi|voi|loro)\s+a\s+(\d{1,3})\s+ann[oi]\b/gi, function (m, subj, num, off) {
      var aux = { io:'ho', tu:'hai', lui:'ha', lei:'ha', noi:'abbiamo', voi:'avete', loro:'hanno' }[subj.toLowerCase()];
      add(off, off + m.length, m, subj + ' ' + aux + ' ' + num + ' anni', 'grammar',
        'Age uses avere: “' + aux + ' ' + num + ' anni”.', 'العمر بيتقال بـ avere.');
      return m;
    });
    t.replace(/\b(ho|hai|ha|abbiamo|avete|hanno)\s+(\d{1,3})\s+anno\b/gi, function (m, aux, num, off) {
      add(off, off + m.length, m, aux + ' ' + num + ' anni', 'grammar',
        'For age use “anni”: ' + aux + ' ' + num + ' anni.', 'في العمر بنقول anni.');
      return m;
    });

    /* 12. mi piace + plural article -> mi piacciono */
    t.replace(/\bmi piace\s+(i|gli|le)\s+([a-zàèéìòù]+)/gi, function (m, art, noun, off) {
      add(off, off + m.length, m, capLike(m, 'mi piacciono ' + art + ' ' + noun), 'grammar',
        'With a plural noun use “piacciono”.', 'مع الجمع بنقول piacciono.');
      return m;
    });

    /* 13. English “I” */
    t.replace(/(^|\s)I(\s)/g, function (m, pre, post, off) {
      add(off + pre.length, off + pre.length + 1, 'I', 'io', 'style',
        'In Italian the pronoun is “io”, and it is usually left out.', 'في الإيطالي بنكتب io، وغالبًا بنسيبها.');
      return m;
    });

    /* 14. spacing and capitals */
    t.replace(/\s+([,.;:!?])/g, function (m, p, off) {
      add(off, off + m.length, m, p, 'style', 'No space before “' + p + '”.', 'مفيش مسافة قبل علامة الترقيم.');
      return m;
    });
    t.replace(/([,;:])(?=[^\s\d])/g, function (m, p, off) {
      add(off, off + 1, m, p + ' ', 'style', 'Put a space after “' + p + '”.', 'لازم مسافة بعد علامة الترقيم.');
      return m;
    });
    t.replace(/(^|[.!?]\s+)([a-zàèéìòù])/g, function (m, pre, ch, off) {
      add(off + pre.length, off + pre.length + 1, ch, ch.toUpperCase(), 'style',
        'Start a sentence with a capital letter.', 'ابدأ الجملة بحرف كابيتال.');
      return m;
    });
    t.replace(/ {2,}/g, function (m, off) {
      add(off, off + m.length, m, ' ', 'style', 'Double space.', 'مسافتين ورا بعض.');
      return m;
    });

    return dedupe(issues);
  }

  function dedupe(issues) {
    issues.sort(function (a, b) { return a.start - b.start || (b.end - b.start) - (a.end - a.start); });
    var out = [];
    var lastEnd = -1;
    issues.forEach(function (it) {
      if (it.start < lastEnd) return;
      if (it.original === it.replacement) return;
      out.push(it);
      lastEnd = it.end;
    });
    return out;
  }

  function applyIssues(text, issues) {
    var out = '';
    var at = 0;
    issues.forEach(function (it) {
      if (it.start < at) return;
      out += text.slice(at, it.start) + it.replacement;
      at = it.end;
    });
    out += text.slice(at);
    return out;
  }

  /* ---------- online spell check (LanguageTool) ---------- */
  function onlineCheck(text) {
    var body = 'text=' + encodeURIComponent(text) + '&language=it-IT&enabledOnly=false';
    return fetch('https://api.languagetool.org/v2/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'Accept': 'application/json' },
      body: body
    }).then(function (r) {
      if (!r.ok) throw new Error('LanguageTool ' + r.status);
      return r.json();
    }).then(function (data) {
      var out = [];
      (data.matches || []).forEach(function (m) {
        if (!m.replacements || !m.replacements.length) return;
        var bad = text.substr(m.offset, m.length);
        var best = m.replacements[0].value;
        if (best === bad) return;
        out.push({
          start: m.offset, end: m.offset + m.length, original: bad, replacement: best,
          kind: 'spelling', why: m.message, whyAr: '', online: true
        });
      });
      return out;
    });
  }

  /* ---------- pronunciation comparison ---------- */
  function words(s) { return norm(s).split(' ').filter(Boolean); }

  function align(target, heard) {
    var n = target.length, m = heard.length;
    var dp = [];
    for (var i = 0; i <= n; i++) dp.push(new Array(m + 1).fill(0));
    for (i = 1; i <= n; i++) {
      for (var j = 1; j <= m; j++) {
        dp[i][j] = target[i - 1] === heard[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    var hit = new Array(n).fill(false);
    var i2 = n, j2 = m;
    while (i2 > 0 && j2 > 0) {
      if (target[i2 - 1] === heard[j2 - 1]) { hit[i2 - 1] = true; i2--; j2--; }
      else if (dp[i2 - 1][j2] >= dp[i2][j2 - 1]) i2--;
      else j2--;
    }
    var matched = hit.filter(Boolean).length;
    var extra = heard.filter(function (w) { return target.indexOf(w) < 0; });
    return { hit: hit, matched: matched, total: n, extra: extra, score: n ? Math.round(matched / n * 100) : 0 };
  }

  function compare(targetText, heardText) {
    var t = words(targetText), h = words(heardText);
    var res = align(t, h);
    var chunks = String(targetText).split(/(\s+)/);
    var wi = 0;
    res.pieces = chunks.map(function (chunk) {
      if (chunk === '' || /^\s+$/.test(chunk)) return { text: chunk, word: false };
      var ok = res.hit[wi] === true;
      wi++;
      return { text: chunk, word: true, ok: ok };
    });
    return res;
  }

  global.VociCorrect = {
    localCheck: localCheck, applyIssues: applyIssues, onlineCheck: onlineCheck,
    compare: compare, norm: norm, stripAccents: stripAccents
  };
})(typeof window !== 'undefined' ? window : globalThis);
