/* Resimli sözlük. Her isim, artikelinin renginde çizilir: der mavi, die kırmızı, das yeşil.
   Çizimler 200×200'lük bir alanda durur, zemin çizgisi y = 190.
   Kısa yazım, noktalı virgülle ayrılmış parçalar:
     <ton> r x y w h rx   dikdörtgen      <ton> c x y r        daire
     <ton> e x y rx ry    elips           <ton> p <path>       serbest şekil
     <ton> x x y w h sütun satır dx dy    aynı kutudan ızgara
     <ton> f x y r n      n yapraklı çiçek
     <ton> w x y ölçek AB  iki harf
     g <hareket> x y      hareketli grup başlar (x y: dönme noktası), "/" ile biter
   Tonlar: a koyu, b asıl renk, c açık, d çok açık. n ince çizgi, t açık çizgi, k kalın çizgi. */
(function () {
  "use strict";
  const P = {
    /* ── Derslerin resimleri ── */
    "die Burg": "b r 24 82 44 108;b r 132 82 44 108;a x 24 68 12 18 3 1 16 0;a x 132 68 12 18 3 1 16 0;c r 68 112 64 78;a x 68 100 12 16 3 1 26 0;a p M84 190v-30q0-18 16-18t16 18v30z;d x 39 108 14 22 2 1 108 0;n p M100 112V52;b p M100 52h34l-10 11 10 11h-34z",
    "der Koffer": "g wig 100 190;a p M76 62V40q0-12 12-12h24q12 0 12 12v22h-12V40H88v22z;b r 22 58 156 126 16;a r 50 58 14 126;a r 136 58 14 126;d r 78 106 44 32 4;n p M87 118h26M87 128h16;c c 100 80 9;a r 36 180 24 10 3;a r 140 180 24 10 3;/",
    "das Taxi": "c r 82 58 36 18 5;b p M10 156v-28q0-12 14-15l28-5 24-31q5-7 15-7h34q11 0 17 8l25 30 15 4q12 3 12 15v29q0 8-8 8H18q-8 0-8-8z;d p M66 108l19-25q3-4 8-4h5v29z;d p M108 79h17q6 0 10 5l19 24h-46z;a x 56 118 11 11 4 1 22 0;c x 67 129 11 11 4 1 22 0;c r 178 122 14 12 4;g spin 52 166;a c 52 166 24;d c 52 166 10;n p M52 157v18M43 166h18;/;g spin 148 166;a c 148 166 24;d c 148 166 10;n p M148 157v18M139 166h18;/",
    "die Tafel": "c p M50 136l-20 54h16l20-54zM150 136l20 54h-16l-20-54z;b r 12 24 176 116 8;a r 26 38 148 88 3;g draw;t p M46 108l20-52 20 52M53 90h26;t p M142 82a17 17 0 1 0 0 18M143 72v38;/;c r 26 138 148 9 3;d r 118 131 26 8 3",
    "der Rettungsring": "g bob 100 100;b p M100 20a78 78 0 1 0 .1 0zM100 62a36 36 0 1 1-.1 0z;d p M84 22a78 78 0 0 1 32 0l-9 41a36 36 0 0 0-14 0zM84 174a78 78 0 0 0 32 0l-9-41a36 36 0 0 1-14 0zM24 82a78 78 0 0 0 0 32l41-9a36 36 0 0 1 0-14zM176 82a78 78 0 0 1 0 32l-41-9a36 36 0 0 0 0-14z;n p M38 38q-18 22-16 44M162 38q18 22 16 44;/;c p M2 172q16-16 33 0t33 0 33 0 33 0 33 0 31 0v18H2z;a p M2 184q16-8 33 0t33 0 33 0 33 0 33 0 31 0v6H2z",
    "das Wörterbuch": "a p M34 34q0-14 14-14h108q8 0 8 8v154q0 8-8 8H48q-14 0-14-14z;d p M46 168h112v14H46q-7 0-7-7t7-7z;b p M64 20h92q8 0 8 8v138H64z;c r 34 20 30 146 0;d r 82 48 64 44 4;n p M91 82l9-26 9 26M94 73h12M122 57h16l-16 25h16;g flip 130 166;c p M126 160h16v30l-8-7-8 7z;/",
    "der Papagei": "a r 22 170 156 10 5;c p M108 28q2-20 20-20-4 8 0 14 10-6 18 2-14 2-18 16z;b p M66 66q0-40 42-40 40 2 42 48 2 44-22 70l-14 6q-46-12-48-84z;c p M66 82q4 50 32 66-14 6-28-12-14-24-4-54z;a p M116 78q42 14 26 74-32-8-40-42-2-24 14-32z;a p M116 146l22 44h-24l-14-42z;b p M104 148l8 42H94l-6-38z;g tilt 90 66;d c 92 62 14;a c 88 62 6;/;d p M70 56q-28-2-26 32 14 2 28-10z;a p M56 88q4 10 14 6l2-14z;c r 92 162 7 14 3;c r 106 162 7 14 3",
    "die Hand": "g wave 104 186;b p M64 118V50a10 10 0 0 1 20 0v42V34a10 10 0 0 1 20 0v58V38a10 10 0 0 1 20 0v58V56a10 10 0 0 1 20 0v78q0 32-36 32H94q-18 0-28-14L32 118a10 10 0 0 1 15-14z;n p M84 118q24-12 46 4M82 134q14-4 24 6;c r 72 160 66 14 5;a r 76 172 58 18 3;/;n p M160 44q12 14 10 34M176 34q16 20 14 50",
    "das Sparschwein": "g coin;c c 110 34 19;n p M118 27a10 10 0 1 0 0 14M99 32h13M99 37h12;/;a r 64 146 22 44 7;a r 132 146 22 44 7;b p M44 96q14-36 64-36 66 0 70 54 0 50-66 52-44 0-62-28z;a p M66 76l-4-30q20 2 32 18z;c p M50 92q-26-4-28 26 2 28 30 24z;a c 32 112 4;a c 32 126 4;a c 66 104 5;a r 92 66 38 7 3;k p M177 106q14-2 12-14;n p M62 134q8 8 18 4",
    "der Apfel": "g wig 100 190;b p M100 60q-14-14-38-10-34 8-32 54 4 54 40 78 16 6 30-2 14 8 30 2 36-24 40-78 2-46-32-54-24-4-38 10z;c p M56 74q-14 14-11 40 3 10 11 6 1-26 12-40 0-10-12-6z;a p M95 62q-4-26 10-46l11 7q-12 18-9 38z;/;g leaf 112 40;c p M112 42q12-32 50-26-10 34-50 26z;n p M120 38q14-10 28-14;/",
    "das Haus": "g puff;c c 150 16 9;c c 164 4 6;/;a r 138 30 22 44;b p M32 92l68-56 68 56v98H32z;a p M8 98L100 22l92 76-11 13-81-67-81 67z;c r 90 74 20 20 10;d r 46 114 30 30 3;d r 124 114 30 30 3;n p M61 114v30M46 129h30M139 114v30M124 129h30;c r 80 124 40 66 2;g door 84 190;a r 84 128 32 62 2;d c 109 160 3;/",
    "die Eisenbahn": "g puff;c c 82 40 11;c c 98 24 14;d c 118 10 9;/;a r 70 58 20 40 3;b r 18 96 84 58 6;a r 18 60 40 94 4;d r 27 70 22 26 3;c r 12 52 52 12 4;c c 88 120 9;a r 100 138 20 8 2;c r 118 100 72 54 6;b x 128 112 14 20 3 1 19 0;a r 12 152 180 7 3;g spin 38 170;a c 38 170 18;d c 38 170 7;n p M38 162v16;/;g spin 80 170;a c 80 170 18;d c 80 170 7;n p M80 162v16;/;g spin 136 172;a c 136 172 16;d c 136 172 6;n p M136 165v14;/;g spin 174 172;a c 174 172 16;d c 174 172 6;n p M174 165v14;/",
    "der Tee": "g steam;n p M82 40q-9-9 0-18t0-18M104 42q-9-10 0-20t0-20M126 40q-9-9 0-18t0-18;/;a e 100 181 72 9;c e 100 177 50 7;d p M60 54h80q0 26-14 48-8 14 0 32 6 16 4 36-30 12-60 0-2-20 4-36 8-18 0-32-14-22-14-48z;b p M63 74h74q-3 14-11 28-8 14 0 32 6 16 4 34-30 12-60 0-2-18 4-34 8-18 0-32-8-14-11-28z;c p M78 82q2 12 8 22 4 10 1 24l-6 16q-3-4 0-16 3-14-4-26-5-8-5-20z;a r 150 164 15 13 2;d r 158 154 14 12 2",
    "die Uhr": "a r 92 158 16 26;a r 62 180 76 10 4;b c 100 88 78;d c 100 88 63;a p M97 32h6v12h-6zM97 132h6v12h-6zM44 85h12v6H44zM144 85h12v6h-12z;n p M128 39l-3 6M149 60l-6 3M72 39l3 6M51 60l6 3M128 137l-3-6M149 116l-6-3M72 137l3-6M51 116l6-3;g hour 100 88;a r 96 54 8 38 4;/;g minute 100 88;a r 97 38 6 54 3;/;c c 100 88 6",
    "das Fahrrad": "g spin 46 150;b p M46 110a40 40 0 1 0 .1 0zM46 119a31 31 0 1 1-.1 0z;n p M46 120v60M16 150h60M25 129l42 42M67 129l-42 42;/;g spin 154 150;b p M154 110a40 40 0 1 0 .1 0zM154 119a31 31 0 1 1-.1 0z;n p M154 120v60M124 150h60M133 129l42 42M175 129l-42 42;/;k p M46 150l30-58h62l16 58M76 92l24 58H46M100 150l38-58M138 92l-7-26h24M76 92l-6-16;a r 52 64 40 13 6;c c 100 150 11;a c 154 66 6",
    "der Stammbaum": "a p M86 190q8-30 4-64h20q-4 34 4 64z;b p M42 140q-32-4-32-34 0-26 24-32-2-40 38-44Q86 6 114 14q22 4 28 20 34 2 32 40 20 10 16 36-6 28-34 30z;c p M34 76q-18 8-16 32 4-20 18-24zM74 34q-28 4-30 34 10-22 32-26z;a p M97 62h6v22h-6zM56 82h88v6H56z;d c 100 48 18;d c 56 100 17;d c 144 100 17;d c 100 104 15;a c 94 46 2.5;a c 106 46 2.5;n p M93 54q7 6 14 0M50 105q6 5 12 0M138 105q6 5 12 0M95 108q5 4 10 0",
    "die Straßenbahn": "n p M78 34l22-24 22 24M66 10h68;a r 34 32 132 20 9;b r 18 48 164 112 14;d r 32 64 40 42 4;d r 80 64 40 42 4;d r 128 64 40 42 4;c r 18 116 164 10 0;d c 40 142 8;d c 160 142 8;a r 82 134 36 16 4;a r 30 160 140 10 4;g spin 58 174;a c 58 174 16;d c 58 174 6;n p M58 167v14;/;g spin 142 174;a c 142 174 16;d c 142 174 6;n p M142 167v14;/",
    "das Foto": "g wig 100 190;c r 28 18 144 172 6;b r 42 32 116 106 2;d c 128 62 14;a p M42 138l40-60 24 32 16-20 36 48z;d p M82 78l12 16-10 4-8-6-6 4z;n p M62 160h76M80 174h40;/",
    "der Dinosaurier": "g neck 90 130;b p M22 42q2-20 28-20 26 2 28 28l2 46q4 18 22 24l-34 26q-22-20-20-60l1-20q-28 2-27-24z;d c 48 38 6;a c 47 38 3;n p M24 50q10 6 20 2;c p M76 40l12 4-10 8zM80 62l12 4-11 8zM82 84l13 2-10 9z;/;b p M52 124q14-26 50-24 34 2 46 30 20 6 46 48 2 6-6 5-22-3-44-19v26h-24l-4-22q-14 4-28 0l-2 22H62l-4-28q-12-16-6-38z;c c 88 122 7;c c 110 114 6;c c 128 128 8;c p M60 150q20 16 56 12-10 10-30 8-18 0-26-12z",
    "die Katze": "g tail 130 186;b p M126 190q56 2 52-54 0-14-9-13t-8 14q0 34-37 33z;/;b p M62 190q-10-72 38-84 48 12 38 84z;c p M82 190q-6-46 18-56 24 10 18 56z;b p M62 78l-2-56 30 18h20l30-18-2 56q0 34-38 36-38-2-38-36z;c p M68 34l14 9-12 8zM132 34l-14 9 12 8z;d e 84 72 8 9;d e 116 72 8 9;a e 85 72 3 7;a e 115 72 3 7;a p M95 86h10l-5 6z;n p M100 92q-6 8-13 3M100 92q6 8 13 3M62 86l-22-4M62 93l-22 4M138 86l22-4M138 93l22 4;a r 66 182 26 8 4;a r 108 182 26 8 4",
    "der Regenschirm": "g rain;c p M24 14q8 12 0 16-8-4 0-16zM172 12q8 12 0 16-8-4 0-16zM46 2q8 12 0 16-8-4 0-16zM150 0q8 12 0 16-8-4 0-16z;/;a r 97 12 6 20 3;b p M12 108q2-82 88-84 86 2 88 84-14-14-29-14t-30 14q-14-14-29-14t-29 14q-15-14-30-14t-29 14z;c p M71 108q-2-56 29-84 31 28 29 84-14-14-29-14t-29 14z;a r 97 92 6 72;k p M100 162q0 20 16 20t16-16",
    "das Paket": "g wig 100 190;c p M20 74l36-34h124l-36 34z;a p M144 74l36-34v112l-36 38z;b r 20 74 124 116 3;d p M68 74l36-34h28L96 74z;d r 68 74 28 40;d r 32 132 66 40 4;n p M40 144h50M40 154h50M40 164h28;n p M122 176v-26M114 158l8-8 8 8M136 176v-26M128 158l8-8 8 8;/",
    "die Gitarre": "g wig 100 190;a r 91 24 18 92 2;a r 84 6 32 30 6;c c 80 14 5;c c 80 28 5;c c 120 14 5;c c 120 28 5;b p M100 78c-28 0-44 14-44 32 0 12 8 16 8 24 0 8-20 14-20 30 0 18 24 26 56 26s56-8 56-26c0-16-20-22-20-30 0-8 8-12 8-24 0-18-16-32-44-32z;d c 100 132 20;a c 100 132 13;a r 78 164 44 9 3;n p M95 36v128M100 36v128M105 36v128;/;g sound;n p M168 92q12 14 0 30M180 82q20 24 0 50;/",
    "die Sanduhr": "g wig 100 190;a r 40 10 120 18 6;a r 40 172 120 18 6;a r 46 28 9 144 3;a r 145 28 9 144 3;d p M66 28h68v18q0 30-28 50v8q28 20 28 50v18H66v-18q0-30 28-50v-8Q66 76 66 46z;b p M76 58h48q-6 18-24 32-18-14-24-32z;b p M68 172q2-32 32-38 30 6 32 38z;n p M100 92v40;/",
    "die Brücke": "g bob 100 180;c p M0 170q16-10 33 0t33 0 33 0 34 0 33 0 34 0v20H0z;/;b p M6 112Q100 34 194 112V190H174C174 120 110 120 108 190H92C90 120 26 120 26 190H6z;a p M2 106Q100 28 198 106v16Q100 44 2 122z;n p M10 78Q100 10 190 78M10 78v24M40 59v26M70 47v24M100 44v23M130 47v24M160 59v26M190 78v24",
    "die Badewanne": "g bob 90 90;c p M70 62q0-18 17-18t18 16l2 8q18-6 26 4-2 24-30 24-32 0-33-34z;a p M72 58l-13 5 12 6z;a c 84 58 3;/;d c 44 88 16;d c 126 90 13;d c 148 86 17;d c 68 92 13;d c 166 94 9;b p M18 104h164q2 60-50 70H68q-52-10-50-70z;a r 8 94 184 14 7;a p M54 172l-10 18h18l10-16zM146 172l10 18h-18l-10-16z;c p M34 118q2 32 24 42-4-22-6-42z;d c 30 66 6;d c 176 64 7",
    "das Hochhaus": "c r 12 128 46 62 2;a x 21 138 10 10 2 3 18 16;a r 64 82 50 108 2;d x 73 92 11 10 2 6 20 16;a r 150 2 4 20;b r 120 18 66 172 3;g lights;d x 129 30 11 11 3 9 19 17;/;c r 0 186 200 5 0",
    "der Farbeimer": "n p M38 78q54-84 108 0;b p M36 76h112l-9 114H45z;a e 92 76 56 14;c e 92 76 44 9;c p M44 84h50v14q-5 8-10 0v22q-6 10-12 0v30q-7 10-13 0v-40q-5 8-10 0z;g dip 168 60;a r 160 30 14 70 6;c r 154 98 26 16 2;b p M155 114h24l-4 40q-8 8-16 0z;/;d r 100 128 34 34 3;n p M109 145h16M117 137v16",
    "das Megafon": "a p M62 116l12 74h26l-14-64z;c r 22 78 40 44 7;b p M58 80l92-48v132L58 120z;a e 150 98 14 66;c e 150 98 7 44;g sound;n p M172 74q12 24 0 48M184 58q22 40 0 80;/;c p M74 88l54-28v12L74 98z",
    "die Haltestelle": "b r 12 108 100 16 4;b r 12 138 100 12 4;a r 22 150 10 40;a r 92 150 10 40;a r 22 122 8 18;a r 94 122 8 18;a r 146 60 9 130;g swing 150 10;b c 150 46 40;d c 150 46 31;a p M137 29h9v13h9V29h9v34h-9V51h-9v12h-9z;/;c r 128 104 46 54 4;n p M137 116h28M137 126h28M137 136h18;a r 134 184 34 6 3",
    "der Blumenstrauß": "g sway 100 190;a p M58 98q-24-2-28-26 26 0 34 24zM142 98q24-2 28-26-26 0-34 24z;a f 58 66 25 6;d c 58 66 8;b f 100 42 30 7;d c 100 42 10;a f 144 66 25 6;d c 144 66 8;c f 80 84 20 6;a c 80 84 6;c f 122 84 20 6;a c 122 84 6;/;d p M52 100q48 18 96 0l-34 90H86z;c p M52 100q24 10 48 9v81H86z;b r 74 146 52 13 5;b p M100 152l-26 22 6-24zM100 152l26 22-6-24z",
    "die Landkarte": "c p M8 66l58-22v124L8 190z;b p M66 44l66 22v124l-66-22z;c p M132 66l60-22v124l-60 22z;t p M66 132q30-6 40 14t26 20M8 104q24 0 34-14t24-10;n p M18 160q20 2 26-16M132 160q26-4 30-32t30-30;g pin 110 104;a p M110 106Q78 66 78 40a32 32 0 0 1 64 0q0 26-32 66z;d c 110 40 13;/",
    "der Kran": "b r 84 40 24 150 0;n p M84 60l24 20-24 20 24 20-24 20 24 20-24 20M84 60h24M84 100h24M84 140h24;a r 8 28 184 14 2;c r 8 42 30 24 2;c p M84 28l12-24 12 24z;n p M96 6L20 28M96 6l84 22;g hoist 164 42;n p M164 42v52M150 94h28;b r 144 94 40 20 2;t p M157 94v20M171 94v20;/;a r 66 180 60 10 2;c r 72 74 12 18 2",
    /* ── Eğitim köşeleri ── */
    "der Kopfhörer": "g wig 100 190;k p M34 120q-6-90 66-90t66 90;c r 28 104 30 70 14;b r 14 112 26 56 12;c r 142 104 30 70 14;b r 160 112 26 56 12;/;g sound;n p M86 126q-10 14 0 28M114 126q10 14 0 28;/",
    "der Würfel": "g wig 100 190;c p M100 14l80 42-80 42-80-42z;b p M20 56l80 42v92l-80-44z;a p M180 56l-80 42v92l80-44z;d e 100 56 13 7;d e 40 98 7 10;d e 60 128 7 10;d e 80 158 7 10;d e 122 118 7 10;d e 160 98 7 10;d e 122 158 7 10;d e 160 138 7 10;/",
    "die Karte": "g fan 100 190;c p M30 70l80-32 46 116-80 32z;/;b r 58 34 96 136 10;d r 68 44 76 116 5;a p M106 78q-14-16-24-2t24 38q14-24 24-38t-24 2z",
    /* ── Ev ve eşyalar ── */
    "der Tisch": "a r 26 96 16 94 2;a r 158 96 16 94 2;c r 40 96 120 16 0;b r 10 80 180 18 5;d p M84 80q-8-22 6-34h20q14 12 6 34z;c p M100 46q-20-10-14-34 16 6 14 34zM100 46q16-8 22-30-20 0-22 30z",
    "die Tür": "a r 40 10 120 180 4;d r 52 22 96 168 0;g door 52 100;b r 52 22 96 168 0;c r 66 38 30 56 2;c r 104 38 30 56 2;c r 66 110 30 62 2;c r 104 110 30 62 2;d c 140 104 5;/",
    "das Buch": "a p M6 58q48-18 94 6 46-24 94-6v126q-48-16-94 6-46-22-94-6z;d p M16 48q44-14 84 10v122q-40-22-84-10z;d p M184 48q-44-14-84 10v122q40-22 84-10z;b p M96 58h8v124h-8z;n p M32 74q26-6 50 4M32 96q26-6 50 4M32 118q26-6 50 4M118 78q24-10 50-4M118 100q24-10 50-4;g flip 100 60;c p M100 58q30-24 62-26v116q-32 4-62 32z;/",
    "die Zeitung": "c p M168 40h18v136q0 14-12 14h-20z;b p M14 14h154v162q0 14 12 14H28q-14 0-14-14z;d p M26 28h130v146q0 2 2 4H32q-6 0-6-6z;a r 36 40 110 20 2;b r 36 72 52 46 2;c p M36 118l18-24 12 12 8-8 14 20z;n p M100 76h46M100 90h46M100 104h46M100 118h30M36 134h110M36 148h110M36 162h70",
    "der Stuhl": "a r 46 14 14 176 4;a r 130 104 14 86 4;b r 46 18 98 22 5;b r 46 54 98 16 4;a r 130 14 14 92 4;c r 38 100 114 20 6;c r 60 142 70 9 3",
    "die Lampe": "g swing 100 0;d p M42 104h116l36 86H6z;a r 97 0 6 34;b p M100 30q56 6 64 76H36q8-70 64-76z;c p M84 44q-26 14-32 50 14-32 38-46z;a e 100 106 24 7;c p M82 106q0 20 18 20t18-20z;/",
    "das Fenster": "b r 24 14 152 160 4;d r 38 28 58 64 2;d r 104 28 58 64 2;d r 38 100 58 60 2;d r 104 100 58 60 2;c c 136 56 14;c p M38 160q20-34 40-24t18 24zM104 160q26-30 58-10v10z;a r 10 172 180 14 3;a p M52 172l-4-22h26l-4 22z;c p M60 150q-18-8-14-26 16 4 14 26zM62 150q16-10 14-30-18 6-14 30z",
    "der Schrank": "a r 44 180 16 10;a r 140 180 16 10;b r 30 12 140 170 4;c r 42 26 52 106 2;c r 106 26 52 106 2;c r 42 142 52 28 2;c r 106 142 52 28 2;a c 88 84 4;a c 112 84 4;a r 60 152 16 5 2;a r 124 152 16 5 2",
    "das Bett": "a r 8 56 18 134 6;a r 176 116 16 74 6;c r 24 146 154 24 2;d r 24 118 154 32 8;d r 30 96 52 30 12;b p M78 112q0-10 10-10h76q16 0 16 16v36H78z;c r 78 112 14 42 0;a p M118 102h12v52h-12zM150 102h12v52h-12z",
    "das Sofa": "a r 26 172 12 18 2;a r 162 172 12 18 2;b r 28 58 144 86 20;c r 38 112 62 40 8;c r 100 112 62 40 8;b r 28 146 144 28 4;a r 8 92 34 82 15;a r 158 92 34 82 15;d p M56 82l28-6 6 28-28 6z",
    "das Regal": "a r 22 10 156 180 3;d r 34 22 132 46;d r 34 78 132 46;d r 34 134 132 46;b r 40 30 14 38;c r 56 26 12 42;a r 70 34 16 34;b p M92 34l12-4 12 36-12 4z;c c 144 54 14;c r 40 88 14 36;b r 56 84 18 40;a r 78 92 12 32;b p M122 124l-5-20h34l-5 20z;c p M132 104q-22-6-18-20 18 0 18 20zM136 104q20-4 20-22-20 2-20 22z;b r 44 148 50 32 3;c r 104 160 54 10 2;b r 108 170 50 10 2",
    "der Teppich": "b p M42 96h116l36 84H6z;c p M54 108h92l24 58H30z;b p M66 118h68l14 36H52z;d p M100 122l22 14-22 14-22-14z;n p M8 180l-4 10M30 180l-2 10M54 180l-1 10M78 180v10M100 180v10M122 180v10M146 180l1 10M170 180l2 10M192 180l4 10",
    "die Wand": "b r 8 30 184 160 2;t p M8 62h184M8 94h184M8 126h184M8 158h184M54 30v32M116 30v32M24 62v32M86 62v32M148 62v32M54 94v32M116 94v32M178 94v32M24 126v32M86 126v32M148 126v32M54 158v32M116 158v32M178 158v32;g swing 100 44;a r 62 58 76 60 3;d r 70 66 60 44 1;c p M70 110l20-28 14 16 10-10 16 22z;/",
    "die Küche": "g steam;n p M74 34q-8-9 0-17t0-15M96 34q-8-9 0-17t0-15;/;a r 48 44 74 38 6;c r 42 40 86 9 4;a r 30 56 18 7 3;a r 122 56 18 7 3;b r 28 82 144 108 4;c r 28 82 144 10 2;d r 46 122 108 50 4;c r 56 134 88 28 2;a c 56 107 6;a c 78 107 6;a c 122 107 6;a c 144 107 6",
    "das Wohnzimmer": "d r 60 14 60 46 2;c p M60 60l18-24 14 14 10-10 18 20z;a r 24 178 10 12;a r 114 178 10 12;b r 18 92 112 60 14;c r 26 126 48 34 6;c r 74 126 48 34 6;a r 6 112 26 68 11;a r 116 112 26 68 11;a r 168 60 6 124;a r 154 182 34 8 3;b p M156 24h30l12 40h-54z;d r 24 158 102 20 3",
    "das Schlafzimmer": "c r 104 10 72 62 3;a p M112 18h56v46h-56z;d p M146 24a18 18 0 1 0 14 30 20 20 0 0 1-14-30z;a r 6 84 16 106 5;a r 178 126 14 64 5;c r 20 158 160 20 2;d r 20 132 160 30 7;d r 26 112 48 28 11;b p M70 128q0-10 10-10h84q16 0 16 16v32H70z;c r 70 126 13 40 0",
    "der Kühlschrank": "a r 58 180 14 10;a r 128 180 14 10;b r 44 6 112 176 12;c p M56 16h88q4 0 4 4v42H52V20q0-4 4-4z;c p M52 74h96v92q0 6-6 6H58q-6 0-6-6z;a r 60 30 7 26 3;a r 60 86 7 44 3;d r 100 92 32 24 2;b c 116 88 5",
    "der Schlüssel": "g wig 100 40;b p M100 8a46 46 0 1 0 .1 0zM100 34a20 20 0 1 1-.1 0z;c p M70 32q-10 12-6 30 4 0 5-6 0-12 8-20z;b r 91 96 18 94 4;a r 109 146 26 13 3;a r 109 170 34 13 3;a r 86 96 28 11 3;/",
    /* ── Şehir ── */
    "das Auto": "b p M6 152v-26q0-14 18-18l24-4 22-34q6-10 20-10h34q14 0 22 10l22 32 16 4q12 4 12 18v28q0 8-8 8H14q-8 0-8-8z;d p M64 104l18-28q4-6 10-6h6v34z;d p M108 70h18q8 0 12 6l18 28h-48z;c r 180 122 14 12 4;c r 6 122 12 12 4;a r 108 116 18 5 2;n p M103 70v80;g spin 50 164;a c 50 164 26;d c 50 164 11;n p M50 155v18M41 164h18;/;g spin 150 164;a c 150 164 26;d c 150 164 11;n p M150 155v18M141 164h18;/",
    "der Bus": "b r 6 40 188 124 14;d r 18 56 34 40 3;d r 58 56 34 40 3;d r 98 56 34 40 3;d p M140 56h34q10 0 12 10l4 34h-50z;c r 6 108 188 10 0;a r 20 34 60 8 3;c r 182 128 12 14 3;g spin 50 166;a c 50 166 24;d c 50 166 10;n p M50 157v18M41 166h18;/;g spin 150 166;a c 150 166 24;d c 150 166 10;n p M150 157v18M141 166h18;/",
    "die Wohnung": "a p M10 16h180v174H122v-10h58V26H20v154h58v10H10z;c r 26 32 66 58 2;b r 34 40 34 42 5;d r 38 44 26 12 3;c r 104 32 70 58 2;b r 112 38 54 18 5;a r 120 66 38 14 3;c r 26 102 66 72 2;b p M36 112h20v26h26v18H36z;c r 104 102 70 72 2;d r 114 112 24 50 9;b c 158 126 10;a r 92 26 12 40;a r 92 82 12 26;a r 20 90 50 12;a r 126 90 54 12;n p M78 190a44 44 0 0 1 44-44",
    "die Stadt": "c r 4 92 38 98 1;b x 12 102 8 10 2 5 14 17;b r 40 64 40 126 1;d x 48 74 9 10 2 6 15 18;a p M84 190V76l18-56 18 56v114z;c c 102 88 9;d r 95 150 14 40 7;b r 122 100 36 90 1;d x 130 110 8 10 2 4 13 18;c r 156 54 40 136 1;b x 164 64 9 10 2 7 15 17;a r 101 6 3 18",
    "das Hotel": "a r 30 184 140 6;b r 38 34 124 154 3;c r 30 26 140 14 3;d x 52 54 18 20 4 3 26 32;a r 84 150 32 38 2;c p M72 150h56l8-14H64z;d c 109 170 2.5;a p M66 6l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1zM100 2l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1zM134 6l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z",
    "die Bank": "b p M100 14l90 50v14H10V64z;d c 100 52 13;a r 18 78 164 10;c x 28 90 20 74 5 1 31 0;a r 14 164 172 12 2;b r 6 176 188 14 2;n p M106 47a8 8 0 1 0 0 10",
    "die Polizei": "g lights;d r 78 40 20 16 5;c r 102 40 20 16 5;/;a r 72 54 56 8 3;b p M6 154v-26q0-14 18-18l26-4 22-34q5-8 16-8h38q12 0 19 8l24 32 14 4q11 4 11 16v30q0 8-8 8H14q-8 0-8-8z;d p M66 106l17-26q4-6 10-6h5v32z;d p M108 74h18q7 0 11 6l18 26h-47z;d p M6 124h188v14H6z;a x 30 126 12 10 7 1 22 0;g spin 50 166;a c 50 166 24;d c 50 166 10;n p M50 157v18M41 166h18;/;g spin 150 166;a c 150 166 24;d c 150 166 10;n p M150 157v18M141 166h18;/",
    /* ── İnsanlar ── */
    "der Mann": "b p M18 190q2-52 58-58h48q56 6 58 58z;d p M84 108h32v30q-16 16-32 0z;c p M76 130l24 26 24-26 14 4-26 40h-24l-26-40z;d p M62 62q0-36 38-36t38 36v20q-2 38-38 38t-38-38z;a p M58 76q-10-56 42-60 52 4 42 60-8-6-10-26-34 8-62-2-4 18-12 28z;a c 86 76 4;a c 114 76 4;a p M80 96q10-12 20-4 10-8 20 4-10 4-20 0-10 4-20 0z",
    "die Frau": "a p M48 154Q30 20 100 16q70 4 52 138z;b p M20 190q2-48 56-54h48q54 6 56 54z;d p M84 108h32v32q-16 14-32 0z;d p M64 66q0-34 36-34t36 34v18q-2 36-36 36t-36-36z;a p M62 80q-4-52 38-52t38 52q-16-6-24-30-20 26-52 30z;a c 86 82 4;a c 114 82 4;n p M90 100q10 9 20 0;c c 100 156 5;c c 86 152 4;c c 114 152 4",
    "das Kind": "b p M40 190q0-46 44-50h32q44 4 44 50z;c r 72 140 12 50 0;c r 116 140 12 50 0;d c 100 88 48;d c 52 92 9;d c 148 92 9;a p M52 78q4-46 50-44 44 2 46 44-22 2-34-18-24 20-62 18z;a p M98 38q-4-20 12-26 0 12 10 20z;a c 84 92 5;a c 116 92 5;c c 72 108 7;c c 128 108 7;n p M88 112q12 11 24 0",
    "das Mädchen": "b p M42 84q-30-6-32 30 20 8 32-14zM158 84q30-6 32 30-20 8-32-14z;b p M44 190q0-46 42-50h28q42 4 42 50z;c c 100 160 5;c c 100 176 5;d c 100 86 48;a p M50 88q-2-54 50-54t50 54q-34-2-48-34-18 32-52 34z;a c 84 94 5;a c 116 94 5;c c 70 108 7;c c 130 108 7;n p M88 112q12 11 24 0;c p M42 80l12-8-2 18zM158 80l-12-8 2 18z",
    "der Lehrer": "b p M18 190q2-52 58-58h48q56 6 58 58z;d p M84 110h32v26l-16 14-16-14z;a p M94 144h12l5 34-11 12-11-12z;d p M64 60q0-36 36-36t36 36v24q-2 38-36 38t-36-38z;a p M62 84q-12-30 0-46 10 8 6 26zM138 84q12-30 0-46-10 8-6 26z;n c 84 76 13;n c 116 76 13;n p M97 76h6M71 72l-7-4M129 72l7-4;a c 84 77 4;a c 116 77 4;n p M90 102q10 8 20 0;g wave 176 180;a r 172 70 6 112 3;/",
    "die Familie": "b p M14 190v-58q0-26 26-26t26 26v58z;d c 40 76 25;a p M16 74q-2-30 26-30t24 30q-10-2-16-12-12 12-34 12z;a p M134 190v-54q0-26 26-26t26 26v54z;a p M130 104q-4-54 30-56 34 2 30 56z;d c 160 82 23;a p M138 80q0-26 24-26t22 26q-10-4-16-14-12 12-30 14z;c p M80 190v-26q0-20 20-20t20 20v26z;d c 100 122 21;a p M80 118q2-20 22-20t19 20q-24 2-41 0z;a c 32 78 3;a c 48 78 3;a c 152 84 3;a c 168 84 3;a c 93 124 2.5;a c 107 124 2.5;n p M34 88q6 5 12 0M154 94q6 5 12 0M95 132q5 4 10 0",
    /* ── Yiyecek ve içecek ── */
    "der Kaffee": "g steam;n p M66 52q-9-10 0-20t0-20M90 52q-9-10 0-20t0-20M114 52q-9-10 0-20t0-20;/;b p M138 88h18q26 0 26 24t-28 26h-20zM146 100h10q12 0 12 12t-14 14h-12z;a e 90 182 84 8;b p M28 78h124q4 90-44 100H72q-48-10-44-100z;a e 90 80 62 12;c e 90 82 50 7;c p M42 100q2 38 22 58-20-10-28-58z",
    "das Wasser": "d p M42 22h116l-14 168H56z;b p M48 70q26-14 52 0t52 0l-10 114H58z;c p M64 92l26-8 8 26-26 8zM108 104l24 4-4 24-24-4z;c c 88 146 6;c c 112 160 5;c c 98 128 4;c p M54 34h9l8 130h-6z",
    "die Milch": "c r 66 6 68 18 3;a p M46 66l20-44h68l20 44z;c p M100 22l-32 44H46l20-44z;b r 46 64 108 126 4;d p M46 126q18-22 36-4t36-6 36-2v58H46z;d r 66 78 68 26 4;n p M78 97V84l10 9 10-9v13M108 84v13h12",
    "das Brot": "b p M16 112q-8-46 44-52 40-8 80 0 52 6 44 52-2 12-14 14v48q0 16-16 16H46q-16 0-16-16v-48q-12-2-14-14z;c p M50 76q16-6 18 4l-8 34q-10 6-14-2zM92 72q16-4 18 6l-6 34q-10 6-14-2zM134 74q16-4 16 6l-6 34q-10 6-14-2z;a p M30 160h140v14q0 16-16 16H46q-16 0-16-16z",
    "der Käse": "c p M10 112L148 50q42 12 42 62z;b p M10 112h180v72q0 6-6 6H16q-6 0-6-6z;a c 52 150 17;a c 112 136 12;a c 152 162 15;a e 96 176 14 9;a e 130 86 16 8;d p M10 112h180v8H10z",
    "das Ei": "d p M100 12q48 46 46 88-4 38-46 38t-46-38q-2-42 46-88z;c c 82 62 5;c c 116 50 4;c c 122 78 5;b p M46 100h108q-4 50-42 58v20H88v-20q-38-8-42-58z;c p M56 112q6 26 26 36-12-14-14-36z;a r 62 176 76 14 6",
    "die Tomate": "b p M100 50q76-10 80 58 0 78-80 82-80-4-80-82 4-68 80-58z;c p M44 86q-16 22-6 52 8 4 8-6-4-24 10-40-2-10-12-6z;g leaf 100 52;a p M100 58l-34 22 8-28-32-8 36-10 6-22 16 18 24-18-2 24 36 10-34 8 10 26z;/;a r 95 10 10 34 4",
    "das Fleisch": "c p M20 128Q-4 60 60 40q60-24 104 10 42 40 10 92-30 48-90 42-52-6-64-56z;b p M34 122q-18-48 38-66 48-18 82 8 34 32 8 72-26 36-72 32-44-6-56-46z;d c 74 96 22;a c 74 96 9;d p M112 74q26 8 28 30M108 146q24-2 38-20;t p M112 74q26 8 28 30M108 146q24-2 38-20",
    "der Fisch": "g swim 100 100;b p M10 104q54-70 124-16l52-42q-14 58 0 116l-52-42q-70 54-124-16z;a p M70 66q22-34 54-26-8 14-2 34zM78 142q16 26 42 22-8-12-4-30z;c p M10 104q10-14 24-24 14 24 0 48-14-10-24-24z;d c 46 94 9;a c 45 94 4;t p M74 84q10 20 0 40M94 78q12 26 0 52M114 82q10 22 0 44;/;c c 20 58 6;c c 30 38 9;d c 18 18 5",
    "der Reis": "d p M26 104q2-34 28-38 8-28 46-28t48 28q24 6 26 38z;n p M62 84l8-6M84 60l9 2M112 74l8-6M136 86l8 3M96 90l8-4M120 54l6 5M74 98l8-1;b p M14 100h172q-2 62-58 82H72q-56-20-58-82z;c p M28 114q8 34 40 54-28-12-40-54z;a r 66 180 68 10 4",
    "die Suppe": "g steam;n p M70 66q-10-11 0-22t0-22M100 62q-10-11 0-22t0-22M130 66q-10-11 0-22t0-22;/;k p M150 96l34-54;b p M10 100h180q-2 62-60 82H70q-58-20-60-82z;a e 100 100 90 16;c e 100 102 76 10;d c 74 102 5;d c 118 104 6;d c 96 99 4;c p M24 118q10 32 40 50-28-10-40-50z;a r 64 180 72 10 4",
    "die Pizza": "b p M8 46q92-50 184 0L104 190z;c p M24 58q76-36 152 0l-72 118z;a p M8 46q92-50 184 0l-8 16q-84-44-168 0z;b c 78 82 15;b c 126 78 14;b c 104 122 14;a c 78 82 5;a c 126 78 5;a c 104 122 5;d c 100 62 5;d c 92 106 4;d c 118 100 4",
    "die Schokolade": "a r 38 6 124 128 4;b x 46 14 32 26 3 4 38 30;c p M46 20h26v6H52v14h-6zM84 20h26v6H90v14h-6zM122 20h26v6h-20v14h-6z;d p M30 104l12-8 12 8 12-8 12 8 12-8 12 8 12-8 12 8 12-8 12 8 12-8 8 6v86H30z;c r 30 128 140 42 0;n p M60 150h80",
    /* ── Tanıdık kelimeler ── */
    "das Telefon": "g ring 100 60;a p M10 66q0-44 90-44t90 44v12q0 8-8 8h-32q-8 0-8-8V64H58v14q0 8-8 8H18q-8 0-8-8z;/;b p M54 84h92q8 0 12 10l22 82q2 14-12 14H32q-14 0-12-14l22-82q4-10 12-10z;d c 100 136 36;a c 100 112 5;a c 121 124 5;a c 121 148 5;a c 100 160 5;a c 79 148 5;a c 79 124 5;b c 100 136 12",
    "die Musik": "g bob 100 100;a p M62 40l108-26v26L62 66z;b r 62 40 12 122;b r 158 14 12 122;b e 46 162 30 22;b e 142 136 30 22;c e 38 156 10 6;c e 134 130 10 6;/;c p M18 60q0-16 12-16v26q0 8-8 8t-8-6 4-6z",
    "das Radio": "n p M150 62L186 12;b r 10 58 180 128 14;d c 66 122 40;a c 66 122 26;c c 66 122 10;d r 118 78 60 26 4;n p M128 91h40M148 84v14;a c 130 128 9;a c 164 128 9;c r 118 150 60 8 3;c r 118 164 60 8 3;a r 30 184 26 6;a r 144 184 26 6",
    "der Computer": "a r 14 24 172 118 8;b r 24 34 152 90 3;d r 36 46 76 8 3;c r 36 62 96 8 3;c r 36 78 60 8 3;d r 36 94 40 8 3;g blink;d r 80 94 9 12 0;/;c r 84 142 32 30 0;a r 54 170 92 10 4;c c 100 133 3;b r 22 182 156 8 3",
    "das Internet": "g turn 100 100;b c 100 98 88;c p M58 28q28 4 24 24-22 10-20 30-26 10-40-4 6-34 36-50zM112 66q34-22 58 0 20 34-6 62-22 0-24-22-28-8-28-40zM74 120q26 4 26 28-10 24-24 30-24-20-22-48z;/;t p M100 10v176M12 98h176M100 10q-54 88 0 176M100 10q54 88 0 176M26 54q74 28 148 0M26 142q74-28 148 0;a r 60 184 80 6 3",
    "das Problem": "g shake 100 190;b p M88 18q12-18 24 0l80 152q6 18-12 20H20q-18-2-12-20z;d p M98 44l70 132H32z;a p M88 76h24l-5 58H93z;a c 100 153 11;/",
    /* ── Gün ── */
    "der Tag": "g turn 100 88;c p M92 4h16l-3 22h-10zM172 80v16l-22-3v-10zM28 80v16l22-3v-10zM154 22l11 11-18 14-7-7zM46 22L35 33l18 14 7-7zM154 154l11-11-18-14-7 7zM46 154l-11-11 18-14 7 7z;/;b c 100 88 44;c p M72 78q4-16 18-22 6 2 0 8-10 6-12 16-6 4-6-2z;a p M0 164q50-34 104-14t96-8v48H0z;c p M0 178q60-22 110-6t90-6v24H0z"
  };
  Object.assign(P, {
    "die Zeit": "a r 40 12 120 15 5;a r 40 175 120 15 5;g turn 100 101;d p M56 27h88q0 44-34 66v16q34 22 34 66H56q0-44 34-66V93Q56 71 56 27z;b p M68 54h64q-7 24-28 36h-8q-21-12-28-36z;b p M64 175q3-26 36-34 33 8 36 34z;b r 97 88 6 56;/",
    "die Schule": "a r 97 2 6 34;g flutter 103 6;c p M103 4h32l-9 9 9 9h-32z;/;b r 12 92 176 98 2;a p M4 96l28-32h136l28 32z;b p M68 96V60l32-28 32 28v36z;a p M58 64l42-38 42 38-7 8-35-31-35 31z;d c 100 72 13;n p M100 72v-7M100 72h6;d x 24 108 20 24 2 2 26 38;d x 130 108 20 24 2 2 26 38;c r 78 126 44 64 3;a r 98 126 4 64 0",
    "die Straße": "d c 152 36 18;b p M0 100q18-44 56-26 20-42 62-24 46-14 82 50z;c p M0 98h200v92H0z;a p M80 98h40l66 92H14z;d p M97 104h6l2 14H95zM94 128h12l3 20H91zM89 158h22l5 32H84z",
    "die Liebe": "g beat 100 110;b p M100 184Q12 120 12 68q0-44 42-46 30 0 46 32 16-32 46-32 42 2 42 46 0 52-88 116z;c p M46 44q-20 10-16 38 6 6 11-3 0-20 13-28 2-9-8-7z;/",
    "das Brötchen": "g wig 100 190;b p M12 148q0-60 88-62 88 2 88 62 0 40-88 42-88-2-88-42z;a p M14 158q26 20 86 20t86-20q-4 32-86 32t-86-32z;c p M58 104q11-6 13 4-2 26-13 42-11-2-11-12 0-20 11-34zM98 98q11-4 13 4 0 30-9 50-13 0-13-12 0-24 9-42zM140 104q12-2 11 8-4 28-17 40-11-4-9-16 2-20 15-32z;/",
    "die Eltern": "b p M14 190v-60q0-32 36-32t36 32v60z;d c 50 62 30;a p M20 60q-2-38 32-36t30 36q-12-4-20-16-14 14-42 16z;a c 40 66 3;a c 60 66 3;a p M40 77q5-6 10-2 5-4 10 2-5 4-10 1-5 3-10-1z;a p M110 108q-8-80 40-80 48 2 40 80z;c p M114 190v-58q0-30 36-30t36 30v58z;d c 150 70 28;a p M123 68q0-32 27-32t27 32q-12-4-18-16-12 14-36 16z;a c 141 74 3;a c 159 74 3;n p M144 85q6 5 12 0",
    "die Geschwister": "b p M20 190v-32q0-28 32-28t32 28v32z;d c 52 98 33;a p M20 94q2-34 33-34t32 34q-14 0-23-12-14 12-42 12z;a p M50 62q-2-16 11-20 0 9 7 15z;a c 42 102 3.5;a c 63 102 3.5;n p M45 114q8 7 15 0;c p M116 190v-32q0-28 32-28t32 28v32z;a p M118 92q-22-8-24 16 14 8 24-6zM178 92q20-8 22 16-14 8-22-6z;d c 148 98 33;a p M116 96q0-36 32-36t32 36q-20-2-30-18-10 16-34 18z;a c 138 102 3.5;a c 159 102 3.500;n p M141 114q8 7 15 0",
    "der Onkel": "b p M18 190q2-52 58-58h48q56 6 58 58z;d p M84 110h32v28q-16 14-32 0z;a p M94 142h12l4 28-10 12-10-12z;d p M62 64h76v28q-2 36-38 36T62 92z;b p M66 62q0-42 34-42t34 42z;c r 65 48 70 13 0;a r 44 60 112 12 6;n c 86 88 11;n c 114 88 11;n p M97 88h6;a c 86 88 3.5;a c 114 88 3.5;n p M90 110q10 8 20 0",
    "die Tante": "a p M54 108q-14-82 46-84 60 2 46 84-6 10-16 8V70H70v46q-10 2-16-8z;b p M18 190q2-48 58-54h48q56 6 58 54z;d p M84 108h32v32q-16 14-32 0z;d p M66 66q0-32 34-32t34 32v20q-2 34-34 34T66 86z;a p M63 78q4-46 41-46 33 4 33 42-31 2-41-20-8 20-33 24z;a c 87 84 4;a c 113 84 4;n p M90 102q10 8 20 0;c c 62 104 6;c c 138 104 6;c p M70 136q30 28 60 0l10 3-28 32q-12 8-24 0l-28-32z",
    "das Wochenende": "g wig 100 190;a r 8 48 88 142 10;b r 8 48 88 40 10;d r 18 96 68 82 4;t w 34 62 .95 SA;a r 104 48 88 142 10;b r 104 48 88 40 10;d r 114 96 68 82 4;t w 130 62 .95 SO;c c 52 137 22;b p M124 168q24-44 48 0z;c c 148 122 9;a x 28 36 6 18 2 1 42 0;a x 124 36 6 18 2 1 42 0;/"
  });
  /* Haftanın günleri: aynı takvim, her gün kendi kutusunda. */
  [["der Montag", "MO"], ["der Dienstag", "DI"], ["der Mittwoch", "MI"], ["der Donnerstag", "DO"], ["der Freitag", "FR"], ["der Samstag", "SA"], ["der Sonntag", "SO"]].forEach(([w, ab], i) => {
    const at = (k) => (k < 4 ? [32 + k * 36, 102] : [50 + (k - 4) * 36, 143]);
    const rest = [0, 1, 2, 3, 4, 5, 6].filter((k) => k !== i).map((k) => `M${at(k)[0]} ${at(k)[1]}h27v31h-27z`).join("");
    P[w] = `a r 18 36 164 154 12;b r 18 36 164 52 12;d r 26 94 148 88 5;c p ${rest};g blink;a r ${at(i)[0] - 2} ${at(i)[1] - 2} 31 35 4;/;t w 78 47 1.45 ${ab};a x 54 22 9 28 2 1 84 0`;
  });
  P["die Großmutter"] = "b p M18 190q2-52 58-58h48q56 6 58 58z;d p M84 108h32v28q-16 14-32 0z;a c 100 16 17;a p M54 74q-4-52 46-52t46 52q-2 18-10 26H64q-8-8-10-26z;d p M66 66q0-28 34-30 34 2 34 30v20q-2 34-34 34T66 86z;c p M66 68q4-28 34-34 30 6 34 34-22-2-34-18-12 16-34 18z;n c 86 80 11;n c 114 80 11;n p M97 80h6;a c 86 81 3.5;a c 114 81 3.5;n p M90 103q10 8 20 0;c p M70 134q30 26 60 0l8 6q-38 34-76 0z";
  /* Aynı çizim, başka artikel: renk cinsiyeti kendi anlatır. */
  Object.entries({
    "das Bad": "die Badewanne", "der Vater": "der Mann", "die Mutter": "die Frau", "der Sohn": "das Kind", "der Bruder": "das Kind",
    "die Tochter": "das Mädchen", "die Schwester": "das Mädchen", "der Großvater": "der Lehrer"
  }).forEach(([w, same]) => { P[w] = P[same]; });

  /* Ders → resim. Kelime, dersin konusuna bağlanır. */
  const UNIT = {
    "a0-01": ["der Koffer", "bavul"], "a0-02": ["das Taxi", "taksi"], "a0-03": ["die Tafel", "tahta"],
    "a0-04": ["der Rettungsring", "can simidi"], "a0-05": ["das Wörterbuch", "sözlük"],
    "a1-01": ["der Papagei", "papağan"], "a1-02": ["die Hand", "el"], "a1-03": ["das Sparschwein", "kumbara"],
    "a1-04": ["der Apfel", "elma"], "a1-05": ["das Haus", "ev"], "a1-06": ["die Eisenbahn", "tren"],
    "a1-07": ["der Tee", "çay"], "a1-08": ["die Uhr", "saat"], "a1-09": ["das Fahrrad", "bisiklet"],
    "a1-10": ["der Stammbaum", "soy ağacı"], "a1-11": ["die Straßenbahn", "tramvay"], "a1-12": ["das Foto", "fotoğraf"],
    "b1-01": ["die Burg", "kale"], "b1-02": ["die Brücke", "köprü"],
    "b1-03": ["das Paket", "paket"], "b1-04": ["die Gitarre", "gitar"], "b1-05": ["die Sanduhr", "kum saati"],
    "a2-01": ["der Dinosaurier", "dinozor"], "a2-02": ["die Katze", "kedi"], "a2-03": ["der Regenschirm", "şemsiye"],
    "a2-04": ["die Badewanne", "küvet"], "a2-05": ["das Hochhaus", "gökdelen"], "a2-06": ["der Farbeimer", "boya kovası"],
    "a2-07": ["das Megafon", "megafon"], "a2-08": ["die Haltestelle", "durak"], "a2-09": ["der Blumenstrauß", "çiçek buketi"],
    "a2-10": ["die Landkarte", "harita"]
  };

  /* Alçak çizimlerin üst kenarı. Boya, çizimin zemininden bu çizgiye kadar yükselir (yoksa 12 kabul edilir). */
  const TOP = {"die Brücke": 44, "das Paket": 40, "der Koffer": 28, "das Taxi": 58, "die Tafel": 24, "die Hand": 24, "der Tee": 54, "das Fahrrad": 60, "die Straßenbahn": 32, "die Badewanne": 44, "der Farbeimer": 30, "das Megafon": 32, "der Kopfhörer": 30, "die Karte": 34, "das Buch": 32, "das Bett": 56, "das Sofa": 58, "der Teppich": 96, "die Wand": 30, "die Küche": 40, "das Auto": 60, "der Bus": 34, "die Polizei": 40, "das Mädchen": 34, "der Lehrer": 24, "die Familie": 44, "der Kaffee": 68, "das Brot": 56, "der Käse": 50, "das Fleisch": 30, "der Reis": 38, "die Suppe": 42, "das Radio": 58, "der Computer": 24, "das Bad": 44, "die Tochter": 34, "die Schwester": 34, "der Großvater": 24};

  const cache = {};
  function build(word) {
    if (cache[word]) return cache[word];
    let out = "";
    const el = (tone, tag, at) => (out += `<${tag} class="${tone}" ${at}/>`);
    P[word].split(";").forEach((raw) => {
      const m = raw.trim();
      if (!m) return;
      if (m === "/") { out += "</g>"; return; }
      const a = m.split(/\s+/);
      if (a[0] === "g") { out += `<g class="mv ${a[1]}"${a[2] ? ` style="transform-origin:${a[2]}px ${a[3]}px"` : ""}>`; return; }
      const [tone, kind] = a, v = a.slice(2).map(Number);
      if (kind === "p") el(tone, "path", `d="${m.slice(m.indexOf(" p ") + 3)}"`);
      else if (kind === "r") el(tone, "rect", `x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${v[3]}" rx="${v[4] || 0}"`);
      else if (kind === "c") el(tone, "circle", `cx="${v[0]}" cy="${v[1]}" r="${v[2]}"`);
      else if (kind === "e") el(tone, "ellipse", `cx="${v[0]}" cy="${v[1]}" rx="${v[2]}" ry="${v[3]}"`);
      else if (kind === "w") {
        const ABC = { M: "M0 20V0l7 10 7-10v20", O: "M7 0a7 10 0 1 0 .1 0z", D: "M0 0v20h4q10 0 10-10T4 0z", I: "M4 0v20", F: "M12 0H0v20M0 10h9", R: "M0 20V0h7q6 0 6 5.5T7 11H0M7 11l6 9", S: "M13 3q-3-3-7-3-6 0-6 5t6 5 7 5-6 5-7-2", A: "M0 20L7 0l7 20M3 13h8" };
        [...a[5]].forEach((ch, k) => el(tone, "path", `d="${ABC[ch]}" transform="translate(${v[0] + k * 21 * v[2]} ${v[1]}) scale(${v[2]})"`));
      }
      else if (kind === "x") {
        let d = "";
        for (let r = 0; r < v[5]; r++) for (let c = 0; c < v[4]; c++) d += `M${v[0] + c * v[6]} ${v[1] + r * v[7]}h${v[2]}v${v[3]}h-${v[2]}z`;
        el(tone, "path", `d="${d}"`);
      } else if (kind === "f") {
        const [x, y, r, k] = v; let d = "";
        for (let i = 0; i <= k; i++) { const t = (i / k) * 2 * Math.PI - Math.PI / 2, px = (x + r * 0.62 * Math.cos(t)).toFixed(1), py = (y + r * 0.62 * Math.sin(t)).toFixed(1); d += i ? `A${(r * 0.42).toFixed(1)} ${(r * 0.42).toFixed(1)} 0 1 1 ${px} ${py}` : `M${px} ${py}`; }
        el(tone, "path", `d="${d}z"`);
      }
    });
    return (cache[word] = out);
  }

  /* Boya katmanı: aynı çizimin renklisi, zeminden "level" yüzdesine kadar görünür. */
  let ids = 0;
  const shift = (word, level) => {
    const top = TOP[word] ?? 12;
    /* İlk doğru cevap da görünsün: yarım boya en az beşte birden başlar (çizimlerin alt kenarı dardır). */
    return level <= 0 ? 208 : level >= 100 ? top - 14 : 190 - (0.2 + 0.8 * level / 100) * (190 - top);
  };
  function layer(word, level) {
    const id = "boya" + ++ids;
    return `<clipPath id="${id}"><path class="lvl" d="M-60 5L260 -5V320H-60z" style="transform:translateY(${shift(word, level).toFixed(1)}px)"/></clipPath><g class="paint" clip-path="url(#${id})">${build(word)}</g>`;
  }
  /* paint: 0–100, resmin ne kadarı boyalı. */
  function draw(word, paint = 100, cls = "") {
    if (!P[word]) return "";
    const now = new Date(), clock = word === "die Uhr" ? ` style="--h:${(now.getHours() % 12) * 30 + now.getMinutes() / 2}deg;--m:${now.getMinutes() * 6}deg"` : "";
    const body = paint >= 100 ? `<g class="paint">${build(word)}</g>` : `<g class="ink">${build(word)}</g>${paint > 0 ? layer(word, paint) : ""}`;
    return `<svg${clock} class="pic ${word.slice(0, 3)} ${cls}" viewBox="0 0 200 200" aria-hidden="true" focusable="false" data-word="${word}">${body}</svg>`;
  }
  /* Ekrandaki resmin boyasını yükselt ya da indir. */
  function paint(svg, level) {
    const word = svg.dataset.word;
    if (!svg.querySelector(".lvl")) {
      const from = svg.querySelector(".ink") ? 0 : 100;
      svg.innerHTML = `<g class="ink">${build(word)}</g>${layer(word, from)}`;
      svg.getBoundingClientRect();
    }
    svg.querySelector(".lvl").style.transform = `translateY(${shift(word, level).toFixed(1)}px)`;
  }
  window.PICS = { has: (w) => !!P[w], draw, paint, unit: (id) => UNIT[id] || null, words: Object.keys(P) };
})();
