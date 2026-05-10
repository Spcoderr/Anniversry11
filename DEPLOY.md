# 💖 Our Love Story — Anniversary Website

## 🚀 Deploy to Vercel in 3 Steps

### Step 1 — Push to GitHub
```bash
cd C:\Users\sajit\baby
git init
git add .
git commit -m "💖 Anniversary surprise website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/baby.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to **https://vercel.com** → Sign in with GitHub
2. Click **"New Project"** → Import your `baby` repo
3. Framework: **Vite** (auto-detected)
4. Click **"Deploy"** — done in ~1 minute!

### Step 3 — Share the link 🎉
Your site will be live at: `https://baby-xxxxx.vercel.app`

---

## 📸 Adding More Photos

Place photos in `public/photos/` with names:
- `photo1.jpg` through `photo13.jpg` (already done!)
- For extra photos: `photo14.jpg`, `photo15.jpg`, etc.

Then update `src/components/PhotoGallery.jsx` to add more entries.

---

## 💻 Run Locally
```bash
npm run dev
```
Open: http://localhost:5173

## 🏗️ Build for Production
```bash
npm run build
```
