/* =======================================================================
   lesson_21.js  —  Doodle Tango vocabulary, Lesson 21  (Genki II)
   Loaded on demand by index.html when the chosen range includes lesson 21.
   Each entry: { id, kana, kanji?, romaji, en, lesson, art? }
     • art present -> plays as a draggable doodle
     • art absent  -> plays as an English text tile (still studiable)
   Safe to edit: fix a reading, tweak a doodle, add a word — keep the shape.
   ===================================================================== */
window.GENKI_LESSONS = window.GENKI_LESSONS || {};
window.GENKI_LESSONS[21] = [
{id:"chikan_21",kana:"ちかん",romaji:"chikan",en:"groper; pervert",lesson:21,art:`<path class="s" d="M20 26 L180 26"/>
<path class="s t" d="M130 26 L130 44"/>
<circle class="s t" cx="130" cy="52" r="8"/>
<circle class="s" cx="130" cy="86" r="12"/>
<path class="s" d="M130 98 L130 146 L120 180 M130 146 L140 180 M130 108 L130 60 M130 108 L150 124"/>
<path class="f" d="M46 70 Q46 52 66 52 Q86 52 86 70 Z"/>
<path class="s" d="M66 82 L62 136 L54 180 M62 136 L74 180"/>
<path class="s r" d="M66 100 L100 114 M100 114 L108 108 M100 114 L110 116"/>
<path class="s t r" d="M150 70 L160 62 M152 82 L166 80"/>`},
{id:"dorobou_21",kanji:"泥棒",kana:"どろぼう",romaji:"dorobou",en:"thief; burglar",lesson:21,art:`<circle class="s" cx="96" cy="58" r="14"/>
<path class="fr" d="M80 52 L112 52 L112 60 L80 60 Z"/>
<path class="s" d="M96 72 L92 124 M92 124 L72 160 M92 124 L114 156 M94 86 L70 104 M94 86 L124 80"/>
<path class="s" d="M124 80 L130 66"/>
<path class="s" d="M128 66 Q156 56 158 92 Q160 116 136 114 Q116 110 122 86 Z"/>
<path class="s t" d="M40 160 L60 160 M150 160 L170 160"/>`},
{id:"hannin_21",kanji:"犯人",kana:"はんにん",romaji:"hannin",en:"criminal",lesson:21,art:`<circle class="s" cx="100" cy="52" r="14"/>
<path class="s" d="M100 66 L100 124 M100 124 L84 164 M100 124 L116 164"/>
<path class="s" d="M100 80 L84 106 L96 112 M100 80 L116 106 L104 112"/>
<circle class="s r" cx="92" cy="114" r="7"/>
<circle class="s r" cx="108" cy="114" r="7"/>
<path class="s t" d="M40 30 L40 170 M60 30 L60 170 M140 30 L140 170 M160 30 L160 170"/>`},
{id:"douryou_21",kanji:"同僚",kana:"どうりょう",romaji:"douryou",en:"colleague",lesson:21,art:`<circle class="s" cx="66" cy="50" r="13"/>
<circle class="s" cx="134" cy="50" r="13"/>
<path class="s" d="M66 63 L66 124 M66 124 L54 166 M66 124 L78 166 M66 80 L100 96"/>
<path class="s" d="M134 63 L134 124 M134 124 L122 166 M134 124 L146 166 M134 80 L100 96"/>
<path class="fr" d="M66 64 L61 70 L66 90 L71 70 Z"/>
<path class="fr" d="M134 64 L129 70 L134 90 L139 70 Z"/>
<path class="s t" d="M30 176 L170 176"/>`},
{id:"kaigi_21",kanji:"会議",kana:"かいぎ",romaji:"kaigi",en:"business meeting; conference",lesson:21,art:`<ellipse class="s" cx="100" cy="124" rx="64" ry="22"/>
<circle class="s" cx="46" cy="88" r="12"/>
<circle class="s" cx="100" cy="80" r="12"/>
<circle class="s" cx="154" cy="88" r="12"/>
<rect class="s r" x="62" y="20" width="76" height="40" rx="3"/>
<polyline class="s t r" points="70,52 88,40 104,46 128,28"/>
<path class="s t" d="M80 124 L96 124 M110 120 L124 128"/>`},
{id:"supiichi_21",kana:"スピーチ",romaji:"supiichi",en:"speech",lesson:21,art:`<circle class="s" cx="100" cy="48" r="13"/>
<path class="s" d="M100 61 L100 104 M100 76 L80 94 M100 76 L120 66"/>
<path class="s" d="M70 104 L130 104 L122 172 L78 172 Z"/>
<path class="s t" d="M120 66 L120 58"/>
<circle class="fr" cx="120" cy="54" r="5"/>
<path class="s r" d="M140 40 Q150 50 140 60 M154 32 Q170 50 154 68"/>`},
{id:"ka_21",kanji:"蚊",kana:"か",romaji:"ka",en:"mosquito",lesson:21,art:`<ellipse class="s" cx="104" cy="96" rx="34" ry="10"/>
<circle class="s" cx="62" cy="92" r="9"/>
<path class="s t" d="M96 88 Q84 54 108 50 Q116 70 104 88 M112 88 Q130 56 148 66 Q140 84 116 90"/>
<path class="s t" d="M90 104 L74 136 M104 106 L100 142 M118 104 L132 138"/>
<path class="s r" d="M54 96 L22 116"/>
<path class="s t r" d="M30 150 Q40 140 50 150"/>`},
{id:"gasorin_21",kana:"ガソリン",romaji:"gasorin",en:"gasoline",lesson:21,art:`<rect class="s" x="60" y="50" width="60" height="120" rx="6"/>
<rect class="s t" x="72" y="64" width="36" height="24"/>
<path class="s" d="M120 80 L146 80 L146 140"/>
<path class="s" d="M140 140 L156 140 L156 150 L140 150 Z"/>
<path class="fr" d="M150 162 Q144 174 150 180 Q156 174 150 162 Z"/>
<path class="s t" d="M40 170 L170 170"/>`},
{id:"posutaa_21",kana:"ポスター",romaji:"posutaa",en:"poster",lesson:21,art:`<rect class="s" x="56" y="30" width="88" height="120"/>
<circle class="s t" cx="100" cy="68" r="16"/>
<path class="s t" d="M66 136 L90 104 L106 120 L118 108 L134 136"/>
<path class="fr" d="M48 22 L64 22 L64 38 L48 38 Z"/>
<path class="fr" d="M136 22 L152 22 L152 38 L136 38 Z"/>
<path class="s t" d="M20 176 L180 176"/>`},
{id:"monku_21",kanji:"文句",kana:"もんく",romaji:"monku",en:"complaint",lesson:21,art:`<circle class="s" cx="56" cy="104" r="13"/>
<path class="s" d="M56 117 L56 160 M56 160 L44 186 M56 160 L68 186 M56 130 L76 118"/>
<path class="s r" d="M80 30 L170 30 L170 80 L110 80 L94 96 L98 80 L80 80 Z"/>
<polyline class="s t r" points="92,56 104,44 116,64 128,42 140,62 152,46"/>
<circle class="s" cx="150" cy="124" r="11"/>
<path class="s" d="M150 135 L146 176 M146 150 L132 140 M146 150 L162 144"/>`},
{id:"rusu_21",kanji:"留守",kana:"るす",romaji:"rusu",en:"absence; not at home",lesson:21,art:`<path class="s" d="M30 90 L80 50 L130 90"/>
<path class="s" d="M40 82 L40 160 L120 160 L120 82"/>
<rect class="s" x="66" y="112" width="28" height="48"/>
<rect class="fr" x="84" y="128" width="12" height="10"/>
<circle class="s t" cx="160" cy="104" r="9"/>
<path class="s t" d="M160 113 L160 140 M160 140 L152 162 M160 140 L170 160 M160 122 L174 132"/>
<rect class="s t r" x="170" y="132" width="16" height="12"/>`},
{id:"keisatsu_21",kanji:"警察",kana:"けいさつ",romaji:"keisatsu",en:"police; police station",lesson:21,art:`<path class="s" d="M30 130 L46 100 L130 100 L150 120 L172 124 L172 148 L30 148 Z"/>
<circle class="s" cx="60" cy="152" r="12"/>
<circle class="s" cx="144" cy="152" r="12"/>
<rect class="fr" x="80" y="84" width="22" height="16"/>
<path class="s t r" d="M74 74 L66 64 M91 70 L91 56 M108 74 L116 64"/>
<path class="s t" d="M60 106 L100 106 L100 124 L52 124"/>`},
{id:"seifu_21",kanji:"政府",kana:"せいふ",romaji:"seifu",en:"government",lesson:21,art:`<path class="s" d="M30 80 L100 40 L170 80 Z"/>
<path class="s" d="M44 86 L44 150 M72 86 L72 150 M100 86 L100 150 M128 86 L128 150 M156 86 L156 150"/>
<path class="s" d="M26 156 L174 156 L174 168 L26 168 Z"/>
<path class="s t" d="M100 40 L100 14"/>
<path class="fr" d="M100 14 L128 20 L100 28 Z"/>`},
{id:"jugyouryou_21",kanji:"授業料",kana:"じゅぎょうりょう",romaji:"jugyouryou",en:"tuition",lesson:21,art:`<path class="s" d="M40 60 L100 36 L160 60 L100 84 Z"/>
<path class="s" d="M66 72 L66 98 Q100 114 134 98 L134 72"/>
<path class="s t" d="M160 60 L160 92"/>
<ellipse class="fr" cx="100" cy="166" rx="30" ry="8"/>
<ellipse class="s r" cx="100" cy="150" rx="30" ry="8"/>
<ellipse class="s r" cx="100" cy="134" rx="30" ry="8"/>
<path class="s t r" d="M70 134 L70 166 M130 134 L130 166"/>`},
{id:"koujou_21",kanji:"工場",kana:"こうじょう",romaji:"koujou",en:"factory",lesson:21,art:`<path class="s" d="M24 170 L24 110 L60 86 L60 110 L96 86 L96 110 L132 86 L132 170 Z"/>
<rect class="s" x="142" y="60" width="20" height="110"/>
<path class="s t" d="M16 170 L184 170"/>
<rect class="s t" x="40" y="132" width="16" height="16"/>
<rect class="s t" x="80" y="132" width="16" height="16"/>
<path class="s r" d="M152 52 Q140 40 154 30 Q168 20 156 10"/>
<circle class="fr" cx="170" cy="34" r="6"/>`},
{id:"kankyou_21",kanji:"環境",kana:"かんきょう",romaji:"kankyou",en:"environment",lesson:21,art:`<circle class="s" cx="100" cy="100" r="50"/>
<ellipse class="s t" cx="100" cy="100" rx="78" ry="20"/>
<path class="s t" d="M70 80 Q90 70 96 90 Q106 108 84 120 M118 70 Q136 84 128 110"/>
<path class="fr" d="M140 170 Q140 136 176 130 Q178 166 140 170 Z"/>
<path class="s r" d="M140 170 L160 148"/>`},
{id:"shuuden_21",kanji:"終電",kana:"しゅうでん",romaji:"shuuden",en:"last train (of the day)",lesson:21,art:`<rect class="s" x="20" y="100" width="100" height="50" rx="10"/>
<rect class="s t" x="34" y="112" width="22" height="16"/>
<rect class="s t" x="68" y="112" width="22" height="16"/>
<path class="s t" d="M10 160 L130 160"/>
<circle class="s" cx="160" cy="102" r="10"/>
<path class="s" d="M158 112 L150 140 M150 140 L136 160 M150 140 L164 162 M156 122 L138 116 M156 122 L176 128"/>
<path class="fr" d="M150 20 Q130 40 150 60 Q120 60 122 40 Q124 22 150 20 Z"/>`},
{id:"koto_21",kanji:"事",kana:"こと",romaji:"koto",en:"things; matters",lesson:21,art:`<circle class="s" cx="60" cy="130" r="14"/>
<path class="s" d="M60 144 L60 186 M60 154 L76 140 L72 128"/>
<circle class="s t" cx="84" cy="104" r="5"/>
<circle class="s t" cx="98" cy="86" r="8"/>
<path class="s" d="M100 70 Q90 26 136 26 Q186 26 178 60 Q170 84 120 78 Q104 78 100 70 Z"/>
<circle class="fr" cx="124" cy="50" r="8"/>
<rect class="s t" x="144" y="42" width="16" height="16"/>`},
{id:"mukashi_21",kanji:"昔",kana:"むかし",romaji:"mukashi",en:"old days; past",lesson:21,art:`<circle class="s" cx="100" cy="100" r="56"/>
<path class="s" d="M100 100 L100 62 M100 100 L126 112"/>
<circle class="f" cx="100" cy="100" r="5"/>
<path class="s r" d="M150 54 Q118 20 74 34"/>
<path class="s r" d="M86 22 L72 34 L88 44"/>
<path class="s t" d="M100 48 L100 56 M100 144 L100 152 M48 100 L56 100 M144 100 L152 100"/>`},
{id:"tooi_21",kanji:"遠い",kana:"とおい",romaji:"tooi",en:"far (away)",lesson:21,art:`<circle class="s" cx="40" cy="104" r="12"/>
<path class="s" d="M40 116 L40 156 M40 156 L30 182 M40 156 L50 182 M40 126 L70 112"/>
<path class="s t" d="M10 160 L190 160"/>
<path class="s t r" d="M74 150 L98 146 M110 144 L130 142 M142 140 L158 138"/>
<path class="s" d="M164 132 L174 122 L184 132 L184 144 L164 144 Z"/>
<path class="fr" d="M170 122 L174 116 L178 122 Z"/>`},
{id:"hidoi_21",kana:"ひどい",romaji:"hidoi",en:"awful",lesson:21,art:`<path class="s" d="M40 60 Q40 30 76 36 Q90 14 120 30 Q160 26 160 58 Q160 72 140 72 L58 72 Q40 72 40 60 Z"/>
<polyline class="s r" points="104,72 92,100 108,100 96,128"/>
<path class="s t" d="M60 80 L54 96 M140 80 L134 96 M76 84 L72 96"/>
<circle class="s" cx="128" cy="124" r="12"/>
<path class="s" d="M128 136 L128 172 M128 172 L118 190 M128 172 L138 190 M128 146 L112 130 M128 146 L144 130"/>
<path class="s t r" d="M120 120 L126 124 M136 120 L130 124"/>`},
{id:"anzen_21",kanji:"安全",kana:"あんぜん",romaji:"anzen",en:"safe",lesson:21,art:`<path class="s" d="M100 24 L156 44 Q156 130 100 176 Q44 130 44 44 Z"/>
<path class="s t" d="M100 40 L142 54 Q140 122 100 158 Q60 122 58 54 Z"/>
<polyline class="s r" points="74,98 94,120 130,76"/>
<circle class="fr" cx="100" cy="186" r="4"/>`},
{id:"mechakucha_21",kana:"めちゃくちゃ",romaji:"mechakucha",en:"messy; disorganized",lesson:21,art:`<rect class="s" x="20" y="30" width="160" height="150"/>
<path class="s r" d="M50 70 Q80 40 100 76 Q120 110 86 104 Q60 98 90 60 Q120 30 140 80 Q150 110 120 120"/>
<rect class="s t" x="40" y="140" width="30" height="20" />
<path class="s t" d="M90 150 L120 170 M84 168 L110 140"/>
<circle class="s t" cx="150" cy="150" r="10"/>
<rect class="fr" x="134" y="44" width="14" height="10"/>`},
{id:"hen_21",kanji:"変",kana:"へん",romaji:"hen",en:"strange; unusual",lesson:21,art:`<circle class="s" cx="80" cy="70" r="16"/>
<path class="s" d="M76 86 L84 140 M84 140 L72 180 M84 140 L98 180 M80 100 L60 120 M80 100 L64 76"/>
<path class="s t" d="M72 66 L76 66 M84 64 L88 64"/>
<path class="s r" d="M120 60 Q130 50 140 60 Q150 70 160 60 Q170 50 180 60"/>
<path class="s r" d="M120 84 Q130 74 140 84 Q150 94 160 84 Q170 74 180 84"/>
<path class="s t r" d="M130 108 Q140 98 150 108 Q160 118 170 108"/>`},
{id:"oku_21",kanji:"置く",kana:"おく",romaji:"oku",en:"to put; to lay; to place",lesson:21,art:`<circle class="s" cx="50" cy="46" r="13"/>
<path class="s" d="M50 59 L54 120 M54 120 L42 170 M54 120 L66 170 M52 76 L110 94"/>
<rect class="fr" x="104" y="80" width="30" height="24"/>
<path class="s t r" d="M119 110 L119 126 M112 120 L119 128 L126 120"/>
<path class="s" d="M84 134 L176 134 M94 134 L94 172 M166 134 L166 172"/>`},
{id:"tsutsumu_21",kanji:"包む",kana:"つつむ",romaji:"tsutsumu",en:"to wrap; to cover",lesson:21,art:`<rect class="s" x="50" y="80" width="100" height="80"/>
<path class="fr" d="M92 80 L108 80 L108 160 L92 160 Z"/>
<path class="s r" d="M50 114 L150 114"/>
<path class="s r" d="M100 80 Q74 52 72 72 Q74 86 100 80 Q126 52 128 72 Q126 86 100 80 Z"/>
<path class="s t" d="M24 120 L48 124 M152 124 L176 120"/>
<path class="s t" d="M20 176 L180 176"/>`},
{id:"haru_21",kanji:"貼る",kana:"はる",romaji:"haru",en:"to post; to stick",lesson:21,art:`<rect class="s" x="30" y="70" width="120" height="80"/>
<path class="s t" d="M30 70 L90 116 L150 70"/>
<rect class="fr" x="118" y="80" width="22" height="26"/>
<path class="s" d="M150 46 L132 88"/>
<path class="s" d="M150 46 Q164 30 176 42 Q184 52 168 66 L150 46"/>
<path class="s t r" d="M110 74 L104 66 M146 74 L152 66"/>`},
{id:"yaku_21",kanji:"焼く",kana:"やく",romaji:"yaku",en:"to bake; to burn; to grill",lesson:21,art:`<path class="s" d="M30 120 L170 120"/>
<path class="s t" d="M40 128 L40 160 M160 128 L160 160 M50 112 L150 112"/>
<path class="s" d="M60 100 Q100 70 140 100 Q100 118 60 100 Z"/>
<path class="s" d="M140 100 L160 86 L160 114 Z"/>
<path class="fr" d="M60 156 Q50 140 66 128 Q66 144 76 140 Q80 130 86 128 Q96 142 88 156 Z"/>
<path class="fr" d="M112 156 Q102 140 118 128 Q118 144 128 140 Q132 130 138 128 Q148 142 140 156 Z"/>`},
{id:"yaru_21",kana:"やる",romaji:"yaru",en:"to give (to pets, plants, younger siblings, etc.)",lesson:21,art:`<circle class="s" cx="60" cy="50" r="13"/>
<path class="s" d="M60 63 L60 120 L48 160 M60 120 L72 160 M60 80 L96 112"/>
<path class="fr" d="M88 116 L120 116 L114 128 L94 128 Z"/>
<ellipse class="s" cx="150" cy="140" rx="24" ry="12"/>
<circle class="s" cx="128" cy="122" r="10"/>
<path class="s t" d="M134 152 L134 166 M166 150 L166 166 M174 136 L184 126"/>`},
{id:"keru_21",kana:"ける",romaji:"keru",en:"to kick",lesson:21,art:`<circle class="s" cx="80" cy="44" r="13"/>
<path class="s" d="M80 57 L84 110 L78 160 M84 110 L128 132 M82 74 L56 92 M82 74 L110 66"/>
<circle class="fr" cx="148" cy="138" r="12"/>
<path class="s t r" d="M160 124 L176 116 M162 140 L180 140 M160 154 L174 162"/>`},
{id:"naguru_21",kanji:"殴る",kana:"なぐる",romaji:"naguru",en:"to strike; to hit; to punch",lesson:21,art:`<circle class="s" cx="56" cy="60" r="13"/>
<path class="s" d="M56 73 L56 130 L44 170 M56 130 L68 170 M56 90 L102 72"/>
<circle class="fr" cx="110" cy="70" r="9"/>
<circle class="s" cx="142" cy="66" r="13"/>
<path class="s" d="M148 79 L156 130 L146 170 M156 130 L172 168 M152 96 L176 84"/>
<path class="s t r" d="M118 50 L124 40 M128 56 L138 46 M110 48 L110 34"/>`},
{id:"fumu_21",kanji:"踏む",kana:"ふむ",romaji:"fumu",en:"to step on",lesson:21,art:`<path class="s" d="M130 20 L130 140"/>
<rect class="s" x="40" y="140" width="96" height="18" rx="4"/>
<path class="s" d="M80 20 L80 112"/>
<path class="fr" d="M58 112 L104 112 L104 138 L58 138 Z"/>
<path class="s t r" d="M144 126 L164 114 M146 144 L170 146 M140 108 L150 92"/>`},
{id:"sasu_21",kanji:"刺す",kana:"さす",romaji:"sasu",en:"to bite",lesson:21,art:`<path class="s" d="M10 130 L150 120 M10 160 L150 150 M150 120 Q176 134 150 150"/>
<ellipse class="s" cx="104" cy="74" rx="16" ry="7"/>
<path class="s t" d="M100 68 Q88 48 80 56 M108 68 Q118 46 128 54 M96 80 L88 98 M112 80 L120 98"/>
<path class="s r" d="M90 78 L78 116"/>
<path class="fr" d="M58 128 Q68 114 80 126 Z"/>`},
{id:"nusumu_21",kanji:"盗む",kana:"ぬすむ",romaji:"nusumu",en:"to steal; to rob",lesson:21,art:`<circle class="s" cx="80" cy="48" r="13"/>
<rect class="f" x="67" y="42" width="26" height="8"/>
<path class="s" d="M80 61 L92 112 L70 150 M92 112 L128 140 M84 76 L118 64 M84 76 L60 96"/>
<path class="fr" d="M116 58 Q150 40 158 76 Q160 100 128 98 Q112 88 116 58 Z"/>
<path class="s t" d="M30 100 L50 100 M24 120 L48 120 M34 140 L56 140"/>`},
{id:"sawaru_21",kanji:"触る",kana:"さわる",romaji:"sawaru",en:"to touch",lesson:21,art:`<circle class="s" cx="60" cy="56" r="13"/>
<path class="s" d="M60 69 L60 124 L48 166 M60 124 L72 166 M60 86 L122 96"/>
<rect class="s" x="128" y="56" width="46" height="84" rx="4"/>
<circle class="fr" cx="126" cy="96" r="6"/>
<path class="s t r" d="M136 82 L146 74 M136 110 L146 118"/>`},
{id:"tsukamaru_21",kanji:"捕まる",kana:"つかまる",romaji:"tsukamaru",en:"to be arrested; to be caught",lesson:21,art:`<circle class="s" cx="90" cy="46" r="13"/>
<path class="s" d="M90 59 L90 120 L78 166 M90 120 L102 166 M90 76 L84 104 M90 76 L104 104"/>
<circle class="s r" cx="86" cy="108" r="6"/>
<circle class="s r" cx="102" cy="108" r="6"/>
<path class="s" d="M184 66 L104 70 L96 76"/>
<path class="s t" d="M10 30 L10 180 M30 30 L30 180 M170 120 L170 180 M186 120 L186 180"/>`},
{id:"kigatsuku_21",kanji:"気が付く",kana:"きがつく",romaji:"ki ga tsuku",en:"to notice",lesson:21,art:`<circle class="s" cx="70" cy="60" r="13"/>
<path class="s" d="M70 73 L70 126 L58 168 M70 126 L82 168 M70 90 L52 110 M70 90 L92 108"/>
<path class="s r" d="M70 16 L70 34"/>
<circle class="fr" cx="70" cy="42" r="3"/>
<path class="s t" d="M84 64 L130 146 M80 72 L118 150"/>
<rect class="fr" x="128" y="150" width="30" height="18" rx="3"/>`},
{id:"furu_21",kana:"ふる",romaji:"furu",en:"to turn down (somebody); to reject; to jilt",lesson:21,art:`<circle class="s" cx="54" cy="60" r="12"/>
<path class="s" d="M54 72 L54 126 L44 166 M54 126 L64 166 M54 88 L88 96"/>
<path class="fr" d="M104 108 Q86 92 92 80 Q98 72 104 82 Q110 72 116 80 Q122 92 104 108 Z"/>
<path class="s t" d="M104 82 L100 92 L107 98 L102 106"/>
<circle class="s" cx="150" cy="60" r="12"/>
<path class="s" d="M150 72 L152 126 L142 166 M152 126 L162 166 M150 88 L134 78 L130 62 M150 88 L172 104"/>`},
{id:"monkuoiu_21",kanji:"文句を言う",kana:"もんくをいう",romaji:"monku o iu",en:"to complain",lesson:21,art:`<circle class="s" cx="64" cy="96" r="14"/>
<path class="s" d="M58 106 Q64 100 70 106"/>
<path class="s" d="M56 88 L62 91 M72 88 L66 91"/>
<path class="s" d="M64 110 L64 160 L54 186 M64 160 L74 186 M64 126 L44 146 M64 126 L88 116"/>
<path class="s r" d="M96 40 L120 26 L130 42 L150 28 L156 48 L178 46 L166 64 L180 80 L156 80 L150 98 L132 84 L112 96 L110 78 L90 70 L104 56 Z"/>
<path class="s t r" d="M90 84 L80 94"/>`},
{id:"ijimeru_21",kana:"いじめる",romaji:"ijimeru",en:"to bully",lesson:21,art:`<circle class="s" cx="40" cy="46" r="12"/>
<path class="s" d="M40 58 L40 120 L30 166 M40 120 L50 166 M40 76 L80 96"/>
<circle class="s" cx="160" cy="46" r="12"/>
<path class="s" d="M160 58 L160 120 L150 166 M160 120 L170 166 M160 76 L120 96"/>
<circle class="s" cx="100" cy="124" r="11"/>
<path class="s" d="M100 135 Q86 150 100 166 M100 145 L88 132 M100 145 L112 132"/>
<path class="fr" d="M106 126 Q103 134 107 137 Q111 134 108 126 Z"/>`},
{id:"homeru_21",kana:"ほめる",romaji:"homeru",en:"to praise; to say nice things",lesson:21,art:`<circle class="s" cx="60" cy="44" r="13"/>
<path class="s" d="M60 57 L60 116 L48 166 M60 116 L72 166 M60 74 L114 84"/>
<circle class="s" cx="120" cy="98" r="12"/>
<path class="s" d="M120 110 L120 144 L110 168 M120 144 L130 168 M120 120 L104 132 M120 120 L136 132"/>
<polygon class="fr" points="160,50 164,62 176,62 166,70 170,82 160,74 150,82 154,70 144,62 156,62"/>
<path class="s t r" d="M146 100 L158 94 M148 116 L162 118"/>`},
{id:"kigaeru_21",kanji:"着替える",kana:"きがえる",romaji:"kigaeru",en:"to change clothes",lesson:21,art:`<circle class="s" cx="100" cy="44" r="13"/>
<path class="s" d="M100 57 L100 120 L88 166 M100 120 L112 166 M100 76 L66 88 M100 76 L134 88"/>
<path class="s" d="M24 88 L38 80 L52 80 L66 88 L60 96 L54 92 L54 126 L36 126 L36 92 L30 96 Z"/>
<path class="fr" d="M134 88 L148 80 L162 80 L176 88 L170 96 L164 92 L164 126 L146 126 L146 92 L140 96 Z"/>
<path class="s t r" d="M70 176 L130 176 M120 168 L130 176 L120 184"/>`},
{id:"shinjiru_21",kanji:"信じる",kana:"しんじる",romaji:"shinjiru",en:"to believe",lesson:21,art:`<circle class="s" cx="50" cy="96" r="12"/>
<path class="s" d="M50 108 L50 150 L40 180 M50 150 L60 180 M50 120 L70 130"/>
<path class="s" d="M30 24 L110 24 L110 64 L72 64 L60 78 L62 64 L30 64 Z"/>
<path class="s r" d="M56 44 L68 56 L90 32"/>
<circle class="s" cx="150" cy="96" r="12"/>
<path class="s" d="M150 108 L150 150 L140 180 M150 150 L160 180 M150 120 L136 128 L148 134"/>
<path class="fr" d="M158 138 Q146 128 150 122 Q154 118 158 124 Q162 118 166 122 Q170 128 158 138 Z"/>`},
{id:"tameru_21",kana:"ためる",romaji:"tameru",en:"to save money",lesson:21,art:`<ellipse class="s" cx="100" cy="122" rx="50" ry="34"/>
<circle class="s" cx="150" cy="116" r="9"/>
<path class="s" d="M70 152 L70 170 M130 152 L130 170 M76 94 L72 78 L90 90"/>
<path class="s" d="M88 90 L112 90"/>
<circle class="fr" cx="100" cy="56" r="12"/>
<path class="s t r" d="M100 72 L100 84 M92 26 L100 34 L108 26"/>
<path class="s t" d="M50 120 Q36 114 40 102"/>`},
{id:"machigaeru_21",kanji:"間違える",kana:"まちがえる",romaji:"machigaeru",en:"to make a mistake",lesson:21,art:`<rect class="s" x="50" y="30" width="90" height="130" rx="4"/>
<path class="s t" d="M64 56 L126 56 M64 84 L100 84 M64 112 L126 112 M64 136 L110 136"/>
<path class="s r" d="M106 70 L132 100 M132 70 L106 100"/>
<circle class="s" cx="168" cy="150" r="12"/>
<path class="s t" d="M182 128 Q187 138 182 140 Q177 138 182 128 Z"/>`},
{id:"mitsukeru_21",kanji:"見つける",kana:"みつける",romaji:"mitsukeru",en:"to find",lesson:21,art:`<circle class="s" cx="90" cy="90" r="36"/>
<path class="s" d="M116 116 L160 160"/>
<circle class="s r" cx="78" cy="90" r="9"/>
<path class="s r" d="M87 90 L108 90 M100 90 L100 100 M106 90 L106 98"/>
<path class="s t" d="M60 42 L52 32 M90 40 L90 26 M120 46 L128 36"/>`},
{id:"kuraberu_21",kanji:"比べる",kana:"くらべる",romaji:"kuraberu",en:"to compare",lesson:21,art:`<path class="s" d="M100 40 L100 160 M70 160 L130 160"/>
<path class="s" d="M40 66 L160 54"/>
<path class="s t" d="M40 66 L26 106 M40 66 L54 106 M160 54 L146 94 M160 54 L174 94"/>
<path class="s" d="M22 106 Q40 120 58 106 Z M142 94 Q160 108 178 94 Z"/>
<circle class="fr" cx="40" cy="98" r="8"/>
<rect class="fr" x="152" y="78" width="16" height="16"/>
<circle class="f" cx="100" cy="40" r="5"/>`},
{id:"bakanisuru_21",kana:"ばかにする",romaji:"baka ni suru",en:"to insult; to make a fool of ...",lesson:21,art:`<circle class="s" cx="56" cy="60" r="14"/>
<path class="s" d="M48 64 Q56 76 64 64 Z"/>
<path class="s" d="M56 74 L56 128 L44 168 M56 128 L68 168 M56 90 L40 110"/>
<path class="s r" d="M56 90 L108 80 L120 78"/>
<path class="s t r" d="M32 40 L22 32 M32 56 L18 56 M36 72 L24 80"/>
<circle class="s" cx="150" cy="82" r="13"/>
<path class="s" d="M150 95 Q156 124 150 140 L140 170 M150 140 L160 170 M150 106 L138 130 M150 106 L164 130"/>`},
{id:"bikkurisuru_21",kana:"びっくりする",romaji:"bikkuri suru",en:"to be surprised",lesson:21,art:`<circle class="s" cx="100" cy="64" r="18"/>
<circle class="f" cx="93" cy="60" r="3"/>
<circle class="f" cx="107" cy="60" r="3"/>
<ellipse class="s t" cx="100" cy="73" rx="4" ry="5"/>
<path class="s" d="M100 82 L100 136 L84 176 M100 136 L116 176 M100 98 L70 70 M100 98 L130 70"/>
<path class="s r" d="M70 34 L62 22 M100 30 L100 14 M130 34 L138 22 M60 56 L46 52 M140 56 L154 52"/>`},
{id:"hiruneosuru_21",kanji:"昼寝をする",kana:"ひるねをする",romaji:"hirune o suru",en:"to take a nap",lesson:21,art:`<circle class="fr" cx="156" cy="40" r="16"/>
<path class="s t r" d="M156 14 L156 20 M182 40 L176 40 M130 40 L136 40 M174 22 L170 26 M138 22 L142 26"/>
<circle class="s" cx="44" cy="126" r="13"/>
<path class="s t" d="M38 126 Q44 130 50 126"/>
<path class="s" d="M57 130 L140 132 L176 124 M140 132 L176 138 M80 130 L110 120"/>
<path class="s" d="M20 146 L186 146 M28 146 L28 166 M178 146 L178 166"/>`},
{id:"renrakusuru_21",kanji:"連絡する",kana:"れんらくする",romaji:"renraku suru",en:"to contact",lesson:21,art:`<circle class="s" cx="40" cy="70" r="12"/>
<path class="s" d="M40 82 L40 136 L30 176 M40 136 L50 176 M40 98 L54 84 L52 72"/>
<circle class="s" cx="160" cy="70" r="12"/>
<path class="s" d="M160 82 L160 136 L150 176 M160 136 L170 176 M160 98 L146 84 L148 72"/>
<path class="s r" d="M70 58 Q80 70 70 82 M82 50 Q98 70 82 90"/>
<path class="fr" d="M104 104 L136 104 L136 126 L104 126 Z"/>
<path class="s t" d="M104 104 L120 116 L136 104"/>`},
{id:"gozenchuu_21",kanji:"午前中",kana:"ごぜんちゅう",romaji:"gozenchuu",en:"in the morning",lesson:21,art:`<path class="s" d="M10 166 L190 166"/>
<path class="fr" d="M30 166 Q30 136 60 136 Q90 136 90 166 Z"/>
<path class="s t r" d="M60 126 L60 112 M32 140 L22 132 M88 140 L98 132"/>
<circle class="s" cx="140" cy="76" r="40"/>
<path class="s" d="M140 76 L140 46 M140 76 L116 66"/>`},
{id:"koro_21",kana:"〜ころ",romaji:"koro",en:"time of ...; when ...",lesson:21,art:`<circle class="s" cx="50" cy="114" r="13"/>
<path class="s" d="M50 127 L50 160 L40 186 M50 160 L60 186 M50 138 L36 154 M50 138 L64 154"/>
<ellipse class="s" cx="130" cy="58" rx="52" ry="40"/>
<circle class="s t" cx="74" cy="104" r="6"/>
<circle class="s t" cx="64" cy="92" r="3"/>
<circle class="s r" cx="130" cy="40" r="8"/>
<path class="s r" d="M130 48 L130 70 L122 84 M130 70 L138 84 M130 56 L120 64 M130 56 L140 64"/>`},
{id:"sukoshi_21",kanji:"少し",kana:"すこし",romaji:"sukoshi",en:"a little",lesson:21,art:`<path class="s" d="M60 40 L70 170 L130 170 L140 40"/>
<path class="fr" d="M68 150 L132 150 L130 170 L70 170 Z"/>
<path class="s t" d="M122 70 L138 70 M122 100 L136 100 M122 130 L134 130"/>
<path class="s t r" d="M160 150 L160 170 M154 156 L160 150 L166 156 M154 164 L160 170 L166 164"/>`},
{id:"tonikaku_21",kana:"とにかく",romaji:"tonikaku",en:"anyhow; anyway",lesson:21,art:`<path class="s t" d="M20 120 Q40 90 50 120 Q60 150 30 140 Q14 128 40 110 Q60 100 54 136"/>
<circle class="s" cx="90" cy="60" r="13"/>
<path class="s" d="M90 73 L90 126 L78 166 M90 126 L102 166 M90 90 L70 106 M90 90 L126 80"/>
<path class="s r" d="M120 130 L180 130 M164 114 L180 130 L164 146"/>
<path class="s t" d="M64 100 L56 96 M64 110 L56 114"/>`}
];
