# 🚀 Deploy MediAlert to GitHub Pages

**Live link in ~10 minutes** with simple GitHub Pages deployment.

---

## 📋 Prerequisites

✅ GitHub account (free): https://github.com  
✅ Git installed on your computer  
✅ Your MediAlert code ready  

---

## 🎯 Step 1: Create GitHub Repository

### Option A: Via GitHub Web (Easy)

1. Go to: https://github.com/new
2. **Repository name**: `medialert` (or any name)
3. **Description**: "Mobile medication tracker app"
4. **Public** (so it's accessible)
5. **Add README** (optional)
6. Click **Create repository**

### Option B: Command Line

```bash
# Not needed if you use Option A above
```

---

## 🔧 Step 2: Initialize Git & Push Code

```bash
# Navigate to your project
cd c:\Users\ashwi\Documents\Projects\Medialert

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial MediAlert launch"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/medialert.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## ⚙️ Step 3: Configure for GitHub Pages

GitHub Pages serves from a subfolder `/medialert/` by default (unless it's a user page).

### Update vite.config.js

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/medialert/',  // Add this line - path to your repo
  server: {
    port: 5173,
    open: true
  }
})
```

### Or if using User Page

If your repo is named `YOUR_USERNAME.github.io`, use:

```javascript
base: '/'  // User pages don't need a subfolder
```

---

## 🏗️ Step 4: Build for Deployment

```bash
# Build production version
npm run build

# Creates dist/ folder ready for GitHub Pages
```

---

## 📤 Step 5: Enable GitHub Pages

### In GitHub (Web):

1. Go to your repository: `https://github.com/YOUR_USERNAME/medialert`
2. Click **Settings** (top right)
3. Left sidebar → **Pages**
4. **Source**: 
   - Branch: `main`
   - Folder: `/dist` (THE IMPORTANT PART!)
5. Click **Save**

GitHub will auto-build & deploy.

⏳ **Wait 1-2 minutes** for deployment...

---

## ✅ Step 6: Access Your Live App

Your app is now live at:

```
https://YOUR_USERNAME.github.io/medialert
```

Replace `YOUR_USERNAME` with your actual GitHub username.

**Example:** If your GitHub is `ashwi`, your link is:
```
https://ashwi.github.io/medialert
```

---

## 📱 Share Your App Link

Now you can share this link with anyone:

```
✅ https://YOUR_USERNAME.github.io/medialert
```

### They can:
1. **iPhone:** Open link → Share → Add to Home Screen
2. **Android:** Open link → Menu → Install app
3. **Desktop:** Bookmark or access anytime

---

## 🔄 Update Your App

After making changes:

```bash
# Build new version
npm run build

# Commit changes
git add .
git commit -m "Update: Added feature XYZ"

# Push to GitHub
git push

# GitHub auto-deploys (wait 1-2 min)
```

---

## 🆘 Troubleshooting

### "Pages not building"
- Check: Settings → Pages shows correct error
- Solution: Ensure `/dist` folder is selected, not root
- Rebuild: `npm run build` → `git push`

### "App shows blank page"
- Issue: Usually `base: '/medialert/'` path mismatch
- Check: `vite.config.js` has correct base path
- Fix: Rebuild and push again

### "Assets not loading (404 errors)"
- Issue: CSS/JS files not found
- Check: Open DevTools (F12) → Console tab
- Solution: Verify `base` path in `vite.config.js` matches repo name

### "Can't access from phone"
- Verify: Link is public (repo is public)
- Check: Phone has internet connection
- Test: Try on desktop first to confirm it works

---

## 💡 Advanced Options

### Custom Domain (Optional)

Want `medialert.com` instead of `username.github.io/medialert`?

1. Buy domain from: GoDaddy, Namecheap, etc.
2. In GitHub → Settings → Pages
3. Enter custom domain: `medialert.com`
4. Point DNS records to GitHub's IP (instructions in Settings)

---

### GitHub Actions Auto-Deploy (Optional)

For automatic rebuilds on every push, create `.github/workflows/deploy.yml`:

```yaml
name: Build and Deploy

on: [push]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

Then GitHub auto-deploys on every push!

---

## 📊 Monitor Your App

### View Traffic & Issues:
- GitHub Settings → Pages → View deployment
- See build logs and errors if any

### Share Metrics:
- Add Google Analytics (optional)
- Monitor user feedback

---

## ✨ Your Deployment Checklist

- [ ] Created GitHub repo
- [ ] Pushed code to `main` branch
- [ ] Updated `vite.config.js` with correct `base` path
- [ ] Ran `npm run build`
- [ ] Enabled GitHub Pages (Settings → Pages)
- [ ] Selected `/dist` folder
- [ ] Waited 1-2 minutes for deployment
- [ ] Accessed live link: `https://YOUR_USERNAME.github.io/medialert`
- [ ] Tested on phone (iPhone: Share → Add to Home Screen)
- [ ] Shared link with users

---

## 🎉 You're Done!

Your app is now:
- ✅ Live on GitHub Pages
- ✅ Accessible worldwide
- ✅ Installable on phones (PWA)
- ✅ Works offline
- ✅ Easy to update

### Next: Share Your Link!

Send this to users:
```
📱 MediAlert - Medication Tracker
https://YOUR_USERNAME.github.io/medialert

Never miss a dose again! ✨
```

---

## 📝 Quick Reference

| What | Where |
|------|-------|
| Your app URL | `https://YOUR_USERNAME.github.io/medialert` |
| Edit config | `vite.config.js` (set `base: '/medialert/'`) |
| Rebuild | `npm run build` |
| Deploy | `git push` (auto-deploys after 1-2 min) |
| View logs | GitHub Settings → Pages → View deployment |

---

**Congrats! MediAlert is live! 🚀**

