# 🍎 iOS Setup: App Store Publishing Guide

Complete step-by-step instructions for building MediAlert for iOS and publishing to Apple App Store.

**⚠️ REQUIREMENTS: Mac computer (MacBook, iMac, Mac Mini) - iOS development requires Xcode which is macOS only**

---

## 📋 Prerequisites

### Required on Mac:
1. **Xcode** (free)
   - Download from App Store or https://developer.apple.com/xcode
   - ~15GB disk space
   - Latest version (Xcode 15+)

2. **CocoaPods** (free package manager)
   ```bash
   sudo gem install cocoapods
   ```

3. **Capacitor CLI** (already installed)
   ```bash
   npm install -g @capacitor/cli
   ```

### Accounts:
- Apple ID (free)
- Apple Developer Program account ($99/year)
  - https://developer.apple.com/programs
  - One-time enrollment

### Devices for Testing (Optional):
- iPhone or iPad to test builds
- Or use Xcode simulator

---

## 🚀 Step 1: Build Web App (on Windows/Mac)

```bash
cd ~/Projects/Medialert  # or your path

# Build for production
npm run build

# Creates dist/ folder with app files
```

---

## 📱 Step 2: Setup Capacitor for iOS (on Mac)

Transfer your project to Mac if not already there:

```bash
# On Mac terminal
cd ~/Projects/Medialert

# Add iOS platform
npm install @capacitor/ios
npx cap add ios

# Creates ios/ folder with Xcode project
```

### Update capacitor.config.ts:

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.medialert.app',
  appName: 'MediAlert',
  webDir: 'dist',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#0A0F1E',
      showSpinner: true,
      spinnerColor: '#00E5A0'
    }
  }
};

export default config;
```

---

## 🔧 Step 3: Open in Xcode

```bash
# Option 1: Command line
npx cap open ios

# Option 2: Manual
# Open Finder → navigate to ios/App
# Double-click App.xcworkspace (NOT App.xcodeproj!)
```

### First Time Setup:

1. Xcode opens with project
2. Wait for indexing to complete (bottom right progress)
3. Left sidebar → Select "App" project
4. **Main → Signing & Capabilities**

---

## 🔐 Step 4: Setup Signing Certificate

### Convert Apple ID to Developer Account:

1. Go to: https://developer.apple.com/programs
2. Sign in with Apple ID
3. Enroll in Apple Developer Program ($99/year)
4. Create your developer team

### Create Signing Certificate in Xcode:

1. **Xcode menu** → **Preferences**
2. **Accounts** tab
3. Click **+** to add your Apple ID
4. Sign in with Apple ID
5. Return to main editor

### Configure Signing:

1. **Project Navigator** (left) → Select "App"
2. **Signing & Capabilities** tab
3. **Team**: Select your team name
4. **Bundle Identifier**: `com.medialert.app` (must match)
5. Xcode auto-generates certificate

---

## 💳 Step 5: Create App Store Record

### In App Store Connect:

1. Go to: https://appstoreconnect.apple.com
2. Sign in with Apple ID
3. **My Apps** → **+** button
4. **New App**
5. Fill in:
   - **Platform**: iOS
   - **Name**: MediAlert
   - **Primary Language**: English
   - **Bundle ID**: com.medialert.app (matches Xcode!)
   - **SKU**: medialert-001 (any unique string)
   - **User Access**: None needed for now

6. **Create**

---

## 📝 Step 6: Fill App Information

### In App Store Connect → MediAlert App Page:

#### App Information:

1. **General Information**
   - **Category**: Health & Fitness
   - **Subcategory**: (optional)
   - **Subtitle**: Never miss a dose
   - **Descriptive Keyword Tags**: medication tracking, reminders, health

#### Description:

```
MediAlert is your personal medication assistant that never lets you miss a dose.

FEATURES:
• Medication Reminders: Get notified 2 minutes before each dose
• Adherence Tracking: See your medication consistency with daily streaks
• Medication Management: Add, edit, and track remaining pills
• Weekly Statistics: View 7-day adherence with color-coded insight
• Doctor Information: Store and quickly access your doctor's contact
• Offline First: All data stays on your device - always private

PRIVACY & SECURITY:
✓ All data stored locally on YOUR device only
✓ No account or sign-up required
✓ No tracking or analytics
✓ No data shared with third parties
✓ GDPR and CCPA compliant
✓ Complete privacy control

Perfect for managing:
- Chronic conditions
- Regular medications
- Prescription tracking
- Doctor follow-ups

Download MediAlert today and take control of your medication routine!
```

#### Keywords (optional):

```
medication, reminder, health, tracker, adherence, prescription, pills, doctor
```

#### Support Email:
```
support@medialert.app
```

#### Privacy Policy URL:
```
https://[your-domain]/privacy-policy
```
(You'll host this on your website)

---

## 🖼️ Step 7: Prepare Screenshots

### Required Screenshot Sizes:

For each device type, need 2-10 screenshots (minimum 5 recommended):

| Device | Size | Examples |
|--------|------|----------|
| 6.7" iPhone (Pro Max) | 1284 × 2778 px | Home, Medications, Stats |
| 6.1" iPhone | 1170 × 2532 px | Home, Medications, Stats |
| 5.5" iPhone SE | 1125 × 2436 px | Home, Medications, Stats |

### Create Screenshots:

#### Using Xcode Simulator:

```bash
# Build and run simulator
xcodebuild -scheme App -configuration Release -derivedDataPath build -showBuildSettings

# Or in Xcode:
# Product → Destination → iPhone 15 Pro Max
# Product → Run
```

Then: Hardware → Take Screenshot

#### Using Mac Screenshots:

```bash
# Take screenshot of simulator
screencapture -o screenshot1.png
```

#### Using Online Tools:

- Figma (canva.com, figma.com)
- Screenshot tools

### What to Show:

1. **Home Screen**
   - Today's medications
   - Progress bar (green accent #00E5A0)
   - Add medication button

2. **Medications Tab**
   - List of all medications
   - Quick refill options
   - Delete/edit buttons

3. **Add Medication**
   - Add form with time selection
   - Demonstrates core feature

4. **Statistics Tab**
   - Weekly adherence chart
   - Shows data tracking

5. **Profile Tab**
   - Doctor information
   - Settings

### Upload in App Store Connect:

1. **App Store → Prepare for Submission**
2. **Screenshots** section
3. For each device size:
   - Click **+** to add screenshots
   - Upload 2-5 PNG images
   - Reorder by dragging

---

## 🎨 Step 8: Add App Icon & Graphics

### App Icon (1024 × 1024 px):

1. **App Store Connect** → **App Icon**
2. Upload: `public/icon-512.png` (scale to 1024×1024)

### Preview & Screenshots Tips:

- Use dark background (#0A0F1E) to showcase green accent
- Show all 5 main screens
- Include key features: reminders, tracking, stats
- Add text overlays highlighting features

---

## 🧪 Step 9: Build & Test

### Run on Simulator:

```bash
# In Xcode: Product → Run
# Or: Cmd + R
```

### Run on Real Device:

1. Connect iPhone via USB
2. Xcode → select your device (top bar)
3. **Product → Run** (Cmd + R)

### Test Checklist:
- [ ] App launches without crashing
- [ ] All 5 screens work
- [ ] Medications display correctly
- [ ] Can add/edit/delete medications
- [ ] localStorage persists (refresh app)
- [ ] Notifications work
- [ ] No console errors

---

## 📦 Step 10: Create Production Build

### Archive for App Store:

```bash
# In Xcode:
# Product → Destination → Generic iOS Device
# Product → Archive
```

Or via Xcode GUI:

1. **Product** menu → **Archive**
2. Select "Generic iOS Device"
3. Wait for build (~2-5 minutes)
4. Xcode Organizer opens automatically

---

## 📤 Step 11: Upload to App Store Connect

### From Xcode Organizer:

1. Your archive appears in list
2. Click **Distribute App**
3. **App Store Connect** → **Next**
4. **Upload** → **Next**
5. Select:
   - Automatically manage signing ✓
   - Upload your symbols ✓
6. Review details → **Upload**

Wait ~5-10 minutes for upload to process.

### From Command Line (Alternative):

```bash
# Export archive
xcodebuild -exportArchive \
  -archivePath build.xcarchive \
  -exportOptionsPlist exportOptions.plist \
  -exportPath export

# Upload using validationtool
xcrun altool --upload-app \
  -f export/*.ipa \
  -u your-apple-id@example.com \
  -p your-app-specific-password
```

---

## ✅ Step 12: Submit for Review

### In App Store Connect:

1. **App Store → Version Information**
2. **Version** (e.g., 1.0)
3. **Build**:
   - Click **Select a build to test**
   - Your uploaded build appears
   - Select it

4. **Release Information**
   - **Version Release Notes**:
   ```
   Initial release of MediAlert!
   - Medication reminders
   - Adherence tracking
   - Weekly statistics
   - Doctor information
   - Privacy-first design
   ```

5. **App Review Information**:
   - **Uses third-party API?** No
   - **Sign-in required?** No
   - **Categories**: Health & Fitness
   - **Export Compliance**: No encryption
   - **IDFA**: No (we don't track users)
   - **Demo account**: Not needed

6. **Pricing and Availability**:
   - **Pricing Tier**: Free
   - **Available in**: Worldwide (or select countries)

7. Review all sections (green checkmarks ✓)

8. **Submit for Review** button

⏳ **Review time**: Usually 24-48 hours, max 5 days

---

## 🎉 After Approval

Your app will automatically:
- ✅ Appear on App Store within 12 hours
- ✅ Be searchable as "MediAlert"
- ✅ Be available worldwide (or your selected countries)
- ✅ Support automatic updates via App Store

---

## 📊 Monitor Your App

### In App Store Connect:

#### Sales & Trends:
- Downloads
- Revenue (if paid)
- Active devices
- Crashes

#### Reviews & Ratings:
- Star ratings
- User reviews
- Reply to reviews to build trust

#### Performance:
- Usage metrics
- Crash reports
- Performance data

---

## 🔄 Publishing Updates

### To Release Version 1.1:

```bash
# Update version
# In capacitor.config.ts:
// version: "1.1.0"

# Rebuild web
npm run build
npx cap sync ios

# In Xcode:
# Product → Archive
# Distribute → Upload
```

Then submit new version same as first release.

---

## 🔧 Troubleshooting

### Error: "Bundle ID mismatch"
- Check: App Store Connect Bundle ID = Xcode Bundle ID = capacitor.config.ts appId
- All three must match exactly

### Error: "Certificate not valid"
```bash
# Regenerate certificate
# Xcode → Preferences → Accounts → Manage Certificates → Create
```

### Error: "App crashes on startup"
```bash
# Make sure web build is up to date
npm run build
npx cap sync ios

# Then rebuild archive in Xcode
Product → Clean Build Folder (Shift+Cmd+K)
Product → Archive
```

### Error: "Upload rejected"
- Check email from App Store Review Team
- Common issues:
  - Missing privacy policy
  - Unclear app purpose
  - Crash on launch
  - Fix issue, resubmit

### Simulator: App won't install
```bash
# Erase simulator
# Device → Erase All Content and Settings
# Then rebuild and run
```

---

## 📝 Important Files

### iOS Keychain (for passwords):

Xcode auto-manages certificates. Backup Xcode settings:

```bash
# Backup Xcode data (on Mac)
cp -r ~/Library/Developer/ ~/Desktop/XcodeBackup

# Keep developer certificates safe!
```

### App Store Records:

Save these details:
- App ID: 12345678901234
- Bundle ID: com.medialert.app
- Version numbers released
- Screenshots versions

---

## 🚀 What's Next?

1. ✅ Sign up for Apple Developer Program ($99/year)
2. ✅ Create App Store record
3. ✅ Prepare screenshots & graphics
4. ✅ Build & test on device
5. ✅ Upload archive to App Store Connect
6. ✅ Submit for review
7. 🎯 Launch! 🎉

**Timeline**: ~2 hours setup + 24-48 hours review = **your app goes live!**

---

## 📚 Useful Apple Links

- App Store Connect: https://appstoreconnect.apple.com
- Developer Program: https://developer.apple.com/programs
- Xcode: https://developer.apple.com/xcode
- TestFlight: https://developer.apple.com/testflight
- Distribution Guide: https://developer.apple.com/ios/submit
- Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines

---

## ❓ Still Having Issues?

### Common Apple Review Rejections:

**Rejection: "Incomplete app information"**
- Solution: Fill all required fields in App Store Connect
- Check: Privacy policy URL must be valid

**Rejection: "App crashes on startup"**
- Solution: Test on real device before upload
- Check: All web assets in dist/ folder

**Rejection: "Violates Health Claim guidelines"**
- Solution: Don't claim to diagnose/treat disease
- Examples of OK: "track medications", "set reminders"
- Examples to avoid: "cures diabetes", "treats hypertension"

**Rejection: "Misleading category"**
- Solution: Ensure category "Health & Fitness" is correct
- MediAlert fits perfectly

---

**Your iOS app will be live in 24-48 hours after submission! 🚀**

Good luck! 🎉

