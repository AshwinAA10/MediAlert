# 🚀 MediAlert Deployment Checklist

## Pre-Deployment (Do Once)

- [x] App built and tested locally
- [x] Service worker configured for offline
- [x] Manifest.json created for PWA
- [x] App icons generated
- [x] index.html updated with PWA meta tags
- [x] README with installation instructions
- [x] Mobile setup guide created

---

## Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Login (or create free account at vercel.com)
vercel login

# Deploy
vercel
```

✅ You now have a live URL like: `https://medialert-abc123.vercel.app`

---

## Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build first
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

✅ Get live URL from Netlify dashboard

---

## Deploy to GitHub Pages

1. Create a GitHub repo
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial MediAlert app"
   git remote add origin https://github.com/YOUR_USERNAME/medialert.git
   git push -u origin main
   ```
3. Go to repo Settings → Pages
4. Deploy from `main` branch, `/dist` folder
5. GitHub Actions will auto-deploy

✅ Available at: `https://YOUR_USERNAME.github.io/medialert`

---

## Local Network Testing (Before Deploy)

```bash
# On laptop
npm run dev

# Find your IP address
ipconfig | grep "IPv4"
# Example: 192.168.1.100

# On phone (same WiFi)
# Open: http://192.168.1.100:5176
```

---

## Installation (After Deploy)

### iPhone
1. Safari → Your app URL
2. Share → Add to Home Screen
3. Name: MediAlert
4. Tap Add

### Android
1. Chrome → Your app URL
2. Menu (⋮) → Install app
3. Confirm

---

## Post-Installation

✅ Notify users to:
- Allow notifications (when prompted)
- Add their doctor info
- Add their medications
- Start tracking!

---

## Maintenance

**Auto-Updates:**
- Just deploy new version
- Service worker caches latest
- Users get update on next visit

**Clear Cache (if needed):**
- Users: Settings → Browser → Clear Cache
- Then reinstall from home screen

**Monitor:**
- Check for errors
- Test on real devices
- Gather user feedback

---

## Share Your App

**Give users this link:**
```
https://your-deployed-app.com
```

**Instructions file to share:**
- Use: `MOBILE_SETUP.md`
- Include in README

---

## Performance Metrics (After Deploy)

Check these on deployed site:
- Google Lighthouse score (should be 90+)
- Page load time (<2s)
- Works offline ✓
- Installable ✓

Run Lighthouse:
1. Chrome DevTools (F12)
2. Lighthouse tab
3. Generate report

---

## Common Deploy Issues

**Issue: Build fails**
- Solution: `npm run build` locally - check for errors

**Issue: App won't install**
- Solution: Check HTTPS is enabled
- Most hosts auto-enable (Vercel, Netlify, GitHub Pages)

**Issue: Service worker not working**
- Solution: Deploy to HTTPS (required for SW)
- Local dev works without HTTPS

**Issue: Notifications not working after deploy**
- Solution: HTTPS required
- Check browser permissions

---

## Next Steps

1. ✅ **Choose hosting** (Vercel recommended)
2. ✅ **Deploy** (5 minutes)
3. ✅ **Test on phone** (share URL)
4. ✅ **Share with friends** (give them URL + setup guide)

---

## Support Links

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- GitHub Pages: https://pages.github.com
- PWA Docs: https://web.dev/progressive-web-apps

---

You're ready to deploy! 🎉

Choose a hosting service above and get that app live in minutes!
