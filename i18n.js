// 日本語 / English の切り替え。画面の文言（UI）と、data.json の値の英訳（trData）を持つ。
// data.json は日本語のまま。決まった言い回しは、ここの辞書で英語にする。
// 辞書で訳しきれない文は data-en.json（AI による英訳。原文がキー）を引き、そこにもなければ原文の日本語で出す。

const UI = {
  ja: {
    title: "かけ流し日帰りマップ",
    desc: "日帰りで入れる源泉かけ流しの温泉を、塩素の有無まで調べた地図。循環ろ過の浴槽がある施設は入れていません",
    brandTitle: "最初の画面に戻る",
    tagline: "源泉かけ流しの日帰り温泉を、塩素の有無まで調べた地図",
    ruleShort: "ピンの色＝塩素、四角いピン＝サウナあり。加水・加温は可。",
    ruleSummary: "基準",
    ruleMore: "循環ろ過の浴槽が1つでもある施設は入れていません（加水・加温はしていても入れています）。塩素は「なし（公式）」が公式サイト・浴室の掲示・純温泉協会の認定、「なし（口コミ）」が口コミやブログの記述で、「不明」は根拠が見つからないか割れているものです。「塩素」は浴槽の湯に塩素などの消毒剤を入れているかで、湯を抜いた浴槽を清掃のときに消毒するのは含めません。浴室の掲示（温泉法の利用状況表示）の「消毒 有」は湯の消毒を指すので「あり」にしています。どの施設にも、何で確かめたかの根拠リンクと確認日を付けています。この分類は独自の基準によるもので、公的な認定ではありません。効能や安全を保証するものでもありません。情報は確認日時点のもので、変わっていることがあります。行く前に施設に確かめてください。",
    updated: (d) => "（データ更新 " + d + "）",
    search: "名前・地名で絞る",
    tabMap: "地図", tabList: "一覧", tabListN: (n) => "一覧 " + n + " 件",
    pickTitle: "どのあたりの温泉を見ますか？",
    pickNote: "選んだところを地図いっぱいに表示します。あとから地図の右下のボタンでいつでも切り替えられます。",
    pickPref: (g) => g + "のどこを見ますか？",
    count: (n) => n + " 件",
    allJapan: "全国を見る", japan: "全国", wholeRegion: (g) => g + "全体を見る",
    backToRegions: "← 地方の選択に戻る", chooseRegion: "地方を選ぶ",
    chlorine: "塩素", pinColor: "ピンの色", sauna: "サウナ", squarePin: "四角いピン",
    cl: { none: "なし", unknown: "不明", yes: "あり" },
    sa: { "あり": "あり", "なし": "なし" },
    saunaTag: "サウナあり",
    clTag: { "なし（公式）": "塩素なし（公式）", "なし（口コミ）": "塩素なし（口コミ）", "不明": "塩素不明", "あり": "塩素あり" },
    recirc: "循環", recircNone: "なし（全浴槽かけ流し）", kasui: "加水・加温", unconfirmed: "未確認",
    evidenceN: (n, d) => "根拠 " + n + " 件" + (d ? "・" + d + " 確認" : ""),
    kakenagashi: "かけ流し", price: "料金", hours: "営業", mizuburo: "水風呂",
    closed: "定休日", evidence: "根拠", checked: "確認日", jaNotes: "", jaHint: "",
    site: "サイト", route: "経路", tel: "電話", close: "閉じる",
    more: "詳細を見る", less: "概要に戻す", cardMore: "根拠・詳細",
    noHit: "検索に合う施設がありません。",
    noFilter: "表示する区分を選んでください（塩素とサウナで1つ以上ずつ）。",
    noneInView: (n) => "この範囲には該当する温泉がありません。地図を縮小するか動かしてください（全体で " + n + " 件）。",
    rest: (n) => "ほかに " + n + " 件あります。地図を拡大すると残りも出ます。",
    listCount: (n, all, max) => "地図の範囲に " + n + " 件（全体 " + all + " 件。サウナあり→なし、塩素なし→不明→ありの順" + (max ? "。上位 " + max + " 件を表示" : "") + "）",
    loadError: (s) => "読み込み失敗 (" + s + ")",
  },
  en: {
    title: "Kakenagashi Onsen Map",
    desc: "A map of day-use hot springs in Japan with free-flowing spring water (gensen kakenagashi), checked for chlorine. Places with recirculated baths are not listed.",
    brandTitle: "Back to the start screen",
    tagline: "Day-use hot springs in Japan with free-flowing spring water, checked for chlorine",
    ruleShort: "Pin color = chlorine, square pin = has a sauna. Added water or heating is allowed.",
    ruleSummary: "Criteria",
    ruleMore: "“Kakenagashi” means spring water flows through the bath and is not reused. Places with even one recirculated, filtered bath are not listed (places that add water or heat the water are). For chlorine, “none (official)” is based on the official site, a notice in the bathroom or Jun-Onsen Association certification; “none (reviews)” is based on reviews or blogs; “unknown” means we found no evidence or the evidence conflicts. “Chlorine” means chlorine or another disinfectant is added to the bath water. Disinfecting an empty bath during cleaning does not count. Each place has links to the evidence and the date it was checked. This is our own classification, not an official certification, and it does not guarantee health benefits or safety. Details are as of the date checked and may have changed, so please check with the facility before you go. Descriptions are translated from Japanese by AI and may contain mistakes. Names, addresses and evidence are in Japanese.",
    updated: (d) => " (Data updated " + d + ")",
    search: "Search prefecture",
    tabMap: "Map", tabList: "List", tabListN: (n) => "List (" + n + ")",
    pickTitle: "Where would you like to look?",
    pickNote: "The map will zoom to the area you choose. You can change it anytime with the button at the bottom right of the map.",
    pickPref: (g) => "Where in " + g + "?",
    count: (n) => n + (n === 1 ? " place" : " places"),
    allJapan: "See all of Japan", japan: "All Japan", wholeRegion: (g) => "See all of " + g,
    backToRegions: "← Back to regions", chooseRegion: "Choose a region",
    chlorine: "Chlorine", pinColor: "pin color", sauna: "Sauna", squarePin: "square pin",
    cl: { none: "None", unknown: "Unknown", yes: "Yes" },
    sa: { "あり": "Yes", "なし": "No" },
    saunaTag: "Sauna",
    clTag: { "なし（公式）": "No chlorine (official)", "なし（口コミ）": "No chlorine (reviews)", "不明": "Chlorine: unknown", "あり": "Chlorine: yes" },
    recirc: "Recirculation", recircNone: "None (all baths free-flowing)", kasui: "Added water / heating", unconfirmed: "Not confirmed",
    evidenceN: (n, d) => n + (n === 1 ? " source" : " sources") + (d ? " · checked " + d : ""),
    kakenagashi: "Free-flowing", price: "Price", hours: "Hours", mizuburo: "Cold bath",
    closed: "Closed", evidence: "Evidence (in Japanese)", checked: "Date checked", jaNotes: "Notes (in Japanese)", jaHint: "There are notes in Japanese. See the details.",
    site: "Website", route: "Directions", tel: "Call", close: "Close",
    more: "Show details", less: "Show less", cardMore: "Evidence & details",
    noHit: "No places match your search.",
    noFilter: "Turn on at least one option each for chlorine and sauna.",
    noneInView: (n) => "No matching places in this area. Zoom out or move the map (" + n + " in total).",
    rest: (n) => n + " more. Zoom in on the map to see them.",
    listCount: (n, all, max) => n + " in the map area (" + all + " in total). Sauna first, then no chlorine → unknown → chlorinated" + (max ? ". Showing the first " + max : ""),
    loadError: (s) => "Could not load the data (" + s + ")",
  },
};

const PREF_EN = {
  "北海道": "Hokkaido", "青森": "Aomori", "岩手": "Iwate", "宮城": "Miyagi", "秋田": "Akita", "山形": "Yamagata", "福島": "Fukushima",
  "茨城": "Ibaraki", "栃木": "Tochigi", "群馬": "Gunma", "埼玉": "Saitama", "千葉": "Chiba", "東京": "Tokyo", "神奈川": "Kanagawa",
  "新潟": "Niigata", "富山": "Toyama", "石川": "Ishikawa", "福井": "Fukui", "山梨": "Yamanashi", "長野": "Nagano", "岐阜": "Gifu", "静岡": "Shizuoka", "愛知": "Aichi",
  "三重": "Mie", "滋賀": "Shiga", "京都": "Kyoto", "大阪": "Osaka", "兵庫": "Hyogo", "奈良": "Nara", "和歌山": "Wakayama",
  "鳥取": "Tottori", "島根": "Shimane", "岡山": "Okayama", "広島": "Hiroshima", "山口": "Yamaguchi", "徳島": "Tokushima", "香川": "Kagawa", "愛媛": "Ehime", "高知": "Kochi",
  "福岡": "Fukuoka", "佐賀": "Saga", "長崎": "Nagasaki", "熊本": "Kumamoto", "大分": "Oita", "宮崎": "Miyazaki", "鹿児島": "Kagoshima", "沖縄": "Okinawa",
  "東北": "Tohoku", "関東": "Kanto", "中部": "Chubu", "近畿": "Kinki", "中国": "Chugoku", "四国": "Shikoku", "九州": "Kyushu",
};

// data.json に出てくる決まった言い回し。長いものから順に当てる
const PHRASES = {
  // 出典・確かさ
  "ニフティ温泉の「源泉かけ流し」分類のみが根拠": "based only on Nifty Onsen’s “kakenagashi” category",
  "ニフティ温泉の分類": "Nifty Onsen category", "ニフティの分類": "Nifty Onsen category",
  "ニフティの源泉かけ流し一覧に掲載": "listed as kakenagashi on Nifty Onsen",
  "ニフティの設備表示": "Nifty Onsen facility list", "ニフティのバッジ": "Nifty Onsen badge", "ニフティの特徴欄": "Nifty Onsen feature list",
  "ニフティに記載なし": "not stated on Nifty Onsen", "ニフティ温泉": "Nifty Onsen", "ニフティ": "Nifty Onsen",
  "源泉バンクの分類": "Gensen Bank category", "源泉バンク": "Gensen Bank", "純温泉協会": "Jun-Onsen Association",
  "県温泉協会": "prefectural onsen association", "県観光サイト": "prefectural tourism site", "観光協会": "tourist association", "観光局": "tourism bureau",
  "公式に記載なし": "not stated officially", "公式サイトなし": "No official website", "公式": "official", "口コミ": "reviews", "ブログ": "blog",
  "まっぷる": "Mapple", "るるぶ": "Rurubu", "ゆる～と": "Yuruto", "ゆる〜と": "Yuruto", "手がかり": "lead only",
  "要電話確認": "call to confirm", "電話で確認": "call to confirm", "要確認": "please confirm", "要問い合わせ": "please inquire", "要問合せ": "please inquire",
  "記載なし": "not stated", "未確認": "not confirmed", "不明": "unknown",
  // 湯使い
  "入浴に適した温度を保つため加水あり": "water added to keep a comfortable temperature",
  "蛇口で加水して湯温を調整": "bathers cool it with a tap", "加水用の蛇口あり": "tap for adding cold water", "熱いのでホースで加水して入る": "hot; bathers add cold water with a hose",
  "加水・加温なし": "no added water or heating", "加水加温なし": "no added water or heating", "加水・加温あり": "water added and heated",
  "加水なし": "no added water", "加水あり": "water added", "加温なし": "no heating", "加温あり": "heated",
  "循環・消毒なし": "no recirculation or disinfection",
  "天然温泉": "natural hot spring", "源泉かけ流し": "free-flowing spring water", "源泉掛け流し": "free-flowing spring water", "かけ流し": "free-flowing", "掛け流し": "free-flowing",
  "浴槽ごとの確認はしていない": "not checked bath by bath", "共同温泉の内湯のみ": "indoor bath of a communal bathhouse only", "源泉": "source",
  // 注意書き（文ごと）
  "塩素の有無は未確認": "Chlorine use is not confirmed", "塩素の有無は確認できていない": "Chlorine use could not be confirmed", "塩素の有無は確かめられなかった": "Chlorine use could not be confirmed",
  "塩素の情報なし": "No information on chlorine", "塩素の記載なし": "Chlorine is not mentioned", "塩素の記載は見つからなかった": "No mention of chlorine was found", "塩素の情報は見つからない": "No information on chlorine was found", "塩素は不明": "Chlorine use is unknown", "消毒は未確認": "Disinfection is not confirmed",
  "塩素なしは口コミからの判断": "“No chlorine” is judged from reviews", "公式には書いていない": "It is not stated officially",
  "行く前に電話で「浴槽の温泉に塩素消毒していますか」と聞く": "Call before you go and ask whether the bath water is chlorinated",
  "行く前に必ず電話で確かめる": "Always call to check before you go", "行く前に電話で確かめる": "Call to check before you go", "行く前に電話で確認する": "Call to check before you go", "行く前に電話で確認": "Call to check before you go",
  "lat/lng はニフティの座標(国土地理院の住所検索と照合)": "Map position is from Nifty Onsen, checked against the GSI address search",
  "座標はニフティの施設座標": "Map position is from Nifty Onsen", "座標はニフティ": "Map position is from Nifty Onsen", "座標は国土地理院": "Map position is from GSI (Geospatial Information Authority of Japan)",
  "かけ流しの根拠は一覧の分類(または口コミ)だけで": "The only evidence for free-flowing water is a listing category (or reviews)",
  "かけ流しの根拠が紹介文・分類だけで": "The only evidence for free-flowing water is a description or category", "かけ流しの根拠はニフティの分類のみで": "The only evidence for free-flowing water is Nifty Onsen’s category",
  "かけ流しの根拠はニフティの分類(または紹介文)だけで": "The only evidence for free-flowing water is Nifty Onsen’s category (or a description)",
  "地区の共同温泉(ジモ泉)": "Neighborhood communal bath", "一般の人も入れるが": "Open to visitors", "石けん・シャンプー・タオルは持参": "bring your own soap, shampoo and towel", "石鹸・シャンプーは持参": "Bring your own soap and shampoo",
  "熱めの湯が多く": "The water is often hot", "地元の人の入り方に従う": "please follow the locals’ bathing customs",
  "地元の「湯仲間」が管理する共同浴場で": "Communal bath run by a local residents’ group", "石鹸・シャンプー・シャワー・ドライヤーはない": "no soap, shampoo, showers or hair dryers",
  "入浴は無料だが賽銭箱に寸志(協力金)を入れる": "Bathing is free, but please leave a small donation in the box",
  "湯がかなり熱いことが多く": "The water is often very hot", "水で埋めてよいが入れる温度になったら水を止めるのがマナー": "you may add cold water, but turn it off once the bath is cool enough to enter",
  "深夜は入浴不可": "No bathing late at night", "浴室内は撮影禁止": "No photography in the bathing area",
  // 営業・定休
  "年中無休": "open year-round", "無休": "no regular closing days", "その他不定休": "other irregular days", "不定休あり": "some irregular closing days", "不定休": "irregular", "不定期": "irregular", "不定": "irregular", "定休日": "closed", "休館日": "closing days",
  "宿の営業日に準じる": "same as the inn’s operating days", "設備点検で休む日あり": "some closures for maintenance",
  "祝日の場合は翌平日": "next weekday if a holiday", "祝日の場合は翌日": "next day if a holiday", "祭日の場合は翌日": "next day if a holiday", "祝日なら翌日": "next day if a holiday", "祝日は翌日": "next day if a holiday",
  "祝日は営業し翌日休み": "open on holidays, closed the next day", "祝日の場合は営業": "open on holidays", "祝日は営業": "open on holidays", "祝日を除く": "except holidays", "祝日のときは変更あり": "may change on holidays",
  "メンテナンス休業あり": "closed at times for maintenance", "メンテナンス休館あり": "closed at times for maintenance", "臨時休業あり": "occasional temporary closures", "臨時休館あり": "occasional temporary closures",
  "冬季休業": "closed in winter", "冬期休業": "closed in winter", "冬季休館": "closed in winter", "冬季閉鎖": "closed in winter",
  "年末年始を除く": "except New Year holidays", "年末年始": "New Year holidays", "ゴールデンウィーク": "Golden Week", "お盆": "Obon", "元旦": "Jan 1", "元日": "Jan 1",
  "土・日・祝": "weekends and holidays", "土日祝日": "weekends and holidays", "土日祝": "weekends and holidays", "土日": "weekends", "休前日": "days before holidays", "祝日": "holidays", "休日": "days off", "平日": "weekdays", "毎日": "daily",
  "24時間": "24 hours", "日帰り入浴": "day-use bathing", "日帰り温泉": "day-use bathing", "日帰り": "day use", "立ち寄り湯": "day-use bathing", "立寄り湯": "day-use bathing", "立ち寄り": "day use", "外来入浴": "day-use bathing",
  "最終受付は": "last entry", "最終受付": "last entry", "最終入館は": "last entry", "最終入館": "last entry", "最終入場": "last entry", "最終退館": "leave by",
  "受付時間": "reception", "入浴受付": "reception", "受付は": "reception", "受付": "reception", "清掃時間": "cleaning", "は清掃で入浴不可": "closed for cleaning", "夏期": "summer", "冬期": "winter", "夏季": "summer", "冬季": "winter",
  "通常": "normally", "朝風呂": "morning bath", "要予約": "reservation required", "予約制": "by reservation",
  "大浴場": "large bath", "内湯": "indoor bath", "貸切露天風呂": "private open-air bath", "露天風呂": "open-air bath", "貸切家族風呂": "private family bath", "貸切風呂": "private bath", "貸切湯": "private bath", "家族風呂": "private family bath", "家族湯": "private family bath", "岩盤浴": "hot-stone bath", "サウナ": "sauna",
  // 料金
  "大人": "adults", "おとな": "adults", "小人": "children", "中人": "juniors", "子供": "children", "子ども": "children", "こども": "children", "一般": "general",
  "高校生以上": "high school age and up", "中学生以上": "junior high age and up", "小学生以上": "elementary school age and up", "小学生以下": "elementary school age and under", "中学生以下": "junior high age and under", "小学生未満": "under elementary school age", "小学生まで": "up to elementary school age",
  "小中学生": "elementary and junior high students", "高校生": "high school students", "中学生": "junior high students", "小学生": "elementary school students", "未就学児": "preschoolers", "乳幼児": "infants and toddlers", "幼児": "toddlers", "乳児": "infants",
  "無料": "free", "賽銭箱に寸志": "small donation in the box", "料金箱": "pay into the box", "無人": "unstaffed", "協力金": "donation", "入浴料": "bathing fee", "入浴のみ": "bathing only", "入湯税別": "bathing tax extra", "入湯税": "bathing tax", "税込": "tax included", "税別": "tax excluded", "現金のみ": "cash only",
  "回数券": "multi-ticket pass", "フェイスタオル付き": "face towel included", "タオル付き": "towel included", "バスタオル貸出": "bath towel rental", "バスタオル": "bath towel", "フェイスタオル": "face towel", "タオル販売": "towel for sale", "タオルセット": "towel set", "レンタルタオル": "rental towel", "タオル": "towel", "延長": "extension",
  "市内の方": "city residents", "市外の方": "non-residents",
  // サウナ・水風呂
  "男女ともサウナあり": "sauna for both men and women", "サウナあり": "has a sauna", "小さめのサウナ": "small sauna", "サウナイキタイの登録で": "per Sauna Ikitai:", "サウナイキタイの検索一覧で": "per Sauna Ikitai:", "サウナイキタイの一覧": "Sauna Ikitai listing", "サウナイキタイ": "Sauna Ikitai",
  "温度・水源は不明": "temperature and source unknown", "温度・水源は未確認": "temperature and source not confirmed", "温度不明": "temperature unknown", "地下水": "groundwater",
  "岩盤浴あり": "hot-stone bath available", "露天風呂なし": "no open-air bath", "タオルなし": "without towel", "冬期休業あり": "closed in winter", "冬季休業あり": "closed in winter",
  "あり": "yes", "なし": "none",
};
const PHRASE_KEYS = Object.keys(PHRASES).sort((a, b) => b.length - a.length);
const PHRASE_RE = new RegExp(PHRASE_KEYS.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = { "月": "Mon", "火": "Tue", "水": "Wed", "木": "Thu", "金": "Fri", "土": "Sat", "日": "Sun", "祝": "holidays" };
const ordinal = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
const HAS_JA = /[\u3040-\u30ff\u3400-\u9fff々〆]/;
const T = "\\d{1,2}:\\d{2}";

// 数字・時刻・曜日など、形の決まった書き方。上から順に当てる
const PATTERNS = [
  [/(?<![\d:])(\d{1,2})\s*[-–]\s*(\d{1,2})時(?![間\d半])/g, "$1:00–$2:00"],
  [/(\d+)時間/g, " $1 hr "],
  [/(\d+)時半/g, "$1:30"],
  [/(\d+)時(\d+)分/g, (_, h, m) => h + ":" + m.padStart(2, "0")],
  [/(\d+)時/g, "$1:00"],
  [/午後\s*(\d+):(\d\d)/g, (_, h, m) => (+h < 12 ? +h + 12 : h) + ":" + m],
  [/午前\s*(\d+:\d\d)/g, "$1"],
  [new RegExp("(" + T + ")から(?=" + T + ")", "g"), "$1–"],
  [new RegExp("(?<!–\\s*)(" + T + ")から", "g"), " from $1 "],
  [new RegExp("(" + T + ")\\s*(?:最終受付|受付終了)(?!\\s*[:は]?\\s*\\d)", "g"), " last entry $1 "],
  [new RegExp("受付終了\\s*(" + T + ")", "g"), " last entry $1 "],
  [new RegExp("(–\\s*" + T + ")まで", "g"), "$1 "],
  [new RegExp("(" + T + ")(?:まで|迄)", "g"), " until $1 "],
  [new RegExp("翌(?:日|朝)?(" + T + ")", "g"), "$1 (next day)"],
  [/(\d{4})年(\d{1,2})月(?:時点|現在)/g, (_, y, m) => " as of " + MONTHS[m - 1] + " " + y + " "],
  [/(\d{4})年(\d{1,2})月(\d{1,2})日/g, (_, y, m, d) => " " + MONTHS[m - 1] + " " + d + ", " + y + " "],
  [/(\d{4})年(\d{1,2})月/g, (_, y, m) => " " + MONTHS[m - 1] + " " + y + " "],
  [/(\d{4})年/g, " $1 "],
  [/毎月(\d+)日((?:・\d+日)*)/g, (_, a, rest) => " " + [a, ...(rest.match(/\d+/g) || [])].map((n) => ordinal(+n)).join(", ") + " of every month "],
  [/(\d{1,2})月(\d{1,2})日/g, (_, m, d) => " " + MONTHS[m - 1] + " " + d + " "],
  [/(\d{1,2})月(上旬|中旬|下旬|末)?/g, (_, m, p) => " " + ({ "上旬": "early ", "中旬": "mid-", "下旬": "late ", "末": "end of " }[p] || "") + MONTHS[m - 1] + " "],
  [/(?:毎月)?第(\d)((?:\s*[・、,]\s*第?\d(?!\d|:))*)(?=\s*[月火水木金土日])/g, (_, a, rest) => " " + [a, ...(rest.match(/\d/g) || [])].map((n) => ordinal(+n)).join(" & ") + " "],
  [/毎週(?=[月火水木金土日])/g, " every "],
  [/([月火水木金土日])曜日?/g, (_, d) => " " + DAYS[d] + " "],
  [/([\d,]+)円?\s*–\s*([\d,]+)円/g, " ¥$1–$2 "],
  [/([\d,]+)円/g, " ¥$1 "],
  [/(\d+)(?:歳|才)以上(\d+)(?:歳|才)以下/g, " age $1–$2 "],
  [/(\d+)(?:歳|才)以上/g, " age $1+ "],
  [/(\d+)(?:歳|才)未満/g, " under $1 "],
  [/(\d+)(?:歳|才)以下/g, " age $1 and under "],
  [/(\d+)(?:歳|才)/g, " age $1 "],
  [/(\d+)分/g, " $1 min "],
  [/(\d+)枚綴り/g, " $1-ticket "],
  [/(\d+)件/g, " ×$1 "],
  [/男(?=\d+℃)/g, " men "], [/女(?=\d+℃)/g, " women "],
];

function normalizeJa(s) {
  return String(s).normalize("NFKC").replace(/[〜~～ー−‐-](?=\s*(?:翌|午後)?\s*\d)/g, (c) => (c === "-" ? "-" : "–")).replace(/[〜~～]/g, "–");
}

// 1つの値を英語にする。日本語が少しでも残ったら null（呼ぶ側が原文を出す）
function trData(value) {
  let s = normalizeJa(value);
  for (const [re, to] of PATTERNS) s = s.replace(re, to);
  // 「露天風呂あり」のように前の言葉に付いた「あり・なし」は、単独の yes / none にすると文が壊れるので訳さない
  s = s.replace(PHRASE_RE, (m, at, all) => ((m === "あり" || m === "なし") && HAS_JA.test(all[at - 1] || "") ? m : " " + PHRASES[m] + " "));
  s = s.replace(/(^|[\s・、,(/–])([月火水木金土日祝])(?=$|[\s・、,)(/–\d])/g, (_, a, d) => a + " " + DAYS[d] + " ");
  s = s.replace(/【([^】]*)】/g, "$1: ").replace(/「\s*/g, " “").replace(/\s*」/g, "” ").replace(/^\s*・/, "").replace(/(?:\s*[・、])+/g, ", ").replace(/。/g, ". ");
  if (HAS_JA.test(s)) return null;
  s = s.replace(/\(/g, " (").replace(/\s+/g, " ").replace(/\s+([,.):;])/g, "$1").replace(/([([])\s+/g, "$1").replace(/\s+\]/g, "]").replace(/([a-z]):(?=[\d¥])/g, "$1: ").replace(/\s*–\s*/g, "–").replace(/,(\s*,)+/g, ",").replace(/(?<!\d)\s*\/\s*|\s*\/\s*(?!\d)/g, " / ").replace(/(¥(?:[\d,–]*\d)) (?=[a-z])(?!until|from)/g, "$1, ").trim().replace(/[.,]$/, "");
  s = s.replace(/(^|\. )([a-z])/g, (_, a, c) => a + c.toUpperCase());
  return s || null;
}
