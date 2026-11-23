// 新年会ページ(shinnenkai.html)を、忘年会ページ(bonenkai.html)から作る(2026-11-23)。bonenkai.html を先に作ってから実行する
const fs=require('fs');
let h=fs.readFileSync('bonenkai.html','utf8');
const NAV='<a href="bonenkai.html">忘年会・貸切</a>';
const KEEP='@@NAV@@';
h=h.split(NAV).join(KEEP);
h=h.split('忘年会').join('新年会');
h=h.split(KEEP).join(NAV+'｜<a href="shinnenkai.html">新年会・貸切</a>');
h=h.replace('bonenkai.html"><link','shinnenkai.html"><link'); // 念のため(通常は下の置換で足りる)
h=h.replace('<link rel="canonical" href="https://chissaiocchan-star.github.io/uokushi-guide/bonenkai.html"','<link rel="canonical" href="https://chissaiocchan-star.github.io/uokushi-guide/shinnenkai.html"');
h=h.split('src=bonenkai&people=9').join('src=shinnenkai&people=9');
h=h.replace('P="bonenkai"','P="shinnenkai"');
const note='<p class="lead" style="font-weight:700">新年会は、1月6日（水）の営業開始以降のご予約を承ります。年末年始は12/31〜1/5がお休みです。</p>\n';
const lead='<p class="lead">';
const i=h.indexOf(lead);const j=h.indexOf('</p>\n',i)+5;
h=h.slice(0,j)+note+h.slice(j);
if(h.split(NAV).join('').includes('忘年会'))throw Error('忘年会 が残っています(ナビ以外)');
fs.writeFileSync('shinnenkai.html',h);
console.log('shinnenkai.html',h.length,'bytes');
