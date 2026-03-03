Wakamaria 407 — Football predictions

Quick start

- Open `index.html` in your browser (double-click or serve with a static server).
- Add predictions using the form; entries are saved in your browser's `localStorage`.
- To clear all predictions, use the "Clear all" button.

Save / Load (like a normal website)

- To download your saved predictions as a JSON file, click the "Download JSON" button. This creates `wakamaria_predictions.json` containing all entries.
- To restore predictions from a JSON file, click "Upload JSON" and select a previously exported file.

Notes

- This is a lightweight static prototype. If you want a backend (database, auth, sharing), I can add an Express API or similar.
- Files:
  - `index.html` — main UI
  - `css/styles.css` — styles
  - `js/app.js` — frontend logic (localStorage)
