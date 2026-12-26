/* B1 dersleri. Bölüm ve alıştırma türleri lessons-a1.js dosyasının başında anlatılır.
   Kaynaklar (kelimeler ve çekimler buradan kontrol edildi, metin kopyalanmadı):
     kelimeler → Goethe-Zertifikat B1 Wortliste
     ilgi zamirinin çekimi → de.wiktionary.org, "der" maddesi (Relativpronomen) */
window.LESSONS = window.LESSONS || {};

/* ───────────────────────── 2. İlgi cümleleri ───────────────────────── */
window.LESSONS["b1-02"] = {
  minutes: 40,
  goals: [
    "Bir ismi ikinci bir cümleyle anlatmak (Relativsatz)",
    "der, die, das, den, dem ve denen arasından doğru ilgi zamirini seçmek",
    "Edatlı ilgi cümlesi kurmak: die Firma, bei der ich arbeite"
  ],
  intro:
    "Türkçede \"orada <b>duran</b> adam\" deriz. Almanca bunu ters sırada kurar: önce isim gelir, sonra onu anlatan cümle: <i>der Mann, der dort <b>steht</b></i>. Yan cümlelerde olduğu gibi fiil yine <b>sona</b> gider.",
  sections: [
    {
      type: "text",
      grammar: true,
      title: "Zamiri iki soruyla seç",
      html:
        "<p><b>1. Hangi isim anlatılıyor?</b> Cinsiyet (der, die, das) ve tekil ya da çoğul bu isimden gelir.</p>" +
        "<p><b>2. İlgi cümlesinde görevi ne?</b> Hâl (Nominativ, Akkusativ, Dativ) ilgi cümlesinin içinden gelir.</p>" +
        "<p><i>Das ist der Mann, <b>den</b> ich kenne.</i> (Tanıdığım adam bu.) Mann eril olduğu için der ailesi; \"ich kenne\" bir nesne istediği için Akkusativ: <b>den</b>.</p>"
    },
    {
      type: "table",
      grammar: true,
      title: "İlgi zamirleri",
      head: ["Hâl", "maskulin", "feminin", "neutral", "çoğul"],
      rows: [
        ["Nominativ", "der", "die", "das", "die"],
        ["Akkusativ", "den", "die", "das", "die"],
        ["Dativ", "dem", "der", "dem", "<b>denen</b>"],
        ["Genitiv", "<b>dessen</b>", "<b>deren</b>", "<b>dessen</b>", "<b>deren</b>"]
      ],
      note: "Artikellerle aynıdır. Farklı olanlar koyu yazıldı: Dativ çoğul ve Genitiv."
    },
    {
      type: "examples",
      title: "Üç hâl, üç örnek",
      items: [
        { de: "Die Frau, die neben mir wohnt, ist Ärztin.", tr: "Yanımda oturan kadın doktor. (Nominativ)" },
        { de: "Der Film, den wir gestern gesehen haben, war gut.", tr: "Dün izlediğimiz film güzeldi. (Akkusativ)" },
        { de: "Das Kind, dem ich helfe, heißt Ali.", tr: "Yardım ettiğim çocuğun adı Ali. (Dativ: helfen)" },
        { de: "Die Leute, denen das Haus gehört, sind im Urlaub.", tr: "Evin sahibi olan insanlar tatilde. (Dativ çoğul: gehören)" }
      ]
    },
    {
      type: "text",
      grammar: true,
      title: "Virgül ve fiilin yeri",
      html:
        "<p>İlgi cümlesi virgülle ayrılır ve anlattığı ismin yanına gelir. Ana cümlenin ortasındaysa <b>iki virgül</b> gerekir:</p>" +
        "<p><i>Der Nachbar, der über uns <b>wohnt</b>, <b>ist</b> sehr nett.</i> (Üstümüzde oturan komşu çok hoş.)</p>"
    },
    {
      type: "text",
      grammar: true,
      title: "Edat varsa başa gelir",
      html:
        "<p>Fiil bir edat istiyorsa, edat zamirin <b>önüne</b> gelir ve hâli edat belirler:</p>" +
        "<p><i>Das ist die Firma, <b>bei der</b> ich arbeite.</i> (Çalıştığım şirket bu.)</p>" +
        "<p><i>Der Freund, <b>mit dem</b> ich Deutsch lerne, heißt Can.</i> (Birlikte Almanca çalıştığım arkadaşın adı Can.)</p>" +
        "<p><i>Das ist der Verein, <b>für den</b> ich mich interessiere.</i> (İlgilendiğim dernek bu.)</p>"
    },
    {
      type: "table",
      grammar: true,
      title: "wo ve was",
      head: ["Ne zaman", "Zamir", "Örnek"],
      rows: [
        ["Yer anlatırken", "wo", "Die Stadt, <b>wo</b> ich wohne, ist klein."],
        ["alles, etwas, nichts sözcüklerinden sonra", "was", "Alles, <b>was</b> er sagt, ist richtig."],
        ["Bütün bir cümleyi anlatırken", "was", "Er kommt mit, <b>was</b> mich freut."]
      ],
      note: "Yer için edatlı zamir de olur: die Stadt, <b>in der</b> ich wohne."
    },
    {
      type: "vocab",
      title: "Derste işine yarayacak kelimeler",
      items: [
        { de: "die Brücke", tr: "köprü", pl: "die Brücken" },
        { de: "der Nachbar", tr: "komşu", pl: "die Nachbarn" },
        { de: "die Nachbarin", tr: "komşu (kadın)", pl: "die Nachbarinnen" },
        { de: "der Vermieter", tr: "ev sahibi", pl: "die Vermieter" },
        { de: "der Mieter", tr: "kiracı", pl: "die Mieter" },
        { de: "der Verein", tr: "dernek, kulüp", pl: "die Vereine" },
        { de: "die Gegend", tr: "semt, civar", pl: "die Gegenden" },
        { de: "die Veranstaltung", tr: "etkinlik", pl: "die Veranstaltungen" },
        { de: "die Anzeige", tr: "ilan", pl: "die Anzeigen" },
        { de: "gehören", tr: "ait olmak (+ Dativ)" },
        { de: "sich interessieren für", tr: "-le ilgilenmek (+ Akkusativ)" }
      ]
    },
    {
      type: "tip",
      title: "Genitiv: dessen ve deren",
      html:
        "<p>\"-in\" anlamı verir ve ardından gelen isim artikel almaz: <i>Der Mann, <b>dessen</b> Auto hier steht, ist mein Vermieter.</i> (Arabası burada duran adam ev sahibim.)</p>"
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Der Mann, der ich kenne. &nbsp; ✓ Der Mann, <b>den</b> ich kenne.</p>" +
        "<p>✗ Die Frau, die ich helfe. &nbsp; ✓ Die Frau, <b>der</b> ich helfe.</p>" +
        "<p>✗ Der Freund, der ich mit lerne. &nbsp; ✓ Der Freund, <b>mit dem</b> ich lerne.</p>" +
        "<p>✗ Der Mann, der steht dort. &nbsp; ✓ Der Mann, der dort <b>steht</b>.</p>"
    }
  ],
  summary: [
    "Cinsiyet ve sayı anlatılan isimden, hâl ilgi cümlesinden gelir.",
    "İlgi cümlesi virgülle ayrılır, çekimli fiil <b>sona</b> gider.",
    "Edat zamirin önüne gelir: <i>mit dem, bei der, für den</i>.",
    "Artikelden farklı olanlar: <b>denen, dessen, deren</b>."
  ],
  exercises: [
    { t: "mc", q: "Der Mann, ___ dort steht, ist mein Nachbar.", o: ["der", "den", "dem"], a: 0, ex: "Zamir ilgi cümlesinin öznesi → Nominativ eril: der." },
    { t: "mc", q: "Der Film, ___ wir gesehen haben, war gut.", o: ["der", "den", "dem"], a: 1, ex: "\"wir\" özne, zamir nesne → Akkusativ eril: den." },
    { t: "mc", q: "Die Frau, ___ ich helfe, ist alt.", o: ["die", "der", "den"], a: 1, ex: "helfen Dativ ister → dişil Dativ: der." },
    { t: "fill", q: "Das ist das Buch, ___ ich gerade lese.", a: ["das"], h: "Şu an okuduğum kitap bu.", ex: "Buch nötr, \"lese\" nesnesi → das." },
    { t: "fill", q: "Die Leute, ___ das Haus gehört, sind nett.", a: ["denen"], h: "Evin sahibi olan insanlar hoş.", ex: "gehören Dativ ister, çoğul Dativ: denen." },
    { t: "mc", q: "Der Freund, mit ___ ich lerne, heißt Can.", o: ["den", "dem", "der"], a: 1, ex: "mit her zaman Dativ → eril: dem." },
    { t: "fill", q: "Die Firma, bei ___ ich arbeite, ist klein.", a: ["der"], h: "Çalıştığım şirket küçük.", ex: "bei her zaman Dativ → dişil: der." },
    { t: "mc", q: "Alles, ___ er sagt, ist richtig.", o: ["das", "was", "wo"], a: 1, ex: "alles sözcüğünden sonra: was." },
    { t: "order", w: ["Das", "ist", "der", "Verein", "für", "den", "ich", "mich", "interessiere"], a: ["Das ist der Verein, für den ich mich interessiere"], tr: "İlgilendiğim dernek bu." },
    { t: "order", w: ["Ich", "suche", "eine", "Wohnung", "die", "nicht", "teuer", "ist"], a: ["Ich suche eine Wohnung, die nicht teuer ist"], tr: "Pahalı olmayan bir daire arıyorum." },
    { t: "fill", q: "Der Mann, ___ Auto hier steht, ist mein Vermieter.", a: ["dessen"], h: "Arabası burada duran adam ev sahibim.", ex: "\"adamın arabası\" → Genitiv eril: dessen." },
    { t: "listen", de: "Die Stadt, in der ich wohne, ist sehr schön.", tr: "Oturduğum şehir çok güzel.", p: "Duyduğun cümleyi yaz." }
  ]
};
