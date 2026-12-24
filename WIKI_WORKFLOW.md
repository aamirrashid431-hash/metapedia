# MetaPedia Editorial & Maintenance Workflow

MetaPedia is designed so adding a new concept or updating an existing page for new research takes less than two minutes—with **GitHub Actions** automatically validating links, rebuilding backlinks, updating search indexes, and deploying to GitHub Pages.

## 1. Adding a New Concept or Physical Limit (`C85+` / `L16+`)

1. Copy a template:
   - `content/wiki/_templates/concept-template.md` → `content/wiki/concepts/c85-your-slug.md`
   - `content/wiki/_templates/limit-template.md` → `content/wiki/limits/l16-your-slug.md`
2. Fill in the YAML frontmatter (`id`, `slug`, `title`, `domain`, `priority`, `status: 'complete'`, `last_updated`, `summary`, `core_equation`, `prerequisites`, `related_concepts`, `related_limits`, `references`, `aliases`).
   - **Tip:** Wrap LaTeX strings such as `core_equation` in **single quotes** (`'...'`) so YAML preserves backslashes literally without double-escaping.
3. Add any new citations to `content/wiki/references.json` (always verify DOIs first via `https://doi.org/<doi>` or Crossref).
4. Cross-link entries inline using `[[C04]]`, `[[C04|GSTCs]]`, or `[[L01|Rozanov limit]]`. Backlinks and the Concept Map update automatically.
5. Add inline citations with `[@key]` or `[@k1; @k2]`.
6. Optionally verify locally:
   ```bash
   node scripts/build-wiki.mjs
   ```
7. Commit and push to `main`. GitHub Actions rebuilds and publishes in ~40 seconds.

## 2. Updating an Existing Entry for New Research

You can edit any Markdown file directly in GitHub's web editor (`Edit on GitHub ↗` on every article page) or locally:
1. Update the prose, equations, or design guidelines.
2. Add the new paper to `content/wiki/references.json` and cite it with `[@newKey]`.
3. Bump `last_updated` in frontmatter and append a row to the article's `## Revision History` table.
4. Commit to `main`—every page's **View History** link automatically points to Git's full commit history.

## 3. Custom SVG Diagrams (Required)

Every `status: 'complete'` article **must** include at least one dedicated, publication-quality custom SVG schematic placed inside `content/wiki/diagrams/<id>-<slug>.svg` and embedded in Markdown as:

```markdown
![Caption describing the schematic](diagrams/c01-surface-equivalence.svg)
```

- **Build-time enforcement:** `scripts/build-wiki.mjs` and GitHub Actions CI automatically fail if any `complete` article lacks an embedded local `.svg` diagram, points to a missing file, or contains malformed `<svg>...</svg>` markup.
- **Visual standards:** Include an explicit `viewBox`, crisp high-contrast labels, zero overlapping text, and well-formed XML (verify with `python3 -c "import xml.etree.ElementTree as ET; ET.parse('content/wiki/diagrams/<file>.svg')"`).
- **Color palette:** `#162647` (Oxford Navy), `#2A5480` (Slate Blue), `#8B2635` (Crimson for limits/magnetic terms), `#1B6B4A` (Emerald), and `#8C6D3F` (Muted Gold) on transparent or `#FCFBF9` backgrounds so figures blend seamlessly into articles.

## 4. Twice-Daily Automated Expansion Schedule

The initial **96 baseline entries** are expanded into full textbook-grade articles (`status: 'complete'`) in two scheduled runs per day (**8:00 AM & 8:00 PM PKT**, 3 articles per run = 6 articles/day) in priority order:
1. Physical Limits (`L02`–`L15`)
2. Core Concepts (`C01`–`C84`)
3. Recommended Concepts (`C01`–`C84`)
4. Advanced Concepts (`C01`–`C84`)
