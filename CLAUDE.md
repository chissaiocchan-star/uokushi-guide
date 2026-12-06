# uokushi-guide

魚串BAR（大阪・心斎橋）の「全席喫煙可」の案内ページ（静的HTML1枚）。AI検索（ChatGPT・Gemini）と検索エンジンに、お店の公式の事実を1か所で読んでもらうための受け皿。

## 構成
- `index.html` … 本体。日本語＋英語。FAQPage と Restaurant の構造化データ（JSON-LD）入り
- 本番: 未公開（2026-10-21作成。公開はオーナーの許可後。無料のFirebase Hosting予定）

## 注意点
- 事実は `~/uokushi-bar-system/flow_c/competitor_analysis.py` の OWN_FACTS とRetty（情報の正本）に合わせる。変えるときはRetty→全サイト→このページの順
- 他店の名前・情報は載せない（確認できない）。お店自身の公式ページであることを明記する（中立を装わない）
- 焼き方（炭火・遠赤外線）には触れない。標準語・一人称「私」。関西弁と「スタッフ一同」は禁止
- 営業時間・定休日・コース価格が変わったら、このページも直す（食い違いはAIが「不定休」と読む原因になる）
- 韓国語 ko.html・繁体字中国語 zh.html は build_intl.js で生成(build_site --apply で実行)。英語 en.html は build_en.js(手動実行)。お知らせ(master.json notice)は ja/en/ko/zh
