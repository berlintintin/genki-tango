/* =======================================================================
   lesson_22.js  —  Doodle Tango vocabulary, Lesson 22  (Genki II)
   Loaded on demand by index.html when the chosen range includes lesson 22.
   Each entry: { id, kana, kanji?, romaji, en, lesson, art? }
     • art present -> plays as a draggable doodle
     • art absent  -> plays as an English text tile (still studiable)
   Safe to edit: fix a reading, tweak a doodle, add a word — keep the shape.
   ===================================================================== */
window.GENKI_LESSONS = window.GENKI_LESSONS || {};
window.GENKI_LESSONS[22] = [
{id:"kaze_22",kanji:"風",kana:"かぜ",romaji:"kaze",en:"wind",lesson:22,art:`<path class="s t" d="M30 170 L170 170"/>
<path class="s" d="M60 170 Q64 122 82 92"/>
<path class="s" d="M82 92 Q110 72 134 86 M82 92 Q104 110 130 106 M72 114 Q96 126 122 128"/>
<path class="s r" d="M18 50 Q58 38 92 50 Q124 62 156 46"/>
<path class="s r" d="M28 74 Q68 62 108 72"/>
<path class="s t r" d="M118 146 Q148 134 180 144"/>
<ellipse class="fr" cx="164" cy="88" rx="8" ry="4"/>
<ellipse class="fr" cx="178" cy="110" rx="7" ry="4"/>`},
{id:"ki_22",kanji:"木",kana:"き",romaji:"ki",en:"tree",lesson:22,art:`<path class="s t" d="M24 170 L176 170"/>
<path class="s" d="M92 170 L94 112 M110 170 L108 112"/>
<path class="s" d="M100 124 L80 104 M100 118 L122 100"/>
<path class="s r" d="M60 104 Q40 84 58 64 Q60 36 90 38 Q110 20 132 40 Q160 46 150 76 Q162 100 136 106 Q100 118 60 104 Z"/>
<circle class="s" cx="40" cy="134" r="9"/>
<path class="s" d="M40 143 L40 160 M40 160 L34 170 M40 160 L46 170 M40 150 L56 140"/>`},
{id:"booru_22",kana:"ボール",romaji:"booru",en:"ball",lesson:22,art:`<path class="s t" d="M20 172 L180 172"/>
<circle class="s" cx="70" cy="44" r="13"/>
<path class="s" d="M70 57 L66 110 M66 110 L54 170 M66 110 L104 140 M68 72 L44 96 M68 72 L96 84"/>
<circle class="s r" cx="130" cy="138" r="18"/>
<polygon class="fr" points="130,130 137,135 134,144 126,144 123,135"/>
<path class="s t r" d="M154 124 L172 116 M156 140 L178 140 M154 154 L172 162"/>`},
{id:"saru_22",kanji:"猿",kana:"さる",romaji:"saru",en:"monkey",lesson:22,art:`<path class="s" d="M20 40 Q100 30 180 44"/>
<path class="s" d="M100 80 L104 38"/>
<circle class="s" cx="100" cy="96" r="16"/>
<circle class="s t" cx="80" cy="94" r="6"/>
<circle class="s t" cx="120" cy="94" r="6"/>
<ellipse class="s t r" cx="100" cy="102" rx="9" ry="7"/>
<path class="s" d="M100 112 Q92 134 100 150 M96 150 L84 172 M104 150 L116 172 M98 120 L76 138"/>
<path class="s r" d="M104 146 Q140 160 150 130 Q156 114 142 116"/>`},
{id:"menkyo_22",kanji:"免許",kana:"めんきょ",romaji:"menkyo",en:"license",lesson:22,art:`<rect class="s" x="30" y="56" width="140" height="90" rx="8"/>
<rect class="s t" x="44" y="72" width="40" height="52"/>
<circle class="s t" cx="64" cy="90" r="9"/>
<path class="s t" d="M50 122 Q64 104 78 122"/>
<path class="s t" d="M98 80 L154 80 M98 96 L154 96 M98 112 L130 112"/>
<circle class="s r" cx="150" cy="124" r="14"/>
<path class="s t r" d="M136 124 L164 124 M150 124 L150 138"/>`},
{id:"yoshuu_22",kanji:"予習",kana:"よしゅう",romaji:"yoshuu",en:"preparation of a lesson",lesson:22,art:`<path class="s" d="M18 140 Q38 130 58 140 L58 96 Q38 86 18 96 Z"/>
<path class="s" d="M58 140 Q78 130 98 140 L98 96 Q78 86 58 96 Z"/>
<path class="s t" d="M26 108 L50 108 M26 122 L50 122 M66 108 L90 108 M66 122 L90 122"/>
<path class="s r" d="M106 118 L140 118 M128 106 L140 118 L128 130"/>
<rect class="s" x="146" y="90" width="40" height="46" rx="3"/>
<path class="s t" d="M156 84 L156 96 M176 84 L176 96"/>
<rect class="fr" x="156" y="106" width="20" height="18"/>`},
{id:"fukushuu_22",kanji:"復習",kana:"ふくしゅう",romaji:"fukushuu",en:"review of a lesson",lesson:22,art:`<path class="s" d="M40 150 Q70 138 100 150 L100 100 Q70 88 40 100 Z"/>
<path class="s" d="M100 150 Q130 138 160 150 L160 100 Q130 88 100 100 Z"/>
<path class="s t" d="M52 112 L88 112 M52 126 L88 126 M112 112 L148 112 M112 126 L148 126"/>
<path class="s r" d="M150 74 Q132 30 100 30 Q62 30 48 66"/>
<path class="s r" d="M34 54 L48 70 L62 56"/>`},
{id:"juku_22",kanji:"塾",kana:"じゅく",romaji:"juku",en:"cram school",lesson:22,art:`<path class="fr" d="M40 24 Q20 42 34 62 Q50 78 66 64 Q44 62 40 24 Z"/>
<rect class="s" x="110" y="70" width="66" height="98"/>
<rect class="s t" x="122" y="84" width="16" height="14"/>
<rect class="s t" x="148" y="84" width="16" height="14"/>
<circle class="s" cx="64" cy="104" r="11"/>
<path class="s" d="M64 115 L64 145 M64 145 L54 168 M64 145 L76 168 M64 124 L86 134"/>
<rect class="s" x="42" y="116" width="18" height="24" rx="4"/>
<path class="s t" d="M20 170 L180 170"/>`},
{id:"eikaiwa_22",kanji:"英会話",kana:"えいかいわ",romaji:"eikaiwa",en:"English conversation",lesson:22,art:`<circle class="s" cx="50" cy="104" r="13"/>
<path class="s" d="M50 117 L50 168 M50 132 L76 144"/>
<circle class="s" cx="150" cy="104" r="13"/>
<path class="s" d="M150 117 L150 168 M150 132 L124 144"/>
<path class="s r" d="M20 30 L90 30 L90 66 L62 66 L54 80 L54 66 L20 66 Z"/>
<path class="s t r" d="M30 48 Q38 40 46 48 Q54 56 62 48 Q70 40 80 48"/>
<path class="s" d="M110 30 L180 30 L180 66 L146 66 L146 80 L138 66 L110 66 Z"/>
<path class="s t" d="M80 156 L120 156"/>`},
{id:"aite_22",kanji:"相手",kana:"あいて",romaji:"aite",en:"partner; the other person",lesson:22,art:`<circle class="s" cx="56" cy="56" r="13"/>
<path class="s" d="M56 69 L56 124 M56 124 L44 166 M56 124 L68 166 M56 84 L40 110"/>
<circle class="s" cx="144" cy="56" r="13"/>
<path class="s" d="M144 69 L144 124 M144 124 L132 166 M144 124 L156 166 M144 84 L160 110"/>
<path class="s" d="M56 84 L92 100 M144 84 L108 100"/>
<circle class="fr" cx="100" cy="100" r="9"/>`},
{id:"ojousan_22",kanji:"お嬢さん",kana:"おじょうさん",romaji:"ojousan",en:"(someone's) daughter (polite)",lesson:22,art:`<circle class="s" cx="70" cy="46" r="14"/>
<path class="s" d="M70 60 L70 120 M70 120 L58 168 M70 120 L82 168 M70 76 L110 112"/>
<circle class="s" cx="128" cy="98" r="12"/>
<path class="s t" d="M116 96 Q128 80 140 96"/>
<path class="fr" d="M128 86 L114 78 L114 94 Z M128 86 L142 78 L142 94 Z"/>
<path class="s" d="M128 110 L112 150 L144 150 Z M120 150 L120 170 M136 150 L136 170 M122 120 L110 112"/>`},
{id:"kamisama_22",kanji:"神様",kana:"かみさま",romaji:"kamisama",en:"God",lesson:22,art:`<path class="s r" d="M28 42 Q100 30 172 42 M42 58 L158 58 M62 42 L60 132 M138 42 L140 132"/>
<path class="s t r" d="M100 12 L100 24 M80 16 L84 26 M120 16 L116 26"/>
<circle class="s" cx="100" cy="84" r="11"/>
<path class="s" d="M100 95 L100 146 M100 146 L90 174 M100 146 L110 174"/>
<path class="s" d="M100 120 L90 112 L100 102 M100 120 L110 112 L100 102"/>
<path class="s t" d="M24 176 L176 176"/>`},
{id:"senpai_22",kanji:"先輩",kana:"せんぱい",romaji:"senpai",en:"senior member of a group",lesson:22,art:`<path class="s t" d="M20 170 L70 170 L70 140 L120 140 L120 110 L180 110"/>
<polygon class="fr" points="150,18 154,27 164,28 156,34 159,44 150,38 141,44 144,34 136,28 146,27"/>
<circle class="s" cx="150" cy="60" r="12"/>
<path class="s r" d="M150 72 L150 92 M150 92 L142 110 M150 92 L158 110 M150 78 L126 92"/>
<circle class="s" cx="46" cy="118" r="10"/>
<path class="s" d="M46 128 L46 152 M46 152 L40 170 M46 152 L52 170 M46 134 L64 124"/>`},
{id:"kouhai_22",kanji:"後輩",kana:"こうはい",romaji:"kouhai",en:"junior member of a group",lesson:22,art:`<path class="s t" d="M20 172 L180 172"/>
<circle class="s" cx="60" cy="50" r="14"/>
<path class="s" d="M60 64 L60 124 M60 124 L48 172 M60 124 L72 172 M60 80 L44 110 M60 80 L76 110"/>
<circle class="s r" cx="122" cy="100" r="10"/>
<path class="s r" d="M130 106 L152 132 L150 172 M152 132 L162 172 M138 114 L132 138"/>
<path class="s t r" d="M108 84 Q114 74 124 76"/>`},
{id:"buka_22",kanji:"部下",kana:"ぶか",romaji:"buka",en:"subordinate",lesson:22,art:`<circle class="s" cx="100" cy="40" r="13"/>
<path class="s" d="M78 78 Q78 56 100 56 Q122 56 122 78"/>
<path class="s" d="M100 82 L100 100 M48 100 L152 100 M48 100 L48 114 M100 100 L100 114 M152 100 L152 114"/>
<circle class="s r" cx="48" cy="128" r="11"/>
<circle class="s r" cx="100" cy="128" r="11"/>
<circle class="s r" cx="152" cy="128" r="11"/>
<path class="s r" d="M36 166 Q36 144 48 144 Q60 144 60 166 M88 166 Q88 144 100 144 Q112 144 112 166 M140 166 Q140 144 152 144 Q164 144 164 166"/>`},
{id:"uketsuke_22",kanji:"受付",kana:"うけつけ",romaji:"uketsuke",en:"reception desk",lesson:22,art:`<rect class="s" x="30" y="110" width="140" height="56"/>
<circle class="s" cx="100" cy="64" r="13"/>
<path class="s" d="M80 110 Q80 82 100 82 Q120 82 120 110"/>
<path class="s t" d="M50 106 L84 106 L80 98 L54 98 Z"/>
<path class="fr" d="M140 108 Q140 92 152 92 Q164 92 164 108 Z"/>
<circle class="fr" cx="152" cy="87" r="4"/>`},
{id:"shorui_22",kanji:"書類",kana:"しょるい",romaji:"shorui",en:"document",lesson:22,art:`<path class="s t" d="M62 28 L158 28 L158 152"/>
<path class="s t" d="M56 34 L152 34 L152 158"/>
<rect class="s" x="50" y="40" width="96" height="124"/>
<path class="s t" d="M64 64 L132 64 M64 82 L132 82 M64 100 L132 100 M64 118 L110 118"/>
<circle class="s r" cx="120" cy="144" r="12"/>
<rect class="fr" x="160" y="96" width="16" height="32" rx="4"/>`},
{id:"purojekuto_22",kana:"プロジェクト",romaji:"purojekuto",en:"project",lesson:22,art:`<rect class="s" x="70" y="30" width="110" height="80"/>
<path class="s t" d="M90 110 L84 150 M160 110 L166 150"/>
<path class="s t" d="M82 44 L110 44"/>
<polyline class="s r" points="82,96 108,78 128,86 164,48"/>
<path class="s r" d="M150 46 L166 46 L166 62"/>
<circle class="s" cx="40" cy="70" r="12"/>
<path class="s" d="M40 82 L40 130 M40 130 L30 170 M40 130 L50 170 M40 94 L76 74"/>`},
{id:"kaji_22",kanji:"家事",kana:"かじ",romaji:"kaji",en:"housework",lesson:22,art:`<circle class="s" cx="80" cy="46" r="13"/>
<path class="s" d="M80 59 L80 116 M80 116 L68 166 M80 116 L94 166 M80 74 L110 96 M80 78 L104 110"/>
<path class="s t" d="M72 80 L88 80 L90 112 L70 112 Z"/>
<path class="s r" d="M96 72 L136 148"/>
<path class="fr" d="M126 146 L148 138 L164 172 L134 176 Z"/>
<path class="s t" d="M170 160 Q174 152 180 156 M160 140 Q164 134 170 136"/>`},
{id:"yooroppa_22",kana:"ヨーロッパ",romaji:"yooroppa",en:"Europe",lesson:22,art:`<path class="s r" d="M140 26 L120 168 M140 26 L160 168 M128 110 L152 110 M124 140 L156 140"/>
<path class="s t r" d="M126 168 Q140 148 154 168"/>
<circle class="s" cx="56" cy="74" r="12"/>
<path class="s" d="M56 86 L56 132 M56 132 L46 168 M56 132 L66 168 M56 98 L84 118"/>
<rect class="s" x="78" y="120" width="26" height="36" rx="3"/>
<path class="s t" d="M20 170 L180 170"/>`},
{id:"hitorigurashi_22",kanji:"一人暮らし",kana:"ひとりぐらし",romaji:"hitorigurashi",en:"living alone",lesson:22,art:`<path class="s" d="M36 90 L100 40 L164 90 L164 172 L36 172 Z"/>
<path class="s t" d="M128 66 L128 46 L142 46 L142 78"/>
<circle class="s r" cx="88" cy="110" r="11"/>
<path class="s r" d="M88 121 L88 148 M88 148 L78 170 M88 148 L98 170 M88 130 L74 142 M88 130 L102 142"/>
<path class="s t" d="M118 152 L152 152 M124 152 L124 170 M146 152 L146 170"/>
<rect class="s t" x="128" y="136" width="12" height="16"/>`},
{id:"jiyuu_22",kanji:"自由",kana:"じゆう",romaji:"jiyuu",en:"freedom",lesson:22,art:`<path class="s" d="M30 170 L30 96 Q72 50 114 96 L114 170 Z"/>
<path class="s t" d="M52 170 L52 74 M72 170 L72 64 M92 170 L92 74"/>
<path class="s" d="M114 124 L146 112 L146 160 L114 170"/>
<path class="s r" d="M144 56 Q154 42 166 52 Q176 40 188 48"/>
<ellipse class="fr" cx="166" cy="58" rx="9" ry="5"/>
<path class="s t r" d="M120 86 L134 74 M126 100 L142 92"/>`},
{id:"mudazukai_22",kanji:"無駄遣い",kana:"むだづかい",romaji:"mudazukai",en:"waste (money)",lesson:22,art:`<rect class="s" x="24" y="100" width="72" height="50" rx="6"/>
<path class="s" d="M24 116 L96 116"/>
<path class="s t r" d="M96 104 L106 94"/>
<circle class="fr" cx="116" cy="84" r="8"/>
<circle class="fr" cx="140" cy="62" r="8"/>
<circle class="fr" cx="164" cy="40" r="8"/>
<path class="s" d="M120 126 L160 126 L164 172 L116 172 Z"/>
<path class="s t" d="M128 126 Q140 106 152 126"/>`},
{id:"urusai_22",kana:"うるさい",romaji:"urusai",en:"noisy; annoying",lesson:22,art:`<circle class="s" cx="132" cy="80" r="16"/>
<path class="s" d="M132 96 L132 140 M132 140 L122 176 M132 140 L142 176"/>
<path class="s" d="M132 106 L112 96 L116 80 M132 106 L152 96 L148 80"/>
<path class="s t" d="M124 88 L140 88"/>
<rect class="s" x="20" y="80" width="30" height="50"/>
<path class="s r" d="M58 82 L68 92 L60 100 L72 108 L62 116 L74 124"/>
<path class="s t r" d="M80 66 L92 76 M82 136 L94 126"/>`},
{id:"shinpai_22",kanji:"心配",kana:"しんぱい",romaji:"shinpai",en:"worried about",lesson:22,art:`<circle class="s" cx="100" cy="104" r="15"/>
<path class="s" d="M100 119 L100 160 M100 160 L90 186 M100 160 L110 186 M100 130 L84 122 L88 110"/>
<path class="s t" d="M92 112 Q100 108 108 112"/>
<path class="s t" d="M90 98 L96 96 M104 96 L110 98"/>
<path class="s r" d="M78 62 Q66 42 88 36 Q100 20 118 34 Q138 32 132 54 Q128 68 106 64 Q90 74 78 62 Z"/>
<path class="s t r" d="M90 50 Q96 40 102 50 Q108 60 116 46"/>`},
{id:"binbou_22",kanji:"貧乏",kana:"びんぼう",romaji:"binbou",en:"poor",lesson:22,art:`<circle class="s" cx="100" cy="46" r="14"/>
<path class="s t" d="M94 54 Q100 50 106 54"/>
<path class="s" d="M100 60 L100 120 M100 120 L88 170 M100 120 L112 170"/>
<path class="s" d="M100 76 L70 104 M100 76 L130 104"/>
<path class="fr" d="M62 104 L78 104 L74 124 L66 124 Z"/>
<path class="fr" d="M122 104 L138 104 L134 124 L126 124 Z"/>
<path class="s t" d="M150 60 Q158 52 162 60 Q166 52 174 60"/>`},
{id:"perapera_22",kana:"ぺらぺら",romaji:"perapera",en:"fluent",lesson:22,art:`<circle class="s" cx="46" cy="100" r="14"/>
<path class="s" d="M46 114 L46 160 M46 160 L36 186 M46 160 L56 186 M46 126 L66 114"/>
<path class="s" d="M70 30 L180 30 L180 96 L100 96 L76 114 L86 96 L70 96 Z"/>
<path class="s r" d="M82 48 Q96 38 110 48 Q124 58 138 48 Q152 38 166 48"/>
<path class="s r" d="M82 66 Q96 56 110 66 Q124 76 138 66 Q152 56 166 66"/>
<path class="s t r" d="M82 82 Q96 74 110 82 Q124 90 138 82"/>`},
{id:"raku_22",kanji:"楽",kana:"らく",romaji:"raku",en:"easy; comfortable",lesson:22,art:`<line class="s" x1="30" y1="60" x2="30" y2="170"/>
<line class="s" x1="170" y1="60" x2="170" y2="170"/>
<path class="s r" d="M30 80 Q100 150 170 80"/>
<circle class="s" cx="58" cy="96" r="11"/>
<path class="s" d="M68 104 Q100 120 140 102 M140 102 L156 92"/>
<path class="s t" d="M52 94 Q58 100 64 94"/>
<circle class="s t r" cx="150" cy="36" r="14"/>`},
{id:"kazegafuku_22",kanji:"風が吹く",kana:"かぜがふく",romaji:"kaze ga fuku",en:"the wind blows",lesson:22,art:`<line class="s t" x1="20" y1="172" x2="180" y2="172"/>
<path class="s" d="M130 172 L126 110"/>
<ellipse class="s" cx="142" cy="84" rx="30" ry="26"/>
<path class="s r" d="M20 60 Q50 48 80 60 M14 96 Q48 84 86 98 M24 132 Q52 122 80 134"/>
<path class="s t" d="M172 50 Q182 44 184 54 Q176 58 172 50 Z"/>
<path class="s t" d="M166 128 Q178 122 180 134 Q170 136 166 128 Z"/>`},
{id:"kopiiotoru_22",kanji:"コピーを取る",kana:"コピーをとる",romaji:"kopii o toru",en:"to make a photocopy",lesson:22,art:`<rect class="s" x="40" y="80" width="110" height="70" rx="6"/>
<path class="s" d="M50 80 L60 60 L130 60 L140 80"/>
<rect class="s t" x="118" y="92" width="20" height="10"/>
<path class="s r" d="M52 114 L138 114"/>
<polygon class="s r" points="150,124 182,118 182,146 150,150"/>
<line class="s t" x1="30" y1="160" x2="170" y2="160"/>`},
{id:"hakobu_22",kanji:"運ぶ",kana:"はこぶ",romaji:"hakobu",en:"to carry",lesson:22,art:`<circle class="s" cx="100" cy="46" r="13"/>
<path class="s" d="M100 59 L100 122 M100 122 L84 170 M100 122 L118 168"/>
<path class="s" d="M100 74 L70 92 M100 74 L130 92"/>
<rect class="s r" x="66" y="84" width="68" height="44"/>
<path class="s t" d="M140 150 L174 150 M162 140 L174 150 L162 160"/>
<path class="s t" d="M66 104 L134 104"/>`},
{id:"hirou_22",kanji:"拾う",kana:"ひろう",romaji:"hirou",en:"to pick up (something)",lesson:22,art:`<circle class="s" cx="70" cy="70" r="13"/>
<path class="s" d="M80 82 L120 100 L118 168 M120 100 L136 168"/>
<path class="s" d="M94 90 L80 146"/>
<circle class="fr" cx="78" cy="158" r="8"/>
<path class="s t r" d="M60 150 L52 144 M62 164 L50 166 M92 148 L100 140"/>
<line class="s t" x1="20" y1="170" x2="180" y2="170"/>`},
{id:"houtteoku_22",kanji:"放っておく",kana:"ほうっておく",romaji:"houtte oku",en:"to leave (someone/something) alone; to neglect",lesson:22,art:`<circle class="s" cx="56" cy="112" r="12"/>
<path class="s" d="M58 124 Q60 148 70 152 L96 152 M64 136 L88 130"/>
<path class="s t" d="M34 84 Q34 70 48 72 Q56 60 68 70 Q82 68 78 84 Z"/>
<circle class="s" cx="146" cy="56" r="12"/>
<path class="s" d="M146 68 L146 110 L132 150 M146 110 L160 150 M146 80 L162 100"/>
<path class="s r" d="M128 172 L176 172 M164 162 L176 172 L164 182"/>`},
{id:"maniau_22",kanji:"間に合う",kana:"まにあう",romaji:"maniau",en:"to be in time",lesson:22,art:`<rect class="s" x="110" y="50" width="70" height="110"/>
<line class="s" x1="145" y1="50" x2="145" y2="160"/>
<circle class="s" cx="64" cy="74" r="11"/>
<path class="s" d="M70 85 L86 120 L110 130 M86 120 L64 164 M76 96 L102 90 M76 96 L54 112"/>
<circle class="s r" cx="40" cy="36" r="18"/>
<path class="s r" d="M40 36 L40 24 M40 36 L50 40"/>
<path class="s t" d="M18 110 L38 110 M22 126 L42 126"/>`},
{id:"katsu_22",kanji:"勝つ",kana:"かつ",romaji:"katsu",en:"to win",lesson:22,art:`<circle class="s" cx="100" cy="74" r="13"/>
<path class="s" d="M100 87 L100 132 L84 172 M100 132 L116 172"/>
<path class="s" d="M100 96 L74 64 M100 96 L126 64"/>
<path class="s r" d="M60 24 L88 24 L84 42 Q74 52 64 42 Z M74 48 L74 60"/>
<path class="s t r" d="M140 40 L150 30 M150 54 L164 52 M134 22 L136 12"/>
<path class="s t" d="M93 77 Q100 84 107 77"/>`},
{id:"ukeru_22",kanji:"受ける",kana:"うける",romaji:"ukeru",en:"to take (an examination)",lesson:22,art:`<rect class="s" x="30" y="130" width="140" height="10"/>
<circle class="s" cx="100" cy="66" r="13"/>
<path class="s" d="M100 79 L100 126 M100 96 L128 124"/>
<polygon class="s t" points="60,128 112,128 120,114 68,114"/>
<line class="s r" x1="124" y1="128" x2="140" y2="104"/>
<circle class="s t" cx="160" cy="40" r="14"/>
<path class="s t r" d="M80 52 Q76 60 80 64 Q84 60 80 52 Z"/>`},
{id:"keikakuotateru_22",kanji:"計画を立てる",kana:"けいかくをたてる",romaji:"keikaku o tateru",en:"to make a plan",lesson:22,art:`<rect class="s" x="70" y="30" width="110" height="100" rx="4"/>
<path class="s t" d="M70 54 L180 54 M70 80 L180 80 M70 106 L180 106 M106 54 L106 130 M142 54 L142 130"/>
<path class="s r" d="M112 92 L120 100 L136 86"/>
<circle class="s t r" cx="160" cy="118" r="10"/>
<circle class="s" cx="34" cy="90" r="11"/>
<path class="s" d="M34 101 L34 146 L24 180 M34 146 L44 180 M34 112 L74 96"/>`},
{id:"sodateru_22",kanji:"育てる",kana:"そだてる",romaji:"sodateru",en:"to raise; to bring up",lesson:22,art:`<path class="s" d="M40 90 L90 90 L86 130 L44 130 Z"/>
<path class="s" d="M88 100 L124 80"/>
<path class="s" d="M44 94 Q28 110 44 122"/>
<path class="s t" d="M128 90 L130 100 M138 96 L140 106 M132 112 L134 122"/>
<path class="s" d="M116 150 L164 150 L158 178 L122 178 Z"/>
<path class="s r" d="M140 150 L140 124 M140 132 Q126 120 124 128 Q130 138 140 132 M140 128 Q154 114 158 124 Q150 134 140 128"/>`},
{id:"tasukeru_22",kanji:"助ける",kana:"たすける",romaji:"tasukeru",en:"to help; to rescue",lesson:22,art:`<path class="s t" d="M20 130 Q40 120 60 130 Q80 140 100 130 Q120 120 140 130"/>
<circle class="s" cx="80" cy="112" r="11"/>
<path class="s" d="M74 104 L62 80 M86 104 L94 82"/>
<circle class="s r" cx="114" cy="116" r="14"/>
<circle class="s t r" cx="114" cy="116" r="6"/>
<circle class="s" cx="162" cy="46" r="11"/>
<path class="s" d="M162 57 L162 96 L152 128 M162 96 L172 128 M162 68 L138 78"/>
<path class="s t" d="M138 78 Q124 94 120 102"/>`},
{id:"makeru_22",kanji:"負ける",kana:"まける",romaji:"makeru",en:"to lose (a match)",lesson:22,art:`<line class="s t" x1="20" y1="172" x2="180" y2="172"/>
<circle class="s" cx="88" cy="98" r="12"/>
<path class="s" d="M96 106 Q116 112 124 132 L104 152 L104 172 M124 132 L150 172"/>
<path class="s" d="M104 118 L92 170"/>
<path class="fr" d="M80 114 Q76 122 80 126 Q84 122 80 114 Z"/>
<path class="s r" d="M36 40 L36 92 M36 42 Q50 58 42 74"/>
<path class="s t" d="M76 72 L80 80 M90 68 L90 78 M104 72 L100 80"/>`},
{id:"onegaisuru_22",kanji:"お願いする",kana:"おねがいする",romaji:"onegai suru",en:"to request help",lesson:22,art:`<circle class="s" cx="64" cy="88" r="11"/>
<path class="s" d="M74 94 L104 112 L100 170 M104 112 L116 170 M86 102 L80 128"/>
<circle class="s" cx="152" cy="60" r="11"/>
<path class="s" d="M152 71 L152 120 L142 170 M152 120 L162 170 M152 84 L140 104"/>
<path class="s r" d="M30 20 L100 20 L100 52 L66 52 L56 64 L56 52 L30 52 Z"/>
<path class="s t r" d="M46 36 L84 36"/>`},
{id:"sanseisuru_22",kanji:"賛成する",kana:"さんせいする",romaji:"sansei suru",en:"to agree",lesson:22,art:`<circle class="s" cx="100" cy="100" r="12"/>
<path class="s" d="M100 112 L100 150 L90 182 M100 150 L110 182 M100 120 L82 82 M100 120 L118 82"/>
<circle class="s r" cx="100" cy="52" r="26"/>
<circle class="s t" cx="40" cy="120" r="10"/>
<path class="s t" d="M40 130 L40 170 M40 138 L28 104"/>
<circle class="s t" cx="160" cy="120" r="10"/>
<path class="s t" d="M160 130 L160 170 M160 138 L172 104"/>`},
{id:"hantaisuru_22",kanji:"反対する",kana:"はんたいする",romaji:"hantai suru",en:"to oppose; to object to",lesson:22,art:`<circle class="s" cx="100" cy="50" r="13"/>
<path class="s" d="M100 63 L100 130 L86 176 M100 130 L114 176"/>
<path class="s r" d="M70 76 L130 122 M130 76 L70 122"/>
<path class="s t" d="M90 42 L96 46 M110 42 L104 46 M94 58 L106 58"/>`},
{id:"shippaisuru_22",kanji:"失敗する",kana:"しっぱいする",romaji:"shippai suru",en:"to fail; to be unsuccessful",lesson:22,art:`<line class="s t" x1="20" y1="174" x2="180" y2="174"/>
<rect class="s" x="40" y="150" width="40" height="24"/>
<rect class="s" x="90" y="150" width="40" height="24"/>
<polygon class="s" points="122,112 150,102 158,126 130,136"/>
<polygon class="s" points="140,60 168,70 160,94 132,84"/>
<path class="s r" d="M104 122 L92 110 M112 114 L110 98 M90 136 L76 130"/>
<circle class="s" cx="50" cy="70" r="12"/>
<path class="s" d="M50 82 L50 140 M50 92 L36 66 M50 92 L64 66"/>`},
{id:"tetsuyasuru_22",kanji:"徹夜する",kana:"てつやする",romaji:"tetsuya suru",en:"to stay up all night",lesson:22,art:`<rect class="s" x="120" y="24" width="60" height="56"/>
<path class="s r" d="M128 80 Q150 46 172 80"/>
<path class="s t r" d="M150 42 L150 32 M130 56 L122 48 M170 56 L178 48"/>
<path class="s" d="M20 130 L130 130 M30 130 L30 176 M120 130 L120 176"/>
<circle class="s" cx="70" cy="114" r="12"/>
<path class="s" d="M60 122 L40 150 L40 176 M80 120 L100 126"/>
<rect class="s t" x="86" y="118" width="26" height="10"/>`},
{id:"honyakusuru_22",kanji:"翻訳する",kana:"ほんやくする",romaji:"hon'yaku suru",en:"to translate",lesson:22,art:`<rect class="s" x="20" y="50" width="60" height="80" rx="4"/>
<path class="s t" d="M30 70 L70 70 M30 86 L66 86 M30 102 L70 102 M30 118 L58 118"/>
<rect class="s" x="120" y="50" width="60" height="80" rx="4"/>
<path class="s t" d="M130 72 Q140 64 150 72 Q160 80 170 72 M130 92 Q140 84 150 92 Q160 100 170 92 M130 112 Q140 104 150 112"/>
<path class="s r" d="M86 90 L114 90 M104 80 L114 90 L104 100"/>
<line class="s" x1="140" y1="170" x2="176" y2="140"/>`},
{id:"konnafuu_22",kana:"こんなふう",romaji:"konna fuu",en:"like this",lesson:22,art:`<rect class="s" x="80" y="20" width="100" height="70"/>
<path class="s r" d="M100 70 Q120 30 140 60 Q150 74 164 40"/>
<circle class="s" cx="46" cy="60" r="12"/>
<path class="s" d="M46 72 L46 124 L36 170 M46 124 L56 170 M46 86 L86 60"/>
<rect class="s t" x="110" y="130" width="60" height="44"/>
<path class="s t r" d="M118 164 Q128 138 140 156 Q146 166 160 140"/>`},
{id:"jiyuuni_22",kanji:"自由に",kana:"じゆうに",romaji:"jiyuu ni",en:"freely",lesson:22,art:`<path class="s" d="M30 170 L30 100 Q60 60 90 100 L90 170 Z"/>
<path class="s t" d="M50 170 L50 84 M70 170 L70 84"/>
<polygon class="s t" points="90,120 116,110 116,150 90,160"/>
<path class="fr" d="M140 60 Q150 50 160 60 Q150 66 140 60 Z"/>
<path class="s r" d="M150 58 L138 40 M150 58 L168 42"/>
<path class="s t" d="M108 100 Q124 90 134 72"/>`},
{id:"zutto_22",kana:"ずっと",romaji:"zutto",en:"for a long time; all the time",lesson:22,art:`<circle class="s" cx="150" cy="50" r="22"/>
<path class="s" d="M150 50 L150 36 M150 50 L160 56"/>
<circle class="s" cx="50" cy="80" r="11"/>
<path class="s" d="M50 91 L50 136 L42 176 M50 136 L58 176 M50 104 L38 120 M50 104 L62 120"/>
<path class="s r" d="M80 150 L176 150 M164 140 L176 150 L164 160"/>
<path class="s t r" d="M80 140 L80 160"/>`},
{id:"zettaini_22",kanji:"絶対に",kana:"ぜったいに",romaji:"zettai ni",en:"definitely",lesson:22,art:`<circle class="s" cx="80" cy="70" r="13"/>
<path class="s" d="M80 83 L80 136 L68 178 M80 136 L92 178 M80 96 L106 74 L112 52"/>
<circle class="f" cx="112" cy="44" r="8"/>
<path class="s r" d="M150 30 L150 100"/>
<circle class="fr" cx="150" cy="124" r="8"/>
<path class="s t" d="M72 64 L78 68 M88 64 L82 68 M74 78 L86 78"/>`},
{id:"nandomo_22",kanji:"何度も",kana:"なんども",romaji:"nando mo",en:"many times",lesson:22,art:`<rect class="s" x="110" y="20" width="70" height="160"/>
<circle class="s t" cx="168" cy="104" r="4"/>
<circle class="s" cx="50" cy="60" r="12"/>
<path class="s" d="M50 72 L50 126 L40 176 M50 126 L60 176 M50 86 L96 80"/>
<circle class="f" cx="100" cy="80" r="7"/>
<path class="s r" d="M118 64 Q128 80 118 96 M128 56 Q142 80 128 104 M138 48 Q156 80 138 112"/>`},
{id:"mousukoshi_22",kanji:"もう少し",kana:"もうすこし",romaji:"mou sukoshi",en:"a little more",lesson:22,art:`<path class="s" d="M100 110 L108 176 L148 176 L156 110"/>
<path class="s t" d="M104 140 L152 140"/>
<polygon class="s" points="40,40 80,24 104,74 64,90"/>
<path class="s" d="M96 62 L120 88"/>
<path class="fr" d="M124 96 Q120 104 124 108 Q128 104 124 96 Z"/>
<path class="s t r" d="M164 140 L176 140 M164 126 L176 126 M170 126 L170 140"/>`},
{id:"toka_22",kana:"〜とか",romaji:"toka",en:"... for example",lesson:22,art:`<circle class="s" cx="50" cy="146" r="12"/>
<path class="s" d="M50 158 L50 186"/>
<ellipse class="s" cx="120" cy="70" rx="64" ry="44"/>
<circle class="s t" cx="70" cy="128" r="5"/>
<circle class="s" cx="88" cy="66" r="12"/>
<rect class="s" x="110" y="54" width="22" height="26"/>
<circle class="fr" cx="150" cy="70" r="3"/>
<circle class="fr" cx="160" cy="70" r="3"/>
<circle class="fr" cx="170" cy="70" r="3"/>`},
{id:"sonnakotonai_22",kana:"そんなことない",romaji:"sonna koto nai",en:"I don't think so.",lesson:22,art:`<circle class="s" cx="60" cy="70" r="13"/>
<path class="s" d="M60 83 L60 136 L50 178 M60 136 L70 178 M60 96 L84 86 L78 60"/>
<path class="s r" d="M90 50 Q98 60 90 70 M66 48 Q58 58 66 68"/>
<circle class="s" cx="146" cy="70" r="13"/>
<path class="s" d="M146 83 L146 136 L136 178 M146 136 L156 178 M146 96 L122 110"/>
<path class="s t" d="M140 74 Q146 80 152 74"/>`},
{id:"chan_22",kana:"〜ちゃん",romaji:"chan",en:"[suffix for names of children]",lesson:22,art:`<circle class="s" cx="62" cy="46" r="14"/>
<path class="s" d="M62 60 L62 120 M62 120 L50 166 M62 120 L74 166 M62 76 L44 104 M62 76 L104 96"/>
<circle class="s" cx="128" cy="112" r="11"/>
<path class="s" d="M128 123 L128 150 M128 150 L120 172 M128 150 L136 172 M128 130 L116 142 M128 130 L140 142"/>
<path class="fr" d="M128 100 L116 92 L116 106 Z M128 100 L140 92 L140 106 Z"/>
<path class="s t r" d="M150 70 Q150 62 157 64 Q164 62 164 70 Q164 76 157 82 Q150 76 150 70 Z"/>`},
{id:"ookuno_22",kanji:"多くの〜",kana:"おおくの〜",romaji:"ooku no",en:"many ...",lesson:22,art:`<circle class="s" cx="40" cy="120" r="11"/>
<circle class="s" cx="70" cy="110" r="11"/>
<circle class="s" cx="100" cy="122" r="11"/>
<circle class="s" cx="130" cy="108" r="11"/>
<circle class="s" cx="160" cy="120" r="11"/>
<circle class="s" cx="55" cy="150" r="11"/>
<circle class="s" cx="115" cy="152" r="11"/>
<path class="s r" d="M26 86 Q26 70 44 72 L156 72 Q174 70 174 86 M100 72 L100 56"/>`}
];
