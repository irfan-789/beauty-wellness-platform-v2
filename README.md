# Beauty & Wellness Data Intelligence Platform

React (Vite) + Recharts frontend and Node/Express REST backend for the Week 2 data-sourcing and analysis-planning project.
No database is used: content is read from JSON and the demo CSV, so MongoDB is not required.

## Setup (Node 18+)
```
npm run install:all      # installs root, server and client dependencies
npm run seed             # regenerates server/data/demo_dataset.csv (optional, already included)
npm run dev              # API on :5000, web app on http://localhost:5173
```
Production-style run: `npm run build` then `npm start --prefix server` and open http://localhost:5000.

## Structure
```
server/index.js            Express API: /api/content, /api/sources?q=&category=, /api/eda?category=, /api/reports, /api/health
server/data/content.json   Sources, strategy, quality scores, hypotheses, cleaning steps, insights (edit here)
server/data/demo_dataset.csv  SYNTHETIC demonstration data (408 rows incl. deliberate missing values and 8 duplicates)
server/reports/            DOC/PDF files placed here appear on the Insights page for download (Project_Report.docx is included)
client/src/pages/          Home, Sources, EDA, Content (Collection, Quality, Hypotheses, Cleaning, Insights)
```

## Important honesty notes
- **The EDA dashboard uses synthetic demonstration data**, labelled as such on the page. Statistics are computed live by the API from that CSV, but they are not real market findings. To use real data, replace `demo_dataset.csv` with your cleaned file using the same columns (or adapt `/api/eda`).
- **Hypotheses are placeholders.** Replace the `hypotheses` array in `content.json` with your actual Week 1 hypotheses and set `hypothesesStatus` to `"FINAL"`. All tests are shown as "Planned"; none have been run.
- Source reliability and data-quality ratings are planning-stage judgements, not measurements. Verify each source link and licence before submission.
- No live connection to any external API is implemented.

## Not covered
Authentication and the GlowCare Django recommender/segmentation code are not part of this build.

## Report
`server/reports/Project_Report.docx` is the full written report (implementation steps, pseudocode, flowchart, before/after cleaning, charts, innovation and reproducibility). Its figures come from the synthetic demo data.
