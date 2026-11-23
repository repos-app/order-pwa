# IZK-UT-196｜全エラー検知・分類・監視除外・運営ダッシュボード

## 依頼

2026-11-22（PHT）：エラーログはまず全種類を検知する。ネットワーク不通などアプリ不具合と断定できない失敗も記録し、確認後に問題なし／監視対象外へ分類する。運営管理ダッシュボードでログ・件数・分類状態を確認できるようにする。

## 実装

- control-plane/0022_operational_error_triage.sql：店舗×記録元×機能×操作×エラーコード単位の監視除外・レビュー状態を記録。追加・更新の監査履歴を保持。既存の診断ログは削除しない。
- src/operationalErrorTriage.js：D1受信の失敗を全店舗横断で集計。直近1・7・30日、全店舗／店舗指定、アプリ／サーバー、50行ページング、全体総数・未確認・除外件数。
- src/hybridPublicRouter.js / src/controlPlaneWorker.js / src/index.js：既存公開ルーターのplatform action一覧に新APIを登録し、運営管理トークン→Control Service Secret→Control D1まで結線。未出現のエラー署名は監視除外できず、原因分類なしの除外も拒否。
- scripts/operations/production-incident-watch.mjs：新DBスキーマ導入後、失敗1件から全パターンを既存の5分間隔監視へ取り込む。同一署名の1時間重複抑制、CoS混雑時の台帳保管、未送信調査の監視除外を維持。旧スキーマの場合は従来ルールへフォールバック。
- src/operationalErrorSpike.js：分類済み監視除外パターンを従来の全体急増メール監視からも除外。受信原本は継続保存。
- src/controlPlaneTenantErasure.js：正式な店舗消去に分類履歴・監視ルールも含め、他店舗は残す。
- docs/admin.html / docs/admin/index.html / docs/admin/error-triage.js：既存の「サーバー共通障害ログ」に全エラー検知・判定UIを追加。未確認・調査中・既知の問題・問題なし・解決済み、原因、監視除外、保存、復帰に対応。

## 検証

- test/operational_error_triage_test.mjs：単発エラー検知、除外・復帰、元ログ不変、権限、ページング、CoS未送信抑制に加え、公開Hybrid RouterからControl Worker・D1へ実際に到達する一覧・保存APIをPASS。管理トークン誤りは403かつその拒否も別の失敗としてサーバー記録されることを確認。
- test/auto-ci/operational-error-triage-browser.test.mjs：実Chromeで全エラー取得→不正除外拒否→問題なし・除外保存→ログ残存→監視復帰→店舗フィルタをボタン操作しPASS。
- test/operational_error_spike_test.mjs：除外済み25ログが残存しながら急増件数から除外されるテストPASS。
- test/auto-ci/control-plane-tenant-erasure.test.mjs：店舗正式削除時の関連分類テーブル消去・他店舗保全PASS。
- test/production_incident_watch_test.mjs、test/release_worker_impact_test.mjs：既存監視・リリースゲートの回帰PASS。
- 2026-11-22 PHT 横断確認：Control D1分類、全エラー監視、全体急増メール、15分Cron、既存診断受付、Hybrid公開API結線、Chrome実画面、店舗削除、店舗権限境界をまとめた node --test の結果 **85 PASS / 0 FAIL**（終了コード0）。別途退役店舗の独立シナリオもPASS。git diff --check 終了コード0。いずれもソース／ローカル検証であり正式実機QAのPASS件数に加算しない。

## 実際の状態／未実施

- **ローカル実装・テスト済み。本番反映未実施。** 2026-11-22読み取り確認時、本番Control D1には新分類テーブルが存在しなかった。新スキーマ適用後にControl/API Workersと運営Webを公開し、本番受信エラー→分類→除外→再監視を確認する必要がある。Git commit/push、本番Web/Worker/DBの反映、実機正式QAは今回行っていない。
- 「すべて」はControl D1に保存された失敗パターンの全件であり、物理的な端末エラー100%の捕捉は保証できない。自動送信OFF、端末オフライン、OS終了、端末キュー最大200件、Control D1店舗別24時間2000件制限で未送信・欠落は起こりうる。端末のログ送信は原則再接続時に再試行する。
- 新UIはD1受信時刻で過去30日までの集計。従来の原本検索は365日保存（D1/R2）。低頻度エラー1件ごとのメール送信は追加せず、全体スパイクメール／Fatalメールと全エラーのCoS調査・ダッシュボードを使い分ける。
