'use strict';
(()=>{
const localMedia={}; function media(n){return localMedia[n]||'./media/'+n}
const rows=t=>t.trim().split('\n').map(l=>l.split('|'))
const db=rows(`キンギョ|Goldfish|round|ff793c|fff4cf|calico|veil|107|22|64|cruise|フナの仲間から生まれた魚。大きな尾びれを扇のように広げて向きを変える。|A relative of the crucian carp, this fish fans out its broad tail to turn.
ネオンテトラ|Neon tetra|slim|ed4252|53fbff|glow|fork|51|24|42|school|目から尾へ走る青い線が、薄暗い森の小川でもきらりと光る。|A blue streak from eye to tail catches the faint light of forest streams.
ベタ|Siamese fighting fish|oval|399eed|ff5573|edge|flow|103|27|48|surface|オスは水面に小さな泡を集めて巣を作り、卵をそっと運び込む。|The male builds a raft of bubbles at the surface and gently carries the eggs into it.
エンゼルフィッシュ|Freshwater angelfish|angel|ffefc6|25355d|bars|ribbon|96|27|56|float|背びれと尻びれが上下に伸び、横から見るとひし形。細い隙間もすり抜ける。|Its dorsal and anal fins form two points of a diamond. Its slim body slips through narrow gaps.
ニシキゴイ|Koi carp|carp|fff1d6|ff5834|calico|fork|135|21|72|cruise|口元の二対のひげは、底の砂から食べ物を探し出す手がかりになる。|Two pairs of barbels around its mouth help it find food in the sand.
ディスカス|Discus|disc|ff9250|5ff0ef|wave|round|104|29|43|float|親の体から出る栄養たっぷりの粘液を、稚魚たちが集まってついばむ。|The fry gather around their parents to graze on a nourishing coating on their skin.
グッピー|Guppy|slim|51cfed|ff9237|spots|fan|63|25|68|surface|オスは大きな尾びれを広げ、体をＳ字に曲げてメスにアピールする。|The male flares his tail and bends into an S to catch a female's eye.
パールグラミー|Pearl gourami|oval|edac65|fffbd6|dots|lance|92|26|52|hide|真珠を散らしたような体。糸のような腹びれの先で、葉の表面を探る。|Pearl-like flecks cover its flanks. Threadlike pelvic fins feel their way over leaves.
クラウンローチ|Clown loach|torpedo|ffac34|21334d|bars|fork|94|27|37|bottom|太い黒帯が三本ある。仲間と寄り添って横倒しで眠ることもある。|Three dark bands wrap around this loach. It sometimes sleeps on its side beside friends.
ラスボラ・ヘテロモルファ|Harlequin rasbora|oval|ff9e74|283052|saddle|fork|55|25|48|school|くさび形の黒い模様が目印。産卵のときは逆さまになって葉の裏に卵をつける。|Look for the black wedge on its side. It turns upside down to lay eggs under a leaf.
カージナルテトラ|Cardinal tetra|torpedo|27c9ef|ff3849|stripe|short|55|27|35|school|ネオンテトラと見比べてみよう。おなかの赤が、えらのすぐ下まで続いている。|Compare it with a neon tetra. The red along its belly reaches all the way to the gills.
ラミーノーズテトラ|Rummy-nose tetra|slim|e4e1d6|e73735|mask|fork|54|26|44|school|赤い鼻先をそろえて一斉に方向転換する。尾びれには白黒のしまがある。|A school turns as one, red noses pointing the same way and striped tails trailing behind.
ブラックテトラ|Black skirt tetra|disc|b7cad9|324064|bars|veil|67|24|50|school|幅の広い黒い尻びれが、ひらひらと揺れるスカートに見える。|Its broad, dark anal fin ripples like the hem of a skirt.
レモンテトラ|Lemon tetra|oval|f5e36d|4a4756|edge|fork|52|25|55|school|光を通すレモン色の体に、目の上半分の赤が小さなアクセント。|The upper half of each eye glows red against a translucent lemon body.
コンゴテトラ|Congo tetra|oval|68cfd5|ffbc58|glow|flow|82|25|46|school|オスの尾びれは中央だけが長く伸び、泳ぐたびに薄絹のようになびく。|The middle rays of the male's tail grow into a trailing streamer of silk.
シルバーハチェット|Common hatchetfish|round|dce9ec|6687a7|stripe|fork|61|25|39|surface|手おのに似た胸には大きな筋肉があり、胸びれを使って水面から跳ねる。|Powerful muscles in its hatchet-shaped chest drive the fins that launch it out of the water.
スリーラインペンシル|Three-lined pencilfish|slim|f8c078|473446|stripe|short|58|26|32|hide|鉛筆のように細長い体の横線は、夜になるとぼんやりした斑点に変わる。|The long stripes on this pencil-thin fish break up into dusky blotches at night.
ブラインドケーブカラシン|Blind cave tetra|oval|ffcebf|fff6ee|plain|round|65|23|10|cruise|光の届かない洞窟で暮らし、体の側線で水の動きを感じ取って進む。|In lightless caves, a sensory line down each side picks up tiny movements in the water.
シルバーダラー|Silver dollar|disc|b5dbe9|ffffcf|glow|lance|102|26|59|school|銀貨のように丸く薄い。ピラニアに近い仲間だが、水草などを好んで食べる。|Flat and round as a coin, this relative of the piranha has a taste for aquatic plants.
ブリーディングハートテトラ|Bleeding heart tetra|round|f6bec8|ce254f|eye|spike|70|26|36|float|胸にある赤い印が名前の由来。オスの背びれは鎌のように反り返る。|A red mark on the chest gives this fish its name. The male's dorsal fin curves like a sickle.
ドワーフグラミー|Dwarf gourami|disc|ff7650|47dbed|tiger|ribbon|73|26|45|hide|オスは泡の巣に細かな水草のかけらを編み込み、浮き草の間に固定する。|The male weaves bits of greenery into a bubble nest and anchors it among floating plants.
ハニードワーフグラミー|Honey gourami|oval|ffc645|674128|mask|lance|58|26|43|surface|求愛の季節になると、はちみつ色のオスの喉からおなかに黒い色が広がる。|At courtship time, a dark patch spreads from the honey-colored male's throat to his belly.
キッシンググラミー|Kissing gourami|round|f6aeab|ffe4d5|plain|fan|103|25|60|cruise|厚い唇を押しつけ合う姿はキスそっくり。実は相手と力比べをしている。|When two of these fish press their thick lips together in a kiss, they are testing each other's strength.
チョコレートグラミー|Chocolate gourami|disc|76413a|f7cb80|band|short|59|28|23|hide|落ち葉が積もる茶色い水にすむ。卵を口に含んで守るのはメスの役目。|In waters stained brown by fallen leaves, the female shelters her eggs in her mouth.
ピグミーグラミー|Sparkling gourami|slim|6b9788|8bfff6|dots|lance|43|26|34|hide|小さな体でも、胸びれの付け根を動かしてコロコロと音を出せる。|This tiny fish makes a soft, rolling croak by moving tendons at the base of its pectoral fins.
スリースポットグラミー|Three-spot gourami|oval|77b6e8|273665|spots|ribbon|92|26|58|float|体の黒い点は二つ。目を三つ目の点に見立てると名前の謎が解ける。|Only two dark spots sit on its side. Count the eye as a third and the name makes sense.
ハーフオレンジレインボー|Boeseman's rainbowfish|oval|5389d2|ff9a35|band|fork|88|26|73|school|ニューギニアの湖にすむ。成長したオスは体の前後で青と橙に色が分かれる。|In the lakes of New Guinea, mature males develop a blue front half and a vivid orange rear.
ネオンドワーフレインボー|Dwarf neon rainbowfish|round|53c7ff|fb6054|edge|fork|63|25|70|dart|朝日が差し込むと、青い鱗をきらめかせて水草のそばで求愛する。|In the first rays of morning, males flash their blue scales as they court among the plants.
ニューギニアレインボー|Threadfin rainbowfish|slim|9cded6|eeb148|edge|ribbon|68|26|58|float|オスは背びれと尻びれの長い糸を、傘を開くようにぱっと広げて見せる。|The male spreads the long threads of his dorsal and anal fins like the ribs of an umbrella.
ポポンデッタ・フルカタ|Forktail blue-eye|torpedo|ade7ea|ffe34a|edge|fork|57|25|75|surface|青い目のすぐ後ろで、黄色い胸びれを小さな耳のようにぴょこぴょこ動かす。|Just behind its blue eyes, its yellow pectoral fins flutter like little ears.
ラミレジィ|Ram cichlid|oval|ffd266|278ccc|dots|spike|66|29|51|bottom|つがいで平たい石を掃除して卵を並べ、交代でひれをあおいで水を送る。|A pair cleans a flat stone for its eggs, then takes turns fanning fresh water over them.
アピストグラマ・カカトゥオイデス|Cockatoo dwarf cichlid|torpedo|dfb770|ee4d28|tiger|spike|75|25|41|hide|オスが背びれの前の方を逆立てると、オウムの冠羽にそっくり。|The tall rays at the front of the male's dorsal fin stand up like a cockatoo's crest.
ペルヴィカクロミス・プルケール|Kribensis|oval|aba363|cd3476|spots|lance|76|25|47|hide|メスは紫に染まったおなかを丸く曲げて、巣穴の近くでオスを誘う。|The female bends her body to show off her purple belly and lure a mate to her cave.
オスカー|Oscar|oval|443947|f98a39|tiger|round|123|26|51|cruise|尾の付け根にもう一つの目のような模様があり、背後から来る魚を惑わせる。|An eyespot near the tail can confuse fish approaching from behind.
フロントーサ|Humphead cichlid|round|aed6ef|203155|bars|flow|122|25|28|float|タンガニーカ湖の深い場所で暮らす。年を重ねると額のこぶが大きくなる。|In the depths of Lake Tanganyika, this cichlid develops a larger forehead hump with age.
レモンシクリッド|Lemon cichlid|torpedo|ffdb34|f7ffb6|edge|short|83|25|63|hide|岩のすき間が大好き。巣穴の天井に産みつけた卵をメスが見守る。|At home in a rocky crevice, the female stands guard over eggs stuck to the cave ceiling.
イエローラブ|Electric yellow cichlid|oval|ffd22c|26344a|edge|spike|84|25|67|bottom|黒く縁どられた背びれが目印。細い歯で岩の割れ目から小さな虫をつまみ出す。|A dark trim runs along the dorsal fin. Fine teeth pick tiny invertebrates from cracks in rock.
デマーソニー|Demasoni cichlid|oval|253781|4ebcfe|bars|round|69|26|64|dart|マラウイ湖の岩場では、岩の曲面に沿って逆さになりながら藻をかじる。|On the rocky shores of Lake Malawi, it follows the contours of a boulder, even grazing upside down.
ネオランプロローグス・ブリシャルディ|Princess of Burundi|torpedo|e4c9aa|94ecfa|edge|ribbon|91|25|53|school|尾びれの両端が糸のように伸びる。先に生まれた子が年下のきょうだいの世話を手伝う。|Delicate threads trail from both tips of the tail. Older offspring help raise their younger siblings.
セベラム|Banded cichlid|disc|b9c875|4a7359|bars|lance|109|27|46|float|アマゾンの水が森にあふれる季節には、水に落ちた果実もごちそうになる。|When the Amazon floods the forest, fruit falling into the water becomes a feast.
スマトラ|Tiger barb|round|ffb563|2a2436|bars|fork|65|25|65|dart|目を横切る線を含めて黒帯は四本。休むときには頭を少し下に傾ける。|One of its four dark bands crosses the eye. At rest it often tilts its head down a little.
チェリーバルブ|Cherry barb|oval|ff5e45|672d43|stripe|fork|54|24|41|hide|スリランカの木陰の多い小川にすみ、オスは求愛のときに深い桜桃色になる。|A native of shaded streams in Sri Lanka, the male turns deep cherry red during courtship.
デニソンバルブ|Denison barb|torpedo|e6dfb3|ef3c37|stripe|fork|97|23|70|school|インド南西部の流れの速い川で、鼻先から赤い線を引くように群れで泳ぐ。|Schools streak through fast rivers in southwestern India, each fish sporting a red line from its snout.
ゼブラダニオ|Zebra danio|slim|4058a5|f9e6ac|stripe|fork|54|24|74|dart|横じまは尾びれの先まで続く。朝になると浅い場所で追いかけっこが始まる。|Stripes run right to the tips of the tail. At dawn the chase begins in the shallows.
ミクロラスボラ・ハナビ|Celestial pearl danio|slim|345784|ffe9a1|dots|round|42|23|54|hide|ミャンマーの水草が茂る浅瀬にすむ。オス同士はひれを広げて円を描くように泳ぐ。|In plant-filled shallows in Myanmar, males circle each other with their fins spread wide.
アカヒレ|White cloud mountain minnow|slim|99b6aa|ff514c|edge|fork|48|20|67|school|中国の白雲山で見つかった小魚。若いころは体の横に青白い線が浮かぶ。|First found on China's White Cloud Mountain, juveniles wear a luminous blue line along each side.
ボララス・ブリジッタエ|Chili rasbora|torpedo|fc5441|3a3047|stripe|round|40|26|28|school|ボルネオの泥炭湿地にすむ。大人になっても指先ほどの大きさだ。|This resident of Borneo's peat swamps stays about the size of a fingertip even as an adult.
シザーステールラスボラ|Scissortail rasbora|torpedo|bbd8da|263952|band|fork|89|25|61|school|二つに分かれた尾びれを、はさみの刃のように開いたり閉じたりする。|The two lobes of its tail open and close like a pair of scissors.
バラシャーク|Bala shark|shark|d1e4e7|193458|edge|fork|120|25|76|school|三角の背びれはサメにそっくり。大きな銀の鱗をもつコイの仲間だ。|A triangular dorsal fin gives it a shark's silhouette. Its large silver scales belong to a relative of the carp.
レッドテールブラックシャーク|Redtail shark|shark|223145|ff5632|edge|short|96|25|46|bottom|真っ黒な体に赤い尾びれ。下を向いた口で石の表面をこするように食べる。|A scarlet tail stands out against a jet-black body. Its downward-facing mouth scrapes food from stones.
ソードテール|Green swordtail|torpedo|79cf9f|dc614c|stripe|lance|92|24|69|surface|オスの尾びれは下の部分だけが剣のように長く伸びる。|In males, the lower part of the tail grows into a long, slender sword.
プラティ|Southern platyfish|round|ff944b|542d43|saddle|fan|61|24|71|cruise|短くてふっくらした体をもつ。お母さんのおなかから、泳げる姿の子が生まれる。|A platy has a short, rounded body. Its young are ready to swim the moment they are born.
セイルフィンモーリー|Sailfin molly|carp|68cabe|ffe69e|net|fan|94|26|81|surface|オスは帆船のように大きな背びれを立て、メスの前をゆったり横切る。|The male hoists his sail-like dorsal fin and glides past a female.
エンドラーズ・ライブベアラー|Endler's livebearer|slim|35e8bc|ff733a|calico|short|45|26|66|dart|ベネズエラの潟湖にすむ。小柄なオスの脇腹には鮮やかな色のかけらが並ぶ。|In coastal lagoons of Venezuela, tiny males flash a mosaic of bright colors along their sides.
デルモゲニー|Wrestling halfbeak|slim|a5d5cf|e76043|mask|short|76|26|60|surface|くちばしのように下あごだけが長い。水面に落ちた虫を下からねらう。|Only the lower jaw extends into a beak. It stalks insects that have fallen onto the surface.
クラウンキリー|Clown killifish|slim|ffdeb1|302c47|bars|lance|45|25|39|surface|縞模様の小さな魚。オスの尾びれはロケットの炎のように中央がとがる。|The male of this tiny striped fish has a tail that tapers to a point like a rocket flame.
アフリカンランプアイ|Norman's lampeye|slim|bfe2cf|72e8ff|glow|short|46|24|45|school|目の上の青い部分が光を反射し、暗い水草の前で小さなランプのように見える。|A reflective blue patch at the top of each eye shines like a tiny lamp against dark plants.
アフィオセミオン・オーストレリィ|Lyretail killifish|torpedo|ff9e48|b92f33|spots|ribbon|65|23|37|hide|ガボンなどの森の水辺で暮らす。オスの尾びれは古い竪琴のような形になる。|Found in forest waters in Gabon and nearby countries, the male grows a tail shaped like an ancient lyre.
ノソブランキウス・フルゼリ|Turquoise killifish|oval|46d8c1|d63138|net|round|59|25|52|dart|雨季だけ現れる池で育つ。卵は乾季のあいだ土の中で次の雨を待つ。|It grows up in seasonal pools. Its eggs wait in the soil through the dry season for the next rains.
アプロケイルス・リネアートゥス|Striped panchax|torpedo|c7ca64|455339|bars|round|80|25|57|surface|平らな頭と上向きの口を水面に寄せ、近くを飛ぶ虫に飛びつく。|With its flat head and upturned mouth close to the surface, it leaps for passing insects.
コリドラス・パンダ|Panda cory|cat|ffe5c7|352f3b|mask|short|60|23|46|bottom|目を包む黒い模様がパンダそっくり。仲間と並んで砂にひげを差し込む。|With dark patches around its eyes like a panda, it sifts sand with its whiskers alongside its companions.
コリドラス・アエネウス|Bronze cory|cat|ca9063|498780|saddle|fork|65|24|53|bottom|青銅色の背中を光らせて水面へひと泳ぎ。空気を飲み、腸からも酸素を取り込める。|A flash of bronze shoots to the surface for a gulp of air. Its gut can absorb oxygen too.
コリドラス・ピグミー|Pygmy cory|cat|cee7dc|393c4a|stripe|short|42|24|44|school|底を歩く仲間が多い中、この小さなコリドラスは水の中ほどにも群れで泳ぎ出す。|Most of its cousins stay on the bottom, but this tiny cory ventures into midwater in schools.
オトシンクルス|Dwarf suckermouth catfish|flat|e0d0a6|574944|stripe|fork|49|24|52|bottom|吸盤のような口で葉にぴたりとつき、薄く生えた藻を少しずつ削り取る。|It clings to a leaf with a sucker-like mouth, patiently scraping away the fine film of algae.
インペリアルゼブラプレコ|Zebra pleco|flat|f7ebdc|22253a|tiger|spike|76|29|27|hide|白と黒の線がひれの先まで走る。シングー川の流れの中で岩の割れ目に身を寄せる。|Black and white lines extend to the fin tips. It shelters in cracks among rocks in the fast-flowing Xingu River.
ブッシープレコ|Bristlenose pleco|flat|735442|e2c58a|dots|fan|85|25|32|night|成長したオスの鼻先には、木の枝のように分かれた柔らかい突起が生える。|Mature males grow soft, branching bristles on the snout that look like tiny twigs.
サカサナマズ|Upside-down catfish|cat|b29579|443244|calico|fork|71|25|26|night|おなかを上にして葉の裏を探る。上を向くおなかの方が背中よりも濃い色だ。|It swims belly up to search the undersides of leaves. Its upward-facing belly is darker than its back.
トランスルーセントグラスキャット|Glass catfish|cat|a4dce8|edfaff|plain|fork|78|25|31|school|体が透き通り、背骨まで見える。流れに顔を向け、仲間と同じ場所に浮かぶ。|Its body is so clear you can see its spine. Groups hover in place facing the current.
ピクタスキャット|Pictus catfish|cat|c1d8ef|253549|spots|fork|89|25|36|night|銀地に黒の水玉模様。長いひげを左右に広げ、暗がりの川底を探って回る。|Long whiskers spread out on either side of this silver, spotted catfish as it explores the riverbed in the dark.
ファロウェラ|Twig catfish|slim|bba07a|6b503a|stripe|lance|106|25|43|hide|細長い鼻先を伸ばして枝に寄り添うと、どこまでが魚か見分けにくい。|When its long snout rests alongside a twig, it is hard to tell where the fish ends and the wood begins.
クーリーローチ|Kuhli loach|eel|ffb46c|382635|band|short|81|26|19|night|しましまの細い体をくねらせ、日が暮れると落ち葉の下から顔を出す。|At dusk, this slender banded loach wriggles out from under the leaf litter.
パキスタンローチ|Yoyo loach|torpedo|e5cca4|422d41|net|fork|85|25|40|bottom|幼いころの模様には、アルファベットのＹとＯを並べたような形が見つかる。|Look closely at a youngster and you may spot the letters Y and O in its markings.
ゼブラローチ|Zebra loach|torpedo|f5c27d|654339|tiger|fork|75|25|42|bottom|インドの川底にすむ。斜めに走る細いしまには、途中で二股に分かれるものもある。|This loach from Indian riverbeds wears fine diagonal stripes, some of which split in two.
セウェリア・リネオラータ|Reticulated hillstream loach|flat|794b31|ffc966|net|fan|66|23|71|bottom|平たい体と広げた胸びれや腹びれで岩に密着し、急な流れの中で藻を食べる。|A flat body and broad paired fins help it hug the rocks and graze in racing water.
エレファントノーズ|Peters' elephantnose fish|carp|392e43|e7e3bf|band|fork|100|26|21|night|象の鼻のように見えるのは下あごの突起。弱い電気で周りを探りながら砂をつつく。|Its trunk grows from the lower jaw. It probes the sand while sensing its surroundings with a weak electric field.
ブラックゴースト|Black ghost knifefish|eel|232541|f3eee4|band|flow|123|26|20|night|おなかの長いひれに波を送って進む。波の向きを逆にすれば、後ろにも泳げる。|A wave travels along the long fin under its belly. Reversing the wave lets it glide backward.
アベニーパファー|Pea puffer|puffer|e6c141|44563f|spots|round|44|26|50|hide|インドの川にすむ小さなフグ。左右の目を別々に動かして小さな貝を探す。|This tiny puffer from India can swivel each eye independently as it searches for little snails.
パントドン|African butterflyfish|flat|b78e67|4d3942|calico|fan|83|26|35|surface|水面を上からのぞくと、左右に大きく開いた胸びれがチョウの羽のように見える。|Seen from above, the broad pectoral fins spread like butterfly wings just beneath the surface.
リーフフィッシュ|South American leaffish|angel|b79a59|6b4d39|wave|short|81|26|27|float|下あごから出た細い突起まで葉柄にそっくり。枯れ葉にまぎれて斜めに漂う。|Even the little projection from its chin resembles a leaf stalk as it drifts at an angle among fallen leaves.
アミメウナギ|Reedfish|eel|9d9e54|4e5737|net|short|119|26|28|night|細長い体をアシの間に通し、ときどき鼻先を水面に出して肺で息をする。|It threads its long body through reeds and occasionally surfaces to take a breath with its lungs.
ポリプテルス・セネガルス|Senegal bichir|eel|c1b48a|756342|net|spike|110|26|33|bottom|背中には小さな旗のようなひれがずらり。肉厚の胸びれを使って底を歩くように進む。|A row of little flags lines its back. Fleshy pectoral fins let it walk along the bottom.
シルバーアロワナ|Silver arowana|slim|bedde3|ffbb91|net|flow|132|27|57|surface|上を向いた大きな口を開け、水辺の枝に止まった虫をジャンプして捕まえる。|With a leap and a snap of its upturned mouth, it can pluck insects from overhanging branches.
スポッテッドガー|Spotted gar|torpedo|bcb480|373b36|spots|round|116|23|61|float|細長い口を水草の間に隠して待つ。体を覆う硬い鱗はひし形をしている。|It waits among plants with its long jaws concealed. Hard diamond-shaped scales cover its body.
ピラルク|Arapaima|carp|659f8e|ed7452|net|round|135|28|63|surface|アマゾンの巨大魚。空気を取り込むため、水面に大きな頭を出して息を継ぐ。|This Amazon giant lifts its massive head to the surface for regular breaths of air.
モトロ|Ocellate river stingray|ray|815342|ffad54|eye|flow|118|27|41|bottom|丸い体のふちを波打たせて砂に潜り、目の後ろの穴から呼吸用の水を取り込む。|It ripples the edges of its disc to bury itself in sand, drawing water through openings behind its eyes.
ピラニア・ナッテリー|Red-bellied piranha|disc|92abb0|f64b33|band|fork|95|26|48|school|赤いおなかと鋭い歯で知られるが、危険を感じると仲間のそばに集まる。|Famous for its red belly and sharp teeth, it gathers close to its companions when it senses danger.
コロソマ|Tambaqui|round|9fb3a0|435249|saddle|short|125|27|55|cruise|水に沈んだ森を泳いで果実を食べる。飲み込んだ種を遠くまで運ぶこともある。|It swims through flooded forests eating fruit, sometimes carrying swallowed seeds far from the parent tree.
タイガーショベルノーズキャット|Tiger shovelnose catfish|cat|bbc3b9|263045|tiger|fork|125|26|30|night|平たいシャベルのような鼻先と長いひげで、濁った川でも獲物を探し当てる。|A flat, shovel-shaped snout and long whiskers help it locate prey even in a muddy river.
キノボリウオ|Climbing perch|carp|92ac66|404d3a|eye|spike|86|26|52|surface|えらぶたのとげを地面に引っかけ、体を左右にくねらせて陸の上も進む。|It can travel across land by digging the spines of its gill covers into the ground and wriggling from side to side.
アフリカンタイガーフィッシュ|African tigerfish|shark|becfda|4c6271|stripe|fork|114|25|68|dart|銀色の体には何本もの細い横線が走り、力強い尾びれで一気に加速する。|Fine horizontal stripes line its silver sides. One sweep of a powerful tail sends it racing ahead.
カクレクマノミ|Ocellaris clownfish|oval|ff8629|fff9e1|bars|round|82|26|76|hide|イソギンチャクの触手の間を、胸びれを忙しく動かして出入りします。|It paddles in and out of an anemone’s tentacles with quick beats of its side fins.
ナンヨウハギ|Palette surgeonfish|oval|388bff|101d61|saddle|lance|108|26|80|school|青い背の黒い模様は、絵の具をのせるパレットにそっくりです。|The dark marking on its blue back looks like a painter’s palette.
チョウチョウウオ|Nippon butterflyfish|disc|fff2b0|71421a|wave|short|78|24|70|cruise|山形に並ぶ細い線が、体の真ん中で向きを変えます。|Fine lines meet in chevrons halfway down its sides.
ツノダシ|Moorish idol|angel|ffdf5b|1b1c30|bars|ribbon|103|25|78|cruise|背びれの先から、白くて長い吹き流しがたなびきます。|A long white streamer trails from the tip of its dorsal fin.
キイロハギ|Yellow tang|disc|ffdf24|fff481|edge|lance|87|25|83|cruise|小さく突き出した口で、岩の表面に生えた藻をついばみます。|Its small projecting mouth nips algae from the surface of rocks.
タテジマキンチャクダイ|Emperor angelfish|disc|2151ab|ffdd4e|stripe|round|113|26|64|cruise|幼いころの渦巻き模様が、成長すると黄色いしまに変わります。|The swirls it wears as a youngster give way to yellow stripes as it grows.
サザナミヤッコ|Semicircle angelfish|disc|297586|93f6f3|dots|round|105|25|59|hide|大人になると青い小さな点が並び、浅瀬のさざ波のように光ります。|Rows of blue speckles shimmer like ripples across the adult’s sides.
ルリヤッコ|Coral beauty|oval|6851cc|ff8253|tiger|round|64|26|60|hide|サンゴのすき間から顔を出し、近くの岩肌で藻を探します。|It peeks out from gaps in the coral to browse on nearby rocks.
フエヤッコダイ|Longnose butterflyfish|disc|ffcf33|312732|mask|spike|88|25|72|cruise|ピンセットのように細い口先が、岩の割れ目の奥まで届きます。|Its tweezer-like snout reaches deep into rocky crevices.
トゲチョウチョウウオ|Threadfin butterflyfish|disc|fff6d8|e9a522|eye|ribbon|81|26|76|dart|背びれの後ろにある黒い目玉模様が、頭の位置を分かりにくくします。|A false eye near the back of the dorsal fin makes it hard to tell which end is the head.
ミスジチョウチョウウオ|Melon butterflyfish|disc|ffcc75|522b38|bars|short|70|26|81|cruise|黒い帯をそろえた二匹が、サンゴの上を連れ立って泳ぎます。|Pairs often travel side by side above the coral, their dark bands neatly aligned.
デバスズメダイ|Blue-green chromis|oval|66e3dd|c4fff0|glow|fork|51|26|86|school|光が当たる角度で、群れ全体が水色から若草色に変わって見えます。|As a school turns in the light, its colors shift from sky blue to spring green.
ルリスズメダイ|Blue devil damselfish|oval|2777ff|95dffa|edge|fork|49|25|77|dart|浅いサンゴ礁にすみ、小さな体でお気に入りの場所を守ります。|This tiny resident of shallow reefs stands guard over a favorite patch of coral.
ミツボシクロスズメダイ|Threespot dascyllus|round|27294b|fffcdc|spots|fork|53|26|67|hide|幼魚の額と左右のわき腹には、星のような白い点が一つずつあります。|A young fish has three white stars, one on the forehead and one on each side.
ハナゴイ|Purple queen anthias|slim|cb55ec|ffad83|edge|fork|67|26|74|school|潮の流れる斜面に紫の群れが広がり、流れてくるプランクトンを食べます。|Purple schools fan out along reef slopes to catch plankton drifting past.
キンギョハナダイ|Sea goldie|oval|ff9041|ffdf83|glow|fork|60|25|69|school|群れの中で大きく育ったメスが、オスに変わることがあります。|A large female may change into a male when her school needs one.
ホンソメワケベラ|Bluestreak cleaner wrasse|slim|80dcff|13234f|stripe|round|68|26|66|dart|大きな魚が口を開けて待つと、中に入って小さな寄生虫を食べます。|When a large fish holds its mouth open, this cleaner swims in to pick off tiny parasites.
ニシキベラ|Surge wrasse|torpedo|23b6aa|f97767|wave|round|75|23|82|dart|波が打ち寄せる岩場を、胸びれで器用にかじを取りながら進みます。|It steers with its side fins through surging water around the rocks.
オトメベラ|Moon wrasse|slim|3caea3|e55996|net|lance|85|25|80|cruise|大人になると尾びれの上下の先が伸び、三日月のような形になります。|The tips of the tail lengthen with age to form a crescent moon.
カンムリブダイ|Green humphead parrotfish|carp|609e89|efb285|mask|round|128|27|78|school|くちばしのような歯でサンゴをかじり、細かい砂を生み出します。|Its beak-like teeth bite into coral, helping turn a reef into fine sand.
ハタタテハゼ|Fire goby|goby|fff7bb|f04c32|edge|ribbon|65|26|68|float|巣穴のすぐ上で、旗のように長い背びれをぴんと立てて浮かびます。|It hovers just above its burrow with a long dorsal fin raised like a flag.
ネジリンボウ|Sailfin shrimpgoby|goby|fff6c9|363a4b|tiger|spike|57|25|64|bottom|テッポウエビが穴を掘る間、入り口に立って見張りをします。|It keeps watch at the entrance while a snapping shrimp digs their shared home.
アカハチハゼ|Blueband goby|goby|eee6b4|38bdda|stripe|round|67|26|71|bottom|砂を一口ずつほおばり、食べ物をこし取ってからえらのすき間へ砂を流します。|It sifts food from mouthfuls of sand and lets the grains pour out through its gill openings.
アカテンコバンハゼ|Green clown goby|goby|69d98e|ec8670|wave|short|43|27|60|hide|サンゴの枝の間にぴたりと収まる、横に薄い体をしています。|Its narrow body fits snugly between the branches of a coral colony.
ミヤケテグリ|Moyer’s dragonet|goby|ff9d57|fff2bd|calico|fan|57|25|41|bottom|夕暮れの岩陰で、左右の腹びれを交互に動かして歩くように進みます。|At dusk it picks its way among rocks, using its paired pelvic fins like little feet.
ニシキテグリ|Mandarinfish|goby|1ca6c5|ff9932|wave|fan|63|26|49|hide|青と橙の入り組んだ模様をまとい、枝サンゴの下で小さな獲物を探します。|Dressed in winding blue and orange lines, it hunts tiny prey beneath branching corals.
ヤエヤマギンポ|Lawnmower blenny|goby|b8ad8b|595348|spots|spike|68|26|75|bottom|岩についた藻を削り取ると、くちびるの形の食べ跡が残ります。|It scrapes algae off rocks, leaving little lip-shaped marks behind.
カエルウオ|Enoshima blenny|goby|937957|fff7cc|bars|short|61|25|85|surface|潮だまりの縁では、ぬれた岩の上を跳ねて移動することもあります。|At the edge of a tide pool, it can hop across wet rocks.
ミナミハコフグ|Yellow boxfish|puffer|ffdb46|3b2f36|dots|round|73|26|69|hide|幼魚は黄色いサイコロのような形で、小さなひれを使ってその場で向きを変えます。|The dice-shaped yellow youngster pivots on the spot with a flutter of tiny fins.
コンゴウフグ|Longhorn cowfish|puffer|f4c24c|a0f5e2|spots|flow|86|26|62|float|両目の前から伸びた一対の角が、牛の角によく似ています。|A pair of horns projects in front of its eyes, much like the horns of a cow.
シマキンチャクフグ|Valentini’s sharpnose puffer|puffer|faf2cc|352f3b|saddle|fan|58|26|72|cruise|背中の黒いくらのような模様を、別の種類の魚がまねています。|A filefish mimics the dark saddle marks across this puffer’s back.
ハリセンボン|Longspine porcupinefish|puffer|eed7a6|775037|spots|short|97|24|42|night|ふだんは寝かせた長いとげが、水を飲んで体をふくらませると立ち上がります。|Its long spines lie flat until it gulps water and inflates its body.
クサフグ|Grass puffer|puffer|7c9669|fcf4c4|dots|round|61|21|58|cruise|大潮のころ、産卵のためにたくさんの仲間が小石の浜へ集まります。|Around spring tides, crowds gather to lay eggs on pebbly shores.
マンボウ|Ocean sunfish|round|96b7c2|e4f4e8|edge|spike|132|19|79|surface|大きな背びれとしりびれを左右に振って、外洋を進みます。|It crosses open water by sweeping its tall dorsal and anal fins from side to side.
テングカワハギ|Orange-spotted filefish|flat|66cdd2|ff9a36|dots|spike|69|26|67|hide|頭を下に向け、枝サンゴの先にある小さなポリプをついばみます。|Pointing its snout downward, it picks tiny polyps from the tips of branching corals.
マンジュウイシモチ|Pajama cardinalfish|round|f9ebbd|bb5c5d|spots|spike|53|26|44|float|後ろ半分の水玉模様が、ゆったりしたパジャマのように見えます。|Polka dots on the back half of its body resemble a pair of pajama bottoms.
アマノガワテンジクダイ|Banggai cardinalfish|angel|eee9e5|272235|bars|lance|62|26|43|float|幼魚はガンガゼの長いとげの間を、すり抜けるように泳ぎます。|Young fish slip between the long spines of sea urchins for shelter.
ネンブツダイ|Half-lined cardinalfish|oval|ffb48c|743b3d|eye|fork|64|21|32|night|オスは口の中に卵を入れ、ふ化するまで大切に守ります。|The father carries the eggs safely inside his mouth until they hatch.
ヘコアユ|Razorfish|slim|d8eff1|3b4759|stripe|short|64|26|61|school|頭を下にして一列に並び、海草の葉のように揺れます。|A row of fish hangs head down and sways like blades of seagrass.
ヨウジウオ|Seaweed pipefish|eel|93a568|eedfa3|net|short|84|21|58|hide|細長い体を海草にまぎれさせ、筒のような口で小さなエビを吸い込みます。|Hidden among the seagrass, it sucks small shrimp into its tube-shaped mouth.
タツノオトシゴ|Crowned seahorse|seahorse|e4a94c|ffe8a8|net|fan|71|21|55|hide|くるりと巻いた尾で海藻をつかみ、背びれを細かく震わせて姿勢を保ちます。|It grips seaweed with its curled tail and steadies itself with a quivering dorsal fin.
リーフィーシードラゴン|Leafy seadragon|seahorse|cfb654|f4ed9d|wave|flow|102|17|45|float|体から伸びる葉っぱのような飾りが、水の動きに合わせてそよぎます。|Leaflike frills along its body flutter with the movement of the water.
ハナミノカサゴ|Red lionfish|round|cc5b39|fff3dc|tiger|spike|110|25|39|night|夕方になると扇のような胸びれを広げ、小魚を岩際へ追い込みます。|At dusk it spreads its fanlike fins to guide small fish toward the rocks.
オニオコゼ|Devil stinger|goby|a98768|554343|calico|spike|83|20|30|bottom|砂の中に体を隠すと、上を向いた目と口だけがのぞきます。|When buried in sand, it leaves only its upturned eyes and mouth in view.
クダゴンベ|Longnose hawkfish|slim|fff4d5|df5246|net|spike|66|24|46|hide|赤い格子模様の体が、赤いウミウチワの枝に溶け込みます。|The red checks on its body blend into the branches of a red sea fan.
イロカエルアンコウ|Painted frogfish|round|f9ad46|b74a38|calico|short|77|23|47|bottom|頭の上の釣りざおのような突起を動かして、小魚を誘います。|It wiggles a lure on a tiny fishing rod above its head to draw small fish closer.
ヒラメ|Olive flounder|flat|b1986d|5a5546|spots|round|99|19|48|bottom|幼いころに右目が左側へ移り、両目を上にして砂に伏せるようになります。|As it grows, its right eye moves to the left side so both eyes can look up from the sand.
マコガレイ|Marbled flounder|flat|9d946a|e2cba6|calico|round|83|17|37|bottom|砂に残る小さな穴を手がかりに、地中に潜むゴカイなどを探します。|Tiny holes in the sand give away the hiding places of worms and other prey.
チンアナゴ|Spotted garden eel|eel|ebeadb|33394b|dots|short|77|26|63|bottom|砂の穴に尾を残し、流れに向かって上半身を伸ばします。|It keeps its tail in a sandy burrow and stretches up into the current.
ニシキアナゴ|Splendid garden eel|eel|fff1d0|ed8537|bars|short|88|26|68|bottom|しま模様の体をくねらせ、巣穴から届く範囲のプランクトンを捕まえます。|It bends its banded body to catch plankton within reach of its burrow.
ウツボ|Kidako moray|eel|f2c975|593b39|tiger|flow|106|22|32|hide|口を開けたり閉じたりするのは、えらに水を送って呼吸するためです。|It opens and closes its mouth to pump water over its gills and breathe.
ハナヒゲウツボ|Ribbon eel|eel|3458c9|ffdd50|edge|ribbon|111|26|51|hide|鼻先にひらひらした管が二本あり、花びらのように開いています。|Two flared nostrils open like flower petals at the end of its snout.
ナンヨウマンタ|Reef manta ray|ray|376783|dce9ef|saddle|flow|135|26|69|cruise|口の両側にある頭びれを広げ、水と一緒にプランクトンを集めます。|It unfurls two fins beside its mouth to funnel in plankton-rich water.
マダラトビエイ|Spotted eagle ray|ray|264762|e5f9ff|dots|lance|121|25|63|cruise|空を飛ぶように泳ぐ背中の白い斑点は、一匹ずつ並び方が違います。|As it glides along, it shows off an individual pattern of white spots.
アカエイ|Red stingray|ray|b88e6c|ecc694|plain|short|106|20|44|bottom|目の後ろにある穴から水を取り込むので、砂に伏せたままでも呼吸できます。|Openings behind its eyes draw in water so it can breathe while resting on sand.
ジンベエザメ|Whale shark|shark|477b9d|d7f6ff|dots|lance|135|25|75|surface|世界最大の魚は、大きな口で水をこして小さなプランクトンを食べます。|The largest fish in the world filters tiny plankton from the water with its enormous mouth.
ネムリブカ|Whitetip reef shark|shark|82949f|fff7e2|edge|spike|117|25|31|night|日中は仲間と並び、岩棚の下でじっと休むことがあります。|During the day it may rest beside other sharks beneath a rocky ledge.
トラフザメ|Zebra shark|shark|dcb884|543a35|dots|flow|114|26|40|bottom|小さなころのしま模様は、成長とともにたくさんの黒い点に変わります。|The stripes of a young zebra shark gradually give way to dark spots.
ネコザメ|Japanese bullhead shark|shark|ac8765|65403a|bars|round|96|18|27|night|らせん状のひだがついた卵の殻は、岩のすき間にしっかり収まります。|Spiral ridges help the egg case wedge firmly into a gap between rocks.
シロワニ|Sand tiger shark|shark|9e9186|c57950|spots|spike|127|21|55|cruise|海面で空気を飲み込んで浮きやすくし、ゆっくりと泳ぎます。|It gulps air at the surface to stay buoyant as it cruises slowly through the water.
マイワシ|Japanese sardine|slim|94c6d6|284b79|spots|fork|60|18|62|school|わき腹に黒い点を並べた仲間たちが、一斉に向きを変えて銀色に光ります。|A school flashes silver as the fish turn together, revealing a row of dark spots on each flank.
マアジ|Japanese jack mackerel|torpedo|8ebfba|f5d88f|stripe|fork|73|21|68|school|体の横に沿って、ぜいごと呼ばれる硬いうろこが並んでいます。|A row of tough scales called scutes runs along each side of the body.
マサバ|Chub mackerel|torpedo|4697ad|1c4561|wave|fork|82|19|76|school|青緑の背に広がる波模様は、水面に映る光と影によく似ています。|Wavy markings on its blue-green back echo the play of light and shadow on the surface.
サンマ|Pacific saury|slim|6897bb|e9f4ef|edge|fork|77|17|69|surface|細く突き出した下あごの先に、小さな黄色い目印があります。|Look for a tiny yellow tip on the slender lower jaw that juts out past its snout.
カツオ|Skipjack tuna|torpedo|a4bfd2|284664|stripe|fork|119|24|79|school|すばやく泳ぎ続け、口からえらへ絶えず水を流します。|It keeps swimming briskly to maintain a constant flow of water over its gills.
クロマグロ|Pacific bluefin tuna|torpedo|416e9c|c6eaf0|glow|lance|133|20|66|cruise|大きな尾びれを動かす筋肉に熱を保ち、冷たい海でも力強く泳ぎます。|It retains heat in the muscles that drive its tail, powering through cold seas.
シイラ|Common dolphinfish|torpedo|18baa4|ffda42|dots|lance|117|26|89|surface|流れ藻や流木の下に集まる小魚を追い、外洋の表層を泳ぎます。|It patrols the surface of the open sea for small fish gathered beneath drifting weeds and logs.
トビウオ|Japanese flying fish|slim|6faccd|ccecee|edge|veil|88|22|84|surface|尾で水を蹴って飛び出し、大きな胸びれを翼のように広げて滑空します。|It launches with a push of its tail and spreads its large side fins like wings to glide.
ブリ|Japanese amberjack|torpedo|579595|ffdd60|stripe|fork|108|20|70|school|成長するにつれて呼び名が変わり、その名前は地域によっても異なります。|In Japan it takes on new names as it grows, and the names vary by region.
マダイ|Red sea bream|oval|f68b79|89dbff|dots|spike|101|21|57|cruise|桜色の背には、青くきらめく小さな点が散らばっています。|Tiny flecks of iridescent blue sparkle across its cherry-pink back.
イシダイ|Striped beakfish|disc|d2dae0|343349|bars|spike|91|22|58|cruise|くっついて一枚の板のようになった歯で、貝の硬い殻を割ります。|Its teeth fuse into strong plates that can crack open hard shells.
カワハギ|Thread-sail filefish|flat|a99972|6c584e|calico|spike|71|21|56|float|上下のひれを波打たせて、前にも後ろにも器用に泳ぎます。|It ripples the fins above and below its body to move neatly forward or backward.
メバル|Japanese rockfish|oval|b68053|5b4238|saddle|spike|70|18|34|night|大きな目で上を見ながら、斜めに浮いて獲物を待ちます。|It hangs at an angle with its large eyes turned upward, waiting for prey.
カサゴ|Marbled rockfish|goby|c75738|f2ca98|calico|spike|76|19|31|bottom|岩のくぼみで胸びれを地面につき、どっしりと体を支えます。|It braces itself on sturdy side fins in a hollow among the rocks.
ダンゴウオ|Japanese lumpsucker|round|ef6f56|ffb693|dots|short|42|16|42|hide|おなかの吸盤で海藻の葉にくっつき、波に揺られて過ごします。|It clings to seaweed with a suction cup on its belly and rocks with the waves.
ニホンウナギ|Japanese eel|eel|607868|fbeabb|plain|flow|103|23|24|night|川や沿岸で長く暮らしたあと、卵を産むため遠い南の海へ旅立ちます。|After years in rivers or coastal waters, it travels far south into the ocean to spawn.
アユ|Sweetfish|slim|87a881|f4d256|band|fork|69|19|74|cruise|流れの速い川で体を横に傾け、くしのような歯で石の藻を削ります。|Leaning sideways in swift streams, it scrapes algae from stones with comb-like teeth.
ヤマメ|Landlocked masu salmon|torpedo|d4c599|546580|spots|fork|79|16|53|dart|渓流の木漏れ日の下では、小判のような斑点が周りの影にまぎれます。|Oval patches along its sides blend with the dappled shadows of mountain streams.
イワナ|White-spotted char|torpedo|63796b|ffddac|dots|short|84|16|38|hide|冷たい源流の大岩の下から、流れてくる虫をねらいます。|It watches for drifting insects from beneath boulders in cool headwaters.
オイカワ|Pale chub|slim|79c8cb|e68678|bars|fork|63|22|71|school|初夏のオスは青緑と紅色に染まり、しりびれも大きく伸びます。|In early summer males flush turquoise and red and grow an elongated lower fin.
カワムツ|Dark chub|slim|b99870|403b55|stripe|fork|66|21|54|school|川岸の木が落とす影の下で群れ、太い黒い線が横一列に見えます。|A school gathers in the shade of riverside trees, its bold dark stripes lined up together.
ウグイ|Japanese dace|oval|899585|ff7746|stripe|fork|87|19|64|school|春の産卵期には、体の横に鮮やかな朱色の線が現れます。|Bright vermilion lines appear along its sides in the spring spawning season.
タナゴ|Tokyo bitterling|oval|acbc97|698092|stripe|fork|52|21|61|hide|メスは細長い管を伸ばし、生きている二枚貝の中にそっと卵を産みます。|The female extends a slender tube to lay her eggs inside a living freshwater mussel.
ミナミメダカ|Southern medaka|slim|d0b890|fff0c7|glow|short|42|24|73|surface|上を向いた小さな口で、水面に落ちた虫をすくい取ります。|A small upturned mouth helps it scoop up insects that land on the water.
イトヨ|Three-spined stickleback|slim|82b4a0|ee6e4e|mask|spike|53|17|58|hide|オスは水草の切れ端を集め、トンネルのような巣を編みます。|The male gathers bits of vegetation and weaves them into a tunnel-shaped nest.
ドンコ|Dark sleeper|goby|88755b|453b32|saddle|round|69|21|27|night|昼は石の下でじっと過ごし、日が暮れると川底をゆっくり移動します。|It spends the day under stones and explores the riverbed slowly after sunset.
ルリボウズハゼ|Blue stream goby|goby|29c5de|21599b|edge|round|56|24|70|bottom|青く輝くオスは岩に吸いつき、急な流れの中でも藻を食べます。|The shimmering blue male holds fast to rocks to graze even in swift currents.
ムツゴロウ|Great blue-spotted mudskipper|goby|766e64|6cdbfb|dots|fan|74|24|77|bottom|干潮の干潟を胸びれで歩き、頭を左右に振って泥の表面の藻を食べます。|At low tide it walks on its fins and sweeps its head from side to side to graze on the mud.
アカメ|Japanese lates|carp|97b1a6|c85441|eye|spike|119|25|34|night|薄暗い川の河口で、光を受けた目がルビーのように赤く輝きます。|In dim estuaries its eyes glow ruby red when they catch the light.
ビワコオオナマズ|Lake Biwa giant catfish|cat|455664|a9c3bf|plain|flow|126|19|22|bottom|琵琶湖にすむ日本最大のナマズで、幅の広い平らな頭をしています。|Japan’s largest catfish lives in Lake Biwa and has an exceptionally broad, flat head.
アマゾンソード|Amazon sword|broad|45AC69|CEEC7E|stripe|lance|206|26|65|sway|中心から出てくる剣のような若葉は、古い葉よりずっと明るい緑です。|Pale green blades rise from the center of a rosette of older, darker leaves.
ロタラ・ロトンディフォリア|Roundleaf rotala|stem|EF807D|FFD789|edge|round|182|25|85|sway|水の上では丸い葉をつけ、水中では細い葉先が光を浴びて赤く染まります。|Above water the leaves are round. Underwater they grow slender and blush red in bright light.
アヌビアス・バルテリー|Broadleaf anubias|broad|206D50|9BD668|net|round|110|25|32|still|太い根茎が岩の上を少しずつはい、つやのある丈夫な葉を開きます。|A thick rhizome creeps over rocks, slowly unfurling glossy, leathery leaves.
ハゴロモモ|Carolina fanwort|feather|72D676|E1FA92|glow|fan|195|23|77|sway|細かく枝分かれした扇が、茎をはさんで二つずつ並びます。|Delicate fans of finely divided leaves grow in pairs on opposite sides of the stem.
タイガーロータス|Tiger lotus|pad|C54B64|711E46|spots|round|148|27|75|sway|まだら模様の葉の間から長い柄を伸ばして、水面にも葉を浮かべます。|Long stalks rise between its mottled underwater leaves to spread pads across the surface.
ネジレモ|Japanese corkscrew eelgrass|spiral|4DBC72|CCEF77|edge|ribbon|218|22|72|sway|琵琶湖で見られる水草で、帯のような葉が根元からくるくるねじれます。|In Lake Biwa its ribbon leaves twist into loose corkscrews all the way up from the lake bed.
ミクロソリウム|Java fern|fern|36915A|C0DA65|stripe|lance|158|25|38|still|古い葉の先に小さなシダが育ち、やがて自分の根を伸ばします。|Tiny ferns sprout near the tips of older leaves and soon put down roots of their own.
マリモ|Marimo|moss|529D43|B3DD73|dots|short|65|17|28|still|糸状の藻が集まり、浅瀬で波に転がされるうちに丸くなります。|Fine strands of algae form soft balls as waves roll them through the shallows.
ルドウィジア・レペンス|Creeping primrose-willow|stem|E87246|FADA75|band|round|165|24|78|sway|対になった葉が揺れると、緑がかった表と赤い裏が交互に見えます。|As the paired leaves sway, greenish tops give way to flashes of red underneath.
ボタンウキクサ|Water lettuce|pad|9AD26F|E3F59B|stripe|fan|93|27|82|drift|葉に生えた細かな毛が水をはじき、水面の下にはふさふさの根が垂れます。|Velvety hairs keep the leaves dry while a curtain of feathery roots hangs below.
ヒツジグサ|Pygmy water lily|pad|548F65|D3F4D6|edge|round|115|22|84|drift|池に浮かぶ小さな葉のすきまから、昼ごろに白い花が顔を出します。|Tiny white flowers open around midday among the floating pads of quiet ponds.
トチカガミ|Asian frogbit|pad|81BA46|F0EF95|eye|round|76|25|70|drift|丸い葉の裏に空気を含んだふくらみがあり、浮き袋の役目をします。|A spongy pocket of air beneath each round leaf acts like a little float.
ヒシ|Water chestnut|pad|40865B|B3D46A|tiger|spike|123|24|88|drift|ひし形の葉が水面に輪を描き、その下で角のある硬い実が育ちます。|Diamond-shaped leaves form a floating rosette that shelters hard, horned fruits below.
ジュンサイ|Watershield|pad|649B64|B36272|plain|round|102|23|64|sway|楕円形の浮き葉の下では、若い芽が透明なゼリーに包まれています。|Under its oval floating leaves, each tender shoot wears a clear coat of jelly.
コウホネ|Japanese spatterdock|broad|5A984A|EDD25E|net|round|172|22|71|sway|水中の葉は薄く波打ち、水から立ち上がる葉はしっかりと厚くなります。|Its thin submerged leaves ripple in the water, while those that rise above it grow thick and firm.
アサザ|Fringed water lily|pad|539D59|FDD85E|edge|flow|112|23|85|drift|夏の朝、葉の間に咲く黄色い花には、レースのような縁飾りがあります。|On summer mornings, yellow flowers with finely fringed petals open among the pads.
ホテイアオイ|Water hyacinth|fan|65AA53|BE9CE8|band|round|132|27|91|drift|ぷっくりとふくらんだ葉の柄を浮きにして、薄紫の花を水上に掲げます。|Swollen leaf stalks keep this plant afloat as it lifts spikes of lilac flowers above the water.
ウキクサ|Greater duckweed|pad|92CB54|AA5260|dots|short|50|24|68|drift|一枚の小さな浮き草を裏返すと、赤紫の面から何本もの根が伸びています。|Turn over a tiny frond and you may see a tuft of roots trailing from its purple underside.
オニバス|Prickly water lily|pad|43765D|C07692|net|spike|197|26|89|still|大きな丸い葉には、表にも裏にも鋭いとげが並んでいます。|Both sides of its enormous round pads bristle with sharp prickles.
キクモ|Asian marshweed|feather|72C965|D2F88C|bars|flow|186|26|69|sway|水中の細い葉は茎を囲むように広がり、上から見ると小さな菊の花のようです。|Its finely cut leaves circle the stem in tiers that look like tiny chrysanthemums from above.
オオカナダモ|Brazilian waterweed|stem|429E50|BDEA73|stripe|short|190|21|68|sway|明るい日には、葉の間から光合成でできた酸素の泡が立ちのぼります。|On sunny days, bubbles of oxygen made by photosynthesis rise between the leaves.
クロモ|Hydrilla|stem|337F51|81D58C|edge|spike|169|23|44|sway|指先ほどの細い葉にも、縁にはのこぎりのような小さな歯があります。|Look closely at a narrow leaf and you can see tiny saw teeth along its edges.
マツモ|Hornwort|feather|287D56|99DE7A|edge|spike|180|22|52|drift|根を持たず、松葉に似た二股の葉を広げながら水中を漂います。|This rootless plant drifts below the surface, spreading whorls of forked, pine-like leaves.
スギナモ|Mare’s-tail|stem|79AB55|D6ED94|bars|lance|156|18|76|sway|水から顔を出すと、やわらかかった葉が短く硬くなり、小さな杉に似てきます。|Above the surface, its soft leaves give way to shorter, stiffer ones that resemble a tiny fir tree.
フサモ|Whorled watermilfoil|feather|69A560|CE975D|stripe|fan|203|20|61|sway|秋には茎の先に葉をぎゅっと重ねた冬芽を作り、春を待ちます。|In autumn it packs leaves tightly around the tips of its shoots to form buds for the winter.
ミズオオバコ|Duck lettuce|broad|77B883|D5E692|wave|flow|164|24|72|sway|薄い葉の縁がフリルのように波打ち、淡い桃色の花が水面で開きます。|The thin leaves curl into ruffles below pale pink flowers that open at the surface.
エビモ|Curly pondweed|kelp|9B9D56|DAAF6B|wave|ribbon|192|17|55|sway|波打つ葉をつけるこの水草は、涼しい季節に茂り、夏には芽を残して休みます。|This pondweed puts out crinkled leaves in cool weather and rests as compact buds in summer.
サジオモダカ|Oriental water plantain|broad|5BA75A|D3E5A0|stripe|round|146|23|75|still|さじの形をした葉の間から枝分かれする花茎を伸ばし、白い小花をつけます。|Branching sprays of tiny white flowers rise from a cluster of spoon-shaped leaves.
ヒメタヌキモ|Lesser bladderwort|feather|A5C851|FFE080|spots|short|84|19|63|drift|糸のような葉についた小さな袋に、水と一緒にミジンコなどを吸い込みます。|Tiny bladders on threadlike leaves suck in water, catching water fleas and other minute prey.
ミズニラ|Japanese quillwort|grass|548F4C|B4DE76|plain|spike|113|21|67|sway|ニラに似た細い葉の根元に、胞子を入れた袋が一つずつあります。|Each quill-like leaf has a pouch at its base where spores develop.
ジャワモス|Java moss|moss|32774A|8AC75F|net|flow|83|23|34|still|細い枝が流木を包むように絡まり、生まれたばかりのエビの隠れ家になります。|Its fine branches weave a soft mesh over driftwood where newly hatched shrimp can hide.
リシア|Floating crystalwort|moss|A3DA51|F3FEAA|glow|fan|56|24|82|drift|平たく二股に分かれた体が重なり、水面に明るい緑の島を作ります。|Flat, forked lobes overlap to form bright green islands on the surface.
オオサンショウモ|Giant salvinia|fern|6EA04A|E2EC85|net|round|82|27|76|drift|水中に垂れる根のような房も、実は形を変えたシダの葉です。|The tufts that dangle like roots beneath this floating fern are actually modified leaves.
マツバイ|Needle spikerush|grass|8EC45D|DAF683|edge|spike|71|22|80|sway|泥の中を横に走る茎から、松葉のように細い茎が次々に立ち上がります。|Underground runners send up rows of needle-thin stems that turn the mud into a meadow.
グロッソスティグマ|Small mud-mat|moss|7CCF5F|D7EC83|plain|round|52|24|91|still|光がたっぷり届くと、地面をはう茎に小さなしゃもじ形の葉を並べます。|In strong light, creeping stems line the bottom with pairs of tiny paddle-shaped leaves.
キューバパールグラス|Dwarf baby tears|moss|91D85C|E5FA93|dots|round|50|25|94|still|数ミリほどの丸い葉がすきまなく広がり、気泡を真珠のように抱えます。|A carpet of round leaves just a few millimeters wide catches bubbles like strings of pearls.
コブラグラス|Brazilian micro sword|grass|509D60|B6E176|stripe|lance|62|24|79|sway|細く平たい葉が一列ずつ増え、やがて水底に短い芝生が広がります。|Narrow, flat blades appear in rows along runners and knit together into a low underwater lawn.
ブラジリアンペニーワート|Brazilian pennywort|stem|7ABE5B|DFF496|net|round|171|25|61|drift|硬貨のような葉をつけた茎が水面に達すると、横へ横へと伸びていきます。|When a stem reaches the surface, it turns sideways and trails a chain of coin-shaped leaves.
デンジソウ|Water clover|fern|59A769|BDEEB4|band|fan|111|23|72|sway|四つ葉のクローバーにそっくりなシダで、夜になると小葉を閉じます。|This fern resembles a four-leaf clover and folds its leaflets together at night.
ミズワラビ|Water sprite|fern|99CC61|E8F594|edge|flow|194|26|64|drift|泥に根を下ろしても水に浮いても育ち、葉の縁から子株を出します。|Water sprite grows rooted in mud or floating freely, with baby plants budding along its fronds.
クリプトコリネ・ウェンティー|Wendt’s water trumpet|broad|987B54|BBCC70|wave|lance|128|26|43|still|スリランカの川に育ち、しわのある葉は緑から青銅色までさまざまです。|In Sri Lankan streams, its puckered leaves range in color from green to deep bronze.
レースプラント|Madagascar laceleaf|kelp|62AC6D|D0F19D|net|lance|207|21|52|sway|葉脈の間に規則正しく穴が開き、透かし編みのような葉に水が通り抜けます。|Water passes through neat rows of openings between the veins of each lace-like leaf.
ハイグロフィラ・ピンナティフィダ|Fernleaf hygrophila|fern|956946|DF937C|bars|spike|159|25|73|still|切れ込みの深い葉の裏は赤紫色で、横に伸びる茎が流木を抱き込みます。|Deeply cut leaves hide purple undersides, and creeping stems take hold on driftwood.
ブセファランドラ・モトレイアナ|Motley’s bucephalandra|broad|28766B|A1D6CE|dots|flow|86|26|31|still|ボルネオ島の急流にすむ水草で、小さな葉に銀色の点がきらめきます。|This plant clings to rocks in Borneo’s rapids, its small leaves flecked with silver.
レモンバコパ|Lemon bacopa|stem|82B556|DAC275|plain|round|176|23|68|still|肉厚の葉が二枚ずつ向かい合い、葉をもむとレモンに似た香りがします。|The fleshy leaves grow in opposite pairs and release a lemony scent when crushed.
アルテルナンテラ・レインキー|Scarlet temple|stem|D54468|F69781|stripe|lance|168|26|87|sway|葉の裏は鮮やかな紅紫色で、茎の節から白い根を伸ばすこともあります。|Its leaves are vivid magenta underneath, and white roots sometimes sprout from the stem joints.
ポゴステモン・ヘルフェリー|Downoi|spiral|8BCE55|DDEF65|wave|spike|79|25|78|still|縁がちぢれた葉が星のように開き、タイでは「小さな星」と呼ばれます。|Crinkled leaves spread out like rays, earning this Thai plant a name that means “little star.”
ウォーターウィステリア|Water wisteria|fern|81D56A|C5F7A1|tiger|fan|187|26|70|sway|水の上では幅広い葉をつけますが、水中で育つ葉は細かく切れ込みます。|Broad leaves grow above water, while new leaves formed underwater split into delicate lobes.
バナナプラント|Banana plant|pad|829A55|B9DD76|saddle|round|124|24|73|sway|株の根元には、栄養をためた太い根が小さなバナナの房のように並びます。|A cluster of swollen roots stores nutrients and looks for all the world like a bunch of tiny bananas.
ボルビティス・ヒュディロティ|African water fern|fern|207F54|83C399|edge|lance|184|24|40|sway|アフリカの川で岩に根を張り、光を通す深緑の葉を流れになびかせます。|Anchored to rocks in African rivers, its translucent green fronds stream with the current.
アマモ|Common eelgrass|grass|47996B|B3DB9C|stripe|ribbon|226|19|86|sway|海の砂地に草原を作り、細い葉の間で稚魚や小さなエビが育ちます。|On sandy seabeds it forms meadows where young fish and tiny shrimp grow up among the blades.
ウミショウブ|Tape seagrass|kelp|378B5C|CEEB78|edge|ribbon|230|28|92|sway|開花の時期には、小さな白い雄花がちぎれ、水面を漂って雌花に届きます。|When it blooms, tiny white male flowers break free and drift across the surface to female flowers.
ウミヒルモ|Dugong grass|broad|6EBD80|DAF1AC|net|round|64|26|72|still|砂の中をはう茎から楕円形の葉を二枚ずつ出し、ジュゴンの食べ物になります。|Pairs of oval leaves rise from stems buried in sand, providing a favorite meal for dugongs.
リュウキュウスガモ|Sickle seagrass|grass|3F9962|92D487|band|round|142|27|88|sway|サンゴ礁の浅瀬に群生し、アオウミガメが丸い葉先をかじりに来ます。|Green turtles graze on the round-tipped blades of this seagrass in shallow reef lagoons.
ホシクサ|East Asian pipewort|grass|9EC342|F6F1C4|dots|spike|88|24|83|still|田んぼなどの浅い水辺で、細い花茎の先に白い星のような花の玉をつけます。|In shallow water around rice fields, white button-like flower heads shine like stars on slender stalks.
マルミスブタ|Round-fruited blyxa|grass|AFAC65|E2D859|glow|ribbon|97|25|79|sway|田んぼの浅い水の中で、やわらかな葉を放射状に広げて育つ一年草です。|This annual grows in the shallows of rice paddies, its soft blades radiating from a central tuft.
ミクリ|Branched bur-reed|grass|6A9D4E|C2C281|spots|lance|210|22|82|still|池のほとりで長い葉を立て、枝分かれした花茎に栗のいがに似た実をつけます。|Long leaves stand upright at the pond’s edge beneath branching stalks of prickly, chestnut-like fruits.
ナガバオモダカ|Lanceleaf arrowhead|broad|65AC63|DFED89|stripe|lance|188|22|81|sway|水中の葉は細長い帯の形で、水上には槍の穂先のような葉を広げます。|Ribbon leaves grow below the water, while spear-shaped leaves rise into the air.
バイカモ|Plum blossom water crowfoot|feather|4EAE71|F0F9DC|glow|flow|164|16|64|sway|冷たい清流に細い葉をなびかせ、夏には梅に似た白い花を水面に咲かせます。|Fine leaves trail in cold streams beneath summer flowers that look like white plum blossoms.
オオオニバス|Amazon water lily|pad|5E9F56|E78080|edge|fan|220|29|95|drift|巨大な葉の縁が盆のように反り上がり、裏側では太い葉脈が骨組みになります。|Thick ribs support the underside of each giant pad, whose edges turn up like the rim of a tray.
チェリーシュリンプ|Cherry shrimp|shrimp|F04155|FFAF72|dots|fan|48|24|55|bottom|小さなはさみを交互に動かし、水草の表面についた藻をつまんで食べます。|Watch its tiny claws take turns picking algae off the surface of a leaf.
ヤマトヌマエビ|Amano shrimp|shrimp|A8D8C8|995852|spots|fork|63|23|52|hide|大人は川で暮らしますが、ふ化した幼生は海へ流されて育ちます。|Adults live in rivers, but the newly hatched larvae drift out to sea to grow.
ミズクラゲ|Moon jelly|jelly|94DFFF|EBC9FF|eye|veil|102|21|39|float|半透明の傘の中に見える四つの輪は、胃の近くにある生殖腺です。|The four horseshoes visible through the bell are reproductive organs tucked near the stomach.
シマカノコガイ|Zebra nerite|snail|F7B74A|3B2631|tiger|short|46|25|56|bottom|しま模様の殻を背負い、やすりのような歯で石の表面の藻を削り取ります。|Beneath that striped shell, a rasp-like tongue scrapes algae off stones.
アカヒトデ|Japanese red sea star|star|FF654B|FFBF66|dots|lance|83|23|61|bottom|五本の腕の裏に並んだ小さな管足を使い、岩の上をゆっくり進みます。|Rows of tiny tube feet under its five arms carry this sea star slowly across the rocks.
モンハナシャコ|Peacock mantis shrimp|shrimp|27C6AC|FB6244|bars|spike|84|27|65|hide|左右の目を別々に動かして辺りを見回し、こん棒のような脚で貝殻を割ります。|Its eyes swivel independently to scan the reef, and club-shaped limbs crack open shells.
ブルージェリー|Blue blubber jelly|jelly|637FE9|BEEFFA|edge|round|86|25|54|float|ころんと丸い傘の下に、口がたくさん開いた八本の太い腕があります。|Eight thick arms hang below the rounded bell, each dotted with tiny mouths.
アオウミウシ|Festive sea slug|slug|256DDE|FFD951|spots|ribbon|55|22|50|bottom|鮮やかな青い背中の後ろで、花のように広がる赤いえらを揺らします。|A red flower of branching gills sways near the tail end of its bright blue back.
マダコ|East Asian common octopus|octopus|CF6545|F8C481|net|flow|107|21|30|hide|吸盤には味を感じる細胞があり、腕を岩のすきまに入れて獲物を探せます。|Taste receptors in each sucker help it search for prey by reaching into narrow cracks.
ウコンハネガイ|Disco clam|clam|FF674F|FFF2BF|edge|ribbon|74|26|36|hide|赤いひだの縁を巻いたり開いたりして、周りから届く光を反射します。|It curls and uncurls the edge of its scarlet mantle to reflect the light around it.
アカスジシラヒゲエビ|Skunk cleaner shrimp|shrimp|FF8149|FFF4DC|stripe|lance|64|26|63|hide|長い白い触角を揺らして魚を招き、体の表面についた寄生虫を取り除きます。|Its waving white antennae signal that it is ready to pick parasites off passing fish.
オトヒメエビ|Banded coral shrimp|shrimp|F9EAD5|EC3543|band|spike|76|26|42|night|紅白の帯が入った大きなはさみを広げ、岩陰から白い触角をのぞかせます。|From a crevice it extends white feelers and spreads its large red-and-white banded claws.
シロボシアカモエビ|Fire shrimp|shrimp|D7283C|FFF6E0|spots|short|56|26|32|hide|昼間は洞穴の天井に逆さにとまり、白い靴下のような脚が目印になります。|By day it often hangs upside down on a cave roof, easy to spot by its white socks.
ニシキテッポウエビ|Tiger pistol shrimp|shrimp|F9D594|9C412B|saddle|fan|60|25|56|bottom|砂を運んで巣穴を掘り、一緒に暮らすハゼに触角で触れて危険を察します。|As it digs a burrow, it keeps an antenna on its goby partner to pick up warnings of danger.
イソギンチャクモエビ|Squat anemone shrimp|shrimp|D06A3C|F5F6D5|eye|round|40|27|71|hide|イソギンチャクのそばで尾を背中側へ反らし、左右にゆらゆら振ります。|Beside its host anemone, it arches its tail over its back and sways it from side to side.
サラサエビ|Camel shrimp|shrimp|E94744|FFF7CE|wave|lance|52|24|35|night|額から伸びた角を上下に動かせます。昼間は仲間と岩のすきまに集まります。|It can tilt the beak above its eyes up and down. Groups shelter together in rocky cracks by day.
テナガエビ|Oriental river prawn|shrimp|8EA979|493F46|bars|fork|79|22|40|night|大人のオスでは、はさみのある二本の脚が体よりも長く伸びることがあります。|In adult males the second pair of clawed legs can grow longer than the entire body.
スジエビ|Lake prawn|shrimp|B9E5CE|554442|bars|fork|57|21|29|night|透明な体の横に黒い筋が走り、夜になると水草の陰から小さな獲物を探しに出ます。|Dark bars cross its clear sides as it slips out of the weeds after dusk to hunt tiny prey.
フリソデエビ|Harlequin shrimp|shrimp|FFECC8|9D63BF|calico|veil|59|26|47|hide|着物の袖のように平たいはさみを持ち、ペアでヒトデをひっくり返すことがあります。|Its broad claws look like flowing sleeves. A pair sometimes works together to turn a sea star over.
イセエビ|Japanese spiny lobster|lobster|933E36|F59854|bars|spike|119|21|28|night|長い触角の根元にある突起と板をこすり合わせ、きしむような音を出します。|It makes a creaking sound by rubbing a small plate at the base of each long antenna against a ridge.
サザエ|Japanese turban shell|snail|94965C|E5BA74|wave|spike|79|20|52|night|波の強い岩場では、殻のとげがひときわ長いサザエによく出会えます。|On wave-beaten shores, turban shells often have particularly long spines.
クロアワビ|Japanese black abalone|snail|466F66|87DAD5|eye|short|87|19|39|bottom|平たい殻に一列に並んだ穴から、えらを通った水を外へ送り出します。|Water that has passed over the gills flows out through a row of holes in its flat shell.
カワニナ|Japanese river snail|snail|695642|BAA267|net|lance|51|19|46|bottom|川底の石にくっついて暮らし、ゲンジボタルの幼虫の大切な食べ物にもなります。|It grazes on streambed stones and is an important food for the larvae of Genji fireflies.
ヒメタニシ|Japanese trapdoor snail|snail|798653|4B4538|band|round|54|22|50|bottom|卵を体の中でかえすので、生まれてくる子はすでに小さな巻き貝の姿です。|Its eggs hatch inside the mother, so each newborn already carries a little spiral shell.
イシマキガイ|Asian nerite|snail|464A44|9D8961|dots|round|43|22|61|bottom|海に近い川の石をはって藻を食べ、白いごま粒に似た卵の袋を残します。|Near river mouths it grazes on rocks and leaves behind white egg capsules like sesame seeds.
マツバガイ|Japanese limpet|snail|AD986C|614B44|stripe|spike|53|19|72|bottom|笠のような殻をかぶり、幅広い足で磯の岩にぴったりと吸いつきます。|Under its conical shell, a broad muscular foot holds it tight against wave-washed rocks.
ハナビラダカラ|Gold ring cowrie|snail|F9E9C5|D4943C|eye|flow|48|26|40|night|夜に動き回るときは、金色の輪があるつるつるの殻を外套膜で覆います。|When it comes out at night, its mantle wraps around the glossy shell and hides the golden ring.
ホタテガイ|Japanese scallop|clam|EE9F83|FFF1C9|stripe|fan|97|16|43|dart|二枚の殻を勢いよく閉じ、水を噴き出した反動で泳ぐことができます。|By clapping its shells together it sends out a jet of water that propels it through the sea.
ヒメジャコ|Boring giant clam|clam|336FDB|54E7D6|wave|flow|84|27|96|bottom|サンゴの岩に潜り込み、青く波打つ外套膜を広げて共生する藻に光を届けます。|Nestled in coral rock, it spreads its rippling blue mantle so the algae living inside can catch sunlight.
アコヤガイ|Akoya pearl oyster|clam|A97967|EFF7E9|edge|round|73|21|57|bottom|殻の内側を彩る薄い真珠層を、何枚も重ねる力が真珠の養殖に生かされています。|Pearl farmers rely on its ability to build up fine layers of the same nacre that lines its shell.
ガザミ|Japanese swimming crab|crab|6795A4|DAE5B5|dots|fan|88|23|51|cruise|いちばん後ろの脚の先が平たいオールのようになり、水中をすいすい泳げます。|The last pair of legs ends in flattened paddles that sweep it through the water.
シオマネキ|Milky fiddler crab|crab|B95234|F6D7A9|mask|fan|63|24|79|bottom|オスは左右どちらか一方の大きなはさみを振り、干潟でメスに合図を送ります。|On tidal flats a male waves one oversized claw, either left or right, to attract a mate.
モクズガニ|Japanese mitten crab|crab|716D51|403331|band|flow|88|20|35|night|はさみに手袋のような毛が密生し、秋には産卵のために川を下ります。|Furry mittens cover its claws. In autumn it travels downstream to breed near the sea.
タカアシガニ|Japanese spider crab|crab|EF804F|FFE1AF|spots|lance|125|16|12|bottom|海の深いところで暮らし、大きなオスが両脚を広げると三メートルを超えます。|A large male can stretch its spindly legs more than three meters across the deep seafloor.
キンチャクガニ|Boxer crab|crab|F3B792|563445|net|round|47|26|46|hide|左右のはさみに小さなイソギンチャクを一つずつ持ち、身を守ります。|It brandishes a tiny stinging anemone in each claw to fend off attackers.
カイカムリ|Sponge crab|crab|C9905F|E5B476|saddle|round|68|22|41|hide|切り取ったカイメンを後ろの脚で背中に押さえ、岩場の景色に溶け込みます。|Its back legs hold a piece of sponge over its shell, helping it blend into a rocky reef.
アメリカザリガニ|Red swamp crayfish|lobster|BB392D|ED9061|dots|fan|87|24|48|night|池の水が減る時期には、湿った土の中にトンネルを掘って過ごします。|When ponds begin to dry up, it digs a tunnel in the damp soil and waits underground.
ニホンザリガニ|Japanese crayfish|lobster|83523B|C79968|edge|short|72|16|29|hide|北日本の冷たい小川で、石の下や岸辺の木の根の間に身を寄せます。|In cool streams in northern Japan it shelters beneath stones and among tree roots along the bank.
ホンヤドカリ|Common Japanese hermit crab|crab|92704F|6ABFB3|bars|short|57|20|57|bottom|やわらかいおなかを空の巻き貝に収め、成長に合わせて大きな殻へ引っ越します。|An empty snail shell protects its soft abdomen until it grows big enough to move into a roomier one.
ウチワエビ|Japanese fan lobster|lobster|B67251|F3C28A|calico|fan|91|22|31|night|頭の前に張り出した平たい板は、大きく広がってうちわの形になった触角です。|The flat plates in front of its head are a pair of antennae shaped like broad hand fans.
タコクラゲ|Spotted jelly|jelly|C88B55|FFF2BC|spots|round|92|27|87|float|白い水玉のある傘に小さな藻をすまわせ、日中は明るい水面近くを泳ぎます。|Tiny algae live in its spotted bell, and by day it swims near the sunlit surface.
アカクラゲ|Japanese sea nettle|jelly|F89571|BA4154|stripe|ribbon|116|19|48|float|傘の中心から縁へ赤い筋が伸び、長い触手が水の流れをなぞります。|Red streaks radiate from the center of the bell as long tentacles trace the current.
サカサクラゲ|Upside-down jelly|jelly|9B957B|C5E8CA|net|fan|84|28|89|bottom|砂の上に傘を伏せ、共生する藻に光が当たるように房状の腕を上に向けます。|It rests bell-down on sand so the algae in its branching arms can soak up sunlight.
オワンクラゲ|Crystal jelly|jelly|B9EDE5|5BF1AC|glow|flow|94|18|30|float|傘の縁にある緑色蛍光タンパク質は、細胞の中を調べる研究にも使われています。|A green fluorescent protein from the rim of its bell helps scientists see inside living cells.
ホタルイカ|Firefly squid|squid|8062A3|56DCFF|dots|lance|62|16|17|night|腕の先や目の周り、おなかの小さな発光器から青い光を出します。|Light organs at the tips of its arms, around its eyes and along its belly give off a blue glow.
アオリイカ|Bigfin reef squid|squid|91C8BE|A47149|spots|veil|111|24|64|school|胴の両側を縁取る大きなひれを波打たせ、前にも後ろにも泳ぎます。|Waves ripple down the broad fins along both sides of its body as it swims forward or backward.
コウイカ|Golden cuttlefish|squid|B49B71|705345|wave|ribbon|94|20|53|bottom|胴の中にある白い甲の小部屋に入れる液体の量を調節して、浮き沈みします。|It adjusts the liquid in the tiny chambers of its cuttlebone to control how high it floats.
ミミイカ|Japanese bobtail squid|squid|BD7C6A|6F4944|dots|round|59|21|25|night|耳に似た丸いひれが左右にあり、昼は砂にもぐって目だけを出します。|Two round fins stick out like ears. By day it buries itself in sand with only its eyes showing.
イイダコ|Webfoot octopus|octopus|D89667|F9D09B|eye|short|73|19|34|hide|小さな巻き貝の殻などに隠れて暮らし、メスの卵はお米の粒に似ています。|It slips into empty snail shells for shelter. Its Japanese name comes from eggs that look like grains of rice.
ワモンダコ|Day octopus|octopus|AB714F|5DC8B4|eye|flow|108|27|73|cruise|昼のサンゴ礁で岩や砂に合わせて体の色や肌の凹凸を変えながら狩りをします。|As it hunts on the reef by day, its skin shifts in both color and texture to match rocks and sand.
ゴマフビロードウミウシ|Sea bunny|slug|FFF2DE|493644|dots|round|45|23|46|bottom|ふわふわに見える背中から立つ二本の耳のような突起で、水中のにおいを探ります。|Two little ears rise above its velvety back. These sense organs detect scents in the water.
アメフラシ|Japanese sea hare|slug|895372|E1B3A3|eye|flow|98|20|49|bottom|磯で海藻を食べて育ち、驚いたときには紫色の液を出すことがあります。|It grazes on seaweed along rocky shores and can release purple ink when startled.
マンジュウヒトデ|Cushion star|star|E89E4D|AA482C|net|round|91|27|77|bottom|幼いころは星形ですが、大きくなるにつれて腕の間がふくらみ、丸みを帯びます。|The young have a clear star shape. As they grow, the spaces between the arms fill out into a cushion.
ガンガゼ|Long-spined sea urchin|urchin|2D2547|6861CF|glow|spike|99|24|39|hide|細長いとげの間に、身を守ろうと小さな魚たちが集まることがあります。|Tiny fish sometimes shelter between the long, slender spines of this sea urchin.
シラヒゲウニ|Collector urchin|urchin|907582|F3DFBC|band|short|77|27|65|bottom|管足で貝殻や海藻の切れ端を拾い上げ、帽子のように背中にのせます。|Its tube feet pick up shells and scraps of seaweed to wear like little hats.
シライトイソギンチャク|Sebae anemone|anemone|EFD4CD|9856C5|edge|ribbon|103|26|80|bottom|紫色の先端を持つ長い触手の間が、クマノミの仲間のすみかになります。|Several kinds of clownfish make their homes among its long, purple-tipped tentacles.
タマイタダキイソギンチャク|Bubble-tip anemone|anemone|ED827D|F8D888|glow|round|89|26|76|bottom|触手の先が丸い泡のようにふくらむことがあり、足元は岩の割れ目に隠します。|Its tentacle tips can swell into little bulbs while its foot stays tucked in a rock crevice.
ハナヤサイサンゴ|Cauliflower coral|coral|F78B97|FFD2B5|dots|fan|117|27|90|bottom|小さなポリプが集まって枝を伸ばし、枝の間にはサンゴガニが暮らします。|Colonies of tiny polyps build knobbly branches where small coral crabs find shelter.
アオウミガメ|Green sea turtle|turtle|55AD93|DBCA77|net|lance|121|26|79|cruise|大人になると海草や海藻をよく食べ、息継ぎのために水面に鼻先を出します。|Adults often graze on seagrass and algae, lifting their nostrils above the surface for air.
ミシシッピニオイガメ|Common musk turtle|turtle|776C45|E6D688|stripe|short|79|24|45|bottom|池の底を歩いて食べ物を探し、浅い場所では首だけ伸ばして息を吸います。|It walks along the pond floor in search of food, stretching its neck to breathe in the shallows.`).map(([ja,en,shape,a,b,pattern,fin,size,temp,light,habit,jdesc,edesc],id)=>({ja,en,shape,a:'#'+a,b:'#'+b,pattern,fin,size:+size,temp:+temp,light:+light,habit,jdesc,edesc,id,group:id<180?'fish':id<240?'plant':'other'}))
const themes=rows(`サンゴの入り江|Coral Cove|reef|36dceb|027ea7|022c52|b3d5ac|cdfefa|1|1
ひすいの森|Jade Forest|forest|61eec2|208d8e|063744|b2c583|fffbbc|1.13|1
海底神殿|Sunken Temple|ruins|69ccff|407ea9|202958|dfc99f|f7e7d3|1|1.15
桜の泉|Cherry Blossom Spring|garden|ffcfc5|ac73ad|46316b|ffcab2|ffe6b2|.77|1.1
月の入り江|Moonlit Bay|reef|a3bafa|344e98|141946|688aca|ccecff|.87|.75
風の砂州|Windswept Shoal|sand|7df2d2|14a1a3|166881|fde299|fffacb|.6|1.32
藍の峡谷|Indigo Gorge|stone|47aeec|18529d|121b4e|69799d|a7fafa|1.36|.63
ラムネの浅瀬|Soda Springs|reef|82f4ec|1ca7be|19519c|c9ddae|fcffd3|.78|.85
紅葉の池|Maple Pond|garden|ffe290|a47b55|274452|dda762|fffed6|.91|1.23
白夜の水路|Midnight Sun Canal|ruins|daeafd|709dba|344c76|c9ceec|fff3ba|.72|1.26
苔むす渓流|Mossy Brook|stone|aee091|319588|163635|b6b66b|f2f7a8|1.14|1.26
真珠の庭|Pearl Garden|garden|b2f7ff|638ec1|464276|e5c9e6|fffce6|.94|.86
日暮れの港|Twilight Harbor|ruins|ffaf94|97618b|25284b|de8475|ffcf78|.82|.89
青の洞窟|Blue Grotto|stone|43dad7|126799|111944|437794|83fffc|1.42|1.21
朝もやの湖|Misty Lake|forest|c1ece6|568d9a|33425b|acb2b1|fcf7e7|.93|1
竜宮の回廊|Dragon Palace|ruins|ebaf9d|2c8ba1|1b2c6a|d5b895|fff0ac|1.23|.75
金色の潟|Golden Lagoon|sand|ffdfa1|4fb7a4|125765|fcc576|fffbba|.69|1.14
氷河の奥|Glacial Fjord|stone|b6f6fb|4889c9|133873|91c7ea|f6fcff|1.21|.83
昆布の小道|Kelp Trail|forest|d7e98a|3b9a73|184854|bdc29d|dffcb7|1.27|.8
星降る海|Sea of Stars|reef|9e91fc|5851af|231750|aa84d3|fbc1ff|.9|1.06`).map(([ja,en,kind,...c])=>({ja,en,kind,cc:c.slice(0,5).map(x=>'#'+x),relief:+c[5],width:+c[6]}))
const items=rows(`若葉の茂み|Fresh Shoots|broad|288958|b6ec79|117|1.0|lance|net
朝霧の細草|Misty Reeds|grass|17756e|81eed7|139|0.8|ribbon|edge
赤銅の大葉|Copper Blades|broad|9b423c|ffb169|105|1.2|round|bars
風待ちのリボン|Ribbon Grass|spiral|20837d|deee8d|158|0.7|lance|edge
小さなハスの庭|Tiny Lotus Garden|pad|258857|a6d963|72|1.6|round|net
若竹色のこけ玉|Bamboo Moss Ball|moss|317b44|a7e136|78|1.0|round|dots
木陰のシダ|Shade Fern|fern|14665e|75c786|112|0.9|lance|stripe
まどろみの羽根|Downy Fronds|feather|549946|e9ec69|130|0.9|veil|glow
桃の小枝|Peach Sprigs|stem|ae5264|ffb69f|101|1.2|round|edge
深緑のカーテン|Forest Curtain|kelp|17694a|8acc4e|170|0.8|lance|bars
斑入りのヒスイ葉|Speckled Jade|broad|31877a|bfedbd|82|1.2|fan|spots
金色の扇草|Golden Fans|fan|8d7624|ffdb6a|95|1.3|fan|net
水玉スイレン|Dappled Lily Pads|pad|406c4c|e6ec6d|98|1.6|fan|spots
真昼の青葉|Noon Greens|stem|32844d|cef8ae|154|0.8|lance|stripe
珊瑚色の羽根草|Coral Plumes|feather|a03b56|ff9093|86|1.4|flow|wave
ひとすじの銀|Silver Blades|grass|477d84|e7faf1|125|0.7|short|edge
水底のこけ丘|Mossy Hill|moss|1e6853|8aeb82|132|1.0|fan|glow
あめ色の海藻|Amber Kelp|kelp|8e612e|fbc06a|143|0.9|fan|spots
すみれ色のねじれ草|Violet Curls|spiral|614573|d7a3ff|106|0.9|fan|bars
淡雪の枝葉|Snow-Tipped Sprigs|stem|729279|f5fff0|84|1.0|fan|glow
たそがれのシダ|Twilight Fern|fern|515e9a|a9cefb|151|0.7|ribbon|edge
森のうちわ|Forest Fans|fan|337958|9ada6b|130|1.2|round|spots
ライム色の針葉|Lime Needles|grass|63a735|e5ff9c|68|1.4|ribbon|stripe
月影のハス|Moonlit Lotus|pad|337a83|b9fff7|114|1.1|round|edge
山吹色の木立|Yellow Sprigs|stem|b47e31|ffe472|136|1.0|short|dots
まるい川石|River Pebble|pebble|53747a|aac9c2|56|1.46|round|dots
黒雲の岩|Storm Boulder|stone|34485c|8394ae|117|1.15|spike|spots
夕焼けの砂岩|Sunset Sandstone|slate|ae6350|efab73|77|2.10|short|bars
森の隠れ穴|Forest Hideaway|hole|3f6558|8db38e|94|1.35|round|net
紫水晶の柱|Amethyst Spire|crystal|7853a6|ddc3fc|128|0.70|spike|glow
月の小石|Moon Pebble|pebble|acb5c0|f2f8f8|50|1.76|short|plain
青磁の岩山|Celadon Peak|stone|618a88|c4dfc1|149|0.72|lance|wave
波打ち際の平石|Tide Slab|slate|69828f|d4ede5|54|2.30|short|stripe
砂色の洞穴|Sandstone Cave|hole|a98658|edd7a9|81|1.75|fan|saddle
氷の結晶|Ice Crystal|crystal|58adca|defaff|111|0.85|lance|edge
桃色の玉石|Rose Cobble|pebble|ba797b|f4caba|64|1.08|round|calico
海底の玄武岩|Basalt Pinnacle|stone|303849|707b90|137|0.90|spike|tiger
苔緑の岩棚|Mossy Ledge|slate|647b54|b5cf80|75|1.94|short|net
沈んだ窓|Sunken Window|hole|526888|9db8df|119|0.98|round|eye
琥珀のかけら|Amber Shard|crystal|c07c31|ffe7a2|82|1.02|lance|band
空色の川石|Sky Pebble|pebble|5783a3|a2d9ef|72|1.58|round|stripe
朝焼けの峰|Dawn Crag|stone|915459|edb69f|160|0.62|spike|edge
夜色の板石|Midnight Slate|slate|293b56|7385af|62|2.19|short|wave
溶岩の小部屋|Lava Nook|hole|533738|bc715a|93|1.09|fan|spots
ヒスイの原石|Rough Jade|crystal|259075|bcf8bc|97|1.22|spike|net
白波の丸石|Seafoam Cobble|pebble|8ba9a9|d5fbf4|81|1.22|round|wave
黄土の大岩|Ochre Boulder|stone|a77549|edc178|103|1.56|round|saddle
水面を望む岩壁|Slate Cliff|slate|5b5068|bfa9be|144|0.67|lance|bars
潮だまりの岩穴|Tide Pool Grotto|hole|457b83|aedadd|105|1.52|round|mask
星明かりの水晶|Starlit Quartz|crystal|6070c6|e2efff|154|0.57|spike|glow
ねじれた流木|Twisted Driftwood|branch|784728|d79a60|102|1.62|fork|wave
杉の根っこ|Cedar Roots|root|553422|bf8b55|116|1.19|spike|net
柳の小橋|Willow Bridge|arch|825b39|d8bb75|83|2.02|flow|edge
森の切り株|Woodland Stump|stump|624137|be8553|78|1.11|short|bars
白樺の枝|Birch Bough|branch|bba996|fff1d2|93|1.30|fork|band
水底のマングローブ|Sunken Mangrove|root|633527|bd7350|143|1.12|ribbon|tiger
月形の流木|Crescent Arch|arch|714631|c3946a|117|1.27|lance|stripe
古いオークの株|Old Oak Stump|stump|443127|91633f|106|1.40|short|net
くぬぎの二股枝|Forked Oak Bough|branch|7b4d34|cf9563|123|0.99|fork|edge
細根の林|Tangle of Roots|root|7b4a2c|e4ad66|96|1.70|ribbon|wave
流木のトンネル|Driftwood Tunnel|arch|57362c|a47651|91|1.84|round|bars
赤松の切り株|Red Pine Stump|stump|9a4f36|e69861|90|0.91|spike|stripe
川を下った小枝|River Twig|branch|9d7755|edd198|63|1.85|short|dots
入り江の古木|Old Bay Roots|root|4d4134|9c8251|158|0.83|flow|bars
風に曲がった枝|Windswept Arch|arch|916348|e2aa7f|104|1.63|fork|saddle
半分沈んだ株|Buried Stump|stump|63503f|c2a481|58|1.64|fan|edge
黒檀の枝|Ebony Branch|branch|30212a|915e52|126|1.44|lance|stripe
ヤシの根|Palm Roots|root|93592f|e5b76e|108|1.03|ribbon|spots
夕日の丸木橋|Sunset Log Bridge|arch|ad6641|ffc98a|72|2.25|short|calico
流れ着いたヒノキ|Cypress Stump|stump|b08355|ffe1a2|121|0.72|fork|glow
沈んだ桜の枝|Cherry Bough|branch|8d4846|dea388|99|1.80|veil|band
深い森の根|Deep Forest Roots|root|433927|ae895e|165|0.89|spike|bars
白木の門|Pale Wood Arch|arch|ab9171|f3d3a5|134|1.15|round|plain
石炭色の切り株|Charcoal Stump|stump|38303a|937669|86|1.33|short|spots
海風の枝|Sea Breeze Branch|branch|826a51|d5c5a1|76|2.12|fork|net
モモイロサンゴ|Pink Coral|tree|dc526b|ffbdad|122|0.97|fork|glow
夕日のウミウチワ|Sunset Sea Fan|fan|ca4b35|ffba67|105|1.40|fan|net
レモンの海綿|Lemon Tube Sponge|tube|b57920|ffe575|84|1.06|short|edge
青空ヒトデ|Sky Star|star|2476cb|83f1ff|67|1.18|spike|dots
春色イソギンチャク|Spring Anemone|anemone|ff739a|fff3b8|74|1.46|flow|spots
真珠色の二枚貝|Pearl Shell|clam|a689ae|fff5ef|62|1.65|fan|edge
深海のウニ|Deep Sea Urchin|urchin|272145|a990dc|56|1.07|spike|dots
金色のサンゴ林|Golden Coral Grove|tree|d28727|fff199|145|0.69|lance|bars
すみれ色の扇|Violet Sea Fan|fan|6945a7|d7a1ec|99|1.62|ribbon|wave
空色の筒|Blue Chimneys|tube|2a7195|99e7fa|94|1.19|fork|stripe
みかん星|Tangerine Star|star|f2642c|ffd273|83|1.22|short|spots
ミントの触手|Mint Anemone|anemone|39ae8b|a6ffbe|99|1.28|ribbon|glow
夕焼けの貝殻|Sunset Shell|clam|d46e53|ffe09a|78|1.51|round|bars
黄緑のウニ|Lime Urchin|urchin|417e4b|b8ef5e|68|1.01|short|plain
氷色の枝サンゴ|Frost Coral|tree|4293bf|e1faff|116|0.85|spike|edge
紅のウミウチワ|Crimson Sea Fan|fan|a11446|ff9989|136|1.22|fan|glow
ぶどう色の海綿|Plum Tube Sponge|tube|77366e|ed9fda|114|0.95|flow|bars
桜色のヒトデ|Cherry Blossom Star|star|ee8aa5|fff5de|53|1.24|round|calico
炎のイソギンチャク|Flame Anemone|anemone|c83929|ffcb48|87|1.57|veil|mask
青磁のシャコガイ|Celadon Clam|clam|209083|bcfedf|95|1.38|fan|wave
赤銅のウニ|Copper Urchin|urchin|8d352a|ff9a5d|73|1.10|ribbon|band
真っ白なサンゴの枝|Ivory Coral|tree|d2bc9d|fffbed|102|1.01|flow|net
海ぶどう色の扇|Sea Grape Fan|fan|34876b|c7ef81|81|1.77|fan|edge
朱色の煙突|Vermilion Chimneys|tube|ae3629|ff9671|73|1.31|short|dots
夜光イソギンチャク|Moonbeam Anemone|anemone|5c5ca7|82f5fa|108|1.36|ribbon|glow`).map(([ja,en,shape,a,b,size,r,fin,pattern],id)=>({ja,en,shape,a:'#'+a,b:'#'+b,size:+size,r:+r,fin,pattern,id,group:['leaf','rock','wood','reef'][Math.floor(id/25)]}))
const goals=t=>rows(t).map(([ja,en,jdesc,edesc,key,n],id)=>({ja,en,jdesc,edesc,key,n:+n,id}))
const quests=goals(`ひとくち、どうぞ|A little snack|水槽の空いているところをタップして、初めてのごはんをあげよう。|Tap an open patch of water to offer your first meal.|feed|1
きみの名前|Who’s this?|気になる生きものを一匹選んで、図鑑を開いてみよう。|Pick a creature that catches your eye and open its guide entry.|read|1
青い光のひみつ|A streak of blue|ネオンテトラのページで、光る線を探してみてね。|Look for the bright stripe in the neon tetra’s guide entry.|read1|1
ゆらゆらのしっぽ|A tail like a fan|キンギョのページで、尾びれの使い方を見てみよう。|Find out how a goldfish uses its tail in the guide.|read0|1
光のさじ加減|A touch of light|光のつまみを一度動かして、水の色を見てみよう。|Move the light slider once and watch the color of the water.|light|1
おひっこし|Move-in day|図鑑から好きな仲間を一種類、水槽に迎えよう。|Choose a new resident from the guide and add it to the tank.|add|1
葉っぱのかくれ道|A leafy trail|水草の量を60％にして、小さな隠れ場所を作ろう。|Set plants to 60% to make a leafy hiding spot.|green60|1
水の中の剣|A sword underwater|アマゾンソードのページで、若い葉の色を調べてみてね。|Read about the color of young Amazon sword leaves in the guide.|read180|1
好きな水加減|Just warm enough|水温を24℃に合わせて、泳ぐ様子を眺めよう。|Set the water to 24°C and watch the swimmers.|temp24|1
一枚の思い出|A memory to keep|お気に入りの景色を写真モードで一枚撮ろう。|Use photo mode to take a picture of your favorite view.|photo|1
泡のおうち|A home of bubbles|ベタのページを開いて、泡を何に使うか読んでみよう。|Open the Siamese fighting fish entry to learn what it makes from bubbles.|read2|1
水槽の片隅に|A cozy corner|模様替えで「若葉の茂み」を置いてみよう。|Place Fresh Shoots in the tank.|place0|1
ふたつのひれ|Two tall fins|エンゼルフィッシュのページで、ひし形の姿を見てみよう。|Open the freshwater angelfish entry to see its diamond shape.|read3|1
絵の具のパレット|A painter’s palette|ナンヨウハギのページで、背中の模様を確かめよう。|Look at the markings on the palette surgeonfish in the guide.|read91|1
みんなの食卓|Dinner together|好きなときに、合わせて3回ごはんをあげよう。|Offer food three times in all, whenever you like.|feed|3
ふたりの出会い|A chance to meet|一緒に過ごしてほしい魚を二匹選んで、ペアにしよう。|Choose two fish you’d like to see together and make a pair.|pair|1
しましまの家|A striped neighbor|カクレクマノミのページで、いつもの隠れ場所を調べよう。|Read about the ocellaris clownfish’s favorite hiding place.|read90|1
小さな葉の図鑑|A little herbarium|気になる水草を3種類、図鑑で見比べよう。|Compare three kinds of plants by opening their guide entries.|plant|3
はじめまして、赤ちゃん|Hello, little one|ペアの卵から最初の一匹がかえるのを見守ろう。|Let your first baby fish hatch from an egg.|hatch|1
壁紙を選ぶ日|A change of scenery|背景を2種類使って、どちらが似合うか見てみよう。|Try two background themes to see which one fits your tank.|theme|2
春を呼ぼう|Here comes spring|季節を春に合わせて、やわらかな光を入れよう。|Set the season to spring and let in the soft light.|season0|1
朝のカーテン|Opening the curtains|時間帯を朝にして、目覚める水槽を眺めよう。|Choose dawn and watch the tank wake up.|time0|1
おはようの合図|Rise and shine|朝の水槽に、ごはんをひとつまみ届けよう。|Offer a pinch of food at dawn.|feedTime0|1
小さな水面散歩|A surface stroll|ミナミメダカを図鑑から迎えて、水面を眺めよう。|Add a southern medaka from the guide and watch the surface.|add173|1
水辺のお花見|Blossoms by the water|背景に「桜の泉」を選んでね。|Choose Cherry Blossom Spring as your background.|theme3|1
池の四つ葉|Four little leaves|デンジソウのページで、葉っぱをよく見てみよう。|Take a closer look at the leaves in the water clover entry.|read218|1
春のぬくもり|Warming up|水温を21℃にして、春の池を思い浮かべよう。|Set the water to 21°C and imagine a pond in spring.|temp21|1
水中の花束|An underwater bouquet|水草の量を75％にして、緑をたっぷり楽しもう。|Set plants to 75% for a lush underwater garden.|green75|1
小さな庭師|A little gardener|図鑑からアマゾンソードを水槽に植えてみよう。|Plant an Amazon sword from the guide.|add180|1
春のピクニック|A spring picnic|春の景色の中で、ごはんをあげよう。|Feed the residents while the tank is in spring.|feedSeason0|1
恋の色|Courtship colors|オイカワのページを開いて、初夏の装いを読んでみよう。|Read about the pale chub’s early summer colors in the guide.|read169|1
すてきな巣作り|A woven nest|イトヨのページで、巣を作る材料を見つけてね。|Open the three-spined stickleback entry to find out what goes into its nest.|read174|1
ひと休みの明るさ|Restful light|光を45％に合わせて、少し落ち着いた水辺にしよう。|Set the light to 45% for a quiet moment by the water.|light45|1
泳ぐ宝石|Jewels in motion|図鑑からニシキゴイを迎えて、ゆったり泳ぐ姿を眺めよう。|Add a koi carp from the guide and watch it glide.|add4|1
魚以外の仲間|Beyond the fish|エビや貝などのページを3種類開いてみよう。|Read three entries in the guide’s section for shrimp, snails and other creatures.|other|3
はるかぜ便り|Spring greetings|春の水槽を写真に残してみよう。|Take a photo of the tank in spring.|photoSeason0|1
木漏れ日の一枚|First light|朝の光で水槽の写真を撮ってね。|Photograph your tank at dawn.|photoTime0|1
もうひと組|Another match|これまでに合わせて2組のペアを作ろう。|Make two pairs in all.|pair|2
図鑑のしおり|Five little bookmarks|好きな魚を5種類、図鑑で読んでみよう。|Read about five different fish in the guide.|fish|5
水辺の小さな庭|A waterside garden|3種類の飾りを、好きな順番で置いてみよう。|Try out three different decorations in any order.|decor|3
夏の海開き|The start of summer|季節を夏にして、水槽に夏の日差しを呼び込もう。|Set the season to summer to bring in the sunshine.|season1|1
真昼の海|High noon|時間帯を昼に合わせて、水面をよく見てみよう。|Choose daytime and watch the surface of the water.|time1|1
陽だまりランチ|Lunch in the sun|昼の水槽にごはんをあげよう。|Offer food in the daytime.|feedTime1|1
南の浅瀬|Tropical shallows|水温を26℃にして、南の島の海を思い浮かべよう。|Set the water to 26°C and picture a tropical lagoon.|temp26|1
サンゴ礁のレモン|A splash of lemon|図鑑からキイロハギを迎えて、黄色をひとさじ加えよう。|Add a yellow tang from the guide for a splash of lemon yellow.|add94|1
小さな旗|A tiny flag|ハタタテハゼのページで、旗に似たひれを探そう。|Look for the flaglike fin in the fire goby’s guide entry.|read110|1
夏の水玉|Summer polka dots|ミナミハコフグを水槽に迎えてみてね。|Invite a yellow boxfish into the tank.|add118|1
穴の番人|Burrow patrol|ネジリンボウのページで、同居人の名前を確かめよう。|Read the sailfin shrimpgoby’s entry to find out who shares its burrow.|read111|1
砂の掘り手|Digging in the sand|ニシキテッポウエビのページを開いてみよう。|Meet the tiger pistol shrimp in the guide.|read253|1
晴れた日の水面|A bright surface|光を85％に合わせて、水面の揺らぎを眺めよう。|Set the light to 85% and watch the ripples.|light85|1
夏のおすそ分け|A summer treat|夏の水槽で、仲間にごはんをあげよう。|Share a meal with your tank residents in summer.|feedSeason1|1
桃色の枝|A branch of pink|模様替えで「モモイロサンゴ」を置こう。|Place Pink Coral in the tank.|place75|1
海のおそうじ屋さん|A reef cleaning station|ホンソメワケベラのページで、大きな魚との関係を読んでみよう。|Find out how the bluestreak cleaner wrasse helps larger fish in the guide.|read106|1
エビもお手伝い|A helping claw|アカスジシラヒゲエビの図鑑を読んでみてね。|Read the skunk cleaner shrimp’s entry in the guide.|read250|1
大きな翼|Underwater wings|ナンヨウマンタを水槽に迎えてみよう。|Bring a reef manta ray into the tank.|add142|1
ひらけた海|Room to roam|水草の量を25％にして、広々とした景色を作ろう。|Set plants to 25% for a wide-open view.|green25|1
海の大食堂|A giant’s menu|ジンベエザメのページで、好きな食べ物を調べよう。|Check the whale shark’s guide entry to see what it eats.|read145|1
光の一枚|Caught in the light|昼の明るい水槽を撮影しよう。|Take a photo in the light of day.|photoTime1|1
夏の絵はがき|A summer postcard|夏の水槽を写真に収めよう。|Capture the tank in a summer photo.|photoSeason1|1
次はどんな子かな|Who will hatch next?|これまでに合わせて2匹の子がかえるのを見守ろう。|Watch over your eggs until two babies have hatched in all.|hatch|2
秋の訪れ|A hint of autumn|季節を秋にして、光の色の変化を楽しもう。|Choose autumn and enjoy the changing light.|season2|1
夕焼けの窓|A window at sunset|時間帯を夕方に合わせて、暮れゆく水槽を眺めよう。|Choose dusk and watch the evening light settle over the tank.|time2|1
夕食の時間|Supper time|夕方の水槽で、ごはんをあげよう。|Serve a meal at dusk.|feedTime2|1
秋を映す石|Smooth as a stone|模様替えで「まるい川石」を置いてみてね。|Place the River Pebble in your tank.|place25|1
上流の木陰|Upstream shade|ヤマメの図鑑を開き、斑点の役割を調べてみよう。|Open the landlocked masu salmon entry to find out what its spots do.|read167|1
川を旅した枝|A well-traveled branch|模様替えで「ねじれた流木」を水槽に置こう。|Place the Twisted Driftwood in the tank.|place50|1
小さな川の森|A riverside forest|背景を「ひすいの森」に変えてみよう。|Switch the background to Jade Forest.|theme1|1
せせらぎの緑|Green in the stream|バイカモのページを開いて、流れの中の姿を思い浮かべよう。|Open the plum blossom water crowfoot entry and picture it in a stream.|read238|1
紅い実ひとつ|A cherry in the leaves|図鑑からチェリーシュリンプを迎えてみよう。|Add a cherry shrimp from the guide.|add240|1
森の記念写真|A forest portrait|「ひすいの森」を背景にして写真を撮ろう。|Take a photo with Jade Forest as the background.|photoTheme1|1
秋のごちそう|An autumn feast|秋の水槽に食事を届けよう。|Feed your tank residents in autumn.|feedSeason2|1
ひんやりした流れ|A cool current|水温を19℃にして、涼しい川辺を思い浮かべよう。|Set the water to 19°C and imagine a cool riverbank.|temp19|1
こはく色の魚|A flash of amber|図鑑からカワムツを迎えよう。|Add a dark chub from the guide.|add170|1
岩の下をのぞいて|Under the rocks|ドンコのページで、昼間の居場所を調べよう。|Read the dark sleeper entry to learn where it spends the day.|read175|1
水草のステンドグラス|A window in a leaf|レースプラントのページで、不思議な葉の形を見てみよう。|Explore the unusual leaves in the Madagascar laceleaf entry.|read221|1
夕暮れの一枚|A sunset souvenir|夕方の水槽を撮影しよう。|Photograph your tank at dusk.|photoTime2|1
秋色アルバム|An autumn album|秋の水槽の写真を一枚撮ろう。|Take a picture of the tank in autumn.|photoSeason2|1
巻き貝のしま模様|A striped shell|シマカノコガイの図鑑を開いてみよう。|Open the zebra nerite entry in the guide.|read243|1
静かな探検|A quiet expedition|背景に「海底神殿」を選んで、水の中の遺跡を想像しよう。|Choose Sunken Temple and imagine the ruins beneath the water.|theme2|1
わが家だけの模様|A special pattern|配合の組み合わせを選んで、レアな姿の子を一匹かえそう。|Choose a breeding pair that will give you a baby with a rare look and let it hatch.|rare|1
冬の水の色|Winter waters|季節を冬に合わせて、水槽の色を見てみよう。|Choose winter and take a look at the colors in the water.|season3|1
星が出るころ|When stars come out|時間帯を夜にして、静かな水槽をのぞこう。|Choose night and look in on the quiet tank.|time3|1
小さな夜食|A midnight snack|夜に活動する仲間にも、ごはんを届けよう。|Offer food at night for the late risers.|feedTime3|1
月の道|A path of moonlight|背景を「月の入り江」に変えてね。|Switch the background to Moonlit Bay.|theme4|1
やさしい暗さ|A soft glow|光を30％にして、静かな水辺を作ろう。|Set the light to 30% for a peaceful glow.|light30|1
遠い海への旅|A long journey|ニホンウナギの図鑑を開いて、旅の行き先を読もう。|Read the Japanese eel entry to learn where its journey leads.|read165|1
月をもうひとつ|Another moon|図鑑からミズクラゲを迎えてみよう。|Invite a moon jelly into the tank from the guide.|add242|1
海の星|Star of the sea|アカヒトデのページを開いて、水底の星を見てみよう。|Open the Japanese red sea star entry to meet a star of the seafloor.|read244|1
冬の食卓|A winter meal|冬の水槽でごはんをあげよう。|Feed the residents in winter.|feedSeason3|1
丸い緑のなぞ|A round green mystery|マリモの図鑑を開いて、丸くなる理由を探ろう。|Read about marimo to learn how it gets its round shape.|read187|1
北の湖|A northern lake|水温を17℃にして、冷たい湖を思い浮かべよう。|Set the water to 17°C and picture a cool northern lake.|temp17|1
波に揺られて|Rocking with the waves|ダンゴウオのページで、海藻につかまる方法を調べよう。|Open the Japanese lumpsucker entry to see how it clings to seaweed.|read164|1
しましまの毛布|A striped blanket|クラウンローチの図鑑で、眠る姿を読んでみよう。|Read the clown loach entry to find out how it sleeps.|read8|1
サメのお昼寝|A shark at rest|ネムリブカのページで、お昼寝の場所を探そう。|Read the whitetip reef shark entry to find its daytime resting spot.|read146|1
深い青の一枚|After dark|夜の水槽の写真を撮ろう。|Take a picture of the tank at night.|photoTime3|1
月夜の入り江|A cove by moonlight|「月の入り江」を背景にして、写真を残そう。|Take a photo with Moonlit Bay as the background.|photoTheme4|1
四季のしめくくり|A winter keepsake|冬の水槽を一枚撮影しよう。|Capture the winter tank in a photo.|photoSeason3|1
水辺の本棚|A waterside bookshelf|図鑑で合わせて30種類のページを開いてみよう。|Explore 30 different guide entries in all.|read|30
小さな家族|A little family|ゆっくり、合わせて3匹の子がかえるのを見届けよう。|Take your time and let three babies hatch in all.|hatch|3
また会えたね|Welcome back|好きなときに、ごはんを合わせて10回あげよう。|Feed your friends ten times in all, at your own pace.|feed|10`),ach=goals(`最初のひとつまみ|First pinch|初めてごはんをあげる|Feed the tank for the first time|feed|1
おやつの時間|Snack time|ごはんを5回あげる|Offer food 5 times|feed|5
水辺の小さな食堂|Waterfront café|ごはんを12回あげる|Feed your residents 12 times|feed|12
ひれが集まる場所|A gathering of fins|ごはんを30回あげる|Serve 30 meals in all|feed|30
おなじみの手|A familiar hand|ごはんを60回あげる|Feed the tank 60 times|feed|60
百回目のごちそう|A hundred feasts|ごはんを100回あげる|Offer your 100th meal|feed|100
最初のページ|First page|図鑑のページを初めて開く|Read your first entry in the guide|read|1
名前を覚えたよ|On a first-name basis|図鑑で10種類の生きものについて読む|Read 10 different guide entries|read|10
水辺のノート|Waterside notebook|図鑑で30種類の生きものについて読む|Explore 30 different entries in the guide|read|30
百の出会い|A hundred introductions|図鑑で100種類の生きものについて読む|Read about 100 different species|read|100
水中図書館|Underwater library|図鑑で200種類の生きものについて読む|Visit 200 different pages in the guide|read|200
すみずみまで|Cover to cover|図鑑で全300種類について読む|Read all 300 species entries|read|300
ひれの形いろいろ|A fan of fins|図鑑で魚を3種類見る|Look up 3 kinds of fish|fish|3
うろこの色見本|A palette of scales|図鑑で魚を15種類見る|Read about 15 kinds of fish|fish|15
魚の横顔|Fish in profile|図鑑で魚を45種類見る|Explore 45 different fish entries|fish|45
海と川の旅|From rivers to reefs|図鑑で魚を90種類見る|Look up 90 fish species|fish|90
お魚博士|Fish expert|図鑑で魚を全180種類見る|Read about all 180 kinds of fish|fish|180
一枚の葉から|From a single leaf|図鑑で初めて水草を見る|Open a plant entry in the guide|plant|1
水中の押し葉|Pressed leaves|図鑑で水草を10種類見る|Read about 10 aquatic plants|plant|10
緑の散歩道|A leafy walk|図鑑で水草を30種類見る|Look up 30 kinds of plants|plant|30
水中植物園|Aquatic botanist|図鑑で水草を全60種類見る|Explore all 60 plant entries|plant|60
ちいさな隣人|Unexpected neighbors|図鑑でエビや貝などを1種類見る|Read one entry about shrimp, snails or other creatures|other|1
小さな探検隊|Little explorers|図鑑でエビや貝などを10種類見る|Look up 10 kinds of shrimp, snails or other creatures|other|10
殻と触角のひみつ|Shells and feelers|図鑑でエビや貝などを30種類見る|Explore 30 entries about shrimp, snails or other creatures|other|30
にぎやかな仲間たち|A lively crowd|図鑑でエビや貝などを全60種類見る|Read all 60 entries about shrimp, snails and other creatures|other|60
ようこそ、水槽へ|Welcome aboard|初めて図鑑から生きものを迎える|Welcome your first resident from the guide|add|1
引っ越しのお手伝い|Helping hands|図鑑から生きものを5回迎える|Bring a resident from the guide into the tank 5 times|add|5
いつでもおいで|An open invitation|図鑑から生きものを15回迎える|Welcome residents from the guide 15 times|add|15
広がるご近所|The neighborhood grows|図鑑から生きものを30回迎える|Add residents from the guide 30 times|add|30
水辺の案内人|Waterside host|図鑑から生きものを60回迎える|Bring residents into the tank from the guide 60 times|add|60
よりそう二匹|Side by side|初めてペアを作る|Make your first pair|pair|1
出会いの橋|A bridge between two|ペアを3組作る|Bring 3 pairs together|pair|3
ひれを重ねて|Fin to fin|ペアを10組作る|Make 10 pairs in all|pair|10
水中の仲人|Underwater matchmaker|ペアを25組作る|Bring 25 pairs together|pair|25
生まれたよ|A new arrival|初めて卵がかえる|Hatch your first egg|hatch|1
小さなしっぽ|Tiny tails|卵が合わせて3個かえる|Hatch 3 eggs in all|hatch|3
水辺のゆりかご|A watery cradle|卵が合わせて6個かえる|Hatch 6 eggs|hatch|6
受け継いだ色|Family colors|卵が合わせて12個かえる|Hatch a total of 12 eggs|hatch|12
家族のアルバム|Family album|卵が合わせて24個かえる|Hatch 24 eggs over time|hatch|24
特別な一匹|One of a kind|レアな子が初めて生まれる|Hatch your first rare fish|rare|1
色を紡いで|Woven colors|レアな子が合わせて5匹生まれる|Hatch 5 rare fish in all|rare|5
宝石の群れ|A school of gems|レアな子が合わせて12匹生まれる|Hatch 12 rare fish|rare|12
配合のひらめき|A perfect match|2通りの配合でレアな子が生まれる|Hatch rare fish from 2 different pairings|recipes|2
模様の研究室|Pattern workshop|4通りの配合でレアな子が生まれる|Hatch rare fish from 4 different pairings|recipes|4
八つの組み合わせ|All eight matches|全8通りの配合でレアな子が生まれる|Hatch rare fish from all 8 special pairings|recipes|8
水の絵はがき|A postcard from the tank|写真を初めて保存する|Save your first photo|photo|1
三枚の物語|A story in three frames|写真を3枚保存する|Save 3 photos|photo|3
光をつかまえて|Catching the light|写真を10枚保存する|Save 10 photos|photo|10
ひれの一瞬|A flick of a fin|写真を20枚保存する|Save 20 pictures of the tank|photo|20
水中写真家|Underwater photographer|写真を50枚保存する|Save your 50th photo|photo|50
窓の向こう|Through the window|背景を初めて選ぶ|Choose your first background|theme|1
三つの水辺|Three shores|背景を3種類使う|Try 3 different backgrounds|theme|3
景色の旅人|Scenic route|背景を7種類使う|Explore 7 background themes|theme|7
遠くの水音|Distant waters|背景を12種類使う|Try 12 different backgrounds|theme|12
水辺をめぐる旅|A world of water|背景を全20種類使う|Explore all 20 backgrounds|theme|20
景色にひとつ|A personal touch|初めて飾りを置く|Place your first decoration|decor|1
お気に入りの隅|A favorite corner|飾りを5種類置く|Try 5 different decorations|decor|5
水底のアトリエ|Studio on the sand|飾りを20種類置く|Place 20 different decorations over time|decor|20
小さな造園家|Landscape designer|飾りを50種類置く|Try 50 different decorations|decor|50
百通りの飾り|A hundred treasures|飾りを全100種類置く|Use all 100 decorations over time|decor|100
最初の一石|The first stone|岩や石を1種類置く|Place a rock in the tank|rock|1
石を拾う人|Stone collector|岩や石を8種類置く|Try 8 kinds of rock|rock|8
水底の石庭|A garden of stones|岩や石を全25種類置く|Use all 25 kinds of rock over time|rock|25
流れ着いた枝|A drifting branch|流木を1種類置く|Place a piece of driftwood|wood|1
枝のトンネル|A tunnel of branches|流木を8種類置く|Try 8 kinds of driftwood|wood|8
沈んだ森|Sunken forest|流木を全25種類置く|Use all 25 kinds of driftwood over time|wood|25
若葉の陰|In the shade of leaves|飾りの水草を1種類置く|Place a decorative plant|leaf|1
緑のかくれんぼ|Hide and seek|飾りの水草を8種類置く|Try 8 different decorative plants|leaf|8
水底の草原|Underwater meadow|飾りの水草を全25種類置く|Use all 25 decorative plants over time|leaf|25
海からの贈り物|A gift from the sea|サンゴなど海の飾りを1種類置く|Place a reef decoration|reef|1
潮だまり散歩|A tide pool stroll|サンゴなど海の飾りを8種類置く|Try 8 different reef decorations|reef|8
色とりどりのサンゴ礁|A reef in full color|サンゴなど海の飾りを全25種類置く|Use all 25 reef decorations over time|reef|25
水温を確かめて|Testing the water|初めて水温を変える|Adjust the temperature for the first time|temp|1
ぴったりの温度|Just the right warmth|水温を5回変える|Adjust the water temperature 5 times|temp|5
水温の研究家|Temperature expert|水温を15回変える|Change the water temperature 15 times|temp|15
光のつまみ|First light adjustment|初めて光の強さを変える|Adjust the light for the first time|light|1
明かりの魔法|A trick of the light|光の強さを5回変える|Adjust the brightness 5 times|light|5
水面の照明係|Lighting designer|光の強さを15回変える|Adjust the brightness 15 times|light|15
水草のお手入れ|Tending the plants|初めて水草の量を変える|Adjust the amount of greenery for the first time|green|1
緑のさじ加減|A touch of green|水草の量を5回変える|Adjust the amount of greenery 5 times|green|5
葉陰の庭師|A gardener in the shade|水草の量を15回変える|Adjust the amount of greenery 15 times|green|15
季節の変わり目|A change of season|二つの季節の水槽を見る|See the tank in 2 seasons|season|2
季節のたより|Seasonal letters|三つの季節の水槽を見る|Visit the tank in 3 seasons|season|3
水辺の四季|Four seasons by the water|春夏秋冬の水槽を見る|See the tank in all 4 seasons|season|4
ふたつの光|Two shades of light|二つの時間帯の水槽を見る|See the tank at 2 times of day|time|2
変わる水の色|Shifting colors|三つの時間帯の水槽を見る|See the tank at 3 times of day|time|3
水の時計|A water clock|四つの時間帯の水槽を見る|See the tank at all 4 times of day|time|4
おかえりなさい|A return visit|別の日にもう一度水槽を開く|Visit the tank on 2 different days|days|2
一週間ぶんの景色|A week of views|水槽を合計7日開く|Visit on 7 days in all|days|7
水辺の常連さん|A familiar face|水槽を合計15日開く|Visit on 15 different days|days|15
三十日の思い出|Thirty days of memories|水槽を合計30日開く|Visit on 30 days in all|days|30
ひと息つこう|A moment to pause|水槽で合計3分過ごす|Spend a total of 3 minutes at the tank|minutes|3
水音のそばで|By the water|水槽で合計15分過ごす|Spend 15 minutes at the tank in all|minutes|15
一時間の旅|An hour underwater|水槽で合計60分過ごす|Spend a total of 60 minutes at the tank|minutes|60
ゆったりした午後|A leisurely afternoon|水槽で合計180分過ごす|Spend 180 minutes at the tank in all|minutes|180
最初のお手伝い|First favor|お願いを一つかなえる|Complete your first request|quests|1
十のありがとう|Ten little thanks|お願いを10件かなえる|Complete 10 requests|quests|10
頼れるおとなりさん|A helpful neighbor|お願いを25件かなえる|Complete 25 requests|quests|25
水辺の相談役|A trusted friend|お願いを50件かなえる|Complete 50 requests|quests|50
みんなの願い|Every wish fulfilled|お願いを全100件かなえる|Complete all 100 requests|quests|100`)

// All shapes are drawn in local coordinates. Fish face left at rest.
const tau=Math.PI*2,{sin,cos,pow,sqrt,abs,min,max,atan2,floor,round}=Math
const clamp=(x,l=0,h=1)=>max(l,min(h,x))
function rng(s){return ()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))
const mix=(a,b,q)=>{let v=rgb(b);return '#'+rgb(a).map((x,i)=>round(x*(1-q)+q*v[i]).toString(16).padStart(2,'0')).join('')}
function stops(g,cc){cc.forEach((c,i)=>g.addColorStop(i/(cc.length-1),c));return g}
let c
function grad(x,y,X,Y,...cc){return stops(c.createLinearGradient(x,y,X,Y),cc)}
function rad(x,y,r,...cc){return stops(c.createRadialGradient(x,y,0,x,y,r),cc)}
function fill(f){c.fillStyle=f;c.fill()}
function stroke(f,w=1){c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function dot(x,y,r,f,h=r,a=0){c.beginPath();c.ellipse(x,y,abs(r),abs(h),a,0,tau);fill(f)}
function path(d,f,s,w=1){let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}return p}
function line(x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);stroke(f,w)}
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function layer(w,h,draw,d=1){let el=document.createElement('canvas'),old=c;el.width=round(w*d);el.height=round(h*d);c=el.getContext('2d');c.scale(d,d);c.lineCap=c.lineJoin='round';draw();c=old;return el}
const cheekColors=['#ff6278','#ff9483','#ff7976','#ff819a','#ff805a']
// Live instances blink. The same centered circle is used in still illustrations.
function fishMood(o){
 const id=o.id,night=typeof phase!=='undefined'&&phase===3
 const happy=typeof happyUntil==='number'?clamp((happyUntil-performance.now())/750):0
 const still=typeof motion!=='undefined'&&motion.matches
 const key=o.faceKey
 let blink=0
 if(id!==17&&!still&&key!=null&&typeof clock==='number'){
  const interval=9+((id*41+key*29)%47)*.125
  const t=(clock+key*3.675+id*1.71)%interval
  const d=(t-interval*.64)/(night?.43:.36)
  if(abs(d)<1)blink=cos(d*tau/4)**2
 }
 return {happy,night,open:id===17?0:1-blink,rim:o.group==='fish'?1.075:1.15,
  blush:cheekColors[(id*3)%5],type:id%4}
}
// The D study moved the clownfish eye slightly toward the nose, off its band.
function eyeLead(o,r,mood){return o.id===90?r*mood.rim*.825*.91*.56:0}
function roundEye(x,y,r,mood){
 const tr=c.getTransform()
 // Project the attachment point with the face but preserve the area scale
 // independently of stretch, rotation and reflections. Also keeps the one
 // glint on the same side of the disk throughout a turn.
 const k=sqrt(abs(tr.a*tr.d-tr.b*tr.c))
 const unit=r*mood.rim*.825*.91*k
 const aperture=.065+.935*mood.open
 c.save()
 c.setTransform(1,0,0,1,tr.a*x+tr.c*y+tr.e,tr.b*x+tr.d*y+tr.f)
 dot(0,0,unit*.955,'#ffffff',unit*.955*aperture)
 dot(0,0,unit*.61,'#000000',unit*.61*aperture)
 c.globalAlpha*=mood.open
 dot(-unit*.171,-unit*.251*aperture,unit*.107,'#fffefa',unit*.107*aperture)
 c.restore()
}
// Distinctive head proportions. Keep the cheek and mouth anchors unchanged.
// All lengths are local to the animal. No eye is aimed at other swimmers.
const eyeSize={
 74:.60,75:.49,79:.68,80:.71,145:.69,179:.56,
 76:1.12,121:1.16,125:1.19,126:1.18,127:1.19,162:1.21,177:1.09
}
function closedEye(x,y,r,mood){
 // A resting arc for the cave form. No white, pupil or catchlight.
 const u=r*mood.rim*.825*.91
 c.save();c.translate(x,y);c.scale(u,u);c.lineCap='round'
 c.beginPath();c.moveTo(-.76,-.1);c.quadraticCurveTo(0,.57,.76,-.1)
 stroke('#623e39',.215);c.restore()
}
function headEye(o,x,y,r,mood){
 const id=o.id
 if(id===17){closedEye(x,y,r,mood);return}
 if(id===177){
  y-=5.2
  dot(x,y+1.28,r*1.06,grad(x,y-r,x,y+r,o.b,o.a),r*1.21)
 }else if(id===133)y-=2.35
 else if(id===162)y-=.94
 // The glass catfish's body is transparent but the eye is not.
 if(id===67){c.save();c.globalAlpha=min(1,c.globalAlpha/.62)}
 roundEye(x,y,r*(eyeSize[id]??1),mood)
 if(id===67)c.restore()
}
function cheek(x,y,r,mood){
 const {happy,night,blush}=mood
 c.save();c.translate(x,y);c.scale(r*(1+happy*.13),r*(.61+.05*happy))
 c.globalAlpha*=.84+.12*happy-(night?.21*(1-happy):0)
 dot(0,0,1,rad(0,0,1,blush+'fb',blush+'b5',blush+'00'))
 if(happy>0){
  c.globalAlpha*=happy*.77
  for(let a of [-.21,.21])line(a+.07,-.24,a-.07,.18,'#ffe7c4',.13)
 }
 c.restore()
}
function smile(x,y,w,mood,angle=0){
 const {happy,type,night}=mood
 const depth=.385+.036*type-(night?.055:0),open=happy*.34
 c.save();c.translate(x,y);c.rotate(angle);c.scale(w,w)
 // A continuous soft curve even for sharks and morays, without teeth.
 const end=-.055-happy*.045,tilt=mood.lip??1
 c.beginPath();c.moveTo(0,end*(1-tilt)/2);c.quadraticCurveTo(.49,depth-open*.12,1,end*(1+tilt)/2)
 stroke('#ffe3b392',.29);stroke('#3c1d32',.175)
 if(open>0){
  c.quadraticCurveTo(.51,depth+2*open,0,end*(1-tilt)/2)
  fill('#452036')
  c.beginPath();c.moveTo(.29,depth*.5+open*.29);c.quadraticCurveTo(.5,depth*.5+open*.05,.73,depth*.5+open*.22)
  c.quadraticCurveTo(.51,depth*.5+open*1.25,.29,depth*.5+open*.29)
  fill('#ff8f93')
 }
 c.restore()
}
function fishFace(o,h,nose,mood){
 const s=o.shape,flat=o.id===136||o.id===137
 const r=flat?4.1:clamp(3.03+.148*h+(o.id%3)*.15+(s==='shark'?.43:0),4.45,6.85)
 const x=flat?-31.15:-28.25
 const y=-(h*.21+.4)
 const width=clamp(5.1+h*.12,6.15,8.1)
 const beak=[98,124,134,82,54].includes(o.id)
 cheek(x+(flat?4.2:3.25),y+1.03*r+1.28,r*1.17,mood)
 smile(beak?-48.2:-40.95,beak?.48:nose*(s==='shark'?.32:.7)+1.02,beak?7.7:width,mood,beak?.04:-.025)
 if(flat)roundEye(-22.7,-h*.485,3.88,mood)
 if(o.id===123){c.translate(x,y);c.scale(1.26,1);roundEye(0,0,r*.89,mood)}
 else headEye(o,x-eyeLead(o,r,mood),y,r,mood)
}
const depths={oval:18,slim:10,disc:30,torpedo:12,flat:13,round:24,angel:25,eel:6,cat:12,carp:16,puffer:23,shark:13,goby:11,ray:21,seahorse:12}
function fish(o,t,turn,quality,bodyOnly=false){
 const {shape:s,fin:f,pattern:p,id}=o,A=o.a,B=o.b
 const mood=fishMood(o)
 const h=depths[s], m=sin(t)*.86, dr=cos(t)*.82, big=['veil','flow','ribbon'].includes(f),thin=h<=12
 const tip=big?58:51, fan=f=='fan', fr=f=='round'||f=='short'||fan
 const dy=(big?11:5)*m,r=(big?1.5:fan?1.27:f=='short'?.74:1)*(thin?12:s=='disc'?13:17), b=big?14:23, yb=dy*.25
 let dark=mix(A,'#08243a',.62),shine=mix(A,'#ffffde',.58),fin=id==91?'#ffd62e':id==49||id==6||id==2||s=='angel'?B:A
 c.save();c.lineJoin='round';c.lineCap='round'
 if(id===66)c.scale(1,-1)
 if(id===67)c.globalAlpha*=.62
 if(s=='eel'){
   function bend(j){return sin(t*1.13-j*.083)*(.23*j+10)*.69}
   for(let j=47;j>=-37;j-=1.6){
    let v=bend(j),r=6.5*(1-pow((j+32)/83,3)*.91)
    dot(j,v,3.3,grad(0,v-r,0,v+r,dark,A,shine),r)
    if(p=='dots'||p=='spots'||p=='net'){if(j%7<1&&j%7>=-.6)dot(j,v+sin(j)*1.8,1.36,B)}
    else if(p=='band'||p=='bars'||p=='tiger'){if(sin(j*(id==70?.54:.34))>.4)dot(j,v,1.5,B,r)}
    else if(p==='edge')dot(j,v-r,2,B,1)
   }
   let v=bend(-36)
   dot(-36.5,v,10.4,grad(0,v-7,0,v+7,dark,A,shine),7.3)
   if(id==141)path('M-44 '+(v-3)+'q-10 -1.5 -8 -5q4 -1 8 5',B)
   if(bodyOnly){c.restore();return}
   cheek(-32.45,v+2.42,4.1,mood)
   smile(-45.48,v+1.55,5.15,mood)
   headEye(o,-36,v-1.88,3.79,mood)
   c.restore();return
 }
 if(s=='ray'){
   path('M0 0 Q50 0 74 '+(dy*2),null,A,2)
   for(let i of [-1,1]) path('M-32 0 Q-24 '+(i*16)+' -5 '+(i*(39+m*8))+' Q-4 '+(i*27)+' 32 0Z',grad(0,0,0,i*40,A,B))
 }
 if(s=='ray'){
   dot(-8,0,27,rad(-13,-6,27,shine,A,dark),17)
   for(let j of [-1,1]){
    if(id==142)path('M-26 '+(j*8)+'l-16 '+j*3+' 16 '+(j*5),A)
    if(p!='plain'&&p!='saddle')for(let i=0;i<13;i++)dot(-12+13*cos(i*11),j*(11+8*sin(i)),p=='eye'?2.8:1.2,B)
   }
   c.translate(-22.5,0);c.rotate(tau/4)
   for(let j of [-1,1]){
    cheek(j*9.2,3.05,3.6,mood)
    roundEye(j*(id===142?10.55:6.9),-.6,3.55,mood)
   }
   smile(-3.45,4.3,6.9,mood)
   c.restore();return
 }
 if(s=='seahorse'){
   c.rotate(1.23);c.scale(1,-1)
   path('M-28 5Q-47 9 -40 -12 L-34 -25L-29 -23L-30 -9Q-26 -12 -17 -5 Q-7 6 12 -3 C33 -15 49 11 35 19 Q23 24 24 14 Q26 8 31 13 C24 22 42 17 35 7 Q30 1 9 10 Q-11 17 -28 5Z',grad(-5,-14,0,14,B,A,dark))
   for(let i=-3;i<=2;i++)dot(i*7,10-i*i*.7,3,B)
   if(id==131)for(let i=-3;i<4;i++){dot(i*7,13,3,A,11,i*.35);dot(i*7,-6,2.3,B,10,i*.24)}
   c.translate(-36,-4);c.scale(1,-1);c.rotate(-1.23)
   cheek(3.65,4.5,4.7,mood)
   smile(-11,5.86,6.7,mood,-.37)
   roundEye(0,0,4.37,mood)
   c.restore();return
 }
 if(id==121)for(let i=0;i<20;i++){let q=i*tau/20;line(-8+19*cos(q),13*sin(q),-8+32*cos(q),28*sin(q),B,1.35)}
 if(id===119)path('M-32 -5L-47 -23 -23 -12Z',A)
 if(id===50)path('M18 2Q34 20 60 23L24 9Z',B)
 if(id===74)path('M-40 4Q-50 20 -56 15',null,A,4)
 if([98,124,134,82,54].includes(id))path('M-31 -6L-57 -2 -57 1 -36 7Z',grad(-45,-5,-45,6,dark,A,shine))
 if(id===110)path('M-21 0Q-20 -49 -4 -37L-5 0Z',B)
 if(id===157)path('M-23 5 Q-3 -43 44 -30L2 0Z',shine+'bc')
 if(id===123)c.scale(.69,1)
 // Caudal fin and fine branching rays
 c.save();c.translate(b,yb);c.rotate(.19*dr);c.scale(1-.13*abs(m),1)
 let len=tip-b,fh=(s=='eel'?6:r)
 let tail=big?`M-5 -3 Q7 ${-fh*1.2} ${len+2} ${-fh+dy} Q${len-9} ${-fh*.5+dy} ${len} ${-4+dy} Q${len+3} ${3+dy} ${len-4} ${8+dy} Q${len-6} ${fh*.83+dy} ${len+3} ${fh+dy} Q8 ${fh*1.1} -5 3Z`
  :fr?`M-4 -3 Q${len} ${-fh*1.55} ${len} ${dy} Q${len} ${fh*1.55} -4 3Z`:
  `M-4 -3 Q10 -7 ${len} ${-fh+dy} Q${f=='lance'?len*1.3:len*.19} ${dy} ${len} ${fh+dy} Q10 7 -4 3Z`
 let ft=path(tail,grad(0,0,len,dy,dark,fin,fin+'dc',id==90?'#212239':mix(fin,'#fff3b3',.4)+'ad'),dark+'77',.65)
 c.clip(ft)
 for(let i=-10;i<=10;i++)line(-3,0,len+3,dy+fh*i/9,i%2?'#ffffff57':'#16062d3d',.65)
 if(p=='spots'||p=='calico'||fan)for(let j=0;j<12;j++)dot(len*(.42+.16*(j%3)),fh*(j/10-.55)+dy,1.6,dark+'9c')
 c.restore()
 // dorsal and anal fins
 for(let k of [-1,1]){
 c.save();c.scale(1,k)
 let tall=(s=='angel'||s=='shark'||id==93), high=tall?(k<0?50:39):h+(k<0?10:5)+(big?5:0)
 if(s=='shark')high=k<0?33:15
 if(id==123)high=54
 let end=big?42:29
 let top=s=='shark'?12:tall?21:5
 let d=`M${k<0?-29:-13} 1 Q-12 ${high+1} ${top} ${high} Q${tall?11:20} ${high*.67} ${end} ${big?h+m*4:5} Q18 1 11 0Z`
 let g=path(d,grad(0,3,4,high,dark,fin,fin+'e8',id==90?'#15182a':shine+'ab'),dark+'77',.7)
 c.save();c.clip(g)
 for(let j=-20;j<=end;j+=2.4)line(j*.67,1,j+7+dr*3,high,'#ffffdf5c',.67)
 c.restore()
 if(f=='spike')for(let j=0;j<7;j++)line(-18+j*4,5,-15+j*5,high*(.82+.2*sin(j*.58)),fin,1.6)
 if(k<0&&id==93)path('M-1 18 Q-18 61 52 '+(46+dy),null,'#fffddc',2)
 c.restore()
 }
 // Main body flexes around the peduncle, with a separate specular pass.
 const nose=s=='carp'||s=='cat'||s=='goby'||s=='flat'?h*.29:s=='shark'?-.8:1
 let outline=`M-43 ${nose} C${s=='puffer'||s=='shark'?-43:-41.25} ${-h*.55} -22 ${-h*1.15} -9 ${-h} C9 ${-h*.97} ${b-10} ${-h*.33+yb} ${b+6} ${yb-3} L${b+6} ${yb+3} C${b-10} ${h*.33+yb} 8 ${h} -13 ${h} C-34 ${h*.94} -42 ${h*.45} -43 ${nose}Z`
 let skin=path(outline,grad(0,-h,0,h,dark,A,A,shine,'#fff6c9'),dark+'84',.66)
 c.save();c.clip(skin)
 if(p=='bars'||p=='tiger'||p=='band'||p=='mask'){
   let n=p=='band'?1:p=='mask'?2:p=='tiger'?7:id==90?3:4
   for(let i=0;i<n;i++){
    let x=n==1?-4:p=='mask'?-32+49*i:id==90?[-24,-2,21][i]:-27+i*47/(n-1),w=id==90?(i==2?5:i==1?11:8):n==1?14:25/n
    let d=`M${x} ${-h-3} Q${x+(i%2?-10:6)} 0 ${x+1} ${p=='tiger'?h*.61:h+3}`
    if(id==90)path(d,null,'#211f2d',w+3.2)
    path(d,null,B,w)
   }
 }else if(p=='stripe'||p=='glow'){
   let d='M-45 -3 Q-19 -6 31 '+(yb-1)
   if(p=='glow'){path(d,null,B+'82',8);path(d,null,'#04235f',6)}
   if([16,43,95,154,171].includes(id)){
    let n=id==95?9:id==43?5:3
    for(let i=0;i<n;i++)path('M-45 '+(h*(2*i/n-1))+'q40 -2 80 '+(3+yb),null,B,h/n*.79)
   }else path(d,null,B,h*.36)
   if(p=='glow')path(d,null,'#b9faff',1.25)
 }else if(p=='wave'||p=='net'){
   for(let j=-7;j<8;j++){
    c.beginPath()
    for(let i=-44;i<30;i+=2)c.lineTo(i,4.3*j+2.7*sin(i*.27+j*.56)+i*.04)
    stroke(B,p=='net'?.8:1.7)
    if(p=='net')line(j*6,-h,j*6+11,h,B,.9)
   }
 }else if(['spots','dots','calico','eye','saddle'].includes(p)){
   let random=rng(73+id)
   if(p=='saddle')path('M-13 -6L36 1L6 13L-4 7Z',B)
   else if(p=='eye'){dot(9,-h*.25,6,'#f8d072');dot(9,-h*.25,4.5,B)}
   else for(let i=0;i<(p=='calico'?14:p=='dots'?96:37);i++){
    let x=random()*67-39,y=(random()*2-1)*h,z=p=='calico'?2+random()*6:p=='dots'?1:1+random()*1.5
    dot(x,y,z,p=='calico'&&i%5==0?'#352640':B,z*1.3,x)
   }
 }else if(p=='edge')path(outline,null,B,6)
 if(id==91)path('M-40 -5 C-19 -18 2 -18 28 0 L4 0 C15 -10 -17 -9 -14 -2 Q-14 3 4 0 L16 6 C5 7 -10 12 -18 2 Q-21 -6 -40 -5','#102053')
 if(id==132)for(let i=0;i<12;i++)line(-21+i*3,-6,-18+i*5,-35+i*.65,A,1.6)
 if(id==103){dot(13,0,4,B);dot(-12,-14,5,B)}
 if(id==127)path('M-44 -3Q-22 -5 6 -2',null,B,4)
 if(quality>0&&!thin){
  for(let j=-3;j<=2;j++)for(let i=0;i<8;i++){
   let x=i*4.4-16+(j%2)*2,y=j*4
   c.beginPath();c.arc(x,y,2.6,-.77,.78);stroke('#fffecb36',.59)
  }
 }
 box(-45,-h,80,h*2,grad(0,-h,0,h,'#03244252','#eafcff25','#ffffff00','#051a4838','#06284487'))
 dot(-16,-h*.55,33,rad(-16,-h*.65,29,'rgba(255,254,198,'+(.306+.227*clamp((turn-.3)*2.5))+')','#ffffff00'),h*.31,-.06)
 path('M-40 -4 Q-26 '+(-h*1.21)+' -2 '+(-h+1),null,'#ffffdb9a',1.17)
 c.restore()
 if(s=='cat'||s=='carp')for(let k=0;k<2;k++)path('M-41 3Q-44 8 -'+(35+9*k)+' '+(15+m*2),null,shine,1)
 path('M-22 '+(-h*.48)+' Q-16 0 -24 '+(h*.63),null,'#43103258',.94)
 c.save();c.translate(-17,2);c.rotate(.24*m)
 let ff=path('M0 0 Q9 -4 21 5 Q16 17 6 10Z',grad(1,0,16,10,dark+'de',fin+'ec',shine+'ad'),dark+'6c',.6)
 c.clip(ff);for(let j=2;j<17;j+=2.1)line(0,0,23,j,'#fffcc879',.66)
 c.restore()
 if(s=='angel'||f=='ribbon')path('M-22 12 Q-18 35 '+(9+dy)+' 48',null,shine,1.45)
 if(!bodyOnly)fishFace(o,h,nose,mood)
 c.restore()
}
function critter(o,t){
 let mood
 function eye(x,y,r){roundEye(x,y,r,mood??=fishMood(o))}
 let {a:A,b:B,shape:s,fin:f,pattern:p,id}=o,m=sin(t),D=mix(A,'#051c36',.67),L=mix(B,'#ffffff',.5),n=f=='short'?6:f=='ribbon'?11:f=='flow'?9:8
 const glow=rad(-7,-18,45,L,A,D)
 if(id==293)c.scale(1.28,1.28)
 if(id==292){
  dot(0,0,31,glow);marking(31,31)
  for(let i=0;i<10;i++){
   c.rotate(tau/10);path('M0 -12l6 -10 -6 -5 -6 5Z',null,B,.85)
   if(i%2===0)dot(0,-29.8,.65,D)
  }
  return
 }
 if(id==261||id==265||id==266){
  let h=id==261?13:id==265?24:19
  dot(0,13,35,D,7)
  if(id==265)path('M-34 12L-6 -21 36 12Z',glow)
  else dot(0,2,34,glow,h)
  for(let j=0;j<10;j++)if(id==261)dot(-21+j*4,4,1.66,B);else line(j*5-23,12,id==265?-5:j*4-17,id==265?-17:-12,B,1.2)
  return
 }
 function marking(w,h){
   let rand=rng(o.id*7)
   for(let i=0;i<17;i++){
     let x=rand()*w*1.65-w*.8,y=rand()*h-h*.54
     if(['stripe','bars','tiger','band'].includes(p)){if(i<6)line((i-3)*w*.28,-h*.6,(i-2.5)*w*.28,h*.38,B+'9f',2)}
     else dot(x,y,p=='spots'||p=='calico'?3:p=='plain'?.4:1.4,B+'b0')
   }
 }
 if(s=='jelly'||s=='anemone'||s=='octopus'||s=='squid'){
  let j=s=='jelly',inv=s=='anemone'
  c.save();if(inv||o.id==282)c.rotate(Math.PI)
  c.translate(0,-6);c.scale(1+m*.05,1-m*.06)
  for(let i=0;i<n;i++){
   let x=(i-n*.5)*5
   c.beginPath()
   for(let y=2;y<30+sin(i*9)*10+n*2;y+=2)c.lineTo(x*(.67+y*.014)+sin(y*.16+i*15+t)*y*.14,y)
   stroke(grad(0,0,0,58,A,B,(j?A+'09':L)),j?(i%3==0?3:1):4)
  }
  if(j){
   if(id==283)c.scale(1.22,.72)
   if(id==280)c.scale(.86,1.1)
   dot(0,-9,49,rad(-1,-9,49,A+'51',A+'00'))
   path('M-32 4 C-32 -37 32 -37 32 4 Q25 10 17 5 Q7 12 0 6 Q-8 11 -16 5 Q-24 9 -32 4Z',grad(0,-27,0,7,'#ebfffe',A+'b0',A+'44',B+'ac'),L,1.3)
   for(let i=-2;i<=2;i++)path('M0 -25 Q'+i*13+' -19 '+i*10+' 4',null,L+'ae',1)
   if(id==280)for(let k=0;k<22;k++)dot(sin(k*2)*20,-10+9*sin(k*7),1.37,B)
   if(id==281)for(let k=-3;k<=3;k++)path('M0 -25 Q'+(k*10)+' -15 '+k*10+' 3',null,B,2.2)
   if(o.id==242)for(let v of [-1,1])for(let z of [-1,1]){c.beginPath();c.ellipse(v*5,z*3-7,4,2.4,0,0,tau);stroke(B,1.3)};dot(-10,-19,7,'#ffffff98',2,-.47);dot(0,1,30,L+'87',3)
  }else{
   if(id==285||id==287)for(let k of [-1,1])dot(k*17,-19,11,B,id==285?24:10,.2*k)
   if(id==296)for(let k=0;k<n;k++)dot((k-4)*7,33+9*sin(k*9),6,glow)
   dot(0,-10,inv?22:20,glow,s=='squid'?(id==287?21:32):19);marking(17,15)
   if(!inv)for(let i of [-10,8]) eye(i,-6,s==='squid'?(id===287?6.1:5.75):5)
  }
  c.restore()
 }else if(s=='crab'||s=='lobster'||s=='shrimp'){
  let crab=s=='crab'
  if(!crab){
    for(let i=0;i<3;i++)path('M-21 -4 Q-45 '+(-27+i*11)+' -61 '+(-16+i*8+m*3),null,B,1.2)
    for(let i=-1;i<=1;i++)dot(33,6+i*7+m*3,10,B,4,i*.6)
  }
  for(let i=-4;i<=4;i++){
    let u=i*(id==273?8:6), h=(id==273?30:17)+sin(t*2+i)*3
    path(`M${u*.6} 0 L${u*1.5} 6 L${u*1.7-4} ${h}`,null,A,2)
    if(!crab)dot(-u,-5+i*i*.7,9,grad(0,-11,0,11,L,A,D),12-i*.82)
  }
  if(s!='shrimp')for(let i of [-1,1]){
   line(10*i,0,34*i,-12+m*2,A,6);dot(35*i,-12,id==271&&i==1?18:11,glow,id==271&&i==1?17:9)
   if(id==274||id==272)for(let j=0;j<9;j++)dot(35*i+9*sin(j*3),-16+8*cos(j*3),3,id==274?L:D)
   path('M'+(26*i)+' -23l'+(i*10)+' 11l'+(i*4)+' -13',null,L,4)
  }
  dot(crab?0:-13,0,crab?29:17,glow,crab?18:10);marking(23,12)
  if(id==256||id==253||id==245)for(let v of [-1,1]){
    line(-8,2,-46,v*9,A,2.6)
    dot(-46,v*9,id==253&&v==1?14:7,B,id==245?7:4)
  }
  if(id==278||id==275){dot(5,-14,21,glow);dot(9,-20,11,B);dot(6,-16,7,A)}
  if(id==279)for(let v of [-1,1])dot(-30,9*v,10,B,7)
  if(id===245||id===271||id===278){
   // Paired stalks on the mantis shrimp, fiddler crab and hermit crab.
   for(let side of [-1,1]){
    const tx=id===245?-26+side*6.9:side*(id===271?12.5:11)
    const ty=id===245?-16+side*2.2:id===271?-23:-9
    const bx=id===245?-20+side*4:side*8.2
    const by=id===278?3:-7
    line(bx,by,tx,ty,D,3.9);line(bx,by,tx,ty,A,2.7)
    eye(tx,ty,id===245?5.35:4)
   }
  }else if(id===253)eye(-22.9,-5.8,1.95)
  else {if(crab)eye(12,-13,4);eye(crab?-12:-25,-8,4)}
 }else if(s=='snail'||s=='clam'||s=='slug'){
  if(s!='clam'){
   dot(-6,13,37,A,8)
   for(let u of [-1,1]){
    const x=-39+8*u+m*3
    line(-30,10,x,-10+u*4,A,2)
    // These aquatic snails carry the eyes near the tentacle bases.
    if(s==='snail')eye(-30+(x+30)*.36+u*.94,10+(-20+u*4)*.36,id===260?1.78:1.5)
   }
  }
  if(s=='slug'){
   dot(0,7,34,glow,10);for(let j=-3;j<=3;j++)dot(j*8,-3+m*2,4,B,10,j*.18);marking(24,9)
   // The two nudibranchs have no conspicuous external eyes. A sea
   // hare has a tiny dark eye on the head, not on its rhinophore.
   if(id===291)dot(-32,6,.88,'#161419')
  }else{
   if(id===262)c.scale(.66,1.26)
   if(id===260)for(let k=-3;k<=3;k++)line(0,0,34*sin(k),-34*cos(k),B,3)
   dot(0,-4,26,glow,24)
   c.beginPath()
   if(s=='snail')for(let i=0;i<=15;i+=.15)c.lineTo(cos(i)*1.5*i,-4+sin(i)*1.4*i)
   else for(let j=-5;j<=5;j++){c.moveTo(0,17);c.lineTo(j*4,-26+j*j*.35)}
   stroke(B,3);marking(20,17)
   // Mantle eyes are a band of tiny spots rather than a pair on a face.
   // Marks indicate the distribution, not a literal count of organs.
   if(id===249||id===267||id===268){
    const n=id===267?17:id===249?9:13
    for(let j=0;j<n;j++){
     const v=(j/(n-1)-.5)*2.48
     dot(24.4*sin(v),-4-22.4*cos(v),id===267?1.04:.76,'#111824')
    }
   }
  }
 }else if(s=='turtle'){
  for(let i of [-1,1])for(let k of [-1,1])dot(i*14,k*20,8,B,16,k*i*(-.65+m*.3))
  dot(-31,0,12,A);eye(-36,-5,3);dot(2,0,28,glow,24);marking(25,23)
 }else if(s=='coral'){coral(0,38,75,A,B,o.id)}
 else{
  let n=s=='star'?5:44
  for(let j=0;j<n;j++){c.rotate(tau/n);dot(0,-17,n==5?8:1.3,grad(0,0,0,-35,A,B),19);dot(0,-26,1,L);if(id===244)dot(0,-34.6,.79,D)}
  dot(0,0,14,glow);marking(12,11)
 }
}
function plant(x,y,h,o,seed,wind=0){
 let {shape:s,a:A,b:B,pattern:p,fin:f}=o,R=rng(seed*6271),D=mix(A,'#032034',.74)
 c.save();c.translate(x,y);c.scale(h/100,h/100);c.transform(1,0,wind,1,0,0)
 if(s=='moss'&&o.id>=210){
  for(let j=0;j<120;j++){
    let x=R()*99-49,y=R()*(.7*x*x/42+30)-54
    line(x,0,x,y,D,1.75)
    if(o.id==210||o.id==211){for(let v=0;v<5;v++)dot(x+v-2,y+v*2,1.3,v%2?A:B,5,sin(j+v))}
    else dot(x,y,o.id==214?6:3,grad(x,y-4,x,y+4,B,A),3,j)
  }
  c.restore();return
 }
 if(o.id==218){
   for(let j=0;j<10;j++){
    let x=R()*84-42,y=-R()*69-17
    line(0,0,x,y,A,1.6)
    for(let v=0;v<4;v++){let a=v*tau/4+j;dot(x+8*cos(a),y+8*sin(a),9,grad(x,y,x+14*cos(a),y+14*sin(a),A,B),6,a)}
   }
   c.restore();return
 }
 if(s=='moss'){
  dot(0,-32,34,rad(-7,-55,54,B,A,D))
  for(let k=0;k<290;k++){let v=R()*tau,r=R()*34;dot(r*cos(v),-32+r*sin(v),.46+R()*1.3,R()<.6?A+'90':B+'86')}
  c.restore();return
 }
 let small=s=='feather'||s=='stem'||s=='fern',pad=s=='pad'
 for(let i=0;i<(small?5:11);i++){
  c.save()
  let ang=(R()-.5)*(small?.94:1.6),l=(63+R()*44)*(1-abs(ang)*.45)
  c.translate((R()-.5)*23,0);c.rotate(ang)
  let w=(f=='ribbon'?2.8:f=='round'?17:f=='fan'?12:f=='lance'?8:5)*(R()*.47+.7)
  let tint=mix(A,B,R()*.42),b=(R()-.5)*48
  if(o.id===228)dot(0,-8,4,A,13,ang)
  if(small){
    line(0,0,0,-l,tint,1.2)
    let step=s=='feather'?3.3:s=='fern'?5.7:8
    for(let j=0;j<l;j+=step){
      let z=1-j/l
      for(let k of [-1,1]){
       let sz=(6+R()*8)*(s=='fern'?1.3:1)*(.5+.55*z)
       dot(k*sz*.67,-j-4,sz,grad(0,-j,k*sz,-j-10,D,tint,B),s=='feather'?1:s=='fern'?2:w*.31,-k*(1.16-.65*z))
      }
    }
    if(o.id===238){for(let j=0;j<5;j++)dot(5*sin(1.256*j),-l+5*cos(1.256*j),3.6,'#fffee9');dot(0,-l,2.4,'#fdc154')}
  }else if(pad){
    line(0,0,0,-l,D,2)
    dot(0,-l,w*1.57,grad(-15,-l+5,15,-l-5,D,A,tint),w*.83,.24)
    if(p=='spots')for(let j=0;j<10;j++)dot(R()*24-12,-l+R()*10-6,1.8,B)
    for(let j=-3;j<=3;j++)line(0,-l,17*cos(j*.94),-l+9*sin(j*.94),B+'85',.6)
  }else{
    let mid=s=='spiral'||s=='kelp'?-b:b*.46
    if(s=='broad')w*=1.5
    if(s=='fan'){w*=2.1;b*=.4}
    let g=grad(0,0,b,-l,D,A,tint,B)
    path(`M0 0 C${mid-w} ${-l*.35} ${b-w} ${-l*.83} ${b} ${-l} C${b+w} ${-l*.76} ${mid+w} ${-l*.36} 0 0`,g)
    path(`M0 0 C${mid} ${-l*.35} ${b} ${-l*.83} ${b} ${-l} C${b+w} ${-l*.76} ${mid+w} ${-l*.36} 0 0`,'#05274036',p=='edge'?B+'77':null,.92)
    path(`M0 0 C${mid} ${-l*.35} ${b} ${-l*.83} ${b} ${-l}`,null,B+'8f',.84)
    if(p=='net'||p=='bars'||p=='spots')for(let k=.32;k<.83;k+=.09){let x=b*k*k*k+3*(1-k)*k*k*b+3*k*(1-k)*(1-k)*mid; if(p=='spots')dot(x,-l*k,1.6,D);else line(x,-l*k,x+w*.34,-l*k-4,B+'74',.73)}
  }
  c.restore()
 }
 c.restore()
}
function coral(x,y,h,A,B,seed){
 let R=rng(seed*9751)
 c.save();c.translate(x,y);c.scale(h/100,h/100)
 function twig(x,y,l,a,w,d){
  let X=x+sin(a)*l,Y=y-cos(a)*l
  let g=mix(A,B,1-d/5)
  path(`M${x} ${y} Q${X} ${y-l*.55} ${X} ${Y}`,null,g,w)
  line(x-w*.28,y,X-w*.28,Y,'#ffe6bf45',w*.22)
  if(d>0){twig(X,Y,l*(.7+R()*.34),a*.74+R()*.69,w*.7,d-1);twig(X,Y,l*(.65+R()*.34),a*.74-.13-R()*.67,w*.75,d-1)}
  else dot(X,Y,1.9,B)
 }
 for(let k=-1;k<=1;k++)twig(0,0,19+R()*6,k*.86,9,4)
 c.restore()
}

let W=1,H=1,U=1,DPR=1,layer0,terrain,front,furniture,beams,sparkles,foam,tea,phase,season,sceneKey='',lastBuild=0
const table=Float32Array.from({length:65536},rng(39435))
function noise(x,y){
 const k=floor(x)+floor(y)*377,a=x-floor(x),b=y-floor(y),u=a*a*(3-2*a),v=b*b*(3-2*b)
 return (table[k&65535]*(1-u)+table[(k+1)&65535]*u)*(1-v)+(table[(k+377)&65535]*(1-u)+table[(k+378)&65535]*u)*v
}
function fbm(x,y){return noise(x,y)*.52+noise(2.12*x,2.12*y)*.27+.14*noise(x*4.51,y*4.51)+.07*noise(x*9.52,y*9.52)}
function ocean(){
 let w=c.canvas.width,h=c.canvas.height,img=c.createImageData(w,h),a=img.data
 let [top,mid,deep,ground,lit]=tea.map(rgb),r=rng(18),aspect=W/H
 for(let i=0;i<h;i++){
  let y=i/h,sy=1/(.022+y),sf=pow(max(0,1-y*3.52),2.7),d=clamp(y*1.8-.12),hi=clamp(1-y*3.7)
  let cc=mid.map((v,j)=>v*(1-d-hi)+deep[j]*d+top[j]*hi)
  for(let j=0;j<w;j++){
   let x=j/w-.46,xx=x*aspect, g=fbm(xx*7+9,y*9)
   let u=xx/(y+.35),sun=1/(1+xx*xx*5+y*y*6)
   let light=noise(u*23,4)*.7+.3*noise(u*61,4)
   let l=(g-.5)*.21+sun*(.39+light*.54)+.08-d*.13-xx*xx*.18
   let shine=(.11+g*.42)*sun*sun*.33
   if(sf>0){
    let k=fbm(u*9+g*2,sy*1.63),v=fbm(u*13+k*2,sy*1.92+k*2)
    let crest=pow(1-abs(v-.53),18)
    l+=sf*((v-.44)*1.4+(k-.5)*1.36-.47)
    shine+=sf*(crest*.92+max(0,(k-.53)*2.1))*(.3+sun)
   }
   let idx=(w*i+j)*4,gr=(r()-.5)*5
   for(let z=0;z<3;z++)a[idx+z]=cc[z]*max(.54,l+.43)+lit[z]*shine+gr
   a[idx+3]=255
  }
 }
 c.putImageData(img,0,0)
}
function caustic(w,h,seed){
 const img=c.createImageData(w,h),r=rng(seed),a=img.data
 for(let i=0;i<h;i++)for(let j=0;j<w;j++){
  let x=j*13/w,y=i*6/h,k=fbm(x,y)
  let q=fbm(x+k*2+31,y+k*2+2),b=fbm(x-q*1.52+21,y+q*1.17)
  let l=pow(1-abs(q-.505),45)*(.18+pow(b,2)*2)+.56*pow(1-abs(b-.5),32)
  let n=(i*w+j)*4;a[n]=212;a[n+1]=255;a[n+2]=236;a[n+3]=l*(.7+r()*.3)*198
 }
 c.putImageData(img,0,0)
}
function rock(x,y,w,h,col,seed,detail=true,style='stone'){
 let R=rng(seed*728113),P=mix(col,'#b2eee0',.45),D=mix(col,'#021227',.68)
 c.save();c.translate(x,y);c.scale(w/100,h/100)
 c.beginPath()
 let coords=[],n=style=='slate'?7:style=='pebble'?18:11
 for(let i=0;i<n;i++){
  let a=tau*i/n,k=style=='pebble'?.99:.82+R()*.24
  let X=cos(a)*54*k+sin(a)*9,Y=sin(a)*55*k-46
  coords.push([X,Y]);c.lineTo(X,Y)
 }
 if(!detail){
  c.beginPath()
  let last=coords[n-1]
  c.moveTo((last[0]+coords[0][0])*.5,(last[1]+coords[0][1])*.5)
  coords.forEach(([x,y],i)=>{let [X,Y]=coords[(i+1)%n];c.quadraticCurveTo(x,y,(x+X)/2,(y+Y)/2)})
  c.closePath()
  fill(grad(-12,-92,11,4,mix(col,'#a4d9e3',.096),col,D));c.restore();return
 }
 c.closePath()
 fill(grad(-31,-99,11,-2,P,col,D))
 c.clip()
 for(let i=0;i<n;i++){
  let [X,Y]=coords[i],[X1,Y1]=coords[(i+1)%n]
  let v=R()*10
  c.beginPath();c.moveTo(X,Y);c.lineTo(X1,Y1);c.lineTo(-9+v,-60+v);c.closePath();fill(i==6||i==7?'#c7ffef41':i<5||i>8?'#00152338':'#07213411')
  if(i>5&&i<10)line(X,Y,X1,Y1,P+'89',3)
 }
 if(detail){
 for(let j=0;j<160;j++){
  let X=R()*110-55,Y=R()*103-100
  dot(X,Y,.1+R()*2,R()<.5?'#daffe72e':'#01162c45',.15+R()*.95)
 }
 for(let j=0;j<5;j++){
  let X=R()*100-55,Y=R()*90-100
  path(`M${X} ${Y} l12 5 -2 2 16 4`,null,'#05132955',R()*1.7)
 }
 }
 if(style=='hole'){dot(0,-46,23,D,21);dot(1,-51,20,'#00192a',18)}
 if(style=='crystal')for(let j=-2;j<=2;j++)path(`M0 -5 L${j*21} -80 L${j*21+11} -72Z`,j%2?P:col)
 c.restore()
}
function wood(x,y,w,h,A,seed,style){
 let R=rng(seed+8)
 c.save();c.translate(x,y);c.scale(w/100,h/100)
 let D=mix(A,'#10142a',.68),L=mix(A,'#f6ca84',.5)
 function branch(X,Y,a,b,d,n){
   let path1=`M${X} ${Y} Q${a-7} ${Y-4} ${a} ${b}`
   path(path1,null,grad(X,Y,a,b,D,A,L),d)
   for(let i=0;i<4;i++){c.save();c.translate(0,(R()-.5)*d*.8);path(path1,null,i%2?'#f8cea54d':'#09153178',.55+R());c.restore()}
   if(n>0)for(let i=0;i<2;i++)branch(a,b,a+(i?1:-1)*R()*28,b-R()*31,d*.6,n-1)
 }
 if(style=='arch')path('M-45 0 Q0 -97 48 0',null,A,14)
 if(style=='stump')branch(0,0,-4,-57,27,1)
 else branch(-46,0,13,-31,13,style=='root'?3:2)
 branch(-4,-18,-34,-40,6,2)
 c.restore()
}
function decoration(o,x,y,k,i){
 let {shape:s,a:A,b:B,size:l}=o,h=l*k
 if(o.group=='leaf'){c.save();c.translate(x,y);c.scale(o.r,1);plant(0,0,h,o,i);c.restore()}
 if(o.group=='rock')rock(x,y,h*o.r,h,A,i,true,s)
 if(o.group=='wood')wood(x,y,h*o.r,h,A,i,s)
 if(o.group=='reef'){
   if(s=='fan'||s=='tree') {c.save();c.translate(x,y);c.scale(o.r,1);coral(0,0,h,A,B,i);c.restore()}
   else if(s=='tube'){
     let r=rng(i)
     for(let j=0;j<9;j++){
       let u=x+(r()-.5)*h,v=y-h*(.33+r()*.62)
       line(x+(u-x)*.75,y,u,v,grad(x,y,u,v,A,B),h*.14)
       dot(u,v,h*.07,B,h*.034);dot(u,v,h*.046,A,h*.022)
     }
   }else {c.save();c.translate(x,y-h*.32);c.scale(h*.015,h*.015);critter(o,4);c.restore()}
 }
}
function bed(x){return H*(.768+.033*sin(x/W*7-2.2)+.046*(1-abs(x/W-.5)*2))}
// Keep only the last three decoded illustrations, including the incoming reef.
const scenes=new Map()
function illustration(id){
 if(scenes.has(id))return scenes.get(id)
 const img=new Image()
 img.onload=()=>{if(id===S.theme){prepare.code='';sceneKey=''}}
 img.onerror=()=>{scenes.delete(id)}
 img.src=media('reef'+id+'.webp')
 scenes.set(id,img)
 if(scenes.size>3)scenes.delete(scenes.keys().next().value)
 return img
}
function backdrop(img){
 // Each illustration has its own focal point. No anisotropic scaling.
 let focus=[.45,.33,.3,.30,.132,.63,.48,.77,.14,.48,.32,.83,.23,.57,.35,.84,.062,.53,.34,.6][S.theme]
 let w=max(W,H*img.width/img.height),h=w*img.height/img.width
 let x=(W-w)*focus
 let z=[.38,.47,.47,.33,.54,.55,.41,.49,.39,.27,.36,.57,.54,.27,.4,.4,.63,.39,.47,.38][S.theme]
 // On tall screens lift the treasure chest, pearl and anchor clear of the toolbar.
 let lift=({4:.048,11:.094,12:.093,16:.156}[S.theme]||0)*H*clamp((1.32-h/H)*3.4)
 let y=(H-h)*z-lift,end=y+h
 if(end<H){
  c.save();c.translate(0,2*end-1);c.scale(1,-1);c.filter='blur(5px)'
  c.drawImage(img,x,y,w,h);c.restore()
 }
 c.drawImage(img,x,y,w,h)
 if(end<H)box(0,end-H*.06,W,H-end+H*.06,grad(0,end-H*.06,0,H,'#01163500','#01233a96','#021725da'))
 // For wide viewports, restore the rippling surface and the reef floor
 // from the top and bottom of the same illustration with soft transitions.
 if(h>1.19*H){
  let opacity=clamp((h/H-1.19)*1.8)
  for(let bottom of [0,1]){
   let height=H*(bottom?.30:.23)
   let strip=layer(W,height,()=>{
    c.drawImage(img,x,bottom?height-h:0,w,h)
    c.globalCompositeOperation='destination-in'
    box(0,0,W,height,grad(0,bottom?height:0,0,bottom?0:height,'#ffffffff','#ffffffc4','#ffffff4a','#ffffff00'))
   },min(DPR,1.5))
   c.globalAlpha=opacity;c.drawImage(strip,0,bottom?H-height:0,W,height);c.globalAlpha=1
  }
 }
 // Seasonal light falls on the scenery while leaving the fish colourful.
 const tint=['#ffb3cc','#56edde','#ffb753','#8bc9ff'][season]
 c.save();c.globalCompositeOperation='soft-light'
 box(0,0,W,H,grad(0,0,0,H,tint+'ed',tint+'53',tint+'96'))
 c.restore()
 box(0,0,W,H,grad(0,0,0,H,'#0017371f','#0032511a','#001e3338','#011b374a','#00132c72'))
 if(season!==1){
  c.save();c.globalCompositeOperation='color'
  box(0,0,W,H,grad(0,0,0,H,tint+'86',tint+'1c',tint+'16',tint+'43'))
  c.restore()
 }
 if(phase===3)box(0,0,W,H,grad(0,0,0,H,'#111e5a75','#00163981','#0c17437b'))
 if(phase===0||phase===2)box(0,0,W,H,grad(0,0,0,H,phase===0?'#ffcc8567':'#f1756969','#62397124','#10255a46'))
}
function landscape(){
 const [,mid,deep]=tea,q=S.green/100
 for(let side of [0,1]){
  let a=side?W:0,sg=side?-1:1,R=rng(849+side)
  for(let j=0;j<11*q;j++){
   let x=a+sg*R()*min(W*.21,H*.14),h=(54+R()*130)*U*(.35+q)
   plant(x,bed(x)+H*.083,h,{shape:['grass','kelp','stem','broad'][j%4],a:mix(deep,'#129569',R()*.62),b:mix(mid,'#b7ee64',R()*.8),fin:j%3?'lance':'round'},j+13)
  }
 }
}
function prepare(){
 let th=themes[S.theme],d=[.09,0,.1,.52][phase],s=['#feb6c2','#34e6cd','#ffaa61','#81acff'][season]
 tea=th.cc.map((color,i)=>mix(mix(mix(color,s,[.21,.048,.019,.32,.48][i]),['#3c55a2','#18367e','#0a123c','#384986','#8099ff'][i],d),'#327be5',0))
 let tint=['#ff8eab','#25f5c8','#ff9836','#889cff'][season]
 if(season!==1)tea=tea.map((v,i)=>mix(v,tint,[.29,.091,.056,.16,.52][i]))
 if(phase===0||phase===2)tea=tea.map((v,i)=>mix(v,phase===0?'#ffc586':'#f37490',[.49,.14,.06,.28,.64][i]))
 let k=min(DPR,1.6),v=min(1,910/W,890/H)
 let code=[S.theme,season,phase,W,H,DPR].join('.')
 if(prepare.code!==code){
  let pic=illustration(S.theme),loaded=pic.complete&&pic.naturalWidth>0
  canvas.dataset.theme=loaded?String(S.theme):''
  if(loaded)layer0=layer(W,H,()=>backdrop(pic),k)
  else if(!layer0)layer0=layer(W,H,ocean,v*.57)
  prepare.code=code
 }
 if(!foam)foam=layer(720,320,()=>caustic(720,320,761))
 terrain=layer(W,H,landscape,k)
 beams=layer(W*1.45,H,()=>{
  let R=rng(870)
  let beamLight=phase===2?'#ff963f':phase===0?'#ffddaa':phase===3?'#829fff':['#ffb9cd','#d8fff4','#ffc542','#b1e2ff'][season]
  for(let i=0;i<46;i++){
   let x=R()*W*1.26,w=(4+R()**4*115)*U
   let g=grad(x,0,x+w,0,'#edffff00',beamLight+'c9','#f2fffb00')
   c.globalAlpha=.021+R()*.18;box(x,0,w,H,g)
  }
  for(let i=0;i<15;i++){
   let X=(.367+R()*.51)*W,m=W*(.015+R()*.087)
   c.save();c.translate(X,0);c.transform(1,0,(X/W-.65)*.37,1,0,0);c.globalAlpha=.05+R()*.19
   box(0,0,m,H,grad(0,0,m,0,'#c0ffff00',beamLight,beamLight+'88','#8dfbee00'));c.restore()
  }
  c.globalAlpha=1;c.globalCompositeOperation='destination-in'
  box(0,0,W*1.45,H,grad(0,0,0,H,'#ffffff','#ffffff88','#ffffff00'))
 },.6)
 front=layer(W*1.1,H,()=>{
  for(let side of [0,1]){
    let x=W*(side?1.063:.037)
    for(let j=0;j<9;j++){
     let u=x+(side?-1:1)*W*(j/31),h=(j<3?(.305-j*.079):.127)*H
     if(j<3)rock(u,H*1.02,W*.3,h*.6,'#062437',j+5)
     if(S.green>0)plant(u,H*1.03,h*(.96+S.green*.004),{shape:j%3?'grass':'broad',a:'#052636',b:j%2?'#0d6963':'#067379',fin:j%3?'lance':'round'},j+side*96)
    }
  }
 },.67)
 let src=front
 front=layer(W*1.1,H,()=>{c.filter='blur(3.4px)';c.drawImage(src,0,0,W*1.1,H)},.68)
}

// Daily equilibrium model. No mortality, missed feeding debt or autonomous spawns.
function ecosystem(e,temp,light,green,days=1){
 const sun=light*.01,plant=green*.01,heat=(temp-16)/16
 const oxygen=48+27*plant*sun+12*(1-heat)
 const clarity=66+14*plant+14*(1-sun*heat)
 const activity=38+24*heat+14*sun+9*(1-Math.abs(plant-.5)*2)
 const a=.73**days,b=.8**days,d=.57**days
 e.oxygen=oxygen+(e.oxygen-oxygen)*a
 e.clarity=clarity+(e.clarity-clarity)*b
 e.activity=activity+(e.activity-activity)*d
 return e
}
function calendar(date){
 let month=date.getMonth(),h=date.getHours()
 return [(Math.floor((month+10)/3))%4,h<5||h>=19?3:h<8?0:h<16?1:2]
}

const canvas=document.querySelector('#tank'),ctx=canvas.getContext('2d')
let cost=0,tally=0,limit=2,nextPaint=0
let motion=matchMedia('(prefers-reduced-motion: reduce)'),swimmers=[],crumbs=[],hits=[],frame=0,clock=0,previous=0
function resize(){
 W=innerWidth;H=innerHeight;U=clamp(min(H/760,W/412)**.65,.72,1.37)*(W/H>1.05?1.08:1)
 DPR=min(devicePixelRatio,limit,[1,1.35,1.85][S.quality],sqrt(2800000/(W*H)))
 canvas.width=W*DPR;canvas.height=H*DPR;ctx.scale(DPR,DPR);ctx.lineCap=ctx.lineJoin='round';sceneKey=''
}
const layout=[
 [90,.32,.438,-1,1.49],[93,.688,.333,1,1.16],[91,.646,.58,1,1.02],[94,.212,.651,-1,.91],
 [242,.13,.27,1,.8],[97,.8,.694,-1,1.11],[90,.86,.438,1,.82],[94,.256,.182,-1,.64],
 [1,.351,.556,-1,.83],[1,.235,.53,-1,.72],[1,.185,.567,-1,.6],[1,.11,.54,-1,.81],[1,.279,.59,-1,.64],
 [6,.678,.182,1,.91],[6,.811,.203,1,.77],[240,.38,.765,-1,1.12],[244,.595,.813,-1,.78],
 [180,.92,.817,1,1],[181,.09,.845,1,.94],[183,.8,.87,1,.77],[185,.04,.84,1,1],
 [0,.407,.27,1,.82],[9,.405,.646,-1,.8],[9,.52,.705,-1,.73],[9,.37,.71,-1,.65]]
function spawn(){
 let old=swimmers
 const present=S.tank.slice()
 if(S.egg)for(const key of [S.egg.a,S.egg.b]){
  const p=resident(key);if(p&&!present.includes(p))present.push(p)
 }
 swimmers=present.map((o,i)=>{
  let exists=old.find(b=>b.key==o.key)
  if(exists)return exists
  let q=layout[o.key],s=db[o.id],rand=rng(o.key*2841+35),pl=s.group=='plant'
  if(!q||s.id!==q[0])q=[s.id,rand()*.8+.1,pl?.85:['star','snail','clam','coral','anemone','urchin'].includes(s.shape)?.75:s.habit=='bottom'?.77:.28+rand()*.38,i%2?-1:1,1]
  const a={facing:q[3],key:o.key,s:{...s,...o.gene,faceKey:o.key},x:q[1],y:q[2],dir:q[3],scale:q[4],base:q[2],home:q[1],turn:q[3],seed:rand()*20,t:rand()*6,depth:rand(),last:clock,life:o.born}
  // Preserve the last visible pose when a visitor joins the residents.
  const last=typeof drawGuest==='function'&&drawGuest.last
  if(last&&last.pose&&last.id===o.id&&!S.guest&&!last.adopted&&o.key===S.next-1){
   Object.assign(a,last.pose)
   a.s.faceKey=313+o.id
   a.entryScale=a.scale
   a.dir=abs(a.turn)>=1?Math.sign(a.turn):last.course
   if(abs(a.turn)<1)a.arc={elapsed:2*Math.acos(-a.turn*a.dir)/Math.PI,duration:2,from:-a.dir}
   last.adopted=true
  }
  return a
 })
}
// Directions are persistent choices. A fish finishes one arc and glides before
// it may start another one. A new heading cannot reverse an arc in progress.
const easeWater=x=>{x=clamp(x);return x*x*(3-2*x)}
function steer(a,want,dt,wall){
 if(!a.arc){
  if(want===a.dir||!want)a.intent=0
  else a.intent=(a.intent||0)+dt
  if(a.intent>=(wall?.03:.24)&&clock>=(a.nextArc||0)){
   a.arc={elapsed:0,duration:1.74+.46*(.5+.5*cos(a.seed)),from:a.dir}
   a.dir=want;a.intent=0
  }
 }
 if(a.arc){
  const w=a.arc
  w.elapsed=min(w.duration,w.elapsed+dt)
  a.turn=w.from*cos(Math.PI*w.elapsed/w.duration)
  if(w.elapsed>=w.duration){
   a.turn=a.dir;a.arc=null;a.nextArc=clock+1.5+.44*abs(sin(a.seed))
  }
 }
}
function driftStep(dt){
 const food=crumbs.at(-1)
 // Keep the same diners and approach sides until this meal ends.
 if(food&&clock-food.start<4.7&&!food.group){
  const dist=a=>Math.hypot((a.x-food.x)*W,(a.y-food.y)*H)
  food.group=swimmers.filter(a=>a.s.group==='fish'&&a.s.habit!=='bottom')
   .sort((a,b)=>dist(a)-dist(b)).slice(0,5)
   .map((a,i)=>({key:a.key,x:clamp(food.x+(a.x<food.x?-1:1)*(.32*a.s.size*a.scale+i*8)*U/W,.10,.90),dy:.023+(i%2?1:-1)*i*.018}))
 }
 // Sample all neighbors at the same instant, independent of draw order.
 for(const a of swimmers){a.px=a.x;a.py=a.y}
 for(const a of swimmers){
  const o=a.s,h=o.habit,p=a.seed
  const active=h==='night'?(phase===3?1.28:.43):[.78,1,.86,.56][phase]
  const comfort=1-abs(S.temp-o.temp)/60-abs(S.light-o.light)/520
  const mood=comfort*active*[1,1.08,.94,.81][season]*(.51+S.eco.activity*.007)
  a.t+=dt*(1.64+.84*mood+.21*sin(p))*(h==='float'?.57:1)*(o.group==='plant'?.38:1)
  if(o.group==='plant'){
   if(h==='drift')a.x+=(a.home+.038*sin(a.t)-a.x)*(1-Math.exp(-dt*1.6))
   continue
  }
  let speed=16+4*sin(p+clock*.48),target=a.base+.048*sin(clock*.43+p),want=a.dir
  if(h==='school'){
   speed=20+3*cos(clock*.6+o.id)
   target=a.base+.044*sin(clock*.45+o.id)+.009*cos(clock+p)
   const lead=swimmers.find(b=>b.s.id===o.id)
   if(lead&&lead!==a){
    // Fold the formation in near the glass instead of chasing an unreachable slot.
    const tx=clamp(lead.px+(a.home-lead.home)*.74,.14,.86)
    const dx=tx-a.x
    want=abs(dx)>.18?Math.sign(dx):lead.dir
    speed+=clamp(dx*want*W*.23,-11,14)
   }
  }
  if(h==='bottom'){target=.743+.016*sin(p+clock*.4);speed=4*max(0,sin(p+clock*.49))}
  const anchored=['star','snail','clam','coral','anemone','urchin'].includes(o.shape)
  if(h==='float'){target+=.035*sin(clock*.72+p);speed=5}
  if(h==='night'&&phase!==3)target=.69
  if(h==='dart')speed=8+pow(.5+.5*sin(clock*1.6+p),5)*34
  if(h==='surface')target=.21+.056*sin(clock*.63+p)
  if(S.green>0&&h==='hide'&&sin(clock*.36+p)>.44){
   if(a.shelter==null){
    const leaf=swimmers.filter(b=>b.s.group==='plant').sort((b,d)=>abs(b.px-a.x)-abs(d.px-a.x))[0]
    a.shelter=clamp(leaf?.px??(a.x<.5?.17:.83),.15,.85)
   }
   if(abs(a.shelter-a.x)>.07)want=Math.sign(a.shelter-a.x)
   target=.624+.067*sin(p);speed=1.2+15.8*easeWater((abs(a.shelter-a.x)-.03)/.12)
  }else a.shelter=null
  const diner=food&&clock-food.start<4.7&&food.group.find(b=>b.key===a.key)
  if(diner){
   const dx=diner.x-a.x
   if(abs(dx)*W>24*U)want=Math.sign(dx)
   target=clamp(food.y+diner.dy,.13,.76)
   speed=min(51,abs(dx)*W*1.19)
  }
  if(anchored){speed=0;target=a.base}
  // Smooth separation field, zero force and zero slope at its outer edge.
  // At a crossing there is no sudden sign flip in the vertical steering.
  let steerY=0
  if(!anchored)for(const b of swimmers){
   if(b===a||b.s.group==='plant')continue
   const z=(o.size*a.scale+b.s.size*b.scale)*U*.54
   const dx=(a.x-b.px)*W/z,dy=(a.y-b.py)*H/(z*.64)
   const r=1-dx*dx-dy*dy
   if(r>0)steerY+=r*r*Math.tanh(4*dy+.24*(a.key>b.key?1:-1))
  }
  target+=clamp(steerY,-1.3,1.3)*42*U/H
  const margin=clamp((.37*o.size*a.scale+18)*U/W,.083,.20)
  const wall=a.x<margin?1:a.x>1-margin?-1:0
  // Stay on the inward course until clear of the wall, even if a leader,
  // plant or feeding spot is still on the other side.
  if(wall)a.inside=wall
  else if(a.x>margin+.055&&a.x<1-margin-.055)a.inside=0
  if(!anchored)steer(a,wall||a.inside||want,dt,wall)
  const travel=clamp(speed*mood*1.07*U,0,55*U)
  const room=a.turn<0?a.x:1-a.x
  const vx=travel*a.turn*easeWater((room-.025)/max(.07,margin-.025))
  const vy=clamp((clamp(target,.116,.842)-a.y)*H*(diner?1.14:.56),-32*U,32*U)
  // Low-pass and acceleration limits both apply in CSS pixels per second.
  const smooth=(old,goal,rate,acc)=>old+clamp((goal-old)*(1-Math.exp(-dt*rate)),-dt*acc*U,dt*acc*U)
  const lastX=a.vx??0,lastY=a.vy??0
  a.vx=smooth(lastX,vx,4.2,54)
  a.vy=smooth(lastY,vy,3.5,43)
  a.x+=(lastX+a.vx)*dt/(2*W)
  a.y+=(lastY+a.vy)*dt/(2*H)
  const pitch=clamp(a.vy/(112*U),-.225,.225)
  a.tilt=smooth(a.tilt||0,pitch,3.1,.31/U)
  if(a.entryScale!=null){
   a.scale=1+(a.entryScale-1)*(1-easeWater((clock-a.last)/2.7))
   if(clock-a.last>=2.7)a.entryScale=null
  }
 }
 for(const f of crumbs)f.y+=dt*(.048+.011*cos(f.start))
 crumbs=crumbs.filter(f=>clock-f.start<5.6&&f.y<.94)
}
function update(dt){
 if(dt<=0)return
 const n=Math.ceil(dt*60-1e-7),step=dt/n,end=clock
 for(let i=1;i<=n;i++){
  clock=end-(n-i)*step
  driftStep(step)
 }
 clock=end
}
function showCreature(o,t,turn=1,q=1){if(o.group==='fish')fish(o,t,turn,q);else critter(o,t)}
// A projected side view opens into a frontal view at the midpoint of a turn.
// Local feature centers move with the head. Pupils never move within the eye.
function headingPose(a){
 const o=a.s,v=a.turn,pitch=(a.tilt||0)+sin(a.t)*.026
 const roll=[138,139].includes(o.id)?1.39:o.id===128?-1.37:null
 const overhead=o.shape==='ray'||o.shape==='turtle'||o.id===136||o.id===137
 const broad=roll!=null||o.shape==='seahorse'||o.group==='other'&&!overhead
 const yaw=overhead?(v+1)*Math.PI*.5:0
 const angle=roll??(overhead?yaw+pitch*.37:o.group==='other'?.055*sin(a.t):pitch*v)
 const xs=.965+.025*sin(a.t)
 // Shellfish, drifting invertebrates and vertical swimmers move sideways.
 // Rays, flatfish and turtles turn in the plane of their dorsal view.
 return {angle,side:broad?a.facing:overhead?-1:v,xs,profile:!broad&&!overhead,overhead}
}
// During yaw the fins and tail are foreshortened. The head has its own
// cross-section so the body never collapses to a vertical line at mid-turn.
function swimProfile(o,t,v,xs,light,q){
 const u=abs(v)
 if(u>=1){
  c.scale(-v*xs,1);fish(o,t,light,q);return
 }
 const eel=o.shape==='eel'
 const h=eel?7.3:depths[o.shape]
 const mood=fishMood(o)
 const width=eel?8.6:clamp(h*.65+1.5,8.8,17.8)
 const frontal=easeWater((.92-u)/.82),opening=easeWater((.56-u)/.36)
 const headX=(eel?36.5:23)*v*xs,headY=eel?sin(t*1.13+36*.083)*1.72*.69:0
 const A=o.a,B=o.b,dark=mix(A,'#08243a',.62),shine=mix(A,'#ffffde',.58)
 if(o.id===66)c.scale(1,-1)
 if(opening>0&&!eel){
  c.save()
  c.globalAlpha*=opening
  // Keep a rounded dorsal crest visible even when looking along the spine.
  const crest=o.shape==='angel'||o.id===93?14:o.shape==='shark'?10:5
  c.save()
  c.translate(headX,-h*.8)
  const top=-.22*h-crest
  c.globalAlpha*=easeWater((.4-u)/.28)
  path('M-4 2 Q-4 '+top+' 0 '+top+' Q4 '+top+' 4 2Z',grad(0,top,0,2,shine,A,dark))
  c.restore()
  for(let i of [-1,1]){
   c.save()
   c.translate(headX+width*.5*i,h*.1)
   c.scale(i,1)
   c.rotate(.22+.16*sin(t))
   const base=o.id===91?'#ffd62e':A
   path('M0 -2 Q7 -5 17 0 Q12 10 3 7 Z',grad(0,-3,0,9,shine,base,dark+'bb'))
   for(let k=0;k<3;k++)line(1,0,14-k,1+2*k,'#fffecc88',.55)
   c.restore()
  }
  c.restore()
 }
 if(u>.002){
  c.save()
  if(o.id===66)c.scale(1,-1)
  c.scale(-v*xs,1)
  c.globalAlpha*=easeWater(u/.32)
  fish(o,t,light,q,true)
  c.restore()
 }
 if(o.id===67)c.globalAlpha*=.62
 if(o.id===123)c.scale(.69,1)
 if(frontal>0){
  c.save()
  c.globalAlpha*=frontal
  c.translate(headX,headY)
  const w=width*(.94+.06*frontal),ry=h*(eel?1:.84+.13*opening)
  dot(0,0,w,grad(0,-ry,0,ry,dark,A,A,shine,'#fff6c9'),ry)
  if(o.pattern==='spots'||o.pattern==='dots'||o.pattern==='calico'){
   for(let i=-2;i<=2;i++)dot(i*w*.25,(-.69+.08*(i%2))*ry,.9,B+'99')
  }
  if(o.pattern==='bars'||o.pattern==='band'||o.pattern==='tiger'){
   c.globalAlpha*=.62
   dot(-w*.045,-ry*.84,w*.44,B,ry*.12)
  }
  c.restore()
 }
 // Project the smiling mouth and the eye on each side of the rounded head.
 // The far cheek becomes visible only as the nose turns past it.
 const r=eel?3.79:clamp(3.03+.148*h+(o.id%3)*.15+(o.shape==='shark'?.43:0),4.45,6.85)
 const nose=['carp','cat','goby','flat'].includes(o.shape)?h*.29:o.shape==='shark'?-.8:1
 const beak=[98,124,134,82,54].includes(o.id)
 const mouthW=eel?5.15:beak?7.7:clamp(5.1+h*.12,6.15,8.1)
 const mouthX=(eel?45.48:beak?48.2:40.95)-mouthW/2
 const mouthY=eel?headY+1.55:beak?.48:nose*(o.shape==='shark'?.32:.7)+1.02
 const eyeY=eel?headY-1.88:-(h*.21+.4)
 for(let i of [-1,1]){
  const near=i*v<=0
  const appear=near?1:easeWater((.51-u)/.37)
  if(!appear)continue
  const ex=v*xs*(eel?36:28.25)+i*width*.61*frontal
  const radius=r*(1-.21*frontal)
  c.save()
  c.globalAlpha*=appear
  c.translate(ex,eyeY)
  const stretch=1+(xs*(o.id===123?1.26:1)-1)*(1-frontal)
  c.scale(stretch,1)
  cheek(-(eel?3.55:3.25)*v*xs/stretch,(eel?4.3:1.03*r+1.28),eel?4.1:radius*1.17,mood)
  const lead=eyeLead(o,r,mood)*v*xs*(1-frontal)/stretch
  headEye(o,lead,0,radius*(o.id===123?.89:1),mood)
  c.restore()
 }
 c.save()
 c.translate(mouthX*v*xs,mouthY+frontal*.12*h)
 const w=mouthW*(1-.18*frontal)
 c.scale(1+(xs-1)*(1-frontal),1)
 // At either end of the arc this curve meets the same side-view smile.
 const transient={...mood,lip:-v}
 smile(-w/2,0,w,transient,(eel?0:beak?-.04:.025)*v)
 c.restore()
}
function drawAnimal(a){
 const o=a.s, x=a.x*W,y=a.y*H
 let l=o.size*U*a.scale*(a.life?.62+.38*clamp((Date.now()-a.life)/300000):1)
 if(o.group=='plant'){
  l*=.47+.009*S.green
  let drift=o.habit==='drift',py=drift?H*.052+l*.76:y
  if(!a.foliage)a.foliage=layer(336,244,()=>plant(168,232,200,o,o.id+1),S.quality==0?.7:1.12)
  c.save();c.translate(x,py);c.transform(1,0,(o.habit=='still'?.013:.052)*sin(a.t),1,0,0)
  c.drawImage(a.foliage,-l*.84,-l*1.16,l*1.68,l*1.22)
  c.restore();hits.push({x,y:py-l*.39,w:l*.27,h:l*.34,key:a.key});return
 }
 parentGlow(a,x,y,l)
 c.save();c.translate(x,y)
 const {angle,side,xs,profile,overhead}=headingPose(a)
 c.rotate(angle)
 c.scale(l/100,l/100)
 c.globalAlpha=.83+.16*easeWater((a.scale-.77)/.06)
 const light=a.turn*.24+.5+.23*sin(a.t)
 if(profile)swimProfile(o,a.t,side,xs,light,S.quality)
 else{
  c.scale(-side*xs,1)
  showCreature(o,a.t,light,S.quality)
 }
 c.restore()
 const width=max(17,l*xs*.52*(profile?max(.41,abs(side)):1))
 const height=max(16,l*(o.group==='other'?.42:o.shape==='angel'?.46:((depths[o.shape]+5)*.01)))
 const co=cos(angle),si=sin(angle)
 hits.push({x,y,w:Math.hypot(width*co,height*si),h:Math.hypot(width*si,height*co),key:a.key})
}
function particles(t,j){
 let n=([38,72,117][S.quality])*clamp(W*H/420000,.7,2.7),R=rng(328+j)
 for(let i=0;i<n;i++){
   let z=R(),x=R()*W+10*sin(t*.19+i)+sin(t*.072)*j*8,y=(R()*H+H-((2+z*6)*t)%H)%H
   let r=(.33+R()**3*1.42)*U
   dot(x,y,r,'rgba(204,255,235,'+(.15+z*.68)+')')
   if(r>1.29)dot(x,y,r*3,rad(x,y,r*3,'#bef4ff36','#9ef4ff00'))
 }
}
function drawScene(dt){
 c=ctx
 let now=calendar(new Date())
 season=S.season<0?now[0]:S.season;phase=S.phase<0?now[1]:S.phase
 let key=[W,H,S.theme,S.green,season,phase].join(':')
 let furnishing=[W,H,DPR,JSON.stringify(S.items)].join(':')
 if(furnishing!==drawScene.furnishing){
  furniture=S.items.length?layer(W,H,()=>{
   for(let o of S.items)decoration(items[o.id],o.x*W,bed(o.x*W)+o.y*H,U*o.k,o.id+5)
  },min(1.5,DPR)):null
  drawScene.furnishing=furnishing
 }
 if(key!=sceneKey&&(!sceneKey||performance.now()-lastBuild>145)){
  prepare();sceneKey=key;lastBuild=performance.now()
 }
 let t=clock,q=S.quality
 c.drawImage(layer0,0,0,W,H)
 c.save();c.globalCompositeOperation='screen'
 box(0,0,W,H,rad(.45*W,H*.22,.54*H,tea[1]+'27',tea[1]+'12',tea[1]+'00'))
 c.restore()
 c.save();c.globalCompositeOperation='screen'
 c.globalAlpha=.24;c.drawImage(foam,-W*.16+W*.04*sin(.34*t),-H*.025,W*1.28,H*(.11+.016*cos(t*.49)))
 c.globalAlpha=.12;c.drawImage(foam,-W*.15+W*.07*cos(.22*t),-H*.018,W*1.28,H*(.15+.012*sin(.4*t)))
 c.restore()
 // A distant school travels behind the reef.
 for(let i=0;i<(q?19:9);i++){
  let x=((.25+.043*i+t*.015+sin(i*731)*.06)%1.2-.1)*W,y=(.34+.074*sin(8.24*i)+.018*sin(t*.74+i))*H
  let l=(6+i%5*1.7)*U
  c.save();c.translate(x,y);c.rotate(.22*sin(t*.9+i));dot(0,0,l,'#00284834',l*.28)
  path(`M${-l*.7} 0l${-l*.88} ${-l*.43}v${l*.86}Z`,'#00284834');c.restore()
 }
 c.drawImage(terrain,0,0,W,H)
 box(0,0,W,H,'rgba(82,158,184,'+((94-S.eco.clarity)*.0025)+')')
 c.save();c.globalCompositeOperation='screen';c.globalAlpha=.12
 c.drawImage(foam,-W*.12+sin(t*.4)*16,H*(.735+.008*cos(t*.43)),W*1.32,H*.174)
 c.restore()
 c.save();c.globalCompositeOperation='screen';c.globalAlpha=.43
 c.transform(1,0,W/H*(-.225+.04*sin(.22*t)),1,W*(-.04+.032*sin(.31*t)),0)
 c.drawImage(beams,0,0,W*1.45,H)
 c.restore()
 if(season!==1){
   let motes=rng(402)
   for(let i=0;i<(q?30:14);i++){
    let r=U*(1.7+motes()*3.61),x=motes()*W+16*sin(t*.25+i),y=H*((motes()+t*.014+motes()*.1)%1)
    if(season===3)dot(x,y,.51*r,'#e1f7ffab')
    else dot(x,y,r,season===0?'#ffbbcdae':'#ffa145ad',r*.47,t*.7+3*i)
   }
 }
 particles(t,0)
 update(dt)
 hits=[]
 for(let a of swimmers)if(a.s.group=='plant')drawAnimal(a)
 if(furniture)c.drawImage(furniture,0,0,W,H)
 for(let a of swimmers)if(a.s.group!='plant')drawAnimal(a)
 let R=rng(267)
 for(let i=0;i<(q?37:19)*S.eco.oxygen/65;i++){
  let x=W*([.095,.89,.425][i%3]+.04*sin(i*4.4))+12*sin(i*4+t*.57),y=H*(.89-((R()*.95+t*(.028+R()*.059))%.97)),z=U*(1+R()**2*5)
  dot(x,y,z,rad(x+.19*z,y+.19*z,z*1.4,'#05639416','#77eaf52a','#b5fafd96','#58c5d012'))
  c.beginPath();c.arc(x,y,z*.93,0,tau);stroke('#baf4ff84',.72)
  dot(x-z*.38,y-z*.55,z*.29,'#ebffffe8',z*.13,-.64)
 }
 for(let f of crumbs)for(let i=0;i<8;i++){
  let u=(t-f.start),x=f.x*W+sin(i*4)*u*7,y=f.y*H+cos(i)*u*7
  dot(x,y,3*clamp(5.6-u),'#f3914d');dot(x-1,y-1,1.45*clamp(5.6-u),'#ffed98')
 }
 c.drawImage(front,-W*.05+W*.012*sin(t*.19),2,W*1.1,H)
 particles(t,1)
 // Water tint and natural light.
 let tint=['#ffba831c','#1cbfff02','#ff733b27','#020f4959'][phase]
 box(0,0,W,H,S.temp>24?'rgba(255,144,35,'+((S.temp-24)*.017)+')':'rgba(29,102,249,'+((24-S.temp)*.021)+')')
 box(0,0,W,H,grad(0,0,0,H,tint,'#010c29'+(phase==3?'22':'00')))
 if(S.light<72)box(0,0,W,H,'rgba(0,12,49,'+(.58*(1-S.light/72))+')')
 else box(0,0,W,H,'rgba(214,255,234,'+(.18*(S.light-72)/28)+')')
 box(0,0,W,H,rad(W*.5,H*.44,max(W,H)*.74,'#00142600','#00132404','#000d229d'))
 drawMarks();drawGuest()
}
function animate(now){
 if(document.hidden){previous=nextPaint=0;requestAnimationFrame(animate);return}
 // Schedule against the animation clock, including when the HUD is at rest.
 // Never try to replay missed frames in a burst on return from another tab.
 const covered=view&&!['env','edit','decor'].includes(view)
 const fps=covered?12:motion.matches?15:S.quality===2&&!restingHUD?60:30
 const period=1000/fps
 if(now+.9>=nextPaint||!previous||nextPaint-now>period+1){
  const gap=previous?now-previous:0
  nextPaint=nextPaint&&abs(now-nextPaint)<period*.6?nextPaint+period:now+period
  previous=now
  const dt=clamp(gap*.001,0,covered?.09:.05)*(motion.matches?.135:1)
  clock+=dt
  drawScene(dt)
  if(!view&&gap>0&&gap<160&&DPR>1.15&&!motion.matches){
   cost+=gap;tally++
   if(tally>=50){
    if(cost/tally>51){limit=max(S.quality===2?1.33:1.1,DPR-.25);if(limit<DPR-.01)resize()}
    tally=cost=0
   }
  }
 }
 requestAnimationFrame(animate)
}

// The index never changes. Existing saves can keep their original creature IDs.
const homeIds=[0,1,2,3,5,6,8,9,11,90,91,92,93,94,97,180,181,182,183,184,185,186,187,240,241,242,243,244,246,248]
// Some fish lead to other family trees. They can always be met without a parent.
const visitingFish=[43,60,7,173,21,35,44,48,18,54,64,70,75,84,98,103,110,116,118,122,124,129,132,133,138,144,150,157,164,166]
const guestIds=[...visitingFish,...db.slice(180).map(s=>s.id).filter(i=>!homeIds.includes(i))]
function routeOf(id){return homeIds.includes(id)?'home':guestIds.includes(id)?'visit':'breed'}
function prepareCollection(s){
 const check=(ids,maxId)=>Array.isArray(ids)&&ids.length<=maxId&&ids.every(id=>Number.isInteger(id)&&id>=0&&id<maxId)
 const stamp=v=>Number.isSafeInteger(v)&&v>=0&&v<=1e15
 const members=[...s.tank,...s.rest]
 for(let k of ['soundOn','allOpen'])if(s[k]!=null&&typeof s[k]!='boolean')throw Error('Bad preference')
 s.soundOn??=true;s.allOpen??=false
 if(!check(s.met??[],300)||!check(s.rarePages??[],8))throw Error('Bad collection')
 s.met=[...new Set([...homeIds,...(s.met||[]),...members.map(o=>o.id),...db.filter(o=>s.stats['read'+o.id]).map(o=>o.id)])].sort((a,b)=>a-b)
 s.rarePages=[...new Set([...(s.rarePages||[]),...members.map(o=>o.gene?.rare).filter(i=>i>=0),...[0,1,2,3,4,5,6,7].filter(i=>s.stats['recipe'+i])])]
 if(!check(s.traces??[],300))throw Error('Bad clues')
 s.traces=(s.traces||[]).filter(id=>guestIds.includes(id)&&!s.met.includes(id))
 s.visitStart??=s.last
 if(!stamp(s.visitStart))throw Error('Bad visit start')
 s.visitStart=min(s.visitStart,Date.now())
 for(let k of ['watch','guest']){
  let a=s[k]
  if(a!=null&&(!guestIds.includes(a.id)||!stamp(a.at)))throw Error('Bad visitor')
  if(!a||s.met.includes(a.id))s[k]=null
  else a.at=min(a.at,Date.now())
 }
 if(s.guest)s.watch=null
 if(s.birth)s.birth.newPage=!!s.birth.newPage
 initUnlocks(s)
 return s
}
function meet(id,key){
 if(S.guest?.id===id){S.guest=null;S.visitStart=moment()}
 if(S.watch?.id===id)S.watch=null
 if(S.met.includes(id))return false
 logEvent('page',{id,key,rare:-1});S.met.push(id);S.traces=S.traces.filter(i=>i!==id);return true
}
const known=id=>S.allOpen||S.met.includes(id)
function childReady(g){
 return Number.isInteger(g)&&g>=0&&g<188&&(S.allOpen||
  ((g>=180||!guestIds.includes(g)||known(g))&&routeIds(g).every(known)))
}
// All guide states are derived from the saved record. New sightings permanently
// reveal the next few hints. A visit or finding both parents also gives a hint.
function clues(){
 const set=new Set(S.traces)
 for(let i=0;i<180;i++)if(!known(i)&&childReady(i))set.add(i)
 for(const group of ['fish','plant','other']){
  const ids=guestIds.filter(id=>db[id].group===group&&!known(id))
  for(let id of ids.slice(0,4))set.add(id)
  for(let id of ids.filter(id=>canVisit(id)).slice(0,2))set.add(id)
 }
 if(S.guest)set.add(S.guest.id)
 if(S.watch)set.add(S.watch.id)
 if(S.egg?.goal<180)set.add(S.egg.goal)
 return set
}
function rememberClues(){
 if(!S.allOpen)S.traces=[...clues()].filter(i=>guestIds.includes(i)&&!known(i))
}
function guideState(id,hints=clues()){return known(id)?'met':hints.has(id)?'hint':'unknown'}
// Water preferences are shared by the hint, one-tap preparation and predicate.
const conditions=db.map(o=>{
 const id=o.id
 const heat=o.temp<=21?0:o.temp<=25?1:2
 const light=o.light<=42?0:o.light<=68?1:2
 const green=['hide','sway'].includes(o.habit)?1:['bottom','surface','drift'].includes(o.habit)?-1:0
 const time=o.habit==='night'?3:[54,166,197,203,235,257,283].includes(id)?0:
 [157,191,195,215,233,268,298].includes(id)?1:[84,133,211,249,255,270,287].includes(id)?2:-1
 const season=[173,190,194,207,218,238,281,284].includes(id)?0:[21,122,196,198,239,271,285].includes(id)?1:
 [150,192,193,202,234,236,272].includes(id)?2:[164,200,206,267,277,290].includes(id)?3:-1
 const theme=[98,118,124,231,233,250,254,274,297].includes(id)?0:[44,129,201,219,220,229,262,299].includes(id)?1:
 [64,132,222,223,247,261,289].includes(id)?2:[195,204,205,212,224,263].includes(id)?3:-1
 const item=[35,103,138,144,208,210,216,225,230,245,251,253,258,259,260,264,269,276,278,292,293,296].includes(id)
 return {heat,light,green,time,season,theme,item}
})
function canVisit(id,t=moment()){
 const r=conditions[id]
 if(!(r.heat===0?S.temp<=22:r.heat===1?S.temp>=22&&S.temp<=26:S.temp>=25))return false
 if(!(r.light===0?S.light<=45:r.light===1?S.light>=40&&S.light<=80:S.light>=65))return false
 if((r.green===1&&S.green<55)||(r.green===-1&&S.green>60))return false
 if((r.item&&!S.items.length)||(r.theme>=0&&S.theme!==r.theme))return false
 const [y,h]=calendar(new Date(t))
 return (r.season<0||r.season===(S.season<0?y:S.season))&&(r.time<0||r.time===(S.phase<0?h:S.phase))
}
function visitText(id,en=S.lang){
 const r=conditions[id]
 const water=(en?['cool','mild','warm']:['ひんやりした','ぬるめの','あたたかい'])[r.heat]
 const light=(en?['soft light','moderate light','bright light']:['やわらかな光','ほどよい明るさ','たっぷりの光'])[r.light]
 const season=(en?['spring','summer','autumn','winter']:['春','夏','秋','冬'])[r.season]
 const time=(en?['at dawn','during the day','at dusk','at night']:['朝','昼','夕方','夜'])[r.time]
 if(en){
  let words=['Try '+water+' water and '+light+'.']
  if(time||season)words.push('Look for a visit'+(time?' '+time:'')+(season?' in '+season:'')+'.')
  if(r.green)words.push(r.green>0?'Add plenty of plants for cover.':'Leave some open water between the plants.')
  if(r.theme>=0)words.push('Try the '+themes[r.theme].en+' scene.')
  if(r.item)words.push('Add a decoration for shelter.')
  return words.join(' ')
 }
 let when=[season,time].filter(Boolean).join('の')
 let text=(when?when+'がお気に入り。':'')+water+'水と、'+light+'が好きみたい。'
 if(r.green)text+=r.green>0?'水草をたっぷり茂らせてね。':'水草を少なめにして、広い場所を作ろう。'
 if(r.theme>=0)text+='背景は「'+themes[r.theme].ja+'」にしてみてね。'
 if(r.item)text+='隠れ家になる飾りをひとつ置こう。'
 return text
}
function guideHint(id,en=S.lang){
 if(guestIds.includes(id))return visitText(id,en)
 const names=routeIds(id).map(i=>en?db[i].en:db[i].ja)
 return en?'You can meet this baby by pairing '+names.join(' and ')+'.':names.join('と')+'を配合すると、この子に会えるよ。'
}
function watchFor(id){
 if(!guestIds.includes(id)||known(id)||S.guest)return
 const r=conditions[id],o=db[id]
 const before=[S.temp,S.light,S.green]
 if(!canVisit(id)){
  S.temp=o.temp;S.light=5*round(o.light/5)
  if(r.green>0)S.green=max(S.green,70)
  if(r.green<0)S.green=min(S.green,45)
  if(r.season>=0)S.season=r.season
  if(r.time>=0)S.phase=r.time
  if(r.theme>=0)S.theme=r.theme
  if(r.item&&!S.items.length){
   S.items.push({id:0,x:.24,y:.03,k:1});once('place0','decor','leaf')
  }
  ecosystem(S.eco,S.temp,S.light,S.green,1)
 }
 ;['temp','light','green'].forEach((k,i)=>{if(before[i]!==S[k])S.locks[k]=true})
 if(S.watch?.id!==id)S.watch={id,at:Date.now()}
 save()
}
// No lottery or expiry. A visitor waits until the player responds.
// A longer play history, including non-consecutive days, reduces the interval.
function visitDelay(){
 const relief=min(72,floor(S.play/80)+max(0,(S.stats.days||1)-1)*8)
 return S.stats.greetings?180-relief:max(30,60-relief)
}
function checkGuest(prior=S.last){
 if(S.allOpen||S.guest||S.met.length===300)return false
 let now=Date.now(),id
 if(now<S.visitStart)S.visitStart=now
 if(S.watch&&now<S.watch.at)S.watch.at=now
 if(S.watch&&!known(S.watch.id)&&canVisit(S.watch.id,now)){
  if(now-S.watch.at<24000)return false
  id=S.watch.id
 }else{
  let due=S.visitStart+visitDelay()*1000
  if(now<due)return false
  const pending=guestIds.filter(i=>!known(i))
  if(!pending.length)return false
  // Evaluate both the current habitat and an eligible time during an absence.
  let best=Infinity
  for(let i of pending){
   if(!canVisit(i,now))continue
   let s=db[i],score=abs(s.temp-S.temp)*5+abs(s.light-S.light)
   if(score<best){id=i;best=score}
  }
  if(id===undefined&&now-prior>60000){
    // Bound even multi-year absences. Sample local clock periods over one year.
    let from=max(due,prior,now-367*864e5)
    id=pending.find(i=>canVisit(i,from))
    const past=new Date(from)
    for(let step=0;step<369&&past.getTime()<=now&&id===undefined;step++){
     for(let hour of [0,5,8,16,19]){
      const d=new Date(past);d.setHours(hour,0,0,0)
      if(+d<from||+d>now)continue
      id=pending.find(i=>canVisit(i,+d))
      if(id!==undefined)break
     }
     past.setDate(past.getDate()+1);past.setHours(0,0,0,0)
    }
  }
 }
 if(id===undefined)return false
 S.guest={id,at:now};S.watch=null;save();return true
}
function greet(stay){
 if(!S.guest||S.allOpen)return
 const id=S.guest.id
 inc('greetings')
 if(stay){
   const o={id,key:null}
   if(!moveHere(o,S.egg?[S.egg.a,S.egg.b]:[],'guest')){
     o.key=S.next++;S.rest.push(o);inc('add');once('add'+id);joinLog(o,'guest');meet(id,o.key)
   }
   spawn()
 }else meet(id)
 paceGuest(moment());record();save()
}

// An empty rule is open from the start. Any one listed threshold is sufficient.
// Every row is a complete award group, with IDs in the same order as the catalog.
const unlockSteps=[
 [ 4,[ 5, 6,30,55,80],{met:31,quests:4}],
 [ 5,[ 7,31,32,56,81],{met:34,ach:5}],
 [ 6,[ 8,33,57,58,82],{met:38,hatch:1}],
 [ 7,[ 9,34,59,83,84],{met:42,days:2}],
 [ 8,[10,11,35,60,85],{met:48,quests:10}],
 [ 9,[12,36,37,61,86],{met:55,ach:12}],
 [10,[13,38,62,63,87],{met:62,hatch:3}],
 [11,[14,39,64,88,89],{met:70,days:4}],
 [12,[15,16,40,65,90],{met:82,quests:20}],
 [13,[17,41,42,66,91],{met:96,ach:25}],
 [14,[18,43,67,68,92],{met:112,hatch:7}],
 [15,[19,44,69,93,94],{met:130,days:7}],
 [16,[20,21,45,70,95],{met:150,quests:40}],
 [17,[22,46,47,71,96],{met:175,ach:40}],
 [18,[23,48,72,73,97],{met:205,days:14}],
 [19,[24,49,74,98,99],{met:240,hatch:20}]
]
const unlockRules={theme:Array.from({length:20},()=>({})),item:Array.from({length:100},()=>({}))}
for(const [scene,ids,rule] of unlockSteps){
 unlockRules.theme[scene]=rule
 for(const id of ids)unlockRules.item[id]=rule
}

function unlockCounts(s){
 const stats=s.stats
 const complete=g=>(stats[g.key]||0)>=g.n
 const n=Math.max(stats.quests||0,quests.filter(complete).length)
 return {
  met:new Set(s.met).size,
  hatch:stats.hatch||0,
  days:stats.days||0,
  quests:n,
  ach:ach.filter(g=>g.key==='quests'?n>=g.n:complete(g)).length
 }
}
function meetsUnlock(counts,rule){
 return !rule.met||Object.entries(rule).some(([k,n])=>counts[k]>=n)
}
function initUnlocks(s){
 if(s.allOpen!==undefined&&typeof s.allOpen!=='boolean')throw Error('allOpen')
 s.allOpen??=false
 const counts=unlockCounts(s)
 for(const kind of ['theme','item']){
  const isTheme=kind==='theme',key=isTheme?'openThemes':'openItems',rules=unlockRules[kind]
  const owned=s[key]===undefined?[]:s[key]
  if(!Array.isArray(owned)||owned.length>rules.length||
     owned.some(i=>!Number.isInteger(i)||i<0||i>=rules.length))throw Error(key)
  // Keep prior awards, v1.1 usage, saved placements and anything actually used
  // in free mode. Simply turning on free mode never grants a permanent award.
  const keep=new Set(owned)
  if(isTheme)keep.add(s.theme)
  else for(const item of s.items)keep.add(item.id)
  const prefix=isTheme?'theme':'place'
  s[key]=[]
  for(let i=0;i<rules.length;i++)
   if(keep.has(i)||s.stats[prefix+i]>0||meetsUnlock(counts,rules[i]))s[key].push(i)
 }
 return s
}
function usable(kind,id){
 if((kind!=='theme'&&kind!=='item')||!Number.isInteger(id)||id<0||id>=unlockRules[kind].length)return false
 return S.allOpen||(kind==='theme'?S.openThemes:S.openItems).includes(id)
}

let unlockOwner,unlockQueue=[],unlockTrial=null,unlockPause=0
function syncUnlocks(){
 if(unlockOwner!==S){
  unlockOwner=S;unlockQueue=[];unlockTrial=null;unlockPause=0
  if(typeof document!=='undefined')document.getElementById('unlockNotice')?.remove()
 }
 const beforeThemes=new Set(S.openThemes),beforeItems=new Set(S.openItems)
 initUnlocks(S)
 for(const id of S.openThemes)if(!beforeThemes.has(id))logEvent('theme',{id})
 for(const id of S.openItems)if(!beforeItems.has(id))logEvent('item',{id})
 if(S.allOpen){
  unlockQueue=[]
  if(typeof document!=='undefined')document.getElementById('unlockNotice')?.remove()
  return
 }
 // Combine an award's scene and decorations. One action can qualify for
 // several milestones at once, but only one prompt appears at a time.
 for(const [id,ids] of unlockSteps){
  const theme=!beforeThemes.has(id)&&S.openThemes.includes(id)?id:null
  const added=ids.filter(i=>!beforeItems.has(i)&&S.openItems.includes(i))
  if(theme!==null||added.length)unlockQueue.push({theme,items:added,elapsed:0,last:0})
 }
}
function unlockSceneImage(i){
 return '<img class="theme" alt="" src="'+media('thumb'+i+'.webp')+'">'
}
function unlockIntro(batch){
 const n=batch.items.length
 if(batch.theme===null)return L('新しい飾りが増えたよ','New decorations')
 return n?L('新しい背景と飾り'+n+'点','New scene + '+n+(n===1?' item':' items')):L('新しい背景が増えたよ','New scene')
}
function showUnlock(){
 const batch=unlockQueue[0],now=performance.now()
 let el=$('unlockNotice')
 if(!batch||unlockOwner!==S||S.allOpen){el?.remove();return}
 if(message||view||photo||S.birth||S.egg||S.guest||document.hidden||$('toast').classList.contains('visible')||now<unlockPause){
  el?.remove();batch.last=0;return
 }
 // Count only visible time and pause for keyboard or pointer interaction.
 if(el&&batch.last&&!el.matches(':focus-within,:hover')&&now-batch.last<2200)batch.elapsed+=now-batch.last
 batch.last=now
 if(batch.elapsed>=11000){unlockAction('skipUnlock');return}
 const key=[S.lang,batch.theme,batch.items].join(':')
 if(el?.dataset.batch===key)return
 el?.remove()
 el=document.createElement('aside')
 el.id='unlockNotice';el.dataset.batch=key
 const title=unlockIntro(batch),id=batch.theme
 const preview=id!==null?unlockSceneImage(id):thumb(items[batch.items[0]])
 el.setAttribute('aria-label',L('模様替えのお知らせ','New decor'))
 el.innerHTML='<div class="un-preview">'+preview+'</div><div role="status" class="un-note"><small>'+title+'</small><strong>'+
  name(id!==null?themes[id]:items[batch.items[0]])+'</strong></div>'+
  action('tryUnlock',L('試してみる','Try now'),'primary')+tool('skipUnlock','x',L('あとで','Maybe later'),'un-close')
 document.body.appendChild(el)
 if(id===null)thumbnails()
}
function unlockAction(k,n){
 if(['decor','close','tab','page','theme','remove'].includes(k))unlockTrial=null
 if(k==='howScene'||k==='howItem'){
  unlockDetails(k==='howScene'?'theme':'item',n)
  return true
 }
 if(k==='undoScene'){
  const prev=unlockTrial?.previous
  unlockTrial=null;view='decor';tab=page=0
  if(usable('theme',prev))perform('theme',prev)
  else decor()
  return true
 }
 if(k!=='tryUnlock'&&k!=='skipUnlock')return false
 const batch=unlockQueue.shift()
 $('unlockNotice')?.remove()
 unlockPause=performance.now()+1100
 if(k==='tryUnlock'&&batch&&unlockOwner===S&&!S.birth&&!view&&!photo){
  view='decor';back='';query='';tab=page=0;choice=[]
  unlockTrial={...batch,previous:S.theme}
  if(usable('theme',batch.theme)){S.theme=batch.theme;record();save()}
  decor()
 }
 return true
}
function lockGlyph(){
 return '<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4.7" y="10.5" width="14.6" height="10.8" rx="2.7"/><path d="M7.5 10.5V7a4.5 4.5 0 0 1 9 0v3.5M12 15v2.2"/></svg>'
}
function unlockCondition(key,n){
 return {
  met:L(n+'種に出会う',n+' species'),
  hatch:L('ふ化'+n+'匹',n+(n===1?' hatch':' hatches')),
  quests:L('お願い'+n+'件',n+' requests'),
  ach:L('実績'+n+'件',n+' achievements'),
  days:L('合計'+n+'日',n+' days')
 }[key]
}
function unlockGoal(key,n){
 return {
  met:L('生きもの'+n+'種に出会う','Meet '+n+' species'),
  hatch:L('子どもが'+n+'匹生まれる','Hatch '+n+(n===1?' baby':' babies')),
  quests:L('お願いを'+n+'件かなえる','Complete '+n+' requests'),
  ach:L('実績を'+n+'件達成する','Earn '+n+' achievements'),
  days:L('合計'+n+'日、水槽で過ごす','Spend '+n+' days at the tank')
 }[key]
}
function unlockDetails(kind,id){
 const isTheme=kind==='theme',o=isTheme?themes[id]:items[id],counts=unlockCounts(S)
 view='unlockDetails';back='decor'
 let html='<div class="un-hero">'+(isTheme?unlockSceneImage(id):thumb(o,true))+'</div>'
 html+='<div class="center"><h3>'+name(o)+'</h3><small>'+L('どちらか一つで使えるようになるよ。','Meet either goal to unlock it.')+'</small></div>'
 html+=Object.entries(unlockRules[kind][id]).map(([key,n])=>
  '<div class="info un-goal"><div class="split"><b>'+unlockGoal(key,n)+'</b><small>'+counts[key]+' / '+n+'</small></div>'+
  '<div class="progress"><i style="width:'+Math.min(100,100*counts[key]/n)+'%"></i></div></div>'
 ).join('<small class="un-or">'+L('または','or')+'</small>')
 if(unlockRules[kind][id].days)html+='<small class="center">'+L('おまかせ放置の間も日数を数えるよ。','Days with automatic care count, too.')+'</small>'
 html+=action('back',L('模様替えに戻る','Back to decor'),'primary')
 panel(L('使えるようになるには','How to unlock'),html,false,true)
}
function decorTile(kind,id){
 const scene=kind==='theme',o=scene?themes[id]:items[id],open=usable(kind,id)
 const current=scene&&id===S.theme
 const actionId=(scene?open?'theme':'howScene':open?'place':'howItem')+'-'+id
 let inner='<span class="un-art">'+(scene?unlockSceneImage(id):thumb(o))+'</span><span class="un-name">'+name(o)+'</span>'
 if(!open){
  const rule=unlockRules[kind][id],second=Object.keys(rule)[1]
  inner+='<i>'+lockGlyph()+'</i><small>'+unlockCondition('met',rule.met)+'<br>'+L('または','or ')+unlockCondition(second,rule[second])+'</small>'
 }else if(current)inner+='<i>'+icon('check',17)+'</i>'
 return action(actionId,inner,'card un-card'+(current?' active':'')+(open?'':' un-locked'),current?'aria-current="true"':'')
}
function decor(keep){
 const scenes=tab===0,placed=tab===5
 const total=scenes?themes.length:items.length
 const earned=S.allOpen?total:(scenes?S.openThemes:S.openItems).length
 const title=L('模様替え','Decorate')+' <span class="chip">'+(scenes?L('背景','Scenes'):L('飾り','Items'))+' '+earned+' / '+total+'</span>'
 if(unlockTrial&&scenes){
  const batch=unlockTrial
  let html='<div class="split"><b class="good">'+name(themes[S.theme])+'</b>'
  if(batch.previous!==S.theme)html+=action('undoScene',L('元の背景に戻す','Restore scene'),'minor')
  html+='</div>'
  if(batch.items.length){
   html+='<small>'+L('新しい飾りをタップして置いてみよう。','Tap a new decoration to place it.')+'</small><div class="cards un-grid">'+batch.items.map(id=>decorTile('item',id)).join('')+'</div>'
  }
  html+='<div class="grid2">'+action('decor',L('一覧に戻る','All decor'))+action('close',L('できあがり','Done'),'primary')+'</div>'
  panel(title,html,true,false,keep)
  return
 }
 const kind=scenes?'theme':'item',first=scenes||placed?0:(tab-1)*25
 const count=scenes?20:placed?S.items.length:25
 const ids=Array.from({length:count},(_,i)=>i+first)
 if(!placed)ids.sort((a,b)=>Number(usable(kind,b))-Number(usable(kind,a)))
 const totalPages=Math.ceil(count/12)
 page=Math.min(page,Math.max(0,totalPages-1))
 let html=tabs(L(['背景','水草','岩','流木','サンゴなど','配置中'],['Scenes','Plants','Rocks','Wood','Reef','Placed']),'tab',tab,'tabs un-tabs')
 const note=placed?L('配置中 ','Placed ')+S.items.length+' / 24':
  ids.some(id=>!usable(kind,id))?lockGlyph()+L('タップで条件を確認','Tap a lock for details'):
  scenes?L('背景をタップして試そう','Tap to try a scene'):L('飾りをタップして置こう','Tap to place an item')
 html+='<div class="split un-paging"><small>'+note+'</small>'+pages(totalPages)+'</div>'
 html+='<div class="cards un-grid'+(scenes?' un-scenes':'')+'">'+ids.slice(12*page,12*(page+1)).map(id=>placed?card('edit-'+id,items[S.items[id].id]):decorTile(kind,id)).join('')+'</div>'
 if(!count)html+='<p>'+L('水草や岩を置くと、ここで位置を変えられます。','Place a decoration, then move it here.')+'</p>'
 if(totalPages>1)html+=pages(totalPages)
 panel(title,html,scenes,false,keep)
}

// Simulation time is set only while replaying an interval. All stored dates are epoch ms.
let simulationTime=null,happyUntil=0,restingHUD=false
const moment=()=>simulationTime??Date.now()
const journalLimit=3000,minute=60000,dayMs=86400000,waterStep=10*minute
function initIdle(s,freshStart=false){
 const people=[...s.tank,...s.rest],keys=new Set(people.map(p=>p.key))
 const nat=(v,n=1e15)=>Number.isSafeInteger(v)&&v>=0&&v<=n
 const list=(a,n)=>Array.isArray(a)&&a.length<=n&&a.every(i=>nat(i,n-1))
 const title=x=>typeof x==='string'&&x.length<=40
 const check=x=>{if(!x)throw Error('Invalid aquarium journal')}
 const old=s.log===undefined
 if(old){
  const start=Date.now()
  s.auto=true;s.tankName='';s.unread=0;s.log=[];s.serial=0;s.since=start
  s.locks={temp:!!s.stats.temp||s.temp!==25,light:!!s.stats.light||s.light!==75,green:!!s.stats.green||s.green!==55}
  s.nextVisit=start+minute;s.nextPair=start+3*minute
  s.autoJoins=0;s.autoBorn=0;s.credit=0
  s.earned={quest:[],ach:[]}
  for(const [k,pool] of [['quest',quests],['ach',ach]])pool.forEach((g,i)=>{if((s.stats[g.key]||0)>=g.n)s.earned[k].push(i)})
  s.log.push({kind:'start',at:start,seq:++s.serial,ids:people.map(o=>o.id),items:[...s.openItems],themes:[...s.openThemes],met:s.met.length,migrated:!freshStart})
  if(!freshStart)s.unread=1
 }
 check(typeof s.auto==='boolean'&&title(s.tankName)&&nat(s.since)&&nat(s.serial)&&nat(s.nextVisit)&&nat(s.nextPair)&&nat(s.unread)&&nat(s.credit,120)&&nat(s.autoJoins)&&nat(s.autoBorn))
 check(people.every(p=>p.fav==null||typeof p.fav==='boolean')&&['temp','light','green'].every(k=>typeof s.locks[k]==='boolean'))
 check(list(s.earned.quest,100)&&list(s.earned.ach,100))
 if(s.egg)check(s.egg.auto==null||typeof s.egg.auto==='boolean')
 check(Array.isArray(s.log)&&s.log.length&&s.log.length<=journalLimit&&s.log[0].kind==='start')
 let last=0
 for(let e of s.log){
  check(nat(e.seq,s.serial)&&e.seq>last&&nat(e.at));last=e.seq
  if(e.key!=null)check(keys.has(e.key))
  if(e.favs!=null)check(Array.isArray(e.favs)&&e.favs.length<=2&&e.favs.every(k=>keys.has(k)))
  switch(e.kind){
  case 'start':check(e===s.log[0]&&Array.isArray(e.ids)&&e.ids.length<=s.next&&e.ids.every(i=>nat(i,299))&&list(e.items,100)&&list(e.themes,20)&&nat(e.met,300));break
  case 'birth':check(nat(e.id,299)&&keys.has(e.key))
  case 'pair':case 'egg':check(keys.has(e.a)&&keys.has(e.b));break
  case 'page':check(nat(e.id,299)&&(e.rare===-1||nat(e.rare,7)));break
  case 'fav':case 'join':check(nat(e.id,299)&&keys.has(e.key));break
  case 'theme':check(nat(e.id,19));break
  case 'quest':case 'ach':case 'item':check(nat(e.id,99));break
  case 'water':check(nat(e.phase,3)&&nat(e.season,3)&&nat(e.temp,32)&&nat(e.light,100)&&nat(e.green,100));break
  case 'name':check(title(e.title));break
  default:throw Error('Unknown record')
  }
 }
 return s
}
function logEvent(kind,fields={}){
 const e={seq:++S.serial,kind,at:moment(),...fields}
 S.log.push(e);if(S.log.length>journalLimit)S.log.splice(1,S.log.length-journalLimit)
 S.unread=min(journalLimit,S.unread+1)
 return e
}
function familyLog(e){
 return {a:e.a,b:e.b,auto:!!e.auto,favs:[e.a,e.b].filter(k=>resident(k).fav)}
}
function joinLog(o,source){
 logEvent('join',{key:o.key,id:o.id,source,rest:S.rest.includes(o)})
 if(simulationTime==null)happyUntil=performance.now()+4200
}
function logGoals(){
 for(const [kind,pool] of [['quest',quests],['ach',ach]])pool.forEach((g,id)=>{
  if(done(g)&&!S.earned[kind].includes(id)){S.earned[kind].push(id);logEvent(kind,{id})}
 })
}
function currentWater(t){
 const [y,h]=calendar(new Date(t))
 return [S.season<0?y:S.season,S.phase<0?h:S.phase]
}
function recordWater(t){
 const [season,phase]=currentWater(t)
 if(S.waterStamp===season*4+phase)return
 S.waterStamp=season*4+phase
 logEvent('water',{season,phase,temp:S.temp,light:S.light,green:S.green})
}
function driftWater(t){
 if(!S.auto||S.watch&&t-S.watch.at<30000)return
 const [y,h]=currentWater(t),hours=t/36e5
 // Three tides with different periods, capped at one slider step each ten minutes.
 const temp=24+[0,1,0,-1][y]+[0,1,0,-1][h]+3.6*sin(tau*hours/10.7)
 const light=[57,70,54,47][h]+[0,4,0,-3][y]+16*cos(tau*hours/7.4)
 const green=57+[4,7,-2,-4][y]+17*sin(tau*hours/13.8)
 for(const [k,v,step] of [['temp',clamp(temp,20,28),1],['light',clamp(light,40,85),5],['green',clamp(green,35,80),5]]){
  if(!S.locks[k])S[k]+=clamp(round(v/step)*step-S[k],-step,step)
 }
}
function autoPair(t){
 if(S.egg||!S.auto)return false
 const parents=new Map()
 for(const o of [...S.tank,...S.rest]){
  if(o.id>=180)continue
  const old=parents.get(o.id)
  if(!old||o.fav&&!old.fav&&S.tank.includes(o)===S.tank.includes(old))parents.set(o.id,o)
 }
 let best=-Infinity,pick
 for(let g=0;g<188;g++){
  const [i,j]=routeIds(g),a=parents.get(i),b=parents.get(j)
  if(!a||!b||g<180&&parents.has(g)||g>=180&&S.rarePages.includes(g-180))continue
  if(g<180&&guestIds.includes(g)&&!S.met.includes(g))continue
  // First seek a new page, then a rare pattern or a known species missing from the family.
  let n=g>=180?(S.autoBorn%6===4?125:75):S.met.includes(g)?10:100
  n+=5*(+S.tank.includes(a)+Number(S.tank.includes(b)))+3*(Number(!!a.fav)+Number(!!b.fav))
  if(n>best){pick=[a.key,b.key,g];best=n}
 }
 if(!pick)return false
 pairUp(...pick,true)
 return true
}
function invite(t){
 if(S.allOpen||S.guest)return false
 let id,score=Infinity
 if(S.watch&&canVisit(S.watch.id,t)){
  if(t<S.watch.at+24000)return false
  id=S.watch.id
 }else{
  if(t<S.nextVisit)return false
  for(const i of guestIds){
   if(S.met.includes(i)||!canVisit(i,t))continue
   const s=db[i],q=abs(s.temp-S.temp)*4+abs(s.light-S.light)+(s.group==='fish'?-14:0)
   if(q<score){id=i;score=q}
  }
 }
 if(id===undefined)return false
 S.guest={id,at:t};S.watch=null;return true
}
function gapMinutes(n,type){
 const d=type==='guest'?[9,90,300,600]:[12,135,390,780]
 const m=d[n<6?0:n<14?1:n<28?2:3]
 if(S.credit>0){S.credit--;return m/2}
 return m
}
function paceGuest(t){
 S.nextVisit=t+gapMinutes(S.autoJoins,'guest')*minute
}
function welcomeGuest(t){
 const id=S.guest.id,o={id,key:S.next++}
 ;(S.tank.length<40?S.tank:S.rest).push(o)
 inc('add');once('add'+id);inc('greetings');S.autoJoins++
 joinLog(o,'auto');meet(id,o.key);paceGuest(t)
}
function setAutomation(enabled){
 S.auto=enabled
 if(enabled){S.nextVisit=moment()+minute;S.nextPair=moment()+3*minute}
 else S.visitStart=moment()
}
// Both the foreground clock and a restored save pass through this exact queue.
// Only deadlines, tide boundaries, and local calendar checks require work.
function advanceTank(now=Date.now(),returning=false,choosing=false){
 const original=S.last,prev=S.serial,from=min(now,max(S.last,S.since))
 let limit=min(now,from+21*dayMs),t=from
 const catchup=returning||now-from>90000
 const step=(until,active)=>{
  const elapsed=max(0,until-t)
  ecosystem(S.eco,S.temp,S.light,S.green,elapsed/dayMs)
  if(active)S.play=min(6e10,S.play+elapsed/1000)
  t=until;simulationTime=t;S.last=t
 }
 try{
  if(!S.auto){
   // A player-selected family still progresses when automatic care is off.
   if(S.egg?.pending&&S.egg.bond<=now){step(max(t,S.egg.bond),false);hatch()}
   if(S.egg&&S.egg.ready<=now){step(max(t,S.egg.ready),false);hatch()}
   step(now,false)
   if(!catchup)S.play+=max(0,now-from)/1000
   hatch()
   checkGuest(original)
  }else{
   let turns=0
   do{
    if(++turns>15000)throw Error('Too many clock events')
    const before=t,water=(floor(t/waterStep)+1)*waterStep
    const egg=S.egg?(S.egg.pending?S.egg.bond:S.egg.ready):Infinity
    const arrive=S.allOpen?Infinity:S.guest?S.guest.at+45000:min(S.nextVisit,S.watch&&canVisit(S.watch.id,t)?S.watch.at+24000:Infinity)
    const pair=!S.egg&&!choosing?S.nextPair:Infinity
    step(max(t,min(limit,water,egg,arrive,pair)),true)
    if(t===water)driftWater(t)
    const due=t>=egg||t>=pair||t>=arrive||t===water
    if(t>=egg)hatch()
    if(t>=arrive){
     if(S.guest)welcomeGuest(t)
     else if(!invite(t))S.nextVisit=t+5*minute
    }
    if(t>=pair){
     if(!autoPair(t))S.nextPair=t+30*minute
     else S.nextPair=t+gapMinutes(S.autoBorn,'pair')*minute
    }
    if(due)record()
    if(t===before&&!due)break
   }while(t<limit)
   if(now>limit){
    // Retain earned progress. Later tides get shorter waits, without a flood of events.
    const excess=now-limit
    S.credit=min(120,S.credit+Math.ceil(excess/36e5))
    S.nextVisit=now+min(20*minute,max(0,S.nextVisit-limit));S.nextPair=now+min(35*minute,max(0,S.nextPair-limit))
    if(S.guest)S.guest.at+=excess
    if(S.egg&&S.egg.ready<=now){step(S.egg.ready,false);hatch()}
    step(now,false)
   }
  }
  if(returning||floor(now/minute)!==floor(original/minute)||prev!==S.serial)record()
 }finally{simulationTime=null}
 if(catchup)unlockQueue.length=0
 return S.serial===prev?[]:S.log.filter(e=>e.seq>prev)
}

const KEY='aquarium.living.v1',LANG=['ja','en']
let S,storageOK=true
const L=(ja,en)=>S.lang?en:ja,name=o=>L(o.ja,o.en),desc=o=>L(o.jdesc,o.edesc)
const recipes=[
 [90,91,'あかつき','Daybreak','#ff7455','#8cffff','wave','flow'],
 [93,94,'月のリボン','Lunar Ribbon','#ffe575','#9476ff','bars','ribbon'],
 [0,1,'星あかり','Starlight','#323baa','#77fff6','glow','veil'],
 [6,97,'藤の花','Wisteria','#ac62db','#ffcbec','calico','fan'],
 [2,3,'薄氷','Frost Lace','#88d7ff','#f9ffe7','net','flow'],
 [4,5,'金の波紋','Golden Ripples','#f9764c','#ffec72','wave','veil'],
 [8,9,'木もれび','Sunfleck','#1e8d66','#fdee74','spots','fork'],
 [92,95,'真珠の雨','Pearl Rain','#cc65a0','#fffada','dots','ribbon']
]
function fresh(){
 let t=Date.now()
 return initIdle(prepareCollection({v:1,temp:25,light:75,green:55,season:-1,phase:-1,theme:0,quality:1,items:[],tank:layout.map(([id],key)=>({id,key})),eco:{oxygen:65,clarity:80,activity:67},rest:[],next:layout.length,lang:0,step:0,egg:null,stats:{},last:t,play:0,lastDay:'',lastBorn:null,birth:null}),true)
}
function valid(s){
 const real=(a,min,max)=>Number.isFinite(a)&&a>=min&&a<=max,num=(a,min,max)=>Number.isInteger(a)&&real(a,min,max)
 if(s.v!==1||!num(s.temp,16,32)||![s.light,s.green].every(x=>num(x,0,100)&&x%5==0)||!num(s.season,-1,3)||!num(s.phase,-1,3)||!num(s.theme,0,19)||!num(s.quality,0,2)||!num(s.lang,0,1)||!num(s.step,0,3))throw Error()
 if(!Array.isArray(s.tank)||s.tank.length>40||!s.tank.some(x=>x.id<180)||!Array.isArray(s.rest)||!num(s.next,25,1e9)||!num(s.last,0,1e15)||!real(s.play,0,1e14)||typeof s.lastDay!='string')throw Error()
 const all=[...s.tank,...s.rest]
 for(let o of all){
  if(!num(o.id,0,299)||!num(o.key,0,s.next-1))throw Error()
  if(o.gene){
   const g=o.gene
   if(o.id>=180||![g.a,g.b].every(v=>typeof v=='string'&&/^#[\da-f]{6}$/i.test(v))||!db.some(x=>x.id<180&&x.pattern===g.pattern)||!db.some(x=>x.id<180&&x.fin===g.fin)||!num(g.size,30,150)||!num(g.rare,-1,7)||!num(o.born,0,1e15))throw Error()
   o.gene={a:g.a,b:g.b,pattern:g.pattern,fin:g.fin,size:g.size,rare:g.rare}
  }
 }
 if(new Set(all.map(x=>x.key)).size!=all.length)throw Error()
 if(!Array.isArray(s.items)||s.items.length>24||s.items.some(i=>!num(i.id,0,99)||!real(i.x,0,1)||!real(i.y,-.27,.14)||!real(i.k,.45,1.7)))throw Error()
 if(!['oxygen','clarity','activity'].every(k=>real(s.eco[k],0,100))||!s.stats||s.stats.constructor!==Object||!Object.values(s.stats).every(v=>num(v,0,1e9)))throw Error()
 if(s.lastBorn!=null&&!all.some(o=>o.key===s.lastBorn&&o.gene))throw Error()
 if(s.egg){let e=s.egg;if(e.ready!==e.bond+18000||![e.a,e.b].every(k=>((e.auto||e.goal!=null)?all:s.tank).some(o=>o.key===k&&o.id<180))||e.a===e.b||!num(e.bond,0,1e15)||!num(e.ready,0,1e15)||typeof e.pending!='boolean')throw Error()}
 if(s.egg?.goal!==undefined){
  let {a,b,goal}=s.egg
  if(!num(goal,0,187)||!routeIds(goal).every((id,i)=>all.some(o=>o.key===[a,b][i]&&o.id===id)))throw Error()
 }
 if(s.birth!=null){
  let {key,a,b}=s.birth
  if(s.egg&&!s.egg.auto||s.lastBorn!==key||!all.find(o=>o.key===key)?.gene||new Set([key,a,b]).size!==3||![a,b].every(k=>all.some(o=>o.key===k&&o.id<180)))throw Error()
 }
 return initIdle(prepareCollection(s))
}
function save(){
 if(simulationTime!=null)return
 try{if(storageOK)localStorage.setItem(KEY,JSON.stringify(S))}catch{storageOK=false}
}
function encodeSave(){return 'AQ1-'+btoa(Array.from(new TextEncoder().encode(JSON.stringify(S)),v=>String.fromCharCode(v)).join(''))}
function decodeSave(code){if(!code.trim().startsWith('AQ1-'))throw Error();return valid(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(code.trim().slice(4)),c=>c.charCodeAt(0)))))}
function inc(k,n=1){S.stats[k]=min(1e9,(S.stats[k]||0)+n)}
function once(k,...ks){if(!S.stats[k]){S.stats[k]=1;ks.forEach(v=>inc(v))}}
const done=g=>(S.stats[g.key]||0)>=g.n
function record(){
 const t=moment(),cal=calendar(new Date(t)),today=new Date(t).toDateString()
 if(S.lastDay!=today){S.lastDay=today;inc('days')}
 once('season'+(S.season<0?cal[0]:S.season),'season')
 once('time'+(S.phase<0?cal[1]:S.phase),'time')
 once('theme'+S.theme,'theme')
 S.stats.minutes=floor(S.play/60)
 S.stats.quests=quests.filter(done).length
 recordWater(t);rememberClues();logGoals();syncUnlocks()
}
const resident=k=>S.tank.find(x=>x.key==k)||S.rest.find(x=>x.key==k)
function specimen(o){return {...db[o.id],...o.gene}}
function label(s){let r=recipes[s.rare];return r?L(r[2],r[3]):name(s)}
function inherit(ka,kb){
 let a=specimen(resident(ka)),b=specimen(resident(kb))
 if(b.id<a.id||a.id==b.id&&kb<ka)[a,b]=[b,a]
 return cross(a,b)
}
function cross(a,b){
 let rare=recipes.findIndex(r=>a.id===r[0]&&b.id===r[1]),r=recipes[rare]
 let size=round((a.size+b.size)/2)
 return {id:a.id,gene:{a:r?mix(r[4],a.a,.15):mix(a.a,b.a,.45),b:r?mix(r[5],b.b,.1):b.b,pattern:r?r[6]:b.pattern,fin:r?r[7]:a.fin,size,rare}}
}
// One pair per named destination. These paths are separate from v1.0 free breeding.
// Rows follow the 180 fish in catalog order. Selecting a child never requires owning it.
const routes=[
[4,51],[10,43],[6,98],[93,0],[0,90],[94,97],[1,53],[20,44],[9,90],[1,6],
[1,11],[1,90],[3,40],[94,1],[1,2],[18,9],[43,46],[13,18],[14,15],[12,5],
[2,5],[94,7],[21,0],[7,8],[1,7],[20,21],[5,9],[14,6],[6,29],[14,94],
[5,7],[30,8],[9,97],[5,8],[3,37],[94,38],[94,21],[91,8],[3,35],[5,41],
[8,51],[1,9],[46,48],[1,40],[6,7],[1,13],[9,41],[9,48],[91,49],[48,45],
[6,41],[0,6],[51,3],[6,46],[16,47],[8,6],[1,14],[2,44],[6,5],[55,16],
[8,62],[4,60],[1,60],[61,16],[8,63],[64,44],[60,0],[62,56],[61,44],[63,54],
[8,75],[8,64],[8,43],[64,71],[4,75],[49,70],[44,118],[54,3],[3,39],[70,73],
[79,71],[69,52],[54,68],[4,81],[64,76],[18,40],[18,33],[8,68],[7,39],[48,85],
[8,94],[1,93],[94,5],[3,94],[90,92],[91,5],[91,7],[91,94],[92,54],[92,93],
[92,8],[1,102],[91,1],[90,44],[97,29],[0,101],[91,16],[97,43],[106,73],[4,96],
[2,90],[8,110],[106,110],[110,97],[0,115],[97,5],[65,110],[112,90],[94,44],[118,98],
[91,118],[76,132],[76,118],[18,121],[98,136],[51,118],[3,90],[9,110],[16,106],[54,70],
[129,110],[130,78],[97,8],[116,132],[98,43],[0,116],[63,122],[136,65],[70,44],[70,90],
[75,72],[140,110],[84,91],[84,44],[84,137],[48,44],[48,94],[145,118],[48,8],[89,146],
[1,48],[150,94],[150,43],[150,54],[151,48],[154,91],[94,151],[153,77],[151,92],[0,95],
[92,40],[124,8],[97,125],[133,90],[76,3],[70,67],[173,150],[4,44],[167,7],[97,173],
[169,46],[170,41],[18,41],[1,45],[173,110],[112,116],[97,111],[110,76],[83,33],[4,68]
]
function routeIds(g){return g<180?routes[g]:recipes[g-180]?.slice(0,2)}
function wishChild(goal,a,b){
 const fish=db[goal]
 // The species sets the silhouette. Parents contribute pigment, markings and size.
 const size=round((2*fish.size+a.size+b.size)/4)
 return {id:goal,gene:{a:mix(fish.a,a.a,.28),b:mix(fish.b,b.b,.38),pattern:b.pattern,fin:a.fin,size,rare:-1}}
}
function wish(g){
 const parents=routeIds(g).map(id=>S.tank.find(o=>o.id===id)||S.rest.find(o=>o.id===id)||{id,key:null})
 const [a,b]=parents.map(specimen)
 const child=g<180?wishChild(g,a,b):cross(a,b)
 return {parents,child,missing:parents.filter(o=>o.key===null).length}
}
function makeSpace(protectedKeys){
 if(S.tank.length<40)return true
 const candidates=S.tank.filter(o=>!o.fav&&(!S.egg||![S.egg.a,S.egg.b].includes(o.key))&&!protectedKeys.includes(o.key)&&(o.id>=180||S.tank.some(b=>b.id<180&&b.key!==o.key)))
 const dup=o=>S.tank.some(b=>b.id===o.id&&o.key!==b.key)
 const pet=candidates.find(o=>!o.gene&&dup(o))||candidates.find(dup)||candidates.find(o=>!o.gene)||candidates[0]
 if(!pet)return false
 S.tank.splice(S.tank.indexOf(pet),1);S.rest.push(pet);return true
}
function moveHere(o,keep=[],source='parent'){
 if(S.tank.includes(o))return true
 if(!makeSpace(keep))return false
 const added=o.key===null
 if(o.key===null){
   o.key=S.next++;inc('add');once('add'+o.id)
 }else S.rest.splice(S.rest.indexOf(o),1)
 S.tank.push(o);if(added)joinLog(o,source);meet(o.id,o.key);return true
}
function pairUp(a,b,goal,auto=false){
 if(S.egg||S.birth&&!auto)return false
 const now=moment()
 S.egg={a,b,auto,pending:true,bond:now+15000,ready:now+33000}
 if(goal!==undefined)S.egg.goal=goal
 inc('pair');logEvent('pair',familyLog(S.egg))
 if(!auto){S.step=3;S.nextPair=max(S.nextPair,now+3*minute);spawn();save()}
}
function beginWish(g){
 if(S.egg||S.birth||!childReady(g))return false
 let {parents}=wish(g)
 // When all places are protected, the parents can visit from reserve.
 for(let o of parents){
  if(!moveHere(o,parents.map(v=>v.key))&&o.key===null){
   o.key=S.next++;S.rest.push(o);inc('add');once('add'+o.id)
   joinLog(o,'parent');meet(o.id,o.key)
  }
 }
 pairUp(parents[0].key,parents[1].key,g)
 return true
}
function expected(e){
 return e.goal!=null&&e.goal<180?wishChild(e.goal,specimen(resident(e.a)),specimen(resident(e.b))):inherit(e.a,e.b)
}

function introduce(id){
 if(!known(id)||S.tank.length>=40)return false
 const pet={id,key:S.next++}
 S.tank.push(pet);joinLog(pet,'guide');meet(id,pet.key);inc('add');once('add'+id);spawn();save();return true
}
function hatch(t=moment()){
 let e=S.egg
 if(!e)return
 if(e.pending&&t>=e.bond){e.pending=false;logEvent('egg',familyLog(e));save()}
 if(t>=e.ready){
  let baby={...expected(e),key:S.next++,born:e.ready}
  let r=baby.gene.rare
  const active=S.tank.length<40
  ;(active?S.tank:S.rest).push(baby)
  logEvent('birth',{...familyLog(e),id:baby.id,key:baby.key,rest:!active})
  let newPage=meet(baby.id,baby.key)
  if(r>=0&&!S.rarePages.includes(r)){S.rarePages.push(r);logEvent('page',{id:baby.id,key:baby.key,rare:r});newPage=true}
  if(r>=0){inc('rare');once('recipe'+r,'recipes')}
  inc('hatch');S.egg=null
  if(e.auto)S.autoBorn++
  else {S.lastBorn=baby.key;S.birth={key:baby.key,a:e.a,b:e.b,newPage}}
  if(simulationTime==null){spawn();record();save()}
  return baby
 }
}
function feed(x=.5,y=.225){
 happyUntil=performance.now()+3700
 crumbs=crumbs.slice(-6);crumbs.push({x,y,start:clock})
 inc('feed');once('feedSeason'+season);once('feedTime'+phase)
 if(S.egg?.pending){
  let e=S.egg;e.bond=max(Date.now(),e.bond-5000);e.ready=e.bond+18000
 }
 if(!S.step){S.step=1;hud()}
 save()
}
try{let raw=localStorage.getItem(KEY);S=raw?valid(JSON.parse(raw)):fresh()}catch{S=fresh();storageOK=false}

// User preference and the browser's autoplay permission are independent.
// Both builds use the same two recordings. The standalone build embeds them.
let audible=true, sound, volume, seaLoop, seaData, plipData, loadingAudio
let pendingBirth=null, silenceTimer
const splashes=new Set()
async function loadSound(file){
 const url=media(file)
 let raw
 if(url.startsWith('data:')){
  const data=atob(url.slice(url.indexOf(',')+1))
  raw=Uint8Array.from(data,x=>x.charCodeAt(0)).buffer
 }else{
  const response=await fetch(url)
  if(!response.ok)throw Error('Audio unavailable')
  raw=await response.arrayBuffer()
 }
 return sound.decodeAudioData(raw)
}
function playRecordedAudio(){
 if(!audible||document.hidden||sound?.state!=='running')return
 if(seaData&&!seaLoop){
  const bed=sound.createGain()
  bed.gain.value=.19
  seaLoop=sound.createBufferSource()
  seaLoop.buffer=seaData
  seaLoop.loop=true
  seaLoop.connect(bed).connect(volume)
  seaLoop.start()
 }
 if(pendingBirth!==S||!plipData)return
 pendingBirth=null
 // A small ripple and a soft, lower echo, both on the same mute bus.
 for(const [level,rate,delay] of [[.34,1,0],[.095,.78,.31]]){
  const node=sound.createBufferSource(),gain=sound.createGain()
  node.buffer=plipData
  node.playbackRate.value=rate
  gain.gain.value=level
  node.connect(gain).connect(volume)
  splashes.add(node)
  node.onended=()=>{splashes.delete(node);node.disconnect();gain.disconnect()}
  node.start(sound.currentTime+delay)
 }
}
function birthSound(){
 // An egg may hatch in reload() before the first call to initAudio().
 pendingBirth=S.soundOn===false?null:S
 playRecordedAudio()
}
function startAudio(){
 if(document.hidden||!audible)return
 if(!sound){
  const Context=window.AudioContext||window.webkitAudioContext
  if(!Context)return
  try{sound=new Context()}catch{return} // Some browsers require a gesture even for creation.
  volume=sound.createGain()
  volume.gain.value=0
  volume.connect(sound.destination)
  sound.onstatechange=playRecordedAudio
 }
 // A blocked resume may stay pending until the next trusted user gesture.
 // Never wait for it in the button handler, or let it alter the saved preference.
 if(sound.state!=='running')sound.resume().catch(()=>{})
 volume.gain.setTargetAtTime(1,sound.currentTime,.075)
 if(!loadingAudio){
  loadingAudio=Promise.all([loadSound('sea.mp3'),loadSound('plip.mp3')])
   .then(([sea,drop])=>{seaData=sea;plipData=drop;playRecordedAudio()})
   .catch(()=>{loadingAudio=null})
 }
 playRecordedAudio()
}
function initAudio(){
 if(pendingBirth!==S)pendingBirth=null
 const on=S.soundOn!==false
 if(audible!==on){audible=on;hud()}
 clearTimeout(silenceTimer)
 if(audible){startAudio();return}
 pendingBirth=null
 for(const node of splashes)node.stop()
 splashes.clear()
 if(!sound)return
 volume.gain.cancelScheduledValues(sound.currentTime)
 volume.gain.setTargetAtTime(0,sound.currentTime,.009)
 silenceTimer=setTimeout(()=>{
  if(!audible&&sound.state==='running')sound.suspend().catch(()=>{})
 },80)
}
function audioToggle(){
 S.soundOn=!audible
 save()
 initAudio()
}
function unlockAudio(event){
 if(!audible||!event.isTrusted||event.target.closest?.('[data-do="mute"]'))return
 if(sound?.state!=='running'||!loadingAudio)startAudio()
}
for(const gesture of ['pointerup','touchend','click','keydown']){
 document.addEventListener(gesture,unlockAudio,{capture:true,passive:true})
}

// Family indicators are drawn at the fish's depth, then annotated above the water tint.
let spotlightKey=null,spotlightUntil=0
function parentGlow(a,x,y,l){
 if(photo)return
 const e=S.egg, baby=!e&&a.key===spotlightKey
 if(!baby&&(!e||(a.key!==e.a&&a.key!==e.b)))return
 const fade=baby?clamp((spotlightUntil-performance.now())/900):1
 if(!fade)return
 c.save()
 c.globalAlpha*=fade*(.92+.07*sin(clock*2.2))
 c.translate(x,y)
 c.scale(max(l*.93,46*U),max(l*.59,39*U))
 c.globalCompositeOperation='screen'
 dot(0,0,1,rad(0,0,1,'#ffefada0',baby?'#83ffd496':'#ffab9387',baby?'#4dfad83c':'#ff86a740','#e9cf9e00'))
 c.restore()
}
const familyArt=(()=>{
 // Measure the real safe-area-aware HUD only after a resize or a change of controls.
 let bounds,previousHUD,previousToast,previousSize,previousPair,previousSlots=[]
 function safeArea(){
  const hud=document.getElementById('hud'),toast=document.getElementById('toast')
  const head=hud?.firstElementChild,notice=toast?.classList.contains('visible')?toast.textContent:''
  const size=W+'x'+H
  if(bounds&&head===previousHUD&&notice===previousToast&&size===previousSize)return bounds
  previousHUD=head;previousToast=notice;previousSize=size
  let left=9,right=W-9,top=8,bottom=H-8,blocks=[]
  if(hud&&!photo){
   const bar=hud.querySelector('.top')?.getBoundingClientRect(),nav=hud.querySelector('nav')?.getBoundingClientRect()
   if(bar?.height){
    left=max(left,bar.left-8);right=min(right,bar.right+8)
    top=max(top,bar.bottom+7)
   }
   if(nav?.height)bottom=nav.top-17
   for(const el of hud.querySelectorAll('.float,.camera,.guide,.guest-pill,.journal-button,.home-message'))blocks.push(el.getBoundingClientRect())
   if(notice)blocks.push(toast.getBoundingClientRect())
  }
  return bounds={left,right,top,bottom,blocks}
 }
 function glint(x,y,s,color){
  c.save();c.translate(x,y);c.scale(s,s)
  path('M0 -1 Q.12 -.16 .75 0 Q.12 .16 0 1 Q-.12 .16 -.75 0 Q-.12 -.16 0 -1Z',color)
  c.restore()
 }
 function heart(){
  path('M0 8.8C-2.5 7.4-10 2-10-3.1C-10-8.7-3.1-10.4 0-5.1C3.1-10.4 10-8.7 10-3.1C10 1.9 2.5 7.4 0 8.8Z',
   grad(0,-8,2,8,'#ffb09c','#ff687d','#ef3677'),'#ffe1d1',1.15)
  path('M-7.1-3.4Q-6.6-6.2-4.1-5.6',null,'#fff2e1',1.8)
  path('M1 5.9Q5.5 2.7 6.8 .4',null,'#ffb7b3',1.1)
 }
 function watch(){
  dot(0,0,8.3,grad(0,-8,0,8,'#ffe9a8','#f0a13d'))
  dot(0,0,6.6,grad(0,-7,0,7,'#fff3bc','#ffdb82'))
  path('M0-4.6V0L3.1 1.85',null,'#844321',1.85)
  dot(0,0,1.12,'#7c4327')
 }
 function egg(x,y,u){
  c.save()
  c.translate(x,y);c.scale(u,u)
  // A soft reflected glow, ripples and a slow current of translucent bubbles.
  dot(0,21,41,rad(0,21,41,'#042b40bf','#03223600'),10)
  dot(0,0,60,rad(0,0,60,'#fff298c7','#ffcd754e','#ffca6800'))
  for(let i=0;i<2;i++){
   const f=(clock*.29+i*.5)%1
   c.save();c.globalAlpha*=sin(f*Math.PI)*.8
   c.beginPath();c.ellipse(0,18,20+29*f,5+9*f,-.06,0,tau)
   stroke(grad(-42,0,42,0,'#9affed23','#c7ffe7','#ffefa8','#a6fff346'),1.5-f*.66)
   c.restore()
  }
  for(let i=0;i<8;i++){
   let f=(clock*(.157+i*.009)+.384*i)%1, bx=(i%2?1:-1)*(17+12*f+5*sin(i*12+4*f)),by=19-87*f
   let r=1.65+(i*3%5)*.58
   c.save();c.globalAlpha*=sin(Math.PI*f)
   dot(bx,by,r,rad(bx-r*.24,by-r*.25,r*1.46,'#a7fffa09','#85f5ff5c','#d1fffac6'))
   c.beginPath();c.arc(bx,by,r,-.4,5.55);stroke('#c2fff2bd',.7)
   dot(bx-.4*r,by-.52*r,.35*r,'#fffde8',.17*r,-.65)
   c.restore()
  }
  c.translate(0,1.8*sin(clock*1.32));c.rotate(-.12+.036*sin(clock*1.4))
  // Tapered, pearlescent shell with a wavy seam, hand-placed freckles and reflected water.
  const shell='M0-26 C10-26 20-7 20 4 C20 16 12 23 0 23 C-12 23-20 16-20 4 C-20-7-10-26 0-26Z'
  const clip=path(shell,rad(-7,-10,37,'#fffcda','#ffe4a7','#fcac82','#c7606b'))
  c.save();c.clip(clip)
  path('M-24 3 Q-17-3-10 2 T5 3 T23-2 V25 H-24Z',grad(0,0,3,24,'#ff8d73','#f66166','#ae4c71'))
  path('M-24 4 Q-17-2-10 3 T5 4 T23-1',null,'#ffedb5',2.5)
  path('M-22 10 Q-16 6-9 10 T6 11 T24 4 L24 27 H-21Z',grad(-12,9,8,23,'#8beac2','#3dbfac','#247b96'))
  for(const [dx,dy,r] of [[-11,-6,3],[-3,-13,1.8],[6,-8,3.7],[11,-14,1.2],[-4,-3,1.5],[13,-2,1.8],[-1,-21,1.1]]){
   dot(dx,dy,r,grad(dx,dy-r,dx,dy+r,'#f98d68','#ed6175'),r*1.12,.39)
  }
  for(let i=-2;i<=2;i++)dot(i*7,16-i*i,1.65,'#fff1bd')
  path('M-17 10Q2 27 19 4Q14 22 0 23Q-12 23-17 10','#ffc99739')
  path('M-14-4 C-14-11-8-21-3-21 C-10-15-10-8-14-4','#ffffedb3')
  dot(-11,-14,4.9,'#fffff5ce',2.3,-.97)
  dot(-15,-7,1.45,'#fffefa')
  c.restore()
  path(shell,null,grad(-13,-16,8,22,'#fffce6','#ffebac','#b5efde'),1.55)
  glint(16,-17,5.3+sin(clock*2),'#fff4c9')
  glint(-21,1,3.8+cos(clock*1.8),'#ccfff1')
  c.restore()
 }
 function obstruction(x,y,w,h,b,gap){
  return min(x+w-b.left,b.right-x+w,y+h-b.top,b.bottom-y+h)+gap
 }
 function chooseSlot(i,fish,peers,occupied,area,w,u){
  const h=15*u, old=previousSlots[i]
  let best,score=Infinity
  // Prefer the space above each fish. A small bias towards the previous position
  // prevents a label from switching sides whenever two fish swim past each other.
  function evaluate(x,y){
   x=clamp(x,area.left+w,area.right-w)
   y=clamp(y,area.top+h,area.bottom-h)
   const dy=y-fish.y
   let cost=abs(x-fish.x)*.81+abs(dy)+(abs(dy)<h?126:dy>0?105:0)
   if(old)cost+=min(32,Math.hypot(x-old.x,y-old.y)*.6)
   for(const b of occupied)cost+=max(0,obstruction(x,y,w,h,b,9))*1800
   for(const b of peers)cost+=max(0,min(w+b.w-abs(x-b.x),h+b.h-abs(y-b.y))+4)*21
   for(const b of hits)if(b.key>=0&&b.h<65*u)
    cost+=max(0,min(w+b.w*.72-abs(x-b.x),h+b.h*.77-abs(y-b.y)))*.92
   if(cost<score){score=cost;best={x,y}}
  }
  const rise=fish.h+24*u
  for(const sign of [-1,1]){
   evaluate(fish.x,fish.y+sign*rise)
   evaluate(fish.x+sign*(w+fish.w+12*u),fish.y)
   evaluate(fish.x+sign*w*.91,fish.y-rise)
   evaluate(fish.x+sign*w*.91,fish.y+rise)
  }
  // Occupied rectangles include the other marker, the egg and transient messages.
  // Consider their edges too, in case both fish gather in a narrow corner.
  for(const b of occupied){
   evaluate(fish.x,b.top-h-10)
   evaluate(fish.x,b.bottom+h+10)
   evaluate(b.left-w-10,fish.y-rise)
   evaluate(b.right+w+10,fish.y-rise)
  }
  return previousSlots[i]=best
 }
 function tag(fish,slot,w,u,text,baby){
  const {x,y}=slot
  c.save();c.translate(x,y);c.scale(u,u)
  const width=w/u, dx=(fish.x-x)/u, dy=(fish.y-y)/u
  const px=clamp(dx,-width+13,width-13),py=dy<0?-14:14
  // Point back to the fish even when the safe area forces an offset.
  if(abs(dy)>14){
   let ty=dy-Math.sign(dy)*(fish.h/u+1.5)
   if(abs(ty)>20&&Math.sign(ty)===Math.sign(dy)){
    c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px,(ty+py)*.5,dx,ty)
    stroke(baby?'#aeffe2a8':'#ffe0c3a9',1.45)
   }
  }
  const glass=grad(0,-15,0,14,'#15566bec','#06374aee','#06253aec')
  const arrow=py>0?6:-6
  const contour='M'+(-width+14)+' -14 H'+(width-14)+' A14 14 0 0 1 '+(width-14)+' 14 H'+(-width+14)+' A14 14 0 0 1 '+(-width+14)+' -14Z'
  c.save();c.translate(0,2.2);path(contour,'#00172e59');c.restore()
  path(contour,glass,'#bcfff6ad',1.15)
  if(abs(dy)>14){
   c.beginPath();c.moveTo(px-5,py);c.lineTo(px+clamp(dx-px,-3,3),py+arrow);c.lineTo(px+5,py)
   fill(py>0?'#082a3f':'#16576b');stroke('#bcfff6ad',1.05)
  }
  if(baby){
   glint(13-width,0,8.6,'#ffdf81');glint(20-width,-5,3.6,'#a7ffe0')
  }else{
   c.save();c.translate(15-width,0);heart();c.translate(23,0);watch();c.restore()
  }
  if(text){
   c.fillStyle=baby?'#b0ffe3':'#fff8de'
   c.textBaseline='middle';c.textAlign='center'
   c.fillText(text,baby?9:20,.25,width*2-(baby?34:57))
  }
  c.restore()
  hits.push({x,y,w:w+6,h:max(23,21*u),key:baby?fish.key:-1})
 }
 function draw(){
  const e=S.egg,baby=!e
  if(previousPair!==e){previousPair=e;previousSlots=[]}
  if(baby&&(spotlightKey==null||spotlightUntil<=performance.now())){
   spotlightKey=null;return
  }
  const u=clamp(U,.96,1.22)
  const area=safeArea(),occupied=area.blocks.slice()
  if(e&&!e.pending){
   const x=.5*W
   let y=clamp(H*.61,area.top+32*u,area.bottom-36*u)
   for(const b of occupied)if(obstruction(x,y,22*u,29*u,b,5)>0&&b.top>area.top+80*u)y=b.top-35*u
   egg(x,y,u)
   if(!photo){
    hits.push({x,y,w:30*u,h:32*u,key:-1})
    occupied.push({left:x-24*u,right:x+24*u,top:y-31*u,bottom:y+30*u})
   }
  }
  if(photo)return
  if(typeof guestObstacle==='function'){const b=guestObstacle();if(b)occupied.push(b)}
  const peers=(baby?[spotlightKey]:[e.a,e.b]).map(key=>hits.find(b=>b.key===key)).filter(Boolean)
  const secs=baby?0:max(0,Math.ceil((e.ready-Date.now())/1000))
  const time=floor(secs/60)+':'+String(secs%60).padStart(2,'0')
  const label=baby?L('赤ちゃん','Baby'):L('あと'+time,time+' left')
  c.save()
  c.font='650 12.5px system-ui,-apple-system,"Hiragino Sans","Yu Gothic",sans-serif'
  if(baby)c.globalAlpha*=clamp((spotlightUntil-performance.now())/900)
  for(let i=0;i<peers.length;i++){
   const p=peers[i],text=i?'':label
   let w=u*(text?(baby?34:57)+Math.ceil(c.measureText(text).width):52)/2
   let slot=chooseSlot(i,p,peers,occupied,area,w,u)
   occupied.push({left:slot.x-w,right:slot.x+w,top:slot.y-18*u,bottom:slot.y+18*u})
   if(baby){
    for(let j=0;j<3;j++){
     const a=(clock*.48+j*2.1)
     glint(p.x+cos(a)*(p.w+8*u),p.y+sin(a)*(p.h+6*u),u*(4.8+sin(clock*2+j)),'#ffeda9')
    }
   }
   tag(p,slot,w,u,text,baby)
  }
  c.restore()
 }
 return draw
})()
function drawMarks(){familyArt()}

const icons={
 sound:'M3 9v6h4l5 4V5L7 9H3m13 0q3 3 0 6m3-9q6 6 0 12',
 mute:'M3 9v6h4l5 4V5L7 9H3m13 1 5 5m0-5-5 5',
 settings:'M9.6 4.6 10.4 2h3.2l.8 2.6 2.3 1.3 2.5-.6 1.7 2.9-1.8 2V13.6l1.8 2-1.7 3-2.5-.6-2.3 1.3-.8 2.6h-3.2l-.8-2.6L7.3 18l-2.5.6-1.7-3 1.8-2v-3.4l-1.8-2 1.7-2.9 2.5.6ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0',
 photo:'M5 7h2l2-3h6l2 3h2q2.4 0 2.4 2.5v8Q21.4 20 19 20H5q-2.4 0-2.4-2.5v-8Q2.6 7 5 7ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 x:'M6 6l12 12M18 6 6 18',next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',check:'M4 12l5 5L20 6',
 temp:'M9.5 14V5a2.5 2.5 0 0 1 5 0v9a4.6 4.6 0 1 1-5 0ZM12 16V9m5-3h2m-2 4h2',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5',
 moon:'M20 15A9 9 0 1 1 10 3a9 9 0 0 0 10 12ZM17 3v5m-2.5-2.5h5',
 add:'M12 5v14m-7-7h14',book:'M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 bag:'M4 8h16l1 13H3ZM8 10V7a4 4 0 0 1 8 0v3',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 leaf:'M5 18Q-1 6 20 3q2 19-15 15ZM3 21 15 9',
 heart:'M12 21C-5 10 6 0 12 7 18 0 29 10 12 21Z',
 save:'M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5'
}
function icon(i,size=23){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[i]}"/></svg>`}
const art={
 guide:`<defs><radialGradient id="dewdrop" cx=".4" cy=".21" r=".79"><stop stop-color="#ccfff2"/><stop offset=".5" stop-color="#71ffd4"/><stop offset=".85" stop-color="#42e2bb"/><stop offset="1" stop-color="#15a995"/></radialGradient></defs>
 <ellipse cx="32" cy="55" rx="28" ry="5" fill="#082039" opacity=".45"/>
 <path d="M3 44C3 29 9 10 32 10S61 30 61 44Q61 56 47 55Q41 55 36 54Q31 58 23 55Q3 59 3 44Z" fill="url(#dewdrop)" stroke="#c5fff1" stroke-width="1.5"/>
 <path d="M12 28Q15 19 24 18" fill="none" stroke="white" stroke-width="4" opacity=".95"/><circle cx="29" cy="17" r="1.6" fill="white"/>
 <g fill="#054355"><ellipse cx="21" cy="35" rx="2.6" ry="3.65"/><ellipse cx="43" cy="35" rx="2.6" ry="3.65"/></g>
 <g fill="#ff9da2"><ellipse cx="15.7" cy="41" rx="4.4" ry="2.6"/><ellipse cx="48.3" cy="41" rx="4.4" ry="2.6"/></g>
 <path d="M28 39q4 6 8 0" stroke="#054355" stroke-width="2" fill="none"/>`,
 book:`<path fill="#55bcce" stroke="#a3faff" stroke-width="2" d="M4 15Q18 10 32 18Q46 10 60 15V55Q46 50 32 57Q18 50 4 55Z"/><path fill="#f7e5bc" d="M7 10Q20 7 32 15L57 10V50L32 54L7 50Z"/><path fill="#fff8d9" d="M32 15Q46 6 57 9V47Q44 45 32 51Z"/><path stroke="#c68b60" stroke-width="2" d="M32 16V51"/><path fill="#ff7851" d="M14 8L21 8V25L17 21L14 25Z"/><g fill="none" stroke="#be9f78" stroke-width="2.4"><path d="M12 32l13 2M12 39l13 2M38 40l13-2"/></g><path fill="#1886a2" d="M36 26Q42 17 49 24L54 20V30L49 27Q43 34 36 26Z"/><circle cx="40" cy="25.5" r="1.15" fill="#fff"/>`,
 water:`<path d="M31 5C23 17 10 29 10 40A21 20 0 0 0 52 40C52 28 41 18 31 5Z" stroke="#b9ffff" stroke-width="2.3" fill="#48c5ff"/><path d="M12 40Q19 35 31 40T50 39C50 64 13 65 12 40Z" fill="#268add"/><path d="M20 36q0-5 7-12" stroke="white" stroke-width="5" fill="none"/><path d="m49 5 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#fff1ab"/><circle cx="9" cy="17" r="5" fill="#8bfeed"/>`,
 feed:`<g transform="rotate(14 32 32)"><path d="M15 17H49V23Q54 26 54 31V50Q54 58 45 58H19Q10 58 10 50V31Q10 26 15 23Z" fill="#fff7dc" stroke="#76351d" stroke-width="2.2"/><rect x="12" y="6" width="40" height="13" rx="5" fill="#ff8f40" stroke="#783927" stroke-width="2"/><path fill="#ffcf5a" d="M11 32H53V51H11Z"/><path d="M19 41Q27 31 39 39L46 34V47L39 43Q27 52 19 41" fill="#e96428"/><circle cx="25" cy="40" r="1.6" fill="#fff4cf"/><path d="M18 11h18M17 29l3-3" stroke="#fff6c3" stroke-width="3"/></g>`,
 pair:`<path fill="#ffd0b9" stroke="#fff5e1" stroke-width="2" d="M23 24C8 11 2 39 6 49S39 63 36 43Z"/><path fill="#fff4d3" stroke="#fff" stroke-width="2" d="M46 21C34 19 21 43 30 54S66 60 59 40Q52 22 46 21"/><g fill="#f88886"><circle cx="15" cy="46" r="5"/><circle cx="22" cy="34" r="3"/><circle cx="39" cy="48" r="4"/><circle cx="49" cy="36" r="5"/></g><path d="M32 30C2 11 21 -3 32 10C43 -3 62 11 32 30Z" fill="#ff6591" stroke="#ffb5c3" stroke-width="2"/><path d="M23 13q0-3 4-3" stroke="white" stroke-width="3" fill="none"/>`,
 decor:`<path d="M33 53Q3 49 7 15Q30 17 33 53" fill="#6ac151"/><path d="M29 54Q9 17 41 4Q49 29 29 54" fill="#c2ec6e"/><path d="M31 53Q33 19 59 21Q55 49 31 53" fill="#5fda94"/><path d="M18 52Q30 41 36 15M27 47L14 25M31 49L51 28" fill="none" stroke="#298765" stroke-width="2.8"/><path fill="#8c9ba9" d="M5 46L18 37L33 43L41 55H3Z"/><path fill="#bcced2" d="M32 55L38 40L54 35L62 55Z"/><path d="M3 55Q32 48 61 54Q54 62 6 59Z" fill="#f8ce87"/>`,
 goals:`<rect x="11" y="10" width="43" height="50" rx="7" fill="#dd9050"/><rect x="15" y="14" width="35" height="41" rx="4" fill="#fff0c7"/><path d="M21 29H44M21 36H40M21 44H35" stroke="#b58959" stroke-width="3"/><rect x="22" y="6" width="21" height="12" rx="5" fill="#72dacf" stroke="#218b98" stroke-width="2.4"/><path d="M48 32L52 40L61 42L55 49L56 58L48 54L39 58L40 49L34 42L44 40Z" fill="#ffd346" stroke="#ed8e34" stroke-width="2"/>`
}
const picture=(key,n=36)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 64 64" stroke-linejoin="round" stroke-linecap="round">${art[key]}</svg>`

const $=id=>document.getElementById(id)
let view='',back='',tab=0,page=0,query='',choice=[],editing=-1,photo=false,priorFocus,imported,toastTimer
const T=()=>L(['朝','昼','夕方','夜'],['Dawn','Day','Dusk','Night']),Y=()=>L(['春','夏','秋','冬'],['Spring','Summer','Autumn','Winter'])
const action=(k,text,cl='minor',extra='')=>`<button data-do="${k}" class="${cl}" ${extra}>${text}</button>`
const tool=(k,i,title,cl='glass')=>action(k,icon(i),cl,`title="${title}" aria-label="${title}"`)
const seasonLabel=()=>L(Y()[season]+'の'+T()[phase],Y()[season]+' · '+T()[phase])
const hint=()=>L([S.auto?'お世話はおまかせ。タップでえさやり！':'タップでえさをあげよう！','生きものをタップ！','「配合」でほしい子を選ぼう'],[S.auto?'Care is automatic. Tap to feed!':'Tap the water to feed your fish','Tap a creature to meet it','Choose a baby in Breed'])[S.step]
function hud(){
 document.documentElement.lang=LANG[S.lang];document.title=L('生きものアクアリウム','Living Aquarium')
 let el=$('hud');el.className=photo?'photo':''
 if(photo){el.innerHTML=`<div class="pill shot">${action('snap',icon('photo')+L('写真を保存','Save photo'),'primary')}${tool('exitphoto','x',L('水槽に戻る','Return to tank'),'square')}</div>`;return}
 const nav=[['book','book','図鑑','Guide'],['env','water','環境','Water'],['feed','feed','えさ','Feed'],['breed','pair','配合','Breed'],['decor','decor','模様替え','Decor']]
 let saying=S.watch&&!S.allOpen&&!S.egg?(canVisit(S.watch.id)?L('水槽の端を見てみてね','Watch the edge of the tank'):L('水槽のヒントを見よう','Check the water clue')):hint()|| (S.egg?S.egg.pending?L('ペアが仲良くなっているよ','Your pair is bonding'):L('卵を見に行こう','Check on the egg'):S.lastBorn!=null?L('新しい子が生まれたよ！','Your baby fish has hatched!'):'')
 el.innerHTML=`<div class="top">${action('calendar',`<span>${icon(phase==3?'moon':'sun',21)}${seasonLabel()}</span><i></i><span class="deg">${icon('temp',19)}${S.temp}°C</span>`,'glass status')}<div class="tools">${tool('mute',audible?'sound':'mute',audible?L('音を消す','Mute sound'):L('水の音を出す','Play water sounds'))}${tool('settings','settings',L('設定','Settings'))}</div></div>
 ${action('goals',picture('goals',33)+L('お願い','Goals'),'float')}
 ${journalButton()}
 ${guestNotice()}
 ${showMessage()}
 ${action('hint',picture('guide',59)+(saying?`<span class="speech">${saying}${icon('next',15)}</span>`:''),'guide','aria-label="'+(saying||L('ミントの案内','Mint’s tips'))+'"')}
 ${tool('photo','photo',L('写真モード','Photo mode'),'glass camera')}
 <nav>${nav.map(([k,i,j,e])=>action(k,'<b>'+picture(i,k=='feed'?43:37)+'</b>'+L(j,e),k)).join('')}</nav>`
 if(message?.pet)thumbnails()
}
function toast(m){
 $('toast').textContent=m;$('toast').className='visible';clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>$('toast').className='',2650)
}
function panel(title,contents,peek=false,goBack=false,keep=false){
 let y=keep?document.querySelector('.scroll')?.scrollTop:0
 if($('overlay').hidden)priorFocus=document.activeElement
 $('overlay').dataset.view=view; $('overlay').hidden=false;$('overlay').className=peek?(view=='edit'?'peek editing':view=='env'?'peek waterEdit':'peek'):''
 clearTimeout(toastTimer);$('toast').className=''
 $('unlockNotice')?.remove();$('hud').inert=true;canvas.inert=true
 $('panel').innerHTML=`<div class="bar">${goBack?tool('back','prev',L('戻る','Back'),'square'):''}<h2 id="heading">${title}</h2>${tool('close','x',L('閉じる','Close'),'square')}</div><div class="scroll"><div class="stack">${contents}</div></div>`
 document.querySelector('.scroll').scrollTop=y||0
 document.querySelector('[data-do=close]').focus({preventScroll:true})
 thumbnails()
}
function close(){
 if(view==='birth'){S.birth=null;S.lastBorn=null}
 $('overlay').hidden=true;$('panel').innerHTML='';view='';back='';$('hud').inert=false;canvas.inert=false;imported=null
 hud();record();save();showUnlock();if(priorFocus?.dataset.do)document.querySelector('#hud [data-do="'+priorFocus.dataset.do+'"]')?.focus({preventScroll:true})
}
function tabs(names,k='tab',ix=tab,cls='tabs'){return '<div class="'+cls+'">'+names.map((s,i)=>action(k+'-'+i,s,ix==i?'selected':'','aria-pressed="'+(ix==i)+'"')).join('')+'</div>'}
const pages=(n)=>n<=1?'':`<div class="pager">${tool('page-'+((page+n-1)%n),'prev',L('前のページ','Previous page'),'square')}<b>${page+1} / ${n}</b>${tool('page-'+((page+1)%n),'next',L('次のページ','Next page'),'square')}</div>`
let previews=[]
function thumb(o,big=false){
 let i=previews.push(o)-1
 return '<canvas data-thumb="'+i+'" width="'+(big?600:224)+'" height="'+(big?300:144)+'"></canvas>'
}
function thumbnails(){
 const old=c
 for(let el of document.querySelectorAll('[data-thumb]')){
  let o=previews[+el.dataset.thumb];if(!o)continue
  el.removeAttribute('data-thumb')
  c=el.getContext('2d');c.lineCap=c.lineJoin='round';let w=el.width,h=el.height
  c.translate(w*.5,h*.5)
  if(o.group=='plant')plant(0,h*.44,h*.86,o,o.id+1)
  else if(o.r){let k=min(h*.8,w*.72/o.r)/o.size;decoration(o,0,h*.37,k,o.id+5)}
  else{let z=min(w*.0088,h/(o.shape=='angel'?115:o.group=='fish'?74:114));c.scale(z,z);showCreature(o,.47)}
 }
 c=old;previews=[]
}
function card(k,o,selected=false,caption='',badge=''){
 return action(k,thumb(o)+(caption||name(o))+(badge?'<i>'+badge+'</i>':''),'card'+(selected?' active':''))
}
function start(v){onlyClues=false;view=v;tab=page=0;query='';back='';choice=[];render()}
function render(keep=false){
 switch(view){
 case 'journal':openJournal(false);break
 case 'book':book(keep);break
 case 'env':env(keep);break
 case 'decor':decor(keep);break
 case 'goals':objectives();break
 case 'settings':settings(keep);break
 case 'breed':breed(keep);break
 }
}
const habits={school:['群れで泳ぐ','Schools together'],bottom:['底でひと休み','Bottom dweller'],hide:['水草に隠れる','Likes cover'],cruise:['ゆったり遊泳','Gentle cruiser'],dart:['すばやく泳ぐ','Quick swimmer'],float:['ふわふわ漂う','Slow drifter'],surface:['水面が好き','Surface swimmer'],night:['夜に活発','Nocturnal'],sway:['流れに揺れる','Sways with the current'],drift:['水に漂う','Drifts on the water'],still:['静かに根づく','Grows in place']}
function detail(id,key=null){
 if(!known(id)&&key==null){cluePage(id);return}
 meet(id)
 back=view=='book'?'book':'';view='detail'
 let pet=key!=null?resident(key):null,s=pet?specimen(pet):db[id],active=pet&&S.tank.includes(pet)
 once('read'+id,'read',s.group)
 if(S.step===1)S.step++
 if(S.lastBorn===key)S.lastBorn=null
 save()
 let info=`<div class="hero">${thumb(s,true)}</div>
 <div class="center detail"><small>No. ${String(id+1).padStart(3,'0')} ・ ${L(s.en,s.ja)}</small><h3>${label(s)}${pet?.gene?' <span class="chip">'+L('子ども','Offspring')+'</span>':''}</h3></div>
 <div class="strip">${[icon('temp',16)+' '+s.temp+'°C',icon('sun',16)+' '+s.light+'%',L(...habits[s.habit])].map(v=>'<span class="tag">'+v+'</span>').join('')}</div>
 <p>${desc(s)}</p>
 <div class="split"><small>${L('好きな水温と光はゲーム内の目安です。','Preferred conditions are for this game only.')}</small></div>`
 if(pet?.gene)info+='<p>'+L('受け継いだ体型','Inherited shape')+' · '+name(db[id])+'</p>'
 if(pet)info+=action('fav-'+key,(pet.fav?'★ ':'☆ ')+L(pet.fav?'お気に入りを外す':'お気に入りにする',pet.fav?'Remove from favorites':'Add to favorites'),'minor fav-toggle','aria-pressed="'+!!pet.fav+'"')
 info+=pet?`<div class="row">${action(active?'rest-'+key:'wake-'+key,active?L('控えに移す','Move to reserve'):L('水槽に戻す','Bring back'),'minor flex')}${action('book',L('図鑑を開く','Open guide'),'primary flex')}</div>`:action('add-'+id,icon('add',20)+L('水槽に迎える','Add to tank'),'primary')
 panel(L('図鑑のページ','Guide entry'),info,false,!!back)
}
function slider(k,label,val,lo,hi,step,unit){return `<label class="slider"><span>${label}</span><input aria-label="${label.replace(/<[^>]+>/g,'')}" type="range" id="${k}" min="${lo}" max="${hi}" step="${step}" value="${val}"><output id="out${k}">${val}${unit}</output></label>`}
function meters(){
 let e=S.eco
 return [L('酸素','Oxygen'),L('透明度','Clarity'),L('活発さ','Activity')].map((n,i)=>'<small>'+n+' <b class="stat">'+round(e[['oxygen','clarity','activity'][i]])+'</b></small>').join('')
}
function waterTip(){
 if(S.allOpen||S.met.length===300)return ''
 if(S.guest)return L('遊びに来た子がいるよ！','A visitor is here!')
 if(S.watch)return canVisit(S.watch.id)?L('この水槽なら会えそうだよ','Your visitor will be here soon'):L('待っている子のヒントを確認','Check your visitor’s clue')
 return guestIds.some(i=>!known(i)&&canVisit(i))?L('この水槽が好きな子がいるよ','A new friend likes this tank'):L('遊びに来る子のヒントを探そう','Find a clue for your next visitor')
}
function waterLink(){
 if(S.allOpen||!waterTip())return ''
 return action('watertip','<span id="waterLink">'+waterTip()+'</span>'+icon('next',16),'free waterlink')
}
function env(keep){
 panel(L('水槽の環境','Water & light'),`
 ${tabs(L(['水温・光・水草','季節・時間帯'],['Water & plants','Season & time']))}
 ${!tab?`<div>${slider('temp',icon('temp',19)+L('水温','Temp'),S.temp,16,32,1,'°C')}${slider('light',icon('sun',19)+L('光','Light'),S.light,0,100,5,'%')}${slider('green',icon('leaf',19)+L('水草','Plants'),S.green,0,100,5,'%')}</div>
 ${waterMode()}<div class="split info" id="meters">${meters()}</div>${waterLink()}`:`
 <h4>${L('季節','Season')}</h4>${tabs([L('自動','Auto'),...Y()],'season',S.season+1,'choices')}
 <h4>${L('時間帯','Time of day')}</h4>${tabs([L('自動','Auto'),...T()],'phase',S.phase+1,'choices')}
 <small>${L('自動では端末の日時に合わせて変わります。どの環境でも仲間はずっと元気です。','Auto follows your device clock. Your residents are safe in every setting.')}</small>`}`,true,false,keep)
}
function goalText(g){
 const match=g.key.match(/^(?:read|add)([0-9]+)$/)
 if(match&&!known(+match[1]))return L('この子に出会うと、詳しい内容が読めるよ。','Meet this friend to reveal the details.')
 return desc(g)
}
function objectives(){
 record()
 let list=tab?ach:quests,n=list.filter(done).length
 let arr=[...list].sort((a,b)=>+done(a)-done(b))
 panel(L('お願いと実績','Goals'),tabs(L(['お願い','実績'],['Requests','Achievements']))+`
 <div class="split"><b class="good">${n} / 100 ${L('達成','complete')}</b>${pages(10)}</div><small>${L('期限はありません。おまかせ中は留守の時間も数えます。','No deadlines. Time away counts with automatic care.')}</small>
 ${arr.slice(page*10,page*10+10).map(g=>`<div class="info goal ${done(g)?'done':''}"><div class="flex"><h4>${name(g)}</h4><p>${goalText(g)}</p>${g.n>1?`<div class="progress"><i style="width:${min(100,(S.stats[g.key]||0)*100/g.n)}%"></i></div>`:''}</div><b class="good small">${done(g)?icon('check'):g.n>1?(S.stats[g.key]||0)+'/'+g.n:''}</b></div>`).join('')}${pages(10)}`)
}
function bornIn(e){return max(0,Math.ceil(((e.pending?e.bond:e.ready)-Date.now())/1000))}
function countdown(e){
 let total=max(0,Math.ceil((e.ready-Date.now())/1000))
 return L('誕生まで あと','Hatches in ')+floor(total/60)+':'+String(total%60).padStart(2,'0')
}
function parentCards(parents){
 return '<div class="parents">'+parents.map(o=>{
  let pet=specimen(o)
  return '<div class="parent">'+thumb(pet)+'<b>'+label(pet)+'</b>'+
   (S.tank.includes(o)?'':'<span>'+L(o.key===null?'お迎え':'控えから',o.key===null?'New':'Reserve')+'</span>')+'</div>'
 }).join('<em>'+icon('heart',23)+'</em>')+'</div>'
}
const childTitle=s=>'<h3 class="childname">'+(s.rare>=0?'<span class="rarity">✦ '+L('レア','Rare')+'</span>':'')+(known(s.id)||s.rare>=0?label(s):L('新しい子','New friend')+' · '+String(s.id+1).padStart(3,'0'))+'</h3>'
function showcase(child,celebrate=false){
 let s=specimen(child),bursts=celebrate?'<div class="bursts" aria-hidden="true">'+Array.from({length:22},(_,i)=>'<i style="--x:'+round(sin(i*2.4)*122)+'px;--y:'+round(cos(i*2.4)*83)+'px;--d:'+(i%9)*.1+'s;--sz:'+(4+(i*7)%11)+'px"></i>').join('')+'<em></em><em></em></div>':''
 return '<div class="childstage">'+bursts+thumb(s,true)+'</div>'+childTitle(s)
}
function wishes(){
 const owned=new Set(),rareOwned=new Set()
 for(let fish of [...S.tank,...S.rest]){
  if(fish.gene?.rare>=0)rareOwned.add(180+fish.gene.rare)
  else if(fish.id<180)owned.add(fish.id)
 }
 const newFish=Array.from({length:180},(_,i)=>i).filter(g=>childReady(g)&&!owned.has(g)).sort((a,b)=>Number(known(a))-Number(known(b)))
 const rare=recipes.map((_,i)=>180+i).filter(childReady),all=[]
 const freshRare=rare.filter(g=>!rareOwned.has(g))
 for(let i=0;i<max(newFish.length,freshRare.length);i++){
  if(newFish[i]!==undefined)all.push(newFish[i])
  if(freshRare[i]!==undefined)all.push(freshRare[i])
 }
 let list=tab===1?rare:tab===2?[...rare,...db.slice(0,180).map(s=>s.id).filter(childReady)]:all
 let filter=query.toLowerCase().trim()
 if(filter)list=list.filter(g=>g<180?guideMatch(db[g],known(g)?'met':'hint',filter):recipes[g-180].slice(2,4).join(' ').toLowerCase().includes(filter))
 let total=Math.ceil(list.length/8)
 page=min(page,max(0,total-1))
 let info=action('free',L('自由に組み合わせる','Choose your own pair')+icon('next',14),'free')
 let html='<div class="split">'+info+pages(total)+'</div><div class="wishgrid">'
 for(let g of list.slice(page*8,page*8+8)){
  let fish=specimen(wish(g).child),ownedAlready=owned.has(g)||rareOwned.has(g)
  html+=action('wish-'+g,(g>=180?'<span class="rarity">✦ '+L('レア','Rare')+'</span>':'')+(ownedAlready?'<i>'+icon('check',17)+'</i>':'')+thumb(fish)+'<b>'+(g<180&&!known(g)?L('新しい子','New friend')+' · '+String(g+1).padStart(3,'0'):label(fish))+'</b>'+(g<180&&!known(g)?'<span class="tipbreed">'+(routeIds(g).every(id=>S.tank.some(o=>o.id===id))?L('親がそろったよ','Both parents here'):L('親を迎えて会えるよ','Bring in parents'))+'</span>':''),'wishcard'+(g>=180?' special':''))
 }
 html+='</div>'
 if(!list.length)html+='<p class="center">'+(query?L('別の名前でも探してみてね。','Try another name.'):L('新しい仲間に会うと、次の組み合わせが見つかるよ。','Meet more friends to find new pairs.'))+'</p>'
 $('wishes').innerHTML=html+pages(total);thumbnails()
}
function preview(g){
 if(!childReady(g))return
 view='preview';back='breed'
 let {parents,child,missing}=wish(g)
 let moving=parents.filter(o=>!S.tank.includes(o)).length
 let displaced=max(0,S.tank.length+moving-40)
 let note=displaced>S.tank.filter(o=>!o.fav&&!parents.includes(o)).length?L('お気に入りはそのまま。控えの親も配合に参加できるよ。','Parents can visit from reserve. Your favorites will stay in place.'):displaced?L('空きを作るため、今の仲間'+displaced+'匹を控えに移します。','To make room, '+displaced+' current resident'+(displaced===1?' moves':'s move')+' to reserve.'):moving>missing?L('控えにいる親も水槽に戻ります。','Parents in reserve will join the tank.'):''
 panel(L('この2匹で生まれるよ','Meet the parents'),parentCards(parents)+'<div class="downmark">'+icon('next',19)+'</div>'+showcase(child)+(note?'<small class="center">'+note+'</small>':'')+
  action('begin-'+g,icon('heart',20)+(missing||moving?L('親を迎えて配合する','Bring in parents & breed'):L('この2匹で配合する','Breed this pair')),'primary confirm'),false,true)
}
function free(keep=false){
 view='free';back='breed'
 let list=S.tank.filter(o=>o.id<180)
 let html=choice.length===2?showcase(inherit(...choice))+action('pair',L('この2匹で配合する','Breed this pair'),'primary confirm'):'<p class="center">'+L('水槽から魚を2匹選んでね。','Pick two fish from your tank.')+'　'+choice.length+' / 2</p>'
 html+='<div class="cards">'+list.map(o=>card('pick-'+o.key,specimen(o),choice.includes(o.key),label(specimen(o)),choice.includes(o.key)?icon('check',17):'')).join('')+'</div>'
 if(list.length<2)html+=action('book',L('図鑑から魚を迎える','Add fish from the guide'))
 panel(L('自由に組み合わせる','Choose your own pair'),html,false,true,keep)
}
function breed(keep){
 let e=S.egg
 if(e){
  panel(e.pending?L('仲良くなっているよ','Getting closer'):L('卵が育っているよ','Growing inside the egg'),
   '<div class="clockline" id="counter">'+countdown(e)+'</div>'+parentCards([resident(e.a),resident(e.b)])+'<div class="downmark">'+icon('next',19)+'</div>'+showcase(expected(e))+
   '<small class="center">'+(e.pending?L('えさをあげると、少し早く卵が生まれるよ。','Feed your fish to help the egg arrive sooner.'):L('閉じている間も育つよ。','The egg keeps growing while you’re away.'))+'</small>',false,false,keep)
  return
 }
 let last=S.lastBorn!=null?resident(S.lastBorn):null
 panel(L('ほしい子を選ぼう','Choose a baby fish'),
  tabs(L(['まだいない子','レア','すべて'],['New to you','Rare','All']))+
  '<div class="finder">'+icon('search',18)+'<input id="want" type="search" autocomplete="off" aria-label="'+L('ほしい子の名前','Baby fish name')+'" placeholder="'+L('出会った名前・親の名前','Name or parent')+'"></div>'+
  '<div id="wishes"></div>'+(last?action('baby-'+last.key,L('前に生まれた子','Last baby')+' · '+label(specimen(last))):''))
 $('want').value=query;wishes()
}
function announce(){
 if(!S.birth||view==='birth'||document.hidden)return
 let b=S.birth,pet=resident(b.key)
 if(!pet)return
 happyUntil=performance.now()+4600;wakeTank()
 view='birth';photo=false;back='';imported=null;clearTimeout(toastTimer);$('toast').className=''
 panel(L('新しい子が生まれました！','A new baby has hatched!'),
   showcase(pet,true)+discoveryNote()+'<div class="familyline">'+L('親の2匹','Parents')+'</div>'+parentCards([resident(b.a),resident(b.b)])+
   (S.rest.includes(pet)?'<small class="center">'+L('満員なので控えにいます。「水槽で見る」で、お気に入り以外の仲間と交代できます。','Your baby is in reserve. See in tank swaps with a non-favorite if possible.')+'</small>':'')+
   '<div class="birthbuttons">'+action('see',icon('heart',17)+L('水槽で見る','See in tank'),'primary')+action('study',icon('book',17)+L('図鑑で見る','Open guide'),'minor')+'</div>')
 birthSound()
}
function acknowledge(tank){
 const k=S.birth?.key
 if(k==null)return
 S.birth=null;S.lastBorn=null
 let pet=resident(k)
 if(!tank){save();detail(pet.id,k);return}
 if(!moveHere(pet)){save();detail(pet.id,k);toast(L('お気に入りを守るため、控えで待っています','Your favorites are safe. The baby is in reserve.'));return}
 spawn()
 spotlightKey=k;spotlightUntil=performance.now()+10000
 close()
}
function edit(i){
 view='edit';back='decor';editing=i
 let o=S.items[i]
 panel(name(items[o.id]),`<div>${slider('x',L('左右','Across'),round(o.x*100),5,95,1,'%')}${slider('y',L('前後','Depth'),round(100*(o.y+.2)),0,29,1,'')}${slider('k',L('大きさ','Scale'),round(o.k*100),50,155,5,'%')}</div><div class="row">${action('remove',L('片付ける','Put away'),'minor flex')}${action('close',L('できあがり','Done'),'primary flex')}</div>`,true,true)
}
function settings(keep){
 panel(L('設定','Settings'),`
 ${homeSettings()}
 <div class="info"><div class="split"><b>${L('全部開放モード','Unlock everything')}</b>${action('allopen',S.allOpen?L('オン','On'):L('オフ','Off'),(S.allOpen?'primary':'minor')+' modeToggle','role="switch" aria-checked="'+S.allOpen+'"')}</div>
 <small>${L('図鑑・背景・飾りをすべて使えます。オフに戻しても、出会いや使ったものは残ります。','Browse the full guide and use every scene and decoration. Keep your discoveries and anything you use when you switch back.')}</small></div>
 <div class="split"><b>Language</b>${tabs(['日本語','English'],'lang',S.lang,'choices')}</div>
 <h4>${L('画質','Graphics')}</h4>${tabs(L(['低','中','高'],['Low','Medium','High']),'quality',S.quality,'choices')}
 <small>${L('端末の「動きを減らす」設定に対応しています。','Follows the reduced motion setting on your device.')}</small>
 <div class="split"><b>${L('水の環境音','Water sounds')}</b>${action('mute',icon(audible?'sound':'mute',20)+(audible?L('オン','On'):L('オフ','Off')))}</div>
 <small class="soundcredit">Gentle Waves - Quiet Beach 2 · Andrew Holman (amholma) · Freesound 376796 · CC0 1.0 · ${L('編集済み','Edited')}</small>
 <div class="info stack"><h4>${L('データ引き継ぎ','Transfer your save')}</h4><p>${storageOK?L('この端末に自動保存します。機種変更の前にコードを控えてください。','Saved on this device. Keep a copy of your code before changing devices.'):L('このブラウザでは保存できません。終了前にコードを控えてください。','Storage unavailable. Export your code before leaving.')}</p>
 <div class="grid2">${action('export',L('書き出し','Export'))}${action('import',L('読み込み','Import'))}</div></div>
 ${action('tutorial',picture('guide',31)+L('ミントの案内をもう一度','Replay Mint’s tips'))}
 <div class="split"><small>${L('生きものアクアリウム','Living Aquarium')}　1.7</small>
 <a class="square" title="Free App Store" aria-label="Free App Store" href="https://skc-s.github.io/Free-App-Store/" rel="noopener noreferrer" target="_blank">${icon('bag',20)}</a></div>`,false,false,keep)
}
function transfer(write){
 back='settings';view='transfer'
 panel(write?L('コードを書き出す','Export save'):L('コードを読み込む','Import save'),`
 <p>${write?L('このコードを全部コピーして、大切に保管してください。','Copy the entire code and keep it somewhere safe.'):L('別の端末で書き出したコードを貼り付けてください。','Paste a code exported on your other device.')}</p>
 <textarea id="code" aria-label="${L('引き継ぎコード','Save code')}" spellcheck="false" ${write?'readonly':''}></textarea>
 ${write?action('copy',L('コピーする','Copy code'),'primary'):action('verify',L('コードを確認','Check code'),'primary')}`,false,true)
 if(write)$('code').value=encodeSave()
}

// Only names that the player has actually seen are searchable in discovery mode.
function guideMatch(o,state,q){
 if(state==='unknown')return false
 let text=state==='met'?[o.ja,o.en,label(o)]:[guideHint(o.id,0),guideHint(o.id,1),guestIds.includes(o.id)?'来訪 遊びに 来る visit':'配合 breed']
 return text.some(s=>s.toLowerCase().includes(q))
}
function book(keep){
 let title=L('生きもの図鑑','Field guide')+' <span class="chip">'+S.met.length+' / 300</span>'
 panel(title,`${tabs(L(['魚','水草','エビ・貝など','水槽の仲間'],['Fish','Plants','Others','Residents']))}
 <div class="discoverbar"><div class="finder">${icon('search',18)}<input id="query" type="search" autocomplete="off" placeholder="${L('出会った名前・ヒント','Names or clues')}" aria-label="${L('図鑑を検索','Search the guide')}"></div>${action('cluefilter',icon('sun',16)+L('ヒント','Clues'),'minor'+(onlyClues?' on':'')+' showclues','aria-pressed="'+onlyClues+'"')}</div>
 <div id="list" class="stack"></div>
 <div class="albumfoot">${S.allOpen?L('全部開放モード','Everything unlocked'):L('出会った生きもの ','Met ')+S.met.length+' / 300'}${action('rarebook','✦ '+L('レアな姿','Rare forms')+'　'+S.rarePages.length+' / 8','free')}</div>`,false,false,keep)
 $('query').value=query;bookList()
}
let onlyClues=false
function closedCard(o,state){
 const hinted=state==='hint'
 let badge=hinted?(guestIds.includes(o.id)?L('遊びに来る','Visitor'):L('配合','Breed')):''
 if(S.guest?.id===o.id)badge=L('来ているよ','Here now')
 return action('read-'+o.id,thumb(o)+'<b>'+L('？？？','???')+'</b>'+(badge?'<span class="ribbonhint">'+badge+'</span>':''),'card veil '+(hinted?'hinted':'hiddenfish'))
}
function bookList(){
 let filter=query.toLowerCase().trim(),seen=clues(),state=o=>guideState(o.id,seen)
 let arr=tab===3?[...S.tank,...S.rest].filter(o=>guideMatch(specimen(o),'met',filter)):
  db.filter(o=>(filter||o.group===['fish','plant','other'][tab])&&(!onlyClues||state(o)==='hint')&&(!filter||guideMatch(o,state(o),filter)))
 if(onlyClues)arr.sort((a,b)=>Number(guestIds.includes(b.id))-Number(guestIds.includes(a.id)))
 let p=Math.ceil(arr.length/12);page=min(page,max(0,p-1))
 const sub=tab===3?L('水槽','Tank')+' '+S.tank.length+'/40 ・ '+L('控え','Reserve')+' '+S.rest.length:onlyClues?L('会い方を見てみよう','How to meet them'):L('出会った数','Met')+' '+S.met.length+' / 300'
 $('list').innerHTML=`<div class="split"><small>${sub}</small>${pages(p)}</div>
 <div class="cards">${arr.slice(page*12,page*12+12).map(o=>tab===3?card('resident-'+o.key,specimen(o),false,(o.fav?'★ ':'')+label(specimen(o))+(S.rest.includes(o)?L('（控え）',' (resting)'):''))
  :state(o)==='met'?card('read-'+o.id,o,false,'',S.stats['read'+o.id]?icon('check',16):''):closedCard(o,state(o))).join('')}</div>
 ${!arr.length?'<p class="center">'+(onlyClues&&!filter?L('この仲間のヒントは今のところないよ。','No clues in this group just yet.'):L('出会った名前やヒントの言葉で探してみてね。','Try a name you’ve discovered or a word from a clue.'))+'</p>':''}`
 thumbnails()
}
function cluePage(id){
 let level=guideState(id)
 back='book';view='clue'
 const visitor=guestIds.includes(id),next=S.guest,here=next?.id===id
 const opening=here?L('水槽に遊びに来ているよ！','Your visitor is here!'):level==='hint'?guideHint(id):
    L('まだ出会っていない子だよ。水槽の仲間が増えると、新しいヒントが見つかるよ。','A new face to discover. More friends bring new clues.')
 let text='',button=''
 if(here)button=action('guest',L('会いに行く','Say hello'),'primary')
 else if(level==='hint'){
  if(visitor){
   if(next){
    text=L('今は別の子が遊びに来ているよ。先にあいさつしよう。','Another visitor is here. Say hello to them first.')
    button=action('guest',L('遊びに来た子を見る','Meet your visitor'),'primary')
   }else{
    let ready=canVisit(id)
    const r=conditions[id]
    text=ready?L('今の水槽がぴったり！ この子が来るのを待ってみよう。','The tank is just right. Watch for this visitor.'):
      L('この子の好みに合わせて水槽を整えるよ。','We’ll adjust the tank to suit this visitor.')+
      (r.time>=0||r.season>=0?L('季節や時間の設定は「環境」で自動に戻せるよ。',' Restore Auto in Water when you like.'):'')+
      (r.item&&!S.items.length?L('飾りに「若葉の茂み」を置くよ。',' We’ll add Fresh Shoots.'):'')
    button=action('watch-'+id,icon('sun',18)+(ready?L('この子を待つ','Watch for this visitor'):L('水槽を整えて待つ','Prepare the tank')),'primary')
   }
  }else{
   button=action('cluepair-'+id,icon('heart',18)+(S.egg?L('今のペアを見る','Check current pair'):L('親の2匹を見る','Meet the parents')),'primary')
  }
 }else button=action('cluefilter',L('ヒントのある子を探す','Find clues'),'primary')
 panel(L('出会いのヒント','Discovery clue'),'<div class="hero veil">'+thumb(db[id],true)+'</div><h3 class="center">'+L('？？？','???')+'</h3><p class="center">'+opening+'</p>'+(text?'<small class="center">'+text+'</small>':'')+button,false,true)
}
function rareBook(){
 back='book';view='rarebook'
 const all=[...S.tank,...S.rest]
 let html='<div class="cards">'
 recipes.forEach((r,i)=>{
   const pet=all.find(p=>p.gene?.rare===i)
   if(pet)html+=card('resident-'+pet.key,specimen(pet),false,label(specimen(pet)))
   else if(S.allOpen||S.rarePages.includes(i)){
     const o=specimen(wish(180+i).child)
     html+=card('rarepair-'+i,o,false,label(o))
   }else html+=action('rarepair-'+i,thumb(db[r[0]])+L('？？？','???'),'card veil')
 })
 panel(L('レアな姿','Rare forms')+' <span class="chip">'+S.rarePages.length+' / 8</span>',html+'</div><small>'+L('配合で見つけた特別な姿。300種とは別に記録するよ。','Special forms from breeding are recorded separately from the 300 species.')+'</small>',false,true)
}
function guestPage(){
 if(!S.guest||S.allOpen)return
 let s=db[S.guest.id]
 view='guest';back=''
 panel(L('新しい子が遊びに来たよ！','A new friend is here!'),
   '<div class="hero guesthero">'+thumb(s,true)+'</div><h3 class="center">'+name(s)+'</h3><p class="center">'+desc(s)+'</p><small class="center">'+
   (S.auto?L('しばらく泳ぐと、自然に仲間になるよ。','Your visitor will join automatically after a short swim. '):'')+L('「またね」でも図鑑に残るよ。あとからいつでも迎えられるよ。','Even if you say goodbye, you can bring this friend home from the guide later.')+
   (S.tank.length>=40?L('自動なら控えへ。「水槽に迎える」で、お気に入り以外の仲間と交代できるよ。',' Auto care sends new friends to reserve. Add to tank swaps with a non-favorite if possible.'):'')+
   '</small><div class="guestbuttons">'+action('stay',icon('heart',18)+L('水槽に迎える','Add to tank'),'primary')+action('wave',L('またね','See you later'),'minor')+'</div>')
}
function discoveryNote(){
 if(!S.birth?.newPage)return ''
 return '<div class="newpage">'+icon('book',17)+L('図鑑に新しいページが増えたよ！','New page in your guide!')+'</div>'
}

// A visitor is a temporary foreground subject, never a resident or breeding parent.
function guestNotice(){
 if(!S.guest||S.allOpen||photo)return ''
 const stars='<svg width="25" height="25" viewBox="0 0 28 28" aria-hidden="true"><path d="M11 3Q12 12 20 14Q12 15 11 25Q10 15 2 14Q10 12 11 3Z" fill="#ffdf86" stroke="#fff3b7" stroke-width="1.2"/><path d="M21 1Q22 6 26 7Q22 8 21 13Q20 8 16 7Q20 6 21 1Z" fill="#acffe4"/><path d="M21 17Q22 21 25 21Q22 22 21 26Q20 22 17 21Q20 21 21 17Z" fill="#ffe096"/></svg>'
 return action('guest',stars+'<span>'+L('新しい子が遊びに来たよ！','A new friend came to visit!')+'</span>'+icon('next',16),'guest-pill')
}

// Let the family indicator pass reserve the visitor's last footprint. Its small
// margin covers the next frame without a second update of the swimming path.
function guestObstacle(){
 const a=drawGuest.last
 if(!a||!S.guest||S.allOpen||photo||a.id!==S.guest.id||a.at!==S.guest.at||a.W!==W||a.H!==H)return null
 return a.rect
}
const drawGuest=(()=>{
 let guest,area,head,toastText,lastWidth,lastHeight
 const anchored=['anemone','coral','urchin','star','clam']
 // Read the actual safe-area positions only after a resize or HUD change.
 function bounds(){
  const hud=$('hud'),toast=$('toast'),text=toast?.classList.contains('visible')?toast.textContent:''
  if(area&&lastWidth===W&&lastHeight===H&&head===hud.firstElementChild&&toastText===text)return area
  head=hud.firstElementChild;toastText=text;lastWidth=W;lastHeight=H
  const bar=hud.querySelector('.top')?.getBoundingClientRect()
  let top=bar?.bottom||72,bottom=H-106
  for(const el of hud.querySelectorAll('.guest-pill,.float'))top=max(top,el.getBoundingClientRect().bottom)
  for(const el of hud.querySelectorAll('.camera,.guide,nav'))bottom=min(bottom,el.getBoundingClientRect().top)
  return area={top:top+10,bottom:bottom-10,left:max(9,(bar?.left||18)-7),
   right:min(W-9,(bar?.right||W-18)+7),toast:text?toast.getBoundingClientRect():null}
 }

 // Move gently towards open water. The family badges, their fish and the egg
 // get priority, including when a countdown changes width or moves to a new slot.
 function placement(x,goal,lo,hi,w,h,toast,old,dt){
  const blocks=[]
  if(toast&&x+w>toast.left-7&&x-w<toast.right+7)blocks.push([toast.top-h-10,toast.bottom+h+10])
  for(const b of hits){
   if(b.key!==-1&&b.key!==S.egg?.a&&b.key!==S.egg?.b&&b.key!==spotlightKey)continue
   if(abs(b.x-x)<b.w+w+10)blocks.push([b.y-b.h-h-10,b.y+b.h+h+10])
  }
  let y,best=Infinity
  function score(v){
   v=clamp(v,lo,hi)
   let cost=abs(v-goal)+(old==null?0:min(20,abs(v-old)*.48))
   for(const [a,b] of blocks)cost+=500*max(0,min(v-a,b-v))
   for(const p of hits){
    if(p.key<0)continue
    const overlap=min(p.w+w-abs(p.x-x),p.h+h-abs(p.y-v))
    if(overlap>0)cost+=overlap*.85
   }
   if(cost<best){best=cost;y=v}
  }
  score(goal)
  for(const d of [-1,1]){
   score(goal+36*d);score(goal+72*d);score(d<0?lo:hi)
  }
  for(const [a,b] of blocks){score(a);score(b)}
  
  return {x,y,cost:best}
 }

 function swim(a,o,dt){
  const h=o.habit,s=o.shape,plant=o.group==='plant'
  const resting=anchored.includes(s)||plant&&h!=='drift'
  const low=resting||h==='bottom'||h==='night'&&phase!==3
  const high=h==='surface'||h==='drift'
  let speed=(h==='night'?[.5,.48,.8,1.15]:[.88,1,.91,.73])[phase]
  speed*=[1,1.08,.95,.84][season]*clamp(1+(S.temp-o.temp)*.013,.8,1.2)
  a.time+=dt*speed
  const t=a.time
  const rate=low?.14:high?.26:h==='float'?.18:h==='school'?.54:h==='hide'?.31:.41
  const angle=t*rate+(h==='dart'?.29*sin(1.3*t):.09*sin(t))
  // Keep plant roots steady. Floating rosettes and jellies drift with the current.
  a.slide=resting?0:sin(angle)*(low?.45:h==='hide'?.72:1)
  a.turn=resting||plant||s==='jelly'||s==='seahorse'||o.group==='other'&&low?1:Math.tanh(2.1*cos(angle))/Math.tanh(2.1)
  a.course=sin(angle)>0?-1:1
  a.tilt=(h==='float'?.14:.07)*cos(.76*t)
  a.t=t*(h==='float'?1.28:h==='dart'?2.65:low?1.58:2.18)+.14*sin(t)
  const pulse=sin(t*.82+o.id)
  let zone=high?.09:low?.87:h==='hide'?.63:h==='float'?.38:.45
  if(h==='hide')zone+=.13*sin(.59*t)
  if(h==='school')zone+=.06*sin(.45*t+o.id)
  a.zone=zone
  a.lift=resting?0:low?3*pulse:h==='float'?20*pulse:12*pulse
 }

 function star(x,y,r,color){
  c.save();c.translate(x,y);c.scale(r,r)
  path('M0 -1Q.1 -.13 .8 0Q.1 .13 0 1Q-.1 .13 -.8 0Q-.1 -.13 0 -1',color,'#fffee69e',.115)
  c.restore()
 }
 function light(x,y,w,h,t){
  c.save();c.translate(x,y)
  // A refracted pool of warm light and the same glints as the tap target.
  c.save();c.scale(w*1.65,h*1.78)
  dot(0,0,1,rad(0,0,1,'#ffeca69a','#9dffda70','#76ebb92d','#a6ffea00'))
  c.restore()
  const f=sin(t*1.2)
  star(w*.68,-h*.81+f*2,8.1+.9*f,'#ffe17f')
  star(w*.92,-h*.53+f*2,4.5-.7*f,'#acffe4')
  star(-w*.74,h*.60-f,5.4+.7*f,'#ffe385')
  c.restore()
 }

 function guestPlant(a,x,y,l){
  // A cached frond layer keeps even fine-leaved stems cheap at high pixel density.
  const o=a.s,moss=o.shape==='moss',drift=o.habit==='drift'
  if(!a.foliage)a.foliage=layer(336,244,()=>plant(168,232,200,o,o.id+1),S.quality===0?.75:1.08)
  c.save();c.translate(x,y+l*(moss?.30:.45))
  if(!drift){
   dot(0,2,l*.46,rad(0,2,l*.46,'#041e38ac','#05294200'),l*.12)
   for(let i=-1;i<=1;i++){
    const px=i*l*.17,py=i===0?2:0
    dot(px,py,l*.15,grad(px,-l*.08,px,l*.09,'#aadbc4','#497462','#154258'),l*.067,i*.19)
   }
  }
  c.transform(1,0,(o.habit==='still'?.024:.07)*sin(a.t*.48),1,0,0)
  c.drawImage(a.foliage,-l*.84,-l*1.16,l*1.68,l*1.22)
  c.restore()
 }

 return function drawGuest(){
  const visit=S.guest
  if(!visit||S.allOpen){guest=null;drawGuest.last=null;return}
  const o=db[visit.id]
  if(photo||!o)return
  if(!guest||guest.s.id!==o.id||guest.at!==visit.at){
   guest={key:-2,s:{...o,faceKey:o.id+313},at:visit.at,atClock:clock,time:0,side:1}
  }
  const a=guest,dt=clamp(clock-a.atClock,0,.1)
  if(a.W!==W||a.H!==H){a.W=W;a.H=H;a.yPx=null;a.vy=0}
  a.atClock=clock
  swim(a,o,dt)
  const area=bounds(),leaf=o.group==='plant'
  const upright=leaf||['angel','seahorse','jelly','squid','octopus','anemone','ray','coral'].includes(o.shape)||[123,128,138,139].includes(o.id)
  const u=clamp(U,.88,1.23)
  const l=min((leaf?clamp(30+.51*o.size,79,113):clamp(28+.76*o.size,72,118))*u,
   (area.bottom-area.top)*.64,(area.right-area.left)*.38)
  const w=max(27,l*(o.shape==='ray'?.74:leaf?.6:.61))
  const h=max(25,l*(upright?.58:o.group==='other'?.43:.39))
  const lo=area.top+h,hi=area.bottom-h
  const goal=lo+(hi-lo)*a.zone+a.lift
  const swing=min(W*.068,50*u)
  const edge=w+7+swing*(1+a.slide)
  const place=dir=>placement(dir>0?area.left+edge:area.right-edge,goal,lo,hi,w,h,area.toast,a.yPx,dt)
  let pos=place(a.side)
  if(a.yPx==null){
   const other=place(-a.side)
   if(other.cost+18<pos.cost){a.side*=-1;pos=other}
  }
  const x=pos.x
  let y=pos.y
  if(a.yPx!=null){
   const desired=clamp((y-a.yPx)*1.85,-37,37)
   a.vy+=clamp((desired-a.vy)*(1-Math.exp(-dt*5)),-70*dt,70*dt)
   y=a.yPx+a.vy*dt
  }
  a.yPx=y
  drawGuest.last={id:o.id,at:visit.at,W,H,rect:{left:x-w-9,right:x+w+9,top:y-h-9,bottom:y+h+9}}
  // During a layout change an indicator can move into the lane in a single
  // frame. Preserve its pixels and tap priority while the visitor glides aside.
  let overlap=-1
  c.save()
  for(let i=0;i<hits.length;i++){
   const p=hits[i]
   if(p.key!==-1&&p.key!==spotlightKey)continue
   if(abs(p.x-x)>=p.w+w+4||abs(p.y-y)>=p.h+h+4)continue
   if(overlap<0)overlap=i
   c.beginPath();c.rect(0,0,W,H)
   if(c.roundRect)c.roundRect(p.x-p.w,p.y-p.h,p.w*2,p.h*2,min(p.h,17))
   else c.rect(p.x-p.w,p.y-p.h,p.w*2,p.h*2)
   c.clip('evenodd')
  }
  light(x,y,w,h,a.time)
  if(leaf){
   guestPlant(a,x,y,l)
   hits.push({x,y,w,h,key:-2})
  }else{
   const vx=dt&&a.x!=null?clamp((x-a.x*W)/dt,-36,36):0
   a.x=x/W;a.y=y/H;a.scale=l/o.size/U;a.turn*=a.side
   a.facing=a.side
   drawGuest.last.pose={x:a.x,y:a.y,t:a.t,turn:a.turn,tilt:a.tilt,scale:a.scale,facing:a.facing,vx,vy:a.vy}
   drawGuest.last.course=a.course*a.side
   drawAnimal(a)
   const target=hits[hits.length-1]
   target.w=max(26,w*(.6+.4*abs(a.turn)))
   target.h=h
  }
  c.restore()
  if(overlap>=0)hits.splice(overlap,0,hits.pop())
 }
})()

let quietFrom=Date.now(),lastChoice=0,message=null
function escapeText(raw){
 return String(raw).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
}
function tankTitle(){return escapeText(S.tankName||L('わたしの水槽','My aquarium'))}
function journalButton(){
 const mark=S.unread?'<em aria-label="'+L('新しい記録','New entries')+'"></em>':''
 const book='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 2.8h11q2 0 2 2v16.4H7a3 3 0 0 1-3-3V6a3.2 3.2 0 0 1 3-3.2ZM4 18.2q0-2.7 3-2.7h13M8 2.8v12.7m4-8h4m-4 3.5h2"/></svg>'
 return action('journal',book+'<b>'+L('記録','Journal')+'</b><span>'+tankTitle()+'</span>'+mark,'glass journal-button')
}
function waterMode(){
 const fixed=['temp','light','green'].filter(k=>S.locks[k])
 const names=fixed.map(k=>({temp:L('水温','Temp'),light:L('光','Light'),green:L('水草','Plants')})[k])
 return '<div class="split water-flow" id="flow"><small>'+(!S.auto?L('自然に戻すと、おまかせ放置もオンになります','Natural changes also turn on automatic care.'):fixed.length?names.join(L('・',', '))+L('を固定中',' fixed'):L('水温・光・水草がゆっくり変わります','Water, light and plants change slowly'))+'</small>'+
 action('natural',icon('water',17)+L('自然の移り変わり','Natural changes'),S.auto&&!fixed.length?'minor good':'minor')+'</div>'
}
function homeSettings(){
 return '<div class="info stack"><div class="split"><b>'+L('おまかせ放置','Automatic care')+'</b>'+action('auto',S.auto?L('オン','On'):L('オフ','Off'),(S.auto?'primary':'minor')+' modeToggle','role="switch" aria-checked="'+S.auto+'"')+'</div>'+
 '<small>'+L('留守の間も仲間が増え、自然にペアになります。満員なら新しい子は控えへ。環境で調整した値はそのまま保ちます。','Visitors join and pairs form even when you’re away. New friends go to reserve if the tank is full. Your slider choices stay fixed.')+'</small>'+
 '<label for="tankName">'+L('水槽の名前','Aquarium name')+'</label><div class="name-edit"><input id="tankName" maxlength="32" autocomplete="off" placeholder="'+L('わたしの水槽','My aquarium')+'" value="'+escapeText(S.tankName)+'">'+action('rename',L('保存','Save'))+'</div></div>'
}
function setQuiet(value){
 if(value===restingHUD)return
 restingHUD=value;document.body?.classList.toggle('resting',value)
}
function wakeTank(){quietFrom=Date.now();setQuiet(false)}
function quietTick(){
 if(view||photo){wakeTank();return}
 if(Date.now()-quietFrom>=30000)setQuiet(true)
}
function showMessage(){
 if(photo||!message||Date.now()>message.until)return ''
 const e=message
 const picture=e.pet?thumb(specimen(e.pet)):icon('heart',27)
 return action(e.pet?'resident-'+e.pet.key:'journal','<span class="home-art">'+picture+'</span><span><strong>'+e.title+'</strong><small>'+e.sub+'</small></span>'+icon('next',18),'home-message glass'+(e.baby?' newborn':''))
}
function notifyHome(events,returning){
 const count=kind=>events.filter(e=>e.kind===kind).length
 const joins=count('join'),babies=count('birth'),things=count('theme')+count('item')
 if(view==='guest'&&!S.guest)close()
 if(returning){
  wakeTank()
  if(!events.length&&!S.guest)return
  message={until:Date.now()+26000,title:L('おかえり！ 留守の間に…','Welcome back! While you were away…'),
   sub:L('仲間入り '+joins+'　誕生 '+babies+'　解放 '+things+'　記録へ','Joined '+joins+' · Hatched '+babies+' · Unlocked '+things+' · Journal')}
  return
 }
 const e=events.find(x=>x.kind==='birth'&&x.auto)||events.find(x=>x.kind==='join')
 if(!e)return
 happyUntil=performance.now()+4400
 const pet=resident(e.key),baby=e.kind==='birth',who=label(specimen(pet))
 if(baby){
  if(!photo)birthSound()
  if(!e.rest){spotlightKey=e.key;spotlightUntil=performance.now()+10000}
 }
 message={until:Date.now()+12000,pet,baby,title:baby?L('新しい子が生まれました！','A new baby has hatched!'):L('新しい仲間が増えたよ！','A new friend joined!'),
  sub:who+(e.rest?L(' ・ 控え',' · Reserve'):'')+(events.some(x=>x.kind==='page')?L(' ・ 図鑑に新しいページ',' · New guide page'):'')}
}
function homeAction(k,n){
 if(k==='guest'||k==='journal'||k==='resident')message=null
 switch(k){
  case 'auto':setAutomation(!S.auto);settings(true);break
  case 'natural':
   if(!S.auto)setAutomation(true)
   S.locks={temp:false,light:false,green:false};S.phase=S.season=-1;drawScene(0);env(true)
   toast(L('自然に合わせてゆっくり変わります','Your water will change gradually'));break
  case 'rename':{
   const title=$('tankName').value.trim().slice(0,32)
   if(S.tankName!==title){S.tankName=title;logEvent('name',{title})}
   settings(true);toast(L('水槽の名前を保存しました','Aquarium name saved'));break
  }
  case 'fav':{
   const pet=resident(n);if(!pet)return true
   pet.fav=!pet.fav;logEvent('fav',{key:pet.key,id:pet.id,on:pet.fav})
   const origin=back,viaLog=!!document.querySelector('[data-do="jreturn"]')
   detail(pet.id,n);back=origin
   if(viaLog||origin)document.querySelector('.bar').insertAdjacentHTML('afterbegin',tool(viaLog?'jreturn':'back','prev',L('戻る','Back'),'square'))
   break
  }
  case 'journal':message=null;openJournal();return true
  default:return false
 }
 record();hud();save();return true
}
for(const type of ['pointerdown','keydown','input']){
 document.addEventListener(type,()=>{lastChoice=Date.now()},{capture:true,passive:true})
}
document.addEventListener('click',e=>{
 if(restingHUD&&!e.target.closest?.('.home-message,#unlockNotice,.guest-pill')){e.preventDefault();e.stopImmediatePropagation()}
 wakeTank()
},true)
document.addEventListener('keydown',e=>{
 wakeTank()
 if(e.key==='Enter'&&e.target.id==='tankName'&&!e.isComposing)homeAction('rename')
})

// The journal owns its filters and paging. Opening an entry in another panel never
// repurposes that panel's tab/page state as a journal position.
const tankJournal=(()=>{
 const pageSize=8
 let filter=0,index=0,scroll=0,selected=null,origin='list',snapshotTab=0,snapshotPage=0
 const heading=()=>L('水槽の記録','Tank journal')
 const buttons=()=>L(['すべて','仲間','配合','図鑑','模様替え','達成','水槽','お気に入り'],['All','Friends','Breeding','Guide','Decor','Goals','Tank','Favorites'])
 const groups=[[],['join','fav'],['pair','egg','birth'],['page'],['theme','item'],['quest','ach'],['start','water','name']]
 const timestamp=e=>new Date(e.at)
 const dateText=d=>d.toLocaleDateString(L('ja-JP','en-US'),{year:'numeric',month:'short',day:'numeric',weekday:'short'})
 const timeText=d=>String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')
 const fullTime=e=>dateText(timestamp(e))+' · '+timeText(timestamp(e))
 const star=()=>'<span class="j-star" role="img" aria-label="'+L('お気に入り','Favorite')+'">★</span>'
 const person=k=>k==null?null:resident(k)
 const parentStar=(e,k)=>e.favs?.includes(k)||person(k)?.fav
 function petFor(e){
  const pet=person(e.key)
  if(pet)return pet
  if(e.rare>=0)return S.tank.find(o=>o.gene?.rare===e.rare)||S.rest.find(o=>o.gene?.rare===e.rare)
  return null
 }
 const fromLog=seq=>S.log.find(e=>e.seq===seq)
 function journalList(){
  if(!filter)return S.log.slice().reverse()
  if(filter!==7)return S.log.filter(e=>groups[filter]?.includes(e.kind)).reverse()
  const favorites=new Set([...S.tank,...S.rest].filter(p=>p.fav).map(p=>p.key))
  return S.log.filter(e=>e.kind==='fav'||e.favs?.length||favorites.has(e.key)||favorites.has(e.a)||favorites.has(e.b)).reverse()
 }
 function parentLabel(e,key){
  const pet=person(key)
  return (parentStar(e,key)?star():'')+(pet?label(specimen(pet)):L('親の魚','Parent'))
 }
 const pairNames=e=>parentLabel(e,e.a)+' <span class="j-times">×</span> '+parentLabel(e,e.b)
 function award(){
  return '<svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true" stroke-linejoin="round">'+
   '<path fill="#f47479" stroke="#ffb6a0" d="M14 24 9 42 17 39 22 45 25 28 32 45 36 39 43 42 34 23Z"/>'+
   '<path fill="#ffbd54" stroke="#ffe8a1" stroke-width="2" d="m24 3 6 3 7 1 2 7 3 6-4 6-2 6-7 1-5 3-6-3-7-2-1-6-4-6 4-6 2-6 7-1Z"/>'+
   '<path fill="#fff4b7" stroke="#e4894b" stroke-width="1.4" d="M24 8 27 15 35 16 29 22 31 29 24 25 17 29 19 22 13 16 21 15Z"/></svg>'
 }
 function entry(e){
  let artHTML='',tag='',title='',line=''
  const pet=petFor(e),favorite=e.kind==='fav'?e.on:pet?.fav
  const o=pet?specimen(pet):db[e.id]
  const key=e.kind
  if(['birth','join','page','fav'].includes(key)){
   artHTML=thumb(o)
   title=(favorite?star():'')+label(o)
  }
  switch(key){
  case 'start':
   artHTML=picture('book',43)
   tag=e.migrated?L('引き継ぎ','Saved tank'):L('はじまり','First day')
   title=e.migrated?L('以前の水槽からスタート','Continuing your saved tank'):L('水槽を開きました','Your first look at the tank')
   line=L('出会い '+e.met+'種','Met '+e.met+' species')+' · '+L('背景 '+e.themes.length+'種',e.themes.length+' scenes')+' · '+L('飾り '+e.items.length+'種',e.items.length+' items')
   break
  case 'join':
   tag=e.source==='auto'?L('自動で仲間入り','Joined automatically'):e.source==='guest'?L('遊びに来た子をお迎え','Visitor stayed'):
       e.source==='parent'?L('親としてお迎え','Joined as a parent'):L('図鑑からお迎え','Joined from the guide')
   break
  case 'pair':case 'egg':
   tag=e.auto?L('自動配合','Auto breeding'):L('配合','Breeding')
   title=key==='egg'?L('卵が生まれました','An egg was laid'):L('ペアになりました','A new pair formed')
   line=pairNames(e)
   if(key==='egg')artHTML=picture('pair',46)
   else artHTML='<span class="j-duo">'+[e.a,e.b].map(k=>person(k)?thumb(specimen(person(k))):'').join('')+icon('heart',15)+'</span>'
   break
  case 'birth':
   tag=e.auto?L('自動配合で誕生','Hatched automatically'):L('新しい子が誕生','New baby')
   line=L('親　','Parents · ')+pairNames(e)
   break
  case 'page':
   tag=e.rare>=0?L('レアな姿を発見','Rare form found'):L('図鑑に追加','New guide entry')
   if(e.rare>=0&&!pet)title=L(recipes[e.rare][2],recipes[e.rare][3])
   line='No. '+String(e.id+1).padStart(3,'0')+' · '+(e.rare>=0?name(db[e.id]):L(o.en,o.ja))
   break
  case 'fav':
   tag=e.on?L('お気に入りに追加','Added to favorites'):L('お気に入りから解除','Removed from favorites')
   break
  case 'theme':
   artHTML=unlockSceneImage(e.id);title=name(themes[e.id]);tag=L('背景が増えました','New scene')
   break
  case 'item':
   artHTML=thumb(items[e.id]);title=name(items[e.id]);tag=L('飾りが増えました','New decoration')
   break
  case 'quest':case 'ach':{
   const request=key==='quest',g=(request?quests:ach)[e.id]
   artHTML=request?picture('goals',45):award()
   tag=request?L('お願いを達成','Request complete'):L('実績を達成','Achievement earned')
   title=name(g);line=goalText(g)
   break
  }
  case 'water':
   artHTML=picture('water',43);tag=L('水槽の環境','Water & light')
   title=Y()[e.season]+L('の',' · ')+T()[e.phase]+' · '+e.temp+'°C'
   line=L('光 ','Light ')+e.light+'% · '+L('水草 ','Plants ')+e.green+'%'
   break
  case 'name':
   artHTML=picture('decor',43);tag=L('水槽の名前を変更','Tank renamed')
   title=e.title?escapeText(e.title):L('最初の名前に戻しました','Default name restored')
   break
  }
  if((key==='join'||key==='birth')&&e.rest)tag+=' · '+L('控え','Reserve')
  const date=timestamp(e)
  const text='<span class="j-copy"><span class="j-meta"><span>'+tag+'</span><time datetime="'+date.toISOString()+'">'+timeText(date)+'</time></span>'+
   '<strong>'+title+'</strong>'+(line?'<span class="j-sub">'+line+'</span>':'')+'</span>'
  return action('jlink-'+e.seq,'<span class="j-pic" aria-hidden="true">'+artHTML+'</span>'+text+icon('next',16),'j-entry j-'+key)
 }
 function pager(count,p,key){
  if(count<2)return ''
  return '<div class="pager j-pages">'+tool(key+'-'+((p+count-1)%count),'prev',L('前のページ','Previous page'),'square')+
   '<b>'+(p+1)+' / '+count+'</b>'+tool(key+'-'+((p+1)%count),'next',L('次のページ','Next page'),'square')+'</div>'
 }
 function drawList(keep=false){
  view='journal';back='';origin='list'
  const events=journalList(),count=Math.ceil(events.length/pageSize)
  index=Math.max(0,Math.min(index,count-1))
  const controls=pager(count,index,'jpage')
  let html='<div class="j-tank">'+picture('book',32)+'<strong>'+tankTitle()+'</strong></div>'+
   tabs(buttons(),'jfilter',filter,'tabs j-filters')+
   '<div class="j-tools"><small>'+L('新しい順 · '+events.length+'件','Newest first · '+events.length+(events.length===1?' entry':' entries'))+'</small>'+controls+'</div>'
  if(!events.length){
   const hint=filter===7?L('お気に入りの子の記録がここに並ぶよ。','Stories about your favorite residents will appear here.'):L('新しい出来事があると、ここに記録されるよ。','New moments will appear here as they happen.')
   html+='<div class="j-empty">'+picture('guide',66)+'<p>'+hint+'</p></div>'
  }else{
   let day=''
   html+='<div class="j-events">'
   for(const e of events.slice(index*pageSize,(index+1)*pageSize)){
    const d=dateText(timestamp(e))
    if(d!==day){html+='<h3 class="j-date">'+d+'</h3>';day=d}
    html+=entry(e)
   }
   html+='</div>'+controls
  }
  panel(heading(),html,false,false,keep)
 }
 function open(reset){
  if(reset){filter=index=scroll=0;selected=null}
  const keep=!reset&&view==='journal'
  S.unread=0;hud();save()
  drawList(keep)
 }
 function backLink(k='jreturn'){
  const bar=$('panel').querySelector('.bar')
  const old=bar.querySelector('[data-do="back"]')
  if(old)old.remove()
  bar.insertAdjacentHTML('afterbegin',tool(k,'prev',L('記録に戻る','Back to journal'),'square'))
 }
 function returnList(){
  const row=journalList().findIndex(e=>e.seq===selected)
  if(row>=0)index=Math.floor(row/pageSize)
  open(false)
  $('panel').querySelector('.scroll').scrollTop=scroll
  $('panel').querySelector('[data-do="jlink-'+selected+'"]')?.focus({preventScroll:true})
 }
 function focusEntry(el){
  if(!el)return
  el.classList.add('j-focus')
  const sc=$('panel').querySelector('.scroll')
  const target=el.getBoundingClientRect(),bounds=sc.getBoundingClientRect()
  if(target.top<bounds.top+4||target.bottom>bounds.bottom-4){
   sc.scrollTop+=target.top-bounds.top-(bounds.height-target.height)*.5
  }
 }
 function showSnapshot(e){
  view='jsnapshot';back='';origin='snapshot'
  const list=[e.ids,e.themes,e.items][snapshotTab]
  const pages=Math.ceil(list.length/12)
  snapshotPage=Math.max(0,Math.min(snapshotPage,pages-1))
  const labels=L(['仲間','背景','飾り'],['Friends','Scenes','Items']).map((v,i)=>v+' '+[e.ids,e.themes,e.items][i].length)
  let html='<small class="center">'+fullTime(e)+'</small>'+
   '<p class="center">'+L('このとき出会っていた生きものは'+e.met+'種です。',e.met+' species had been discovered at this point.')+'</p>'+
   tabs(labels,'jsfilter',snapshotTab)+pager(pages,snapshotPage,'jspage')+'<div class="cards">'
  for(const id of list.slice(12*snapshotPage,12*(snapshotPage+1))){
   if(snapshotTab===1)html+=action('jsopen-'+id,unlockSceneImage(id)+name(themes[id]),'card')
   else html+=card('jsopen-'+id,snapshotTab===2?items[id]:db[id])
  }
  html+='</div>'+pager(pages,snapshotPage,'jspage')
  panel(e.migrated?L('引き継いだ水槽','Saved tank'):L('最初の水槽','Your first tank'),html)
  backLink('jlist')
 }
 function showParents(e){
  view='jparents';back='';origin='parents'
  let html='<small class="center">'+fullTime(e)+'</small><div class="j-parent-row">'
  for(const k of [e.a,e.b]){
   const pet=person(k)
   if(pet)html+=action('jparent-'+pet.key,thumb(specimen(pet),true)+'<strong>'+parentLabel(e,k)+'</strong>','card')
  }
  html+='</div><p class="center">'+L('親をタップすると、その子の図鑑が開きます。','Tap either parent to open its guide entry.')+'</p>'
  if(S.egg&&S.egg.a===e.a&&S.egg.b===e.b)html+=action('jwatch',L('今のペアを見る','Check on this pair'),'primary')
  panel(e.kind==='egg'?L('卵の親','Parents of the egg'):L('ペアの記録','Pair history'),html)
  backLink('jlist')
 }
 function showDecor(kind,id){
  unlockTrial=null
  const scenes=kind==='theme'
  view='decor';back='';tab=scenes?0:Math.floor(id/25)+1
  const ids=Array.from({length:scenes?20:25},(_,i)=>i+(scenes?0:(tab-1)*25))
  ids.sort((a,b)=>Number(usable(kind,b))-Number(usable(kind,a)))
  page=Math.floor(ids.indexOf(id)/12)
  decor()
  backLink()
  const actionId=scenes?usable(kind,id)?'theme':'howScene':usable(kind,id)?'place':'howItem'
  focusEntry($('panel').querySelector('[data-do="'+actionId+'-'+id+'"]'))
 }
 function showGoal(e){
  view='goals';back='';tab=e.kind==='quest'?0:1
  record()
  const ordered=[...(tab?ach:quests)].sort((a,b)=>Number(done(a))-Number(done(b)))
  const i=ordered.findIndex(g=>g.id===e.id)
  page=Math.floor(i/10)
  objectives()
  backLink()
  focusEntry($('panel').querySelectorAll('.goal')[i%10])
 }
 function route(e){
  selected=e.seq;origin='list'
  scroll=$('panel').querySelector('.scroll').scrollTop
  if(e.kind==='start'){
   snapshotTab=snapshotPage=0
   showSnapshot(e)
  }else if(e.kind==='pair'||e.kind==='egg')showParents(e)
  else if(e.kind==='theme'||e.kind==='item')showDecor(e.kind,e.id)
  else if(e.kind==='quest'||e.kind==='ach')showGoal(e)
  else if(e.kind==='water'||e.kind==='name'){
   start(e.kind==='water'?'env':'settings')
   backLink()
  }else{
   const pet=petFor(e)
   if(e.rare>=0&&!pet)rareBook()
   else detail(e.id,pet?.key??null)
   backLink()
  }
 }
 function handle(k,n){
  switch(k){
  case 'jfilter':filter=n;index=0;drawList();break
  case 'jpage':index=n;drawList();break
  case 'jlink':{
   const event=fromLog(n)
   if(event)route(event)
   else drawList()
   break
  }
  case 'jlist':returnList();break
  case 'jreturn':{
   const event=fromLog(selected)
   if(origin==='snapshot'&&event)showSnapshot(event)
   else if(origin==='parents'&&event)showParents(event)
   else returnList()
   break
  }
  case 'jparent':{
   const p=person(n)
   if(p){detail(p.id,n);backLink()}
   break
  }
  case 'jwatch':start('breed');backLink();break
  case 'jsfilter':case 'jspage':{
   const e=fromLog(selected)
   if(!e){returnList();break}
   if(k==='jsfilter'){snapshotTab=n;snapshotPage=0}
   else snapshotPage=n
   showSnapshot(e)
   break
  }
  case 'jsopen':
   if(snapshotTab===0){detail(n);backLink()}
   else showDecor(snapshotTab===1?'theme':'item',n)
   break
  default:return false
  }
  return true
 }
 return {open,handle}
})()
function openJournal(reset=true){tankJournal.open(reset)}
function journalAction(k,n){return tankJournal.handle(k,n)}

const full=()=>toast(L('水槽は40匹・株まで。図鑑の「水槽の仲間」で控えに移せます。','Tank full. Move a resident to reserve in Guide → Residents.'))
async function perform(k,n){
 let o
 if(homeAction(k,n)||journalAction(k,n)||unlockAction(k,n))return
 switch(k){
 case 'allopen':
   S.allOpen=!S.allOpen;record();hud();settings(true);break
 case 'guest':guestPage();return
 case 'stay':case 'wave':
   if(S.guest&&!S.allOpen){
    let id=S.guest.id
    const key=S.next
    greet(k==='stay');close()
    if(k==='stay'&&S.rest.some(o=>o.key===key)){toast(L('仲間になったよ！ 控えで待っています。','Your new friend joined the reserve.'));return}
    toast(k==='stay'?L(name(db[id])+'を迎えたよ！',name(db[id])+' joined the tank!'):L('またね！ 図鑑に新しいページが増えたよ','See you later! New page in your guide.'))
   }
   return
 case 'watertip':{
   if(S.guest){guestPage();return}
   let pool=guestIds.filter(i=>!known(i))
   if(!pool.length){start('breed');return}
   const id=S.watch?.id??pool.find(i=>canVisit(i))??pool[0]
   tab=id<180?0:id<240?1:2;page=0;query='';onlyClues=true;cluePage(id);return
 }
 case 'watch':
   if(S.guest){guestPage();return}
   watchFor(n);close();toast(L('この子が来るのを待とう','Watch for your new visitor'));return
 case 'rarebook':rareBook();return
 case 'rarepair':
   if(S.egg||!childReady(180+n)){start('breed');return}
   preview(180+n);return
 case 'cluepair':
   if(S.egg){start('breed');return}
   tab=page=0;query='';preview(n);return
 case 'cluefilter':
   if(tab===3)tab=0
   onlyClues=view==='clue'||!onlyClues;page=0;query='';view='book';back='';book();return
 case 'calendar':view='env';tab=1;env(false);return
 case 'close':close();return
 case 'back':view=back;back='';render();return
 case 'hint':
   if(S.watch&&!S.egg&&!S.allOpen){tab=S.watch.id<180?0:S.watch.id<240?1:2;page=0;query='';cluePage(S.watch.id);return}
   if(S.step<3)S.step++
   else if(S.egg||S.lastBorn!=null){start('breed');return}
   else S.step=0
   hud();break
 case 'tutorial':S.step=0;close();break
 case 'mute':
   try{await audioToggle()}catch{toast(L('音を再生できませんでした','Sound unavailable'))}
   if(view==='settings')settings(true)
   break
 case 'photo':photo=true;hud();showUnlock();break
 case 'exitphoto':photo=false;hud();break
 case 'snap':
   canvas.toBlob(blob=>{
    if(!blob){toast(L('画像を作成できませんでした','Could not create a photo'));return}
    let url=URL.createObjectURL(blob),a=document.createElement('a')
    a.download='Aquarium-'+Date.now()+'.png';a.href=url;document.body.appendChild(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
    inc('photo');once('photoTheme'+S.theme);once('photoSeason'+season);once('photoTime'+phase);save()
    toast(L('写真を保存しました','Photo saved'))
   },'image/png');break
 case 'feed':feed();break
 case 'tab':if(n===3&&view==='book')onlyClues=false;tab=n;page=0;query='';render();break
 case 'page':page=n;render();break
 case 'read':detail(n);break
 case 'resident':case 'baby':detail(resident(n).id,n);break
 case 'rest':
   o=resident(n)
   if(o.id<180&&S.tank.filter(x=>x.id<180).length<=1){toast(L('魚を1匹は残してね','Keep at least one fish in the tank'));return}
   if(S.egg&&[S.egg.a,S.egg.b].includes(n)){toast(L('卵が孵るまでそっとしておこう','Wait until the egg hatches'));return}
   S.rest.push(o);S.tank=S.tank.filter(x=>x!==o);spawn();close();toast(L('控えに移しました','Moved to reserve'));break
 case 'wake':
   if(S.tank.length>=40)return full()
   o=resident(n);S.tank.push(o);S.rest=S.rest.filter(x=>x!==o);spawn();close();break
 case 'add':
   if(!introduce(n))return full()
   close();toast(L(name(db[n])+'を迎えました',name(db[n])+' joined the tank'));break
 case 'season':case 'phase':S[k]=n-1;drawScene(0);hud();env(true);break
 case 'lang':S.lang=n;hud();settings(true);break
 case 'quality':S.quality=n;limit=2;cost=tally=0;resize();settings(true);break
 case 'theme':if(!usable('theme',n))return;S.theme=n;record();decor(true);break
 case 'place':
   if(!usable('item',n))return
   if(S.items.length>=24){toast(L('「配置中」から1つ片付けてね','Free a space under Placed first'));return}
   S.items.push({id:n,x:.5,y:0,k:1});once('place'+n,'decor',items[n].group);edit(S.items.length-1);break
 case 'edit':edit(n);break
 case 'remove':S.items.splice(editing,1);view='decor';page=0;tab=5;decor();break
 case 'wish':preview(n);break
 case 'free':choice=[];free();break
 case 'pick':
   if(choice.includes(n))choice=choice.filter(v=>v!=n)
   else {if(choice.length==2)choice.shift();choice.push(n)}
   free(choice.length<2);break
 case 'begin':
   if(beginWish(n))close()
   break
 case 'pair':
   if(choice.length!==2||S.egg||S.birth)return
   pairUp(choice[0],choice[1]);choice=[];close();break
 case 'see':acknowledge(true);break
 case 'study':acknowledge(false);break
 case 'export':transfer(true);break
 case 'import':transfer(false);break
 case 'copy':
   $('code').select()
   try{if(navigator.clipboard)await navigator.clipboard.writeText($('code').value);else if(!document.execCommand('copy'))throw Error()
    toast(L('コピーしました','Copied'))}catch{toast(L('選択したコードをコピーしてください','Copy the selected code'))}break
 case 'verify':
   try{
    imported=decodeSave($('code').value)
    panel(L('読み込みの確認','Confirm import'),`<p>${L('水槽の仲間','Residents')} · ${imported.tank.length}　${L('図鑑','Guide')} · ${imported.met.length}/300</p><p>${L('今のデータを上書きします。よろしいですか？','Replace your current save with this one?')}</p>${action('restore',L('上書きして読み込む','Replace save'),'primary')}`,false,true)
   }catch{toast(L('コードを確認してください','Check your code and try again'))}break
 case 'restore':
   if(!imported)return
   S=imported;message=null;storageOK=true;swimmers=[];crumbs=[];resize();close();reload();if(!S.birth)toast(L('読み込みました','Save restored'));break
 default:start(k)
 }
 record();save()
}
document.addEventListener('click',e=>{
 let btn=e.target.closest('button[data-do]')
 if(btn){let [k,n]=btn.dataset.do.split('-');perform(k,+n);return}
 if(e.target===$('overlay')&&view!=='birth')close()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(view)close();else if(photo){photo=false;hud()}}
 if(e.key==='Tab'&&view){
  let arr=[...$('panel').querySelectorAll('button,a,input,textarea')]
  if(e.shiftKey&&document.activeElement==arr[0]){e.preventDefault();arr.at(-1).focus()}
  else if(!e.shiftKey&&document.activeElement==arr.at(-1)){e.preventDefault();arr[0].focus()}
 }
})
document.addEventListener('input',e=>{
 let el=e.target,k=el.id
 if(k==='want'){query=el.value;page=0;wishes();return}
 if(k==='query'){query=el.value;page=0;bookList();return}
 if(el.type!='range')return
 let n=+el.value
 if(view=='edit'){
   S.items[editing][k]=k=='y'?n*.01-.2:n*.01
 }else{
   S.locks[k]=true;S.nextVisit=min(S.nextVisit,Date.now()+45000)
   if($('flow'))$('flow').outerHTML=waterMode()
   S[k]=n;ecosystem(S.eco,S.temp,S.light,S.green,1);$('meters').innerHTML=meters();if($('waterLink'))$('waterLink').textContent=waterTip()
 }
 $('out'+k).textContent=n+(k=='y'?'':k=='temp'?'°C':'%')
})
document.addEventListener('change',e=>{
 let el=e.target
 if(el.type!='range')return
 if(view=='env'){inc(el.id);once(el.id+el.value);hud()}
 save()
})
canvas.addEventListener('click',e=>{
 if(view||photo)return
 let x=e.clientX,y=e.clientY
 let target=hits.slice().reverse().find(b=>((x-b.x)/b.w)**2+((y-b.y)/b.h)**2<=1)
 if(target){if(target.key===-2)guestPage();else if(target.key<0||S.egg&&[S.egg.a,S.egg.b].includes(target.key))start('breed');else detail(resident(target.key).id,target.key)}
 else feed(x/W,y/H)
})
function refreshClock(returning=false,first=false){
 const now=Date.now(),before=S.last,serial=S.serial,pending=S.egg?.pending,visitor=S.guest
 const away=(returning||now-before>90000)&&now-before>3000
 const events=advanceTank(now,returning,!returning&&now-lastChoice<90000&&['breed','preview','free'].includes(view)&&!S.egg)
 const expired=message&&now>message.until
 if(expired)message=null
 if(first||returning||expired||serial!==S.serial||visitor!==S.guest||pending!==S.egg?.pending||floor(now/minute)!==floor(before/minute)){
  if(first||events.some(e=>['join','birth','pair'].includes(e.kind)))spawn()
  if(first||returning)drawScene(0)
  if(view==='guest'&&visitor!==S.guest)close()
  notifyHome(events,away)
  hud();save()
  if(S.egg&&['preview','free'].includes(view)){view='breed';back='';choice=[];breed()}
  if(view==='breed'&&(pending!==S.egg?.pending||S.egg&&!$('counter'))){choice=[];breed()}
  if(view==='env'&&$('waterLink')){
   $('waterLink').textContent=waterTip()
   for(const k of ['temp','light','green'])if($(k)&&document.activeElement!==$(k)){
    $(k).value=S[k];$('out'+k).textContent=S[k]+(k==='temp'?'°C':'%')
   }
  }
 }
 if($('counter')&&S.egg)$('counter').textContent=countdown(S.egg)
 if(S.birth&&view!=='birth')announce()
 showUnlock()
}
function reload(){refreshClock(true,true);initAudio()}
function tick(){
 if(document.hidden)return
 refreshClock();quietTick()
}
window.addEventListener('resize',resize)
document.addEventListener('visibilitychange',()=>{
 previous=nextPaint=0
 if(document.hidden){save();sound?.suspend()}
 else{wakeTank();initAudio();refreshClock(true)}
})
window.addEventListener('pageshow',e=>{if(e.persisted){wakeTank();refreshClock(true);initAudio()}})
window.addEventListener('pagehide',()=>{save()})
resize();reload();requestAnimationFrame(animate);setInterval(tick,1000)
if(!storageOK&&!S.birth)toast(L('自動保存が使えません。設定からコードを書き出せます。','Storage unavailable. Export your code in Settings.'))

})();