# Agent Guidelines & Invariants: MC Kiran Barthwal Portfolio

This file defines the project invariants and rules for AI assistants and automated tools modifying this codebase.

## 1. Client Partner Logo & Marquee Invariants
When modifying `index.html`, `styles.css`, or `Media/logos/`:

1. **Card Background Styling**:
   - Use `class="client-logo-card client-logo-card--white"` for any logo requiring a light background (dark text, crests, seals, corporate emblems lacking dark contrast). Never create small nested white pills or badges inside the card; the card container itself must be the white element.
   - Use `class="client-logo-card"` only for logos that naturally contrast on dark backgrounds (white text, gold, vibrant multi-color on transparent alpha).

2. **Loop Symmetry Invariant**:
   - `index.html` contains two identical sets (`Set 1` and `Set 2`) within `.clients-marquee`.
   - Every logo card added, edited, or deleted must be mirrored in both sets in the exact same sequence.
   - Always verify that the count and order of cards in Set 1 matches Set 2 exactly.

3. **Asset Hygiene & Naming**:
   - Web assets live in `Media/logos/` with lowercase snake_case naming (`<brand_name>.(svg|png)`).
   - Raw source assets stay in `Media/logos/original import/` (which must remain in `.gitignore`).
   - Do not use fallback text `div` elements when official brand logos are available.

## 2. General Development Rules
- **Vanilla Tech Stack**: Pure HTML5, CSS3, and JavaScript (ES6+). Do not introduce frameworks (React, Vue, Tailwind) unless explicitly requested.
- **Paths**: Always use relative URLs (e.g., `Media/Corporate/photo.webp`). Never use local absolute filesystem paths.
- **Design Tokens**: Adhere strictly to the luxury palette defined in `:root` inside `styles.css` (`--clr-gold`, `--clr-bg-dark`, `--clr-card-bg`, etc.).
