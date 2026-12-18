/* =======================================================================
   lesson_23.js  —  Doodle Tango vocabulary, Lesson 23  (Genki II)
   Loaded on demand by index.html when the chosen range includes lesson 23.
   Each entry: { id, kana, kanji?, romaji, en, lesson, art? }
     • art present -> plays as a draggable doodle
     • art absent  -> plays as an English text tile (still studiable)
   Safe to edit: fix a reading, tweak a doodle, add a word — keep the shape.
   ===================================================================== */
window.GENKI_LESSONS = window.GENKI_LESSONS || {};
window.GENKI_LESSONS[23] = [
{id:"kutsushita_23",kanji:"靴下",kana:"くつした",romaji:"kutsushita",en:"socks",lesson:23,art:`<path class="s" d="M14 40 L186 40"/>
<path class="s" d="M44 40 L44 112 Q44 132 64 132 L86 132 Q96 132 96 120 Q96 110 84 108 L70 106 L70 40"/>
<path class="s r" d="M44 54 L70 54"/>
<path class="s" d="M120 40 L120 112 Q120 132 140 132 L162 132 Q172 132 172 120 Q172 110 160 108 L146 106 L146 40"/>
<path class="s r" d="M120 54 L146 54"/>
<path class="f" d="M52 32 L62 32 L62 48 L52 48 Z M128 32 L138 32 L138 48 L128 48 Z"/>`},
{id:"fukuro_23",kanji:"袋",kana:"ふくろ",romaji:"fukuro",en:"sack; plastic/paper bag",lesson:23,art:`<path class="s" d="M54 84 L146 84 L156 170 L44 170 Z"/>
<path class="s r" d="M76 84 Q76 46 100 46 Q124 46 124 84"/>
<circle class="s t" cx="82" cy="74" r="12"/>
<path class="s t" d="M108 84 L116 56 L128 60 L120 84"/>
<path class="s" d="M100 30 L100 46 M88 18 L100 30 L112 18"/>`},
{id:"tada_23",kana:"ただ",romaji:"tada",en:"free of charge",lesson:23,art:`<rect class="s" x="40" y="96" width="76" height="66" rx="4"/>
<path class="s" d="M78 96 L78 162 M40 124 L116 124"/>
<path class="s" d="M78 96 Q60 70 66 80 Q72 92 78 96 Q96 70 90 80 Q84 92 78 96"/>
<path class="s t" d="M116 110 L138 92"/>
<polygon class="s" points="132,74 170,74 178,92 170,110 132,110"/>
<circle class="s r" cx="152" cy="92" r="9"/>`},
{id:"yuushoku_23",kanji:"夕食",kana:"ゆうしょく",romaji:"yuushoku",en:"dinner",lesson:23,art:`<rect class="s" x="110" y="24" width="66" height="54"/>
<path class="fr" d="M124 78 Q124 54 143 54 Q162 54 162 78 Z"/>
<path class="s" d="M20 130 L180 130"/>
<path class="s" d="M60 108 Q80 132 100 108 Z"/>
<path class="s" d="M54 108 L106 108"/>
<path class="s t" d="M118 126 L150 100 M124 126 L156 104"/>`},
{id:"basho_23",kanji:"場所",kana:"ばしょ",romaji:"basho",en:"place",lesson:23,art:`<path class="fr" d="M120 110 Q96 80 100 60 Q106 38 128 38 Q150 38 156 60 Q160 80 136 110 L128 126 Z"/>
<circle class="s" cx="128" cy="64" r="10"/>
<ellipse class="s t" cx="128" cy="132" rx="40" ry="10"/>
<circle class="s" cx="50" cy="70" r="12"/>
<path class="s" d="M50 82 L50 136 M50 136 L40 172 M50 136 L60 172 M50 96 L90 84 M50 98 L36 120"/>`},
{id:"kaidan_23",kanji:"階段",kana:"かいだん",romaji:"kaidan",en:"stairs",lesson:23,art:`<polyline class="s" points="20,180 20,156 56,156 56,128 92,128 92,100 128,100 128,72 164,72 164,44 186,44"/>
<circle class="s" cx="104" cy="62" r="10"/>
<path class="s" d="M104 72 L100 100 M100 100 L92 116 L92 128 M100 100 L112 112 L118 100 M102 80 L88 92 M102 80 L116 86"/>
<path class="s r" d="M40 110 L80 70 M66 70 L80 70 L80 84"/>`},
{id:"shougakkou_23",kanji:"小学校",kana:"しょうがっこう",romaji:"shougakkou",en:"elementary school",lesson:23,art:`<path class="s" d="M100 24 L100 50 M100 24 L124 30 L100 36"/>
<path class="s" d="M24 100 L100 50 L176 100 L176 182 L24 182 Z"/>
<circle class="s t" cx="100" cy="82" r="10"/>
<circle class="s" cx="132" cy="122" r="10"/>
<path class="s" d="M132 132 L132 160 M132 160 L124 180 M132 160 L140 180"/>
<rect class="fr" x="134" y="132" width="16" height="20" rx="3"/>`},
{id:"mensetsu_23",kanji:"面接",kana:"めんせつ",romaji:"mensetsu",en:"interview",lesson:23,art:`<path class="s" d="M30 130 L170 130"/>
<circle class="s" cx="48" cy="80" r="12"/>
<path class="s" d="M48 92 L48 130 M48 104 L74 118"/>
<rect class="s t" x="70" y="104" width="18" height="24"/>
<circle class="s" cx="150" cy="80" r="12"/>
<path class="s" d="M150 92 L150 130 M150 104 L130 120"/>
<polygon class="fr" points="150,94 146,100 150,116 154,100"/>`},
{id:"kenkou_23",kanji:"健康",kana:"けんこう",romaji:"kenkou",en:"health",lesson:23,art:`<circle class="s" cx="82" cy="50" r="14"/>
<path class="s" d="M82 64 L82 122 M82 122 L68 170 M82 122 L96 170"/>
<path class="s" d="M82 80 L52 90 L46 64 M82 80 L112 90 L118 64"/>
<path class="fr" d="M146 106 Q146 94 156 96 Q166 94 166 106 Q166 118 156 128 Q146 118 146 106 Z"/>
<path class="s t r" d="M140 84 L134 76 M156 80 L156 70 M172 84 L178 76"/>`},
{id:"risou_23",kanji:"理想",kana:"りそう",romaji:"risou",en:"ideal",lesson:23,art:`<circle class="s" cx="54" cy="120" r="13"/>
<path class="s" d="M54 133 L54 176 M54 146 L40 162 M54 146 L68 162"/>
<circle class="s t" cx="76" cy="96" r="4"/>
<circle class="s t" cx="88" cy="80" r="6"/>
<ellipse class="s" cx="132" cy="52" rx="48" ry="34"/>
<polygon class="fr" points="132,28 138,46 156,46 142,56 148,74 132,64 116,74 122,56 108,46 126,46"/>`},
{id:"rusuban_23",kanji:"留守番",kana:"るすばん",romaji:"rusuban",en:"looking after a house during someone's absence",lesson:23,art:`<polygon class="s" points="30,90 92,40 154,90 154,170 30,170"/>
<rect class="s" x="54" y="104" width="40" height="34"/>
<circle class="s" cx="74" cy="122" r="8"/>
<rect class="s" x="110" y="120" width="26" height="50"/>
<circle class="s" cx="172" cy="120" r="8"/>
<path class="s r" d="M172 128 L172 156 M172 156 L166 176 M172 156 L178 176 M172 136 L184 148"/>`},
{id:"messeeji_23",kana:"メッセージ",romaji:"messeeji",en:"message; text",lesson:23,art:`<rect class="s" x="40" y="50" width="62" height="114" rx="10"/>
<circle class="s t" cx="71" cy="152" r="5"/>
<path class="s" d="M50 64 L92 64 M50 138 L92 138"/>
<path class="s r" d="M110 34 L172 34 Q180 34 180 42 L180 74 Q180 82 172 82 L132 82 L116 96 L120 82 L110 82 Q102 82 102 74 L102 42 Q102 34 110 34 Z"/>
<path class="s t r" d="M114 50 L168 50 M114 64 L152 64"/>`},
{id:"kyuukou_23",kanji:"休講",kana:"きゅうこう",romaji:"kyuukou",en:"class cancellation",lesson:23,art:`<rect class="s" x="30" y="30" width="110" height="70"/>
<path class="s r" d="M60 44 L110 86 M110 44 L60 86"/>
<circle class="s" cx="150" cy="122" r="12"/>
<path class="s" d="M150 134 L150 166 M150 166 L140 184 M150 166 L160 184 M150 142 L132 120 M150 142 L168 120"/>
<path class="s t" d="M30 130 L110 130 M40 130 L40 160 M100 130 L100 160"/>`},
{id:"kaigairyokou_23",kanji:"海外旅行",kana:"かいがいりょこう",romaji:"kaigai ryokou",en:"trip to a foreign country",lesson:23,art:`<path class="s" d="M14 150 Q34 136 54 150 Q74 164 94 150 Q114 136 134 150 Q154 164 174 150"/>
<path class="s t" d="M24 176 Q44 164 64 176 Q84 188 104 176 Q124 164 144 176"/>
<path class="s r" d="M40 96 L150 50 Q166 44 160 56 L60 108 Z M104 74 L88 52 L98 50 L124 66 M88 92 L102 112 L92 114 L76 98"/>
<rect class="s" x="138" y="88" width="40" height="44" rx="5"/>
<path class="s" d="M150 88 L150 80 L166 80 L166 88"/>`},
{id:"bonodori_23",kanji:"盆踊り",kana:"ぼんおどり",romaji:"bon odori",en:"Bon dance (Japanese traditional dance)",lesson:23,art:`<polygon class="s" points="76,110 124,110 116,50 84,50"/>
<path class="s" d="M70 50 L130 50 M84 110 L84 130 M116 110 L116 130"/>
<path class="s t" d="M20 30 Q100 60 180 30"/>
<ellipse class="fr" cx="48" cy="44" rx="8" ry="11"/>
<ellipse class="fr" cx="152" cy="44" rx="8" ry="11"/>
<circle class="s" cx="40" cy="120" r="10"/>
<path class="s" d="M40 130 L40 160 M40 160 L32 182 M40 160 L48 182 M40 138 L24 122 M40 138 L58 128"/>
<circle class="s" cx="160" cy="120" r="10"/>
<path class="s" d="M160 130 L160 160 M160 160 L152 182 M160 160 L168 182 M160 138 L142 128 M160 138 L176 122"/>`},
{id:"omoide_23",kanji:"思い出",kana:"おもいで",romaji:"omoide",en:"memory",lesson:23,art:`<rect class="s" x="104" y="30" width="76" height="58" rx="3"/>
<circle class="s t" cx="128" cy="54" r="7"/>
<circle class="s t" cx="154" cy="54" r="7"/>
<path class="fr" d="M134 72 Q134 66 141 67 Q148 66 148 72 Q148 78 141 84 Q134 78 134 72 Z"/>
<circle class="s" cx="60" cy="110" r="14"/>
<path class="s" d="M60 124 L60 170 M60 136 L84 124 M60 136 L40 150"/>
<path class="s t" d="M84 104 L94 96 M86 116 L98 112"/>`},
{id:"shakai_23",kanji:"社会",kana:"しゃかい",romaji:"shakai",en:"society",lesson:23,art:`<circle class="s" cx="100" cy="44" r="12"/>
<circle class="s" cx="44" cy="90" r="12"/>
<circle class="s" cx="156" cy="90" r="12"/>
<circle class="s" cx="66" cy="154" r="12"/>
<circle class="s" cx="134" cy="154" r="12"/>
<circle class="fr" cx="100" cy="104" r="10"/>
<path class="s t r" d="M100 56 L100 94 M56 92 L90 102 M144 92 L110 102 M74 144 L94 112 M126 144 L106 112 M54 98 L62 142 M146 98 L138 142 M110 46 L146 82 M90 46 L54 82 M78 154 L122 154"/>`},
{id:"kekka_23",kanji:"結果",kana:"けっか",romaji:"kekka",en:"result",lesson:23,art:`<path class="s" d="M30 30 L30 170 L176 170"/>
<rect class="s" x="46" y="120" width="26" height="50"/>
<rect class="s" x="86" y="92" width="26" height="78"/>
<rect class="fr" x="126" y="54" width="26" height="116"/>
<path class="s r" d="M128 36 L138 46 L158 22"/>`},
{id:"chousa_23",kanji:"調査",kana:"ちょうさ",romaji:"chousa",en:"survey",lesson:23,art:`<circle class="s" cx="54" cy="56" r="13"/>
<path class="s" d="M54 69 L54 128 M54 128 L42 172 M54 128 L66 172 M54 86 L96 96 M54 88 L40 112"/>
<circle class="s r" cx="116" cy="86" r="20"/>
<path class="s r" d="M102 100 L92 112"/>
<rect class="s" x="122" y="124" width="52" height="58" rx="3"/>
<path class="s t" d="M132 140 L138 146 L148 134 M132 162 L138 168 L148 156 M154 142 L166 142 M154 164 L166 164"/>`},
{id:"mazui_23",kana:"まずい",romaji:"mazui",en:"(food is) terrible",lesson:23,art:`<circle class="s" cx="70" cy="70" r="34"/>
<path class="s" d="M54 60 L64 64 M86 60 L76 64"/>
<path class="s" d="M52 88 Q58 80 64 88 Q70 96 76 88 Q82 80 88 88"/>
<path class="s" d="M100 150 Q130 190 160 150 Z"/>
<path class="s t" d="M150 120 L176 150 M158 116 L182 144"/>
<path class="s r" d="M116 138 Q108 126 116 114 Q124 102 116 90 M140 138 Q132 126 140 114 Q148 102 140 90"/>`},
{id:"kawaisou_23",kana:"かわいそう",romaji:"kawaisou",en:"pitiful; feel sorry for; poor thing",lesson:23,art:`<path class="s t" d="M30 20 L24 40 M70 16 L64 36 M120 20 L114 40 M164 18 L158 38"/>
<ellipse class="s" cx="96" cy="150" rx="40" ry="18"/>
<circle class="s" cx="140" cy="124" r="16"/>
<path class="s" d="M130 112 L124 132 M150 112 L156 132"/>
<path class="fr" d="M138 130 Q134 138 138 142 Q142 138 138 130 Z"/>
<path class="s" d="M66 150 L58 176 M126 150 L134 176"/>
<path class="s r" d="M30 88 Q60 56 90 88 M60 72 L60 112"/>`},
{id:"amegayamu_23",kanji:"雨がやむ",kana:"あめがやむ",romaji:"ame ga yamu",en:"the rain stops",lesson:23,art:`<path class="s" d="M40 90 Q30 66 54 62 Q60 40 86 46 Q104 30 122 50 Q146 48 140 76 Q150 92 128 94 L48 94 Q34 94 40 90 Z"/>
<circle class="fr" cx="150" cy="60" r="18"/>
<path class="s t r" d="M150 30 L150 20 M174 40 L182 32 M180 64 L190 64 M174 84 L182 92"/>
<path class="s t" d="M60 110 L56 122 M100 110 L96 122"/>
<circle class="s" cx="96" cy="140" r="10"/>
<path class="s" d="M96 150 L96 176 M96 158 L76 148 M96 158 L116 148 M116 148 L120 186"/>`},
{id:"chigau_23",kanji:"違う",kana:"ちがう",romaji:"chigau",en:"to be different; to be wrong",lesson:23,art:`<circle class="s" cx="88" cy="64" r="22"/>
<path class="s" d="M80 60 L82 60 M96 60 L98 60 M80 76 L96 76"/>
<path class="s" d="M88 86 L88 150 M88 150 L74 182 M88 150 L102 182 M88 104 L66 126"/>
<path class="s" d="M88 104 L110 92 L110 72"/>
<ellipse class="s" cx="110" cy="64" rx="5" ry="10"/>
<path class="s r" d="M124 52 Q132 64 124 76 M136 46 Q146 64 136 82"/>`},
{id:"nakunaru_23",kana:"なくなる",romaji:"nakunaru",en:"to be lost; to disappear",lesson:23,art:`<circle class="s" cx="64" cy="54" r="14"/>
<path class="s" d="M64 68 L64 126 M64 126 L52 172 M64 126 L76 172 M64 84 L40 64 M64 84 L88 64"/>
<rect class="s" x="110" y="96" width="64" height="44" rx="4"/>
<path class="s" d="M110 110 L174 110"/>
<path class="s t r" d="M126 40 L140 40 M150 40 L160 40 M162 48 L162 60 M162 70 L162 80 M126 84 L140 84 M150 84 L160 84 M124 48 L124 60 M124 70 L124 80"/>`},
{id:"inakunaru_23",kana:"いなくなる",romaji:"inakunaru",en:"(someone) is gone; to disappear",lesson:23,art:`<rect class="s" x="24" y="40" width="50" height="130"/>
<circle class="s t" cx="64" cy="108" r="4"/>
<ellipse class="s" cx="120" cy="162" rx="44" ry="12"/>
<path class="s t" d="M100 130 Q120 118 140 130"/>
<ellipse class="fr" cx="90" cy="120" rx="5" ry="7"/>
<ellipse class="fr" cx="78" cy="94" rx="5" ry="7"/>
<ellipse class="fr" cx="88" cy="66" rx="5" ry="7"/>
<path class="s" d="M150 50 L150 100 M142 100 L158 100 M150 100 Q164 116 150 126"/>`},
{id:"osewaninaru_23",kanji:"お世話になる",kana:"おせわになる",romaji:"osewa ni naru",en:"to be in someone's care",lesson:23,art:`<path class="s" d="M128 92 L156 64 L184 92 Z"/>
<rect class="s" x="132" y="92" width="48" height="56"/>
<rect class="s t" x="150" y="118" width="12" height="30"/>
<circle class="s" cx="80" cy="84" r="11"/>
<path class="s" d="M70 92 L50 122 M50 122 L44 162 M50 122 L60 162 M64 102 L76 120"/>
<path class="fr" d="M106 74 Q92 62 98 54 Q104 48 106 58 Q108 48 114 54 Q120 62 106 74 Z"/>`},
{id:"onakaokowasu_23",kana:"おなかをこわす",romaji:"onaka o kowasu",en:"to have a stomachache",lesson:23,art:`<circle class="s" cx="100" cy="46" r="14"/>
<path class="s" d="M100 60 L100 122 M100 122 L84 168 M100 122 L116 168"/>
<path class="s" d="M100 78 L80 98 L96 106 M100 78 L120 98 L104 106"/>
<polyline class="s r" points="82,112 90,104 98,114 106,104 114,114 120,106"/>
<path class="s t" d="M130 34 Q138 46 130 52 Q122 46 130 34 Z"/>
<path class="s t" d="M92 50 L96 48 M104 48 L108 50 M94 56 Q100 52 106 56"/>`},
{id:"kiniiru_23",kanji:"気に入る",kana:"きにいる",romaji:"ki ni iru",en:"to find something agreeable",lesson:23,art:`<circle class="s" cx="70" cy="60" r="13"/>
<path class="s t" d="M64 62 Q70 68 76 62"/>
<path class="s" d="M70 73 L70 126 M70 126 L58 168 M70 126 L82 168 M70 90 L112 104 M70 92 L54 114"/>
<path class="s" d="M112 92 L124 84 L140 84 L152 92 L146 104 L146 140 L118 140 L118 104 Z"/>
<path class="fr" d="M134 66 Q118 52 126 44 Q132 38 134 48 Q136 38 142 44 Q150 52 134 66 Z"/>`},
{id:"waruguchioiu_23",kanji:"悪口を言う",kana:"わるぐちをいう",romaji:"waruguchi o iu",en:"to talk behind someone's back",lesson:23,art:`<circle class="s" cx="40" cy="70" r="12"/>
<circle class="s" cx="76" cy="70" r="12"/>
<path class="s" d="M40 82 L40 140 M76 82 L76 140 M40 96 L62 72 M76 96 L60 110"/>
<polygon class="s r" points="44,20 60,34 70,18 78,36 96,30 88,46 104,52 84,56 60,54 40,46 30,32"/>
<circle class="s" cx="160" cy="70" r="12"/>
<path class="s" d="M160 82 L160 140 M160 140 L150 176 M160 140 L170 176 M160 96 L146 118 M160 96 L174 118"/>`},
{id:"kotaeru_23",kanji:"答える",kana:"こたえる",romaji:"kotaeru",en:"to answer",lesson:23,art:`<circle class="s" cx="70" cy="80" r="13"/>
<path class="s" d="M70 93 L70 148 M70 148 L58 184 M70 148 L82 184 M70 106 L52 128"/>
<path class="s r" d="M70 104 L88 66 L92 40"/>
<circle class="fr" cx="93" cy="34" r="6"/>
<path class="s" d="M106 84 L176 84 L176 120 L134 120 L118 134 L120 120 L106 120 Z"/>
<path class="s t" d="M118 96 L164 96 M118 108 L150 108"/>`},
{id:"hanareru_23",kanji:"離れる",kana:"はなれる",romaji:"hanareru",en:"(something/someone) separates; parts from",lesson:23,art:`<circle class="s" cx="52" cy="70" r="12"/>
<circle class="s" cx="148" cy="70" r="12"/>
<path class="s" d="M52 82 L52 136 M52 136 L40 176 M52 136 L64 176 M52 98 L70 112"/>
<path class="s" d="M148 82 L148 136 M148 136 L136 176 M148 136 L160 176 M148 98 L130 112"/>
<path class="s r" d="M36 34 L14 34 M24 26 L14 34 L24 42 M164 34 L186 34 M176 26 L186 34 L176 42"/>
<path class="s t r" d="M82 120 L94 108 M106 108 L118 120"/>`},
{id:"gakkarisuru_23",kana:"がっかりする",romaji:"gakkari suru",en:"to be disappointed",lesson:23,art:`<circle class="s" cx="86" cy="92" r="13"/>
<path class="s" d="M94 104 Q104 124 100 150 M100 150 L92 184 M100 150 L112 184"/>
<path class="s" d="M98 114 L86 144 M100 116 L112 144"/>
<path class="s t" d="M80 98 Q86 94 92 98"/>
<path class="s r" d="M150 40 L150 100 M138 88 L150 100 L162 88"/>
<rect class="s t" x="134" y="150" width="38" height="28"/>
<path class="s t r" d="M140 158 L166 172 M166 158 L140 172"/>`},
{id:"gamansuru_23",kanji:"我慢する",kana:"がまんする",romaji:"gaman suru",en:"to be tolerant/patient",lesson:23,art:`<circle class="s" cx="64" cy="70" r="14"/>
<path class="s r" d="M56 76 L72 76"/>
<path class="s" d="M64 84 L64 140 M64 140 L52 180 M64 140 L76 180 M64 98 L46 120 M64 98 L82 120"/>
<circle class="f" cx="46" cy="122" r="5"/>
<circle class="f" cx="82" cy="122" r="5"/>
<rect class="s" x="122" y="110" width="50" height="30"/>
<path class="s t" d="M130 110 L130 92 M147 110 L147 92 M164 110 L164 92 M114 140 L180 140"/>`},
{id:"doujousuru_23",kanji:"同情する",kana:"どうじょうする",romaji:"doujou suru",en:"to sympathize",lesson:23,art:`<circle class="s" cx="60" cy="66" r="13"/>
<path class="s" d="M60 79 L60 136 M60 136 L48 176 M60 136 L72 176 M60 94 L108 92"/>
<circle class="s" cx="130" cy="80" r="13"/>
<path class="s" d="M130 93 Q134 120 130 140 M130 140 L120 176 M130 140 L142 176 M130 104 L116 124 M130 104 L144 124"/>
<path class="fr" d="M124 84 Q120 94 124 98 Q128 94 124 84 Z"/>
<path class="fr" d="M138 90 Q134 100 138 104 Q142 100 138 90 Z"/>`},
{id:"kaoosuru_23",kanji:"〜顔をする",kana:"〜かおをする",romaji:"kao o suru",en:"to look ... (facial expression)",lesson:23,art:`<circle class="s" cx="100" cy="100" r="62"/>
<path class="s" d="M68 76 L88 84 M132 76 L112 84"/>
<circle class="f" cx="80" cy="96" r="5"/>
<circle class="f" cx="120" cy="96" r="5"/>
<path class="s r" d="M76 136 Q100 116 124 136"/>
<path class="fr" d="M122 106 Q116 118 122 124 Q128 118 122 106 Z"/>`},
{id:"kanningusuru_23",kana:"カンニングする",romaji:"kanningu suru",en:"to cheat in an exam",lesson:23,art:`<rect class="s" x="22" y="120" width="66" height="10"/>
<rect class="s" x="112" y="120" width="66" height="10"/>
<circle class="s" cx="56" cy="84" r="14"/>
<circle class="s" cx="146" cy="84" r="14"/>
<path class="s" d="M56 98 L56 120 M146 98 L146 120 M40 114 L56 104 M132 114 L146 104"/>
<path class="s t r" d="M64 82 L132 116"/>
<circle class="fr" cx="64" cy="80" r="4"/>
<rect class="s t" x="122" y="108" width="34" height="10"/>`},
{id:"chekkusuru_23",kana:"チェックする",romaji:"chekku suru",en:"to check",lesson:23,art:`<rect class="s" x="50" y="34" width="100" height="140" rx="6"/>
<rect class="s" x="80" y="24" width="40" height="18" rx="4"/>
<polyline class="s r" points="62,74 72,86 90,62"/>
<polyline class="s r" points="62,114 72,126 90,102"/>
<path class="s t" d="M100 74 L136 74 M100 114 L136 114 M100 152 L136 152"/>
<rect class="s t" x="62" y="142" width="20" height="20"/>`},
{id:"sewaosuru_23",kanji:"世話をする",kana:"せわをする",romaji:"sewa o suru",en:"to take care of ...",lesson:23,art:`<circle class="s" cx="56" cy="58" r="13"/>
<path class="s" d="M56 71 L56 126 M56 126 L44 170 M56 126 L68 170 M56 86 L92 90"/>
<polygon class="s" points="88,82 116,82 116,104 92,104"/>
<path class="s" d="M116 88 L134 78"/>
<path class="s t r" d="M136 86 L140 100 M144 84 L150 98 M128 92 L132 104"/>
<path class="s" d="M140 160 L140 116 M140 132 Q124 122 128 112 M140 126 Q156 116 152 108"/>
<polygon class="s" points="122,160 158,160 152,182 128,182"/>`},
{id:"yuushousuru_23",kanji:"優勝する",kana:"ゆうしょうする",romaji:"yuushou suru",en:"to win a championship",lesson:23,art:`<rect class="s" x="70" y="120" width="60" height="62"/>
<rect class="s" x="20" y="146" width="50" height="36"/>
<rect class="s" x="130" y="156" width="50" height="26"/>
<circle class="s" cx="100" cy="60" r="12"/>
<path class="s" d="M100 72 L100 102 M100 102 L90 120 M100 102 L110 120 M100 80 L80 60 M100 80 L120 60"/>
<path class="fr" d="M66 26 L94 26 Q94 46 80 50 Q66 46 66 26 Z"/>
<path class="s r" d="M80 50 L80 58 M72 60 L88 60 M80 58 L80 60"/>`},
{id:"modottekuru_23",kanji:"戻ってくる",kana:"もどってくる",romaji:"modotte kuru",en:"(something/someone) comes back",lesson:23,art:`<path class="s" d="M24 100 L54 70 L84 100 Z"/>
<rect class="s" x="30" y="100" width="48" height="50"/>
<circle class="s" cx="150" cy="82" r="12"/>
<path class="s" d="M150 94 L150 140 M150 140 L138 176 M150 140 L162 176 M150 106 L134 122 M150 106 L166 120"/>
<path class="s r" d="M110 160 L110 60 Q110 34 132 34 Q154 34 154 52"/>
<path class="s r" d="M100 148 L110 162 L120 148"/>`},
{id:"sonna_23",kana:"そんな〜",romaji:"sonna",en:"such ...; that kind of ...",lesson:23,art:`<circle class="s" cx="50" cy="70" r="13"/>
<path class="s" d="M50 83 L50 136 M50 136 L38 176 M50 136 L62 176 M50 96 L32 70 M50 96 L68 70"/>
<circle class="s" cx="150" cy="70" r="13"/>
<path class="s" d="M150 83 L150 136 M150 136 L138 176 M150 136 L162 176 M150 96 L132 108"/>
<path class="s r" d="M150 96 L168 82"/>
<polygon class="fr" points="168,58 174,72 188,74 178,84 182,98 168,90 156,98 160,84 150,74 164,72"/>
<path class="s t" d="M84 70 L110 70 M90 82 L108 92 M90 58 L108 48"/>`},
{id:"tameni_23",kana:"〜ために",romaji:"tame ni",en:"for ...; for the sake of ...",lesson:23,art:`<rect class="s" x="20" y="130" width="90" height="10"/>
<circle class="s" cx="50" cy="96" r="12"/>
<path class="s" d="M50 108 L56 130 M54 116 L80 126"/>
<rect class="s t" x="76" y="118" width="26" height="12"/>
<circle class="s t" cx="96" cy="76" r="5"/>
<circle class="s" cx="140" cy="54" r="36"/>
<path class="s" d="M128 78 L128 32"/>
<path class="fr" d="M128 32 L158 42 L128 52 Z"/>`},
{id:"monosugoku_23",kana:"ものすごく",romaji:"monosugoku",en:"extremely",lesson:23,art:`<polygon class="fr" points="100,14 114,46 150,34 132,64 166,80 130,90 144,124 110,104 100,138 90,104 56,124 70,90 34,80 68,64 50,34 86,46"/>
<circle class="s" cx="100" cy="152" r="11"/>
<path class="s" d="M100 163 L100 188 M100 170 L76 146 M100 170 L124 146"/>
<path class="s t" d="M60 150 L44 144 M140 150 L156 144"/>`},
{id:"sorosoro_23",kana:"そろそろ",romaji:"sorosoro",en:"it is about time to ...",lesson:23,art:`<circle class="s" cx="60" cy="64" r="13"/>
<path class="s" d="M60 77 L60 132 M60 132 L48 176 M60 132 L72 176 M60 94 L84 108 L74 90"/>
<circle class="s" cx="140" cy="70" r="38"/>
<path class="s r" d="M140 70 L140 44 M140 70 L160 82"/>
<circle class="f" cx="140" cy="70" r="4"/>
<rect class="s t" x="126" y="144" width="38" height="40"/>`},
{id:"saigoni_23",kanji:"最後に",kana:"さいごに",romaji:"saigo ni",en:"finally",lesson:23,art:`<circle class="s" cx="40" cy="100" r="12"/>
<circle class="s" cx="78" cy="100" r="12"/>
<circle class="s" cx="116" cy="100" r="12"/>
<circle class="fr" cx="160" cy="100" r="12"/>
<path class="s" d="M40 112 L40 150 M78 112 L78 150 M116 112 L116 150 M160 112 L160 150"/>
<path class="s r" d="M160 40 L160 74 M150 64 L160 76 L170 64"/>
<path class="s t" d="M20 150 L180 150"/>`},
{id:"genkidene_23",kanji:"元気でね",kana:"げんきでね",romaji:"genki de ne",en:"Take care of yourself.",lesson:23,art:`<circle class="s" cx="54" cy="68" r="13"/>
<path class="s" d="M54 81 L54 136 M54 136 L42 176 M54 136 L66 176 M54 96 L38 118"/>
<path class="s r" d="M54 96 L74 70 L78 46"/>
<path class="s t r" d="M88 44 Q94 52 88 60 M98 40 Q106 52 98 64"/>
<circle class="s" cx="148" cy="74" r="12"/>
<path class="s" d="M148 86 L152 136 M152 136 L136 174 M152 136 L166 174 M150 100 L172 120"/>
<rect class="s" x="164" y="120" width="22" height="28" rx="3"/>`},
{id:"sousou_23",kana:"そうそう",romaji:"sousou",en:"You are right.",lesson:23,art:`<circle class="s" cx="56" cy="80" r="13"/>
<path class="s" d="M56 93 L56 146 M56 146 L44 182 M56 146 L68 182 M56 108 L78 124 M56 108 L38 124"/>
<path class="s" d="M70 26 L118 26 L118 56 L90 56 L78 68 L80 56 L70 56 Z"/>
<circle class="s" cx="148" cy="80" r="13"/>
<path class="s" d="M148 93 L148 146 M148 146 L136 182 M148 146 L160 182 M148 108 L130 124 M148 108 L166 124"/>
<path class="s r" d="M130 56 Q148 46 166 56 M134 46 Q148 38 162 46"/>`}
];
