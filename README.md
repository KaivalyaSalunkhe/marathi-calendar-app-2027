# मराठी कॅलेंडर 2027 – Web + Android (React + Vite + Capacitor)

## वेब
    npm install
    npm run dev

## Android APK (पद्धत १ – Android Studio)
1. Android Studio (JDK 17) इंस्टॉल करा.
2. `npm install`
3. `npm run android:sync`
4. `npm run android:open` → Android Studio मध्ये Build > Build APK(s)
   (किंवा फोन USB ने जोडून ▶ Run)

## Android APK (पद्धत २ – कमांड लाइन)
    npm run android:apk
APK: android/app/build/outputs/apk/debug/app-debug.apk

## Android APK (पद्धत ३ – GitHub, काहीही इंस्टॉल न करता)
प्रोजेक्ट GitHub वर push करा → Actions > "Build Android APK" > Run workflow → APK artifact डाउनलोड करा.

## Play Store साठी
Build > Generate Signed Bundle (AAB) वापरा; appId `capacitor.config.json` मध्ये बदला.
चित्रे: public/festivals/<key>.png (keys: src/festivals.js).
