# Native mobile release safety — iOS 27 incident prevention (2026-11-21)

## Root cause and scope

TestFlight 1.1 (175) crashed at launch with UIKit's
`UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption`. The Xcode 27.2
toolchain eligibility check did not prove that the resulting app could start.
The pre-existing signed Simulator smoke test was separate from the Codemagic
TestFlight archive, so a successful build/upload was mistaken for adequate
launch readiness.

## Mandatory pre-upload iOS barriers (Codemagic, no GitHub Actions)

1. Verify the selected Xcode and SDK version, prepare Capacitor assets.
2. Reuse `scripts/run-ios-simulator-smoke.sh --launch-only` for a real,
   ad-hoc-signed **Release-configuration** `build-for-testing` and actual
   Simulator install/cold launch.
   Select only an **available iOS runtime at least as new in major version as
   the compiling SDK**; no runtime, signing failure, crash, UI absence or UI
   test failure **blocks the later TestFlight IPA archive**.
3. In that runner, require the native process to survive 15 seconds AND run the
   existing XCUITest target's credential-free cold-start screen assertion.
   Independently check the XCResult summary and individual case identity:
   **exactly one named test must actually PASS** (zero tests is FAIL).
   Keep screenshot/video, Xcode, runtime and XCResult logs and the summary.
4. Continue to validate the exact signed IPA's Info.plist (scene manifest,
   privacy purposes), app assets, signing and version/bundle ID separately.

The existing credentialed full `run-ios-simulator-smoke.sh` retains login and
navigation business tests. It is not replaced by the lightweight pre-upload
gate. A failed gate must be diagnosed and fixed, never silently skipped or
promoted to PASS.

## Release state must remain explicit

| State | Evidence | May claim |
| --- | --- | --- |
| Source checks PASS | Static/unit tests | Source configuration passes |
| Simulator cold launch PASS | Signed Simulator build + process, UI and logs | Simulator launch passes on tested iOS runtime |
| IPA validation PASS | Actual signed IPA contents | Package matches expected configuration |
| TestFlight upload PASS | Apple/Codemagic confirmation | Test build distributed/available |
| **Real-device acceptance PASS** | Matching TestFlight build on physical iOS device, explicit case and traceable results | Device acceptance passes |
| App Store release PASS | Existing S8 six-gate approval and provenance | Approved production rollout |

Never count Simulator tests, source checks, uploaded IPAs or user notifications
as formal physical-device QA. A new iOS/Capacitor/SDK major or plugin change
must not inherit PASS from an earlier build.

## Physical-device release checklist (pending until actually executed)

Fresh launch and upgrade from prior build; login/session restoration; foreground
resume; notification registration and tap route; deep/universal links; offline
recovery; screen/WebView rendering; checkout non-duplication. Track build
number, OS, device, PASS/FAIL, and failure evidence. Android requires equivalent
artifact/startup gates; this change does **not** implement or certify Android.
