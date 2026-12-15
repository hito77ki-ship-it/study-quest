# AI検索向けのサイト案内を公開内容と照合した記録

2026年12月16日、クロール・公開記事の内容・計測の3担当で点検した。

- 公開中の `llms.txt` からリンクされる89件はすべてHTTP 200。代表記事のcanonical、robots.txt、サイトマップを照合した。サイトマップの対象外だった `app.html` は noindex のアプリ本体で、検索対象のアプリ案内は `app-guide.html`。
- 運営者と編集部の担当は公開記事の署名で区別できる。サイト案内と運営者情報をそれに合わせ、制度の出典や調べた範囲を読者がたどれるようにした。主要な制作・検証の担当は日誌から確認できる。
- ゲストのブラウザ保存とGoogleログイン時の端末間同期を区別した。公開中のFP3級ガイドにアフィリエイトの表記があるため、運営者情報を差し替えた。
- 代表記事の旧タイトルを現行の見出しに合わせ、木工房の独自例題で学べる工業簿記の入口を追加した。
- 既存の計測記録からGoogleの生成AI専用レポートの表示と、GA4のChatGPT・Gemini経由セッションを別々に確認できた。今回の変更前の観測で、回答上の引用や変更の効果は集計していない。

[GoogleのAI検索ガイド](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)  
[OpenAIのクローラー案内](https://developers.openai.com/api/docs/bots)  
[Search Consoleの生成AI専用API](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)
