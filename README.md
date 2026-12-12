# Aj Luxe Creator Portfolio

Build a chic, editorial, highly interactive single-page UGC creator portfolio for "@aj49.ugc" (AJ — Beauty, Aesthetic Cafes & Luxury Lifestyle UGC Creator based in Jaipur, India).
1. COLOR-BOMBING EDITORIAL PALETTE:
Create a rich, high-contrast color-blocked aesthetic using these exact four hex colors:
• Warm Cream (#FDF8F0) for the hero canvas, negative space, and bento card interiors
• Deep Olive Green (#3D4A2D) for editorial typography, crisp 1.5px borders, and the main video showcase section
• Butter Yellow (#F7E379) for scrolling marquee tickers, floating sticker badges, hover highlights, and the packages section
• Baby Pink (#F8C8DC) for pill CTA buttons, cursor hover states, and the "Why Work With AJ" section
Pair an expressive editorial serif font (Playfair Display or Fraunces) for big headlines with a clean modern sans-serif (Plus Jakarta Sans) for UI tags and body copy.
2. ULTRA-SMOOTH MOTION & TACTILE HOVER PHYSICS (CRITICAL):
• Use Framer Motion with silky-smooth spring physics (stiffness: 180, damping: 22, mass: 0.8) and custom cubic-bezier(0.22, 1, 0.36, 1) easing across ALL interactions so every movement feels buttery, fluid, and effortless on the eyes.
• Custom Dot-in-Circle Cursor (Desktop): Render a crisp 6px solid Deep Olive center dot paired with a 36px hollow outer ring that trails smoothly behind the pointer with magnetic lag. When hovering over any interactive card, link, or video, smoothly expand the outer ring to 64px, fill it with translucent Baby Pink or Butter Yellow, and display a tiny centered label ("PLAY", "VIEW", or "OPEN").
• Card Pop-In & Pop-Out Physics: Every bento card, sticker badge, and video frame must have a tactile pop-out hover state—smoothly lifting upward (-8px), scaling up (1.03x), and revealing a crisp offset solid shadow in Deep Olive or Butter Yellow, then settling back smoothly on mouse leave.
• Smooth Media Zoom-In: Inside every arched or rounded image/video frame, apply a slow, luxurious zoom-in effect (scale 1.08x over 0.6s ease-out) on hover while keeping the outer frame border stationary.
• Scroll Reveal: Elements should gently fade and pop up into place as the user scrolls down the page.
3. PAGE STRUCTURE & EDITABLE PLACEHOLDER TEXT:
• Floating Glass-Pill Navbar: Left badge "AJ.UGC"; right links ("Work", "The Edit", "Packages") and a Baby Pink pill button ("Let's Collab") that pops out on hover.
• Hero Section (Warm Cream #FDF8F0):
	• Floating Butter Yellow tilt-badge: "📍 Jaipur • Open for Brand & Cafe Collabs"
	• Big editorial serif headline: "Romanticizing chic cafes, luxury living & dewy skin."
	• Clean subtext: "Short-form UGC creator crafting scroll-stopping Reels for skincare, makeup, and aesthetic hospitality spaces."
	• Two interactive pill buttons: "Watch My Reels ↓" (Olive fill) and "@aj49.ugc" (Baby Pink fill).
	• Right-side large arch frame with smooth zoom-in hover imagery and floating pastel tags ("Skincare Textures", "Aesthetic Cafes", "Lux Lifestyle").
• Infinite Marquee Ticker (Butter Yellow #F7E379 strip with Olive text):
	• Smooth continuous scroll: "SKINCARE DEMOS ✦ AESTHETIC CAFES ✦ MAKEUP SWATCHES ✦ LUXURY LIFESTYLE ✦ HOOK-FIRST REELS ✦"
• Video Portfolio Showcase (Deep Olive Green #3D4A2D background):
	• Interactive pastel filter tabs ("All", "Skincare & Makeup", "Aesthetic Cafes", "Lux Lifestyle") with a sliding active pill indicator.
	• 4 to 6 vertical 9:16 mobile-aspect video cards with rounded corners, pop-out card lift on hover, inner video zoom-in effect, muted preview placeholders, and clean editable titles underneath.
• "The AJ Edit" Bento Grid (Baby Pink #F8C8DC background):
	• 3 colorful pop-out cards (alternating Cream and Butter Yellow) that pop forward with crisp offset shadows on hover:
		• Card 1: "Golden-Hour & Natural Aesthetics" (Dewy skin textures and editorial cafe table framing)
		• Card 2: "3-Second Hook Strategy" (Built to stop the scroll on Instagram Reels & Shorts)
		• Card 3: "Fast, Brand-Ready Delivery" (Edited vertical videos + raw B-roll delivered in 3–5 days)
• Collaboration Packages & Contact (Butter Yellow #F7E379 background):
	• 3 editable pop-out package cards ("Single Reel Concept", "3-Video Brand Bundle", "Cafe & Hospitality Visit") with "[Add Rate]" placeholders so I can easily type in my own pricing.
	• Bottom "Start a Collab" card with a one-click copy-email button and direct link to Instagram @aj49.ugc.
Keep all text clean, modular, and easy to edit visually.

Attached are AJ's photos and videos to use on the site.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c4e42a4f-c998-4898-bddf-b5727b6fdcf5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
