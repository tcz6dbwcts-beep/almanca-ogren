/* B1 dersleri. Bölüm ve alıştırma türleri lessons-a1.js dosyasının başında anlatılır.
   Kaynaklar (kelimeler ve çekimler buradan kontrol edildi, metin kopyalanmadı):
     kelimeler → Goethe-Zertifikat B1 Wortliste
     ilgi zamirinin çekimi → de.wiktionary.org, "der" maddesi (Relativpronomen)
     b1-01 fiil çekimleri (Präteritum, Perfekt) → DWDS (dwds.de)
     b1-03 ve b1-04 fiil çekimleri (Partizip II) → DWDS (dwds.de)
     b1-04 virgül kuralı → Duden, Komma kuralları D 123–125 (duden.de)
     b1-05 fiil çekimleri → DWDS; nachdem, bevor, Plusquamperfekt → DWDS maddeleri */
window.LESSONS = window.LESSONS || {};

/* ───────────────────────── 1. Bütün fiillerde Präteritum ───────────────────────── */
window.LESSONS["b1-01"] = {
  minutes: 40,
  goals: [
    "Hikâye ve haber dilindeki geçmiş zamanı (Präteritum) tanımak ve kurmak",
    "Düzenli fiilleri -te ile çekmek: ich lebte, du lebtest",
    "En sık düzensiz biçimleri bilmek: ging, kam, sah, fand"
  ],
  intro:
    "Masal, roman ya da gazete haberi okurken <i>Er ging</i>, <i>sie sah</i> gibi biçimlerle karşılaşırsın. Bu <b>Präteritum</b>'dur. Konuşurken geçmişi çoğunlukla Perfekt ile anlatırsın, yazarken ise Präteritum çok kullanılır. <i>war, hatte</i> ve modal fiiller A2'de vardı; şimdi sıra bütün fiillerde.",
  sections: [
    {
      type: "text",
      grammar: true,
      title: "Ne zaman Präteritum?",
      html:
        "<p>Anlam Perfekt ile aynıdır, fark kullanıldığı yerdedir.</p>" +
        "<p><b>Yazıda</b> (hikâye, masal, haber, rapor): <i>Er <b>öffnete</b> die Tür.</i> (Kapıyı açtı.)</p>" +
        "<p><b>Konuşmada</b> çoğunlukla Perfekt: <i>Er <b>hat</b> die Tür <b>geöffnet</b>.</i></p>"
    },
    {
      type: "table",
      grammar: true,
      title: "Düzenli ve düzensiz çekim",
      peek: "ich lebte, ich ging",
      head: ["Kişi", "leben (düzenli)", "arbeiten (kök -t ile biter)", "gehen (düzensiz)"],
      rows: [
        ["ich", "lebte", "arbeit<b>e</b>te", "ging"],
        ["du", "lebtest", "arbeit<b>e</b>test", "gingst"],
        ["er / sie / es", "lebte", "arbeit<b>e</b>te", "ging"],
        ["wir", "lebten", "arbeit<b>e</b>ten", "gingen"],
        ["ihr", "lebtet", "arbeit<b>e</b>tet", "gingt"],
        ["sie / Sie", "lebten", "arbeit<b>e</b>ten", "gingen"]
      ],
      note: "<b>ich</b> ve <b>er/sie/es</b> her zaman aynıdır. Düzensiz fiilde bu iki biçim ek almaz: <i>ich ging, er ging</i>. Kök t ya da d ile bitiyorsa araya e girer (<i>wartete</i>); <i>öffnete</i> de böyledir."
    },
    {
      type: "table",
      grammar: true,
      title: "Ezberlenecek düzensiz biçimler",
      peek: "gehen, ging, ist gegangen",
      head: ["Mastar", "Präteritum (er/sie)", "Perfekt", "Anlamı"],
      rows: [
        ["gehen", "ging", "ist gegangen", "gitmek"],
        ["kommen", "kam", "ist gekommen", "gelmek"],
        ["fahren", "fuhr", "ist gefahren", "(araçla) gitmek"],
        ["bleiben", "blieb", "ist geblieben", "kalmak"],
        ["sehen", "sah", "hat gesehen", "görmek"],
        ["finden", "fand", "hat gefunden", "bulmak"],
        ["geben", "gab", "hat gegeben", "vermek"],
        ["nehmen", "nahm", "hat genommen", "almak"],
        ["stehen", "stand", "hat gestanden", "ayakta durmak"],
        ["sprechen", "sprach", "hat gesprochen", "konuşmak"],
        ["schreiben", "schrieb", "hat geschrieben", "yazmak"],
        ["rufen", "rief", "hat gerufen", "seslenmek, çağırmak"]
      ],
      note: "<i>fahren</i> nesne alırsa Perfekt'te haben kullanır: <i>Ich habe das Auto gefahren.</i>"
    },
    {
      type: "text",
      grammar: true,
      title: "Karışık fiiller ve ayrılabilen fiiller",
      peek: "denken → dachte",
      html:
        "<p>Bazı fiillerde hem sesli harf değişir hem -te gelir: <i>denken → <b>dachte</b>, bringen → <b>brachte</b>, kennen → <b>kannte</b>, wissen → <b>wusste</b></i>.</p>" +
        "<p>Ayrılabilen fiilde ön ek yine sona gider: <i>Der Zug <b>kam</b> spät <b>an</b>.</i> (Tren geç vardı.)</p>"
    },
    {
      type: "examples",
      title: "Kısa bir masal",
      items: [
        { de: "Es war einmal ein König, der in einer alten Burg lebte.", tr: "Bir varmış bir yokmuş, eski bir kalede yaşayan bir kral varmış." },
        { de: "Eines Tages ging er allein in den Wald.", tr: "Bir gün tek başına ormana gitti." },
        { de: "Dort sah er ein kleines Haus und klopfte an die Tür.", tr: "Orada küçük bir ev gördü ve kapıyı çaldı." },
        { de: "Niemand antwortete, aber die Tür stand offen.", tr: "Kimse cevap vermedi ama kapı açıktı." },
        { de: "Am Abend kam er wieder nach Hause.", tr: "Akşam yine eve geldi." }
      ]
    },
    {
      type: "vocab",
      title: "Hikâye anlatırken",
      items: [
        { de: "die Burg", tr: "kale", pl: "die Burgen" },
        { de: "der König", tr: "kral", pl: "die Könige" },
        { de: "das Märchen", tr: "masal", pl: "die Märchen" },
        { de: "das Dorf", tr: "köy", pl: "die Dörfer" },
        { de: "der Bericht", tr: "haber, rapor", pl: "die Berichte" },
        { de: "das Erlebnis", tr: "yaşanan olay, deneyim", pl: "die Erlebnisse" },
        { de: "erzählen", tr: "anlatmak" },
        { de: "plötzlich", tr: "aniden" },
        { de: "damals", tr: "o zamanlar" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Er gingte nach Hause. &nbsp; ✓ Er <b>ging</b> nach Hause.</p>" +
        "<p>✗ Ich fande den Film gut. &nbsp; ✓ Ich <b>fand</b> den Film gut.</p>" +
        "<p>✗ Sie arbeitte dort. &nbsp; ✓ Sie <b>arbeitete</b> dort.</p>" +
        "<p>✗ Der Zug ankam spät. &nbsp; ✓ Der Zug <b>kam</b> spät <b>an</b>.</p>"
    }
  ],
  summary: [
    "Yazıda (hikâye, haber) Präteritum, konuşmada çoğunlukla Perfekt.",
    "Düzenli: kök + <b>-te</b> (t/d ile biten kökte <b>-ete</b>).",
    "Düzensizde ich ve er/sie/es ek almaz: <i>ging, kam, sah</i>.",
    "Karışık: <i>dachte, brachte, kannte, wusste</i>."
  ],
  exercises: [
    { t: "mc", q: "Präteritum en çok nerede kullanılır?", o: ["Arkadaşla sohbette", "Masal ve haber metninde", "Rica cümlelerinde"], a: 1, ex: "Yazılı anlatımın geçmiş zamanıdır." },
    { t: "mc", q: "Er ___ lange in diesem Dorf. (leben)", o: ["lebte", "lebtet", "lebt"], a: 0, ex: "Düzenli fiil, er → lebte." },
    { t: "fill", q: "Wir ___ damals in einer Bank. (arbeiten)", a: ["arbeiteten"], h: "O zamanlar bir bankada çalışıyorduk.", ex: "Kök -t ile biter: arbeit + e + ten." },
    { t: "fill", q: "Er ___ allein nach Hause. (gehen)", a: ["ging"], h: "Eve tek başına gitti.", ex: "gehen → ging; er için ek yok." },
    { t: "mc", q: "Ich ___ den Film sehr gut. (finden)", o: ["fande", "findete", "fand"], a: 2, ex: "finden → fand." },
    { t: "fill", q: "Plötzlich ___ sie einen Hund. (sehen)", a: ["sah"], h: "Aniden bir köpek gördü.", ex: "sehen → sah." },
    { t: "fill", q: "Die Kinder ___ spät nach Hause. (kommen)", a: ["kamen"], h: "Çocuklar eve geç geldi.", ex: "kommen → kam; çoğul: kamen." },
    { t: "mc", q: "Das ___ ich nicht. (wissen)", o: ["wisste", "wusste", "weißte"], a: 1, ex: "Karışık fiil: wissen → wusste." },
    { t: "mc", q: "Der Zug ___ um acht Uhr ___ . (ankommen)", o: ["ankam / –", "kam / an", "kommte / an"], a: 1, ex: "Ön ek sona gider: kam … an." },
    { t: "order", w: ["Der", "König", "lebte", "in", "einer", "alten", "Burg"], a: ["Der König lebte in einer alten Burg"], tr: "Kral eski bir kalede yaşıyordu." },
    { t: "order", w: ["Sie", "schrieb", "ihrer", "Mutter", "einen", "Brief"], a: ["Sie schrieb ihrer Mutter einen Brief"], tr: "Annesine bir mektup yazdı." },
    { t: "listen", de: "Niemand wusste, wo er war.", tr: "Kimse onun nerede olduğunu bilmiyordu.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── 2. İlgi cümleleri ───────────────────────── */
window.LESSONS["b1-02"] = {
  minutes: 35,
  goals: [
    "Bir ismi ikinci bir cümleyle anlatmak",
    "der, die, das, den, dem ve denen arasından doğru olanı seçmek",
    "Edatlı cümle kurmak: die Firma, bei der ich arbeite"
  ],
  intro:
    "Türkçede \"orada <b>duran</b> adam\" dersin. Almancada önce adamı söylersin, sonra onu anlatırsın: <i>der Mann, der dort <b>steht</b></i>. Bu ek cümleye <b>Relativsatz</b> (ilgi cümlesi) denir.",
  sections: [
    {
      type: "examples",
      title: "Önce bak: iki cümle bir oluyor",
      items: [
        { de: "Das ist der Mann. Der Mann wohnt hier.", tr: "Bu o adam. Adam burada oturuyor." },
        { de: "Das ist der Mann, der hier wohnt.", tr: "Bu, burada oturan adam." },
        { de: "Das ist die Tasche. Ich habe die Tasche gekauft.", tr: "Bu o çanta. Çantayı satın aldım." },
        { de: "Das ist die Tasche, die ich gekauft habe.", tr: "Bu, satın aldığım çanta." }
      ]
    },
    {
      type: "text",
      grammar: true,
      title: "Üç küçük kural",
      html:
        "<p><b>1.</b> İkinci kez söylenen isim gider, yerine <b>der, die</b> ya da <b>das</b> gelir.</p>" +
        "<p><b>2.</b> Araya <b>virgül</b> konur.</p>" +
        "<p><b>3.</b> Çekimli fiil <b>sona</b> gider: <i>der hier <b>wohnt</b></i>.</p>"
    },
    {
      type: "text",
      grammar: true,
      title: "Adım 1: işi yapan o ise → der",
      html:
        "<p>İsim ilgi cümlesinde <b>işi yapan</b> (özne, <b>Nominativ</b>) ise: <b>der, die, das</b>, çoğulda <b>die</b>.</p>" +
        "<p><i>der Mann, <b>der</b> lacht</i> (gülen adam)</p>" +
        "<p><i>die Frau, <b>die</b> singt</i> (şarkı söyleyen kadın)</p>" +
        "<p><i>das Kind, <b>das</b> spielt</i> (oynayan çocuk)</p>"
    },
    {
      type: "text",
      grammar: true,
      title: "Adım 2: ona bir şey yapılıyorsa → den",
      html:
        "<p>İsim işten <b>etkilenen</b> (nesne, <b>Akkusativ</b>: kimi, neyi?) ise yalnızca <b>der → den</b> olur. <b>die</b> ve <b>das</b> değişmez.</p>" +
        "<p><i>der Film, <b>den</b> ich sehe</i> (izlediğim film)</p>" +
        "<p><i>die Suppe, <b>die</b> ich koche</i> (pişirdiğim çorba)</p>"
    },
    {
      type: "text",
      grammar: true,
      title: "Adım 3: helfen gibi fiiller → dem, der, denen",
      peek: "der Mann, dem ich helfe",
      html:
        "<p>Bazı fiiller <b>Dativ</b> (kime?) ister: <i>helfen</i> (yardım etmek), <i>gehören</i> (ait olmak), <i>danken</i> (teşekkür etmek).</p>" +
        "<p><i>der Mann, <b>dem</b> ich helfe</i> (yardım ettiğim adam)</p>" +
        "<p><i>die Frau, <b>der</b> ich danke</i> (teşekkür ettiğim kadın)</p>" +
        "<p><i>die Kinder, <b>denen</b> ich helfe</i> (yardım ettiğim çocuklar)</p>"
    },
    {
      type: "table",
      grammar: true,
      title: "Hepsi bir arada",
      peek: "der, den, dem",
      head: ["Soru", "der", "die", "das", "çoğul"],
      rows: [
        ["Yapan kim? (Nominativ)", "der", "die", "das", "die"],
        ["Kimi, neyi? (Akkusativ)", "<b>den</b>", "die", "das", "die"],
        ["Kime? (Dativ)", "<b>dem</b>", "<b>der</b>", "<b>dem</b>", "<b>denen</b>"]
      ],
      note: "Koyu olanlar ilk satırdan farklıdır."
    },
    {
      type: "text",
      grammar: true,
      title: "Edat varsa başa gelir",
      peek: "der Freund, mit dem ich lerne",
      html:
        "<p><i>mit, bei, für</i> gibi edatlar zamirin <b>önüne</b> geçer. Hâli edat belirler: <b>mit, bei</b> → Dativ; <b>für</b> → Akkusativ.</p>" +
        "<p><i>der Freund, <b>mit dem</b> ich lerne</i> (birlikte çalıştığım arkadaş)</p>" +
        "<p><i>die Firma, <b>bei der</b> ich arbeite</i> (çalıştığım şirket)</p>" +
        "<p><i>der Verein, <b>für den</b> ich spiele</i> (oynadığım kulüp)</p>"
    },
    {
      type: "table",
      grammar: true,
      title: "wo ve was",
      head: ["Ne zaman", "Kullan", "Örnek"],
      rows: [
        ["yer anlatırken", "wo", "die Stadt, <b>wo</b> ich wohne"],
        ["alles, etwas, nichts'tan sonra", "was", "alles, <b>was</b> ich weiß"]
      ],
      note: "Yer için <i>in der</i> de olur: die Stadt, <b>in der</b> ich wohne."
    },
    {
      type: "examples",
      title: "Günlük hayattan",
      items: [
        { de: "Ich suche eine Wohnung, die nicht so teuer ist.", tr: "Çok pahalı olmayan bir daire arıyorum." },
        { de: "Der Nachbar, der über uns wohnt, ist sehr nett.", tr: "Üstümüzde oturan komşu çok hoş." },
        { de: "Wie heißt der Film, den du gesehen hast?", tr: "Gördüğün filmin adı ne?" },
        { de: "Die Ärztin, der ich vertraue, ist im Urlaub.", tr: "Güvendiğim doktor tatilde." },
        { de: "Die Leute, mit denen ich arbeite, sind freundlich.", tr: "Birlikte çalıştığım insanlar cana yakın." },
        { de: "Ist das alles, was du brauchst?", tr: "İhtiyacın olan her şey bu mu?" }
      ]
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
      title: "Fazladan: dessen ve deren",
      html:
        "<p>\"Onun\" anlamı varsa <b>dessen</b> (der, das) ya da <b>deren</b> (die, çoğul) kullanılır: <i>der Mann, <b>dessen</b> Auto hier steht</i> (arabası burada duran adam).</p>"
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Der Mann, der ich kenne. &nbsp; ✓ Der Mann, <b>den</b> ich kenne.</p>" +
        "<p>✗ Die Frau, die ich helfe. &nbsp; ✓ Die Frau, <b>der</b> ich helfe.</p>" +
        "<p>✗ Der Freund, der ich mit lerne. &nbsp; ✓ Der Freund, <b>mit dem</b> ich lerne.</p>" +
        "<p>✗ Der Mann, der wohnt hier. &nbsp; ✓ Der Mann, der hier <b>wohnt</b>.</p>"
    }
  ],
  summary: [
    "der / die / das ismin cinsiyetinden gelir; <b>den, dem</b> gibi biçimler ilgi cümlesindeki görevinden.",
    "Virgül koy, fiili <b>sona</b> gönder.",
    "Edat öne geçer: <i>mit dem, bei der, für den</i>.",
    "Dativ çoğul: <b>denen</b>."
  ],
  exercises: [
    { t: "mc", q: "Der Mann, ___ dort steht, ist mein Nachbar.", o: ["der", "den", "dem"], a: 0, ex: "Duran adam: işi yapan o → der." },
    { t: "fill", q: "Die Frau, ___ dort singt, ist Ärztin.", a: ["die"], h: "Orada şarkı söyleyen kadın doktor.", ex: "Kadın işi yapıyor, die Frau → die." },
    { t: "fill", q: "Der Film, ___ ich sehe, ist gut.", a: ["den"], h: "İzlediğim film güzel.", ex: "Film izlenen şey: der → den." },
    { t: "fill", q: "Das ist das Buch, ___ ich gerade lese.", a: ["das"], h: "Bu, şu an okuduğum kitap.", ex: "das nesne olunca değişmez." },
    { t: "fill", q: "Der Mann, ___ ich helfe, ist alt.", a: ["dem"], h: "Yardım ettiğim adam yaşlı.", ex: "helfen Dativ ister: der → dem." },
    { t: "mc", q: "Die Leute, ___ das Haus gehört, sind nett.", o: ["die", "den", "denen"], a: 2, ex: "gehören Dativ ister, çoğul: denen." },
    { t: "fill", q: "Die Firma, bei ___ ich arbeite, ist klein.", a: ["der"], h: "Çalıştığım şirket küçük.", ex: "bei + Dativ, die Firma → der." },
    { t: "fill", q: "Alles, ___ er sagt, ist richtig.", a: ["was"], h: "Söylediği her şey doğru.", ex: "alles'tan sonra was." },
    { t: "order", w: ["Das", "ist", "der", "Mann", "der", "hier", "wohnt"], a: ["Das ist der Mann, der hier wohnt"], tr: "Bu, burada oturan adam." },
    { t: "order", w: ["Ich", "suche", "eine", "Wohnung", "die", "nicht", "teuer", "ist"], a: ["Ich suche eine Wohnung, die nicht teuer ist"], tr: "Pahalı olmayan bir daire arıyorum." },
    { t: "order", w: ["Der", "Freund", "mit", "dem", "ich", "lerne", "heißt", "Can"], a: ["Der Freund, mit dem ich lerne, heißt Can"], tr: "Birlikte çalıştığım arkadaşın adı Can." },
    { t: "listen", de: "Wie heißt der Film, den du gesehen hast?", tr: "Gördüğün filmin adı ne?", p: "Duyduğun cümleyi yaz." },
    { t: "listen", de: "Die Stadt, in der ich wohne, ist sehr schön.", tr: "Oturduğum şehir çok güzel.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── 3. Edilgen yapı ───────────────────────── */
window.LESSONS["b1-03"] = {
  minutes: 40,
  goals: [
    "İşi yapanı değil, yapılan işi öne çıkarmak (Passiv)",
    "werden + Partizip II ile şimdiki ve geçmiş zamanda edilgen cümle kurmak",
    "Gerektiğinde yapanı von ile söylemek"
  ],
  intro:
    "Türkçede \"ev <b>yapılıyor</b>\" derken fiile bir ek eklersin. Almanca ek yerine ikinci bir fiil kullanır: <b>werden</b> + Partizip II. <i>Das Haus <b>wird gebaut</b>.</i> Kimin yaptığı bilinmiyorsa ya da önemli değilse bu yapı çok işe yarar.",
  sections: [
    {
      type: "text",
      grammar: true,
      title: "Etkenden edilgene",
      peek: "Der Wagen wird repariert.",
      html:
        "<p>Etken: <i>Der Mechaniker repariert <b>den</b> Wagen.</i> (Tamirci arabayı onarıyor.)</p>" +
        "<p>Edilgen: <i><b>Der</b> Wagen <b>wird repariert</b>.</i> (Araba onarılıyor.)</p>" +
        "<p>Etken cümledeki <b>Akkusativ</b> nesne, edilgen cümlede <b>özne</b> (Nominativ) olur. Fiil yeni özneye göre çekilir, Partizip II <b>sona</b> gider.</p>"
    },
    {
      type: "table",
      grammar: true,
      title: "Şimdiki ve geçmiş zaman",
      peek: "Ich werde abgeholt. Ich wurde abgeholt.",
      head: ["Kişi", "Präsens", "Präteritum"],
      rows: [
        ["ich", "werde abgeholt", "wurde abgeholt"],
        ["du", "wirst abgeholt", "wurdest abgeholt"],
        ["er / sie / es", "wird abgeholt", "wurde abgeholt"],
        ["wir", "werden abgeholt", "wurden abgeholt"],
        ["ihr", "werdet abgeholt", "wurdet abgeholt"],
        ["sie / Sie", "werden abgeholt", "wurden abgeholt"]
      ],
      note: "<i>abholen</i>: birini ya da bir şeyi (gidip) almak. <i>Ich werde abgeholt.</i> (Beni almaya geliyorlar.)"
    },
    {
      type: "text",
      grammar: true,
      title: "Perfekt: worden",
      html:
        "<p>Edilgenin Perfekt'i <b>sein</b> ile kurulur ve sona <b>worden</b> gelir (geworden değil):</p>" +
        "<p><i>Das Paket <b>ist</b> gestern <b>geliefert worden</b>.</i> (Paket dün teslim edildi.)</p>" +
        "<p>Konuşurken de yazarken de çoğunlukla Präteritum yeterlidir: <i>Das Paket <b>wurde</b> gestern <b>geliefert</b>.</i></p>"
    },
    {
      type: "text",
      grammar: true,
      title: "Yapan kim? von + Dativ",
      html:
        "<p>Yapanı söylemek istersen <b>von</b> + Dativ kullan: <i>Das Kind wird <b>von dem</b> Arzt untersucht.</i> (Çocuk doktor tarafından muayene ediliyor.) <i>von dem</i> çoğunlukla <b>vom</b> olur.</p>" +
        "<p>Bir olay ya da araç sebep olduğunda çoğunlukla <b>durch</b> + Akkusativ kullanılır: <i>Die Stadt wurde <b>durch</b> ein Feuer zerstört.</i> (Şehir bir yangınla yıkıldı.)</p>"
    },
    {
      type: "text",
      grammar: true,
      title: "Dativ olduğu gibi kalır",
      peek: "Mir wird geholfen.",
      html:
        "<p>Yalnızca Akkusativ nesne özne olur. <i>helfen</i> gibi Dativ isteyen fiillerde Dativ değişmez, fiil de <b>wird</b> kalır:</p>" +
        "<p><i><b>Mir</b> wird geholfen.</i> (Bana yardım ediliyor.)</p>" +
        "<p><i><b>Den</b> Kindern wird geholfen.</i> (Çocuklara yardım ediliyor.)</p>"
    },
    {
      type: "examples",
      title: "Günlük hayattan",
      items: [
        { de: "Hier wird ein neues Haus gebaut.", tr: "Burada yeni bir ev yapılıyor." },
        { de: "Die Fenster werden heute geputzt.", tr: "Camlar bugün siliniyor." },
        { de: "Mein Fahrrad wurde gestern gestohlen.", tr: "Bisikletim dün çalındı." },
        { de: "Wir sind zur Hochzeit eingeladen worden.", tr: "Düğüne davet edildik." },
        { de: "Das Geschäft wird um neun Uhr geöffnet.", tr: "Dükkân saat dokuzda açılıyor." }
      ]
    },
    {
      type: "vocab",
      title: "İş ve hizmet",
      items: [
        { de: "die Baustelle", tr: "inşaat alanı", pl: "die Baustellen" },
        { de: "der Handwerker", tr: "usta, zanaatkâr", pl: "die Handwerker" },
        { de: "die Werkstatt", tr: "tamirhane, atölye", pl: "die Werkstätten" },
        { de: "die Rechnung", tr: "fatura, hesap", pl: "die Rechnungen" },
        { de: "das Paket", tr: "paket, koli", pl: "die Pakete" },
        { de: "bauen", tr: "inşa etmek" },
        { de: "reparieren", tr: "onarmak" },
        { de: "liefern", tr: "teslim etmek" },
        { de: "eröffnen", tr: "(yeni bir yeri) açmak" }
      ]
    },
    {
      type: "tip",
      title: "man ile de söylenir",
      html:
        "<p>Aynı anlamı <b>man</b> (insan, birileri) ile de verebilirsin. O zaman cümle etkendir ve nesne Akkusativ kalır:</p>" +
        "<p><i>Man repariert den Wagen.</i> = <i>Der Wagen wird repariert.</i></p>"
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Das Haus ist gebaut geworden. &nbsp; ✓ Das Haus ist gebaut <b>worden</b>.</p>" +
        "<p>✗ Den Wagen wird repariert. &nbsp; ✓ <b>Der</b> Wagen wird repariert.</p>" +
        "<p>✗ Ich werde geholfen. &nbsp; ✓ <b>Mir</b> wird geholfen.</p>" +
        "<p>✗ Die Fenster wird geputzt. &nbsp; ✓ Die Fenster <b>werden</b> geputzt.</p>"
    }
  ],
  summary: [
    "Passiv: <b>werden</b> + Partizip II (sonda).",
    "Akkusativ nesne özne olur; Dativ değişmez: <i>Mir wird geholfen.</i>",
    "Geçmiş: <i>wurde … gebaut</i> ya da <i>ist … gebaut <b>worden</b></i>.",
    "Yapan: <b>von</b> + Dativ."
  ],
  exercises: [
    { t: "mc", q: "Der Wagen ___ heute repariert.", o: ["wird", "ist", "hat"], a: 0, ex: "Edilgen: werden + Partizip II." },
    { t: "mc", q: "Die Fenster ___ jede Woche geputzt.", o: ["wird", "werden", "werdet"], a: 1, ex: "Özne çoğul: werden." },
    { t: "fill", q: "Das Haus ___ 1990 gebaut. (werden, Präteritum)", a: ["wurde"], h: "Ev 1990'da yapıldı.", ex: "er/sie/es → wurde." },
    { t: "fill", q: "Das Paket wird morgen ___ . (liefern)", a: ["geliefert"], h: "Paket yarın teslim ediliyor.", ex: "liefern → geliefert." },
    { t: "fill", q: "Mein Fahrrad wurde ___ . (stehlen)", a: ["gestohlen"], h: "Bisikletim çalındı.", ex: "stehlen → gestohlen." },
    { t: "mc", q: "Die neue Schule ist gestern eröffnet ___ .", o: ["geworden", "worden", "wurde"], a: 1, ex: "Edilgen Perfekt'te worden." },
    { t: "mc", q: "Das Kind wird ___ Arzt untersucht.", o: ["von dem", "von den", "durch dem"], a: 0, ex: "von her zaman Dativ: von dem (vom)." },
    { t: "mc", q: "\"Der Mechaniker repariert den Wagen.\" cümlesinin edilgeni:", o: ["Den Wagen wird repariert.", "Der Wagen wird repariert.", "Der Wagen ist reparieren."], a: 1, ex: "Akkusativ nesne Nominativ özne olur." },
    { t: "mc", q: "___ wird geholfen.", o: ["Ich", "Mich", "Mir"], a: 2, ex: "helfen Dativ ister; edilgende de Dativ kalır." },
    { t: "order", w: ["Die", "Rechnung", "wird", "heute", "bezahlt"], a: ["Die Rechnung wird heute bezahlt", "Heute wird die Rechnung bezahlt"], tr: "Fatura bugün ödeniyor." },
    { t: "order", w: ["Wir", "wurden", "am", "Bahnhof", "abgeholt"], a: ["Wir wurden am Bahnhof abgeholt", "Am Bahnhof wurden wir abgeholt"], tr: "Bizi gardan aldılar." },
    { t: "listen", de: "Das Auto wird in der Werkstatt repariert.", tr: "Araba tamirhanede onarılıyor.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── 4. zu + mastar ───────────────────────── */
window.LESSONS["b1-04"] = {
  minutes: 35,
  goals: [
    "İkinci bir fiili zu + mastar ile bağlamak",
    "zu'nun ayrılabilen fiilde nereye geldiğini bilmek: aufzustehen",
    "um … zu, ohne … zu, statt … zu kullanmak"
  ],
  intro:
    "\"Almanca öğren<b>meye</b> çalışıyorum.\" Türkçede fiile bir ek gelir. Almanca <b>zu</b> + mastar kullanır ve onu cümlenin <b>sonuna</b> koyar: <i>Ich versuche, Deutsch <b>zu lernen</b>.</i>",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Ne zaman zu?",
      head: ["Önce gelen", "Örnek", "Anlamı"],
      rows: [
        ["bazı fiiller: versuchen, anfangen, aufhören, vergessen, vorhaben", "Ich versuche, früh <b>zu schlafen</b>.", "Erken uyumaya çalışıyorum."],
        ["isim + haben: Zeit, Lust", "Ich habe Lust, <b>zu tanzen</b>.", "Canım dans etmek istiyor."],
        ["es ist + sıfat: schwer, wichtig, schön", "Es ist wichtig, viel <b>zu üben</b>.", "Çok alıştırma yapmak önemli."]
      ],
      note: "<b>zu</b> mastarın hemen önünde, ikisi de en sonda durur."
    },
    {
      type: "text",
      grammar: true,
      title: "zu gelmeyen yerler",
      html:
        "<p>Modal fiillerden sonra <b>zu yoktur</b>: <i>Ich will schlafen. Du kannst kommen.</i></p>" +
        "<p><b>gehen, sehen, hören, lassen</b> ile de zu kullanılmaz: <i>Wir gehen schwimmen. Ich höre ihn singen.</i></p>"
    },
    {
      type: "text",
      grammar: true,
      title: "Ayrılabilen fiilde zu ortaya girer",
      peek: "aufstehen → aufzustehen",
      html:
        "<p>zu, ön ek ile fiilin <b>arasına</b> girer ve tek kelime yazılır:</p>" +
        "<p><i>aufstehen → auf<b>zu</b>stehen, anrufen → an<b>zu</b>rufen, einkaufen → ein<b>zu</b>kaufen</i></p>" +
        "<p><i>Es ist schwer, früh <b>aufzustehen</b>.</i> (Erken kalkmak zor.)</p>" +
        "<p>Ayrılmayan ön ekte zu ayrı durur: <i>Vergiss nicht, das Zimmer <b>zu bezahlen</b>.</i></p>"
    },
    {
      type: "table",
      grammar: true,
      title: "um, ohne, statt",
      head: ["Kalıp", "Anlamı", "Örnek"],
      rows: [
        ["um … zu", "-mek için", "Ich lerne, <b>um</b> die Prüfung <b>zu</b> bestehen."],
        ["ohne … zu", "-meden", "Er geht, <b>ohne</b> etwas <b>zu</b> sagen."],
        ["statt … zu", "-ecek yerde", "Sie liest, <b>statt</b> fern<b>zu</b>sehen."]
      ],
      note: "Bu kalıplarda iki fiilin öznesi aynıdır. Özne farklıysa amaç için <b>damit</b> kullanılır: <i>Ich rufe an, damit du Bescheid weißt.</i>"
    },
    {
      type: "tip",
      title: "Virgül",
      html:
        "<p><b>um, ohne, statt</b> ile ve bir isme bağlıyken (<i>Ich habe keine Zeit, …</i>) virgül zorunludur. Bazı başka durumlarda isteğe bağlıdır. zu'lu grubun başında başka kelimeler varsa virgül koyman her zaman güvenlidir.</p>"
    },
    {
      type: "examples",
      title: "Cümle içinde",
      items: [
        { de: "Ich habe keine Zeit, Deutsch zu lernen.", tr: "Almanca öğrenmeye vaktim yok." },
        { de: "Er hat aufgehört zu rauchen.", tr: "Sigarayı bıraktı." },
        { de: "Vergiss nicht, deine Mutter anzurufen.", tr: "Anneni aramayı unutma." },
        { de: "Hast du Lust, heute Abend mitzukommen?", tr: "Bu akşam gelmek ister misin?" },
        { de: "Wir fahren in die Stadt, um einzukaufen.", tr: "Alışveriş yapmak için şehre gidiyoruz." }
      ]
    },
    {
      type: "vocab",
      title: "zu ile sık kullanılanlar",
      items: [
        { de: "versuchen", tr: "denemek, çalışmak" },
        { de: "anfangen", tr: "başlamak" },
        { de: "aufhören", tr: "bırakmak, son vermek" },
        { de: "vergessen", tr: "unutmak" },
        { de: "vorhaben", tr: "niyetinde olmak, planlamak" },
        { de: "die Lust", tr: "istek, heves" },
        { de: "die Absicht", tr: "niyet", pl: "die Absichten" },
        { de: "die Gelegenheit", tr: "fırsat", pl: "die Gelegenheiten" },
        { de: "die Gitarre", tr: "gitar", pl: "die Gitarren" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ich muss zu arbeiten. &nbsp; ✓ Ich muss <b>arbeiten</b>.</p>" +
        "<p>✗ Es ist schwer, früh zu aufstehen. &nbsp; ✓ Es ist schwer, früh <b>aufzustehen</b>.</p>" +
        "<p>✗ Ich versuche zu lernen Deutsch. &nbsp; ✓ Ich versuche, Deutsch <b>zu lernen</b>.</p>" +
        "<p>✗ Ich lerne, für die Prüfung zu bestehen. &nbsp; ✓ Ich lerne, <b>um</b> die Prüfung <b>zu</b> bestehen.</p>"
    }
  ],
  summary: [
    "<b>zu</b> + mastar cümlenin sonuna gider.",
    "Ayrılabilen fiilde ortada: <i>aufzustehen, anzurufen</i>.",
    "Modal fiillerden ve <i>gehen, sehen, hören, lassen</i> fiillerinden sonra zu yok.",
    "<b>um … zu</b> amaç, <b>ohne … zu</b> \"-meden\", <b>statt … zu</b> \"yerine\"."
  ],
  exercises: [
    { t: "mc", q: "Ich versuche, mehr Sport ___ .", o: ["machen", "zu machen", "gemacht"], a: 1, ex: "versuchen + zu + mastar." },
    { t: "mc", q: "Du musst heute ___ .", o: ["arbeiten", "zu arbeiten", "gearbeitet"], a: 0, ex: "Modal fiilden sonra zu yok." },
    { t: "fill", q: "Es ist schwer, früh ___ . (aufstehen)", a: ["aufzustehen"], h: "Erken kalkmak zor.", ex: "Ayrılabilen fiil: auf + zu + stehen." },
    { t: "fill", q: "Vergiss nicht, mich ___ . (anrufen)", a: ["anzurufen"], h: "Beni aramayı unutma.", ex: "an + zu + rufen." },
    { t: "fill", q: "Er fängt an, ein Buch ___ schreiben.", a: ["zu"], h: "Bir kitap yazmaya başlıyor.", ex: "anfangen + zu + mastar." },
    { t: "mc", q: "Ich spare, ___ ein Auto zu kaufen.", o: ["für", "um", "damit"], a: 1, ex: "Amaç: um … zu." },
    { t: "mc", q: "Sie geht, ___ Tschüss zu sagen.", o: ["ohne", "um nicht", "nicht"], a: 0, ex: "-meden: ohne … zu." },
    { t: "mc", q: "Er spielt Computer, ___ zu lernen.", o: ["ohne zu", "statt", "um"], a: 1, ex: "Ders çalışacak yerde: statt … zu." },
    { t: "mc", q: "Hangisi doğru?", o: ["Wir gehen zu schwimmen.", "Wir gehen schwimmen.", "Wir gehen geschwommen."], a: 1, ex: "gehen ile zu kullanılmaz." },
    { t: "order", w: ["Ich", "habe", "keine", "Lust", "heute", "zu", "kochen"], a: ["Ich habe keine Lust, heute zu kochen", "Ich habe heute keine Lust zu kochen", "Heute habe ich keine Lust zu kochen"], tr: "Canım bugün yemek yapmak istemiyor." },
    { t: "order", w: ["Er", "lernt", "Deutsch", "um", "in", "Berlin", "zu", "arbeiten"], a: ["Er lernt Deutsch, um in Berlin zu arbeiten", "Um in Berlin zu arbeiten, lernt er Deutsch"], tr: "Berlin'de çalışmak için Almanca öğreniyor." },
    { t: "listen", de: "Ich fange an, Gitarre zu spielen.", tr: "Gitar çalmaya başlıyorum.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── 5. Plusquamperfekt ve nachdem ───────────────────────── */
window.LESSONS["b1-05"] = {
  minutes: 35,
  goals: [
    "Geçmişte daha önce olmuş bir şeyi anlatmak (Plusquamperfekt)",
    "hatte / war + Partizip II kurmak",
    "nachdem ve bevor ile olayları sıraya koymak"
  ],
  intro:
    "\"Gara vardığımda tren çoktan <b>kalkmıştı</b>.\" Geçmişteki bir andan <b>daha önce</b> olan şey için Almanca <b>Plusquamperfekt</b> kullanır: <i>Als ich ankam, <b>war</b> der Zug schon <b>abgefahren</b>.</i>",
  sections: [
    {
      type: "text",
      grammar: true,
      title: "Geçmişin geçmişi",
      html:
        "<p>İki geçmiş olay varsa, <b>önce</b> olan Plusquamperfekt ile, <b>sonra</b> olan Präteritum ya da Perfekt ile anlatılır:</p>" +
        "<p><i>Ich <b>hatte</b> schon <b>gegessen</b>.</i> (önce) → <i>Dann kam Ali.</i> (sonra)</p>" +
        "<p>Kuruluşu Perfekt gibidir, yalnızca yardımcı fiil geçmiştedir: <b>hatte</b> ya da <b>war</b> + Partizip II.</p>"
    },
    {
      type: "table",
      grammar: true,
      title: "hatte mi, war mı?",
      peek: "Ich hatte gegessen. Ich war gegangen.",
      head: ["Kişi", "essen (haben ile)", "gehen (sein ile)"],
      rows: [
        ["ich", "hatte gegessen", "war gegangen"],
        ["du", "hattest gegessen", "warst gegangen"],
        ["er / sie / es", "hatte gegessen", "war gegangen"],
        ["wir", "hatten gegessen", "waren gegangen"],
        ["ihr", "hattet gegessen", "wart gegangen"],
        ["sie / Sie", "hatten gegessen", "waren gegangen"]
      ],
      note: "Perfekt'te <b>sein</b> alan fiil burada da sein alır: hareket ve durum değişikliği (<i>gehen, kommen, abfahren, aufstehen, einschlafen</i>) ile <i>sein, bleiben</i>."
    },
    {
      type: "text",
      grammar: true,
      title: "nachdem: -dikten sonra",
      html:
        "<p><b>nachdem</b> yan cümle kurar, fiil <b>sona</b> gider. Zamanlar bir basamak farklıdır:</p>" +
        "<p><i>Nachdem ich <b>gegessen hatte</b>, <b>ging</b> ich spazieren.</i> (Yemek yedikten sonra yürüyüşe çıktım.)</p>" +
        "<p><i>Nachdem ich <b>gegessen habe</b>, <b>gehe</b> ich spazieren.</i> (Yemek yedikten sonra yürüyüşe çıkacağım.)</p>" +
        "<p>Geçmişte: Plusquamperfekt + Präteritum / Perfekt. Şimdi ya da gelecekte: Perfekt + Präsens.</p>"
    },
    {
      type: "text",
      grammar: true,
      title: "Yan cümle başta: fiil, virgül, fiil",
      html:
        "<p>Yan cümle başa gelirse ana cümlenin fiili virgülden <b>hemen sonra</b> gelir:</p>" +
        "<p><i>Nachdem er <b>aufgestanden war</b>, <b>frühstückte</b> er.</i></p>" +
        "<p>Ana cümle başta ise sıra normaldir: <i>Er frühstückte, nachdem er aufgestanden war.</i></p>"
    },
    {
      type: "text",
      grammar: true,
      title: "bevor: -meden önce",
      html:
        "<p><b>bevor</b> da fiili sona gönderir, ama zaman farkı <b>gerekmez</b>:</p>" +
        "<p><i>Bevor ich <b>ging</b>, <b>schloss</b> ich das Fenster.</i> (Gitmeden önce pencereyi kapattım.)</p>" +
        "<p>Türkçedeki \"-meden\" seni yanıltmasın: bevor cümlesine <b>nicht eklenmez</b>.</p>"
    },
    {
      type: "table",
      grammar: true,
      title: "nachdem mi, danach mı?",
      head: ["Sözcük", "Ne yapar", "Örnek"],
      rows: [
        ["nachdem", "yan cümle, fiil sonda", "Nachdem er gegessen hatte, schlief er ein."],
        ["danach", "ana cümle, fiil ikinci sırada", "Er aß. Danach schlief er ein."],
        ["vorher", "\"ondan önce\"", "Er schlief ein. Vorher hatte er gegessen."]
      ]
    },
    {
      type: "examples",
      title: "Bir yolculuk",
      items: [
        { de: "Als wir am Bahnhof ankamen, war der Zug schon abgefahren.", tr: "Gara vardığımızda tren çoktan kalkmıştı." },
        { de: "Wir hatten den Anschluss verpasst.", tr: "Aktarmayı kaçırmıştık." },
        { de: "Nachdem wir eine Stunde gewartet hatten, kam der nächste Zug.", tr: "Bir saat bekledikten sonra sıradaki tren geldi." },
        { de: "Bevor wir einstiegen, kauften wir Wasser.", tr: "Binmeden önce su aldık." },
        { de: "Ich hatte noch nie so lange gewartet.", tr: "Hiç bu kadar uzun beklememiştim." }
      ]
    },
    {
      type: "vocab",
      title: "Sıralama ve yolculuk",
      items: [
        { de: "nachdem", tr: "-dikten sonra" },
        { de: "bevor", tr: "-meden önce" },
        { de: "vorher", tr: "ondan önce" },
        { de: "danach", tr: "ondan sonra" },
        { de: "verpassen", tr: "kaçırmak" },
        { de: "verlieren", tr: "kaybetmek" },
        { de: "der Anschluss", tr: "aktarma, bağlantı", pl: "die Anschlüsse" },
        { de: "der Bahnsteig", tr: "peron", pl: "die Bahnsteige" },
        { de: "die Verspätung", tr: "gecikme, rötar", pl: "die Verspätungen" },
        { de: "die Sanduhr", tr: "kum saati", pl: "die Sanduhren" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Nachdem ich aß, ging ich. &nbsp; ✓ Nachdem ich <b>gegessen hatte</b>, ging ich.</p>" +
        "<p>✗ Ich hatte nach Hause gegangen. &nbsp; ✓ Ich <b>war</b> nach Hause gegangen.</p>" +
        "<p>✗ Nachdem er gekommen war, wir aßen. &nbsp; ✓ Nachdem er gekommen war, <b>aßen wir</b>.</p>" +
        "<p>✗ Bevor ich nicht gehe, rufe ich an. &nbsp; ✓ Bevor ich <b>gehe</b>, rufe ich an.</p>"
    }
  ],
  summary: [
    "Plusquamperfekt: <b>hatte / war</b> + Partizip II; geçmişten daha önce.",
    "<b>nachdem</b>: Plusquamperfekt → Präteritum / Perfekt; ya da Perfekt → Präsens.",
    "Yan cümle başta ise: <b>fiil, virgül, fiil</b>.",
    "<b>bevor</b> cümlesine nicht eklenmez."
  ],
  exercises: [
    { t: "mc", q: "Als ich ankam, ___ der Film schon begonnen.", o: ["hatte", "war", "wurde"], a: 0, ex: "beginnen haben ile: hatte begonnen." },
    { t: "mc", q: "Er ___ schon nach Hause gegangen.", o: ["hatte", "war", "hat"], a: 1, ex: "gehen sein ile: war gegangen." },
    { t: "fill", q: "Ich hatte meinen Schlüssel ___ . (verlieren)", a: ["verloren"], h: "Anahtarımı kaybetmiştim.", ex: "verlieren → verloren." },
    { t: "fill", q: "Der Zug war schon ___ . (abfahren)", a: ["abgefahren"], h: "Tren çoktan kalkmıştı.", ex: "abfahren → abgefahren." },
    { t: "fill", q: "Wir ___ lange gewartet. (haben, geçmişin geçmişi)", a: ["hatten"], h: "Uzun süre beklemiştik.", ex: "wir → hatten." },
    { t: "mc", q: "Nachdem sie ___ , ging sie ins Bett.", o: ["liest", "gelesen hatte", "gelesen hat"], a: 1, ex: "Ana cümle geçmişte → Plusquamperfekt." },
    { t: "mc", q: "Nachdem ich gefrühstückt habe, ___ ich zur Arbeit.", o: ["fahre", "war gefahren", "hatte gefahren"], a: 0, ex: "Perfekt + Präsens." },
    { t: "mc", q: "Nachdem er angekommen war, ___ .", o: ["er rief mich an", "rief er mich an", "er mich anrief"], a: 1, ex: "Yan cümleden sonra ana cümlenin fiili hemen gelir." },
    { t: "mc", q: "___ du gehst, mach bitte das Licht aus.", o: ["Nachdem", "Bevor", "Danach"], a: 1, ex: "Gitmeden önce: bevor." },
    { t: "order", w: ["Nachdem", "er", "gegessen", "hatte", "schlief", "er", "ein"], a: ["Nachdem er gegessen hatte, schlief er ein"], tr: "Yemek yedikten sonra uyuyakaldı." },
    { t: "order", w: ["Ich", "hatte", "den", "Bus", "verpasst"], a: ["Ich hatte den Bus verpasst", "Den Bus hatte ich verpasst"], tr: "Otobüsü kaçırmıştım." },
    { t: "listen", de: "Der Zug war schon abgefahren.", tr: "Tren çoktan kalkmıştı.", p: "Duyduğun cümleyi yaz." }
  ]
};
