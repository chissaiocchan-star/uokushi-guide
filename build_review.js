// 口コミの下書きページ review.html を作る。選択肢は flow_apps_script/flow_reserve.gs の REV_CHOICES と同じにする
const fs = require("fs");
const U = "https://script.google.com/macros/s/AKfycbzwOrmQYyvTBEWDx_lvohvKEbrTwrjUKESbIUOj2nh_6VrBckz63sAJl-sNwAo5pfQ_/exec";
const G = "https://search.google.com/local/writereview?placeid=ChIJd2MichTnAGART_D2SAuZa_E";
const set = (name, legend, type, list) => `<fieldset><legend>${legend}</legend><div class="chips">` +
  list.map(v => `<label><input type="${type}" name="${name}" value="${v}"${type === "radio" ? " required" : ""}><span>${v}</span></label>`).join("") + `</div>` + (type === "checkbox" ? `<input class="other" name="${name}_other" maxlength="100" placeholder="ほかにあれば自由に（任意）" aria-label="${legend} 自由記入">` : "") + `</fieldset>`;
fs.writeFileSync(__dirname + "/review.html", `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>口コミの下書き｜魚串BAR</title>
<style>
body{margin:0;background:#faf7f0;color:#222;font:16px/1.7 "Hiragino Sans","Yu Gothic",system-ui,sans-serif}
main{max-width:560px;margin:0 auto;padding:20px 16px 48px}h1{font-size:1.25rem;color:#223a52;margin:0 0 6px}
fieldset{border:0;padding:0;margin:18px 0}legend{font-weight:700;margin-bottom:6px}
.chips{display:flex;flex-wrap:wrap;gap:8px}.chips input{position:absolute;opacity:0}.chips span{display:block;padding:8px 14px;border:1px solid #bbb;border-radius:999px;background:#fff}
.chips input:checked+span{background:#223a52;color:#fff;border-color:#223a52}.chips input:focus-visible+span{outline:3px solid #c8962c}
.other{margin-top:8px}.other,textarea{width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1px solid #bbb;border-radius:10px}
button,.btn{display:block;width:100%;box-sizing:border-box;text-align:center;font:inherit;font-weight:700;padding:14px;margin:10px 0;border-radius:10px;border:2px solid #223a52;background:#223a52;color:#fff;text-decoration:none}
.sub{background:transparent;color:#223a52}button:disabled{opacity:.5}small{color:#555}
</style></head><body><main>
<h1>鯛出汁と魚串のお店　魚串BAR</h1>
<p>ご来店ありがとうございます。かんたんな質問に答えると、参考の文章ができます。投稿にあたって参考にしてください。直してから、ご自身でGoogleマップに投稿してください。<br><small>投稿は任意です。割引や特典はありません。お帰りのあとでも大丈夫です。</small></p>
<a class="btn sub" id="direct" href="${G}">自分で書く（Googleマップを開く）</a>
<form id="f">
${set("rating", "全体の感想（必須）", "radio", ["とてもよかった", "よかった", "ふつう", "いまひとつ", "よくなかった"])}
<fieldset><legend>来店回数</legend><div class="chips"><label><input type="radio" name="visit" value="はじめて"><span>はじめて</span></label><label><input type="radio" name="visit" value="何回かある"><span>何回かある</span></label></div><input class="other" name="visit_count" inputmode="numeric" maxlength="4" placeholder="回数がわかれば：今回で何回目（任意）" aria-label="今回で何回目"></fieldset>
${set("scene", "どんな場面で", "checkbox", ["ひとりで", "友人と", "家族と", "仕事仲間と", "宴会・貸切", "2軒目"])}
${set("food", "食べたもの・飲んだもの", "checkbox", ["魚串", "お造り", "鯛出汁しゃぶしゃぶ", "ぶりしゃぶ", "せいろ蒸し", "〆の麺・ご飯", "日本酒", "焼酎・ハイボールなど"])}
${set("good", "よかった点", "checkbox", ["味", "魚の鮮度", "お酒", "店主の対応", "雰囲気", "値段", "たばこが吸える"])}
${set("bad", "気になった点", "checkbox", ["料理の提供時間", "席の広さ", "値段", "たばこの煙", "品ぞろえ"])}
<fieldset><legend>ひとこと（ご自分の言葉で。空欄でもOK）</legend><textarea name="note" rows="2" maxlength="200" aria-label="ひとこと"></textarea></fieldset>
<button id="make">下書きを作る</button>
</form>
<p id="msg" role="status"></p>
<div id="out" hidden>
<label for="t"><b>参考の文章</b></label>
<p><small>投稿にあたって、参考にしてください。ご自分の言葉に直して投稿していただいてかまいません。</small></p>
<textarea id="t" rows="7"></textarea>
<button id="go">コピーして、Googleマップの投稿画面へ</button>
<small>開いた画面で星の数を選び、文章の欄を長押しして「貼り付け」→「投稿」です。<br>お料理やお店の写真があれば、同じ画面の「写真を追加」から、ご自分でつけていただけます(任意)。</small>
</div>
</main><script>
(function(){
var U="${U}",G="${G}",$=function(i){return document.getElementById(i)},f=$("f");
function track(ev){try{navigator.sendBeacon(U,JSON.stringify({web_track:1,ev:ev,page:"review",src:new URLSearchParams(location.search).get("src")||""}))}catch(e){}}
track("view");$("direct").onclick=function(){track("review_direct")};
f.onsubmit=function(e){e.preventDefault();var d=new FormData(f),b={review_draft:1,rating:d.get("rating"),note:d.get("note"),visit:d.get("visit"),visit_count:d.get("visit_count")};
["scene","food","good","bad"].forEach(function(k){b[k]=d.getAll(k);b[k+"_other"]=d.get(k+"_other")});
$("make").disabled=true;$("msg").textContent="作っています…（10秒ほど）";track("review_draft");
fetch(U,{method:"POST",body:JSON.stringify(b)}).then(function(r){return r.json()}).then(function(r){if(!r.ok)throw 0;$("t").value=r.text;$("out").hidden=false;$("msg").textContent="";$("out").scrollIntoView({behavior:"smooth"})})
.catch(function(){$("msg").textContent="下書きを作れませんでした。お手数ですが、上の「自分で書く」からお願いします。"}).then(function(){$("make").disabled=false})};
$("go").onclick=function(){track("review_google");var t=$("t");
navigator.clipboard.writeText(t.value).then(function(){location.href=G},function(){t.select();$("msg").textContent="コピーできませんでした。文章を長押ししてコピーし、上の「自分で書く」から貼り付けてください。"})};
})();
</script></body></html>
`);
