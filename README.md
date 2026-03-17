# MediAlert - Medication Tracker 💊

A beautiful, mobile-first medication tracking app. Never miss a dose again!

## Features

✅ **Medication Tracking** - Log your doses daily with one tap  
✅ **Reminders** - Get browser notifications when it's time to take your meds  
✅ **Adherence Tracking** - See your weekly progress with color-coded charts  
✅ **Streak Counter** - Build and maintain your medication streak  
✅ **Doctor Info** - Store your doctor's contact information  
✅ **Refill Alerts** - Get warned when pills are running low  
✅ **Offline Support** - Works without internet (data syncs when online)  
✅ **Installable** - Add to home screen like a native app  

## Getting Started

### Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5176](http://localhost:5176) in your browser.

### Build for Production

```bash
npm run build
```

This creates an optimized `dist/` folder ready to deploy.

---

## 📱 **How to Install on Your Phone**

### iPhone (iOS)

1. Open Safari and go to your deployed app URL
2. Tap the **Share** button (square with arrow)
3. Tap **Add to Home Screen**
4. Name it "MediAlert" and tap **Add**
5. The app will now appear on your home screen like a native app
6. Open it from home screen - it will launch in fullscreen mode

**First Time Setup:**
- Allow notifications when prompted
- Add doctor info in Profile
- Add your medications
- Start tracking!

### Android

1. Open Chrome and go to your deployed app URL
2. Tap the **menu** (⋮) in top right corner
3. Tap **Install app** or **Add to Home screen**
4. Confirm the installation
5. The app will now appear on your home screen

**For other browsers:**
- Firefox: Tap menu → Install
- Samsung Internet: Tap menu → Add to home screen

---

## 🚀 **Deploy Online (Free Options)**

### Option 1: Vercel (Recommended - Fastest)

```bash
npm install -g vercel
vercel
```
Then open your browser - it gives you a live URL immediately!

### Option 2: Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages

1. Create a GitHub repo and push your code
2. Go to repo **Settings** → **Pages**
3. Set source to `GitHub Actions`
4. Actions will auto-build and deploy

---

## 📖 **How to Use**

### Home Screen
- View today's medication schedule
- Tap the circle to mark doses as taken ✓
- Check your streak and upcoming doses
- See weekly date strip (swipe to view other days' stats)

### Medications Screen
- See all your medications
- Quick refill buttons: 
  - **−** button: Record taking 1 pill
  - **↺** button: Add 30 pills quickly
- **Edit**: Modify medication details
- **Delete**: Remove medication

### Add Medication Screen
- Click the big **+** button in bottom center
- Fill in:
  - Medication name
  - Dose amount & unit (tablet, capsule, ml, etc)
  - Times to take (8am, 1pm, 6pm, 9pm)
  - Whether to take with food
  - How many pills remaining
- Saves automatically

### Stats Screen
- **Weekly Chart**: Bar chart with color coding:
  - 🟢 Green: ≥80% adherence
  - 🟡 Yellow: 50-79% adherence
  - 🔴 Red: <50% adherence
- **Metrics**: This week %, best streak, doses taken/missed this month

### Profile Screen
- **Doctor Info**: Add/edit doctor name, phone, specialty
- **Settings**:
  - Notifications - medication reminders (default ON)
  - Sound Alerts - audio notifications (default OFF)
- Your name and email display at top

---

## 🔔 **Getting Notifications**

**First Time:**
When you open the app, you'll see a permission request. **Tap "Allow"** to enable notifications.

**How it works:**
- App checks every minute for upcoming medications
- 2 minutes before scheduled time, you get a browser notification
- Notification shows medication name, dose, and if it needs food
- Works even if app is not open!

**Mobile specific:**
- **iPhone**: Notifications appear at top of screen
- **Android**: Notifications appear in notification center

---

## 💾 **Data Storage & Privacy**

✅ **100% Private** - All data stored on YOUR device only  
✅ **No servers** - Nothing sent to internet  
✅ **Persistent** - Data saved even after phone restart  
✅ **Offline ready** - App works without internet  

Data includes:
- Medications & schedules
- Daily medication logs
- Your profile & doctor info
- Streak records

---

## ⚙️ **Tech Stack**

- **React 18** - UI framework
- **Vite 4.5** - Build tool  
- **Tailwind CSS** - Responsive styling
- **Service Workers** - Offline PWA support
- **Web Notifications API** - Push reminders
- **localStorage** - Local data persistence

---

## 🐛 **Troubleshooting**

### App not installing?
- **Solution**: Make sure you're on HTTPS (check URL starts with `https://`)
- Try different browser: Chrome (Android) or Safari (iOS)
- Clear browser cache and try again

### Notifications not working?
- **Solution**: Check browser settings → Notifications → MediAlert → Allow
- Not available in private/incognito mode
- Make sure notifications are enabled for the website

### Data disappeared?
- **Solution**: Don't clear browser cache (it erases app data!)
- Use app menu to export data before clearing cache
- Data syncs with server after online (when implemented)

### App crashes or freezes?
- Refresh the page (pull-down to refresh on mobile)
- Close browser and reopen
- Reinstall from home screen
- Clear app cache: Settings → Apps → MediAlert → Clear Cache

### Can't add medications?
- Make sure all fields are filled (name, at least 1 time, remaining pills)
- Check browser console for errors: Settings → Developer tools

---

## 📄 **License**

MIT - Personal and commercial use allowed

---

## 🎯 **Roadmap**

Future features coming soon:
- [ ] Export data as CSV/PDF
- [ ] Multiple doctor profiles
- [ ] Medication interactions checker
- [ ] Monthly compliance report
- [ ] Dark/Light theme toggle
- [ ] Family sharing & medications list viewing
- [ ] Barcode scanner for pills

---

## 🆘 **Support**

Having issues? Try:
1. Refresh the app (pull down on mobile)
2. Clear app cache
3. Try on different browser
4. Check console for error messages

---

Made with ❤️ for your health 💊  
**MediAlert** - Never miss a dose again!


This creates an optimized production build in the `dist/` folder.

## 📱 Screens Overview

### Home Screen
- Daily greeting with user avatar
- Weekly date strip for date selection
- Today's progress card with animated progress bar
- Today's medications list with check buttons
- Upcoming doses preview
- Streak counter with 7-day visualization

### Medications Screen
- Full medication library with filtering by time of day
- Edit and Delete functionality per medication
- Low stock alerts for medications with < 5 pills remaining

### Add Medication Screen
- Form to add or edit medications
- Name, dosage, and unit selection
- Multi-select time of day scheduling
- With food toggle
- Remaining pills input
- Color tag selection

### Stats Screen
- Weekly adherence bar chart (Mon-Sun)
- Color-coded bars: green (≥80%), yellow (50-79%), red (<50%)
- Summary metric cards:
  - This week's adherence percentage
  - Best streak record
  - Total doses taken this month
  - Missed doses this month
- AI-powered insights based on adherence

### Profile Screen
- User profile display with avatar
- Settings toggles:
  - Notification reminders
  - Daily summary reports
  - Sound alerts
- Doctor's information
- App version footer

## 💾 Data Structure

### Medication
```javascript
{
  id: "med_001",
  name: "Metformin 500mg",
  dose: 1,
  unit: "tablet", // tablet | capsule | ml | drops
  times: ["08:00", "21:00"],
  withFood: true,
  remainingPills: 14,
  color: "green" // green | blue | red | yellow | purple
}
```

### Daily Log Entry
```javascript
{
  date: "2026-03-16",
  medId: "med_001",
  time: "08:00",
  taken: true,
  takenAt: "2026-03-16T08:14:00"
}
```

### User Profile
```javascript
{
  name: "Priya",
  email: "priya@email.com",
  streak: { current: 14, best: 21 },
  notifications: true,
  dailySummary: true,
  soundAlerts: false
}
```

## 🎨 Design System

### Colors
- Background: `#0A0F1E`
- Surface: `#111827`
- Card: `#1A2235`
- Border: `#1E2D45`
- Accent (Green): `#00E5A0`
- Blue: `#5B8FFF`
- Danger: `#FF6B6B`
- Warning: `#FFD166`
- Text Primary: `#F0F4FF`
- Text Muted: `#7A8FAF`

### Typography
- Font: "DM Sans" (body), "DM Mono" (monospace)
- Border Radius: 20px for cards, 48px for phone frame
- Phone Frame: 375px × 812px with 34px notch

## 🔔 Notifications

The app uses Web Notifications API to send medication reminders. Reminders are scheduled based on medication times and respect user notification settings.

## 💾 LocalStorage Keys

- `medialert_medications` - Array of medication objects
- `medialert_logs` - Array of daily log entries
- `medialert_user` - User profile object

## 🌱 Seed Data

The app comes pre-loaded with 4 sample medications for the user "Priya":
- Metformin 500mg (Morning)
- Lisinopril 10mg (Morning)
- Vitamin D3 1000IU (Afternoon)
- Atorvastatin 20mg (Night)

## 🚀 Future Enhancements

- Backend API integration
- Cloud sync across devices
- Doctor's notification system
- Advanced reports and analytics
- Refill reminders integration
- Medication interactions checker
- Social sharing features

## 📋 License

This project is open source and available for personal and clinical use.

## 👥 Support

For support, feedback, or bug reports, please create an issue in the repository.

---

**Built with ❤️ for better medication adherence**
