# Project Context & Future Roadmap

This document serves as a memory bank and context provider for future AI chat sessions or manual development. Provide this file to your AI assistant when starting a new session to immediately bring them up to speed on the project's current state and technical decisions.

## 📌 Current State (As of November 2026)
- The website is a fully self-contained static site (HTML, CSS, JS).
- It is successfully deployed to **GitHub Pages** from the root of the `main` branch.
- **Completed Improvements:**
  - **Organized Media Subdirectories:** Categorized and moved flat media into dedicated subdirectories:
    - `Media/Corporate/` (Corporate galas, summits, Google/Vested events, stage interactions)
    - `Media/Weddings/` (Pageant anchoring, festive galas, social soirees)
    - `Media/General/` (Logos, header, hero background, microphone, KB monogram, about image)
    - `Media/logos/` (32 verified client partner logos organized, deduplicated, and optimized)
    - `Media/logos/original import/` (Raw source logos preserved for archive, untracked via `.gitignore`)
  - **Client Logos Marquee Engine:**
    - 32 verified client partners in the infinite marquee carousel.
    - **Full-Size White Card Containers:** For brands with dark/black fonts, intricate crests, banks, and universities (e.g., HDFC, Indian Oil, IDBI, Prestige Group, LuLu Mall, Osmania University, Telangana Mahila Viswavidyalayam, Fevicol, Hettich, etc.), whole cards render with `.client-logo-card.client-logo-card--white`, providing an edge-to-edge 66px solid white background with a gold-accented border.
    - **Native Dark/Transparent Cards:** High-contrast, vibrant, or bright-fonted marks (Google, AMD, Schneider Electric, Novartis, SIIMA Awards) remain on `.client-logo-card` blending seamlessly into the dark marquee track.
    - **Strict Loop Symmetry:** `index.html` maintains identical 32-card sequences across Set 1 and Set 2.
  - **Next-Gen WebP Image Compression:** Converted heavy Sony raw camera exports (up to 14MB each) into high-resolution, web-optimized `.webp` images at 1920px max dimension. Total media payload reduced by **97.5%** (from 106MB down to ~2.6MB), drastically accelerating load times.
  - **JSON-Based Dynamic Gallery Generator:** Implemented `gallery-data.json` with an asynchronous dynamic renderer in `script.js` that supports adding/updating images without editing `index.html`. Full graceful fallback to static HTML is maintained for non-JS/offline environments.
  - **Interactive 5-Step Booking Wizard with Silent Dual-Capture:** Dynamic 5-step booking wizard (Client Info, Event Category & Role, Date/City/Duration with custom hours, Commercial Budget with ₹/$ currency toggles). On submit, silently dispatches full booking JSON to Google Apps Script Web App (saving directly to Google Sheets and triggering instant Gmail push notifications) while transitioning the user to Step 5 with confetti and a short, conversational pre-filled WhatsApp action.
  - **Clean Pathing & Filenames:** Replaced spaces and parentheses in image paths with safe, web-standard underscore naming.

## 🏷️ Standard Operating Procedure: Client Logos & Marquee Management

When adding, replacing, or updating client partner logos:

### 1. Asset Storage & Naming
- Place production-ready web assets in `Media/logos/<brand_name>.(svg|png)`.
- Use lowercase alphanumeric characters and underscores only (e.g., `prestige_group.png`, `telangana_mahila_viswavidyalayam.png`).
- Keep raw/original client-supplied assets in `Media/logos/original import/` (which is gitignored).
- Never introduce duplicate files or leave unused draft assets in `Media/logos/`.

### 2. Card Background Classification
Evaluate the logo artwork against the website's dark luxury theme:
- **Full White Card (`class="client-logo-card client-logo-card--white"`)**:
  - **Apply to:** Any logo with black/dark lettering, corporate seals, university crests, or mixed colors that lose contrast on black.
  - **Sizing:** CSS automatically sizes the image to `height: 50px; max-height: 52px; max-width: 185px`.
  - **Styling:** The entire 66px card renders in pure `#ffffff` with a subtle gold-tinted border (`rgba(242, 229, 182, 0.4)`), filling the card from border to border.
- **Dark / Transparent Card (`class="client-logo-card"`)**:
  - **Apply to:** White typography, bright gold/neon marks, or vibrant colored logos with native transparency (e.g., Google, AMD, Novartis, SIIMA, Schneider Electric).
  - **Sizing:** CSS sizes the image to `height: 48px; max-height: 50px; max-width: 180px`.

### 3. Infinite Marquee Symmetry (Mandatory Invariant)
- The marquee in `index.html` consists of two identical sequential sequences (**Set 1** and **Set 2**).
- Whenever a card is added, modified, or removed, the change **MUST be applied identically to both Set 1 and Set 2**.
- Format:
  ```html
  <div class="client-logo-card client-logo-card--white">
      <img src="Media/logos/brand.png" alt="Brand Name" class="client-svg-logo">
  </div>
  ```
- Always include an accurate `alt` attribute. Never use plain text labels in place of logo badges.

## 🎯 Next Steps / Future Roadmap

### 1. Additional Media Ingestion
- To add new photos or videos to the portfolio, simply add the image to `Media/Corporate/` or `Media/Weddings/` and add an entry in `gallery-data.json`.
- To add new client partner logos, follow the SOP above.

### 2. Feature Additions
- *Waiting on user requirements for specific new features (e.g., custom domain setup, audio reel player, or blog/updates section).*

## ⚠️ Important Technical Notes for AI
- **Paths:** Always use relative paths securely linking back to the root (e.g., `Media/image_name.jpg`). Do not use absolute local machine paths.
- **Styles:** The project uses Vanilla CSS without a framework. Maintain the existing design system variables (gold text `.gold-text`, dark backgrounds) found in `styles.css`.
- **Browser Caching:** When testing changes on the live GitHub Pages URL, remind the user about browser caching. Changes may require a Hard Refresh (Cmd+Shift+R) or testing in an Incognito window to bypass cached redirects/assets.
