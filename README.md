# PaperLens – Automatic Research Paper Summarization & Report Generation

An interactive, responsive, scroll-down web application styled in a warm **Beige & Cream White** editorial theme with smooth curves, scroll-reveal animations, and client-side NLP synthesis.

## How to Run Locally
- **Direct open**: Double-click `index.html` in any modern browser.
- **Local static server**:
  ```bash
  python -m http.server 8080 --bind 127.0.0.1
  ```
  Then open `http://127.0.0.1:8080/`.

## Deploy (Static Hosting — Zero Build Step)
PaperLens is 100% static (`index.html`, `styles.css`, `app.js`) and ready for instant deployment:
- **Vercel**: Run `npx vercel --prod` in this folder (`vercel.json` is included), or import the Git repo with Framework Preset `Other` and Output Directory `.`.
- **Netlify**: Drag & drop the project folder onto Netlify Drop, or connect the Git repo (`netlify.toml` publishes `.`).
- **GitHub Pages**: Push to GitHub and enable **Settings → Pages → Deploy from branch (`main` / `/root`)** (`.nojekyll` is included).

## Sections & Features
- **Overview & Feature Shortcuts**: Smooth curved hero with clickable feature cards that scroll directly to each section.
- **1 · Research Papers Workspace**: Drag-and-drop or browse `.pdf`, `.docx`, `.doc`, `.rtf`, `.txt`, `.md`, `.tex`, `.csv`, and `.json` files, paste abstracts or full papers, reorder/collapse cards, search in real time, or load 3 curated sample packs (*NLP & Transformers*, *Vision & Multimodal*, *Biomedical AI*).
- **2 · Summaries & Key Findings**: Adjustable summary length (1–7 sentences), focus modes (*Balanced*, *Methods*, *Findings*, *Metrics*), animated radial compression ring, clickable keyword spotlighting, and sentence **Pin / Unpin** controls.
- **3 · Cross-Paper Comparison & Similarity**: Animated KPI counters, customizable side-by-side matrix with shared-theme highlighting, interactive SVG cosine-similarity network graph, similarity matrix, and TF-IDF keyword weight charts.
- **4 · Structured Report Studio**: Live-editable title/subtitle, tone presets (*Academic*, *Executive*, *Study Notes*), section toggles, and export to Markdown (`.md`), standalone HTML (`.html`), clipboard, or Print/PDF.

## NLP Pipeline
1. Abbreviation- and decimal-aware sentence segmentation + stopword removal
2. Corpus-wide TF-IDF term weighting
3. Focus-aware sentence scoring with method, finding, metric, and position cues
4. Pattern extraction for proposed methods, key findings, limitations, and numeric metrics
5. Pairwise cosine similarity and shared-concept identification across TF-IDF vectors
