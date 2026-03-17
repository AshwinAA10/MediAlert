# 📱 MediAlert Mobile Installation Guide

## Step-by-Step: From Laptop to Your Phone

---

## Step 1: Build & Deploy (On Your Computer)

### Option A: Deploy to Vercel (Easiest - Recommended)

```bash
# Go to your project folder
cd c:\Users\ashwi\Documents\Projects\Medialert

# Login to Vercel (or create free account)
npm install -g vercel
vercel login

# Deploy
vercel

# You'll get a URL like: https://medialert.vercel.app
```

✅ Save this URL - you'll use it on your phone!

### Option B: Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option C: Local Network (For Testing Only)

```bash
npm run dev
# Find your computer's IP: ipconfig
# On phone, go to: http://YOUR_IP:5176
```

---

## Step 2: Install on iPhone 📲

1. **Open Safari** and go to your URL (e.g., `https://medialert.vercel.app`)

2. **Tap the Share button** (square with up arrow at bottom)
   ![Share Button](https://help.apple.com/assets/63A2E3DBC8FB4640B6D008C2/63A2E3DBCD7C5B0F0D75FBCE/en_GB-2f74e0c1bb9c6a9a89e74bcc8ceaa84a.png)

3. **Scroll down and tap "Add to Home Screen"**
   
4. **Edit the name** (it should say "MediAlert")

5. **Tap "Add"** in top right

6. **Done!** Look for MediAlert icon on your home screen

7. **Open it** - it will launch in full-screen mode like a native app

---

## Step 3: Install on Android 📱

### Chrome Browser:

1. **Open Chrome** and go to your URL

2. **Tap the menu** (⋮ three dots at top right)

3. **Tap "Install app"** or **"Add to Home screen"**

4. **Confirm** the installation popup

5. **Done!** Icon appears on home screen

### Firefox:

1. Open Firefox, go to your URL
2. Tap menu → Install
3. Choose "Home Screen"
4. Confirm

### Samsung Internet:

1. Open Samsung Internet, go to your URL
2. Tap menu → Add to home screen
3. Confirm

---

## Step 4: First Time Setup ⚙️

When you first open the app on your phone:

### 1️⃣ **Allow Notifications**
   - You'll see "Allow notifications?" 
   - Tap **"Allow"** to get medication reminders
   - (You can change this in Profile → Settings later)

### 2️⃣ **Add Your Doctor Info**
   - Tap **Profile** tab (👤)
   - Tap **Edit** on doctor info
   - Add doctor name, phone, specialty
   - Tap **Save**

### 3️⃣ **Add Your Medications**
   - Tap the big **+** button in the center bottom
   - Fill in:
     - **Name**: e.g., "Metformin 500mg"
     - **Dose**: e.g., 1
     - **Unit**: e.g., tablet
     - **Times**: Check boxes for (8am, 1pm, 6pm, 9pm)
     - **With food**: Yes/No
     - **Remaining pills**: How many you have
   - Tap **Save**
   - Repeat for each medication

### 4️⃣ **Start Tracking**
   - Go to **Home** tab
   - Tap the circle on each medication when you take it ✓
   - Watch your progress bar update!

---

## Step 5: Using the App 🎯

### Daily Routine:

**Morning:**
- Open app → Home screen shows today's meds
- Check items off as you take them
- 💊 Circle fills with checkmark when done

**Throughout Day:**
- Get notified 2 minutes before each dose
- Tap notification or open app to mark taken
- See upcoming doses below

**Evening:**
- Check Stats tab to see weekly progress
- Green = good adherence, Yellow/Red = need to catch up

---

## Step 6: Enable Notifications 🔔

**Already did this in Step 4!**

But if you see "Notifications disabled":

### On iPhone:
1. Settings → Notifications
2. Find Safari (or your browser)
3. Turn on "Allow Notifications"

### On Android:
1. Settings → Apps → Chrome (or your browser)
2. Tap Notifications
3. Turn ON

---

## Step 7: Keep App Updated 🔄

The app auto-updates when deployed. Your data stays safe!

**To manual refresh:**
- Pull down from top of app (like pulling to refresh)
- Or close and reopen

---

## 💡 Tips & Tricks

### Customize Home Screen
- Add to home screen labels your icon - change name as desired
- Arrange with other app icons

### Quick Refill
- **Medications tab** → tap **−** to record taking 1 pill
- Tap **↺** to add 30 pills (quick refill)

### View Doctor Info
- **Profile tab** → see your doctor's phone number
- Tap phone number to call directly

### Offline Mode
- App works WITHOUT internet!
- Data saves locally
- When online again, stays synced

### Battery Saver
- App uses minimal battery
- Notifications only check every minute
- Can safely run in background

---

## ❓ Troubleshooting

### "App won't install"
- ✅ Make sure you're using HTTPS (URL starts with `https://`)
- ✅ Try a different browser
- ✅ Restart your phone

### "Notifications not working"
- ✅ Check it's enabled: Profile → Settings → Notifications → Toggle ON
- ✅ Check browser notifications are allowed (system settings)
- ✅ Close and reopen app

### "My data disappeared"
- ✅ Don't clear browser cache (it erases app data)
- ⚠️ If you accidentally cleared it, data is gone (no backup without export feature)
- Tip: Export data regularly to backup

### "App is slow"
- ✅ Refresh the page
- ✅ Close other apps/browser tabs
- ✅ Restart phone
- Note: First load might be slow if offline

---

## 🎉 Success!

You now have a fully functional medication tracking app on your phone! 

### What's included:

✅ 5 screens (Home, Medications, Add, Stats, Profile)
✅ Daily medication schedule
✅ Progress tracking
✅ Reminders
✅ Doctor info storage
✅ Weekly stats
✅ Runs offline
✅ Syncs automatically

---

## 📞 Next Steps

**Want to share with others?**
- Send them the URL
- They can install just like you did!
- Each person's data is private to their device

**Found a bug?**
- Note what happened
- Try refreshing the app
- Try different device/browser

**Want more features?**
- Export data as CSV
- Multiple medication times
- Barcode scanner
- Family sharing
- → Let me know!

---

## 🎯 Your Medication Journey Starts Now! 💊

Never miss a dose again. MediAlert has you covered.

**Home Screen** → Track daily  
**Medications** → Manage pills  
**Stats** → See progress  
**Profile** → Customize  

Tap, track, stay healthy! 🏥
