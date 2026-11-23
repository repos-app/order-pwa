# IZK-UT-195｜初期WebView通信失敗と接続状態表示

## 2026-11-22（PHT）確認した事実

- ユーザー提供動画：2026-11-21 21:40頃、管理画面の診断配送モーダルに「サーバーと通信中…」が表示され続ける。診断配送と画面初期データ取得は独立した処理であり、動画のみで端末全体のオフラインは断定できない。
- Control D1読み取り専用確認：yuwakubar、21:39～21:46 PHTのログでiOS 1.1 (180)のgetSettingsが2件のclient_transport_failure。発生21:40:29、各約13.1秒、transport=webview、attempt_count=2。checkToken/listAnnouncements等は成功、21:40:53にはmanual_upload_probeをControl D1が記録。health probeはhealth_unreachable。低レベルのWebKit通信失敗原因までは不明。
- 原因：共通api.jsのreadリトライが初回WebView通信失敗後もWebViewへ再送していた。native cooldownも本来失敗していないNative側へ適用していた。read-onlyのgetSettingsを2度同じWebView経路で試した記録と整合する。
- UI原因：初期read-only通信は通常silentで、エラーバーを必ずしも出さない。管理ホームは成功済み認証/キャッシュを維持し、診断配送はsending中に中立の「サーバーと通信中…」を表示する別の状態機械だった。

## ローカルソース修正

1. 共通APIのread-only再試行を双方向切替へ修正。初回WebView失敗ならNative、初回Native失敗ならWebViewを1回使用。HTTPの業務拒否は通信失敗扱いにせず、注文/会計などのwriteやsession refreshは自動で再送しない。両方失敗すれば失敗として記録。
2. 診断送信中の中立表示は維持。送信失敗時、OSオフラインなら「ネットワークに接続できません」、通信経路エラー/タイムアウトなら「サーバーに接続できませんでした」、その他の失敗なら従来の「サーバーとの通信を完了できませんでした」と分類。再試行/後で続行ボタンを維持。
3. Native index/manage、Hosted PROD/TEST manageの計4管理画面に同じ日本語/英語状態表示を反映。

## 実証範囲

- 修正前：Native failoverの負例2件FAIL（8 PASS / 2 FAIL）。修正後：対象自動テスト11/11 PASS（Native↔WebView・両経路失敗・ログ保全・書込非再送を含む）。
- 診断配送テスト224/224 PASS（上記4画面の送信中/失敗/オフライン、ACK、再試行、JA/EN）。UI保全ゲートとdiff checkはexit 0。
- 確認した独立観点：失敗経路、Native可用性、cooldown、タイムアウト、read重複抑止、session境界、stale lifecycle、注文非再送、diagnostic保存、ACK判定、4画面の表示、日英、HTTP5xx時の既存動作、再試行/操作継続、実オフライン判定。20回分の独立レビュー全完了は未証明で、10+10完了とは扱わない。
- 正式iPhone/Android QA PASS増分0。Git commit/push、本番Web/Worker/DB反映、Nativeビルド/配布は未実施。Control D1は読み取りのみ。

## 実機受入残件

明示許可を受けた次期iOS配布後、同じiPhoneでWebViewのみ失敗／Nativeのみ失敗／両方失敗／実オフラインの各状態を画面操作で確認。TestFlightのbuild IDとサーバーACKを照合するまで正式CLOSEDとしない。

## 追補：自動受信ログを運用側で検知できなかった問題（2026-11-22 PHT）

- 既存の `ChatOnSteroids-Production-Incident-Triage` Windowsタスクは有効。03:37 PHT実行、終了コード0、次回03:42。5分間隔でControl D1を確認している。`production-incident-watch.last.json` は `NO_NEW_ALERT`。4件の過去調査記録は `TRIAGE_TURN_COMPLETED` だが、修正・リリースの完了証拠ではない。
- 原因：既存クライアント監視は単発重大JS例外／UI停止／注文送信結果不明を即時候補、認証更新3件、その他一般エラー8件以上を候補としていた。今回の `getSettings` の通信失敗2件は閾値未満で自動調査されなかった。メール通知の別経路 `runOperationalErrorSpikeCheck` も全体15分の失敗20件以上で、同様に候補外だった。
- 修正：既存の5分間隔監視 `scripts/operations/production-incident-watch.mjs` へ、同一店舗・同一業務API操作で `client_transport_failure` / `client_timeout` が20分以内に計2件以上あれば重大候補とする**汎用ルール**を追加。`rpc:` プレフィックスを正規化して同一操作を集計し、getSettings固有の条件分岐は設けない。既存の匿名化・監視台帳・店舗/障害署名ごとの1時間重複抑制・CoSキュー混雑防止を継承し、新DB・専用通知経路は作らない。
- 修正前の再現テストは `0 PASS / 1 FAIL`、修正後 `test/production_incident_watch_test.mjs` は30 PASS/0 FAIL（他APIの反復障害、異なる操作・店舗の誤集計防止を追加）。変更後ロジックを本番Control D1の2026-11-21 13:47 UTC時点の20分間に**読み取り専用**で適用し、対象候補1件、`getSettings` / `client_transport_failure` 2件、`critical=true` を実測。過去イベントを通知済みとは扱わない。
- 未完了：修正コードはローカルのみ。Git commit/push、別端末への監視スクリプト配布、メール通知の閾値拡張、本番実障害での調査配送の一気通貫実証はいずれも未実施。既存メールは全体急増の監視であり、この新しい2件ルール単独でメール配信される仕様ではない。正式端末QA増分0。
