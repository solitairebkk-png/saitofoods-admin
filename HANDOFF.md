# サイトウフーズ 新バックエンド 引き継ぎ資料(HANDOFF)

最終更新: 2026-12-20(下書き)
対象リポジトリ: `solitairebkk-png/saitofoods-admin`

> **このファイルの使い方**
> 新しく入る人(またはAI)が、最初にこれ1枚を読めば全体像がつかめることを目指しています。
> 【要確認】【要実施】などの印は、記録だけでは現状を断定できない、または未完了の項目です。社長(Makoto)に確認してください。
>
> **このファイルに書かないもの(公開リポジトリのため)**
> 合言葉(STAFF_TOKEN / SLIP_STAFF_TOKEN)、各種APIキー、パスワード、ドメインの移管コード、
> 管理者アカウントの一覧、外部サービスのログイン情報。
> これらは非公開のGoogleドキュメント「引き継ぎ(非公開)」に別に保管します。【要作成】

---

## 1. 何のシステムか

サイトウフーズ(バンコクの日本食宅配、1997年創業)の注文・配送・売上管理システムです。
旧EC-CUBE(PHP/MySQL、業者管理)から全面移行し、社長がClaudeと一緒に作りました。
2026-09-27に本番切替が完了し、saitofoods.com で稼働しています。
旧EC-CUBEのバックアップ(DBダンプ・public_html・Docker設定)は社長のGoogleドライブ「ECCUBEBACKUP2026」とPCに保管済みです。業者との関係は終了しています。

方針は「外部業者に依存せず、安い固定費で自前運用する」ことです。

## 2. 全体構成

| 役割 | 使っているもの |
|---|---|
| 画面(フロント) | GitHub Pages(静的HTML。このリポジトリ) |
| データベース・認証・画像保存 | Supabase(Proプラン) |
| メール送信・LINE通知・定期処理 | Google Apps Script(GAS) |
| 帳簿・集計・バックアップ先 | Googleスプレッドシート / Googleドライブ |
| 確認メール・再設定メール | Resend(Freeプラン) |
| ドメイン | Namecheap |
| 地図(フッター) | Google Maps JavaScript API(Google Cloud) |

- Supabase プロジェクトID: `sdjgmgyghnlpqydrnllj`
- 独自ドメイン: saitofoods.com(本番)
- テスト環境: order.saitofoods.shop(同じリポジトリを指す)
- スタッフ側のログインは専用のstorageKey(`sb-saitofoods-staff-auth`)を使い、お客様側のログインとは分離しています。

## 3. 画面一覧(このリポジトリ)

**お客様向け**
index.html(トップ) / product_list.html / cart.html / mypage.html / receipt.html(伝票・領収) / terms.html / user_guide.html

**スタッフ向け**
- orders.html: 注文管理の中心。上部メニューの上段一番左は常に「Settings」。
- local_order.html: 電話・店頭注文の入力と編集。
- product_control.html / product_reorder.html / category_control.html: 商品・カテゴリ管理。
- customer_control.html / customer_history.html: 顧客管理。
- stock_sync.html: 在庫同期。
- sales_summary.html: 1日単位の売上サマリー。
- item_report.html: 期間指定の商品別販売個数レポート(エリア別内訳、CSV出力)。
- receivables.html: 売掛一覧PDFのアップロードとカレンダー閲覧。
- settings.html: 各種設定、お知らせ管理(日本語から英語への自動翻訳ボタンつき)。

orders.html / local_order.html はタイ人スタッフが使うため、日本語表記を使わず英語・タイ語に統一しています。
**そのほか、リポジトリにあるファイル(名前から分かる範囲。詳細は各ファイルを確認してください)**
- delivery.html / delivery_map.html: 配送スタッフ用(配達完了の記録、配送地図)。
- staff_pay.html: 配送スタッフの報酬ポイント集計。
- pos.html / pos_plaa.html: 店頭レジ(自作POS)。pos_print_test.html / pos_text_test.html は印刷テスト用。
- label_designer.html / label_test.html: ラベルプリンター用のシール印刷。
- consignment_admin.html / consignor.html: 委託販売の管理画面と委託者用画面。
- plaa_items.html: プラータピアン商品。
- survey-harmoniq.html: ハーモニック向け配送方式アンケート(回答はSupabase)。
- privacy.html / migration_guide.html / line-guide-df6dc6ea.html: 規約・移行案内・LINE案内。
- chat.js / contact.js / i18n.js / point-days.js: 共通スクリプト。
- products/ と en/products/: 商品ごとの静的ページ(SEO用)。feeds/ は Google Merchant Center 用の商品フィード(merchant-ja.xml / merchant-en.xml)。
- sitemap.xml / robots.txt: 検索エンジン向け。robots.txt は公開状態(Allow)です。
- scripts/, slip/, rice/ フォルダと rice.html: 補助スクリプト、スリップ関連、お米入力。
- **自動更新(GitHub Actions)**: `.github/workflows/build-product-pages.yml` が、毎朝6時(タイ時間)にSupabaseの公開中の商品から、商品ページ(`products/`、`en/products/`)、Google Merchant Center用フィード(`feeds/`)、`sitemap.xml` を作り直し、変更があるときだけsaitofoods-bot名義で自動コミットします。GitHubの「Actions」タブの「Run workflow」で手動実行もできます。これらのファイルは手で直さず、元になる商品データ(Supabase)か `scripts/build-product-pages.mjs` を直してください。

## 4. データベース(Supabase)の要点

**主なテーブル**
announcements / areas / blocked_time_slots / categories / condominiums / coupons / customer_favorites / customers / holidays / order_items / orders / pattaya_delivery_days / point_rate_rules / points_ledger / product_categories / products / settings / staff / sriracha_delivery_days
(2026-08時点の一覧です。その後、receivables_uploads、plaa_tapian_sales、survey_harmoniq_delivery、private_settings などが増えています。バックアップ対象は全30テーブルです。)

**主なRPC(データベース関数)**
- place_order: お客様の注文確定。在庫チェックと減算、ポイント処理をここで行います。
- place_out_of_area_order: 配送エリア外の注文(受注のみ、送料などは手動対応)。
- cancel_own_order: お客様のセルフキャンセル。ポイントと在庫を戻します。
- update_own_order_schedule: お客様のセルフ配送日時変更。
- staff_cancel_order / staff_delete_order: スタッフ側のキャンセル・削除。在庫とポイントを1トランザクションで戻します。
- adjust_stock: local_order.html からの在庫差分調整。

**重要な設計ルール**
- 重量商品(量り売り)の `price` は、重量確定前は目安価格、確定後は合計金額です。`unit_price` は常に真の単価です。ここを取り違えると金額が二重計算になります。
- 在庫は、量り売りもパック数(カートの数量)で、注文確定時に減らします。キャンセル・削除時は元に戻します。
- 入金は `paid_amount`(累計入金額)と `total_amount` の比較で、未入金/一部入金/完済を判定します。
- 顧客の移行用キーは `legacy_customer_id` / `legacy_product_id` です(SKUや商品コードではありません)。
- セキュリティは RLS(行レベルセキュリティ)と SECURITY DEFINER の RPC で守っています。画面側のチェックだけに頼らないでください。

**既知の落とし穴**
- Supabaseは標準で1000行までしか返しません。`.range()` で取得しています(product_control.html と product_reorder.html は商品数が1000未満の間だけ例外)。
- 割引・ポイントを差し引かずに `total_amount` を上書きしないでください(過去にバグがありました)。
- 新規登録の確認メールが iCloud宛のみ Apple に拒否されます。iCloudの方はSupabaseで確認済みに手動更新して対応しています。
- 大量登録時にパスワード再設定メールが届きにくいことがあります。恒久策(独自SMTPの導入)は【未着手】です。

## 5. 業務ルール(システムに入っているもの)

- 定休日は日曜と、タイの祝日の一部。年末年始休業は 12/30〜1/3。
- 送料: 600バーツ以上は無料、未満は送料をいただきます。編集のたびに自動で再計算します。
- 当日配送(バンコク)の締切は17:00。シラチャ・パタヤの当日受付は朝8:00まで。
- ポイント: 付与1%、1ポイント=1バーツ。新サイトに登録済みのお客様のみ、最後の買い物から60日で失効します(毎日自動処理)。カード決済・店舗受け取りは付与なしです。
- 店舗受け取り(Store Pickup): 最低金額なし。スタッフ画面ではWalk-inタブに入ります。
- 配送エリア外の注文: 受注のみシステム化します。配送業者への送料実費は売上に含めません。
- 追加注文(addto)機能は廃止しました。追加は、スタッフが local_order.html で同じ注文に直接追加します。
- 注文のキャンセル・削除は、本人(管理者アカウントの1つ)のみに限定する運用です。
- 売上は、ポイント使用分を引いた後の金額です(伝票最後の集金額の合計)。
- 支払い: QR(PromptPay)、銀行振込、現金。事前払いを増やすため、置き配や支払い済みの判子運用にしています。未入金には「Not Collected」ボタンと自動リマインドメールがあります。

## 6. 関連システム(このリポジトリの外にあるもの)

| システム | 内容 |
|---|---|
| saito-slip-upload(slip.saitofoods.shop) | お客様のスリップアップロード。Claude Visionで自動照合し、GASからSupabaseへ書き込みます。2027年6月がドメイン期限で、saitofoods.com へ移す計画があります。 |
| スリップ管理(admin_slip.html、GAS) | SCB入金SMSをMacroDroid経由でGASに送り、LINEグループとスリップ管理に反映します。 |
| saito-foods-inquiry(Render) | FastAPI+Supabase。メール・スリップ管理です。Renderは外部へのSMTPを拒否するため、メール送信はGAS経由です。 |
| LINE公式アカウント | 「saitoscb」(入金通知)と「Saito Report」(日報・大戸屋の確認通知)。無料枠は月300通なので注意してください。 |
| Netlify 個人アプリのハブ | 各種アプリへのリンク集(hub.saitofoods.shop)。 |
| Morning Briefing / 日報 / 大戸屋お米注文など | GASアプリ群。お米は新しい店舗列を自動で合算する作りです。 |

別プロジェクトとして、楽GO!(rakugo.store)があります。**サイトウフーズ本体とは別物なので混同しないでください**。現在は未稼働で、Supabaseは別組織(saitofoods-free)に移してあります。

## 7. バックアップ(2026-10-18に整備)

- GitHubコード: 毎週日曜にGASがzip化し、ドライブ「saitofoods-github-backup」へ(最新8世代)。対象は saitofoods-admin と saito-slip-upload。
- GASコード: 毎週日曜にJSON化し、ドライブ「saitofoods-gas-backup」へ(最新6世代)。対象は solitairebkk@gmail.com 上の24プロジェクト。他の2アカウント分は【未対応】です。
- Supabase: supabase_backup.gs が毎週月曜3時台に全30テーブルをCSVで保存します(2年分)。
- **復旧テストはまだ実施していません。** 年に1回は、バックアップから別の無料プロジェクトに戻せるか試すことを推奨します。【要実施】

## 8. 画面を作るときの方針

- 修正は、ファイル全体を差し替える形で渡します(社長はコードを読まないため)。
- 表の行の「編集」ボタンは、行の左端に置きます。
- スタッフ画面は英語・タイ語、お客様画面は日本語・英語。
- 社長はスマホで管理画面を触る機会が多いです。モバイル表示の最適化は【未対応】です。
- 重要なデータ変更(キャンセル・削除・金額)は、必ず確認を入れて、RPC側でも権限を確認します。

## 9. 未完了・要確認の一覧

- 複数のGoogleアカウント(個人Gmail、Live、Workspace)にGASが分散しており、社長に何かあると止まる状態です。第二管理者を追加するか、緊急連絡先を信頼できる1人に託す必要があります。
- 独自SMTP(Resend等)の本格導入。
- saitofoods.shop 系ドメインの整理(slip.saitofoods.shop の移行)。
- Loyverse POS は2026-11-12に運用終了を決定し、自作レジアプリへの置き換えを計画中です。
- 2026-12-20の下書き作成時は、リポジトリ内のファイルまでは精査していません。pos.html、delivery.html、consignment_admin.html などの仕様は、このファイルに十分書けていません。新しい機能を作ったら、ここに1〜2行ずつ足してください。【要更新】

## 10. 困ったときの最初の確認先

1. 画面がおかしい → ブラウザの開発者ツールのコンソールでエラーを見る(多くはSupabaseのRLSか入力値の問題です)。
2. 注文の金額がおかしい → `orders.total_amount` と `order_items.price` / `unit_price` の関係(4章)を確認する。
3. メールやLINEが届かない → 該当GASの実行ログ、Resendの管理画面、LINEの月間送信数を確認する。
4. データを戻したい → 7章のバックアップから戻す。
