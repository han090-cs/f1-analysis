# F1 Analysis — Android APK (free toolchain)

Two free paths, no card / no paid service:

## 1. WebView shell APK (in this repo, compiles now)

`android/` is a minimal Android project (AGP 8.5.2, compileSdk 34,
minSdk 24) whose MainActivity loads the live standalone build
(https://han090-cs.github.io/f1-analysis/) full-screen, with a bundled
offline page when there is no connection.

Build with the existing VM toolchain:

```bash
export JAVA_HOME=~/workspace/android-tools/jdk
export ANDROID_HOME=~/workspace/android-tools/android-sdk
cd android
~/workspace/android-tools/gradle/gradle-8.7/bin/gradle assembleDebug
# APK: app/build/outputs/apk/debug/app-debug.apk
```

The debug APK is signed with the debug key and installs directly on a
phone (allow "install unknown apps"). For a release build, sign with
your own keystore (`keytool -genkeypair`, free) and `assembleRelease`.

## 2. Fully bundled offline APK (Capacitor)

`capacitor.config.ts` is ready (appId `com.hansis.f1analysis`,
webDir `www`). After the standalone web export is synced:

```bash
npm i @capacitor/core @capacitor/cli @capacitor/android   # free, MIT
mkdir -p www && cp -r <standalone export>/* www/
npx cap add android
npx cap sync
cd android && ./gradlew assembleDebug
```

This bundles the web assets into the APK so Drive/Game/Simulator work
fully offline; race data still comes from the free Jolpica/OpenF1 APIs
when online.

## PWA

`manifest.webmanifest` + `sw.js` + `icon-192.png` / `icon-512.png` at the
repo root make the static (Vercel / GitHub Pages) build installable and
offline-capable: app shell cache-first, API network-first with cache
fallback.

## Prebuilt APK in this repo

`releases/F1-Analysis-v1.0-debug.apk` (16,959 bytes) is the compiled
WebView shell above: it opens https://han090-cs.github.io/f1-analysis/
full-screen. Debug-signed, installs directly (allow "install unknown
apps"), and not yet tested on a real phone.
