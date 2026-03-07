# 💝 2nd Anniversary Celebration Website

A beautiful, interactive static website to celebrate your 2nd anniversary. Built with HTML, CSS, and JavaScript, hosted on GitHub Pages for a permanent live link.

---

## 📱 File Structure

```
Project/
├─ index.html       ← Main page (Bootstrap + sections)
├─ styles.css       ← Complete styling & animations
├─ script.js        ← Interactive gallery & navigation
├─ README.md        ← Documentation
├─ assets/          ← All your media files
│  ├─ backgorund.jpg        ← Background image (NOTE: typo 'backgorund' in your file)
│  ├─ 1.jpg, 2.jpg, ...     ← Gallery photos
│  ├─ 12.mp4                ← Special video
│  └─ IMG_*.jpg             ← Additional photos
└─ .github/copilot-instructions.md
```

---

## ✨ Features

✓ **Responsive Design** – Works on desktop, tablet, and mobile
✓ **Bootstrap Grid** – Professional layout & styling
✓ **Animated Hearts** – Floating & pulsing animations
✓ **Interactive Gallery** – Beautiful photo grid with hover effects
✓ **Video Player** – Click button to play, back button to return home
✓ **Clickable Message** – Reveals a special surprise message
✓ **Background Image** – Full-screen romantic backdrop
✓ **Live Forever** – Hosted on GitHub Pages with permanent URL

---

## 🛠️ How to Use Your Images

### Update Gallery Images in script.js

The script automatically loads images from the array. Open `script.js` and update this section:

```javascript
const galleryImages = [
  '1.jpg',
  '2.jpg',
  '3.jpg',
  '4.jpg',
  '5.jpg',
  '6.jpg',
  '7.jpg',
  '8.jpg',
  '9.jpg',
  'IMG-20251128-WA0001.jpg',
  'IMG-20251211-WA0023.jpg',
  'IMG-20251211-WA0026.jpg'
  // Add more image filenames here
];
```

**Examples of what you can add based on your assets folder:**

```javascript
const galleryImages = [
  '1.jpg',
  '2.jpg',
  '3.jpg',
  '4.jpg',
  '5.jpg',
  '6.jpg',
  '7.jpg',
  '8.jpg',
  '9.jpg',
  'IMG-20251128-WA0001.jpg',
  'IMG-20251211-WA0023.jpg',
  'IMG-20251211-WA0026.jpg',
  'IMG_4035.HEIC',     // Note: HEIC files may not display in all browsers
  'IMG_4408.HEIC',
  'backgorund.jpg',
  // Add more image names that match your assets/ folder exactly
];
```

> ⚠️ **Important:** Make sure filenames match EXACTLY (including capitalization) with files in your `assets/` folder.

### Video File

In `index.html`, the video source is set to:

```html
<source src="assets/12.mp4" type="video/mp4">
```

This matches your `12.mp4` file in assets. If you want to use a different video, change this path.

### Background Image

The CSS uses your `assets/backgorund.jpg` (note: typo in filename). This is already set in `styles.css`:

```css
background: linear-gradient(...), url('assets/backgorund.jpg') no-repeat center center fixed;
```

If you rename the background file, update this line to match the new filename.

---

## 📝 Customize Text

Edit these in `index.html`:

**Home page heading:**
```html
<h1>Happy 2nd Anniversary, My Love! ❤️</h1>
```

**Main message:**
```html
<p class="lead">Two wonderful years filled with love, laughter, and unforgettable moments. Here's to many more!</p>
```

**Gallery section title:**
```html
<h2 class="mb-4">Our Beautiful Memories</h2>
```

**Video section title:**
```html
<h2 class="mb-4">A Special Video For You</h2>
```

**Secret message (in script.js):**
```javascript
loveMessage.textContent = "You are my everything. Happy Anniversary! 💖";
```

---

## 🚀 Publishing to GitHub Pages

### Step 1: Install Git

Download from https://git-scm.com/download/win and install it.

### Step 2: Initialize Repository

```powershell
cd C:\Users\sneha\Desktop\Project
git init
git add .
git commit -m "Anniversary site with photos and video"
```

### Step 3: Create GitHub Repository

1. Go to https://github.com/new
2. **Repository name:** `anniversary-site`
3. **Description:** Anniversary celebration website
4. Choose **Public** (important for sharing)
5. Click **Create repository**

### Step 4: Push to GitHub

```powershell
git remote add origin https://github.com/YOUR_USERNAME/anniversary-site.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 5: Enable GitHub Pages

1. Go to your GitHub repo
2. Click **Settings** → **Pages**
3. Select **main** branch and **/ (root)** folder under Source
4. Click **Save**
5. Wait 1-2 minutes, refresh
6. Your live URL will appear: `https://YOUR_USERNAME.github.io/anniversary-site/`

**Share this URL with your girlfriend!** 🎉

---

## 🔄 Update Content Anytime

After publishing, you can update files and push changes:

```powershell
git add .
git commit -m "Added new photos"
git push
```

GitHub Pages auto-deploys in 1-2 minutes.

---

## 📄 File Details

### `index.html` – Main Page
- Three sections: Home, Memories Gallery, Video
- Bootstrap responsive layout
- Navigation buttons
- Video player with controls

### `styles.css` – Styling & Animations
- Background image with overlay
- Floating/pulsing heart animations
- Hover effects on gallery
- Responsive grid (auto-adjusts for mobile, tablet, desktop)
- Button transitions

### `script.js` – Interactivity
- Section navigation (show/hide)
- Gallery auto-population from image array
- Video play/pause controls
- Message reveal on click
- Error handling for missing images

---

## 🤔 Troubleshooting

**Images not showing?**
- Check exact filename spelling in script.js array
- Verify files exist in `assets/` folder
- Open browser console (F12) to see error messages

**Video won't play?**
- Confirm video file path in `index.html`
- Ensure video is in MP4 format
- Check file exists in `assets/`

**Mobile layout broken?**
- Bootstrap handles responsiveness
- Check media queries in `styles.css`

**Site not live on GitHub?**
- Wait 2-3 minutes after enabling Pages
- Hard refresh browser (Ctrl+Shift+R)
- Verify repository is Public

---

## 💡 Enhancement Ideas

- Add background music with `<audio>` tag
- Create more `@keyframes` animations in CSS
- Use a lightbox library for fullscreen images
- Add custom domain through GitHub Pages settings
- Use CSS gradients for fancier backgrounds

---

**Enjoy celebrating your 2nd anniversary! 💑**

For help: https://docs.github.com/en/pages
