# izakanpai 正式公開に向けたリリース判定表 — 2026-11-22 PHT

> **2026-11-23 08時台・最新差分**：`handoff/APP_STORE_GPT_EXECUTION_20261123.md`。既存変更影響選別41ファイル→スモーク21コマンド。初回20 PASS/1 FAILは、Native index/manageの改行混在（機能内容は同一）を原因確認してLF統一し、対象192/192 PASS。修正後スモーク **21/21コマンドPASS、同一ソース指紋・exit0**。App Store掲載27/27、Privacy50/50、iOS readiness45/45、Subscription27/27の合計149/149ローカルチェックPASS。審査用teat/appreviewの唯一owner/課金紐付けをremote D1で再読戻し（書込み0、期限内Pro 0）。4公開URLはHTTP200。日英10画面の販促見出しコピー案はmetadataへ追加したが英語画像は未描画。**公開版SHA固定、iOSビルド、Apple/RC商品現在値、StoreKit E2E、ASC入力・審査・公開は引き続き未完了**。本人の実機QA実施歴を維持し、ローカルPASSを正式QAへ計上しない。

> **2026-11-23 継続分**：`handoff/APP_STORE_GPT_EXECUTION_20261123.md` に実施証拠。既存の掲載画像ZIP20枚を再取得・SHA20/20・寸法20/20・全スロット目視、店舗名や売上等の本人公開承認は未完了。ローカルの追加5/5検証PASS（正式QAとは別）、課金連携のremote Secret名4/4設定済み（Apple/RevenueCat商品現状やStoreKit E2Eとは別）。HEAD `7a2fbb3`・公開候補SHA未固定、ビルド/配布/申請/公開は未実施。画像個別監査は `store-assets/listing/APP_STORE_SCREENSHOT_VISUAL_REVIEW_20261123.md`。

> **2026-11-22 21時台の継続作業で更新：** `handoff/APP_STORE_GPT_EXECUTION_20261122.md`。日本語／英語・AI在庫概算の掲載文を校正、前チャットの関連ローカル455項目PASS/0FAILを維持。**今回、本人撮影の実アプリ画像からiPhone10枚（1179×2556縦）＋iPad10枚（2752×2064横）の掲載候補を新規生成・画像検査20/20・ZIP整合検証21/21し、ストア掲載情報の差分テスト25/25 PASS**。iPad11世代の元画面のキャンバス調整であり13インチ実機撮影とは主張しない。候補ZIPは会話成果物・Windows repo外、ASC未登録。機密情報や内容の最終承認・ASC最新情報・署名ビルド・審査提出・一般公開は未完了。本人実機QA実施済・193件CLOSEDと正式QAを分離する。

対象：iOS / App Store 初回一般公開（現行の 1.1 系）、Android / Google Play は別トラック。**公開するかどうか、いつ提出するかの最終意思決定はユーザー本人に専属する。** この資料は技術・Apple提出項目の事実確認表であり、GPTの「Go/No-Go」をユーザー承認の代わりにしない。本人による実機QAは実施済み、障害台帳は193/193 CLOSED。App Store一般公開および審査申請はまだ行っていない。未検証の結果をPASSに換算しない。

## 2026-11-22｜公開準備の残件と役割分担（Apple公式要件を照合）

**決定権：ユーザー本人。** 担当は「作業を進める人」を示し、現時点の公開禁止や自動実行許可を意味しない。Appleの提出必須情報、社内の自動化ゲート、推奨するQAは別項目。Android/Google Playは今回の対象外。

| ID・順序 | 作業と完了時に確認するもの | 主担当 | 区分 | 2026-11-22現状・次の行動 |
| --- | --- | --- | --- | --- |
| A1 | 既存の未コミット修正を重複なく統合し、iOS 1.1の公開候補の変更範囲・Git SHA・関連テストの結果を特定する | GPT/Chat On Steroids | 開発上の作業 | 現HEAD `7a2fbb3`、他担当の未コミット修正あり。障害台帳193件CLOSEDと正式自動QAの証拠は混同しない。本人の公開決定前に技術状況を整理 |
| A2 | 署名済み公開候補iOSビルドを用意し、実ビルド番号・iOS SDK・起動可否を照合する | GPT実務／ユーザーが具体的なビルド・配布操作を指示 | Apple審査版にビルド必要 | 既存Codemagic `ios-testflight-build` を再利用し、GitHub Actionsは使用しない。今ターンはビルド・配布とも未実施。リポジトリの明示許可ルールを保持 |
| A3 | 変更された起動・通信経路のみ修正版で差分確認し、従来の本人QA実績を継承する | GPTが差分とログを整理、本人は必要に応じて実機確認 | 品質リスク管理（Appleの一律再QA義務ではない） | 旧iOS起動クラッシュ・初期通信障害にはソース対策があるが新ビルド照合は未記録。193件の受入判定を再試験なしで維持 |
| B1 | 実アプリのiPhone/iPadストア画像を提供し、提出時のApple指定サイズに合わせる | **ユーザー撮影完了・GPTが20枚の候補作成済み** | Appleの提出必須資料 | iPhone10枚1179×2556・iPad10枚2752×2064のファイル検査済み。英語切替・地域設定を採用。App Store Connect登録、内容・機密情報の最終確認とアップロード受理は未実施。詳細：`store-assets/listing/APP_STORE_SCREENSHOT_CANDIDATES_20261122.md` |
| B2 | 日英の名称・説明・キーワード・サポート/プライバシー/削除URL、審査メモを現行アプリへ合わせる | GPTが既存原稿を仕上げる／ユーザーが掲載内容を承認 | Appleの審査提出情報 | `store-assets/listing/metadata.json`、`app-review-notes.md` にドラフトあり。App Store Connectの登録値との最新照合は未実施 |
| B3 | プライバシーの申告、年齢レーティング、輸出規制、契約・税・銀行などアカウント固有の提出情報を確認する | GPTが現行実装から回答案作成／ユーザーがAppleアカウントで実値確定 | 該当するAppleのアカウント/申告必須項目 | リンクのソース準備はあるがApp Store Connectの最新申告状態未読戻し。法的・契約上の選択はGPTが代行決定しない |
| C1 | 月額・年額のApple商品とRevenueCat対応、期間/価格/対象国/初回無料条件を照合する | GPTがコード・サーバーを確認／ユーザーがASC/RCの商品設定・提供地域を確認 | Appleの購読登録・審査 | コード側の課金フローあり。旧観測の月額/年額8項目は現在のAppleの「8つの提出ブロッカー」を意味しない。現行ASC/RC画面・商品status未確認 |
| C2 | 審査担当が機能を操作できるデモアカウント（管理画面と購入フロー）を確認する | GPTがテスト用店舗の整合を確認／ユーザーが非公開審査欄に認証情報を入力 | Apple App Reviewの必要情報 | **2026-11-22に本人の明示許可で`teat`のオーナーを`atsushi`→`appreview`へ移管済み**。remote D1再照会でオーナー1、`appreview`一致1、旧`atsushi`一致0、課金customer紐付け一致1。旧owner ID/RevenueCat customer IDと既存の確認済み連絡先メールは保持。実際のログイン・StoreKit購入復元は別途確認 |
| C3 | 必要に応じSandboxで購入・復元・権限付与を動作検証する | GPTが技術追跡／ユーザーが実機で購入操作する場合は共同 | 品質確認の推奨（Apple必須提出メタデータと区別） | 既存静的ソース確認はPASS、実StoreKit購入E2Eの証拠は見つかっていない。未実証リスクとして報告し、本人の意思決定を代行しない |
| D1 | Apple Connectのアプリ版ビルド・画像・説明・プライバシー・年齢/輸出・審査用認証情報を提出欄で揃える。初回の購読商品・購読グループも同じレビュー用ドラフトに追加 | GPTが入力内容と不足欄を照合／ユーザーが審査提出を承認 | Appleへの審査提出手順 | 未実施。Apple公式は初回自動更新購読の提出に新アプリ版・購読グループとの同一ドラフトを要求 |
| D2 | 審査へ送信し、Apple審査の結果を確認。承認後の公開方式と公開日を選ぶ | **ユーザーが最終指示・判断**／Appleが審査／GPTは連絡・差戻し修正を支援 | 申請・公開操作 | 未申請・未公開。希望すれば「手動リリース」を選びApple承認後の公開タイミングも本人が確定できる |

**同時に進められること**：ユーザーによる画像撮影は完了。GPTは画像の提出用確認とA1/B2/C2の既存資産整理を進め、本人はB3/C1のAppleアカウント固有の確認を担当。A2のiOSビルド実行・配布、D1/D2の審査提出・一般公開はそれぞれの操作対象を明示した指示を受けてから行う。S8の `S8_QA_EVIDENCE_PATH_UNSAFE` は既存自動化の内部証拠パス条件でありApple独自の審査不可判定ではない。勝手なゲート回避も正式QA PASS捏造も行わない。

Apple公式根拠：
- スクリーンショットの必要画面サイズ：https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/
- 初回サブスクリプションの提出：https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase/
- App Reviewデモアカウント：https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/
- アプリ版の審査提出：https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app
- 承認後に手動公開する方式：https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/select-an-app-store-version-release-option

## 2026-11-22 PHT｜公開の決定権と画像準備の担当（ユーザー指示で確定）

- **公開・審査提出・配布の判断者：ユーザー本人。** GPTは現状・既知のリスク・Apple必須提出項目を客観的に報告する。技術的に未検証というだけで「ユーザーが公開してはいけない」「画像未作成なので公開準備を進めない」とは判定しない。
- **App Storeスクリーンショット：ユーザー本人が撮影・提供可能。** 既存のXCUITest撮影器は任意の補助手段であり、利用を強制しない。現状は画像をまだリポジトリに受け取っていないだけ。ユーザー提供の実アプリ画像を正式な素材として採用し、Apple Connectへ登録する時点で端末サイズ・表示内容・対応デバイスを確認する。プロジェクトの6場面は提案にすぎず、必要枚数を増やす独自の受入ゲートにしない。
- **区別する項目**：(A) Apple Connectが提出時に必須とする資料・審査要件、(B) 現行自動リリーススクリプトのS8内部証拠要件、(C) 任意の品質強化・Sandbox確認推奨。BやCをAppleの必須要件またはユーザーの公開意思決定へすり替えない。ゲートを無断で迂回したり、QA未実施をPASSとして登録することもしない。
- **操作の承認も別管理**：本人が公開可否を決める権限を持つことと、AIが今このターンにビルド・TestFlight配布・審査提出・一般公開を実行する許可は別。既存 `AGENTS.md` の新規明示指示の条件を維持する。

## 2026-11-22 本人による実機QA実施の再認定（本人の明示指摘により修正）

- **本人実機QAは既に実施済み**。11月21日 iPhone/TestFlight 1.1 (175) の起動直後クラッシュ（提出された実クラッシュログ）、11月21日夜 iPhone/TestFlight 1.1 (180) の管理画面初期通信障害（提供画面録画＋Control D1の `getSettings` transport failure 2件）が確実な実機実行証拠。これは机上・Simulator・npmテストではない。
- `handoff/GPT_実機テスト障害台帳.md` に、ユーザーの「実機確認OK」（複数件）とiPhone実機でのAIスキャンNG→修正後解析完了などの過去実績が残っている。正常動作の確認実績も認め、過去の確認を一律「未実施」に戻さない。
- 現時点の `GET http://127.0.0.1:18765/api/user-device-qa` では `records:[]`・`totalEvents:0`（60チェック定義）。これは**専用ダッシュボードに本人の手動入力イベントがない**という意味であり、**本人が実機QAをしていないことを示さない**。障害台帳・動画・ログと専用イベント台帳の連携不足による記録ギャップ。任意チェック60件の0/60を「本人の実施実績0」とは報告しない。
- 正式QAの `PASS` 件数と本人の**実施事実**は別々に扱う。上記本人のクラッシュ・通信NGは発見済み不具合でありPASSに変更しない。一方、本人が完了と評価済みの既存の操作確認を旧版から無条件に全再試験する必要はない。**今回変更された起動・通信経路だけ修正後差分再検証**し、各不具合の解消とビルド対応関係を証拠で確かめる。課金Sandboxの実購入や正式な公開承認は既存の記録から実施事実を確認できていないため、本人に再説明や同じ質問を求めるのではなく、まず既存Apple/D1/RevenueCat記録で照合する。
- 2026-11-22 13時台、本人が「もう実機QAは私の方で実施した」と明示。以後、「実機QA未実施」「初回から一律にテスト」の表示は禁止。言うべき現状は **「本人実機QA実施済み。ただし修正反映後の対象不具合再検証と公開ゲートの正式証拠が未整備」**。

## 作業開始時の現物

- Git: 最初の確認時 main / HEAD `3633445`、今回の継続時点は `7a2fbb3`。別の障害対応作業による未コミット変更があり、現行HEADはリリース候補版として固定されていない。自動コミット・push・デプロイはしない。
- iOS識別子：`com.izakanpai.commissionpos`、App Store Connect アプリ ID `6815685162`。既存Codemagic `ios-testflight-build` に App Store Connect integration、Xcode 27.2、SDK実検査、署名済みRelease構成Simulator実起動/XCUITest、署名IPA検査の入口がある（実行成功の証拠とは区別）。
- 2026-11-21 TestFlight 1.1(175) は iOS 27.2.1 端末で起動直後クラッシュ。SceneDelegate/Info.plistのローカル修正と静的回帰は存在するが、修正後の同端末での実起動を今回確認していない。出典：`docs/releases/ios-27-launch-crash-20261121.md`、`docs/releases/native-mobile-release-safety-20261121.md`。
- 2026-11-21 TestFlight 1.1(180) でWebViewの初期`getSettings`通信失敗。双方向リードフェイルオーバー・画面エラー分類・監視しきい値のソース修正がローカル未配布。最新iPhone実機・本番環境での再発解消は未証明。出典：`docs/IZK_UT_195_COLD_START_READ_AND_CONNECTION_STATUS_20261122.md`。
- 旧2026-10-03審査資料はv1.0前提で「新規登録OFF／課金OFF」と記載。現行 `mobile-app/web/config.js` は `SELF_SIGNUP_AVAILABLE: true`、`BILLING_AVAILABLE: true`。審査メモに事実不一致があったため、`store-assets/listing/app-review-notes.md` をv1.1準備ドラフトへ改訂し、旧資料の先頭に転用禁止を追記。これはApp Store Connectへ入力済みという意味ではない。
- 現行ストア掲載用の日英テキストとアイコンは `store-assets/listing/metadata.json` と `store-assets/` に存在。スクリーンショットの実ファイルは未確認であり、状態は `capture_pending`。App Store要求のiPhone Dynamic Island medium・iPad 13インチは実アプリから撮影する必要があり、**スクリーンショット生成を本人の実機QA再実施と混同しない**。

## 公開準備の事実・留意事項（公開Go/No-Goはユーザーが判断）

| 項目 | 2026-11-22観測状態 | 補足・確認すべきこと |
| --- | --- | --- |
| P0: 起動安定性 | **本人実機QAでクラッシュ検出済み / 修正後未確認** | 既存の実機クラッシュ報告を継承。最新署名済みTestFlight IPAのbuild番号・Git SHAを照合し、**修正した起動経路**のiOS27実機での再発有無を確認。無関係な全機能を再試験しない |
| P0: 通信異常とレジ業務 | **本人実機QAで通信異常検出済み / 修正未配布** | 1.1 (180)の録画とControl D1失敗ログを継承し、**修正した通信failover・エラー表示と二重処理防止に限定して**修正後差分を検証する |
| P0: 決済と権限 | **Apple実課金E2Eの記録未照合（技術確認推奨）** | iOS Sandboxでowner→購入→RevenueCat署名通知→Control/Tenant D1→Pro反映→復元、更新/返金・失効、他店舗/一般権限拒否、重複防止を独立照合。Appleの提出必須項目と混同しない |
| P0: S8内部ゲート | **既存の自動リリースCLIはBLOCK / 証拠パス不足** | `scripts/ci/s8-store-release-gate.mjs`の現行仕様は同一SHAに対する6ゲート真正PASSを要求する。これはプロジェクトの自動化条件であり、**Appleの提出禁止決定やユーザー承認を代行しない**。正式QAを偽装せず、本人確認済み台帳と既存証拠の連携を整理 |
| 課金商品・審査連携 | **PARTIAL / 外部最新状態未読戻し** | 月額・年額のApple商品Metadata、日英ローカライズ、販売地域・価格、契約条件、RevenueCat表示、App Store審査画像を最新ASC実画面から保存・読戻し。旧アプリ配信案は全地域、購読提供はJP/PHのみのため、一般公開対象国との整合も決定 |
| 審査用アカウント | **PARTIAL / 古い正本あり** | `teat/appreview`の現行ビルドでの有効ログイン、必要なPro機能、加えてAppleが購読フローを確認可能な期限切れ／非Proアカウントを準備。認証情報はASCの非公開審査欄のみ |
| ストア画像・説明 | **掲載文とアイコンあり / 画像はユーザー撮影・提供予定** | 画像はユーザー本人が用意でき、既存XCUITest画像撮影は任意。Apple Connectに提出する際は対応するiPhone/iPadの必要スクリーンショット、日英説明、サポート・プライバシー・削除URLの整合を確認。6場面の独自必須化はしない |
| 法務・メタデータ | **PARTIAL / 提出後状態未検証** | Privacyラベル・位置/カメラ/課金/AI連携・データ削除、最新Age Rating質問、輸出規制、Copyright、審査連絡先、契約/税/銀行・販売可否のASC実値 |
| 審査提出・一般公開 | **未実施** | 合格buildをASCに選択、初回サブスクリプションとアプリ版を同じ審査ドラフトに追加、Submit for Review→審査承認→一般公開設定の読戻し |
| Android Google Play | **別トラック / 未完** | AAB署名・配布、PlayのData safetyとアカウント削除、Google Play Billing商品とE2E、Android実機QAおよび別の正式承認 |

**リリースの意思決定**：公開の最終判断はユーザー本人。現行ビルド・購読状況・Apple Connect必須提出資料のうち未確認点はそのまま開示するが、GPT独自のNo-Go判定で本人の判断を上書きしない。コード完成・TestFlightアップロード・ユーザー実機受入・Apple審査承認・一般公開は、それぞれ別の実績として記録する。

## 2026-11-22 今回の実作業と判定

1. 審査ノートを現行 Native フラグ・所有者課金フローに更新、古いv1.0審査ノートへの転用禁止明示。レビューアカウントのパスワードをソースへ記録していない。
2. 既存`test/store_listing_test.mjs`へ新規登録・課金フラグと審査メモの一致、アカウント/課金未検証の明記、旧資料転用禁止のチェックを追加。専用テストランナーは新設しない。
3. 変更後の実行でストア掲載回帰 **17/17 PASS**, `node scripts/qa-billing-testflight-preflight.mjs source` **exit0**、`node scripts/qa-billing-testflight-preflight.mjs signed-test` **exit0**。ただし双方ともソース設定チェックであり署名済みIPAやApp Store実購入PASSではない。
4. `node --test test/auto-ci/s8-store-release-gate.test.mjs test/ios_scene_lifecycle_regression_test.mjs` **11/11 PASS・0FAIL**。静的なシーン構成・リリースゲート回帰であり、iOS27 Simulator/実機起動の証明ではない。
5. 現行環境で`node scripts/ci/s8-store-release-gate.mjs --release --platform=ios` は **BLOCK（`S8_QA_EVIDENCE_PATH_UNSAFE`、exit1）**。承認済みQA証拠パスなしを正しく拒否した期待動作で、release READYに昇格しない。
6. `node standards/mobile-subscriptions/v1/price-policy-gate.mjs --release` は `valid:true`、`appStoreProductsRegistered:true` だが `readyForPaidSandboxTesting:false`、Google Play商品未登録。exit0のみでSandbox READYとしない。
7. 運用中ドメイン `https://izakanpai.com/app/` の `support.html`・`privacy.html`・`terms.html`・`account-deletion.html` はWindows端末からHTTP HEADで **4/4 HTTP 200** を確認（2026-11-22 PHT）。これはURLの到達性のみで、最新の個人情報収集実態・削除申請の業務完遂・本文内容・Appleへの登録済み値の一致を保証しない。

この判定表・審査メモ修正はローカルで作成。**この公開準備作業で実行していないこと：Git commit/push、本番Worker/Web/Control D1変更、Codemagic/iOS/Androidビルド、TestFlight配布、App Store Connect編集、Apple審査申請、ストア公開、正式ユーザー実機QA台帳へのPASS追加**。これは本人が過去に実機QAをしていないという意味ではない。他担当が同時編集している障害対応コードには干渉していない。

## 再開する順番（既存基盤をそのまま使用）

1. **ソースと障害ゲートを確定**：他担当の通信・運用監視修正を合流し、変更影響ゲート／同一条件の有効なPASS証拠を活用する。High障害、注文明細・会計・返金・課金・認証/権限、退行を排除する。リリース版はGit SHAを固定して既存ダッシュボードに紐づける。
2. **明示されたターゲットと操作の許可を得てからビルド**：iOS 1.1系のCodemagic `ios-testflight-build` を**手動起動**（GitHub Actionsは使用しない）。Release版・iOS SDKに見合うSimulator起動とXCUITest、署名済IPAのscene/プライバシー/同梱asset/署名証拠を保持し、失敗時はApple uploadへ進めない。
3. **既存実機QAの再利用と差分検証**：既存iPhoneでの確認済み操作・障害動画・サーバーログを重複実行せず受入証拠へ紐付け。修正版buildに対してはiOS27コールド起動とWebView/Native通信異常、影響を受けた業務画面・ログ検知など**変更差分だけ**を再確認。既存の全操作QAを最初からやり直さない。S4/S5/Webの自動PASSと本人実機判定は混算しない。
4. **購読契約をApple実環境で証明**：`teat`の非ProオーナーでApp Storeの商品取得・Sandbox購入/復元・サーバーPro権限をControl D1/Tenant D1まで追跡。RevenueCatのMissing Metadata/商品表示、年額の日本語・英語と審査画像、初回1か月無料の資格条件を最新ASC画面と突合。別店舗や本番誤課金を防ぐ。
5. **掲載・審査入力を仕上げる**：スクリーンショットはユーザー本人から受領したiPhone/iPad実画面を使用（自動撮影は任意）。JP/EN説明、App Privacy、Age Rating、レビュー連絡先・削除導線・法的表記と審査用アカウントを確認。いずれも最新アプリ版の実挙動に一致させる。
6. **最終公開ゲートから申請へ**：S8に必要な新鮮なQA証拠、承認済みSHA、未解決問題0、同一署名ビルドとレビュー材料を照合。ユーザーが審査提出と公開の操作を明示したとき、App Store Connectの現物を更新しアプリ版＋初回サブスクリプションを審査提出。審査承認と一般公開の別々の事実を記録。

## 2026-11-22 PHT 15時台｜継続作業・公開提出前の不一致解消

1. `store-assets/listing/metadata.json`：App Store日本語・英語説明に正本の利用規約・プライバシーポリシーURLを追加。購入者が事前に参照できるよう `mobile-app/web/subscription.html` に日本語/英語の両リンクを追加。リリース版には**まだ同梱・配信されていない**。既存の日本語/英語法律ページの4 URL（言語クエリ込み）は HTTP HEAD 4/4 で200。
2. スクリーンショットは `capture_pending` とし、実アプリ端末/Simulator画像から収集する方針へ修正。既存 `scripts/capture-ios-app-store-screenshots.sh` には現在必須のiPhone Dynamic Island medium（1179×2556 / 1206×2622）を追加。従来の6.9インチiPhoneと13インチiPad画像も保持し、既存の**手動起動・無効化済み**Simulatorワークフローに新規画像・UIログの保存パスを追加した。**ビルド・画像撮影・GitHub Actionsは一切実行していない。** 必須サイズで本当に生成できたとは未証明。
3. `test/store_listing_test.mjs` に購入画面の法務リンク整合性・掲載説明/サイズ/撮影器の回帰検査を追加し、**20/20 PASS**。`test/ios_release_readiness_test.mjs` の古い断言が11月21日更新済みの署名検証ヘルパーとSimulator作成ヘルパーへの委譲を認識していなかったため、現行実装の安全性を検査するよう修正。失敗項目は最後にまとめて検出する方式へ変更。途中検出した不一致を放置せず、**iOS静的44/44 PASS、署名・S8・scene回帰を含むNode 17/17 PASS** まで検証。
4. 既存課金関連は `test/subscription_integration_test.mjs` **27/27 内部チェックPASS**、関連 `node --test` **14/14 PASS**、共通重要UI保全ゲートPASS、関連 `git diff --check` PASS。いずれもiOS実機StoreKit購入や実Apple審査ではなく、正式ユーザー実機QAの件数に計上しない。
5. `node standards/mobile-subscriptions/v1/apple-metadata-gate.mjs` の既存観測ゲートは **valid:true / metadataComplete:false / appleSandboxE2eVerified:false**。月額/年額ごとにRevenueCat metadata、審査スクリーンショット、StoreKit商品取得、Apple Sandbox実購入で合計**8件の未検証/未準備ブロッカー**。これは10月の観測情報に依存し最新Apple/RevenueCat実画面の照合ではない。`node scripts/qa-revenuecat-readiness.mjs` はソース準備 `storeCheckoutReadiness:true`、本物の購入一気通貫 `endToEndPurchaseVerified:false`。確認できない状態をPASSにしない。
6. 既存本人実機QAは**実施済み**。公開候補版の変更影響箇所だけ差分受入する。現在のユーザー実機ダッシュボード専用イベント0は実施歴の欠如ではない。別の作業者が触っている通信/監視修正30件前後の未コミット状態と区別して管理する。
7. **作業境界**：本ターンの変更はローカルソース・テスト・文書のみ。ビルド/Simulator起動、TestFlight内部配布、Apple/RevenueCatコンソール書込、App Store審査申請・一般公開、git commit/push、Worker/Web/DB本番配備は未実施。iOS/Androidビルド・配布には新規の具体的な明示許可が必要。申請・一般公開はその後に別承認。

## 2026-11-22 PHT 18時台｜障害ユーザー受入確定と掲載画像の真正性対策

1. **障害台帳ユーザー受入**：ユーザーが第1〜第4弾の計38件についてQA環境で全件OKを明示し、既存のSQLite障害管理一括CLOSE・個別クローズ品質ゲートで全件をCLOSEDへ変更。IZK-UT-190（元OPEN）と第4弾OPEN 8件も既存品質ゲートを通過し、拒否なし。DBとJSONの再読込一致を確認。総数193件＝**CLOSED 193 / OPEN 0 / WAIT_TEST 0 / REOPEN 0 / FIXING 0**。うちユーザー確認フラグtrue 118件、false 75件。**この操作はユーザーQA受入であり、正式自動QAや新ビルドの実機PASS、リリース承認を追加していない**。既存の正式QA証拠体系とS8に自動加点しない。
2. **掲載画像採取の実装上の危険を修正**：従来の撮影器は、ログインUIテスト後にアプリをブラインド再起動→8秒固定待機→simctl screenshotしていた。これではログイン画面・通信エラー・未読込画面のPNGでも解像度が合えば採用し得た。既存XCUITestの「認証済み管理メニュー表示を確認した後に保持するXCTAttachment(login-management-menu)」を `-resultBundlePath` と `xcresulttool export attachments` で抽出するよう変更し、該当テスト/名前が一意・PNGヘッダ/IHDR・解像度を満たさない場合は採用を拒否。Simulator並列cloneを禁止し選定したデバイスで実行、ログから3種のQA資格情報をマスク。失敗時にスクリーンショットを捏造しない。抽出専用の共通ヘルパー `scripts/ci/extract-ios-app-store-xctest-shot.py` を追加。
3. **実際に走らせたローカル検証**：`python test/test_ios_app_store_xctest_extractor.py -v` は8/8 PASS（正当な管理画面画像を選択、別画面/別テスト・重複・パス外参照・画像欠落・非PNG・既存出力上書きを拒否）。`node test/store_listing_test.mjs` は22/22 PASS、`node test/ios_release_readiness_test.mjs` は45/45 PASS、Bashの `bash -n` と変更差分の `git diff --check` はexit0。既存の署名/S8/Scene Node試験は同じ差分で17/17 PASS。**実画像の撮影・Xcode上での抽出実行・XCTest実機実行は未実施**。
4. **Apple要件の正確な区別**：Apple公式の現行必須スクリーンショットは対応するDynamic Island中型iPhoneと13インチiPadの各1枚以上。現行メタデータの `suggestedScenes` 6画面は**プロジェクト側の任意の掲載品質案でありAppleの最低枚数ではない**。画像はユーザー本人が撮影して提供可能であり、自動収集器の利用を待つ必要はない。現物 `ios/build/app-store-screenshots` は空、`capture_pending` は単に「リポジトリ未受領」を指す。Apple参照：https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/
5. **Apple要件とは区別する既存自動化・観測結果**：`node scripts/ci/s8-store-release-gate.mjs --release --platform=ios` は `S8_QA_EVIDENCE_PATH_UNSAFE` で既存自動化の内部BLOCK。Apple購読Metadata観測ゲートは `metadataComplete:false`、月/年のRC metadata・審査画像・StoreKit fetch・Sandbox purchaseの8項目が旧観測では未確認。RevenueCatソース観測は `storeCheckoutReadiness:true` でも `endToEndPurchaseVerified:false`。この結果だけで**ユーザーの公開可否をNo-Goと決めたり、Apple必須項目8件と呼称したりしない**。最新Apple/RC実コンソール値は未読戻し。
6. **実施しなかった操作**：`AGENTS.md` の新規ビルド/配布の明示許可条件を継続遵守。iOS/Androidビルド、Simulator実行、TestFlight、App Store Connect書込・申請・一般公開、Git commit/push、Worker/Web/DB本番配備は行っていない。他チャット由来の未コミット修正を保持。公開の最終意思決定はユーザー本人であり、この時点では申請・公開未実施とだけ報告する。

## Apple公式根拠（2026-11-22照合）

- Appleの2026年4月28日からの最低要件はXcode26以降・iOS26以降SDK。現行Codemagic Xcode27.2の**設定値**は満たすが、生成IPAの証明とは別： https://developer.apple.com/news/upcoming-requirements/?id=04282026a
- アカウント型アプリは実動作するデモアカウント、サブスクリプションは期限切れアカウントで購入フローを確認できる情報が求められる： https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/
- 初回サブスクリプションの審査はアプリ新バージョンと同じ審査提出に含める： https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase/
- ストア掲載スクリーンショットを用意して正式に提出すること： https://developer.apple.com/help/app-store-connect/manage-app-information/upload-app-previews-and-screenshots/
- 自動更新サブスクリプションを扱うアプリ内とApp Store掲載情報での利用規約・プライバシーリンク： https://developer.apple.com/app-store/subscriptions/
- App StoreのiPhone Dynamic Island medium・iPad 13インチ解像度要件： https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/
- アプリ提出・公開状態とApp Reviewの全般： https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app
