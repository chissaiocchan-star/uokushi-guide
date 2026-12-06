// 韓国語(ko.html)・繁体字中国語(zh.html)のページ(2026-12-07)。英語ページ(build_en.js)と同じ事実・同じ構成。
// 文章を直すときはこのファイルを直して node build_intl.js(build_site.js --apply でも実行される)
const fs = require('fs');
const h = fs.readFileSync('index.html', 'utf8');
const css = h.match(/<style>([\s\S]*?)<\/style>/)[1];
const URL = 'https://chissaiocchan-star.github.io/uokushi-guide/';
const GMAP = 'https://www.google.com/maps?cid=17396166259396505679';
const yen = n => '¥' + n.toLocaleString('en-US');
const PRICES = [4950, 5500, 6050, 6600, 6600, 7150];
const L = {
  ko: {
    lang: 'ko', file: 'ko.html',
    title: '魚串BAR(사카나쿠시 바) | 오사카 난바·신사이바시 생선 꼬치와 도미 육수 이자카야',
    desc: '오사카 난바·신사이바시의 이자카야. 니가타현 이토이가와에서 직송한 생선을 꼬치(1개부터 주문 가능)와 회로, 도미 육수 요리와 함께. 혼자서도 환영. 전 좌석 흡연 가능.',
    h1: '魚串BAR(사카나쿠시 바)<br>오사카 난바·신사이바시의 생선 꼬치와 도미 육수',
    lead: '魚串BAR(사카나쿠시 바)는 15석의 작은 이자카야입니다. 니가타현 이토이가와에서 직송한 신선한 생선을 회와 꼬치로, 그리고 도미 뼈로 우린 육수 요리를 제공합니다.',
    chips: ['난바역 도보 4분', '혼자서도 환영', '꼬치는 1개부터', '전 좌석 흡연 가능', '9~13명 가게 전체 대관'],
    h_food: '요리', food: '생선은 니가타현 이토이가와에서 직송합니다. 회, 꼬치(구이·튀김), 그리고 도미 육수 샤부샤부, 계란찜, 라멘 등으로 제공합니다. 꼬치는 1개씩 주문할 수 있습니다.',
    imgs: [['sashimi1', '모둠회(생선은 날마다 바뀝니다)', 1200, 900, 100], ['skewers1', '생선 꼬치 모둠(사진은 4인분)', 900, 1200, 70], ['taishabu1', '도미 육수 샤부샤부: 얇게 썬 도미를 도미 육수에 살짝 담가 드십니다.', 900, 1056, 80], ['ramen2', '마무리로 인기 있는 도미 육수 라멘', 900, 1200, 62]],
    menu: [['모둠회', '1인 ¥1,540부터(5종, 날마다 바뀝니다)'], ['대표 메뉴 꼬치 5종 모둠', '¥1,100(꼬치는 1개씩 주문 가능)'], ['도미 육수 샤부샤부', '1인 ¥2,070부터'], ['도미 육수 계란찜', '¥610부터(20~30분 소요)'], ['도미 육수 라멘', '¥860'], ['생맥주 / 하이볼', '¥660 / ¥660(하쿠슈 하이볼 ¥935)'], ['사케(일본주)', '1잔 ¥880부터(종류는 바뀝니다)']],
    menuNote: '메뉴는 계절에 따라 바뀝니다. 가격은 세금 포함입니다. 1인당 기본 안주(자릿세) ¥330이 있습니다.',
    h_course: '90분 음료 무제한 포함 코스', course: '모든 코스에 90분 음료 무제한(사케 포함)이 포함됩니다. 가격은 세금 포함, 1인 기준입니다. 사전 예약이 필요합니다.',
    courses: [['꼬치와 작은 요리 코스', '회, 생선 꼬치, 튀김, 작은 요리. 마무리는 도미 육수 고토 우동 또는 미와 소면.'], ['방어 세이로무시(대나무 찜) 코스', '9품: 전채, 회 4종, 대표 메뉴 꼬치 5종, 튀김, 방어와 채소 찜. 마무리 면 요리 포함.'], ['도미 육수 샤부샤부 코스', '도미 뼈 육수로 즐기는 샤부샤부. 마무리는 죽, 고토 우동 또는 미와 소면.'], ['고급 작은 요리 코스', '회 5종, 꼬치 5종, 튀김과 특별 요리 몇 가지. 마무리 면 요리 포함.'], ['고급 생선 샤부샤부 코스', '회 5종, 꼬치, 튀김, 고급 생선 샤부샤부(계절에 따라 바뀝니다). 마무리 면 요리 포함.'], ['방어 샤부샤부 코스', '회 5종, 꼬치, 튀김, 방어 샤부샤부. 마무리는 고토 우동 또는 미와 소면.']],
    h_seat: '좌석·흡연·단체', seat: '카운터 7석, 테이블 8석(총 15석). 전 좌석 흡연 가능하며 금연석은 없습니다. 20세 미만은 입장할 수 없습니다. 개별 룸은 없지만, 9~13명은 가게 전체를 대관할 수 있습니다.',
    seatImg: '카운터석, 안쪽에 테이블석이 있습니다.',
    h_info: '영업시간·위치·예약',
    info: [['영업시간', '월~목 18:00~24:00(라스트 오더 23:30)<br>금·토·공휴일 전날 18:00~01:00(라스트 오더 24:00)'], ['휴무', '일요일·공휴일. 12월 31일~1월 5일(1월 6일부터 영업)'], ['주소', '오사카시 주오구 신사이바시스지 2-3-5 닛포 파인 플라자 1층(大阪市中央区心斎橋筋2-3-5 日宝ファインプラザ1F)'], ['찾아오시는 길', '난바역 도보 4분, 신사이바시역 도보 6분'], ['전화', '<a href="tel:+819065307591">090-6530-7591</a>(해외에서: +81-90-6530-7591)'], ['결제', '신용카드(VISA, Mastercard, JCB, AMEX, Diners), PayPay. 교통계 전자화폐는 사용할 수 없습니다.']],
    extImg: '가게 입구. 간판과 메뉴판이 표시입니다.', gmap: 'Google 지도에서 보기(리뷰·길찾기)',
    h_faq: '자주 묻는 질문',
    faq: [['흡연할 수 있나요?', '네. 전 좌석 흡연 가능하며 금연석은 없습니다. 20세 미만은 입장할 수 없습니다.'], ['혼자 가도 되나요?', '네, 혼자 오시는 손님도 환영합니다. 꼬치는 1개씩 주문할 수 있어 여러 생선을 조금씩 맛보실 수 있습니다.'], ['개별 룸이 있나요?', '개별 룸은 없습니다. 9~13명은 가게 전체를 대관할 수 있습니다. 5명 이상은 테이블을 붙여 앉으실 수 있습니다(최대 13명).'], ['예약은 어떻게 하나요?', '전화(090-6530-7591) 또는 일본어 페이지의 예약 요청 양식으로 해 주세요. 양식과 전화는 일본어이므로 번역 앱을 이용하시면 편리합니다. 확인 연락은 전화 또는 문자 메시지로 드립니다.'], ['결제 방법은요?', '신용카드(VISA, Mastercard, JCB, AMEX, Diners)와 PayPay를 사용할 수 있습니다. 교통계 전자화폐는 사용할 수 없습니다. 1인당 기본 안주 ¥330이 있습니다.']],
    call: '📞 전화 090-6530-7591', form: '예약 요청 양식(일본어)', back: '일본어 페이지(日本語)',
    footer: '魚串BAR(사카나쿠시 바)의 점주가 운영하는 페이지입니다. 정보는 점주가 갱신합니다.',
  },
  zh: {
    lang: 'zh-Hant', file: 'zh.html',
    title: '魚串BAR｜大阪難波・心齋橋 魚串燒與鯛魚高湯居酒屋',
    desc: '大阪難波・心齋橋的居酒屋。新潟縣糸魚川直送的鮮魚，做成串燒（1串起點）與生魚片，搭配鯛魚高湯料理。歡迎一人光臨。全店可吸菸。',
    h1: '魚串BAR（Sakana-kushi BAR）<br>大阪難波・心齋橋的魚串燒與鯛魚高湯',
    lead: '魚串BAR（讀作 Sakana-kushi BAR）是一間只有15個座位的小居酒屋。我們將新潟縣糸魚川直送的新鮮魚貨做成生魚片和串燒，並提供用鯛魚骨熬煮高湯的料理。',
    chips: ['難波站步行4分鐘', '歡迎一人光臨', '串燒1串起點', '全店可吸菸', '9〜13人可包場'],
    h_food: '料理', food: '魚貨由新潟縣糸魚川直送。以生魚片、串燒（烤串・炸串），以及鯛魚高湯涮涮鍋、茶碗蒸、拉麵等方式提供。串燒可以1串為單位點餐。',
    imgs: [['sashimi1', '生魚片拼盤（魚種每天不同）', 1200, 900, 100], ['skewers1', '魚串燒拼盤（照片為4人份）', 900, 1200, 70], ['taishabu1', '鯛魚高湯涮涮鍋：將鯛魚薄片放入鯛魚高湯中輕涮。', 900, 1056, 80], ['ramen2', '收尾人氣料理：鯛魚高湯拉麵', 900, 1200, 62]],
    menu: [['生魚片拼盤', '每人 ¥1,540 起（5種，每天不同）'], ['招牌魚串燒5種拼盤', '¥1,100（串燒可單串點）'], ['鯛魚高湯涮涮鍋', '每人 ¥2,070 起'], ['鯛魚高湯茶碗蒸', '¥610 起（約需20〜30分鐘）'], ['鯛魚高湯拉麵', '¥860'], ['生啤酒 / 高球', '¥660 / ¥660（白州高球 ¥935）'], ['日本酒', '每杯 ¥880 起（酒款會更換）']],
    menuNote: '菜單依季節更換。價格含稅。每人另收小菜費（座位費）¥330。',
    h_course: '附90分鐘無限暢飲的套餐', course: '所有套餐皆附90分鐘無限暢飲（含日本酒）。價格含稅、以每人計。請事先預約。',
    courses: [['串燒與小菜套餐', '生魚片、魚串燒、炸物與小菜。收尾可選鯛魚高湯五島烏龍麵或三輪素麵。'], ['鰤魚蒸籠蒸套餐', '共9道：前菜、生魚片4種、招牌串燒5種、炸物、鰤魚與蔬菜蒸籠蒸。附收尾麵食。'], ['鯛魚高湯涮涮鍋套餐', '以鯛魚骨高湯享用的涮涮鍋。收尾可選雜炊粥、五島烏龍麵或三輪素麵。'], ['豪華小菜套餐', '生魚片5種、串燒5種、炸物與數道特別料理。附收尾麵食。'], ['高級魚涮涮鍋套餐', '生魚片5種、串燒、炸物與高級魚涮涮鍋（魚種依季節更換）。附收尾麵食。'], ['鰤魚涮涮鍋套餐', '生魚片5種、串燒、炸物與鰤魚涮涮鍋。收尾可選五島烏龍麵或三輪素麵。']],
    h_seat: '座位・吸菸・團體', seat: '吧台7席、桌席8席（共15席）。全店皆可吸菸，沒有禁菸區。未滿20歲不得入店。沒有包廂，但9〜13人可包下整間店。',
    seatImg: '吧台座位，後方為桌席。',
    h_info: '營業時間・地點・預約',
    info: [['營業時間', '週一〜週四 18:00〜24:00（最後點餐 23:30）<br>週五・週六・國定假日前一天 18:00〜01:00（最後點餐 24:00）'], ['公休', '週日・國定假日。12月31日〜1月5日（1月6日起營業）'], ['地址', '大阪市中央區心齋橋筋2-3-5 日寶Fine Plaza 1樓（大阪市中央区心斎橋筋2-3-5 日宝ファインプラザ1F）'], ['交通', '難波站步行4分鐘、心齋橋站步行6分鐘'], ['電話', '<a href="tel:+819065307591">090-6530-7591</a>（從海外撥打：+81-90-6530-7591）'], ['付款', '信用卡（VISA、Mastercard、JCB、AMEX、Diners）、PayPay。不接受交通系電子錢包。']],
    extImg: '店門口，以招牌和菜單看板為標誌。', gmap: '在 Google 地圖查看（評論・路線）',
    h_faq: '常見問題',
    faq: [['可以吸菸嗎？', '可以。全店皆可吸菸，沒有禁菸區。未滿20歲不得入店。'], ['一個人可以去嗎？', '可以，歡迎一人光臨。串燒可單串點，能少量品嚐多種魚。'], ['有包廂嗎？', '沒有包廂。9〜13人可包下整間店。5人以上可併桌入座（最多13人）。'], ['如何預約？', '請來電（090-6530-7591），或使用日文頁面的預約申請表單。表單與電話皆為日文，建議搭配翻譯App。我們會以電話或簡訊確認。'], ['可以用什麼付款？', '可使用信用卡（VISA、Mastercard、JCB、AMEX、Diners）與PayPay。不接受交通系電子錢包。每人另收小菜費 ¥330。']],
    call: '📞 撥打 090-6530-7591', form: '預約申請表單（日文）', back: '日文頁面（日本語）',
    footer: '本頁由魚串BAR店主經營，資訊由店主更新。',
  },
};
const alt = `<link rel="alternate" hreflang="ja" href="${URL}">
<link rel="alternate" hreflang="en" href="${URL}en.html">
<link rel="alternate" hreflang="ko" href="${URL}ko.html">
<link rel="alternate" hreflang="zh-Hant" href="${URL}zh.html">`;
const fig = ([f, cap, w, hh, mw]) => `<figure style="margin:12px 0;text-align:center"><img src="img/${f}.jpg" alt="${cap}" width="${w}" height="${hh}" loading="lazy" style="max-width:${mw}%;height:auto;border-radius:8px"><figcaption class="vo">${cap}</figcaption></figure>`;
const dl = rows => `<div class="card"><dl>\n${rows.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('\n')}\n</dl></div>`;
for (const [key, T] of Object.entries(L)) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'Restaurant', name: '魚串BAR', alternateName: ['Uokushi BAR', 'Sakana Kushi BAR', 'サカナクシバル'], inLanguage: T.lang,
    url: URL + T.file, telephone: '+81-90-6530-7591', servesCuisine: ['Seafood', 'Izakaya'], priceRange: '¥¥',
    address: { '@type': 'PostalAddress', streetAddress: '心斎橋筋2-3-5 日宝ファインプラザ1F', addressLocality: '大阪市中央区', postalCode: '542-0085', addressCountry: 'JP' },
  };
  const ldFaq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: T.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const page = `<!doctype html>
<html lang="${T.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${T.title}</title>
<meta name="description" content="${T.desc}">
<link rel="canonical" href="${URL}${T.file}">
${alt}
<style>${css}
.back{font-size:.9rem;margin:0 0 12px}.vo{font-size:.9rem;color:var(--sub)}
</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script type="application/ld+json">${JSON.stringify(ldFaq)}</script>
</head>
<body>
<main>
<p class="back"><a href="./">${T.back}</a> ・ <a href="en.html">English</a></p>
<h1>${T.h1}</h1>
<p class="lead">${T.lead}</p>
<ul class="chips">${T.chips.map(c => `<li>${c}</li>`).join('')}</ul>

<h2>${T.h_food}</h2>
<p>${T.food}</p>
${T.imgs.map(fig).join('\n')}
${dl(T.menu)}
<p class="vo">${T.menuNote}</p>

<h2>${T.h_course}</h2>
<p>${T.course}</p>
${dl(T.courses.map(([n, c], i) => [`${n} — ${yen(PRICES[i])}`, c]))}

<h2>${T.h_seat}</h2>
<p>${T.seat}</p>
${fig(['interior_counter', T.seatImg, 984, 984, 80])}

<h2>${T.h_info}</h2>
${dl(T.info)}
${fig(['exterior1', T.extImg, 1200, 900, 100])}
<p><a href="${GMAP}" rel="noopener">${T.gmap}</a></p>

<h2>${T.h_faq}</h2>
${T.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}

<p class="tel"><a class="call" href="tel:+819065307591">${T.call}</a><a class="form" href="./?src=${key}#reserve">${T.form}</a></p>
<footer>${T.footer}</footer>
</main>
<script>/* page views and button taps (no personal data, no cookies) */(function(){var U="https://script.google.com/macros/s/AKfycbzwOrmQYyvTBEWDx_lvohvKEbrTwrjUKESbIUOj2nh_6VrBckz63sAJl-sNwAo5pfQ_/exec",P="${key}";function t(ev){try{navigator.sendBeacon(U,JSON.stringify({web_track:1,ev:ev,page:P,src:new URLSearchParams(location.search).get("src")||""}))}catch(e){}}t("view");document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(!a)return;var h=a.getAttribute("href")||"";if(h.indexOf("tel:")===0){t("tel")}else if(h.indexOf("#reserve")>-1){t("form_open")}})})();</script>
</body>
</html>
`;
  // 禁止表記の自己チェック(焼き方・個室あり・糸魚川以外の産地)
  if (/炭火|숯불|炭烤|和歌山|全国/.test(page)) throw new Error(key + ': 禁止表記');
  if (T.courses.length !== PRICES.length) throw new Error(key + ': コース数');
  fs.writeFileSync(T.file, page);
  console.log(T.file, page.length, 'bytes');
}
