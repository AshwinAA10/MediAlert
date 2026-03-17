# 🤖 Android Setup: Play Store Publishing Guide

Complete step-by-step instructions for building MediAlert for Android and publishing to Google Play Store.

---

## 📋 Prerequisites

### Required Software:
1. **Android Studio** (free)
   - Download: https://developer.android.com/studio
   - Install on Windows

2. **JDK 11 or Java 11**
   - Usually included with Android Studio
   - Verify: `java -version`

3. **Android SDK**
   - Installed via Android Studio
   - Minimum SDK: 21
   - Target SDK: 34

### Accounts:
- Google Account (for Play Store)
- Google Play Developer account ($25 one-time)

---

## 🚀 Step 1: Build Web App

```bash
cd c:\Users\ashwi\Documents\Projects\Medialert

# Build production version
npm run build

# Should create dist/ folder with ~50KB uncompressed files
```

---

## 🔧 Step 2: Setup Capacitor

```bash
# Install Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android

# Create Capacitor config (should exist already)
# npx cap init
# Choose:
# - App name: MediAlert
# - App ID: com.medialert.app
# - Web asset dir: dist
```

### Update capacitor.config.ts:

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

### Add Android Platform:

```bash
npx cap add android
```

Creates `android/` folder with complete Android project.

---

## 📦 Step 3: Open in Android Studio

```bash
# Option 1: Via command
npx cap open android

# Option 2: Manual
# Launch Android Studio
# File → Open → Select c:\Users\ashwi\Documents\Projects\Medialert\android
```

### Android Studio Setup:

1. Wait for Gradle sync (bottom right)
2. Go to **Build** → **Generate Signed Bundle/APK**
3. Choose **Android App Bundle** (for Play Store)

---

## 🔐 Step 4: Create Signing Configuration

When "Generate Signed Bundle/APK" dialog opens:

### Create New Keystore:

1. Click "Create new..."
2. **Key store path**: `C:\Users\ashwi\medialert.keystore`
3. **Password**: Create strong password (save this! ⚠️)
4. **Confirm Password**: Re-enter
5. **Key alias**: medialert-key
6. **Password**: Same as above
7. **Validity (years)**: 20 (or higher)
8. **Certificate**:
   - First and Last Name: Your Name
   - Organization: Your Company (or "Freelance")
   - City: Your City
   - State: Your State
   - Country Code: US
9. Click **OK**

**IMPORTANT:** Save the keystore file location and password somewhere safe!

Reference at: `C:\Users\ashwi\medialert.keystore`

---

## 🔨 Step 5: Build Signed Bundle

After creating keystore:

1. **Build variant**: Select "release"
2. **Destination folder**: Keep default or choose custom
3. Click **Create**

Android Studio builds the signed bundle:

```
Output: android/app/build/outputs/bundle/release/app-release.aab
Size: ~3-5 MB
```

### Command Line Alternative:

```bash
cd android
./gradlew bundleRelease -x lint
```

Output: `app/build/outputs/bundle/release/app-release.aab`

---

## 🧪 Step 6: Test APK (Optional but Recommended)

Before uploading to Play Store, test with APK:

```bash
cd android
./gradlew assembleRelease
```

Output: `app/build/outputs/apk/release/app-release.apk`

### Install on Emulator or Device:

```bash
# List connected devices
adb devices

# Install APK
adb install -r app/build/outputs/apk/release/app-release.apk

# Or use Android Studio's device manager
```

### Test Checklist:
- [ ] App launches without crashing
- [ ] All 5 screens load properly
- [ ] Medications display correctly
- [ ] Can add/edit/delete medications
- [ ] Notifications can be requested
- [ ] localStorage data persists
- [ ] No console errors

---

## 🏪 Step 7: Create Google Play Developer Account

1. Go to: https://play.google.com/console
2. Sign in with Google account
3. Accept Developer Agreement
4. Pay $25 one-time fee
5. Complete developer profile:
   - Developer name
   - Email
   - Address
   - Website (optional)

---

## 📝 Step 8: Create App Listing

### In Play Store Console:

1. **All apps** → **Create app**
2. **App name**: MediAlert
3. **Default language**: English
4. **App or game**: App
5. **Free or Paid**: Free
6. Click **Create app**

---

## 📊 Step 9: Fill App Details

### Dashboard → App Information:

#### 1. Basic Info
- **Name**: MediAlert
- **Short description** (80 chars): "Track your medications daily with reminders and adherence tracking"
- **Full description** (4000 chars):

```
MediAlert is your personal medication assistant. Never miss a dose again.

FEATURES:
• Medication Reminders: Get notified 2 minutes before each dose
• Adherence Tracking: See your medication consistency streaks
• Medication Management: Add, edit, and track remaining pills
• Weekly Stats: View your medication adherence over 7 days
• Doctor Info: Store and track your doctor's contact information
• Offline First: All data stored locally on your device

PRIVACY:
• All data stored on YOUR device only
• No account required, no sign-up
• No tracking or analytics
• No data sold to third parties
• GDPR and CCPA compliant

Start tracking your health today!
```

#### 2. App Category
- **Category**: Health & Fitness
- **Content rating**: Complete questionnaire

#### 3. Contact Details
- **Email**: your.email@example.com
- **Phone**: Your phone number
- **Website**: (optional)

---

## 🖼️ Step 10: Add Screenshots

### Required Screenshots:

Create 4-5 screenshots (1080 × 1920 px) showing:
1. **Home Screen**: Medications for today
2. **Medications Tab**: List of all medications
3. **Add Med**: Adding a new medication
4. **Stats**: Weekly adherence chart
5. **Profile**: User settings

### Tools to Create Screenshots:
- Android emulator in Android Studio
- Online tools: Screenshot.online, canva.com
- Native phone screenshots

### Upload Process:
1. Dashboard → **Graphics**
2. **Phone screenshots** → Upload (up to 8 screenshots)
3. Make sure screenshots show the green accent color (#00E5A0)

---

## 🎨 Step 11: Add Graphics

### Minimum Required:

1. **Icon** (512 × 512 px)
   - Upload your logo/app icon
   - Path: `public/icon-512.png`

2. **Feature Graphic** (1024 × 500 px)
   -Create in Canva:
   - Background: Dark (#0A0F1E)
   - Text: "MediAlert - Never Miss a Dose"
   - Accent color: #00E5A0

3. **App Title** (50 chars max): MediAlert

---

## 🔒 Step 12: Content Rating Questionnaire

Play Store requires content rating:

1. **Dashboard** → **App Content**
2. **Content rating questionnaire**
3. Answer questions (usually defaults are fine for health app):
   - Violence: None
   - Sexual content: None
   - Profanity: None
   - etc.
4. Get rating → **Save**

---

## 👤 Step 13: Data Safety Section

1. **Dashboard** → **App Content**
2. **Data safety** → **Manage**
3. Fill questionnaire:

```
Data Collected:
- Personal info: Name, Email (required to function)
- Health info: Medications, dosages (user provides)
- App diagnostics: Crashes only

Data Sharing: None - all data local

Security:
- Data encrypted at rest
- Data never leaves device
- No third-party sharing
```

---

## 📤 Step 14: Upload App Bundle

1. **Dashboard** → **Come to the Testing**
2. **Internal testing** → **Create release**
3. **Upload APK or App Bundle**:
   - Select: `app-release.aab` from Step 5
4. **Release notes**:
   ```
   Initial release of MediAlert
   - 5 integrated screens
   - Medication reminders
   - Adherence tracking
   - Offline support
   ```
5. **Review & confirm** → **Rollout to internal testing**

### Test with Testers:

- Invite 10-20 beta testers (via email in Internal testing tab)
- Collect feedback for 1 week
- Fix any bugs found

### Then: Rollout to Production

1. **Create new release** (same app bundle)
2. **Rollout to production**
3. **Release notes** for users
4. **Confirm**

---

## 🎉 Step 15: Submit for Review

1. **Dashboard** → **Countries/Regions**
   - Select where app is available (usually worldwide)

2. **Verify all requirements**:
   - [ ] Content rating complete
   - [ ] App content questionnaire complete
   - [ ] Privacy policy URL provided
   - [ ] Screenshots uploaded
   - [ ] Icon uploaded
   - [ ] Description complete
   - [ ] Version set
   - [ ] Release notes provided

3. **Review → Manage release**

4. **Submit for review**

⏳ **Review time**: Usually 1-3 hours, max 24 hours

---

## ✅ After Approval

Your app will be:
- ✅ Live on Play Store in ~24 hours
- ✅ Searchable as "MediAlert"
- ✅ Downloadable by anyone
- ✅ Viewable in statistics dashboard

---

## 📈 Monitor Your App

In Play Store Console:

### Statistics:
- Downloads
- Active installs
- Rating (out of 5 stars)
- Crash reports

### Reviews:
- User ratings and feedback
- Reply to reviews

### Releases:
- Track versions
- Plan updates

---

## 🔧 Troubleshooting

### Error: "Build failed"
```bash
# Clean and rebuild
cd android
./gradlew clean
./gradlew bundleRelease
```

### Error: "Keystore file not found"
- Check keystore path: `C:\Users\ashwi\medialert.keystore`
- Recreate if lost (new keys needed)

### Error: "App crashes on startup"
```bash
# Sync with latest web build
npm run build
npx cap sync android

# Rebuild bundle
cd android
./gradlew bundleRelease
```

### Error: "Symbols have not been uploaded"
- This is just a warning for crash reporting
- Can safely ignore for first release
- Later: Upload symbols in Play Console

### App not showing on Play Store
- Wait 2-4 hours for indexing
- Check "Countries/regions" setting
- Verify app wasn't rejected (check Console emails)

---

## 📝 Keystore Backup (CRITICAL!)

Save these in a safe place:
```
Keystore file: C:\Users\ashwi\medialert.keystore
Keystore password: [Your password]
Key alias: medialert-key
Key password: [Your password]
```

**Loss of keystore = cannot update app ever!** Keep backup.

---

## 🚀 What's Next?

1. ✅ Build APK/AAB
2. ✅ Create Play Store account
3. ✅ Fill app details & screenshots
4. ✅ Upload and test
5. ✅ Submit for review
6. 🎯 Launch! 🎉

**Then:** Follow `iOS_SETUP.md` for App Store publishing (requires Mac)

---

## 📚 Useful Links

- Play Store Console: https://play.google.com/console
- Android Studio: https://developer.android.com/studio
- App Bundle Format: https://developer.android.com/guide/app-bundle
- Gradle: https://gradle.org

---

**Your Android app will be live in 1-3 hours! 🚀**

