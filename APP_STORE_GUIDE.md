# 📱 MediAlert: From Web to App Store & Play Store

Complete guide to ship your app on both iOS App Store and Google Play Store.

---

## 🎯 Overview

We'll use **Capacitor** to wrap your React web app into native iOS and Android apps. This means:

✅ Same codebase runs everywhere  
✅ Native apps with access to device APIs  
✅ Publishable on both App Store & Play Store  
✅ All your data persistence works  
✅ Notifications work natively  

---

## 📋 Prerequisites

### For Android:
- Android Studio (free)
- JDK 11 or later
- Android SDK 21+

### For iOS:
- Mac computer (required!)
- Xcode (free)
- Apple Developer Account ($99/year)

### For Both:
- Node.js & npm (already have)
- Your app should be production-ready (yours is! ✅)

---

## 🚀 Step 1: Setup Capacitor

### Install Capacitor

```bash
cd c:\Users\ashwi\Documents\Projects\Medialert

# Install Capacitor CLI & core
npm install @capacitor/core @capacitor/cli

# Answer prompts:
# App name: MediAlert
# App ID: com.medialert.app (unique identifier)
# Web asset directory: dist
```

This creates `capacitor.config.ts`:

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.medialert.app',
  appName: 'MediAlert',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#0A0F1E'
    }
  }
};

export default config;
```

### Build your web app

```bash
npm run build
```

This creates the `dist/` folder that will be bundled in the apps.

---

## 📦 Step 2: Add Android Platform

```bash
npm install @capacitor/android
npx cap add android
```

This creates an `android/` folder with Android project files.

### Configure AndroidManifest.xml

The file at `android/app/src/main/AndroidManifest.xml` should look like:

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    
    <application
        android:allowBackup="true"
        android:usesCleartextTraffic="false"
        android:label="@string/app_name"
        android:icon="@mipmap/ic_launcher"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:theme="@style/AppTheme">
        
        <activity android:name="com.getcapacitor.MainActivity" />
        
    </application>
</manifest>
```

### Add App Icons

Create these sizes and place in `android/app/src/main/res/`:

```
mipmap-ldpi/ic_launcher.png - 36x36
mipmap-mdpi/ic_launcher.png - 48x48
mipmap-hdpi/ic_launcher.png - 72x72
mipmap-xhdpi/ic_launcher.png - 96x96
mipmap-xxhdpi/ic_launcher.png - 144x144
mipmap-xxxhdpi/ic_launcher.png - 192x192
```

**Quick way:** Use your 192x192 icon and resize for other sizes, OR use online tool: https://romannurik.github.io/AndroidAssetStudio/

---

## 🍎 Step 3: Add iOS Platform

```bash
npm install @capacitor/ios
npx cap add ios
```

This creates an `ios/` folder (but you need Mac to work with it!).

### Configure Info.plist

Open `ios/App/App/Info.plist` and add:

```xml
<key>UILaunchStoryboardName</key>
<string>Capacitor</string>

<key>UIStatusBarStyle</key>
<string>UIStatusBarStyleLightContent</string>

<key>NSLocalNetworkUsageDescription</key>
<string>MediAlert needs local network access</string>

<key>NSBonjourServiceTypes</key>
<array>
  <string>_http._tcp</string>
</array>
```

---

## 🔧 Step 4: Build for Android

### Option A: Using Android Studio (Recommended)

```bash
# Open Android Studio and load android/ folder
# Or use command:
cd android
./gradlew build
```

### Option B: Command Line

```bash
cd android
./gradlew assembleRelease
# Output: android/app/build/outputs/apk/release/app-release.apk
```

---

## 🍎 Step 5: Build for iOS

**Requires a Mac!**

### Using Xcode

```bash
cd ios
open App/App.xcworkspace
# Xcode opens
# Select Team for signing
# Build & Run
```

### Command Line

```bash
cd ios
xcodebuild -workspace App/App.xcworkspace -scheme App -configuration Release
```

---

## 🏪 Step 6: Prepare for Play Store

### Create Google Play Store Account

1. Go to https://play.google.com/console
2. Sign in with Google account
3. Pay $25 one-time fee
4. Accept terms

### Generate Signed APK

```bash
cd android
./gradlew bundleRelease
# Output: android/app/build/outputs/bundle/release/app-release.aab
```

### Upload to Play Store

1. **Create App:**
   - Console → Create app
   - Name: MediAlert
   - Default language: English
   - Paid/Free: Free
   - Accept policies

2. **App details:**
   - Short description: "Track your medications daily"
   - Full description: (copy from README)
   - Screenshots (at least 4-5, 1080×1920px)
   - Feature graphic (1024×500px)
   - Icon (512×512px)
   - Category: Health & Fitness

3. **Upload APK/AAB:**
   - Release → Production
   - Upload your app-release.aab
   - Add release notes

4. **Set pricing:**
   - Free
   - Available in all countries

5. **Review & submit:**
   - Check all required fields green ✓
   - Submit for review

⏳ **Review time:** 1-3 hours usually, up to 24 hours max

---

## 🍎 Step 7: Prepare for App Store

### Register Apple Developer Account

1. Go to https://developer.apple.com
2. Sign in with Apple ID
3. Pay $99/year
4. Accept agreements

### Create App Store Record

1. **App Store Connect:** https://appstoreconnect.apple.com
2. **My Apps → + New App**
3. **Platform:** iOS
4. **Name:** MediAlert
5. **Bundle ID:** com.medialert.app (must match)
6. **SKU:** medialert-001
7. **User Access:** None needed

### Fill App Information

1. **General Information:**
   - Category: Health & Fitness
   - Subtitle: "Never miss a dose"
   - Description: (from README)

2. **Screenshots:**
   - Need: iPhone 6.7", 6.1", 5.5", 5.8"
   - Minimum 2, recommended 3-5
   - Size: 1242×2688px

3. **App Icon:** 1024×1024px
4. **Preview Video** (optional): 30 seconds

### Build & Archive

On Mac:

```bash
cd ios/App
xcodebuild -workspace App.xcworkspace -scheme App -configuration Release -archivePath App.xcarchive archive
```

### Upload to App Store Connect

1. Xcode → Window → Organizer
2. Right-click archive → Distribute App
3. Select App Store Connect
4. Follow prompts to upload

⏳ **Review time:** 24-48 hours typically

---

## 📊 Step-by-Step Submission Checklist

### Before Submission (Both Stores):

- [ ] App is production-ready & fully tested
- [ ] All features work offline
- [ ] Notifications work
- [ ] No crashes or bugs
- [ ] Terms & privacy policy written
- [ ] App icons created (all sizes)
- [ ] Screenshots created (all sizes)
- [ ] Description & release notes written
- [ ] App version bumped (1.0.0)

### Android (Play Store):

- [ ] Google Play account created ($25)
- [ ] App signed with release keystore
- [ ] AAB or APK generated
- [ ] Store listing complete
- [ ] Screenshots uploaded
- [ ] Description complete
- [ ] Category: Health & Fitness
- [ ] Content rating completed
- [ ] Privacy policy URL provided
- [ ] Data safety section filled
- [ ] Submit for review

### iOS (App Store):

- [ ] Apple Developer account active ($99/year)
- [ ] App created in App Store Connect
- [ ] Bundle ID matches (com.medialert.app)
- [ ] Screenshots for all required devices
- [ ] App icon 1024×1024px
- [ ] Description complete
- [ ] Privacy policy URL provided
- [ ] Testing notes provided
- [ ] Version number set (1.0)
- [ ] Build uploaded
- [ ] Submit for review

---

## 🚨 Common Issues & Solutions

### Android:

**Issue:** "Build failed"
- Check Android SDK is updated
- Check minimum SDK is 21+

**Issue:** "App crashes on startup"
- Check web content is in dist/
- Run: `npx cap sync`
- Rebuild: `npm run build`

**Issue:** "Notifications don't work"
- Add POST_NOTIFICATIONS permission
- Test on Android 13+

### iOS:

**Issue:** "Code signing error"
- Select correct team in Xcode
- Check certificate is valid

**Issue:** "App rejected - privacy issues"
- Add privacy policy URL
- Declare all data collection

**Issue:** "App crashes"
- Check Bundle ID matches everywhere
- Verify web assets are in dist/

---

## 💻 Tools You'll Need

| Task | Tool | Cost |
|------|------|------|
| Android development | Android Studio | Free |
| iOS development | Xcode (Mac only) | Free |
| Google Play Store | Developer account | $25 one-time |
| Apple App Store | Developer account | $99/year |
| Icon design | Figma or Canva | Free |
| Screenshots | Figma or online tool | Free |

---

## 📝 Important Files for Stores

### Android (Google Play Store):
```
android/app/build/outputs/bundle/release/app-release.aab
```

### iOS (App Store):
```
ios/App/build/Release-iphoneos/App.ipa
```

Or upload directly from Xcode Organizer

---

## ✅ After Approval

### Updates:

To submit an update:

1. **Bump version:**
   ```json
   // capacitor.config.json
   "version": "1.1.0"
   ```

2. **Rebuild:**
   ```bash
   npm run build
   npx cap sync
   ```

3. **Create new build & upload** same process

### Monitoring:

- **Play Store:** Console → Statistics & Reports
- **App Store:** App Analytics → Usage
- User reviews / ratings appear in real-time

---

## 🎯 Timeline Estimate

| Step | Time |
|------|------|
| Setup Capacitor | 30 min |
| Configure Android | 1 hour |
| Configure iOS | 1 hour |
| Create assets (icons, screenshots) | 2 hours |
| Write descriptions & listings | 1 hour |
| Submit Android | 5 min |
| Android review waiting | 1-3 hours |
| Submit iOS | 5 min |
| iOS review waiting | 24-48 hours |

**Total:** ~2 days to live on both stores!

---

## 🎉 Launching

Once approved, celebrate! 🎊

- Share app links with friends/family
- Monitor reviews and ratings
- Collect feedback for v1.1
- Plan future features

---

## 📚 Useful Links

- Capacitor: https://capacitorjs.com
- Play Store Console: https://play.google.com/console
- App Store Connect: https://appstoreconnect.apple.com
- Android Studio: https://developer.android.com/studio
- Xcode: https://developer.apple.com/xcode

---

**Ready to get your app in stores? Let's go! 🚀**

Next: Follow the detailed setup steps in this guide, then use app-store-setup.md for specific platform instructions.
