/* =======================================================================
   lesson_20.js  —  Doodle Tango vocabulary, Lesson 20  (Genki II)
   Loaded on demand by index.html when the chosen range includes lesson 20.
   Each entry: { id, kana, kanji?, romaji, en, lesson, art? }
     • art present -> plays as a draggable doodle
     • art absent  -> plays as an English text tile (still studiable)
   Safe to edit: fix a reading, tweak a doodle, add a word — keep the shape.
   ===================================================================== */
window.GENKI_LESSONS = window.GENKI_LESSONS || {};
window.GENKI_LESSONS[20] = [
{id:"anime_20",kana:"アニメ",romaji:"anime",en:"animation",lesson:20,art:`<rect class="s" x="30" y="30" width="140" height="100" rx="8"/>
<path class="s" d="M84 130 L72 160 M116 130 L128 160 M60 160 L140 160"/>
<circle class="s" cx="100" cy="84" r="28"/>
<circle class="f" cx="89" cy="80" r="7"/>
<circle class="f" cx="111" cy="80" r="7"/>
<path class="s t" d="M92 100 Q100 106 108 100"/>
<polygon class="fr" points="148,40 152,50 162,52 154,58 156,68 148,62 140,68 142,58 134,52 144,50"/>`},
{id:"shousetsu_20",kanji:"小説",kana:"しょうせつ",romaji:"shousetsu",en:"novel",lesson:20,art:`<path class="s" d="M30 70 Q65 56 100 70 Q135 56 170 70 L170 150 Q135 136 100 150 Q65 136 30 150 Z"/>
<line class="s" x1="100" y1="70" x2="100" y2="150"/>
<path class="s t" d="M44 86 L86 82 M44 100 L86 96 M44 114 L86 110 M114 82 L156 86 M114 96 L156 100 M114 110 L156 114"/>
<path class="fr" d="M124 140 L124 178 L131 170 L138 178 L138 139 Z"/>
<circle class="s t" cx="60" cy="34" r="12"/>
<path class="s t" d="M60 46 L60 58"/>`},
{id:"shumi_20",kanji:"趣味",kana:"しゅみ",romaji:"shumi",en:"hobby; pastime",lesson:20,art:`<path class="fr" d="M60 30 C60 20 46 20 46 32 C46 42 60 48 60 54 C60 48 74 42 74 32 C74 20 60 20 60 30 Z"/>
<circle class="s" cx="60" cy="80" r="13"/>
<path class="s" d="M60 93 L60 140 M60 140 L48 178 M60 140 L72 178 M60 105 L100 115"/>
<path class="s t" d="M100 115 L118 104"/>
<rect class="s" x="120" y="60" width="54" height="60"/>
<path class="s" d="M130 120 L122 178 M164 120 L172 178 M147 120 L147 178"/>
<circle class="s r" cx="147" cy="90" r="12"/>`},
{id:"tsuki_20",kanji:"月",kana:"つき",romaji:"tsuki",en:"moon",lesson:20,art:`<path class="fr" d="M140 22 A38 38 0 1 0 172 84 A40 40 0 0 1 140 22 Z"/>
<path class="s t" d="M40 30 L40 46 M32 38 L48 38 M80 20 L80 32 M74 26 L86 26"/>
<circle class="s" cx="60" cy="124" r="13"/>
<path class="s" d="M60 137 L60 166 M60 166 L50 188 M60 166 L70 188"/>
<path class="s" d="M60 146 L98 112 M60 148 L46 162"/>
<path class="s t" d="M104 106 L118 94"/>`},
{id:"uchuujin_20",kanji:"宇宙人",kana:"うちゅうじん",romaji:"uchuujin",en:"space alien",lesson:20,art:`<ellipse class="s" cx="100" cy="80" rx="34" ry="40"/>
<ellipse class="f" cx="86" cy="80" rx="8" ry="12"/>
<ellipse class="f" cx="114" cy="80" rx="8" ry="12"/>
<path class="s" d="M84 44 L70 20 M116 44 L130 20"/>
<circle class="fr" cx="70" cy="18" r="7"/>
<circle class="fr" cx="130" cy="18" r="7"/>
<path class="s" d="M100 120 L100 160 M100 160 L86 188 M100 160 L114 188 M100 132 L70 150 M100 132 L130 150"/>`},
{id:"sensu_20",kanji:"扇子",kana:"せんす",romaji:"sensu",en:"(hand) fan",lesson:20,art:`<path class="s r" d="M100 160 L34 84 Q100 36 166 84 Z"/>
<path class="s t" d="M100 160 L56 66 M100 160 L78 56 M100 160 L100 52 M100 160 L122 56 M100 160 L144 66"/>
<circle class="f" cx="100" cy="160" r="5"/>
<path class="s" d="M100 166 L100 186 M84 176 L116 176"/>
<path class="s t" d="M24 120 Q34 112 24 104 M16 140 Q26 132 16 124"/>`},
{id:"suniikaa_20",kana:"スニーカー",romaji:"suniikaa",en:"sneakers",lesson:20,art:`<path class="s" d="M30 136 L30 92 Q62 94 82 72 L108 72 Q118 104 166 112 Q182 116 178 136 Z"/>
<rect class="s" x="26" y="136" width="156" height="14" rx="6"/>
<path class="s r" d="M90 84 L104 96 M104 84 L90 96 M98 98 L112 110 M112 98 L98 110"/>
<path class="s t" d="M14 100 L22 100 M10 116 L22 116 M16 130 L22 130"/>
<path class="s t" d="M120 124 L170 124"/>`},
{id:"heddohon_20",kana:"ヘッドホン",romaji:"heddohon",en:"headphones",lesson:20,art:`<circle class="s" cx="100" cy="108" r="40"/>
<path class="s" d="M54 104 Q54 40 100 40 Q146 40 146 104"/>
<rect class="fr" x="44" y="92" width="18" height="34" rx="6"/>
<rect class="fr" x="138" y="92" width="18" height="34" rx="6"/>
<path class="s t" d="M86 124 Q100 134 114 124"/>
<ellipse class="f" cx="160" cy="40" rx="7" ry="5"/>
<path class="s t" d="M166 40 L166 16 L178 22"/>`},
{id:"onigiri_20",kana:"おにぎり",romaji:"onigiri",en:"rice ball",lesson:20,art:`<path class="s" d="M100 32 Q112 32 150 112 Q160 140 132 142 L68 142 Q40 140 50 112 Q88 32 100 32 Z"/>
<rect class="f" x="72" y="112" width="56" height="30"/>
<circle class="fr" cx="100" cy="88" r="12"/>
<path class="s t" d="M78 72 L82 76 M120 70 L116 74 M70 98 L74 98 M128 98 L132 100"/>
<path class="s t" d="M40 170 L160 170"/>`},
{id:"doubutsu_20",kanji:"動物",kana:"どうぶつ",romaji:"doubutsu",en:"animal",lesson:20,art:`<circle class="s" cx="70" cy="80" r="26"/>
<polygon class="s" points="50,62 52,36 68,56"/>
<polygon class="s" points="90,62 88,36 72,56"/>
<path class="s t" d="M44 88 L22 84 M44 94 L22 98 M96 88 L118 84 M96 94 L118 98"/>
<circle class="fr" cx="70" cy="88" r="4"/>
<ellipse class="s" cx="112" cy="140" rx="46" ry="24"/>
<path class="s" d="M82 160 L80 182 M140 160 L142 182"/>
<path class="s r" d="M156 132 Q182 112 170 86"/>`},
{id:"achira_20",kana:"あちら",romaji:"achira",en:"that way (polite)",lesson:20,art:`<circle class="s" cx="50" cy="54" r="13"/>
<path class="s" d="M50 67 L50 120 M50 120 L40 160 M50 120 L60 160 M50 80 L92 74 M50 82 L38 104"/>
<path class="s" d="M92 74 L106 68 M92 74 L106 76"/>
<path class="s r" d="M70 132 L94 132 M106 132 L130 132 M142 132 L156 132 M146 122 L158 132 L146 142"/>
<rect class="s" x="164" y="96" width="22" height="50"/>
<path class="s t" d="M44 68 L50 74 L56 68"/>`},
{id:"kakarinomono_20",kanji:"係の者",kana:"かかりのもの",romaji:"kakari no mono",en:"our person in charge",lesson:20,art:`<circle class="s" cx="130" cy="50" r="14"/>
<path class="s" d="M130 64 L130 118 M130 76 L106 98 M130 76 L154 98"/>
<rect class="fr" x="136" y="80" width="14" height="10"/>
<path class="s t" d="M124 64 L130 74 L136 64"/>
<path class="s" d="M20 118 L180 118 M30 118 L30 180 M170 118 L170 180"/>
<circle class="s t" cx="52" cy="80" r="12"/>
<path class="s t" d="M52 92 L52 118"/>`},
{id:"otaku_20",kanji:"お宅",kana:"おたく",romaji:"otaku",en:"(someone's) home/house",lesson:20,art:`<polygon class="s r" points="30,92 100,36 170,92"/>
<rect class="s" x="44" y="92" width="112" height="86"/>
<rect class="s" x="110" y="120" width="30" height="58"/>
<rect class="s t" x="60" y="110" width="30" height="26"/>
<circle class="s" cx="30" cy="132" r="10"/>
<path class="s" d="M32 142 L44 160 M44 160 L40 184 M44 160 L52 184"/>
<rect class="fr" x="52" y="152" width="14" height="12"/>`},
{id:"ya_20",kanji:"〜屋",kana:"〜や",romaji:"ya",en:"... shop",lesson:20,art:`<rect class="s" x="30" y="70" width="140" height="110"/>
<path class="s r" d="M22 70 L178 70 L178 92 Q165 102 152 92 Q139 102 126 92 Q113 102 100 92 Q87 102 74 92 Q61 102 48 92 Q35 102 22 92 Z"/>
<rect class="s" x="60" y="34" width="80" height="26" rx="4"/>
<path class="s t" d="M100 60 L100 70"/>
<rect class="s" x="110" y="118" width="40" height="62"/>
<rect class="s t" x="46" y="118" width="46" height="36"/>
<circle class="fr" cx="69" cy="136" r="8"/>`},
{id:"shiten_20",kanji:"支店",kana:"してん",romaji:"shiten",en:"branch office",lesson:20,art:`<rect class="s" x="24" y="40" width="64" height="140"/>
<path class="s t" d="M38 58 L50 58 M62 58 L74 58 M38 82 L50 82 M62 82 L74 82 M38 106 L50 106 M62 106 L74 106"/>
<rect class="s" x="48" y="146" width="16" height="34"/>
<path class="s r" d="M88 120 Q116 100 130 120"/>
<rect class="s r" x="130" y="120" width="48" height="60"/>
<polygon class="fr" points="124,120 154,98 184,120"/>
<path class="s" d="M14 180 L190 180"/>`},
{id:"doitsu_20",kana:"ドイツ",romaji:"doitsu",en:"Germany",lesson:20,art:`<path class="s" d="M40 20 L40 186"/>
<rect class="f" x="40" y="24" width="120" height="30"/>
<rect class="fr" x="40" y="54" width="120" height="30"/>
<rect class="s" x="40" y="24" width="120" height="90"/>
<path class="s t" d="M24 186 L56 186"/>`},
{id:"shingou_20",kanji:"信号",kana:"しんごう",romaji:"shingou",en:"traffic light",lesson:20,art:`<rect class="s" x="70" y="16" width="60" height="126" rx="10"/>
<circle class="fr" cx="100" cy="42" r="14"/>
<circle class="s" cx="100" cy="79" r="14"/>
<circle class="s" cx="100" cy="116" r="14"/>
<path class="s" d="M100 142 L100 186 M80 186 L120 186"/>
<path class="s t" d="M60 30 L48 22 M60 42 L44 42 M60 54 L48 62"/>`},
{id:"kado_20",kanji:"角",kana:"かど",romaji:"kado",en:"corner",lesson:20,art:`<path class="s" d="M20 70 L120 70 L120 186 M20 120 L70 120 L70 186"/>
<path class="s t" d="M20 95 L50 95 M95 140 L95 170"/>
<path class="s r" d="M36 96 Q96 96 96 150"/>
<polygon class="fr" points="86,146 106,146 96,164"/>
<circle class="s" cx="150" cy="40" r="11"/>
<path class="s" d="M150 51 L150 88 M150 88 L142 112 M150 88 L158 112 M150 62 L134 74 M150 62 L166 74"/>`},
{id:"ji_20",kanji:"字",kana:"じ",romaji:"ji",en:"letter; character",lesson:20,art:`<rect class="s" x="30" y="60" width="110" height="120"/>
<path class="s r" d="M54 84 L96 84 M76 76 L72 124 Q70 140 56 146 M100 104 Q112 120 104 150 M58 160 L116 160"/>
<path class="s" d="M178 20 L132 96"/>
<ellipse class="f" cx="128" cy="104" rx="6" ry="11"/>
<circle class="s t" cx="172" cy="128" r="12"/>
<path class="s t" d="M166 140 L140 104"/>`},
{id:"oto_20",kanji:"音",kana:"おと",romaji:"oto",en:"sound",lesson:20,art:`<path class="s" d="M40 40 Q40 20 60 20 Q80 20 80 40 L84 96 L36 96 Z"/>
<circle class="f" cx="60" cy="104" r="7"/>
<path class="s r" d="M96 50 Q106 64 96 78 M110 40 Q126 64 110 88 M124 30 Q146 64 124 98"/>
<circle class="s" cx="150" cy="140" r="16"/>
<path class="s" d="M150 156 L150 186 M136 120 L132 108 M150 170 L134 180"/>
<path class="s t" d="M134 122 Q126 132 134 142"/>`},
{id:"omoi_20",kanji:"重い",kana:"おもい",romaji:"omoi",en:"heavy; serious (illness)",lesson:20,art:`<rect class="f" x="60" y="36" width="80" height="50"/>
<circle class="s" cx="100" cy="104" r="13"/>
<path class="s" d="M88 96 L72 84 M112 96 L128 84"/>
<path class="s" d="M100 117 L100 146 M100 146 L80 160 L84 186 M100 146 L120 160 L116 186"/>
<path class="s r" d="M128 104 Q132 112 128 116 Q124 112 128 104 Z M70 106 Q74 114 70 118 Q66 114 70 106 Z"/>
<path class="s t r" d="M62 30 L56 18 M138 30 L144 18"/>`},
{id:"karui_20",kanji:"軽い",kana:"かるい",romaji:"karui",en:"light",lesson:20,art:`<ellipse class="fr" cx="130" cy="44" rx="22" ry="28"/>
<path class="s t" d="M130 72 L118 108"/>
<circle class="s" cx="80" cy="100" r="13"/>
<path class="s t" d="M74 104 Q80 110 86 104"/>
<path class="s" d="M80 113 L80 150 M80 150 L70 186 M80 150 L90 186 M80 122 L118 108 M80 122 L62 138"/>
<path class="s t" d="M30 60 L46 64 M28 76 L44 78"/>`},
{id:"fushigi_20",kanji:"不思議",kana:"ふしぎ",romaji:"fushigi",en:"mysterious",lesson:20,art:`<circle class="s" cx="70" cy="100" r="16"/>
<path class="s" d="M70 116 L70 156 M70 156 L58 188 M70 156 L82 188 M70 126 L52 110 L60 90 M70 126 L92 140"/>
<path class="s t" d="M64 96 L66 98 M76 96 L78 98 M64 108 Q70 106 76 108"/>
<circle class="fr" cx="140" cy="70" r="16"/>
<path class="s r" d="M140 38 L140 26 M140 102 L140 114 M108 70 L96 70 M172 70 L184 70 M118 48 L110 40 M162 48 L170 40"/>
<path class="s t" d="M66 70 Q60 56 72 52 Q84 56 76 66 Q70 72 72 78"/>`},
{id:"oru_20",kana:"おる",romaji:"oru",en:"extra-modest expression for いる",lesson:20,art:`<circle class="s" cx="112" cy="66" r="12"/>
<path class="s" d="M80 112 L102 78 M80 112 L74 160 M80 112 L90 160 M100 82 L108 112"/>
<path class="fr" d="M80 20 Q62 20 62 38 Q62 52 80 70 Q98 52 98 38 Q98 20 80 20 Z"/>
<circle class="s t" cx="80" cy="38" r="6"/>
<path class="s t" d="M30 166 L150 166"/>
<rect class="s t" x="130" y="120" width="40" height="46"/>`},
{id:"mairu_20",kanji:"参る",kana:"まいる",romaji:"mairu",en:"extra-modest expression for いく and くる",lesson:20,art:`<circle class="s" cx="112" cy="66" r="12"/>
<path class="s" d="M80 112 L102 78 M80 112 L74 160 M80 112 L90 160 M100 82 L108 112"/>
<path class="s r" d="M128 140 L146 140 M154 140 L166 140 M158 130 L170 140 L158 150"/>
<path class="s" d="M150 40 L190 40 M156 52 L184 52 M160 40 L160 120 M180 40 L180 120"/>
<path class="s t" d="M30 166 L190 166"/>`},
{id:"mousu_20",kanji:"申す",kana:"もうす",romaji:"mousu",en:"extra-modest expression for いう",lesson:20,art:`<circle class="s" cx="112" cy="66" r="12"/>
<path class="s" d="M80 112 L102 78 M80 112 L74 160 M80 112 L90 160 M100 82 L108 112"/>
<path class="s" d="M126 20 L186 20 L186 64 L150 64 L134 78 L138 64 L126 64 Z"/>
<path class="s r" d="M138 42 Q146 32 154 42 Q162 52 170 42"/>
<path class="s t" d="M30 166 L150 166"/>`},
{id:"itasu_20",kanji:"致す",kana:"いたす",romaji:"itasu",en:"extra-modest expression for する",lesson:20,art:`<circle class="s" cx="112" cy="66" r="12"/>
<path class="s" d="M80 112 L102 78 M80 112 L74 160 M80 112 L90 160 M100 82 L108 112"/>
<rect class="s" x="122" y="112" width="46" height="34"/>
<path class="s r" d="M145 112 L145 146 M122 129 L168 129"/>
<path class="fr" d="M145 112 L132 98 L140 112 Z M145 112 L158 98 L150 112 Z"/>
<path class="s t" d="M30 166 L180 166"/>`},
{id:"itadaku_20",kanji:"頂く",kana:"いただく",romaji:"itadaku",en:"humble expression for もらう; extra-modest expression for たべる and のむ",lesson:20,art:`<circle class="s" cx="70" cy="80" r="13"/>
<path class="s" d="M74 93 L92 128 L80 168 M92 128 L104 168"/>
<path class="s" d="M80 104 L96 66 M86 110 L106 72"/>
<rect class="fr" x="88" y="44" width="34" height="22" rx="3"/>
<path class="s t" d="M105 44 L105 66"/>
<circle class="s" cx="156" cy="70" r="12"/>
<path class="s" d="M156 82 L156 132 L146 168 M156 132 L166 168 M156 96 L124 62"/>`},
{id:"gozaru_20",kana:"ござる",romaji:"gozaru",en:"extra-modest expression for ある",lesson:20,art:`<circle class="s" cx="64" cy="56" r="13"/>
<path class="s" d="M66 69 L70 124 L60 166 M70 124 L80 166"/>
<path class="s" d="M68 84 L108 96"/>
<path class="s t" d="M108 96 L120 90 M108 96 L122 98"/>
<rect class="s" x="128" y="60" width="52" height="100"/>
<path class="s t" d="M128 110 L180 110"/>
<rect class="fr" x="140" y="82" width="26" height="22" rx="3"/>`},
{id:"teoru_20",kana:"〜ておる",romaji:"te oru",en:"extra-modest expression for 〜ている",lesson:20,art:`<circle class="s" cx="96" cy="64" r="13"/>
<path class="s" d="M90 76 L76 118 L76 160 M76 118 L106 120 L106 160"/>
<path class="s" d="M84 92 L128 106"/>
<path class="s" d="M40 110 L170 110 M150 110 L150 160 M60 110 L60 160"/>
<path class="s r" d="M134 40 A18 18 0 1 1 152 58 M152 58 L146 48 M152 58 L162 54"/>
<path class="s t r" d="M104 54 Q112 60 110 70"/>`},
{id:"degozaru_20",kana:"〜でござる",romaji:"de gozaru",en:"extra-modest expression for です",lesson:20,art:`<circle class="s" cx="74" cy="62" r="13"/>
<path class="s" d="M72 75 L68 128 L58 168 M68 128 L80 168"/>
<path class="s" d="M70 90 L86 74"/>
<rect class="s" x="82" y="58" width="10" height="22" rx="3"/>
<path class="s r" d="M112 26 L178 26 L178 70 L136 70 L122 84 L124 70 L112 70 Z"/>
<path class="s t r" d="M130 48 L142 58 L162 38"/>`},
{id:"ukagau_20",kanji:"伺う",kana:"うかがう",romaji:"ukagau",en:"(1) to humbly visit; (2) to humbly ask",lesson:20,art:`<rect class="s" x="122" y="40" width="54" height="124"/>
<circle class="f" cx="132" cy="104" r="4"/>
<circle class="s" cx="64" cy="64" r="13"/>
<path class="s" d="M70 76 L88 120 L76 166 M88 120 L102 166"/>
<path class="s" d="M80 94 L112 92"/>
<path class="s t r" d="M114 72 L104 64 M116 90 L102 90 M114 108 L104 116"/>`},
{id:"magaru_20",kanji:"曲がる",kana:"まがる",romaji:"magaru",en:"to turn (right/left)",lesson:20,art:`<path class="s" d="M40 190 L40 90 L10 90 M80 190 L80 130 L190 130 M10 50 L190 50 M80 90 L190 90"/>
<circle class="s" cx="60" cy="150" r="9"/>
<path class="s" d="M60 159 L60 180"/>
<path class="s r" d="M60 120 L60 112 Q60 70 100 70 L150 70"/>
<path class="s r" d="M138 58 L152 70 L138 82"/>`},
{id:"modoru_20",kanji:"戻る",kana:"もどる",romaji:"modoru",en:"to return; to come back",lesson:20,art:`<rect class="s" x="24" y="120" width="40" height="8"/>
<path class="s" d="M30 128 L30 160 M58 128 L58 160 M24 120 L24 92"/>
<circle class="s" cx="142" cy="78" r="13"/>
<path class="s" d="M142 91 L142 134 L130 168 M142 134 L154 168 M142 104 L124 120"/>
<path class="s r" d="M150 50 Q150 22 104 22 Q66 22 54 70"/>
<path class="s r" d="M42 58 L54 72 L66 60"/>`},
{id:"sashiageru_20",kanji:"差し上げる",kana:"さしあげる",romaji:"sashiageru",en:"humble expression for あげる",lesson:20,art:`<circle class="s" cx="60" cy="96" r="12"/>
<path class="s" d="M66 106 L82 130 L72 168 M82 130 L94 168"/>
<path class="s" d="M70 112 L98 86 M76 118 L104 92"/>
<rect class="fr" x="94" y="64" width="30" height="24" rx="3"/>
<circle class="s" cx="152" cy="44" r="13"/>
<path class="s" d="M152 57 L152 124 L140 168 M152 124 L164 168 M152 76 L130 92"/>`},
{id:"kikoeru_20",kanji:"聞こえる",kana:"きこえる",romaji:"kikoeru",en:"to be audible",lesson:20,art:`<path class="s" d="M60 60 Q60 30 92 30 Q124 30 124 66 Q124 92 100 104 Q90 110 92 130 Q92 150 72 150"/>
<path class="s t" d="M80 66 Q80 50 94 50 Q106 50 106 64 Q106 76 94 80"/>
<path class="s r" d="M144 70 Q154 80 144 90 M156 58 Q174 80 156 102 M168 46 Q194 80 168 114"/>
<circle class="fr" cx="180" cy="160" r="10"/>
<path class="s t r" d="M180 150 L180 136"/>`},
{id:"tsutaeru_20",kanji:"伝える",kana:"つたえる",romaji:"tsutaeru",en:"to convey (message)",lesson:20,art:`<circle class="s" cx="36" cy="80" r="11"/>
<path class="s" d="M36 91 L36 140 M36 140 L28 170 M36 140 L44 170"/>
<circle class="s" cx="100" cy="80" r="11"/>
<path class="s" d="M100 91 L100 140 M100 140 L92 170 M100 140 L108 170"/>
<circle class="s" cx="164" cy="80" r="11"/>
<path class="s" d="M164 91 L164 140 M164 140 L156 170 M164 140 L172 170"/>
<path class="s r" d="M46 56 Q68 36 90 56 M84 46 L90 56 L80 58 M110 56 Q132 36 154 56 M148 46 L154 56 L144 58"/>`},
{id:"mataseru_20",kanji:"待たせる",kana:"またせる",romaji:"mataseru",en:"to keep (someone) waiting",lesson:20,art:`<circle class="s" cx="60" cy="74" r="12"/>
<path class="s" d="M60 86 L60 134 L50 168 M60 134 L72 160 L82 160 M60 100 L44 116 M60 100 L76 112"/>
<circle class="s" cx="60" cy="34" r="16"/>
<path class="s r" d="M60 34 L60 24 M60 34 L70 38"/>
<circle class="s" cx="150" cy="100" r="11"/>
<path class="s" d="M150 111 L140 140 L124 166 M140 140 L156 168 M146 120 L126 116 M146 120 L166 128"/>
<path class="s t r" d="M172 100 L186 100 M170 112 L188 112"/>`},
{id:"tsuzukeru_20",kanji:"続ける",kana:"つづける",romaji:"tsuzukeru",en:"to continue",lesson:20,art:`<circle class="s" cx="40" cy="78" r="11"/>
<path class="s" d="M42 89 L48 124 L34 156 M48 124 L66 148 M44 100 L64 92 M44 100 L28 114"/>
<path class="s" d="M14 162 L190 162"/>
<path class="s r" d="M76 120 L180 120"/>
<path class="s r" d="M168 108 L182 120 L168 132"/>
<path class="s t r" d="M96 100 L108 100 M124 100 L136 100 M152 100 L164 100"/>`},
{id:"koukansuru_20",kanji:"交換する",kana:"こうかんする",romaji:"koukan suru",en:"to exchange",lesson:20,art:`<circle class="s" cx="40" cy="70" r="11"/>
<path class="s" d="M40 81 L40 130 L30 166 M40 130 L50 166 M40 96 L64 104"/>
<circle class="s" cx="160" cy="70" r="11"/>
<path class="s" d="M160 81 L160 130 L150 166 M160 130 L170 166 M160 96 L136 104"/>
<rect class="fr" x="66" y="40" width="20" height="18"/>
<circle class="fr" cx="124" cy="50" r="10"/>
<path class="s r" d="M84 70 Q100 90 120 72 M118 64 L122 72 L112 74 M116 34 Q100 18 80 34 M82 26 L78 34 L88 36"/>`},
{id:"henpinsuru_20",kanji:"返品する",kana:"へんぴんする",romaji:"henpin suru",en:"to return (merchandise)",lesson:20,art:`<path class="s" d="M100 120 L190 120 M100 120 L100 170"/>
<circle class="s" cx="150" cy="80" r="11"/>
<path class="s" d="M150 91 L150 120 M150 100 L130 108"/>
<circle class="s" cx="40" cy="80" r="11"/>
<path class="s" d="M40 91 L40 140 L30 170 M40 140 L50 170 M40 104 L72 108"/>
<rect class="s" x="72" y="96" width="30" height="24"/>
<path class="s r" d="M60 60 Q100 30 140 50 M58 60 L66 50 M58 60 L70 64"/>`},
{id:"seikatsusuru_20",kanji:"生活する",kana:"せいかつする",romaji:"seikatsu suru",en:"to lead a life",lesson:20,art:`<path class="s" d="M30 100 L80 60 L130 100 M40 92 L40 160 L120 160 L120 92"/>
<rect class="s t" x="56" y="118" width="22" height="42"/>
<circle class="s" cx="100" cy="116" r="8"/>
<path class="s" d="M100 124 L100 148 M100 132 L90 140 M100 132 L112 126"/>
<circle class="fr" cx="160" cy="44" r="14"/>
<path class="s r" d="M150 90 Q176 110 160 140 M152 134 L160 142 L168 132"/>`},
{id:"kai_20",kanji:"〜階",kana:"〜かい",romaji:"kai",en:"... th floor",lesson:20,art:`<rect class="s" x="50" y="30" width="80" height="140"/>
<path class="s t" d="M50 58 L130 58 M50 86 L130 86 M50 114 L130 114 M50 142 L130 142"/>
<rect class="fr" x="50" y="58" width="80" height="28"/>
<path class="s" d="M80 170 L80 152 L100 152 L100 170"/>
<path class="s r" d="M156 150 L156 70 M144 82 L156 68 L168 82"/>`},
{id:"ikkai_20",kanji:"一階",kana:"いっかい",romaji:"ikkai",en:"first floor",lesson:20,art:`<rect class="s" x="50" y="30" width="100" height="140"/>
<path class="s t" d="M50 65 L150 65 M50 100 L150 100 M50 135 L150 135"/>
<rect class="fr" x="50" y="135" width="100" height="35"/>
<path class="s" d="M90 170 L90 146 L110 146 L110 170"/>
<path class="s" d="M14 170 L186 170"/>`},
{id:"mitaina_20",kana:"〜みたいな",romaji:"mitaina",en:"X like ...",lesson:20,art:`<ellipse class="s" cx="96" cy="120" rx="44" ry="24"/>
<circle class="s" cx="150" cy="90" r="20"/>
<path class="fr" d="M136 76 L138 54 L152 72 Z M156 72 L168 54 L168 78 Z"/>
<path class="s t r" d="M160 96 L186 92 M160 102 L186 104"/>
<path class="s" d="M70 140 L66 170 M90 142 L90 170 M114 142 L116 170 M128 136 L132 168"/>
<path class="s" d="M52 112 Q30 100 36 80"/>`},
{id:"mata_20",kana:"また",romaji:"mata",en:"again",lesson:20,art:`<circle class="s" cx="80" cy="70" r="13"/>
<path class="s" d="M80 83 L80 132 L70 168 M80 132 L90 168 M80 96 L60 116"/>
<path class="s" d="M80 96 L104 70 L108 50"/>
<path class="s t" d="M112 44 L118 38 M100 40 L98 32"/>
<path class="s r" d="M150 80 A22 22 0 1 1 128 102"/>
<path class="s r" d="M120 92 L128 104 L140 96"/>`},
{id:"dewa_20",kana:"では",romaji:"dewa",en:"well then (polite)",lesson:20,art:`<circle class="s" cx="70" cy="74" r="13"/>
<path class="s" d="M70 87 L70 134 L60 168 M70 134 L80 168 M70 100 L52 118"/>
<path class="s" d="M70 100 L96 88"/>
<path class="s t" d="M96 88 L106 78 M96 88 L108 86"/>
<path class="s r" d="M110 30 L180 30 L180 70 L136 70 L122 84 L124 70 L110 70 Z"/>
<path class="s t r" d="M130 50 L150 50 M144 42 L152 50 L144 58"/>`},
{id:"dekireba_20",kana:"できれば",romaji:"dekireba",en:"if possible",lesson:20,art:`<circle class="s" cx="80" cy="64" r="13"/>
<path class="s" d="M80 77 L80 128 L70 166 M80 128 L90 166"/>
<path class="s" d="M80 92 L98 104 L92 84 M80 92 L62 104 L76 84"/>
<path class="s t" d="M74 60 L78 62 M86 60 L82 62"/>
<rect class="s r" x="124" y="40" width="44" height="44" rx="4"/>
<path class="s t r" d="M132 62 L144 74 L162 48"/>`},
{id:"makotoni_20",kanji:"誠に",kana:"まことに",romaji:"makoto ni",en:"really (very polite)",lesson:20,art:`<circle class="s" cx="120" cy="100" r="12"/>
<path class="s" d="M110 94 L70 80 L66 124 L56 168 M66 124 L78 168"/>
<path class="s" d="M88 88 L96 120"/>
<path class="s" d="M24 168 L176 168"/>
<path class="s t r" d="M142 76 L152 66 M146 90 L160 88 M140 62 L142 50"/>
<path class="fr" d="M30 50 Q30 40 40 40 Q50 40 50 52 Q50 40 60 40 Q70 40 70 50 Q70 64 50 78 Q30 64 30 50 Z"/>`},
{id:"yoroshikattara_20",kana:"よろしかったら",romaji:"yoroshikattara",en:"if it is okay (polite)",lesson:20,art:`<circle class="s" cx="64" cy="70" r="13"/>
<path class="s" d="M66 83 L72 130 L62 168 M72 130 L84 168"/>
<path class="s" d="M68 98 L110 100 M70 108 L110 112"/>
<path class="fr" d="M112 92 L136 92 L132 120 L116 120 Z"/>
<path class="s t r" d="M118 84 Q114 76 120 70 M128 84 Q124 76 130 70"/>
<circle class="s" cx="164" cy="72" r="12"/>
<path class="s" d="M164 84 L164 132 L154 168 M164 132 L174 168"/>`},
{id:"kashikomarimashita_20",kana:"かしこまりました",romaji:"kashikomarimashita",en:"Certainly.",lesson:20,art:`<circle class="s" cx="112" cy="72" r="12"/>
<path class="s" d="M104 82 L78 70 L72 124 L62 168 M72 124 L84 168"/>
<path class="s" d="M84 82 L104 104"/>
<path class="s" d="M36 50 L76 50"/>
<path class="s t" d="M56 50 L48 76"/>
<path class="s r" d="M130 24 L184 24 L184 60 L150 60 L138 74 L140 60 L130 60 Z"/>
<path class="s t r" d="M146 42 L156 52 L172 34"/>`},
{id:"shitsureishimashita_20",kanji:"失礼しました",kana:"しつれいしました",romaji:"shitsurei shimashita",en:"I'm very sorry.",lesson:20,art:`<rect class="s" x="120" y="30" width="56" height="140"/>
<circle class="f" cx="130" cy="100" r="4"/>
<circle class="s" cx="88" cy="80" r="12"/>
<path class="s" d="M80 90 L66 84 L60 128 L50 168 M60 128 L72 168"/>
<path class="s" d="M64 100 L84 112"/>
<path class="s r" d="M98 74 Q104 62 104 74 Q104 80 98 74 Z"/>
<path class="s t r" d="M40 70 L20 70 M28 62 L20 70 L28 78"/>`},
{id:"moushiwakearimasen_20",kanji:"申し訳ありません",kana:"もうしわけありません",romaji:"moushiwake arimasen",en:"You have my apologies. (polite)",lesson:20,art:`<circle class="s" cx="132" cy="112" r="12"/>
<path class="s" d="M120 110 L74 106 L70 166 M74 106 L62 166"/>
<path class="s" d="M100 110 L110 140 M90 108 L98 140"/>
<path class="s" d="M24 168 L176 168"/>
<path class="fr" d="M156 90 Q152 98 156 102 Q160 98 156 90 Z"/>
<path class="s t r" d="M146 72 L152 62 M160 80 L172 74"/>`}
];
