# iOS 27 TestFlight 1.1 (175) 起動直後クラッシュ — 2026-11-21

## 発生と根拠

- 実機: iPhone16,1 / iOS 27.2.1、2026-11-21 13:15 +0800。
- 対象: `com.izakanpai.commissionpos`、TestFlight `1.1 (175)`。
- 実機クラッシュ: `EXC_BREAKPOINT / SIGTRAP`、`faultingThread=0`。
- 先頭スタック: `___UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption_block_invoke`。
- 起動 `13:15:26.4688` → クラッシュ `13:15:26.6817`（約0.21秒）。
- 既存 `Info.plist` に `UIApplicationSceneManifest` なし。`AppDelegate` は従来型ウィンドウライフサイクル。

この例外は iOS 27 SDK のシーンライフサイクル必須条件に一致する。
参考: https://developer.apple.com/documentation/uikit/transitioning-to-the-uikit-scene-based-life-cycle
Capacitor 8.5公式移行手順: https://capacitor-site.vercel.app/docs/next/updating/8-5

## 対応

1. `SceneDelegate.swift` をAppターゲットへ登録。単一ウィンドウ上に既存カスタム `BridgeViewController` を生成。
2. `Info.plist` へ単一Scene構成追加。従来の `UIMainStoryboardFile` を除去し、二重のWebView起動を防止。
3. `AppDelegate` の scene configuration hook 追加。APNs登録コールバックを維持。
4. Capacitor 8.5の `SceneDelegateProxy` で起動時・復帰時・Universal Linkのイベントを中継。
5. 回帰テストでSceneManifest欠落、ビルド対象からの漏れ、カスタムBridgeの脱落、リンク中継欠落を検出。
6. Codemagicと手動iOSアーカイブの両方にソース事前検査・パッケージ済み `Info.plist` 検査を追加。

## 検証の境界

- Windows上で実施できる既存iOS静的チェック・回帰テストを実施。実際のSwiftビルド／署名済みIPA／iOS 27実機起動は**未確認**。
- TestFlightへの提出、端末配信、実機での冷起動・バックグラウンド復帰・通知・URL起動は**未実施**。
- 正式実機QA PASS: **0件**。現時点でクラッシュが解消したと断定しない。
- 最終完了条件: 新しいTestFlightビルドをiOS 27.2.1端末で起動し、実際の画面・通知・フォアグラウンド復帰を検証すること。
