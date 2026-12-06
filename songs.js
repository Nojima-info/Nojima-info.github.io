const songData = [
  {   title: "蟻塚",   count: "1",   type: "cover",   date: "2023-07-30",   work: "マガツノート",   artist: "deadman",   singer: "幸村(CV. 野島健児)",   video: "11d3E2Yd2KA",   },
  {   title: "フュージョン",   count: "5",   type: "original",   date: "2025-02-13",   work: "あんさんぶるスターズ！！",   singer: "DI:Verse",   detail: "逆先夏目(CV. 野島健児)、青柳冬弥(CV. 伊東健人)、神代類(CV. 土岐隼一)、漣ジュン(CV. 内田雄馬)、東雲彰人(CV. 今井文也)、瀬名泉(CV. 伊藤マサミ)、天馬司(CV. 廣瀬大介)、守沢千秋(CV. 帆世雄一)",   video: "XVEkMhzHLTQ",   },
  {   title: "宿命",   count: "2",   type: "original",   date: "2023-08-12",   work: "針鋒対決",   singer: "顧青裴(CV. 野島裕史)、原煬(CV. 小野友樹)",   video: "l7TgNEr4jb4",   },
  {   title: "モリモリマッスルスル",   count: "2",   type: "original",   date: "2018-07-24",   singer: "野島裕史、福山潤",   video: "QJ5R5TEmTFE",   },
  {   title: "サリシノハラ",   count: "1",   type: "cover",   date: "2014-11-05",   work: "ACTORS",   artist: "みきとP",   singer: "鑑香水月(CV. 野島健児)",   video: "5mPKASXfnow",   },
  {   title: "虎視眈々",   count: "1",   type: "cover",   date: "2019-05-02",   work: "ACTORS",   artist: "梅とら",   singer: "鑑香水月(CV. 野島健児)",   video: "RCHbmtz_uAs",   },
  {   title: "白いスピード",   count: "2",   type: "original",   date: "2018-07-24",   singer: "野島裕史、福山潤",   video: "WbYi4QE5Pa8",   },
  {   title: "feuillemort",   count: "4",   type: "original",   date: "2026-09-27",   work: "ディズニー スパークリンク・スターズ",   singer: "Endelore",   detail: "スー・シューヴリール(CV. 野島健児)、シャン・ロゼリスト(CV. 小林親弘)、ニコラ・ヴァニテール(CV. 佐藤悠雅)、リゼ・クラージュ(CV. 福原かつみ)",   video: "TOukkeEjhdQ",   end: 111,   },
  {   title: "それは残像の消失点",   count: "5",   type: "original",   date: "2025-11-08",   work: "あんさんぶるスターズ！！",   singer: "null",   detail: "逆先夏目(CV. 野島健児)、風早巽(CV. 中澤まさとも)、漣ジュン(CV. 内田雄馬)、名都神無(CV. 榊原優希)、羽風薫(CV. 細貝圭)",   video: "oLHXfAft-SI",   },
  {   title: "Don’t Worry 〜モノタリナイ物語〜",   count: "1",   type: "original",   date: "2017-11-26",   singer: "野島健児",   video: "DQYuB7Wq8ZU",   end: 281,   },
  {   title: "after rain",   count: "1",   type: "original",   date: "2022-04-15",   singer: "野島健児",   video: "PBURulGO2iQ",   end: 263,   },
  {   title: "Eccentric Party Night!! 追憶セレクションMix",   count: "5",   type: "original",   date: "2023-04-11",   work: "あんさんぶるスターズ！！",   singer: "五奇人",   detail: "逆先夏目(CV. 野島健児)、斎宮宗(CV. 高橋広樹)、朔間零(CV. 増田俊樹)、深海奏汰(CV. 西山宏太朗)、日々樹渉(CV. 江口拓也)",   video: "DM1caWKfXJU",   start: 17,   end: 155,   },
  {   title: "Surprising Thanks!!",   count: "5",   type: "original",   date: "2024-05-16",   work: "あんさんぶるスターズ！！",   singer: "ESオールスターズ",   detail: "逆先夏目(CV. 野島健児) ほか",   video: "yXNrOslbpIM",   start: 16,   },
  {   title: "One with One",   count: "5",   type: "original",   date: "2024-04-15",   work: "あんさんぶるスターズ！！",   singer: "ESオールスターズ",   detail: "逆先夏目(CV. 野島健児) ほか",   video: "xJd6aFNqE5k",   start: 8,   end: 167,   },
  {   title: "Majestic Magic",   count: "5",   type: "original",   date: "2021-06-08",   work: "あんさんぶるスターズ！！",   singer: "Switch × Eden",   detail: "逆先夏目(CV. 野島健児)、青葉つむぎ(CV. 石川界人)、七種茨(CV. 逢坂良太)、漣ジュン(CV. 内田雄馬)、巴日和(CV. 花江夏樹)、春川宙(CV. 山本和臣)、乱凪砂(CV. 諏訪部順一)",   video: "rah_1V44P-M",   start: 5,   end: 151,   },
  {   title: "デートプラン A to Z",   count: "5",   type: "original",   date: "2024-04-28",   work: "あんさんぶるスターズ！！",   singer: "√AtoZ",   detail: "逆先夏目(CV. 野島健児)、椎名ニキ(CV. 山口智広)、天満光(CV. 小林大紀)、羽風薫(CV. 細貝圭)、守沢千秋(CV. 帆世雄一)",   video: "xzQOScNCmeE",   start: 2,   end: 141,   },
  {   title: "BRIGHTEST STARS!!",   count: "5",   type: "original",   date: "2025-04-24",   work: "あんさんぶるスターズ！！",   singer: "ESオールスターズ",   detail: "逆先夏目(CV. 野島健児) ほか",   video: "InzSJ6v7Nrw",   start: 9,   end: 142,   }
];
