# 🧣 Paneri Sarees Porbandar — Social Media Portfolio
### Crafted by @socialwithamin

---

## 📁 Project Structure

```
paneri-sarees/
│
├── index.html                  ← Main entry point
│
├── assets/
│   ├── css/
│   │   ├── style.css           ← Core styles, variables, all components
│   │   ├── animations.css      ← Keyframes & animation utilities
│   │   └── responsive.css      ← Breakpoint overrides (mobile-first)
│   │
│   ├── js/
│   │   ├── main.js             ← Core JS: cursor, navbar, lightbox, form, counters
│   │   ├── slider.js           ← Swiper carousel initialization
│   │   ├── animations.js       ← AOS init, typewriter, floating animations
│   │   └── particles.js        ← Canvas particle system for hero
│   │
│   └── images/
│       ├── hero/               ← Hero section images & OG cover
│       ├── portfolio/          ← Replace emoji placeholders with real photos
│       ├── reels/              ← Reel thumbnail images
│       ├── profile/            ← Client profile picture
│       └── icons/              ← Brand icons
│
├── assets/videos/              ← Upload reel1.mp4, reel2.mp4, reel3.mp4 here
│
└── README.md

```

---

## 🚀 Setup Instructions

1. **Open** `index.html` in any browser — no build step needed.
2. **Add images**: Drop your real client images into `assets/images/portfolio/` and reference them in the `.portfolio-img` divs inside `index.html`.
3. **Add videos**: Upload MP4 reels to `assets/videos/`. Replace the `<div class="reel-bg">` emoji placeholders with:
   ```html
   <video src="assets/videos/reel1.mp4" loop muted playsinline></video>
   ```
4. **Update contact info**: Edit phone, email, and WhatsApp links in the Contact section and floating WA button.
5. **Deploy**: Upload the entire folder to Vercel, Netlify, or any static host.

---

## 🎨 Color Theme

| Variable         | Value     | Usage              |
|------------------|-----------|--------------------|
| `--bg`           | `#F5F3EE` | Page background    |
| `--accent`       | `#8A8B4A` | Primary accent     |
| `--accent-light` | `#b8b97a` | Lighter accent     |
| `--dark`         | `#111111` | Dark text          |
| `--mid`          | `#7D7D7D` | Muted text         |

---

## ✅ Features Included

- [x] Page loader animation
- [x] Custom cursor with hover effects
- [x] Scroll progress bar
- [x] Sticky glassmorphism navbar (transparent → frosted on scroll)
- [x] Canvas particle system hero
- [x] Parallax hero scrolling
- [x] Typewriter username animation
- [x] Floating animated hero profile card
- [x] Instagram grid preview
- [x] Animated stat counters
- [x] Masonry portfolio grid with category filters
- [x] Lightbox image preview
- [x] Swiper coverflow reel carousel
- [x] Video modal popup
- [x] Content strategy cards
- [x] Progress bar analytics
- [x] Before/After results display
- [x] Full contact form with submission feedback
- [x] Floating WhatsApp button (pulsing)
- [x] AOS scroll animations throughout
- [x] Premium dark footer
- [x] SEO meta tags + Open Graph
- [x] Mobile responsive (tested at 320px+)
- [x] Custom scrollbar
- [x] Reduced motion support

---

## 📦 Dependencies (CDN — no install needed)

| Library        | Version | Purpose                    |
|----------------|---------|----------------------------|
| Bootstrap      | 5.3.3   | Grid & components          |
| Font Awesome   | 6.5.0   | Icons                      |
| Swiper.js      | 11.x    | Reel carousel              |
| AOS            | 2.3.4   | Scroll animations          |
| Google Fonts   | —       | Cormorant Garamond, Montserrat, Poppins |

---

## 📸 How to Replace Placeholders

### Images
In `index.html`, find `.portfolio-img` divs like:
```html
<div class="portfolio-img" style="min-height:280px;...;font-size:4rem;">🥻</div>
```
Replace with:
```html
<img src="assets/images/portfolio/saree1.jpg" alt="Pure Silk Banarasi" style="width:100%;display:block;">
```

### Reels
Find `.reel-bg` inside each `.swiper-slide` and replace with:
```html
<video src="assets/videos/reel1.mp4" autoplay loop muted playsinline style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;"></video>
```

---

*Portfolio Website for Paneri Sarees Porbandar | Managed by @socialwithamin*
