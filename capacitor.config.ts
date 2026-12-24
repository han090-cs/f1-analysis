// Capacitor config for a fully bundled offline Android build.
// Free toolchain: JDK 17 + Android SDK + Gradle (already on the VM under
// ~/workspace/android-tools). Steps are in ANDROID.md. The android/
// folder in this repo is a minimal WebView shell that already compiles;
// `npx cap add android` can replace it with the Capacitor native project
// once the standalone web export is synced into www/.
import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.hansis.f1analysis",
  appName: "F1 Analysis",
  webDir: "www",
  backgroundColor: "#0e0e12",
  android: {
    allowMixedContent: false,
  },
  server: {
    androidScheme: "https",
  },
};

export default config;
