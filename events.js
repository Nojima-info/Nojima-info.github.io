// Nojima-info 予定データ（Calendarページ用）
// 予定・レギュラー予定のデータはこのファイルで管理します。

const events = [
  {
  id: "event_20261127193643_dfu88",
  title: "「あやかし恋廻り」サービス終了",
  type: "その他",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-11-27",
  endTime: "14:00",
  },
  {
  id: "event_20261126202729_m319j",
  title: "「Dr.STONE」音声ガイダンス搭載ワイヤレスイヤホン＆充電器 受注販売開始日",
  type: "その他",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-11-27",
  startTime: "15:00",
  prices: ["イヤホン・22000円", "充電器・8800円"],
  description: "予約終了日時は2027年1月22日15時。",
  },
  {
  id: "event_20261125192947_lbf0q",
  title: "「君には届かない。」11巻発売日",
  type: "その他",
  members: ["野島裕史さん"],
  isRegular: false,
  date: "2027-01-27",
  prices: ["通常版・979円", "ドラマCD付き特装版・3300円"],
  links: [
    { name: "X", url: "https://x.com/kimi_nai?s=11" }
  ],
  },
  {
  id: "event_20261125192617_kmbyd",
  title: "サンカクヘッドちゃんねる生放送",
  type: "配信",
  members: ["野島健児さん", "サンカクヘッドさん"],
  isRegular: false,
  date: "2026-11-26",
  startTime: "20:00",
  deliveryPlace: "ニコニコ生放送",
  links: [
    { name: "公式サイト", url: "https://nicochannel.jp/sankakuhead/articles/news/arhMTTcfcYX2PqgWKCtif8c9" }
  ],
  },
  {
  id: "event_20261125191700_ev2vz",
  title: "「レスレリアーナのアトリエ」サービス終了",
  type: "その他",
  members: ["野島裕史さん"],
  isRegular: false,
  date: "2026-11-25",
  endTime: "16:00",
  },
  {
  id: "event_20261107102241_fk3of",
  title: "人気声優 野島健児と置鮎龍太郎のプレミアムなトークショー",
  type: "イベント",
  members: ["野島健児さん", "置鮎龍太郎さん"],
  isRegular: false,
  date: "2026-11-23",
  startTime: "11:30",
  venue: "1F 北コート",
  links: [
    { name: "公式サイト", url: "https://toki.aeonmall.jp/event/c37813e8-007d-4fe7-b807-314b6de2d9dc" }
  ],
  },
  {
  id: "event_20261107094347_zto4l",
  title: "下町やぶさかラジオ",
  type: "その他",
  members: ["野島裕史さん", "吉瀬歩実さん"],
  isRegular: false,
  date: "2026-11-02",
  startTime: "19:00",
  links: [
    { name: "配信ページ", url: "https://kbcradio.podcast.sonicbowl.cloud/podcast/89eb72f2-2d11-4e7f-ae4f-33c66a59b08a/" }
  ],
  description: "公開時刻は前後する可能性があります。",
  },
  {
  id: "event_20261031093421_y2p6m",
  title: "「✕✕してはいけない」シリーズ第7弾「恋に真っ直ぐな教え子は先生にトクベツ『好き』だと伝えたい」発売日",
  type: "CD",
  members: ["野島健児さん", "浦和希さん"],
  isRegular: false,
  date: "2026-11-20",
  prices: ["2640円"],
  links: [
    { name: "公式サイト", url: "https://helloplanet-org.com/detail/page07.html" }
  ],
  description: "柳英二(CV. 野島健児)\n文学部准教授の38歳。\n身長176cmで着痩せするタイプ。\n落ち着いた雰囲気と醸し出す大人の色気で女子生徒からの人気も高い。",
  },
  {
  id: "event_20261031092433_rhof3",
  title: "「Ensamble Stars!! Cast Live Starry Symphony - Superbloom-」Blu-ray発売日",
  type: "DVD",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-12-23",
  prices: ["BOX盤・29700円", "Day2盤・10780円"],
  links: [
    { name: "公式サイト", url: "https://stars-starrysymphony.com/#bd" },
    { name: "X", url: "https://x.com/stars_castlive?s=11" }
  ],
  },
  {
  id: "event_20261026090608_2q5a3",
  title: "「ディズニー スパークリンク・スターズ」リリース",
  type: "その他",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-11-04",
  links: [
    { name: "公式サイト", url: "https://colyinc.com/sparklink-stars/" },
    { name: "X", url: "https://x.com/spalik_jp?s=11" },
    { name: "YouTube", url: "https://youtube.com/@spalik_jp?si=e9wEIW0kB6O7iRA8" }
  ],
  },
  {
  id: "event_20261023214045_yrbi2",
  title: "「(秘)衝撃ファイル～動物ハプニング＆時速190キロ！壮絶カーチェイス＆8歳少女殺害」放送日",
  type: "その他",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-10-27",
  startTime: "18:55",
  links: [
    { name: "公式サイト", url: "https://www.tv-tokyo.co.jp/shogekifile/" }
  ],
  },
  {
  id: "event_20261023212147_a3dip",
  title: "魔法の姉妹ルルットリリィ",
  type: "アニメ",
  members: ["野島裕史さん"],
  isRegular: false,
  date: "2026-10-18",
  startTime: "22:30",
  episodes: "Episode15",
  station: "TOKYO MX",
  links: [
    { name: "公式サイト", url: "https://www.luluttolilly.com/" },
    { name: "X", url: "https://x.com/luluttolilly?s=11" }
  ],
  description: "ウメゾウ(CV. 野島裕史)\n魔法の国・フェリックススターの住人。\n変身装置を使って人間の世界へ買い物に訪れる。",
  },
  {
  id: "event_20261023211650_g2pju",
  title: "「映画 ノーマン・ザ・スノーマン ～こどもたちのひとつ星～」公開日",
  type: "映画",
  members: ["野島昭生さん", "野島裕史さん"],
  isRegular: false,
  date: "2027-01-01",
  links: [
    { name: "公式サイト", url: "https://tecarat.jp/norman/children/" },
    { name: "X", url: "https://x.com/norman846?s=11" }
  ],
  },
  {
  id: "event_20261023211125_wasn2",
  title: "映画「バッド・ルーテナント：トウキョウ」公開日",
  type: "映画",
  members: ["野島裕史さん"],
  isRegular: false,
  date: "2026-10-23",
  links: [
    { name: "公式サイト", url: "https://blt-movie.jp/" },
    { name: "X", url: "https://x.com/blt_movie_jp?s=11" }
  ],
  },
  {
  id: "event_20261017211922_rsysc",
  title: "弟配信「ハロウィンは、ピザ食べよ」",
  type: "配信",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-10-25",
  startTime: "20:00",
  endTime: "21:30",
  deliveryPlace: "Peatix",
  prices: ["配信・1500円", "(先着65個)サイン入り恒例オリジナルグッズ付・5500円"],
  links: [
    { name: "公式サイト", url: "https://nojiharo.peatix.com/" },
    { name: "X", url: "https://x.com/nojimakyodai?s=11" }
  ],
  },
  {
  id: "event_20261017211616_pqovf",
  title: "朗読劇「FGO THE DRAMALOGUE -Cosmos in the Lostbelt-」",
  type: "イベント",
  members: ["野島健児さん", "高橋李依さん", "米澤円さん", "川澄綾子さん", "青木志貴さん", "水島大宙さん"],
  isRegular: false,
  date: "2026-11-01",
  openTime: "16:30",
  startTime: "17:30",
  endTime: "21:00",
  venue: "パシフィコ横浜 国立大ホール",
  prices: ["グッズ付きSS席・14500円", "S席・11000円", "注釈付きS席・10000円", "A席・9500円"],
  links: [
    { name: "公式サイト", url: "https://dramalogue.fate-go.jp/" },
    { name: "X", url: "https://x.com/fgoproject?s=11" }
  ],
  },
  {
  id: "event_20261012092844_9dwcs",
  title: "「劇場版 薬屋のひとりごと 亡妃の秘宝」公開日",
  type: "映画",
  members: ["野島裕史さん"],
  isRegular: false,
  date: "2026-12-11",
  links: [
    { name: "公式サイト", url: "https://kusuriyanohitorigoto.jp/movie/" }
  ],
  description: "未泉(CV. 野島裕史)\n未の一族の長兄。",
  },
  {
  id: "event_20261011105450_osdua",
  title: "キャラクターデュアスロン",
  type: "イベント",
  members: ["野島裕史さん"],
  isRegular: false,
  date: "2026-10-11",
  startTime: "11:30",
  venue: "千葉市稲毛海浜公園周辺",
  links: [
    { name: "公式サイト", url: "https://chiba-tra.jp/" },
    { name: "X", url: "https://x.com/charathlonchiba?s=11" }
  ],
  },
  {
  id: "event_20261011092132_sm2wu",
  title: "JFN系ラジオ番組「サイクリスト・ステーション ツアー・オブ・ジャパン」公開収録ステージ",
  type: "イベント",
  members: ["野島裕史さん"],
  isRegular: false,
  date: "2026-10-10",
  startTime: "15:00",
  venue: "道の駅なみえ・HAMDOORI CIRCLE PROJECTステージ",
  links: [
    { name: "公式サイト", url: "https://hamadori-coast.com/about-hamafes2026/" }
  ],
  },
  {
  id: "event_20261011090541_it501",
  title: "野島健児と阪口大助のプレミアムな応援トークショー",
  type: "イベント",
  members: ["野島健児さん", "阪口大助さん"],
  isRegular: false,
  date: "2026-10-11",
  startTime: "13:00",
  venue: "イオンモール富士宮 さくらコート",
  links: [
    { name: "公式サイト", url: "https://www.aeon.jp/sc/fujinomiya/event/event_e92311_as.html" }
  ],
  },
  {
  id: "event_20261007210420_xkfr7",
  title: "高座を飛び出せ！！ヘロQ落語演劇～落Q語～",
  type: "イベント",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-11-13",
  startTime: "19:00",
  endTime: "20:30",
  venue: "TACCS1179",
  links: [
    { name: "公式サイト", url: "https://heroq.com/" },
    { name: "X", url: "https://x.com/1heroq?s=11" }
  ],
  },
  {
  id: "event_20260927153929_ml1vf",
  title: "喫茶しーぷいへようこそ！3周年めぇ～っちゃ感謝祭【10部】",
  type: "イベント",
  members: ["野島裕史さん", "野島健児さん", "浅沼晋太郎さん", "小林裕介さん", "豊永利行さん"],
  isRegular: false,
  date: "2027-03-14",
  openTime: "10:30",
  startTime: "11:00",
  venue: "メイシアター(吹田市文化会館) 中ホール",
  prices: ["12000円"],
  links: [
    { name: "公式サイト", url: "https://sheepui.com/2026/08/26/20260314e/" },
    { name: "X", url: "https://x.com/sheepui0110?s=11" }
  ],
  },
  {
  id: "event_20260927153929_ml1vg",
  title: "喫茶しーぷいへようこそ！3周年めぇ～っちゃ感謝祭【9部】",
  type: "イベント",
  members: ["野島裕史さん", "野島健児さん", "浅沼晋太郎さん", "小林裕介さん", "豊永利行さん"],
  isRegular: false,
  date: "2027-03-13",
  openTime: "18:00",
  startTime: "18:30",
  venue: "メイシアター(吹田市文化会館) 中ホール",
  prices: ["12000円"],
  links: [
    { name: "公式サイト", url: "https://sheepui.com/2026/08/26/20260314e/" },
    { name: "X", url: "https://x.com/sheepui0110?s=11" }
  ],
  },
  {
  id: "event_20260927153408_ipsvb",
  title: "岸尾だいすけと野島裕史のHalloween Talk Party!",
  type: "イベント",
  members: ["野島裕史さん", "岸尾だいすけさん"],
  isRegular: false,
  date: "2026-11-08",
  startTime: "14:00",
  endTime: "15:30",
  venue: "専修大学 生田キャンパス",
  prices: ["3000円"],
  links: [
    { name: "X", url: "https://x.com/senshu_seiyu?s=11" }
  ],
  },
  {
  id: "event_20260927152859_8ygff",
  title: "面会",
  type: "イベント",
  members: ["野島健児さん", "保志総一朗さん", "増田俊樹さん", "広瀬裕也さん", "服部想之介さん", "望月晶さん"],
  isRegular: false,
  date: "2026-11-08",
  openTime: "14:15",
  startTime: "15:00",
  venue: "藤岡市みかぼみらい館 大ホール",
  prices: ["5500円"],
  links: [
    { name: "公式サイト", url: "https://www.seiyuroudokugeki-vorlesen.com/#schedule" },
    { name: "X", url: "https://x.com/vorlesen_info?s=11" }
  ],
  },
  {
  id: "event_20260927151253_j12o5",
  title: "野島兄弟 2 on 1 オンライントーク会",
  type: "その他",
  members: ["野島裕史さん", "野島健児さん"],
  isRegular: false,
  date: "2026-10-24",
  },
  {
  id: "event_20260927104252_fkql6",
  title: "声優トークショー＆オリジナル朗読劇 in 野々市",
  type: "イベント",
  members: ["野島健児さん", "池田秀一さん", "置鮎龍太郎さん", "梶原岳人さん", "多田このみさん"],
  isRegular: false,
  date: "2026-10-18",
  openTime: "12:00",
  startTime: "13:00",
  endTime: "14:30",
  venue: "野々市市文化会館フォルテ(石川県野々市市本町5丁目4-1)",
  prices: ["5500円(全席指定)"],
  links: [
    { name: "X", url: "https://x.com/seiyutalk_?s=11" },
    { name: "Instagram", url: "https://www.instagram.com/ishikawakoeasobi?stkn=ZTV1NGpscXEwbncx" },
    { name: "Threads", url: "https://www.threads.com/@ishikawakoeasobi?igshid=NTc4MTIwNjQ2YQ==" }
  ],
  },
  {
  id: "event_20260923220330_adxcx",
  title: "超訳文学 太宰治 ～一人芝居、あるいは二人芝居～",
  type: "イベント",
  members: ["野島裕史さん", "沼倉愛美さん"],
  isRegular: false,
  date: "2026-10-08",
  openTime: "19:00",
  startTime: "19:30",
  venue: "アニメイトシアター(アニメイト池袋本店 B2F)",
  prices: ["現地・6000円(税込、全席指定)", "配信・3500円(税込)"],
  links: [
    { name: "公式サイト", url: "https://www.fwinc.co.jp/rabbit-note-project/archive/ws-dazai/" },
    { name: "X", url: "https://x.com/rabbit_note_p?s=11" }
  ],
  },
  {
  id: "event_20260923215826_vjnii",
  title: "秋の夜長のゆったり配信",
  type: "配信",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-09-22",
  startTime: "20:00",
  endTime: "21:30",
  deliveryPlace: "Peatix",
  prices: ["野島健児2027年オリジナルカレンダー付・5888円", "通常・1500円"],
  links: [
    { name: "公式サイト", url: "https://peatix.com/event/5190220" },
    { name: "X", url: "https://x.com/nojimakyodai?s=11" }
  ],
  },
  {
  id: "event_20260923140444_1al1k",
  title: "「下町やぶさか診療所」トークライブ",
  type: "イベント",
  members: ["野島裕史さん", "橋爪功さん", "日髙のり子さん", "置鮎龍太郎さん", "保村真さん"],
  isRegular: false,
  date: "2026-09-27",
  startTime: "15:00",
  endTime: "16:15",
  venue: "NCBホール 福岡市博多区博多駅前3-1-1 西日本シティビル地下2階",
  links: [
    { name: "公式サイト", url: "https://kbc.co.jp/r-radio/yabusaka-shinryojo/form.php" },
    { name: "X", url: "https://x.com/yabusaka_kbc?s=11" },
    { name: "配信ページ", url: "https://www.youtube.com/live/yrFazI40C2U?si=wc-NTzQpsVLGI9H_" }
  ],
  },
  {
  id: "event_20260923103252_lgry9",
  title: "野島兄弟のくじメイト特番",
  type: "配信",
  members: ["野島昭生さん", "野島裕史さん", "野島健児さん", "野島透也さん", "野島悠生さん", "野島瑠玖さん", "野島智司さん"],
  isRegular: false,
  date: "2026-09-20",
  startTime: "19:30",
  deliveryPlace: "ニコニコ生放送",
  links: [
    { name: "X", url: "https://x.com/animelo_staff?s=11" },
    { name: "配信ページ", url: "https://live.nicovideo.jp/watch/lv351304304?ref=lvapp_tanzaku_share_copy" }
  ],
  },
  {
  id: "event_20261107094655_8eot4",
  title: "オジCOCO with まさし2026",
  type: "イベント",
  members: ["野島健児さん", "菅沼久義さん", "五十嵐雅さん"],
  isRegular: false,
  date: "2026-12-20",
  venue: "cafe ＆ bar Blue MOON",
  prices: ["1回目＋1Drink(500～)・8800円", "2回目＋1Drink(500～)・8800円", "3回目＋1Drink(500～)・8800円", "打ち上げ＋1Drink(500～)・8800円"],
  links: [
    { name: "公式サイト", url: "https://ojicoco.peatix.com/" }
  ],
  },
  {
  id: "event_20261023210934_6eon8",
  title: "CHILL CHILL BOX 15th BLUE BOX 朗読劇「逢魔時コンフュージョン～妖狐繚乱～」",
  type: "イベント",
  members: ["野島健児さん", "佐藤拓也さん", "立花慎之介さん", "田丸篤志さん", "高橋英則さん", "岩崎諒太さん", "中澤まさともさん", "波多野和俊さん"],
  isRegular: false,
  date: "2026-12-13",
  venue: "一ツ橋ホール",
  prices: ["グッズ付き・13500円", "一般・8800円"],
  links: [
    { name: "公式サイト", url: "https://chill2box.com/15th/" },
    { name: "X", url: "https://x.com/chill2box?s=11" }
  ],
  description: "天野静馬(CV. 野島健児)\n二十歳。亡き母の後を継ぎ、陰守神社の神主として氏神の鬼・羅叉と結ばれる。理知的でおおらかな青年だが芯の強いところもある。現在は地方公務員として「まちづくり課」の職員として町立図書館＆郷土資料館の管理や、町内で催されるイベントの企画・運営などに携わる。",
  },
  {
  id: "event_20260927152113_1rgz1",
  title: "物語とおいしいの",
  type: "イベント",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-10-31",
  venue: "GONZUI (東京都台東区入谷2-3-1)",
  prices: ["7700円＋1ドリンク(650円から)"],
  links: [
    { name: "公式サイト", url: "https://nojicafe.peatix.com/" },
    { name: "X", url: "https://x.com/nojimakyodai?s=11" }
  ],
  },
  {
  id: "event_20260923220815_kvr9o",
  title: "STONE FES. 2026",
  type: "イベント",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-10-10",
  venue: "横浜BUNTAI (〒 231-0032 神奈川県横浜市中区不老町2丁目7番1)",
  prices: ["SS席・15000円(税込)", "S席・13000円(税込)", "A席・11000円(税込)", "注釈付きSS席・15000円(税込)", "注釈付きA席・11000円(税込)", "見切れ席・9000円(税込)", "配信・3800円(税込)"],
  links: [
    { name: "公式サイト", url: "https://dr-stone.jp/stonefes2026/" },
    { name: "X", url: "https://x.com/stone_anime_off?s=11" }
  ],
  },
  {
  id: "event_20261204103326_pm5fi",
  title: "「ビリーと魔法のはじまり」公開日",
  type: "映画",
  members: ["野島瑠玖さん"],
  isRegular: false,
  date: "2026-12-04",
  links: [
    { name: "公式サイト", url: "https://www.disney.co.jp/movie/billie" }
  ],
  },
  {
  id: "event_20261206110231_eq4od",
  title: "グラブル生放送 年の瀬特別版",
  type: "イベント",
  members: ["野島健児さん", "小野友樹さん", "加藤英美里さん", "東山奈央さん", "白石稔さん", "星野貴紀さん", "中島愛さん", "大橋彩香さん", "七瀬彩夏さん", "坂泰斗さん"],
  isRegular: false,
  date: "2026-12-27",
  startTime: "15:40",
  endTime: "18:10",
  venue: "東京ビッグサイト 東展示棟",
  prices: ["入場券・6000円", "入場券＋VR天司Lite体験権・6500円", "入場券＋VRガールズLite体験権・6500円", "入場券＋VRワムデュスLite体験権・6500円", "入場券＋VRイーウィヤLite体験権・6500円", "入場券＋謎解き「禁■ ～脱出を禁ずる～」体験権・7000円", "入場券＋グッズセレクションセット・19000円"],
  links: [
    { name: "公式サイト", url: "https://fes.granbluefantasy.jp/" },
    { name: "X", url: "https://x.com/granbluefantasy?s=11" }
  ],
  },
  {
  id: "event_20261210092821_9adq4",
  title: "「ゴールデンカムイ」劇場先行版「暴走列車編」公開日",
  type: "映画",
  members: ["野島裕史さん"],
  isRegular: false,
  date: "2027-03-26",
  links: [
    { name: "公式サイト", url: "https://kamuy-anime.com/" },
    { name: "X", url: "https://x.com/kamuy_anime?s=11" }
  ],
  },
  {
  id: "event_20261212164805_f1jn4",
  title: "「レイトン教授と蒸気の新世界」発売日",
  type: "その他",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-12-10",
  links: [
    { name: "公式サイト", url: "https://www.layton.jp/jouki/" },
    { name: "X", url: "https://x.com/l5_layton?s=11" }
  ],
  },
  {
  id: "event_20261214145919_m40rh",
  title: "「Fate/EXTRA Record」発売日",
  type: "その他",
  members: ["野島裕史さん"],
  isRegular: false,
  date: "2027-01-28",
  links: [
    { name: "公式サイト", url: "https://fate-extra-record.typemoon.com/" },
    { name: "X", url: "https://x.com/fate_ex_record?s=11" }
  ],
  },
  {
  id: "event_20261214143027_rq23x",
  title: "「桃源暗鬼 Crimson Inferno」リリース日",
  type: "その他",
  members: ["野島健児さん"],
  isRegular: false,
  date: "2026-12-15",
  startTime: "12:00",
  links: [
    { name: "公式サイト", url: "https://tougenanki-crimsoninferno.com/" },
    { name: "X", url: "https://x.com/tougenanki_ci?s=11" },
    { name: "YouTube", url: "https://youtube.com/@tougenankigame?si=_lWB5VCXetGlbMUm" },
    { name: "TikTok", url: "https://www.tiktok.com/@tougenanki_ci?_r=1&_t=ZS-9CDEAAGEolQ" }
  ],
  description: "桃熱亮介(CV. 野島健児)\n元桃太郎の隊長。過去に鬼を残酷に虐殺して罷免された経歴を持つ。現在は研究員として過ごしているが、穏やかな微笑みの裏に鬼への歪んだ研究欲を隠している。",
  },
  {
  id: "event_20261219001609_a17o1",
  title: "The Reading 花の園 Special Boom",
  type: "イベント",
  members: ["野島健児さん", "関智一さん", "松風雅也さん"],
  isRegular: false,
  date: "2027-02-07",
  venue: "アニメイトシアター",
  links: [
    { name: "公式サイト", url: "https://startflowers.com/SFreading/" },
    { name: "X", url: "https://x.com/sfreading?s=11" }
  ],
  },
  {
  id: "event_20261221142323_js8r4",
  title: "ハイキュー!!フェスタ2027",
  type: "イベント",
  members: ["野島健児さん", "逢坂良太さん", "村田太志さん", "落合福嗣さん", "内田雄馬さん", "株元英彰さん", "梶裕貴さん", "石井マークさん"],
  isRegular: false,
  date: "2027-05-16",
  openTime: "16:00",
  startTime: "17:30",
  venue: "国立代々木競技場 第一体育館",
  prices: ["グッズ付きアリーナS席・13300円", "アリーナS席・10500円", "注釈付グッズ付きアリーナS席・13300円", "注釈付アリーナS席・10500円", "グッズ付きアリーナA席・12800円", "アリーナA席・10000円", "グッズ付きスタンドS席・12300円", "スタンドS席・9500円", "グッズ付きスタンドA席・11800円", "スタンドA席・9000円"],
  links: [
    { name: "公式サイト", url: "https://haikyu.jp/haikyufesta2027/#stage-day2" }
  ],
  },
  {
  id: "event_20261224093458_6qz0l",
  title: "野島健児新年会2027",
  type: "配信",
  members: ["野島健児さん", "ヴェートーベンさん"],
  isRegular: false,
  date: "2027-01-23",
  deliveryPlace: "zoom",
  prices: ["3000円"],
  links: [
    { name: "公式サイト", url: "https://tiget.net/events/546912" },
    { name: "X", url: "https://x.com/va0324?s=11" }
  ],
  },
  {
  id: "event_20261107094041_0xh59",
  title: "青二OFAファンミーティング漢祭り～いつも、ありがとう～",
  type: "イベント",
  members: ["野島裕史さん", "野島健児さん", "川島零士さん", "近藤孝行さん"],
  isRegular: false,
  date: "2027-01-23",
  openTime: "12:00",
  startTime: "13:00",
  venue: "科学技術館サイエンスホール",
  prices: ["OFA有料会員限定・7000円", "一般・7700円"],
  links: [
    { name: "X", url: "https://x.com/aoni_official?s=11" }
  ],
  },
  {
  id: "event_20261229124144_iomd4",
  title: "「ドリコの図書艦」発売日",
  type: "その他",
  members: ["野島健児さん", "河西健吾さん", "小野友樹さん", "西山宏太朗さん", "山下誠一郎さん", "斉藤壮馬さん"],
  isRegular: false,
  date: "2027-04-29",
  prices: ["通常版・8580円", "限定版・12980円", "ダウンロード版・8580円"],
  links: [
    { name: "公式サイト", url: "https://rejetweb.jp/dorico/" },
    { name: "X", url: "https://x.com/rejetgameinfo?s=11" }
  ],
  }
];

const regularSchedules = [
  {
  id: "event_20261125192346_aesdz",
  title: "りゅうみこラジオ ～龍宮放送局～",
  type: "ラジオ",
  members: ["野島健児さん"],
  isRegular: true,
  startTime: "21:45",
  endTime: "21:55",
  station: "文化放送「エジソン」",
  startDate: "2026-12-05",
  endDate: "2026-12-25",
  links: [
    { name: "X", url: "https://x.com/haruka_ryugu?s=11" }
  ],
  description: "開始・終了時刻は前後する可能性があります。",
  },
  {
  id: "event_20261007205529_iz8ed",
  title: "日曜劇場「VIVANT」",
  type: "ドラマ",
  members: ["野島瑠玖さん"],
  isRegular: true,
  startTime: "21:00",
  station: "TBS",
  startDate: "2026-10-04",
  endDate: "2026-11-08",
  links: [
    { name: "公式サイト", url: "https://www.tbs.co.jp/VIVANT_tbs/" },
    { name: "X", url: "https://x.com/tbs_vivant?s=11" },
    { name: "Instagram", url: "https://www.instagram.com/tbs_vivant?stkn=MXExOWo3aml1MnZzZg==" },
    { name: "TikTok", url: "https://www.tiktok.com/@vivant_tbs?lang=ja-JP&is_from_webapp=1&sender_device=mobile&sender_web_id=7690085629354673672" }
  ],
  },
  {
  id: "event_20260923141315_hc0iv",
  title: "ミヤリサン製薬 ラジオ劇場「下町やぶさか診療所」",
  type: "ラジオ",
  members: ["野島裕史さん"],
  isRegular: true,
  startTime: "18:30",
  endTime: "18:45",
  station: "KBC九州朝日放送",
  startDate: "2026-03-30",
  links: [
    { name: "公式サイト", url: "https://kbc.co.jp/r-radio/yabusaka-shinryojo/" },
    { name: "X", url: "https://x.com/yabusaka_kbc?s=11" }
  ],
  },
  {
  id: "event_20260923110920_sdoyj",
  title: "サイクリスト・ステーション ツアー・オブ・ジャパン",
  type: "ラジオ",
  members: ["野島裕史さん"],
  isRegular: true,
  startDate: "2015-10-01",
  links: [
    { name: "公式サイト", url: "https://jfn-pods.com/program/24662" },
    { name: "X", url: "https://x.com/toj_info?s=11" }
  ],
  },
  {
  id: "event_20261011090849_cy21c",
  title: "「ミュージカル『忍たま乱太郎』第16弾再演 タソガレドキで忍者修行！」東京公演",
  type: "舞台",
  members: ["野島悠生さん"],
  isRegular: true,
  venue: "東京ドームシティ シアターGロッソ",
  startDate: "2026-10-09",
  endDate: "2026-10-25",
  prices: ["SS席・13000円", "S席・11000円", "A席・7000円", "U-18限定席・5000円", "親子ペア席・12000円"],
  links: [
    { name: "公式サイト", url: "https://www.musical-nintama.jp/" },
    { name: "X", url: "https://x.com/nin_myu_info?s=11" },
    { name: "YouTube", url: "https://youtube.com/channel/UCJWzq-AptBY7z4t58v_F1ug?si=ndRlawTmZ4FQ6iBH" }
  ],
  },
  {
  id: "event_20261017214343_2blxu",
  title: "「ミュージカル『忍たま乱太郎』第16弾 忍術学園学園祭」東京公演",
  type: "イベント",
  members: ["野島悠生さん"],
  isRegular: true,
  venue: "Shibuya LOVEZ",
  startDate: "2027-01-21",
  endDate: "2027-01-24",
  prices: ["1階SS席・13000円", "2階S席・11000円", "3階A席(着席)・8000円"],
  links: [
    { name: "公式サイト", url: "https://www.musical-nintama.jp/16fes/#wrapper" },
    { name: "X", url: "https://x.com/nin_myu_info?s=11" }
  ],
  },
  {
  id: "event_20261011090849_cy21d",
  title: "「ミュージカル『忍たま乱太郎』第16弾再演 タソガレドキで忍者修行！」大阪公演",
  type: "舞台",
  members: ["野島悠生さん"],
  isRegular: true,
  venue: "COOL JAPAN PARK OSAKA TTホール",
  startDate: "2026-11-07",
  endDate: "2026-11-14",
  prices: ["プレビュー公演SS席・11000円", "プレビュー公演S席・9000円", "プレビュー公演A席・5000円", "本公演SS席・13000円", "本公演SS席・11000円", "本公演SS席・7000円", "U-18限定席・5000円", "親子ペア席・12000円"],
  links: [
    { name: "公式サイト", url: "https://www.musical-nintama.jp/" },
    { name: "X", url: "https://x.com/nin_myu_info?s=11" },
    { name: "YouTube", url: "https://youtube.com/channel/UCJWzq-AptBY7z4t58v_F1ug?si=ndRlawTmZ4FQ6iBH" }
  ],
  },
  {
  id: "event_20261017215146_u2q63",
  title: "ミュージカル「忍たま乱太郎」第16弾後伝 シリーズタイムワープ ～尼崎を巡って歌って大騒ぎ、入学説明会！の段～",
  type: "イベント",
  members: ["野島悠生さん"],
  isRegular: true,
  venue: "尼崎市記念公園 ベイコム総合体育館",
  startDate: "2026-12-12",
  endDate: "2026-12-13",
  prices: ["アリーナSS席・12000円", "アリーナSS席 / グッズ付き・15000円", "アリーナS席・10500円", "アリーナS席 / グッズ付き・13500円", "アリーナひな壇・9000円", "アリーナひな壇 / グッズ付き・12000円", "2階A席・7500円", "2階A席 / グッズ付き・10500円", "2階B席・7000円", "2階B席 / グッズ付き・10000円", "注釈付き2階席・6000円"],
  links: [
    { name: "公式サイト", url: "https://www.musical-nintama.jp/16koden/" },
    { name: "X", url: "https://x.com/nin_myu_info?s=11" }
  ],
  },
  {
  id: "event_20260927103620_jfg5z",
  title: "朱色の仮面",
  type: "アニメ",
  members: ["野島健児さん"],
  isRegular: true,
  startTime: "17:30",
  station: "読売テレビ・日本テレビ系全国ネット",
  startDate: "2026-10-10",
  endDate: "2026-12-26",
  links: [
    { name: "公式サイト", url: "https://the-vermilion-mask.com/" },
    { name: "X", url: "https://x.com/vermilion_pr?s=11" }
  ],
  description: "ヒエン(CV. 野島健児)\nリスブランの統治隊。\nゴウオンを父親のように強く慕っている。\nある出来事をきっかけにペルを憎むようになり、その行方を追う。",
  },
  {
  id: "event_20261206105325_uhjod",
  title: "あんさんぶるスターズ！！ ACROSS THE STAGE",
  type: "ラジオ",
  members: ["野島健児さん", "山本一慶さん", "木津つばささん"],
  isRegular: true,
  startTime: "19:30",
  station: "TOKYO FM",
  startDate: "2026-12-12",
  endDate: "2026-12-19",
  links: [
    { name: "公式サイト", url: "https://www.tfm.co.jp/f/es_across_stage/message" },
    { name: "X", url: "https://x.com/es_acrossstage?s=11" }
  ],
  },
  {
  id: "event_20261206110524_7brzl",
  title: "わんぱく！刀剣乱舞",
  type: "アニメ",
  members: ["野島健児さん"],
  isRegular: true,
  startTime: "21:54",
  station: "TOKYO MX",
  startDate: "2027-01-06",
  links: [
    { name: "公式サイト", url: "https://touken-ranbu.athree3pr.com/" },
    { name: "X", url: "https://x.com/wnpk_tkrb_s?s=11" }
  ],
  description: "なんかいたろうちょうそん(CV. 野島健児)\n武市半平太が使ったとされる打刀。\n主の困りごとに対して、ユニークなアイデアを提案するのが得意。突飛と理知の間に揺蕩うちょっぴり不思議な学者先生。",
  },
  {
  id: "event_20261206111727_wrfo9",
  title: "鎧真伝サムライトルーパー",
  type: "アニメ",
  members: ["野島裕史さん"],
  isRegular: true,
  startTime: "23:30",
  station: "TOKYO MX ほか",
  startDate: "2026-07-07",
  endDate: "2026-09-22",
  links: [
    { name: "公式サイト", url: "https://www.samurai-trooper.net/" },
    { name: "X", url: "https://x.com/samuraitroo_pr?s=11" },
    { name: "TikTok", url: "https://www.tiktok.com/@samuraitroo_pr?_r=1&_t=ZS-9BzOww3omIC" },
    { name: "Instagram", url: "https://www.instagram.com/samuraitroo_pr?cnvx=bmppejltYWJkbXRr" },
    { name: "YouTube", url: "https://youtube.com/@samuraitroo_pr?si=ZxgU6tB75oUAepy4" }
  ],
  description: "羽柴当麻(CV. 野島裕史)\n空のヨロイギア「天空」を発動する、「智」の心を持った初代サムライトルーパーのひとり。",
  },
  {
  id: "event_20261031092911_7nclx",
  title: "新テニスの王子様 U-17 WORLD CUP 決勝メンバー決定戦",
  type: "アニメ",
  members: ["野島健児さん"],
  isRegular: true,
  startTime: "00:00",
  station: "テレビ東京 ほか",
  startDate: "2026-10-01",
  endDate: "2026-12-24",
  links: [
    { name: "公式サイト", url: "https://tenipuri.jp/u17/selection-match/" },
    { name: "X", url: "https://x.com/shintenianime?s=11" }
  ],
  description: "毛利寿三郎(CV. 野島健児)\n自身の進退を賭けた試合も楽しむ、日本屈指のダブルスプレイヤー。その余裕は類まれな才能が裏打ちする。彼が努力嫌いを克服すれば、実力は天井知らず。",
  },
  {
  id: "event_20261214150508_v7r2g",
  title: "プロジェクト・ランウェイ22",
  type: "その他",
  members: ["野島健児さん"],
  isRegular: true,
  venue: "WOWOW",
  startDate: "2027-01-12",
  links: [
    { name: "公式サイト", url: "https://www.wowow.co.jp/detail/207815/001/01" }
  ],
  },
  {
  id: "event_20261216081752_ie2li",
  title: "スター・ウォーズ：アソーカ",
  type: "ドラマ",
  members: ["野島健児さん"],
  isRegular: true,
  station: "ディズニープラス",
  startDate: "2027-01-20",
  links: [
    { name: "公式サイト", url: "https://starwars.disney.co.jp/" },
    { name: "X", url: "https://x.com/starwarsjapan?s=11" },
    { name: "Facebook", url: "https://www.facebook.com/share/1H3Y4wGsZy/?mibextid=wwXIfr" },
    { name: "Instagram", url: "https://www.instagram.com/starwarsjapan?knvt=cTllNTlxbGNhcTE5" },
    { name: "YouTube", url: "https://youtube.com/@starwarsjp?si=lhICiSstwPT-YRpW" },
    { name: "TikTok", url: "https://www.tiktok.com/@starwarsjapan?_r=1&_t=ZS-9CGBfXTHLWO" }
  ],
  },
  {
  id: "event_20261216082118_cqml7",
  title: "俺が100日で王になる",
  type: "アニメ",
  members: ["野島健児さん"],
  isRegular: true,
  startTime: "01:15",
  station: "フジテレビ「B8station」",
  startDate: "2027-01-07",
  links: [
    { name: "公式サイト", url: "https://100nichi-o.com/" }
  ],
  description: "レイ・ワン(CV. 野島健児)\n最強の魔法使い。かつてレツが出した「禁魔令」に反抗して戦いを挑むも敗北。現在は正体を隠し、弟子のランとともに第九区の劇場でひっそりと子供たちに禁魔令への反抗心を植え付けようとしている。",
  },
  {
  id: "event_20261217224052_i2qpc",
  title: "Hacks／ハックス ～人生はコメディ～",
  type: "ドラマ",
  members: ["野島裕史さん"],
  isRegular: true,
  startTime: "06:00",
  station: "WOWOW",
  startDate: "2027-01-24",
  endDate: "2027-01-31",
  links: [
    { name: "公式サイト", url: "https://www.wowow.co.jp/detail/208059?utm_source=twitter_drama_kaigai&utm_medium=social&utm_campaign=261216_twkd_0123" }
  ],
  },
  {
  id: "event_20261224094207_85j7n",
  title: "転生したら剣でしたII",
  type: "アニメ",
  members: ["野島裕史さん"],
  isRegular: true,
  startTime: "00:00",
  station: "TOKYO MX ほか",
  startDate: "2026-10-08",
  endDate: "2026-12-24",
  links: [
    { name: "公式サイト", url: "tenken-anime.com" },
    { name: "X", url: "https://x.com/tenken_official?s=11" }
  ],
  },
  {
  id: "event_20261224094550_aypct",
  title: "弱気MAX令嬢なのに、辣腕婚約者様の賭けに乗ってしまった",
  type: "アニメ",
  members: ["野島裕史さん", "野島健児さん"],
  isRegular: true,
  startTime: "23:30",
  station: "AT-X ほか",
  startDate: "2026-10-04",
  endDate: "2026-12-20",
  links: [
    { name: "公式サイト", url: "yowaki-max-anime.com" },
    { name: "X", url: "https://x.com/yowaki_max?s=11" }
  ],
  }
];
