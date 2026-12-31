# FP3級３分野の練習と既存説明の確認

[実行前の判断記録](../decisions/20261231-fp3-tax-property-inheritance-practice.md)に基づき、各記事に主問・追加問・開閉式解答を実装した。

- 税金では、入院給付金のうち入院費を超える額を別の通院費から引かない。本文の要点、FAQ、FAQの構造化データもこの条件に合わせた。例題では補てん後の医療費12万円から、総所得金額等に応じて９万円または10万円を差し引く。[国税庁 No.1120](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1120.htm)
- 不動産では、道路幅４m・６mの両方で建築面積の上限は120㎡。延べ面積の上限は320㎡・400㎡になり、同じ建物案を異なる上限で判断できる。[川崎市の形態制限の解説](https://www.city.kawasaki.jp/500/page/0000017991.html)
- 相続では、兄弟姉妹の順位に進む前に直系尊属を確認するよう既存の順位表を修正した。例題では、家族構成が変わると基礎控除は4,800万円・4,200万円、課税遺産総額は300万円・900万円になる。[国税庁 No.4132](https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4132.htm)・[No.4152](https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4152.htm)

一次資料と計算の独立確認を行った。幅390pxと1,280pxのライト・ダーク表示で、トップから３記事へ進み、６問の解答を開閉した。４つの一次資料リンクはHTTP 200。記事の更新日３面、日誌と記事検索の生成データ、コンテンツ品質およびAdSenseポリシーのローカルチェックに合格した。

[変更内容と公開手続き（PR #579）](https://github.com/hito77ki-ship-it/study-quest/pull/579)
