# MetaPedia — Encyclopedia of Metasurface Theory & Physical Limits

An open, Wikipedia-style academic encyclopedia consolidating **84 core theoretical concepts (`C01`–`C84`)** across 8 engineering domains and **15 fundamental physical limits (`L01`–`L15`)** needed for planar metasurface, metamaterial absorber, and 6G RIS design.

- **Live site:** https://aamirrashid431-hash.github.io/metapedia/
- **Curated by:** [Dr. Aamir Rashid](https://aamirrashid431-hash.github.io/) — Associate Professor, UET Taxila
- **Companion tools:** [MetaLab Interactive Playground](https://aamirrashid431-hash.github.io/metalab/) · [Technical Blog](https://aamirrashid431-hash.github.io/blog/)
- **Time-harmonic convention:** $e^{+j\omega t}$ throughout

## Architecture

- **Source-only repository:** Clean Markdown articles (`content/wiki/concepts/`, `content/wiki/limits/`), custom SVGs (`content/wiki/diagrams/`), and a single DOI-verified bibliography (`content/wiki/references.json`).
- **Zero-dependency static build:** `scripts/build-wiki.mjs` validates frontmatter, `[[ID]]` wiki-links, `[@key]` citations, balanced KaTeX blocks, and mandatory custom `.svg` diagrams for all `complete` articles before compiling `dist/`.
- **Automatic deployment:** Every push to `main` triggers GitHub Actions (`.github/workflows/deploy.yml`) to rebuild and publish to GitHub Pages.

## Local Build & Validation

```bash
node scripts/build-wiki.mjs          # Build complete site into dist/
node scripts/build-wiki.mjs --check  # Validate links, refs & math only
```

See [WIKI_WORKFLOW.md](WIKI_WORKFLOW.md) for adding new concepts (`C85+`), updating existing pages with new research, and maintaining `references.json`.
