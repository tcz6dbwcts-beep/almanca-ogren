/* Almanca Öğren — tek sayfalık uygulama (sunucu gerektirmez).
   İlerleme tarayıcının localStorage'ında saklanır. */
(function () {
  "use strict";

  /* ───────────── Yardımcılar ───────────── */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const fmtDate = (iso) => new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "short" });

  const ICON = {
    speak: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5"/></svg>',
    cross: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    tip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21.5h4M8.5 15c-2-1.4-3-3.4-3-5.6a6.5 6.5 0 0 1 13 0c0 2.200-1 4.200-3 5.600z"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.500"/><path d="M15.500 15.500 21 21"/></svg>',
    slow: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>'
  };

  /* Ekler ("-heit", "-dığı") satır sonunda tireden ayrılmasın. */
  const keep = (s) => String(s).replace(/(^|[\s(>\/,;"“])-(?=[\p{L}(])/gu, "$1-\u2060");

  /* ───────────── Kurs verisi ───────────── */
  const LEVELS = window.COURSE.levels;
  const LESSONS = window.LESSONS || {};
  const UNITS = [];
  LEVELS.forEach((lv) => lv.units.forEach((u, i) => { u.level = lv.id; u.tr = keep(u.tr); u.num = i + 1; u.ready = !!LESSONS[u.id]; UNITS.push(u); }));
  const unitById = (id) => UNITS.find((u) => u.id === id);
  const readyUnits = () => UNITS.filter((u) => u.ready);

  /* İsimlerden artikel çıkar: "der Tisch" → {art:"der", noun:"Tisch"} */
  function splitArticle(de) {
    const m = /^(der|die|das)\s+(.+)$/.exec(de);
    return m ? { art: m[1], noun: m[2] } : null;
  }
  function allVocab() {
    const out = [];
    readyUnits().forEach((u) => LESSONS[u.id].sections.forEach((s) => {
      if (s.type === "vocab") s.items.forEach((it) => out.push(Object.assign({ lesson: u.id }, it)));
    }));
    return out;
  }

  /* Bir metin Almanca mı? Tablolarda ve seçeneklerde doğru yazı tipini seçmek için.
     Kelime listesi derslerin kendisinden çıkarılır; Türkçeye özgü harf ya da kelime varsa cevap hayırdır. */
  const tokens = (s) => (String(s).replace(/<[^>]+>/g, "").replace(/\([^)]*\)/g, " ").toLowerCase().match(/[a-zäöüßàâîûçğış]+/g) || []);
  const LEX = (() => {
    const de = new Set("ich du er sie es wir ihr mich dich sich uns euch mir dir ihm ihnen der die das den dem des ein eine einen einem einer kein keine keinen mein dein sein unser euer ist bin bist sind seid war hat habe haben wird mit bei nach zu von aus auf an in im ins am um über vor hinter neben zwischen unter als wie so und oder aber denn weil dass wenn ob wer was wo wohin woher wann warum nicht heute gestern morgen uhr viertel halb kurz stark ruf ruft rufen sei seien komm kommt nimm nehmt warte wartet können könnt müssen muss musst müsst dürfen darf darfst dürft sollen soll sollst sollt möchten möchte möchtest möchtet wollen will willst wollt".split(" "));
    const tr = new Set("ne kim kime bir ve ya da de ki ile için çok az en daha ama ben sen biz siz onlar bana sana ona fiil kural soru cevap eril normal rica resmi kök sıfat ek hal emir tekil akk dat zor sonra adlar modal şey kişi gut".split(" "));
    tr.delete("gut");
    UNITS.forEach((u) => {
      tokens(u.de).forEach((w) => de.add(w));
      const L = LESSONS[u.id]; if (!L) return;
      L.sections.forEach((s) => (s.type === "vocab" || s.type === "examples") && s.items.forEach((v) => { tokens(v.de + " " + (v.pl || "")).forEach((w) => de.add(w)); tokens(v.tr).forEach((w) => tr.add(w)); }));
      L.exercises.forEach((e) => { if (e.t === "listen" || e.t === "order") tokens(e.de || e.a[0]).forEach((w) => de.add(w)); if (e.tr) tokens(e.tr).forEach((w) => tr.add(w)); });
    });
    return { de, tr };
  })();
  /* 1: Almanca, -1: Türkçe, 0: tek başına belli değil */
  function langOf(s) {
    const t = tokens(String(s).replace(/<[^>]+>/g, "").replace(/(^|[\s,(\/])-[\p{L}()]+/gu, " ")); // yalnızca ek içeren hücreler tarafsızdır
    if (!t.length || t.join("").length < 2) return 0;
    if (t.some((w) => /[ğışçâîû]/.test(w) || (LEX.tr.has(w) && !LEX.de.has(w)))) return -1;
    return t.some((w) => (LEX.de.has(w) && !LEX.tr.has(w)) || /ß|ä|sch|tz|ck|w|zig$|zehn$/.test(w)) ? 1 : 0;
  }
  /* Bir sütun (ya da seçenek grubu) birlikte karar verir; böylece "können" ile "müssen" aynı yazılır. */
  function germanGroup(list) {
    const v = list.map(langOf), de = v.filter((x) => x === 1).length, tr = v.filter((x) => x === -1).length;
    const group = de > tr && de >= list.filter((x) => tokens(x).length).length * 0.3;
    return v.map((x, i) => (group ? x >= 0 : x === 1 && tokens(list[i]).length > 2));
  }

  /* ───────────── Almanca metin ─────────────
     Sayfadaki bütün Almanca buradan geçer: artikel isminden kopmaz, der/die/das isminin cinsiyetini gösteriyorsa boyanır.
     İsimlerin artikelleri derslerden ve resimlerden toplanır; çoğullar hep "die" alır. */
  const NOUNS = (() => {
    const map = new Map();
    const add = (art, noun) => map.set(noun, (map.get(noun) || new Set()).add(art));
    const both = (de) => { const sp = splitArticle(de); if (sp) add(sp.art, sp.noun); };
    allVocab().forEach((v) => { both(v.de); if (v.pl) both(v.pl); });
    readyUnits().forEach((u) => LESSONS[u.id].exercises.forEach((e) => { e.unit = u.id; if (e.t === "art") add(e.a, e.n); }));
    window.PICS.words.forEach(both);
    /* Derslerin cümlelerinde geçen ama kelime listelerinde olmayan isimler */
    Object.entries({
      der: "Arzt Bahnhof Dübel Eisberg Film Föhn Frühling Kollege Kurs Laden Mai Mund Schalter Sommer Text Urlaub Zug",
      die: "Arbeit Autobahn Bahn Flasche Freiheit Hände Leute Nacht Post Station Toilette Türkei Woche",
      das: "Bild Dokument Essen Formular Geschenk Salz Schnitzel Wetter Zentrum"
    }).forEach(([art, list]) => list.split(" ").forEach((n) => add(art, n)));
    return map;
  })();
  /* Listede olmayan isimler yalnızca hâller (den, dem…) işlenmeden önceki derslerde boyanır, edattan sonra hiç:
     "aus der Türkei" Dativ'dir, isim aslında "die Türkei". */
  const EARLY = /^(a0-|a1-0[1-6])/;
  const PREP = /(?:^|[^\p{L}])(?:aus|in|mit|bei|nach|zu|von|seit|an|auf|gegenüber|vor|hinter|über|unter|neben|zwischen|für|um|durch|gegen|ohne)[ \u00a0]$/iu;
  const NOT_ADJ = /^(?:k?eine[nmrs]?|(?:m|d|s)eine[nmrs]?|(?:ihr|unser|eur)e[nmrs]?|viele|bitte|heute|habe|ohne)$/;
  /* HTML'i harf harf okur; her harfin yerini ve renkli ya da Almanca bir etiketin içinde olup olmadığını tutar. */
  function letters(html) {
    const out = [], open = [];
    for (const m of html.matchAll(/<(\/?)(\w+)[^>]*>|&#?\w+;|[^]/gu)) {
      if (m[2]) {
        const tag = m[2].toLowerCase();
        if (/^(p|li|ul|ol|br|div|small|h\d)$/.test(tag)) out.push({ c: "\n", gap: true });
        else if (m[1] && out.length) out[out.length - 1].closes = true;
        if (m[1]) open.pop();
        else if (tag !== "br") { const up = open[open.length - 1] || {}; open.push({ hue: up.hue || /g-d(er|ie|as)/.test(m[0]), de: up.de || tag === "i" || /lang=.de/.test(m[0]) }); }
        continue;
      }
      const up = open[open.length - 1] || {}, ent = { "&nbsp;": "\u00a0", "&#39;": "'", "&quot;": '"', "&amp;": "&", "&lt;": "<", "&gt;": ">" }[m[0]];
      out.push({ c: ent || (m[0].length > 1 ? "?" : m[0]), at: m.index, end: m.index + m[0].length, hue: up.hue, de: up.de });
    }
    return out;
  }
  /* Türkçe metnin içindeki Almanca parçaları bulur: önce bütün parça, olmazsa art arda gelen Almanca kelimeler. */
  const WORDS = (() => {
    const de = new Set(LEX.de), tr = new Set(LEX.tr), bare = (s) => tokens(String(s).replace(/<i>.*?<\/i>/g, " "));
    readyUnits().forEach((u) => {
      const L = LESSONS[u.id];
      const read = (s) => { for (const m of String(s || "").matchAll(/<i>(.*?)<\/i>/g)) tokens(m[1]).forEach((w) => de.add(w)); };
      [L.intro, ...(L.summary || [])].forEach(read);
      [u.tr, L.intro, ...L.goals].forEach((s) => bare(s).forEach((w) => { if (!de.has(w)) tr.add(w); }));
      L.sections.forEach((s) => { read(s.html); read(s.note); (s.rows || []).flat().forEach(read); });
      L.exercises.forEach((e) => { if (e.t === "fill") tokens(e.q + " " + e.a.join(" ")).forEach((w) => { if (!tr.has(w)) de.add(w); }); if (e.h) tokens(e.h).forEach((w) => { if (!de.has(w)) tr.add(w); }); });
    });
    /* Yalnızca açıklamalarda geçen kelimeler */
    "vierzig sechzehn siebzehn dreizehn sechszehn siebenzehn dreizig einkaufen anfangen fliegen liegen legen hängen stellen zumachen anrufen konnten worauf wen kalt besser schnellsten verstanden studiert geverstanden gestudiert meinem ie eu sch".split(" ").forEach((w) => { de.add(w); tr.delete(w); });
    "nesne keskin düzensizdir saatle kaba durur ts".split(" ").forEach((w) => { tr.add(w); de.delete(w); });
    /* İki dilde de aynı yazılanlar: komşularına uyar */
    const both = new Set("akkusativ dativ nominativ genitiv perfekt konjunktiv superlativ komparativ partizip artikel umlaut film ankara paris berlin izmir ayşe".split(" "));
    return { de, tr, both };
  })();
  function kindOf(word) {
    const w = word.toLowerCase();
    if (w.length < 2 || WORDS.both.has(w)) return 0;
    if (/[ğışçâîû]/.test(w)) return -1;
    if (WORDS.de.has(w)) return WORDS.tr.has(w) ? 0 : 1;
    return WORDS.tr.has(w) ? -1 : /[äß]|sch|tz|ck|w/.test(w) ? 1 : 0;
  }
  function germanRuns(T) {
    const runs = [];
    for (const part of T.matchAll(/(?:[^✗✓→≠=():;,+"“”\n.!?]|[.!?](?!\s|$))+/g)) {
      if (/→ ["“]$/.test(T.slice(0, part.index))) continue; // okunuş: → "tsayt"
      const words = [...part[0].matchAll(/(?<![\p{L}'-])\p{L}+/gu)].map((w) => { const at = part.index + w.index, end = at + w[0].length; return { at, end, k: kindOf(w[0]), cut: T[end] === "'" }; }); // "sein'in": ek Türkçedir
      const yes = words.filter((w) => w.k === 1).length;
      if (!yes) continue;
      if (yes >= words.length / 2 && words.every((w) => w.k >= 0 && !w.cut)) { const end = words[words.length - 1].end; runs.push([words[0].at, end + /^[.!?]*/.exec(T.slice(end))[0].length]); continue; }
      for (let a = 0; a < words.length; a++) {
        if (words[a].k !== 1) continue;
        let b = a;
        for (let k = a + 1; k < words.length && words[k].k >= 0 && !words[k - 1].cut; k++) if (words[k].k === 1) b = k;
        runs.push([words[a].at, words[b].end]);
        a = b;
      }
    }
    return runs;
  }
  /* T'nin "at" yerindeki der/die/das, isminin kendi artikeli mi? (closes: hemen ardından bir etiket kapanıyor, örneğin <b>die</b>) */
  function ownArticle(T, at, early, closes) {
    const word = T.slice(at, at + 3), art = word.toLowerCase(), before = T.slice(0, at), after = T.slice(at + 3);
    if (/✗[^✓\n]*$/.test(before)) return false; // yanlış örnek: renk yalnızca doğruyu gösterir
    const n = /^[ \u00a0]((?:[a-zäöüß]+en?)[ \u00a0])?([A-ZÄÖÜ][\p{L}-]*)/u.exec(after); // araya bir sıfat girebilir: "der alte Mann"
    const known = n && NOUNS.get(n[2]);
    if (known) return known.has(art) && !(n[1] && NOT_ADJ.test(n[1].trim()));
    if (!early || word !== art || PREP.test(before)) return false;
    if (n) return !n[1];
    /* Tek başına artikel. "… der." Türkçe "demek" fiili de olabilir. */
    if (art === "der" && after[0] === "." && !/[→\/,(=:][ \u00a0]?$/.test(before)) return false;
    return !!closes || /^(?: ?[;.,)\/]|[ \u00a0]→|\s*$|\n)/.test(after);
  }
  /* o.unit: ders, o.color: false ise yalnızca birleştirir, o.serif: Türkçe metindeki Almanca parçaları tırnaklı yazar */
  function german(html, o = {}) {
    html = String(html);
    const L = letters(html), T = L.map((x) => x.c).join(""), early = EARLY.test(o.unit || "");
    const put = [], insert = (at, text, rank, end = at) => put.push({ at, end, text, rank });
    if (o.color !== false) for (const m of T.matchAll(/(?<![\p{L}\p{N}-])[Dd](?:er|ie|as)(?![\p{L}\p{N}-])/gu)) {
      const a = L[m.index], z = L[m.index + 2];
      if (a.hue || z.end - a.at !== 3 || !ownArticle(T, m.index, early, z.closes)) continue;
      insert(a.at, `<span class="g-${m[0].toLowerCase()}">`, 2);
      insert(z.end, "</span>", 5);
    }
    for (const m of T.matchAll(/(?<![\p{L}-])(?:[Dd](?:er|ie|as|en|em|es)|[Ee]in(?:e[nmrs]?)?)([ \u00a0])(?!(?:Ihr|Sie|Ihnen)\p{Ll}*(?!\p{L}))(?=[A-ZÄÖÜ]\p{L})/gu)) {
      const sp = L[m.index + m[0].length - 1];
      insert(sp.at, "\u00a0", 0, sp.end);
    }
    for (const m of T.matchAll(/[✗✓] /g)) { const sp = L[m.index + 1]; insert(sp.at, "\u00a0", 0, sp.end); } // işaret, örneğiyle aynı satırda kalsın
    if (o.serif) germanRuns(T).forEach(([a, b]) => {
      let depth = 0;
      const tags = html.slice(L[a].at, L[b - 1].end).match(/<\/?\w+/g) || [];
      const even = !L.slice(a, b).some((x) => x.de) && tags.every((t) => (depth += t[1] === "/" ? -1 : 1) >= 0) && !depth;
      const wrap = (x, y) => { insert(L[x].at, '<span lang="de">', 3); insert(L[y].end, "</span>", 4); };
      if (even) return wrap(a, b - 1);
      for (let x = a; x < b; x++) { if (L[x].gap || L[x].de) continue; let y = x; while (y + 1 < b && !L[y + 1].gap && !L[y + 1].de && L[y + 1].at === L[y].end) y++; wrap(x, y); x = y; }
    });
    put.sort((a, b) => a.at - b.at || b.rank - a.rank); // aynı yerde: önce kapanan etiketler, sonra açılanlar
    let out = "", k = 0;
    put.forEach((p) => { out += html.slice(k, p.at) + p.text; k = p.end; });
    return out + html.slice(k);
  }
  /* Etiketsiz kısa metin (resim adı, başlık, seçenek): yalnızca birleştirir */
  const glue = (s) => german(esc(s), { color: false });

  /* ───────────── Kayıt (localStorage) ───────────── */
  const KEY = "almanca-progress-v1";
  let memoryStore = null; // localStorage kapalıysa
  function blankState() {
    return { v: 1, lessons: {}, cards: {}, tests: [], days: [], settings: { theme: "system", rate: 0.9 } };
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blankState();
      return Object.assign(blankState(), JSON.parse(raw));
    } catch (e) { return memoryStore || blankState(); }
  }
  /* Alfabe dersindeki kelimeler artık artikelli: eski kartlar yeni adlarına taşınır. */
  const RENAMED = { "Zeit": "die Zeit", "Vater": "der Vater", "Wasser": "das Wasser", "Schule": "die Schule", "Straße": "die Straße", "Liebe": "die Liebe", "Buch": "das Buch", "Käse": "der Käse", "Brötchen": "das Brötchen" };
  function renameCards(state) {
    Object.entries(RENAMED).forEach(([old, now]) => {
      const c = state.cards[old];
      if (!c) return;
      if (!state.cards[now]) state.cards[now] = c;
      delete state.cards[old];
    });
    return state;
  }
  let S = renameCards(load());
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { memoryStore = S; }
  }
  function markActive() {
    const t = today();
    if (!S.days.includes(t)) { S.days.push(t); S.days = S.days.slice(-400); save(); }
  }
  function streak() {
    let n = 0, d = today();
    if (!S.days.includes(d)) d = addDays(d, -1); // bugün henüz çalışmadıysa seri dünden sayılır
    while (S.days.includes(d)) { n++; d = addDays(d, -1); }
    return n;
  }
  const lessonState = (id) => S.lessons[id] || {};
  const isDone = (id) => (lessonState(id).best || 0) >= 70;

  /* ───────────── Ses ─────────────
     1. Önce hazır kayıt: audio-<seviye>.js dosyalarındaki doğal ses (Google Gemini, "Charon" sesi).
     2. Kayıt yoksa: tarayıcının Almanca sesi (Web Speech API), en iyi ses otomatik seçilir. */
  const audioKey = (text) => String(text).replace(/\s*\(.*?\)/g, "").replace(/\s+/g, " ").trim();
  /* Robotik "Eloquence" sesleri (iOS/macOS) ve efekt sesleri asla otomatik seçilmez. */
  const BAD_VOICE = /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox)\b/i;
  function voiceScore(v) {
    let s = 0;
    if (/premium|enhanced|geliştirilmiş|natural|neural|online|wavenet/i.test(v.name)) s += 100;
    if (/google/i.test(v.name)) s += 40;
    if (/\b(anna|helena|petra|markus|yannick|martin|katja|conrad|amala|killian|hedda|stefan|vicki|seraphina|florian)\b/i.test(v.name)) s += 30;
    if (/de[-_]DE/i.test(v.lang)) s += 10;
    if (BAD_VOICE.test(v.name)) s -= 500;
    return s;
  }
  const SILENT_MP3 = "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABgAAAykAWlpaWlpaWlpaWlpaWlpaWnt7e3t7e3t7e3t7e3t7e3t7nJycnJycnJycnJycnJycnL29vb29vb29vb29vb29vb293t7e3t7e3t7e3t7e3t7e3t7/////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCowAAAAAAAAMpso+sIAAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=";

  const SPEECH = {
    tts: "speechSynthesis" in window,
    voices: [],
    voice: null,
    el: null,
    btn: null,
    unlocked: false,
    packs: {}, // seviye → Promise
    queue: Promise.resolve(),
    loading: 0,
    turn: 0,
    init() {
      this.el = new Audio();
      this.el.preload = "auto";
      this.el.addEventListener("ended", () => this.setPlaying(null));
      this.el.addEventListener("error", () => this.setPlaying(null));
      if (this.tts) {
        const load = () => {
          this.voices = speechSynthesis.getVoices().filter((v) => /^de([-_]|$)/i.test(v.lang));
          this.pickVoice();
        };
        load();
        speechSynthesis.addEventListener?.("voiceschanged", load);
        setTimeout(load, 800); // Safari: voiceschanged her zaman gelmez
      }
      /* iPad/iPhone: ses ancak bir dokunuşla başlatılabilir. İlk dokunuşta sessizce "kilidi aç". */
      const unlock = () => {
        if (this.unlocked) return;
        this.unlocked = true;
        try { this.el.src = SILENT_MP3; const p = this.el.play(); if (p) p.catch(() => {}); } catch (e) {}
        if (this.tts) { try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } catch (e) {} }
      };
      ["pointerdown", "keydown", "touchend"].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));
    },
    pickVoice() {
      const chosen = S.settings.voice && this.voices.find((v) => v.voiceURI === S.settings.voice);
      this.voice = chosen || this.voices.slice().sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null;
    },
    /* Ses paketi: audio-a1.js gibi bir dosya, window.AUDIO_PACKS["A1"] = { "metin": "base64 mp3" } yazar. */
    loadPack(level) {
      if (!level) return Promise.resolve();
      const id = level.toLowerCase();
      if (!["a0", "a1", "a2", "b1"].includes(id)) return Promise.resolve(); // kaydı olmayan seviye: tarayıcının sesi
      if (!this.packs[id]) {
        /* Dosyalar sırayla iner: ilk gereken önce hazır olur. */
        this.loading++;
        this.packs[id] = this.queue = this.queue.then(() => new Promise((resolve) => {
          const s = document.createElement("script");
          s.src = "audio-" + id + ".js";
          s.async = true;
          s.onload = s.onerror = () => { this.loading--; resolve(); };
          document.head.appendChild(s);
        }));
      }
      return this.packs[id];
    },
    clip(text) {
      const packs = window.AUDIO_PACKS || {};
      const key = audioKey(text);
      for (const k in packs) if (packs[k][key]) return packs[k][key];
      return null;
    },
    hasRecordings() { return Object.keys(window.AUDIO_PACKS || {}).length > 0; },
    setPlaying(btn) {
      if (this.btn) this.btn.classList.remove("playing");
      this.btn = btn || null;
      if (this.btn) {
        this.btn.classList.add("playing");
        const pic = $(".pic", this.btn) || (this.btn.dataset.pic && $(this.btn.dataset.pic));
        if (pic) act(pic);
      }
    },
    stop() {
      this.turn++;
      try { this.el.pause(); } catch (e) {}
      if (this.tts && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
      this.setPlaying(null);
    },
    rate(slow) {
      const r = { 0.7: 0.8, 0.9: 1, 1: 1.15 }[Number(S.settings.rate)] || 1;
      return slow ? Math.min(r, 0.75) : r;
    },
    speak(text, slow, btn) {
      const key = audioKey(text);
      if (!key) return;
      this.stop();
      const data = this.clip(key), turn = ++this.turn;
      /* Kayıt henüz iniyorsa bekle; bu arada başka bir şey çalınırsa vazgeç. */
      if (!data && this.loading) {
        this.setPlaying(btn);
        const retry = () => { if (turn === this.turn && !(btn && !btn.isConnected) && (this.clip(key) || !this.loading)) this.speak(text, slow, btn); };
        Object.values(this.packs).forEach((p) => p.then(retry));
        return;
      }
      if (data) {
        this.setPlaying(btn);
        this.el.src = "data:audio/mpeg;base64," + data;
        this.el.playbackRate = this.rate(slow);
        if ("preservesPitch" in this.el) this.el.preservesPitch = true;
        const p = this.el.play();
        if (p) p.catch(() => { this.setPlaying(null); this.speakTTS(key, slow, btn); });
        return;
      }
      this.speakTTS(key, slow, btn);
    },
    speakTTS(text, slow, btn) {
      if (!this.tts) { toast("Bu tarayıcı sesli okumayı desteklemiyor. Ayarlar sayfasına bak."); return; }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "de-DE";
      if (this.voice) u.voice = this.voice;
      u.rate = (slow ? 0.65 : 0.9) * this.rate(false);
      u.onstart = () => this.setPlaying(btn);
      u.onend = () => this.setPlaying(null);
      u.onerror = (e) => {
        this.setPlaying(null);
        if (!["interrupted", "canceled", "not-allowed"].includes(e.error)) toast("Ses çalınamadı. Cihazın sessizde olmadığından emin ol.");
      };
      this.lastUtterance = u; // Safari: referans tutulmazsa konuşma yarıda kesilebilir
      // cancel() hemen ardından speak() bazı tarayıcılarda konuşmayı yutar: kısa bir ara ver.
      setTimeout(() => speechSynthesis.speak(u), 60);
    }
  };
  const speakBtn = (text, extra = "") => `<button type="button" class="speak ${extra}" data-say="${esc(text)}" aria-label="Dinle: ${esc(audioKey(text))}" title="Dinle">${ICON.speak}</button>`;

  /* ───────────── Resimler ─────────────
     Çizimler pictures.js içinde. Bir dersin resmi, test sonucu kadar boyanır; %70 ve üstü tamamdır. */
  const PICS = window.PICS;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const unitPic = (u) => PICS.unit(u.id) || ["das Buch", "kitap"]; // resmi seçilmemiş yeni dersler için
  const paintOf = (id) => { const b = lessonState(id).best || 0; return b >= 70 ? 100 : b; };
  const pic = (word, paint = 100) => PICS.draw(word, paint, paint >= 100 ? "full" : "");
  /* Resmi kısa süre canlandır (saat döner, çay buharlanır, bisikletin tekerleri döner…) */
  function act(el) {
    if (!el || calm.matches) return;
    el.classList.remove("play"); void el.getBoundingClientRect(); el.classList.add("play");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("play"), 1900);
  }
  /* Boya zeminden yükselir; her doğru cevap görünür bir pay ekler. */
  function paintTo(el, pct) {
    if (!el) return;
    PICS.paint(el, pct);
    el.classList.toggle("full", pct >= 100);
  }
  let freshPaint = null; // az önce boyanan ders: haritada bir kez boyanırken gösterilir
  function showFresh(root) {
    const el = freshPaint && $(`[data-unit="${freshPaint}"] .pic`, root);
    if (!el) return;
    const id = freshPaint; freshPaint = null;
    if (calm.matches) return;
    paintTo(el, 0);
    setTimeout(() => { paintTo(el, paintOf(id)); setTimeout(() => act(el), 700); }, 500);
  }

  /* ───────────── Toast ───────────── */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ───────────── Cevap kontrolü ───────────── */
  const clean = (s) => String(s).trim().replace(/[.,!?;:"'„“»«¿¡]/g, "").replace(/\s+/g, " ");
  const fold = (s) => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  /* Dönüş: {ok:boolean, note?:string} */
  function check(input, answers) {
    const a = clean(input);
    if (!a) return { ok: false };
    for (const ans of answers) {
      const b = clean(ans);
      if (a === b) return { ok: true };
    }
    for (const ans of answers) {
      const b = clean(ans);
      if (a.toLowerCase() === b.toLowerCase()) return { ok: true, note: "Büyük/küçük harfe dikkat: " + ans };
      if (fold(a) === fold(b)) return { ok: true, note: "Yazımı: " + ans + " (ä, ö, ü, ß harflerini kullanmaya çalış)" };
    }
    return { ok: false };
  }

  /* ───────────── Yönlendirme ───────────── */
  const routes = [
    [/^\/?$/, viewHome, "home"],
    [/^\/dersler(?:#\w+)?$/, viewRoadmap, "dersler"],
    [/^\/ders\/([\w-]+)$/, viewLesson, "dersler"],
    [/^\/ders\/([\w-]+)\/test$/, viewLessonQuiz, "dersler"],
    [/^\/gramer$/, viewGrammar, "gramer"],
    [/^\/testler$/, viewTests, "testler"],
    [/^\/test\/([\w-]+)$/, viewSpecialTest, "testler"],
    [/^\/kartlar$/, viewCards, "kartlar"],
    [/^\/ayarlar$/, viewSettings, "ayarlar"]
  ];
  let cleanup = null;
  function router() {
    const path = decodeURIComponent(location.hash.replace(/^#/, "")) || "/";
    if (cleanup) { cleanup(); cleanup = null; }
    SPEECH.stop();
    const main = $("#main");
    document.body.dataset.view = "";
    for (const [re, fn, nav] of routes) {
      const m = re.exec(path);
      if (m) {
        $$("[data-nav]").forEach((a) => {
          a.classList.toggle("active", a.dataset.nav === nav);
          a.dataset.nav === nav ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
        });
        const name = { home: "", dersler: "Dersler", gramer: "Gramer", testler: "Testler", kartlar: "Kelime kartları", ayarlar: "Ayarlar" }[nav], u = unitById(m[1]);
        document.title = (u ? `${u.tr}, ${u.level} ünite ${u.num}` : SPECIAL[m[1]] ? SPECIAL[m[1]].title : name || "Renklerle adım adım Almanca") + " | Almanca Öğren";
        const render = () => { window.scrollTo(0, 0); fn(main, ...m.slice(1)); street(/test/.test(path) && nav !== "testler" || /^\/test\//.test(path)); if (router.ready) main.focus({ preventScroll: true }); };
        /* Tıklanan resim, ders sayfasındaki yerine süzülür (destekleyen tarayıcılarda). */
        if (document.startViewTransition && !calm.matches && router.ready) {
          const t = document.startViewTransition(render);
          [t.ready, t.finished, t.updateCallbackDone].forEach((x) => x.catch(() => {}));
        } else render();
        router.ready = true;
        return;
      }
    }
    main.innerHTML = `<div class="wrap empty"><h1>Sayfa bulunamadı</h1><p>Aradığın sayfa yok ya da taşınmış.</p><a class="btn btn-primary" href="#/">Ana sayfaya dön</a></div>`;
  }

  /* ───────────── Sayfa sonu: bütün sokak ─────────────
     Her sayfa, derslerin resimleriyle dolu zemin çizgisinde biter. Test sırasında gizlenir. */
  function street(hide) {
    const f = $("#foot"), us = readyUnits(), done = us.filter((u) => isDone(u.id)).length;
    f.hidden = !!hide;
    if (hide) return;
    f.innerHTML = `<div class="wrap"><p class="foot-line"><b>${us.length} resimden ${done} tanesi</b> boyandı.</p>
      <ol class="street" style="--n:${Math.ceil(us.length / 2)}">${us.map((u) => `<li><a data-unit="${u.id}" href="#/ders/${u.id}" title="${esc(unitPic(u)[0] + ": " + u.tr)}">${pic(unitPic(u)[0], paintOf(u.id))}<span class="unseen">${esc(u.tr)}</span></a></li>`).join("")}</ol>
      <div class="foot-end"><p>İlerlemen yalnızca bu tarayıcıda saklanır. <a href="#/ayarlar">Yedek al ya da başka cihaza taşı</a></p><p>Almanca ses: Google Gemini</p></div></div>`;
  }

  /* ───────────── Uygulama gibi kullanma ─────────────
     iPhone/iPad'de Safari, yedi gün açılmayan sitelerin kayıtlarını silebilir; ana ekrana eklenen siteler bunun dışındadır. */
  const APP = {
    ios: /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    standalone: navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches,
    steps: "Safari'de Paylaş düğmesine dokun, sonra “Ana Ekrana Ekle”yi seç. Bundan sonra siteyi hep oradan aç.",
    hint() {
      if (!this.ios || this.standalone || S.settings.hintOff) return "";
      const started = Object.keys(S.lessons).length > 0;
      return `<section class="wrap" id="addHint"><div class="add"><img src="icon-180.png" width="64" height="64" alt="">
        <div><h2>${started ? "İlerlemen silinmesin" : "Başlamadan önce: ana ekranına ekle"}</h2>
        <p>Safari, yedi gün açılmayan sitelerin kayıtlarını silebilir. Ana ekrandan açtığın site korunur. ${this.steps}${started ? " Ana ekrandaki uygulama boş başlar: önce <a href=\"#/ayarlar\">Ayarlar</a>'dan ilerlemeni dışa aktar, sonra orada içe aktar." : ""}</p></div>
        <button type="button" class="btn" id="hintOff">Tamam</button></div></section>`;
    },
    init() {
      try { navigator.storage?.persist?.().catch(() => {}); } catch (e) {} // tarayıcıdan kayıtları korumasını iste
      if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
      /* Önce sayfa ve ilk ses insin, sonra çevrimdışı kopya hazırlansın. */
      const go = () => setTimeout(() => { try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {} }, 2500);
      document.readyState === "complete" ? go() : window.addEventListener("load", go);
    }
  };

  /* ───────────── Öneriler ───────────── */
  function nextLesson() { return readyUnits().find((u) => !isDone(u.id)) || null; }
  function weakLesson() {
    return readyUnits()
      .filter((u) => lessonState(u.id).best != null && lessonState(u.id).best < 85)
      .sort((a, b) => lessonState(a.id).best - lessonState(b.id).best)[0] || null;
  }
  function cardDeck() {
    // Açılmış derslerin kelimeleri
    const seen = new Set(); // aynı kelime iki derste geçebilir
    return allVocab().filter((v) => lessonState(v.lesson).opened && !seen.has(v.de) && seen.add(v.de));
  }
  function dueCards() {
    const t = today();
    return cardDeck().filter((v) => { const c = S.cards[v.de]; return !c || c.due <= t; });
  }
  /* Kartlar 20'lik setlerle gelir: önce zamanı gelen eski kartlar, sonra ders sırasıyla yeni kelimeler.
     Yarım kalan set sekme açık kaldıkça hatırlanır; kutular ve tarihler yalnızca asıl kayıtta durur. */
  const SET = 20, SET_KEY = "almanca-kart-seti";
  function keepSet(set) {
    try { set ? sessionStorage.setItem(SET_KEY, JSON.stringify(set)) : sessionStorage.removeItem(SET_KEY); } catch (e) {}
  }
  function cardSet() {
    const due = dueCards();
    let old = null;
    try { old = JSON.parse(sessionStorage.getItem(SET_KEY)); } catch (e) {}
    if (old && old.day === today() && Array.isArray(old.words)) {
      const left = old.words.map((w) => due.find((v) => v.de === w)).filter(Boolean);
      if (left.length) return { left, size: old.words.length };
    }
    const begun = due.filter((v) => S.cards[v.de]).sort((a, b) => S.cards[a.de].due.localeCompare(S.cards[b.de].due));
    const left = shuffle([...begun, ...due.filter((v) => !S.cards[v.de])].slice(0, SET));
    return { left, size: left.length };
  }
  function levelProgress(lv) {
    const total = lv.units.filter((u) => u.ready).length;
    const done = lv.units.filter((u) => isDone(u.id)).length;
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  /* ───────────── Ana sayfa ───────────── */
  const levelName = (lv) => lv.title.split("· ")[1];
  const levelPassed = (lv) => lv.units.every((u) => isDone(u.id));
  function sign(lv, cls = "") {
    return `<span class="sign ${cls} ${levelPassed(lv) ? "passed" : ""}"><b lang="de" style="font-family:inherit">${lv.id}</b>${cls.includes("sm") ? "" : ` <span>${esc(levelName(lv))}</span>`}</span>`;
  }
  function stop(u, next) {
    const [word, mean] = unitPic(u), now = next && next.id === u.id;
    const state = isDone(u.id) ? `, tamamlandı, %${lessonState(u.id).best}` : now ? ", sıradaki ders" : "";
    return `<li><a class="stop ${word.slice(0, 3)} ${now ? "now" : ""}" data-unit="${u.id}" href="#/ders/${u.id}">
      <span class="stand">${pic(word, paintOf(u.id))}</span><span class="w" lang="de" title="${esc(mean)}">${glue(word)}</span><span class="l">${esc(u.tr)}</span><span class="unseen">${u.level}, ünite ${u.num}${esc(state)}</span></a></li>`;
  }
  function frieze(next) {
    const open = LEVELS.filter((lv) => lv.units.some((u) => u.ready));
    const later = LEVELS.filter((lv) => !open.includes(lv));
    return `<div class="frieze" id="frieze" role="region" aria-label="Ders yolu"><ol class="track">
      ${open.map((lv) => `<li><a class="stop post" href="#/dersler#${lv.id}"><span class="stand">${sign(lv)}<span class="posts"></span></span></a></li>${lv.units.filter((u) => u.ready).map((u) => stop(u, next)).join("")}`).join("")}
      ${later.length ? `<li><div class="stop crane der"><span class="stand">${pic("der Kran", 0)}</span><span class="w" lang="de">der\u00a0Kran</span><span class="l">${later.map((l) => l.id).join(" ve ")} dersleri hazırlanıyor</span></div></li>` : ""}
    </ol></div>`;
  }
  /* İlk ziyaret: önce site ve renk kuralı tanıtılır, sonra ilk ders. (Yeni bir seviye açılınca "A2'ye" sözünü güncelle.) */
  function welcome(first) {
    return `<div><h1>Almancayı renkleriyle öğren</h1><p class="sub">Türkçe konuşanlar için ${readyUnits().length} sesli ders, A0'dan B1'e.</p>
        <p class="rule">Almancada her ismin bir rengi var: <b class="g-der" lang="de">der</b> mavi, <b class="g-die" lang="de">die</b> kırmızı, <b class="g-das" lang="de">das</b> yeşil. Doğru cevap verdikçe resimler boyanır.</p></div>
      <div class="key" aria-hidden="true">${[["der Apfel", "elma"], ["die Tür", "kapı"], ["das Buch", "kitap"]].map(([w, t]) => `<span class="${w.slice(0, 3)}"><b lang="de">${w.slice(0, 3)}</b><span class="stand">${pic(w)}</span><span class="t">${t}</span></span>`).join("")}</div>
      <div class="hero-go"><a class="btn btn-primary" href="#/ders/${first.id}">İlk derse başla</a><span class="muted">${esc(first.tr)}, yaklaşık ${LESSONS[first.id].minutes} dakika</span></div>`;
  }
  /* Son boyanan resim, yolda "şimdi" durağının hemen yanında görünmüyorsa (ders atlandıysa) başlığın yanında durur. */
  function lastPainted(next) {
    const all = readyUnits(), done = all.filter((u) => isDone(u.id));
    const u = S.tests.map((t) => done.find((x) => t.name === x.level + " · " + x.tr)).find(Boolean) || done[done.length - 1];
    if (!u || !next || all.indexOf(u) === all.indexOf(next) - 1) return "";
    const [word] = unitPic(u);
    return `<a class="last-pic ${word.slice(0, 3)}" data-unit="${u.id}" href="#/ders/${u.id}"><span class="stand">${pic(word, paintOf(u.id))}</span><span><b lang="de">${glue(word)}</b><span class="t">Son boyadığın resim</span></span></a>`;
  }
  function viewHome(main) {
    const next = nextLesson();
    const weak = weakLesson();
    const cards = cardSet().left.length, more = dueCards().length - cards;
    const started = Object.keys(S.lessons).length > 0;
    const doneCount = UNITS.filter((u) => isDone(u.id)).length;
    const known = Object.values(S.cards).filter((c) => c.box >= 4).length;
    const run = streak();

    const lead = next
      ? `<h1>${esc(next.tr)}</h1><p class="de-title ${unitPic(next)[0].slice(0, 3)}" lang="de">${glue(next.de)}</p>
         <div class="hero-go"><a class="btn btn-primary" href="#/ders/${next.id}">Derse devam et</a>
         <span class="muted">Sıradaki ders: ${next.level}, ünite ${next.num}. Yaklaşık ${LESSONS[next.id].minutes} dakika.</span></div>`
      : `<h1>Hazır olan bütün dersleri bitirdin</h1><p class="de-title">Yeni dersler eklenene kadar testler ve kelime kartlarıyla tekrar yapabilirsin.</p>
         <div class="hero-go"><a class="btn btn-primary" href="#/testler">Testlere git</a></div>`;

    const tasks = [];
    if (cards) tasks.push(task("#/kartlar", pic("die Karte"), `${cards} kelime kartı`, more ? `Sonrasında ${more} kart daha bekliyor` : "Kısa ve düzenli tekrar kelimeleri kalıcı yapar.", "~" + Math.max(2, Math.ceil(cards / 8)) + " dk"));
    if (weak && (!next || weak.id !== next.id)) tasks.push(task(`#/ders/${weak.id}/test`, pic(unitPic(weak)[0], paintOf(weak.id)), `Pekiştir: ${weak.tr}`, `En iyi sonucun %${lessonState(weak.id).best}`, "Test"));
    tasks.push(task("#/test/artikel", `<span class="trio">${pic("der Apfel")}${pic("die Tür")}${pic("das Buch")}</span>`, "der, die, das?", "20 isimlik artikel antrenmanı", "~2 dk"));
    tasks.push(task("#/test/dinleme", pic("der Kopfhörer"), "Dinleme antrenmanı", "10 cümleyi dinle ve yaz", "~5 dk"));

    const last14 = Array.from({ length: 14 }, (_, k) => addDays(today(), k - 13));
    main.innerHTML = `
      <section class="hero">
        <div class="wrap hero-text ${started ? "" : "first"}">${started ? `<div>${lead}</div>${lastPainted(next)}` : welcome(next)}</div>
        <div class="road">${frieze(next)}<button type="button" class="icon-btn roll" data-roll="-1" aria-label="Yolu geri kaydır">${ICON.left}</button><button type="button" class="icon-btn roll" data-roll="1" aria-label="Yolu ileri kaydır">${ICON.right}</button></div>
      </section>
      ${APP.hint()}
      <div class="wrap today">
        <section><h2>Bugün için</h2><ul class="rows">${tasks.slice(0, 4).join("")}</ul></section>
        <section><h2>İlerlemen</h2>
          <p class="story">${run ? `<b>${run} gün</b> üst üste çalıştın.` : "Bugün başlamak için güzel bir gün."} ${doneCount ? `<b>${doneCount} resim</b> boyadın, sırada ${readyUnits().length - doneCount} resim daha var.` : `Boyanmayı bekleyen <b>${readyUnits().length} resim</b> var.`}${known ? ` <b>${known} kelimeyi</b> iyi biliyorsun.` : ""}</p>
          <ol class="days" aria-label="Son 14 gün">${last14.map((d) => { const did = S.days.includes(d), dt = new Date(d + "T12:00:00"); return `<li class="${did ? "did" : ""} ${d === today() ? "now" : ""}" title="${fmtDate(d + "T12:00:00")}${did ? ": çalıştın" : ""}"><i></i>${["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"][dt.getDay()]}</li>`; }).join("")}</ol>
          <ul class="signs">${LEVELS.map((lv) => { const p = levelProgress(lv), ready = lv.units.some((u) => u.ready); return `<li><a href="#/dersler#${lv.id}" style="text-decoration:none;--p:${p.pct}%">${ready ? sign(lv, "sm") : `<span class="sign sm off"><b>${lv.id}</b></span>`}</a>${ready ? `${p.done} / ${p.total}` : "yakında"}</li>`; }).join("")}</ul>
        </section>
      </div>`;

    const fz = $("#frieze"), cur = $(".stop.now", fz) || $$(".stop", fz).pop();
    if (cur && next !== readyUnits()[0]) fz.scrollLeft = cur.offsetLeft - Math.max(16, (fz.clientWidth - cur.offsetWidth) * (fz.clientWidth > 760 ? 0.42 : 0.5));
    /* Kenarda yarım kalan durağın yazısı gizlenir; yolun ucunda o yöndeki ok kalkar. */
    const trim = () => {
      if (!fz.isConnected) return;
      const a = fz.getBoundingClientRect();
      $$(".stop:not(.post)", fz).forEach((s) => { const r = s.getBoundingClientRect(); s.classList.toggle("cut", [a.left, a.right].some((x) => r.left < x - 4 && r.right > x + 4)); });
      const back = $('[data-roll="-1"]'), on = $('[data-roll="1"]'), had = document.activeElement;
      back.hidden = fz.scrollLeft < 4;
      on.hidden = fz.scrollLeft > fz.scrollWidth - fz.clientWidth - 4;
      if ((had === back || had === on) && had.hidden) (had === back ? on : back).focus({ preventScroll: true });
    };
    fz.addEventListener("scroll", () => requestAnimationFrame(trim), { passive: true });
    new ResizeObserver(trim).observe(fz);
    trim();
    const off = $("#hintOff");
    if (off) off.onclick = () => { S.settings.hintOff = true; save(); $("#addHint").remove(); };
    $$("[data-roll]").forEach((b) => b.onclick = () => fz.scrollBy({ left: Number(b.dataset.roll) * fz.clientWidth * 0.7, behavior: calm.matches ? "auto" : "smooth" }));
    if (freshPaint) showFresh(main); else if (cur) setTimeout(() => act($(".pic", cur)), 700);
  }
  function task(href, picture, title, sub, end) {
    return `<li><a class="task" href="${href}"><span aria-hidden="true">${picture}</span><span><b>${esc(title)}</b>${sub ? `<span class="sub">${esc(sub)}</span>` : ""}</span>${end ? `<span class="end">${esc(end)}</span>` : ""}</a></li>`;
  }

  /* ───────────── Ders haritası ───────────── */
  function viewRoadmap(main) {
    const next = nextLesson(), topics = (us) => `<ol>${us.map((u) => `<li>${esc(u.tr)}<span lang="de">${glue(u.de)}</span></li>`).join("")}</ol>`;
    main.innerHTML = `<div class="wrap">
      ${pageHead("dersler")}
      ${LEVELS.map((lv) => {
        const p = levelProgress(lv), ready = lv.units.some((u) => u.ready), later = lv.units.filter((u) => !u.ready);
        return `<section class="level" id="lvl-${lv.id}" aria-label="${esc(lv.title)}">
          <div class="level-info"><h2 style="font:inherit">${ready ? sign(lv) : `<span class="sign off"><b>${lv.id}</b><span>${esc(levelName(lv))}</span></span>`}</h2><div><p>${esc(lv.desc)}</p><p class="count">${ready ? `${p.done} / ${p.total} tamamlandı` : "Hazırlanıyor"}</p></div></div>
          ${ready ? `<div><ol class="shelf">${lv.units.filter((u) => u.ready).map((u) => unitTile(u, next)).join("")}</ol>${later.length ? `<div class="soon more"><h3>Yakında</h3>${topics(later)}</div>` : ""}</div>`
            : `<div class="soon"><details ${window.matchMedia("(max-width: 760px)").matches ? "" : "open"}><summary>Konuları gör</summary>${topics(lv.units)}</details>${lv === LEVELS.find((x) => !x.units.some((u) => u.ready)) ? `<div class="stand der" aria-hidden="true">${pic("der Kran", 0)}</div>` : ""}</div>`}
        </section>`;
      }).join("")}</div>`;
    const anchor = location.hash.split("#")[2];
    if (anchor) { const el = document.getElementById("lvl-" + anchor); if (el) el.scrollIntoView(); }
    showFresh(main);
  }
  function unitTile(u, next) {
    const st = lessonState(u.id), done = isDone(u.id), now = next && next.id === u.id;
    const status = done ? `Tamamlandı, %${st.best}` : now ? `<span class="mark">sıradaki</span>${st.best != null ? ` %${st.best}` : ""}` : st.best != null ? `En iyi sonucun %${st.best}` : "";
    return `<li><a class="unit ${now ? "now" : ""}" data-unit="${u.id}" href="#/ders/${u.id}"><span class="stand">${pic(unitPic(u)[0], paintOf(u.id))}</span><span class="txt"><span class="w ${unitPic(u)[0].slice(0, 3)}" lang="de">${glue(unitPic(u)[0])}</span><span class="t">${u.num}. ${esc(u.tr)}</span><span class="d" lang="de">${glue(u.de)}</span><span class="s">${status}</span></span></a></li>`;
  }

  /* ───────────── Ders sayfası ───────────── */
  function renderSection(s, id) {
    const title = s.title ? `<h2>${glue(s.title)}</h2>` : "", de = (html) => german(keep(html), { unit: id });
    switch (s.type) {
      case "text":
        return `<div class="block">${title}<div class="prose">${de(s.html)}</div></div>`;
      case "tip":
        return `<div class="block"><div class="callout tip"><h3>${ICON.tip}${glue(s.title || "İpucu")}</h3>${de(s.html)}</div></div>`;
      case "mistake":
        return `<div class="block"><div class="callout mistake"><h3>${ICON.cross}${esc(s.title || "Sık yapılan hatalar")}</h3>${german(keep(s.html), { unit: id, serif: true })}</div></div>`;
      case "table": {
        const isDe = s.head.map((_, k) => germanGroup(s.rows.map((r) => (/<i>/.test(r[k] || "") ? "" : r[k] || ""))));
        return `<div class="block">${title}<div class="table-wrap"><table><thead><tr>${s.head.map((h) => (h ? `<th scope="col"${langOf(h) === 1 && splitArticle(h) ? ' lang="de"' : ""}>${de(h)}</th>` : "<td></td>")).join("")}</tr></thead><tbody>${s.rows.map((r, n) => `<tr>${r.map((c, k) => `<td${isDe[k] && isDe[k][n] ? ' lang="de"' : ""}>${s.say && /^Örnek/.test(s.head[k]) ? c.split(", ").map((x, m) => `<button type="button" class="say-word" data-say="${esc(s.say[n][m])}" title="Dinle">${ICON.speak}<span>${de(x)}</span></button>`).join("") : de(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${s.note ? `<p class="note">${de(s.note)}</p>` : ""}</div>`;
      }
      case "vocab":
        return `<div class="block">${title}${vocabList(s.items, id)}</div>`;
      case "examples":
        return `<div class="block">${title}<div class="examples">${s.items.map((e) => `<div class="example">${speakBtn(e.de)}<span><span class="de" lang="de">${de(esc(e.de))}</span><span class="tr">${esc(e.tr)}</span></span></div>`).join("")}</div></div>`;
      default:
        return "";
    }
  }
  /* Resmi olan isimler resimli, diğerleri liste olarak gösterilir. */
  function vocabList(items, id) {
    const shown = items.filter((v) => PICS.has(v.de));
    const drawn = shown.length >= 4 ? shown : [];
    const rest = items.filter((v) => !drawn.includes(v));
    return (drawn.length ? `<div class="pic-vocab">${drawn.map((v) => `<button type="button" class="pv ${v.de.slice(0, 3)}" data-say="${esc(v.pl ? v.de + ". " + v.pl : v.de)}" title="Dinle"><span class="ear">${ICON.speak}</span>${pic(v.de)}<span class="de" lang="de" style="--n:${v.de.length}">${german(esc(v.de))}</span>${v.pl ? `<span class="pl" lang="de" style="--n:${v.pl.length}">${german(esc(v.pl))}</span>` : ""}<span class="tr">${esc(v.tr)}</span></button>`).join("")}</div>` : "")
      + (rest.length ? `<div class="vocab">${rest.map((v) => vocabItem(v, id)).join("")}</div>` : "");
  }
  function vocabItem(v, id) {
    const say = v.pl ? v.de + ". " + v.pl : v.de;
    return `<div class="vocab-item">${speakBtn(say)}<span><span class="de" lang="de">${german(esc(v.de), { unit: id })}${v.pl ? ` <span class="pl">${german(esc(v.pl))}</span>` : ""}</span><span class="tr">${esc(v.tr)}</span></span></div>`;
  }

  function viewLesson(main, id) {
    const u = unitById(id);
    if (!u) return router404(main);
    if (!u.ready) {
      main.innerHTML = `<div class="wrap slim"><a class="back-link" href="#/dersler">${ICON.back} Dersler</a>
        <div class="empty"><div class="der">${pic("der Kran", 0)}</div><h1>${esc(u.tr)}</h1><p class="de" lang="de">${esc(u.de)}</p><p>Bu ders henüz hazırlanıyor.${u.sum ? " Konusu: " + esc(u.sum) : ""}</p><a class="btn btn-primary" href="#/dersler">Hazır derslere dön</a></div></div>`;
      return;
    }
    const L = LESSONS[id];
    S.lessons[id] = Object.assign({}, S.lessons[id], { opened: true, last: today() });
    SPEECH.loadPack(u.level);
    save(); markActive();
    const idx = UNITS.indexOf(u);
    const prev = UNITS[idx - 1], nxt = UNITS[idx + 1];
    const [word, mean] = unitPic(u), art = word.slice(0, 3);
    const parts = L.sections.map((s, k) => ({ k, title: s.title || (s.type === "mistake" ? "Sık yapılan hatalar" : "İpucu") }));
    main.innerHTML = `<article>
      <header class="lesson-head field ${art} ${isDone(id) ? "done" : ""}"><div class="wrap">
        <div class="txt"><a class="back-link" href="#/dersler">${ICON.back} Dersler</a>
          <h1>${esc(u.tr)}</h1>
          <p class="de-title" lang="de">${glue(u.de)}</p>
          <ul class="goals">${L.goals.map((g) => `<li>${glue(g)}</li>`).join("")}</ul>
          <p class="meta">${u.level}, ünite ${u.num}. Yaklaşık ${L.minutes} dakika.${isDone(id) ? ` Tamamlandı: %${lessonState(id).best}` : ""}</p>
          <a class="btn head-test ${isDone(id) ? "btn-primary" : ""}" href="#/ders/${id}/test">${isDone(id) ? "Tekrar test et" : "Teste geç"} (${L.exercises.length} soru)</a></div>
        <figure><figcaption><button type="button" class="speak" data-say="${esc(word)}" data-pic=".lesson-head .pic" aria-label="Dinle: ${esc(word)}">${ICON.speak}</button><span><b lang="de">${glue(word)}</b>${esc(mean)}</span></figcaption>${pic(word, paintOf(id))}</figure>
      </div></header>
      <div class="wrap lesson-body">
        <nav class="toc" aria-label="Bu derste">${parts.map((p) => `<button type="button" data-go="${p.k}">${esc(p.title)}</button>`).join("")}${L.summary ? `<button type="button" data-go="son">Kısaca</button>` : ""}</nav>
        <div>
          <details class="jump"><summary>Bu derste</summary>${parts.map((p) => `<button type="button" data-go="${p.k}">${esc(p.title)}</button>`).join("")}${L.summary ? `<button type="button" data-go="son">Kısaca</button>` : ""}</details>
          <p class="intro">${german(keep(L.intro), { unit: id })}</p>
          ${L.sections.map((s, k) => renderSection(s, id).replace('class="block"', `class="block" data-part="${k}"`)).join("")}
          ${L.summary ? `<section class="block recap" data-part="son"><h2>Kısaca</h2><ol>${L.summary.map((x) => `<li>${german(keep(x), { unit: id })}</li>`).join("")}</ol></section>` : ""}
          <div class="lesson-foot">
            <a class="btn btn-primary" href="#/ders/${id}/test">Alıştırmalara başla (${L.exercises.length} soru)</a>
          </div>
          <nav class="near" aria-label="Komşu dersler">${[[prev, "Önceki ders"], [nxt, "Sonraki ders"]].filter(([x]) => x && x.ready).map(([x, t]) => `<a class="task" data-unit="${x.id}" href="#/ders/${x.id}">${pic(unitPic(x)[0], paintOf(x.id))}<span><b>${esc(x.tr)}</b><span class="sub">${t}</span></span></a>`).join("")}</nav>
        </div>
      </div></article>`;
    $$("[data-go]").forEach((b) => b.onclick = () => $(`[data-part="${b.dataset.go}"]`).scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" }));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        $$("[data-go]").forEach((b) => b.dataset.go === e.target.dataset.part ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
      }), { rootMargin: "-15% 0px -70% 0px" });
      $$("[data-part]").forEach((p) => io.observe(p));
      cleanup = () => io.disconnect();
    }
    reachTables();
    setTimeout(() => act($(".lesson-head .pic")), 650);
  }
  /* Dar ekranda yana kayan tablolar klavyeyle de kaydırılabilsin */
  function reachTables() {
    $$(".table-wrap").forEach((t) => {
      if (t.scrollWidth > t.clientWidth) { t.tabIndex = 0; t.setAttribute("role", "group"); t.setAttribute("aria-label", "Yana kayan tablo"); }
      else ["tabindex", "role", "aria-label"].forEach((a) => t.removeAttribute(a));
    });
  }
  function router404(main) { main.innerHTML = `<div class="wrap empty"><h1>Ders bulunamadı</h1><a class="btn btn-primary" href="#/dersler">Derslere dön</a></div>`; }

  /* ───────────── Quiz motoru ─────────────
     opts.word: dersin resmi. Her doğru cevapta biraz daha boyanır. */
  const TYPE_LABEL = { mc: "Doğru cevabı seç", fill: "Boşluğu doldur", order: "Cümleyi kur", listen: "Dinle ve yaz", art: "Artikeli seç" };

  function runQuiz(main, opts) {
    const items = opts.items;
    const solo = !opts.word;
    let i = 0, score = 0, marks = [];
    const wrong = [];

    const onKey = (e) => {
      if (e.target.matches("input, textarea, select") || e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 9) {
        const btns = $$(".option:not([disabled]), .art-btn:not([disabled])");
        if (btns[n - 1]) { e.preventDefault(); btns[n - 1].click(); }
      }
    };
    document.addEventListener("keydown", onKey);
    let stopParty = () => {};
    cleanup = () => { document.removeEventListener("keydown", onKey); stopParty(); };

    function shell() {
      main.innerHTML = `<div class="wrap quiz ${solo ? "solo" : ""}"><h1 class="unseen">${esc(opts.title)}: test</h1>
        <div class="quiz-top"><a class="back-link" href="${opts.backHref}">${ICON.back} ${esc(opts.backLabel)}</a>
          <div class="steps" aria-hidden="true">${items.map(() => "<i></i>").join("")}</div><span class="quiz-count"></span></div>
        ${solo ? "" : `<aside class="quiz-side ${opts.word[0].slice(0, 3)}" aria-hidden="true"><div class="stand">${pic(opts.word[0], 0)}</div><p><b lang="de">${glue(opts.word[0])}</b><span>Her doğru cevapta boya biraz daha yükselir.</span></p></aside>`}
        <div class="q"><div class="q-head"></div><div class="q-body"></div></div></div>`;
    }
    function steps() {
      $$(".steps i").forEach((el, k) => { el.className = marks[k] === true ? "ok" : marks[k] === false ? "no" : k === i ? "at" : ""; });
      $(".quiz-count").textContent = Math.min(i + 1, items.length) + " / " + items.length;
    }

    function show() {
      if (i >= items.length) return finish();
      const q = items[i];
      let top = "", body = "";
      if (q.t === "mc") {
        const de = germanGroup(q.o);
        top = `<div class="q-text">${/___/.test(q.q) && langOf(q.q) === 1 ? glue(q.q).replace(/^([^(]*)(.*)$/, '<span lang="de">$1</span>$2') : glue(q.q)}</div>`;
        body = `<div class="options">${q.o.map((o, k) => `<button type="button" class="option" data-k="${k}"><span class="k" aria-hidden="true">${k + 1}</span><span${de[k] ? ' lang="de"' : ""}>${glue(o)}</span>${ICON.check}</button>`).join("")}</div>`;
      } else if (q.t === "fill") {
        const parts = q.q.split("___");
        body = `<div class="fill-line" lang="de">${glue(parts[0])}<input class="input inline" lang="de" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cevap">${glue(parts[1] || "")}</div>
          ${q.h ? `<div class="q-hint">${explain(q.h, q)}</div>` : ""}${umlautBar()}`;
      } else if (q.t === "order") {
        const words = shuffle(q.w);
        if (words.join(" ") === q.w.join(" ") && q.w.length > 1) words.reverse();
        top = `<div class="q-text">${esc(q.tr)}</div>`;
        body = `<div class="q-hint">Kelimelere dokunarak Almanca cümleyi kur.</div>
          <div class="answer-line" lang="de" id="line" aria-label="Kurduğun cümle"></div>
          <div class="chips" id="pool">${words.map((w, k) => `<button type="button" class="chip" lang="de" data-w="${esc(w)}" data-id="${k}">${esc(w)}</button>`).join("")}</div>`;
      } else if (q.t === "listen") {
        top = `<div class="q-text">${esc(q.p || "Duyduğunu yaz.")}</div>`;
        body = `<div class="listen-box">${speakBtn(q.de, "lg")}<button type="button" class="btn" data-slow="${esc(q.de)}">${ICON.slow} Yavaş dinle</button></div>
          <input class="input" lang="de" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cevap" placeholder="Buraya yaz">${umlautBar()}`;
      } else if (q.t === "art") {
        const full = q.a + " " + q.n;
        body = `<div class="stage ${PICS.has(full) ? "" : "bare"}" id="stage">${PICS.has(full) ? pic(full, 0) : ""}
            <div class="noun" lang="de"><span class="slot" id="slot">&nbsp;</span>${esc(q.n)}</div><div class="mean">${esc(q.tr)}</div></div>
          <div class="art-buttons">${["der", "die", "das"].map((a) => `<button type="button" class="art-btn ${a}" data-art="${a}" lang="de">${a}</button>`).join("")}</div>
          <p class="kbd-hint">Klavyede 1, 2 ve 3 tuşlarını da kullanabilirsin.</p>`;
      }
      const needsCheck = q.t === "fill" || q.t === "listen" || q.t === "order";
      $(".q-head").innerHTML = `<div class="q-type">${TYPE_LABEL[q.t]}</div>${top}`;
      $(".q-body").innerHTML = `${body}<div id="fb" aria-live="polite"></div>
        <div class="quiz-actions">${needsCheck ? `<button type="button" class="btn btn-primary" id="check">Kontrol et</button><button type="button" class="btn btn-ghost" id="skip">Bilmiyorum</button>` : ""}</div>`;
      steps();
      bind(q);
      if (q.t === "listen") setTimeout(() => SPEECH.speak(q.de, false, $(".speak.lg")), 250);
      const inp = $("#ans");
      if (inp && window.matchMedia("(pointer:fine)").matches) inp.focus();
    }

    function umlautBar() {
      return `<div class="umlauts" role="group" aria-label="Özel harfler">${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) => `<button type="button" data-ins="${c}" tabindex="-1" aria-label="${c} harfini ekle">${c}</button>`).join("")}</div>`;
    }

    function bind(q) {
      let answered = false;
      const done = (ok, correctText, note, given) => {
        if (answered) return; answered = true;
        marks[i] = ok;
        if (ok) { score++; if (!solo) { const p = $(".quiz-side .pic"); paintTo(p, (score / items.length) * 100); act(p); } } else wrong.push({ q, correct: correctText, given });
        steps(); $$(".steps i")[i]?.classList.add("at");
        const extra = [note && explain(note, q), q.ex ? explain(q.ex, q) : q.t === "art" ? articleHint(q.n, q.a, q.pl, ok) : "", q.t === "order" || q.t === "listen" ? esc(q.tr || "") : ""].filter(Boolean).join("<br>");
        /* Artikel sorusunda sonuç sahnede yazar; altta yalnızca ipucu kalır. */
        if (q.t === "art") $("#fb").innerHTML = `<p class="unseen">${ok ? "Doğru!" : "Yanlış. Doğru cevap:"} <span lang="de">${esc(correctText)}</span></p>${extra ? `<div class="feedback bad">${extra}</div>` : ""}`;
        else $("#fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">
          <strong>${ok ? ICON.check + "Doğru!" : ICON.cross + "Yanlış"}</strong>
          ${!ok && correctText ? `Doğru cevap: ${answer(q, correctText, "ans")}` : ""}${extra}</div>`;
        $(".quiz-actions").innerHTML = `<button type="button" class="btn btn-primary" id="next">${i + 1 < items.length ? "Devam et" : "Sonucu gör"}</button>`;
        $("#next").focus({ preventScroll: true });
        $("#next").onclick = () => { i++; show(); window.scrollTo(0, 0); };
        /* Telefonda düğme alta yapışık durur: açıklama arkasında kalıyorsa da kaydır. */
        if ($("#next").getBoundingClientRect().bottom > innerHeight - 8 || $("#fb").getBoundingClientRect().bottom > $(".quiz-actions").getBoundingClientRect().top + 1) $("#fb").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
        if (q.t === "order") SPEECH.speak(correctText);
      };

      if (q.t === "mc") {
        $$(".option").forEach((b) => b.onclick = () => {
          const k = Number(b.dataset.k);
          $$(".option").forEach((x) => { x.disabled = true; if (Number(x.dataset.k) === q.a) x.classList.add("correct"); });
          if (k !== q.a) { b.classList.add("wrong"); $("svg", b).outerHTML = ICON.cross; }
          done(k === q.a, q.o[q.a], "", q.o[k]);
        });
      }
      if (q.t === "art") {
        $$(".art-btn").forEach((b) => b.onclick = () => {
          const ok = b.dataset.art === q.a, stage = $("#stage"), right = $(`.art-btn.${q.a}`);
          $$(".art-btn").forEach((x) => { x.disabled = true; });
          right.classList.add("right-pick");
          $(".kbd-hint")?.remove();
          $("#slot").textContent = q.a;
          stage.classList.add(q.a);
          stage.insertAdjacentHTML("beforeend", `<span class="verdict ${ok ? "ok" : "bad"}" aria-hidden="true">${ok ? ICON.check + "Doğru!" : ICON.cross + "Yanlış"}</span>`);
          const p = $(".pic", stage);
          SPEECH.speak(q.a + " " + q.n);
          /* Yanlışta resim boyanmaz: yalnızca artikel ve çizgiler doğru rengi gösterir. */
          if (!ok) { b.classList.add("wrong-pick"); stage.classList.add("miss"); done(false, q.a + " " + q.n, "", b.dataset.art + " " + q.n); return; }
          /* Doğruda renk, basılan düğmeden yayılıp sahneyi ve resmi boyar. */
          const s = stage.getBoundingClientRect(), r = right.getBoundingClientRect();
          stage.style.setProperty("--x", r.left + r.width / 2 - s.left + "px");
          stage.classList.add("field");
          void stage.offsetWidth;
          stage.classList.add("lit");
          if (p) { paintTo(p, 100); setTimeout(() => act(p), 450); }
          done(true, q.a + " " + q.n);
        });
      }
      if (q.t === "fill" || q.t === "listen") {
        const inp = $("#ans");
        const answers = q.t === "listen" ? (q.a || [q.de]) : q.a;
        const submit = () => {
          if (answered) return;
          if (!inp.value.trim()) { inp.focus(); return; }
          const r = check(inp.value, answers);
          inp.classList.add(r.ok ? "correct" : "wrong");
          inp.readOnly = true;
          done(r.ok, answers[0], r.note, inp.value.trim());
        };
        $("#check").onclick = submit;
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); answered ? $("#next").click() : submit(); } });
        $$("[data-ins]").forEach((b) => b.onclick = () => {
          if (answered) return;
          const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? inp.value.length;
          inp.value = inp.value.slice(0, s) + b.dataset.ins + inp.value.slice(e);
          inp.focus(); inp.setSelectionRange(s + 1, s + 1);
        });
        $("#skip").onclick = () => { inp.readOnly = true; inp.classList.add("wrong"); done(false, answers[0]); };
      }
      if (q.t === "order") {
        const line = $("#line"), pool = $("#pool");
        const move = (chip) => {
          if (answered) return;
          const all = $$(".chip"), from = new Map(all.map((c) => [c, c.getBoundingClientRect()]));
          (chip.parentElement === pool ? line : pool).appendChild(chip);
          if (!calm.matches && chip.animate) all.forEach((c) => {
            const a = from.get(c), b = c.getBoundingClientRect(), x = a.left - b.left, y = a.top - b.top;
            if (x || y) c.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(.16, 1, .3, 1)" });
          });
          chip.focus({ preventScroll: true });
        };
        [line, pool].forEach((el) => el.addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (c) move(c); }));
        const end = q.a[0] + ((q.tr || "").trim().endsWith("?") ? "?" : ".");
        $("#check").onclick = () => {
          if (answered) return;
          const built = $$(".chip", line).map((c) => c.dataset.w).join(" ");
          if (!built) return toast("Önce kelimelere dokunarak cümleyi kur.");
          const r = check(built, q.a);
          line.classList.add(r.ok ? "correct" : "wrong");
          done(r.ok, end, r.note, built);
        };
        $("#skip").onclick = () => { if (answered) return; line.classList.add("wrong"); done(false, end); };
      }
    }

    function finish() {
      const pct = Math.round((score / items.length) * 100);
      const pass = !solo && pct >= 70;
      const first = pass && !isDone(opts.unit.id);
      if (opts.onFinish) opts.onFinish(pct, score, items.length);
      markActive();
      const msg = pct >= 90 ? "Harika! Bu konuya hâkimsin." : pct >= 70 ? "Güzel! Ders tamamlandı." : pct >= 50 ? "Fena değil. Dersi bir kez daha okuyup tekrar dene." : "Bu konuyu tekrar etmekte fayda var. Acele etme!";
      if (pass) return celebrate(pct, msg, first);
      const word = solo ? opts.pic : opts.word[0];
      main.innerHTML = `<section class="result" aria-label="Sonuç"><div class="wrap">
          <div class="txt"><div class="score">%${pct}</div><h1>${solo && pct >= 70 && pct < 90 ? "Güzel! İyi gidiyorsun." : msg}</h1>
            <p>${esc(opts.title)}: ${items.length} sorudan ${score} doğru.${solo ? "" : " Resmin tamamı %70'te boyanır."}</p>
            <div class="actions">${pct < 70 ? `<button type="button" class="btn btn-primary" id="again">Tekrar dene</button>${solo ? "" : `<a class="btn" href="${opts.backHref}">Dersi oku</a>`}` : ""}${pct >= 70 || solo ? `<a class="btn ${pct >= 70 ? "btn-primary" : ""}" href="${opts.nextHref}">${esc(opts.nextLabel)}</a>` : ""}${pct >= 70 ? `<button type="button" class="btn" id="again">Tekrar dene</button>` : ""}</div></div>
          <div aria-hidden="true">${pic(word, solo ? 100 : pct)}</div></div></section>
        ${review()}`;
      setTimeout(() => act($(".result .pic")), 400);
      window.scrollTo(0, 0);
      bindAgain();
    }
    function review() {
      return wrong.length ? `<div class="wrap slim" style="padding-top:var(--s7)"><h2>Gözden geçir</h2><div style="margin-top:var(--s4)">${wrong.map((w) => `<div class="review-item">${explain(questionText(w.q), w.q)}${w.given ? `<s>${glue(w.given)}</s>` : ""}${answer(w.q, w.correct)}</div>`).join("")}</div></div>` : "";
    }
    function bindAgain() {
      $("#again").onclick = () => { stopParty(); SPEECH.stop(); i = 0; score = 0; marks = []; wrong.length = 0; const sh = shuffle(items); items.length = 0; items.push(...sh); shell(); show(); window.scrollTo(0, 0); };
    }

    /* Ders tamamlandı. Resim testteki yerinden sahneye gelir, son boyası yükselir (.big);
       rengi ekrana yayılırken kelimesi söylenir (.lit); sonra geri çekilip sokaktaki yerini görürüz (.rest).
       Uzun hâli yalnızca ders ilk kez geçildiğinde oynar; bir dokunuş ya da tuş sona atlar. */
    function celebrate(pct, msg, first) {
      const [word, mean] = opts.word, art = word.slice(0, 3), long = first && !calm.matches;
      const us = readyUnits(), at = us.indexOf(opts.unit), painted = us.filter((u) => isDone(u.id)).length;
      const post = (id) => `<span class="post">${sign(LEVELS.find((l) => l.id === id), "sm")}<i></i></span>`;
      const side = (from, to) => us.slice(Math.max(0, from), to).map((u) => {
        const k = us.indexOf(u), before = us[k - 1];
        return (k > 0 && before.level !== u.level ? post(before.level) : "") + (u === opts.unit ? "" : pic(unitPic(u)[0], paintOf(u.id)));
      }).join("") + (to > us.length ? post(us[us.length - 1].level) : "");
      const timers = [];
      let over = false;
      const later = (fn, ms) => timers.push(setTimeout(fn, ms));

      const draw = () => {
        if (over) return;
        main.innerHTML = `<section class="result pass ${long ? "big" : ""}" tabindex="-1" aria-label="Sonuç: %${pct}. ${esc(msg)}">
          <div class="wrap"><div class="txt">
            <p class="won" style="--n:${word.length}"><span lang="de">${glue(word)}</span></p>
            <div class="told"><p class="won-tr"><button type="button" class="speak" data-say="${esc(word)}" data-pic=".ground .me .pic" aria-label="Dinle: ${esc(word)}">${ICON.speak}</button>${esc(mean)}</p>
            <h1>${msg}</h1>
            <p>${esc(opts.title)}: ${items.length} sorudan ${score} doğru, <b>%${pct}</b>.<br>${us.length} resimden <b>${painted} tanesi</b> boyandı.</p>
            <div class="actions"><a class="btn btn-primary" href="${opts.nextHref}">${esc(opts.nextLabel)}</a><button type="button" class="btn" id="again">Tekrar dene</button></div></div></div></div>
          <div class="ground" aria-hidden="true"><div class="side">${side(at - 10, at + 1)}</div><div class="me">${pic(word, pct)}</div><div class="side">${side(at + 1, at + 11)}</div></div>
          </section>${review()}`;
        window.scrollTo(0, 0);
        bindAgain();
        $(".result").focus({ preventScroll: true });
      };
      const me = () => $(".ground .me .pic");
      const light = () => { $(".result").classList.add("field", art, "lit"); };
      const rest = () => { $(".result").classList.add("rest"); document.removeEventListener("pointerdown", skip); document.removeEventListener("keydown", skip); };
      const say = () => { act(me()); if (SPEECH.clip(word)) SPEECH.speak(word); };
      const skip = (e) => { if (e.repeat || !$(".result")) return; timers.forEach(clearTimeout); paintTo(me(), 100); light(); rest(); };
      stopParty = () => { over = true; timers.forEach(clearTimeout); document.removeEventListener("pointerdown", skip); document.removeEventListener("keydown", skip); };

      const play = () => {
        if (over) return;
        paintTo(me(), 100);
        if (!long) { light(); if (!calm.matches) later(() => act(me()), 700); return; }
        const t = pct >= 100 ? 250 : 800; // tam puanda yükselecek boya kalmaz
        later(() => { light(); say(); }, t);
        later(rest, t + 1700);
      };
      if (long) { document.addEventListener("pointerdown", skip); document.addEventListener("keydown", skip); }
      const from = $(".quiz-side .pic");
      if (document.startViewTransition && from && !calm.matches) {
        from.style.viewTransitionName = "won-pic";
        const t = document.startViewTransition(() => { draw(); if (!over) me().style.viewTransitionName = "won-pic"; });
        [t.ready, t.updateCallbackDone].forEach((x) => x.catch(() => {}));
        t.finished.catch(() => {}).then(() => { if (over) return; me().style.viewTransitionName = ""; if (!$(".result.rest")) play(); });
      } else { draw(); play(); }
    }

    shell();
    show();
  }
  /* Çoktan seçmelide cevap Türkçe de olabilir; diğer sorularda hep Almancadır. */
  function answer(q, text, cls = "") {
    if (q.t === "mc" && !germanGroup(q.o)[q.o.indexOf(text)]) return `<b class="${cls}" style="font-family:var(--tr)">${esc(text)}</b>`;
    /* Boşluğa gelen artikel cümlesiyle birlikte okunur: "an der Wand" Dativ'dir, boyanmaz. */
    if (/^(der|die|das)$/.test(text)) {
      const at = (q.q || "").indexOf("___"), own = at < 0 || ownArticle(q.q.replace("___", text), at, EARLY.test(q.unit));
      return `<b class="${cls} ${own ? "g-" + text : ""}" lang="de">${text}</b>`;
    }
    return `<b class="${cls}" lang="de">${german(esc(text), { unit: q.unit })}</b>`;
  }
  /* Açıklama ve ipuçları: Türkçe cümlenin içindeki Almanca tırnaklı yazılır, artikeller boyanır. */
  const explain = (text, q) => german(esc(text), { unit: q.unit, serif: true });
  /* Artikel ipucu: "Tahmin etmeye yardımcı ekler" tablosundaki kurallar, yalnızca doğru sonuç verdiklerinde. */
  function articleHint(noun, art, pl, ok) {
    const m = [[/(ung|heit|keit|schaft|ion|tät)$/, "die"], [/(chen|lein)$/, "das"], [/(ment|um)$/, "das"], [/(ling|ismus)$/, "der"]].find(([re, a]) => a === art && re.test(noun));
    const a = `<b class="g-${art}" lang="de">${art}</b>`;
    if (m) return `<span lang="de">-${m[0].exec(noun)[1]}</span> ile biten isimler ${a} alır.`;
    if (/tag$|^Mittwoch$/.test(noun) && art === "der") return `Günler ${a} alır.`;
    if (/e$/.test(noun) && art === "die") return `<span lang="de">-e</span> ile biten isimlerin çoğu ${a} alır.`;
    return ok ? "" : `Bunun için bir kural yok. Artikeliyle birlikte ezberle: <span lang="de">${german(esc(art + " " + noun + (pl ? ", " + pl : "")))}</span>.`;
  }
  function questionText(q) {
    if (q.t === "mc") return q.q;
    if (q.t === "fill") return q.q;
    if (q.t === "order") return q.tr;
    if (q.t === "listen") return "Dinleme (" + (q.tr || "") + ")";
    if (q.t === "art") return q.n + " (" + q.tr + ")";
    return "";
  }

  /* Sayfa hemen çizilir; ses paketleri arkadan yüklenir. */
  function withPacks(levels, fn) {
    [...new Set(levels)].forEach((l) => SPEECH.loadPack(l));
    fn();
  }
  const readyLevels = () => [...new Set(readyUnits().map((u) => u.level))];

  function viewLessonQuiz(main, id) {
    const u = unitById(id);
    if (!u || !u.ready) return router404(main);
    const L = LESSONS[id];
    const idx = UNITS.indexOf(u);
    const nxt = UNITS.slice(idx + 1).find((x) => x.ready);
    withPacks([u.level], () => runQuiz(main, {
      title: u.tr,
      word: unitPic(u),
      unit: u,
      items: L.exercises.slice(),
      backHref: "#/ders/" + id,
      backLabel: "Derse dön",
      nextHref: nxt ? "#/ders/" + nxt.id : "#/dersler",
      nextLabel: nxt ? "Sonraki ders" : "Derslere dön",
      onFinish(pct) {
        const st = Object.assign({ opened: true }, S.lessons[id]);
        st.best = Math.max(st.best || 0, pct);
        st.last = today();
        S.lessons[id] = st;
        S.tests.unshift({ name: u.level + " · " + u.tr, pct, date: new Date().toISOString() });
        S.tests = S.tests.slice(0, 50);
        save();
        freshPaint = id;
      }
    }));
  }

  /* ───────────── Gramer ───────────── */
  /* Kuralın kısa örneği: bölümün kendi "peek" cümlesi; yoksa tablonun örneği ya da metindeki ilk Almanca örnek. */
  function peek(s) {
    if (s.peek) return esc(s.peek);
    if (s.type !== "table") return (/<i>(.*?)<\/i>/.exec(s.html || "") || [])[1] || "";
    const row = s.rows[0], ex = s.head.findIndex((h) => /^Örnek/.test(h));
    if (/pozisyon/.test(s.head[0])) return row.join(" ");
    if (ex > -1) return row[ex].split(" = ")[0];
    return row.filter((c) => c && langOf(c) !== -1).join(", ") || row.join(", ");
  }
  function viewGrammar(main) {
    const groups = LEVELS.map((lv) => {
      const items = [];
      lv.units.filter((u) => u.ready).forEach((u) => LESSONS[u.id].sections.forEach((s) => { if (s.grammar) items.push({ u, s }); }));
      return { lv, items };
    });
    main.innerHTML = `<div class="wrap">
      ${pageHead("gramer")}
      <div class="gram"><nav class="gram-side" aria-label="Konular">${groups.filter((g) => g.items.length).map(({ lv, items }, k) => `<div class="${k ? "" : "open"}"><button type="button" class="to-level" data-to="g-${lv.id}" aria-label="${esc(lv.title)} konularına git">${sign(lv, "sm").replace("passed", "")}</button>${[...new Set(items.map((x) => x.u))].map((u) => `<button type="button" data-to="gu-${u.id}">${esc(u.tr)}</button>`).join("")}</div>`).join("")}</nav>
      <div>
        <div class="search-wrap">${ICON.search}<input class="input search" id="gsearch" type="search" placeholder="Ara: artikel, sein, soru" aria-label="Gramer konularında ara"></div>
        <p class="muted" id="gcount" role="status" style="margin-top:var(--s3)"></p>
        <div id="glist">${groups.map(({ lv, items }) => {
          const units = [...new Set(items.map((x) => x.u))];
          return `<section class="g-level" id="g-${lv.id}"><h2>${lv.id} ${esc(levelName(lv))}</h2>
          ${items.length ? units.map((u) => { const [w] = unitPic(u); return `<div class="g-unit" id="gu-${u.id}"><a class="g-tile ${isDone(u.id) ? "field " : ""}${w.slice(0, 3)}" href="#/ders/${u.id}" tabindex="-1" aria-hidden="true">${pic(w, paintOf(u.id))}</a><div><h3><a href="#/ders/${u.id}">${esc(u.tr)}</a></h3><p class="g-de" lang="de">${glue(u.de)}</p>
            ${items.filter((x) => x.u === u).map(({ s }) => `<details class="g-item" data-search="${esc((s.title + " " + u.tr + " " + u.de).toLocaleLowerCase("tr"))}"><summary><span>${glue(s.title)}<span class="g-peek" lang="de">${german(peek(s), { unit: u.id })}</span></span></summary><div class="g-body">${renderSection(Object.assign({}, s, { title: "" }), u.id)}</div></details>`).join("")}</div></div>`; }).join("")
            : `<p class="muted">Bu seviyenin gramer konuları dersler eklendikçe burada görünecek.</p>`}</section>`;
        }).join("")}</div>
      </div></div></div>`;
    const inp = $("#gsearch");
    $$("[data-to]").forEach((b) => b.onclick = () => document.getElementById(b.dataset.to).scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" }));
    /* Yan menü: okunan konu işaretli, yalnızca onun seviyesi açık. */
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const at = $(`.gram-side [data-to="${e.target.id}"]`);
        $$(".gram-side [aria-current]").forEach((b) => b.removeAttribute("aria-current"));
        at.setAttribute("aria-current", "true");
        $$(".gram-side > div").forEach((d) => d.classList.toggle("open", d.contains(at)));
      }), { rootMargin: "-20% 0px -79% 0px" });
      $$(".g-unit").forEach((g) => io.observe(g));
      cleanup = () => io.disconnect();
    }
    inp.addEventListener("input", () => {
      const flat = (s) => s.replace(/\u00a0/g, " "), low = (s) => flat(s).toLocaleLowerCase("tr"), q = low(inp.value.trim());
      let n = 0;
      $$(".g-item").forEach((d) => { const hit = !q || d.dataset.search.includes(q) || low(d.textContent).includes(q) || flat(d.textContent).toLowerCase().includes(q); d.hidden = !hit; if (hit) n++; d.open = !!q && hit && q.length > 1; });
      $$(".g-unit").forEach((g) => { g.hidden = !$$(".g-item", g).some((d) => !d.hidden); });
      $$(".g-level").forEach((g) => { g.hidden = !!q && !$$(".g-unit", g).some((d) => !d.hidden); });
      $("#gcount").textContent = !q ? "" : n ? `${n} konu bulundu.` : "Sonuç yok. Daha kısa bir kelime dene, örneğin “artikel”.";
    });
  }

  /* ───────────── Testler ───────────── */
  function allExercises() {
    const out = [];
    readyUnits().forEach((u) => LESSONS[u.id].exercises.forEach((e) => out.push(e)));
    return out;
  }
  function articleItems() {
    const seen = new Set(), out = [];
    allVocab().forEach((v) => {
      const sp = splitArticle(v.de);
      if (sp && !seen.has(sp.noun)) { seen.add(sp.noun); out.push({ t: "art", n: sp.noun, a: sp.art, tr: v.tr, pl: v.pl }); }
    });
    readyUnits().forEach((u) => LESSONS[u.id].exercises.forEach((e) => { if (e.t === "art" && !seen.has(e.n)) { seen.add(e.n); out.push(e); } }));
    return out;
  }
  function listenItems() {
    const out = [];
    readyUnits().forEach((u) => {
      const L = LESSONS[u.id], lv = LEVELS.findIndex((x) => x.id === u.level);
      L.exercises.forEach((e) => { if (e.t === "listen") out.push(Object.assign({ lv }, e)); });
      L.sections.forEach((s) => { if (s.type === "examples") s.items.forEach((x) => out.push({ lv, t: "listen", de: x.de, tr: x.tr, p: "Duyduğun cümleyi yaz." })); });
    });
    return out;
  }
  const SPECIAL = {
    artikel: { title: "Artikel antrenmanı", desc: "Rastgele 20 isim. Doğru artikeli seç, resim rengini bulsun.", pic: "das Buch", make: () => shuffle(articleItems()).slice(0, 20) },
    karisik: { title: "Karışık tekrar testi", desc: "Hazır olan bütün derslerden 15 rastgele soru.", pic: "der Würfel", go: "Karışık teste başla", make: () => shuffle(allExercises()).slice(0, 15) },
    dinleme: { title: "Dinleme antrenmanı", desc: "10 cümleyi dinle ve yaz. Kulağını Almancaya alıştır.", pic: "der Kopfhörer", go: "Dinlemeye başla", make: () => shuffle(listenItems()).slice(0, 10).sort((a, b) => a.lv - b.lv) } // kolaydan zora
  };

  function viewTests(main) {
    main.innerHTML = `<div class="wrap">
      ${pageHead("testler")}
      <div class="drills">
        <a class="drill wide" href="#/test/artikel"><span class="txt"><h2>${SPECIAL.artikel.title}</h2><p>${SPECIAL.artikel.desc}</p><span class="btn btn-primary">Artikel antrenmanına başla</span></span>
          <span class="doors" aria-hidden="true">${["der Apfel", "die Tür", "das Buch"].map((w) => `<span class="door field ${w.slice(0, 3)}"><b lang="de">${w.slice(0, 3)}</b>${pic(w)}</span>`).join("")}</span></a>
        ${["karisik", "dinleme"].map((k) => `<a class="drill" href="#/test/${k}"><span class="txt"><h2>${SPECIAL[k].title}</h2><p>${SPECIAL[k].desc}</p><span class="btn">${SPECIAL[k].go}</span></span><span aria-hidden="true">${pic(SPECIAL[k].pic)}</span></a>`).join("")}
      </div>
      <div class="tests">
        <section><h2>Ders testleri</h2>${LEVELS.filter((lv) => lv.units.some((u) => u.ready)).map((lv) => `<div class="by-level">${sign(lv)}<ul class="rows two">${lv.units.filter((u) => u.ready).map((u) => {
          const st = lessonState(u.id), done = isDone(u.id);
          return task(`#/ders/${u.id}/test`, pic(unitPic(u)[0], paintOf(u.id)), u.tr, done ? "Tamamlandı" : st.best != null ? "Tamamlamak için %70 gerekli" : `Ünite ${u.num}`, st.best != null ? "%" + st.best : LESSONS[u.id].exercises.length + " soru");
        }).join("")}</ul></div>`).join("")}</section>
        <section class="last"><h2>Son sonuçlar</h2>
          ${S.tests.length
            ? `<ul class="rows two">${S.tests.slice(0, 10).map((t) => `<li class="row" style="padding-block:14px;flex-wrap:nowrap"><span style="flex:1;line-height:1.35">${esc(t.name.replace(" · ", ", "))}<br><small class="muted">${fmtDate(t.date)}</small></span><b style="font-variant-numeric:tabular-nums">%${t.pct}</b></li>`).join("")}</ul>`
            : `<p class="muted">Henüz test çözmedin. Sonuçların burada listelenecek.</p>`}</section>
      </div></div>`;
    $$(".drill").forEach((d) => d.addEventListener("pointerenter", () => $$(".pic", d).forEach(act)));
  }
  function viewSpecialTest(main, key) {
    const t = SPECIAL[key];
    if (!t) return router404(main);
    withPacks(readyLevels(), () => runQuiz(main, {
      title: t.title, pic: t.pic, items: t.make(), backHref: "#/testler", backLabel: "Testler",
      nextHref: "#/testler", nextLabel: "Testlere dön",
      onFinish(pct) { S.tests.unshift({ name: t.title, pct, date: new Date().toISOString() }); S.tests = S.tests.slice(0, 50); save(); }
    }));
  }

  /* ───────────── Kelime kartları (Leitner sistemi) ───────────── */
  const INTERVALS = [0, 1, 3, 7, 16, 35]; // kutu → gün
  function viewCards(main) {
    const deck = cardDeck();
    if (!deck.length) {
      const first = readyUnits()[0], [word, mean] = unitPic(first);
      main.innerHTML = `<div class="wrap slim">${pageHead("kartlar")}
        <div class="empty no-cards"><div><h2>Henüz kartın yok</h2><p>Bir dersi açtığında o dersin kelimeleri buraya kendiliğinden eklenir.</p><a class="btn btn-primary" href="#/ders/${first.id}">İlk derse git</a></div>
          <div class="deck"><button type="button" class="flash-card" id="sample">
            <span class="face"><span class="big" lang="de">${german(esc(word))}</span><small>Örnek kart: çevirmek için dokun</small></span>
            <span class="face back field ${word.slice(0, 3)}" aria-hidden="true">${pic(word, 0)}<span class="big">${esc(mean)}</span><span class="mid" lang="de">${german(esc(word))}</span></span></button></div></div>
        <p class="unseen" role="status" id="told"></p></div>`;
      SPEECH.loadPack(first.level);
      $("#sample").onclick = () => {
        const back = $("#sample").classList.toggle("turned"), p = $("#sample .pic");
        $("#told").textContent = back ? mean : "";
        paintTo(p, 0);
        if (!back) return;
        setTimeout(() => { paintTo(p, 100); setTimeout(() => act(p), 500); }, calm.matches ? 0 : 260);
        SPEECH.speak(word);
      };
      return;
    }
    let queue, size, reviewed = 0, busy = false;
    const begin = (set) => { queue = set.left; size = set.size; keepSet({ day: today(), words: [...Array(size - queue.length).fill(""), ...queue.map((v) => v.de)] }); };
    begin(cardSet());
    reviewed = size - queue.length; // yarım kalan set
    let dir = S.settings.cardDir || "de"; // de: Almanca → Türkçe, tr: Türkçe → Almanca
    const when = (box) => { const n = INTERVALS[box]; return n === 1 ? "yarın" : n + " gün sonra"; };

    function draw() {
      busy = false;
      const boxes = [1, 2, 3, 4, 5].map((b) => deck.filter((v) => (S.cards[v.de]?.box || 1) === b).length);
      const head = `${pageHead("kartlar")}
        <div class="row" style="margin-top:var(--s5)">
          <div class="seg" role="group" aria-label="Kart yönü">
            <button type="button" data-dir="de" aria-pressed="${dir === "de"}">Almancadan Türkçeye</button>
            <button type="button" data-dir="tr" aria-pressed="${dir === "tr"}">Türkçeden Almancaya</button>
          </div><span class="spacer"></span>${queue.length ? `<span class="quiz-count" aria-label="Kart ${size - queue.length + 1} / ${size}">${size - queue.length + 1} / ${size}</span>` : ""}
        </div>`;
      const rest = queue.length ? 0 : dueCards().length;
      if (rest) {
        main.innerHTML = `<div class="wrap slim">${head}<div class="empty set-end"><div class="stand die">${pic("die Karte")}</div><h2 tabindex="-1">${size} kart bitti.</h2>
          <p>${rest} kart daha bekliyor. İstersen sonra da devam edebilirsin.</p>
          <div class="row"><button type="button" class="btn btn-primary" id="more">${Math.min(SET, rest)} kart daha</button><a class="btn btn-ghost" href="#/">Bugünlük yeter</a></div></div></div>`;
        $("#more").onclick = () => { begin(cardSet()); draw(); };
        $(".set-end h2").focus({ preventScroll: true });
        bindDir();
        return;
      }
      if (!queue.length) {
        const top = Math.max(...boxes, 1);
        main.innerHTML = `<div class="wrap slim">${head}<div class="empty"><h2>${reviewed ? "Bugünlük bu kadar!" : "Şu an tekrar edilecek kart yok"}</h2>
          <p>${reviewed ? reviewed + " kart tekrar ettin. " : ""}Sonraki kartlar zamanı gelince burada olacak.</p>
          <div class="row"><a class="btn btn-primary" href="#/dersler">Yeni ders aç</a><button type="button" class="btn" id="extra">Yine de tekrar et</button></div></div>
          <h2>Kartların kutulara dağılımı</h2><ol class="boxes">${boxes.map((n, k) => `<li><span class="pile" style="--n:${n / top}" ${n ? "" : "hidden"}></span><span class="bin"></span><b>${n}</b>Kutu ${k + 1}</li>`).join("")}</ol>
          <p class="muted" style="margin-top:var(--s5)">Kutu 1'deki kartlar her gün, kutu 5'tekiler ayda bir gelir. Bildiğin kart bir sonraki kutuya geçer.</p></div>`;
        $("#extra").onclick = () => { queue = shuffle(deck).slice(0, SET); size = queue.length; draw(); };
        bindDir();
        return;
      }
      const v = queue[0], has = PICS.has(v.de), box = S.cards[v.de]?.box || 1;
      const word = `<span class="big" lang="de">${german(esc(v.de), { unit: v.lesson })}</span>`;
      const plural = v.pl ? `<small class="pl" lang="de">${german(esc(v.pl))}</small>` : "";
      /* Resim anlamı ele verir: Almanca sorulurken yalnızca arkada, Türkçe sorulurken önde ama boyasız. */
      const front = dir === "de" ? word : `${has ? pic(v.de, 0) : ""}<span class="big">${esc(v.tr)}</span>`;
      const back = dir === "de" ? `${has ? pic(v.de, 0) : ""}<span class="big">${esc(v.tr)}</span><span class="mid" lang="de">${german(esc(v.de), { unit: v.lesson })}</span>${plural}` : `${has ? pic(v.de, 0) : ""}${word}${plural}<span class="muted">${esc(v.tr)}</span>`;
      main.innerHTML = `<div class="wrap slim">${head}
        <div class="deck in ${queue.length < 2 ? "last" : ""}"><button type="button" class="flash-card" id="flip">
          <span class="face">${front}<small>Cevabı görmek için dokun ya da boşluk tuşuna bas</small></span>
          <span class="face back ${splitArticle(v.de) ? "field " + v.de.slice(0, 3) : ""}" id="back" aria-hidden="true">${back}</span></button><div class="under">${speakBtn(v.pl ? v.de + ". " + v.pl : v.de)}</div></div>
        <div class="flash-actions" id="rate" hidden>
          <button type="button" class="btn" data-r="0">Bilemedim<small>${when(1)}</small></button>
          <button type="button" class="btn" data-r="1">Zorlandım<small>${when(box)}</small></button>
          <button type="button" class="btn btn-primary" data-r="2">Bildim<small>${when(Math.min(5, box + 1))}</small></button>
        </div>
        <p class="unseen" role="status" id="told"></p></div>`;
      if (dir === "tr") $(".under").hidden = true;
      if (dir === "de") SPEECH.speak(v.de);
      $("#flip").onclick = () => {
        if (!$("#rate").hidden) return;
        $("#flip").classList.add("turned"); $("#rate").hidden = false; if (splitArticle(v.de)) setTimeout(() => $(".deck")?.classList.add("lit"), calm.matches ? 0 : 200); $(".under").hidden = false;
        $("#told").textContent = dir === "de" ? v.tr : v.de;
        const p = $("#back .pic");
        if (p) setTimeout(() => { paintTo(p, 100); setTimeout(() => act(p), 500); }, calm.matches ? 0 : 260);
        if (dir === "tr") SPEECH.speak(v.de);
      };
      $$("#rate [data-r]").forEach((b) => b.onclick = () => {
        if (busy) return; busy = true;
        const r = Number(b.dataset.r);
        const c = S.cards[v.de] || { box: 1 };
        c.box = r === 0 ? 1 : r === 1 ? c.box : Math.min(5, c.box + 1);
        c.due = addDays(today(), r === 0 ? 1 : INTERVALS[c.box]);
        S.cards[v.de] = c; save(); markActive();
        queue.shift(); reviewed++;
        const h = location.hash;
        $(".deck").classList.add("gone", "r" + r);
        setTimeout(() => { if (location.hash === h) draw(); }, calm.matches ? 0 : 190);
      });
      bindDir();
    }
    function bindDir() {
      $$("[data-dir]").forEach((b) => b.onclick = () => { dir = b.dataset.dir; S.settings.cardDir = dir; save(); draw(); });
    }
    const onKey = (e) => {
      if (e.target.matches("input, textarea")) return;
      const rate = $("#rate");
      if (e.key === " " && $("#flip") && rate && rate.hidden && !e.target.closest("[data-dir], .speak")) { e.preventDefault(); $("#flip").click(); }
      else if (rate && !rate.hidden && ["1", "2", "3"].includes(e.key)) $(`#rate [data-r="${Number(e.key) - 1}"]`).click();
    };
    document.addEventListener("keydown", onKey);
    cleanup = () => document.removeEventListener("keydown", onKey);
    withPacks(deck.map((v) => unitById(v.lesson).level), draw);
  }

  /* ───────────── Ayarlar ───────────── */
  function applyTheme() {
    const t = S.settings.theme;
    if (t === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = t;
  }
  function sanitizeImport(d) {
    const s = blankState();
    const num = (x) => (Number.isFinite(Number(x)) ? Math.max(0, Math.min(100, Math.round(Number(x)))) : 0);
    const isDate = (x) => typeof x === "string" && /^\d{4}-\d{2}-\d{2}/.test(x);
    Object.entries(d.lessons || {}).forEach(([id, v]) => {
      if (!unitById(id) || !v || typeof v !== "object") return;
      s.lessons[id] = { opened: !!v.opened, last: isDate(v.last) ? v.last.slice(0, 10) : today() };
      if (v.best != null) s.lessons[id].best = num(v.best);
    });
    Object.entries(d.cards || {}).forEach(([k, v]) => {
      if (v && typeof v === "object") s.cards[String(k)] = { box: Math.min(5, Math.max(1, Math.round(Number(v.box) || 1))), due: isDate(v.due) ? v.due.slice(0, 10) : today() };
    });
    (Array.isArray(d.tests) ? d.tests : []).slice(0, 50).forEach((t) => {
      if (t && isDate(t.date)) s.tests.push({ name: String(t.name || ""), pct: num(t.pct), date: t.date });
    });
    s.days = (Array.isArray(d.days) ? d.days : []).filter(isDate).map((x) => x.slice(0, 10)).slice(-400);
    const st = d.settings || {};
    if (["system", "light", "dark"].includes(st.theme)) s.settings.theme = st.theme;
    if ([0.7, 0.9, 1].includes(Number(st.rate))) s.settings.rate = Number(st.rate);
    if (["de", "tr"].includes(st.cardDir)) s.settings.cardDir = st.cardDir;
    if (st.hintOff === true) s.settings.hintOff = true;
    if (typeof st.voice === "string" && st.voice.length < 300) s.settings.voice = st.voice;
    return renameCards(s);
  }
  function viewSettings(main) {
    if (!viewSettings.packed) { viewSettings.packed = true; SPEECH.loadPack(LEVELS[0].id).then(() => { if (location.hash === "#/ayarlar") viewSettings(main); }); }
    const th = S.settings.theme;
    main.innerHTML = `<div class="wrap slim">
      ${pageHead("ayarlar")}
      <div class="settings">
        <div class="setting"><div class="label"><b>Tema</b><small>Açık, koyu ya da cihaz ayarı</small></div>
          <div class="seg" role="group" aria-label="Tema">${[["system", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]].map(([k, l]) => `<button type="button" data-theme-set="${k}" aria-pressed="${th === k}">${l}</button>`).join("")}</div></div>
        <div class="setting"><div class="label"><b>Ses</b><small>${SPEECH.hasRecordings() ? "Doğal ses kayıtları kullanılıyor. Kaydı olmayan metinlerde tarayıcının sesi devreye girer." : "Tarayıcının Almanca sesi kullanılıyor."}</small></div>
          ${speakBtn("Guten Tag! Wie geht es Ihnen?")}</div>
        <div class="setting"><div class="label"><b>Okuma hızı</b><small>Kayıtlar ve tarayıcı sesi için</small></div>
          <div class="seg" role="group" aria-label="Okuma hızı">${[[0.7, "Yavaş"], [0.9, "Normal"], [1, "Hızlı"]].map(([k, l]) => `<button type="button" data-rate="${k}" aria-pressed="${Number(S.settings.rate) === k}">${l}</button>`).join("")}</div></div>
        <div class="setting"><div class="label"><label for="voiceSel"><b>Tarayıcı sesi</b></label><small>${SPEECH.tts ? (SPEECH.voices.length ? SPEECH.voices.length + " Almanca ses bulundu." : "Bu cihazda Almanca ses bulunamadı.") : "Bu tarayıcı sesli okumayı desteklemiyor."}</small></div>
          ${SPEECH.voices.length ? `<select id="voiceSel" class="input select">
            <option value="">Otomatik (en iyisi seçilir)</option>
            ${SPEECH.voices.slice().sort((a, b) => voiceScore(b) - voiceScore(a)).map((v) => `<option value="${esc(v.voiceURI)}" ${S.settings.voice === v.voiceURI ? "selected" : ""}>${esc(v.name)}${BAD_VOICE.test(v.name) ? " (robotik)" : ""}</option>`).join("")}
          </select>
          <button type="button" class="btn" id="voiceTest">Tarayıcı sesini dene</button>` : ""}</div>
        <details class="help">
          <summary>Ses gelmiyor ya da kötü geliyor mu?</summary>
          <ul>
            <li><b>iPad / iPhone:</b> Yan taraftaki sessiz anahtarını kapat ve ses düzeyini aç.</li>
            <li><b>Daha iyi tarayıcı sesi (iPad / iPhone):</b> Ayarlar → Erişilebilirlik → Seslendirilen İçerik → Sesler → Almanca. Adında "Geliştirilmiş" ya da "Premium" geçen bir sesi (ör. Anna) indir, sonra yukarıdan seç.</li>
            <li><b>Bilgisayar:</b> En doğal tarayıcı sesleri Microsoft Edge'de ("Natural" adlı sesler) ve Chrome'da ("Google Deutsch") bulunur.</li>
          </ul>
        </details>
        ${APP.ios && !APP.standalone ? `<div class="setting"><div class="label"><b>Uygulama gibi kullan</b><small>${APP.steps}</small></div></div>` : ""}
        <div class="setting"><div class="label"><b>İlerlemeyi dışa aktar</b><small>Yedek dosyası indir</small></div><button type="button" class="btn" id="export">Dosyayı indir</button></div>
        <div class="setting"><div class="label"><b>İlerlemeyi içe aktar</b><small>Daha önce indirdiğin dosyayı yükle</small></div>
          <label class="btn" for="importFile">Dosya seç</label><input id="importFile" type="file" accept="application/json,.json" hidden></div>
        <div class="setting"><div class="label"><b>İlerlemeyi sıfırla</b><small>Bütün sonuçlar ve kartlar silinir</small></div><button type="button" class="btn btn-danger" id="reset">İlerlemeyi sıfırla</button></div>
      </div>
    </div>`;
    $$("[data-theme-set]").forEach((b) => b.onclick = () => { S.settings.theme = b.dataset.themeSet; save(); applyTheme(); viewSettings(main); });
    $$("[data-rate]").forEach((b) => b.onclick = () => { S.settings.rate = Number(b.dataset.rate); save(); viewSettings(main); SPEECH.speak("Guten Tag!"); });
    const vs = $("#voiceSel");
    if (vs) {
      vs.onchange = () => { S.settings.voice = vs.value || undefined; save(); SPEECH.pickVoice(); SPEECH.speakTTS("Guten Tag! Wie geht es Ihnen?"); };
      $("#voiceTest").onclick = () => SPEECH.speakTTS("Guten Tag! Wie geht es Ihnen?");
    }
    $("#export").onclick = () => {
      const text = JSON.stringify(S, null, 2), blob = new Blob([text], { type: "application/json" });
      /* iPhone ve iPad'de paylaşım menüsü açılır: "Dosyalar'a Kaydet" ya da AirDrop. */
      if (APP.ios && navigator.canShare) {
        const file = new File([text], "almanca-ilerleme-" + today() + ".json", { type: "application/json" });
        if (navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(() => {}); return; }
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "almanca-ilerleme-" + today() + ".json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      toast("Yedek dosyası indirildi.");
    };
    $("#importFile").onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      f.text().then((txt) => {
        const data = JSON.parse(txt);
        if (!data || data.v !== 1 || typeof data.lessons !== "object") throw new Error("format");
        S = sanitizeImport(data); save(); keepSet(null); applyTheme();
        toast("İlerleme yüklendi.");
        viewSettings(main);
      }).catch(() => toast("Bu dosya okunamadı. Bu siteden indirilen bir yedek dosyası seç."));
    };
    /* Silmeden önce düğmenin kendisi ikinci kez sorar. */
    $("#reset").onclick = (e) => {
      const b = e.currentTarget;
      if (!b.dataset.sure) {
        b.dataset.sure = "1"; b.textContent = "Emin misin? Her şeyi sil";
        setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = "İlerlemeyi sıfırla"; } }, 5000);
        return;
      }
      const keep = S.settings; S = blankState(); S.settings = keep; save(); keepSet(null);
      toast("İlerleme sıfırlandı."); viewSettings(main);
    };
  }

  /* Sitede seslendirilebilen bütün metinler, seviyeye göre. Ses dosyalarını üretmek için kullanılır. */
  window.__speechTexts = function () {
    const out = {};
    const add = (lv, t) => { const k = audioKey(t); if (k) (out[lv] = out[lv] || new Set()).add(k); };
    readyUnits().forEach((u) => {
      const L = LESSONS[u.id];
      L.sections.forEach((sec) => {
        if (sec.type === "vocab") sec.items.forEach((v) => { add(u.level, v.de); if (v.pl) add(u.level, v.de + ". " + v.pl); });
        if (sec.type === "examples") sec.items.forEach((x) => add(u.level, x.de));
        if (sec.say) sec.say.flat().forEach((t) => add(u.level, t));
      });
      L.exercises.forEach((e) => {
        if (e.t === "listen") add(u.level, e.de);
        if (e.t === "art") add(u.level, e.a + " " + e.n);
        if (e.t === "order") add(u.level, e.a[0] + ((e.tr || "").trim().endsWith("?") ? "?" : "."));
      });
    });
    // Derslerin resim kelimeleri
    readyUnits().forEach((u) => add(u.level, unitPic(u)[0]));
    // Artikel antrenmanı, kelimelerden de soru üretir
    allVocab().forEach((v) => { const sp = splitArticle(v.de); if (sp) add(unitById(v.lesson).level, sp.art + " " + sp.noun); });
    ["Guten Tag! Wie geht es Ihnen?", "Guten Tag!"].forEach((t) => add(LEVELS[0].id, t));
    const res = {};
    for (const k in out) res[k] = [...out[k]];
    return res;
  };

  /* ───────────── Başlat ───────────── */
  document.addEventListener("click", (e) => {
    const say = e.target.closest("[data-say]");
    if (say) { e.preventDefault(); SPEECH.speak(say.dataset.say, false, say); return; }
    const slow = e.target.closest("[data-slow]");
    if (slow) { e.preventDefault(); SPEECH.speak(slow.dataset.slow, true, slow); return; }
    const card = e.target.closest("a[data-unit]"), shape = card && $(".pic", card);
    if (shape) { $$(".pic").forEach((p) => { p.style.viewTransitionName = ""; }); shape.style.viewTransitionName = "unit-pic"; }
  });
  /* Üzerine gelince ya da klavyeyle seçince resim canlanır. */
  ["pointerover", "focusin"].forEach((ev) => document.addEventListener(ev, (e) => {
    const host = e.target.closest?.(".brand, .stop, .last-pic, .unit, .street a, .near a, .g-unit, .task, .pv, .lesson-head figure");
    if (!host || host === document._hot) return;
    document._hot = host;
    if (ev === "focusin" && !e.target.matches(":focus-visible")) return;
    $$(".pic", host).forEach(act);
  }));
  document.addEventListener("pointerout", (e) => { if (document._hot && !document._hot.contains(e.relatedTarget)) document._hot = null; });
  SPEECH.init();
  APP.init();
  applyTheme();
  $("#logo").innerHTML = pic("der Apfel");
  window.addEventListener("hashchange", router);
  window.addEventListener("resize", reachTables);
  document.addEventListener("toggle", reachTables, true); // Gramer'de konu açılınca
  document.fonts?.ready.then(reachTables);
  router();
})();
