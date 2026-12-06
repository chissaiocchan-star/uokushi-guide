// 英語ページ(en.html)(2026-11-23)。事実は master.json と同じ。訪日のお客様向け。文章を直すときはこのファイルを直して node build_en.js
const fs = require('fs');
const h = fs.readFileSync('index.html', 'utf8');
const css = h.match(/<style>([\s\S]*?)<\/style>/)[1];
const URL = 'https://chissaiocchan-star.github.io/uokushi-guide/';
const GMAP = 'https://www.google.com/maps?cid=17396166259396505679';
const yen = n => '¥' + n.toLocaleString('en-US');
const courses = [
  ['Grilled skewers & small dishes', 4950, 'Sashimi, fish skewers, fried dishes and small plates. Finish with a noodle dish: Goto udon in sea bream broth, or Miwa somen noodles.'],
  ['Steamed-in-a-bamboo-basket (seiro-mushi) course with yellowtail', 5500, '9 dishes: appetizer, 4 kinds of sashimi, our signature 5-skewer assortment, fried dishes and steamed yellowtail with vegetables. Noodle finish as above.'],
  ['Sea bream broth shabu-shabu', 6050, 'Shabu-shabu in a broth made from sea bream bones. Finish with zosui rice porridge, Goto udon or Miwa somen noodles.'],
  ['Luxury small-plates course', 6600, '5 kinds of sashimi, 5 grilled skewers, fried dishes and several special plates. Noodle finish.'],
  ['Premium fish shabu-shabu course', 6600, '5 kinds of sashimi, skewers, fried dishes and shabu-shabu with a premium fish (changes with the season). Noodle finish.'],
  ['Yellowtail shabu-shabu course', 7150, '5 kinds of sashimi, skewers, fried dishes and yellowtail shabu-shabu. Finish with Goto udon or Miwa somen noodles.'],
];
const faq = [
  ['Is smoking allowed?', 'Yes. Every seat is a smoking seat. We do not have a non-smoking area. Guests under 20 are not admitted.'],
  ['Can I come alone?', 'Yes. Solo guests are welcome. Skewers can be ordered one at a time, so you can try several kinds of fish in small amounts.'],
  ['Do you have a private room?', 'No private room. For groups of 9 to 13, you can reserve the whole shop. Groups of 5 or more can sit at joined tables (up to 13 people).'],
  ['How do I reserve?', 'By phone (090-6530-7591) or with the reservation request form on our Japanese page. The form and the phone call are in Japanese, so a translation app helps. We confirm by phone or text message.'],
  ['What are the opening hours?', 'Mon-Thu 18:00-24:00 (last order 23:30). Fri, Sat and the day before a public holiday 18:00-01:00 (last order 24:00). Closed on Sundays and public holidays, and from Dec 31 to Jan 5 (open again on Jan 6).'],
  ['How do I pay?', 'Credit cards (VISA, Mastercard, JCB, AMEX, Diners) and PayPay are accepted. Electronic money is not accepted. A table charge (appetizer) of ¥330 per person applies.'],
];
const ld = {
  '@context': 'https://schema.org', '@type': 'Restaurant', name: 'Uokushi BAR (魚串BAR)', alternateName: ['魚串BAR', 'Sakana Kushi BAR', 'サカナクシバル'],
  url: URL + 'en.html', telephone: '+81-90-6530-7591', servesCuisine: ['Seafood', 'Izakaya', 'Grilled fish skewers'], priceRange: '¥¥',
  address: { '@type': 'PostalAddress', streetAddress: '2-3-5 Shinsaibashisuji, Chuo-ku, Nippon Fine Plaza 1F', addressLocality: 'Osaka', postalCode: '542-0085', addressCountry: 'JP' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '18:00', closes: '24:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday', 'Saturday'], opens: '18:00', closes: '25:00' },
  ],
};
const ldFaq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
const fig = (f, alt, cap, w, hh, mw) => `<figure style="margin:12px 0;text-align:center"><img src="img/${f}.jpg" alt="${alt}" width="${w}" height="${hh}" loading="lazy" style="max-width:${mw}%;height:auto;border-radius:8px"><figcaption class="vo">${cap}</figcaption></figure>`;
const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Uokushi BAR | Fish skewers & sea bream broth izakaya in Namba, Osaka</title>
<meta name="description" content="Izakaya near Namba and Shinsaibashi, Osaka. Fresh fish from Itoigawa, Niigata, served on skewers (from one skewer) and as sashimi, with sea bream broth dishes. Solo guests welcome. All seats smoking.">
<link rel="canonical" href="${URL}en.html">
<link rel="alternate" hreflang="ja" href="${URL}">
<link rel="alternate" hreflang="en" href="${URL}en.html">
<link rel="alternate" hreflang="ko" href="${URL}ko.html">
<link rel="alternate" hreflang="zh-Hant" href="${URL}zh.html">
<style>${css}
.back{font-size:.9rem;margin:0 0 12px}.vo{font-size:.9rem;color:var(--sub)}
</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script type="application/ld+json">${JSON.stringify(ldFaq)}</script>
</head>
<body>
<main>
<p class="back"><a href="./">日本語のページ（Japanese）</a> ・ <a href="ko.html">한국어</a> ・ <a href="zh.html">繁體中文</a></p>
<h1>Uokushi BAR (魚串BAR)<br>Fish skewers and sea bream broth, in Namba / Shinsaibashi, Osaka</h1>
<p class="lead">Uokushi BAR (pronounced "Sakana-kushi BAR") is a small izakaya with 15 seats. We serve fresh fish from Itoigawa in Niigata as sashimi and on skewers, and dishes made with sea bream broth.</p>
<ul class="chips"><li>4 min walk from Namba Station</li><li>Solo guests welcome</li><li>Skewers from 1 piece</li><li>All seats smoking</li><li>Whole shop for 9-13 people</li></ul>

<h2>What we serve</h2>
<p>Fish is delivered from Itoigawa, Niigata. We serve it as sashimi, on skewers (grilled or fried) and in sea bream broth dishes such as shabu-shabu, steamed egg custard and ramen. Skewers can be ordered one at a time.</p>
${fig('sashimi1', 'Sashimi assortment (the fish changes day by day)', 'Sashimi assortment. The fish changes day by day.', 1200, 900, 100)}
${fig('skewers1', 'Assortment of fish skewers (photo shows 4 servings)', 'An assortment of fish skewers. The photo shows 4 servings.', 900, 1200, 70)}
${fig('taishabu1', 'Sea bream sashimi and broth for shabu-shabu', 'Sea bream shabu-shabu: thin slices dipped in sea bream broth.', 900, 1056, 80)}
${fig('ramen2', 'Sea bream broth ramen', 'Sea bream broth ramen, often ordered as a finish.', 900, 1200, 62)}
<div class="card"><dl>
<dt>Sashimi assortment</dt><dd>from ¥1,540 per person (5 kinds, changes daily)</dd>
<dt>Signature 5-skewer assortment</dt><dd>¥1,100 (skewers can be ordered one at a time)</dd>
<dt>Sea bream broth shabu-shabu</dt><dd>from ¥2,070 per person</dd>
<dt>Sea bream broth steamed egg custard</dt><dd>from ¥610 (20-30 minutes)</dd>
<dt>Sea bream broth ramen</dt><dd>¥860</dd>
<dt>Draft beer / highball</dt><dd>¥660 / ¥660 (Hakushu highball ¥935)</dd>
<dt>Sake</dt><dd>from ¥880 per glass (the labels change)</dd>
</dl></div>
<p class="vo">The menu changes with the season. Prices include tax. A table charge (appetizer) of ¥330 per person applies.</p>

<h2>Set courses with 90 minutes of all-you-can-drink</h2>
<p>Every course includes 90 minutes of all-you-can-drink, and sake is included. Prices include tax and are per person. Please reserve in advance.</p>
<div class="card"><dl>
${courses.map(([n, p, c]) => `<dt>${n} — ${yen(p)}</dt><dd>${c}</dd>`).join('\n')}
</dl></div>

<h2>Seats, smoking and groups</h2>
<p>7 counter seats and 8 table seats (15 in total). Every seat is a smoking seat, and there is no non-smoking area. Guests under 20 are not admitted. We have no private room, but groups of 9 to 13 can reserve the whole shop.</p>
${fig('interior_counter', 'Counter seats and tables', 'Counter seats, with tables at the back.', 984, 984, 80)}

<h2>Hours, location and booking</h2>
<div class="card"><dl>
<dt>Hours</dt><dd>Mon-Thu 18:00-24:00 (last order 23:30)<br>Fri, Sat, day before a holiday 18:00-01:00 (last order 24:00)</dd>
<dt>Closed</dt><dd>Sundays and public holidays. Dec 31 to Jan 5 (open again on Jan 6)</dd>
<dt>Address</dt><dd>1F Nippon Fine Plaza, 2-3-5 Shinsaibashisuji, Chuo-ku, Osaka (大阪市中央区心斎橋筋2-3-5 日宝ファインプラザ1F)</dd>
<dt>Access</dt><dd>4 min walk from Namba Station, 6 min walk from Shinsaibashi Station</dd>
<dt>Phone</dt><dd><a href="tel:+819065307591">090-6530-7591</a> (from abroad: +81-90-6530-7591)</dd>
<dt>Payment</dt><dd>Credit cards (VISA, Mastercard, JCB, AMEX, Diners) and PayPay. No electronic money.</dd>
</dl></div>
${fig('exterior1', 'Entrance of Uokushi BAR with the sign and menu board', 'The entrance, with the sign and the menu board.', 1200, 900, 100)}
<p><a href="${GMAP}" rel="noopener">Open in Google Maps (reviews and directions)</a></p>

<h2>Questions</h2>
${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}

<p class="tel"><a class="call" href="tel:+819065307591">📞 Call 090-6530-7591</a><a class="form" href="./?src=en#reserve">Reservation request form (Japanese)</a></p>
<footer>Run by the owner of Uokushi BAR (魚串BAR / サカナクシバル). The information on this page is updated by the owner.</footer>
</main>
<script>/* page views and button taps (no personal data, no cookies) */(function(){var U="https://script.google.com/macros/s/AKfycbzwOrmQYyvTBEWDx_lvohvKEbrTwrjUKESbIUOj2nh_6VrBckz63sAJl-sNwAo5pfQ_/exec",P="en";function t(ev){try{navigator.sendBeacon(U,JSON.stringify({web_track:1,ev:ev,page:P,src:new URLSearchParams(location.search).get("src")||""}))}catch(e){}}t("view");document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(!a)return;var h=a.getAttribute("href")||"";if(h.indexOf("tel:")===0){t("tel")}else if(h.indexOf("#reserve")>-1){t("form_open")}})})();</script>
</body>
</html>
`;
fs.writeFileSync('en.html', page);
console.log('en.html', page.length, 'bytes');
