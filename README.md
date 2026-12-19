# Accessible Editorial Reader

A lightweight, low-cognitive-load digital publication reader built with semantic HTML5, CSS3, and vanilla JavaScript. Designed around human-computer interaction (HCI) and web accessibility standards, the application provides live keyword search, category filtering, automatic reading-time calculation, and user-controlled typography and high-contrast settings.

**Live Demo:** https://awurasafo.github.io/accessible-editorial-reader/

---

## Quickstart Tutorial

Run the reader locally in under one minute with zero build tools or external dependencies:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AwuraSafo/accessible-editorial-reader.git
   ```
2. **Navigate into the project folder:**
   ```bash
   cd accessible-editorial-reader
   ```
3. **Launch the application:**
   Open `index.html` directly in any modern browser, or start a local static server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000` in your browser.

---

## How-To Guides

### How to Add a New Editorial Article
1. Open `app.js` and locate the `ARTICLES` array at the top of the file.
2. Append a new article object following the schema below:
   ```javascript
   {
     id: 5,
     title: "Your Article Title",
     category: "Governance", // Must match an existing category pill
     author: "Author Name",
     date: "2026-12-01",
     summary: "One-sentence summary displayed on the article card.",
     content: [
       "First paragraph of the full article.",
       "Second paragraph of the full article."
     ]
   }
   ```
3. Save `app.js` and refresh the browser, and the reading-time estimate and total article counter update automatically.

### How to Add a New Category Filter
1. In `index.html`, add a new `<button>` inside `.category-pills` with a matching `data-category` attribute:
   ```html
   <button type="button" class="pill" data-category="Policy">Policy</button>
   ```
2. Assign `"Policy"` to the `category` field of relevant entries in `app.js`.

---

## Architecture & Design Explanation

- **Zero-Dependency Static Stack:** Built entirely with native browser APIs (`HTML5 <dialog>`, CSS custom properties, and vanilla ES6 JavaScript) to ensure fast load times on low-bandwidth connections.
- **Cognitive-Load & WCAG Accessibility Design:**
  - **Optimal Line Measure:** Modal article text is constrained to `65ch` (`max-width: 65ch`) to prevent eye fatigue during long-form reading.
  - **Dynamic Typography & Contrast:** Users can scale root font size (`14px` to `22px`) via CSS variables (`--base-font`) or toggle a WCAG AAA-compliant high-contrast theme without page reloads.
  - **Keyboard & Screen-Reader Navigation:** Includes a skip-to-content link, `aria-live="polite"` status announcements for filter updates, and native focus trapping inside the `<dialog>` reader modal.

---

## Technical Reference

### Project Files

| File | Purpose |
| :--- | :--- |
| `index.html` | Semantic page structure, accessibility toolbar, filter controls, and native `<dialog>` reader modal |
| `styles.css` | Responsive CSS Grid layout, CSS custom property themes, and focus-visible rings |
| `app.js` | Article dataset, search/category filtering engine, reading-time estimator (`200 wpm`), and accessibility event handlers |

### Core JavaScript Functions (`app.js`)

| Function | Parameters | Returns | Description |
| :--- | :--- | :--- | :--- |
| `estimateReadTime(paragraphs)` | `paragraphs` (`string[]`) | `number` | Calculates estimated reading minutes based on a 200 words-per-minute baseline (minimum `1` min). |
| `renderArticles()` | None | `void` | Filters `ARTICLES` by active category and search query, updates the `aria-live` counter, and renders article cards. |

---

## Author

**Awura Ama Safo**
