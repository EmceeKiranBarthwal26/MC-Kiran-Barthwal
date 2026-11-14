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
    - `Media/logos/` (23 client partner logos organized, deduplicated, and optimized as WebP badges and transparent SVGs)
    - `Media/logos/original import/` (Raw source logos preserved for archive)
  - **Client Logos Marquee Engine:** Processed fresh batch of 24 raw partner logos from `Media/logos/original import`:
    - Deduplicated duplicate imports (MSN, AMD).
    - Centered every logo tightly within consistent bounds.
    - For black/dark-fonted logos (Knowledge Realty Trust, Krea University, HDFC, AMD, Vested, Hettich, IDBI, Prestige Group, NCR Atleos, Reliance, Fevicol, DSL Virtue Mall, Things2Do, IS Secunderabad, Vecura), generated clean, rounded white badges with smooth corner radii to ensure maximum legibility against dark backgrounds.
    - For colorful marks (Google, Gowra Ventures, IndianOil, Novartis, MSN Labs), cleanly removed backgrounds so they float natively on dark cards.
    - Populated all 23 real clients into the infinite marquee carousel.
  - **Next-Gen WebP Image Compression:** Converted heavy Sony raw camera exports (up to 14MB each) into high-resolution, web-optimized `.webp` images at 1920px max dimension. Total media payload reduced by **97.5%** (from 106MB down to ~2.6MB), drastically accelerating load times.
  - **JSON-Based Dynamic Gallery Generator:** Implemented `gallery-data.json` with an asynchronous dynamic renderer in `script.js` that supports adding/updating images without editing `index.html`. Full graceful fallback to static HTML is maintained for non-JS/offline environments.
  - **Interactive 5-Step Booking Wizard:** Replaced the legacy contact form with a dynamic 5-step booking wizard (Client Info, Event Category & Role, Date/City/Duration with custom hours, Commercial Budget with ₹/$ currency toggles, and direct prefilled WhatsApp integration + reset flow).
  - **Clean Pathing & Filenames:** Replaced spaces and parentheses in image paths with safe, web-standard underscore naming.

## 🎯 Next Steps / Future Roadmap

### 1. Additional Media Ingestion
- To add new photos or videos to the portfolio, simply add the image to `Media/Corporate/` or `Media/Weddings/` and add an entry in `gallery-data.json`.

### 2. Feature Additions
- *Waiting on user requirements for specific new features (e.g., custom domain setup, audio reel player, or blog/updates section).*

## ⚠️ Important Technical Notes for AI
- **Paths:** Always use relative paths securely linking back to the root (e.g., `Media/image_name.jpg`). Do not use absolute local machine paths.
- **Styles:** The project uses Vanilla CSS without a framework. Maintain the existing design system variables (gold text `.gold-text`, dark backgrounds) found in `styles.css`.
- **Browser Caching:** When testing changes on the live GitHub Pages URL, remind the user about browser caching. Changes may require a Hard Refresh (Cmd+Shift+R) or testing in an Incognito window to bypass cached redirects/assets.
