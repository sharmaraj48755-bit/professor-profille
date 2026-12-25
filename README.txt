EDITORIAL DARK-MODE ACADEMIC PORTFOLIO
========================================

HOW TO OPEN
-----------
Double-click `index.html` to open the portfolio directly in any modern web
browser (Chrome, Safari, Firefox, Edge). No frameworks, build tools, local
server, or npm install are required. All local assets use relative paths so
everything loads cleanly over `file://`.

Offline note: Google Fonts (Cormorant Garamond, Manrope, IBM Plex Mono) are
loaded when online and gracefully fall back to system serif, sans-serif, and
monospace fonts when offline.

FILE STRUCTURE
--------------
professor-portfolio/
├── index.html    Semantic HTML5 structure only (no inline CSS or JS)
├── style.css     Dark editorial theme, CSS variables, layout & animations
├── data.js       All content inside one commented, reusable JSON object
├── script.js     Rendering, filters, modals, validation & localStorage logic
├── images/       Local editorial photography & geometric plate (relative paths)
└── README.txt    This file

HOW TO EDIT CONTENT FOR ANYONE ELSE
-----------------------------------
Option A — Edit `data.js` in any text editor:
  1. Open `data.js` and update fields inside `PORTFOLIO_DATA`:
     identity, highlights, capabilities, projects, experience, achievements,
     featuredInitiatives, quotes, and contact.
  2. Drop new photos into `images/` using simple lowercase hyphenated filenames
     (e.g., `images/hero-photo.jpg`) and reference them without a leading "/".
  3. Leaving an image field blank (or if an image fails to load) displays a
     clean typographic fallback plate automatically.

Option B — Live preview via the "Adapt Profile Schema" modal:
  1. Scroll to the footer and click "Adapt Profile Schema".
  2. Inspect, copy, export (`portfolio-data.json`), load the starter template,
     or paste custom JSON and click "Apply JSON Live".
  3. Changes persist in `localStorage` until you click "Reset Default".

CONTACT FORM STORAGE
--------------------
Submitted notes are validated client-side and stored locally in your browser's
`localStorage` (nothing is sent to an external server). Click "View Saved Notes"
to inspect or clear stored notes.

DEFAULT PROFILE NOTE
--------------------
The initial `data.js` is populated with publicly verified information for
Dr. Fei-Fei Li (Stanford University) as of December 2026. The images in
`images/` are symbolic dark-editorial academic photographs and a geometric
diagram (not portrait likenesses of Dr. Li).
