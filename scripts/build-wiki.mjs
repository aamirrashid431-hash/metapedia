#!/usr/bin/env node
/**
 * MetaPedia — Zero-Dependency Static Encyclopedia Generator
 * Repository: https://github.com/aamirrashid431-hash/metapedia
 * Live URL:   https://aamirrashid431-hash.github.io/metapedia/
 *
 * Usage:
 *   node scripts/build-wiki.mjs          # Build complete static site into dist/
 *   node scripts/build-wiki.mjs --check  # Validate frontmatter, wiki-links, refs & math only
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CONTENT_DIR = path.join(ROOT, "content", "wiki");
const CONCEPTS_DIR = path.join(CONTENT_DIR, "concepts");
const LIMITS_DIR = path.join(CONTENT_DIR, "limits");
const DIAGRAMS_DIR = path.join(CONTENT_DIR, "diagrams");
const REFS_PATH = path.join(CONTENT_DIR, "references.json");
const STATIC_ASSETS_DIR = path.join(ROOT, "assets");
const DIST_DIR = path.join(ROOT, "dist");

const SITE_URL = "https://aamirrashid431-hash.github.io/metapedia";
const REPO_URL = "https://github.com/aamirrashid431-hash/metapedia";
const HOMEPAGE_URL = "https://aamirrashid431-hash.github.io/";
const BLOG_URL = "https://aamirrashid431-hash.github.io/blog/";
const METALAB_URL = "https://aamirrashid431-hash.github.io/metalab/";
const KATEX_VER = "0.16.11";

const CHECK_ONLY = process.argv.includes("--check");

const DOMAIN_ORDER = [
  "Domain 1: Electromagnetic Foundations, Homogenization & Boundary Formalisms",
  "Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits",
  "Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis",
  "Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity",
  "Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering",
  "Domain 6: Dispersion Engineering, Nonlocal Physics & Guided-Wave Metasurfaces",
  "Domain 7: Active, Programmable, Space-Time & 6G RIS Theory",
  "Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory",
];

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeXml(str) {
  return escapeHtml(str).replace(/'/g, "&apos;");
}

function slugify(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/\$[^$]*\$/g, (m) => m.replace(/[^a-z0-9]+/gi, ""))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function unquoteYamlScalar(raw) {
  const s = raw.trim();
  if (s.startsWith("'") && s.endsWith("'") && s.length >= 2) {
    // YAML single-quoted string: backslashes are LITERAL, '' escapes '
    return s.slice(1, -1).replace(/''/g, "'");
  }
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
    // YAML double-quoted string: handle standard escapes carefully while keeping LaTeX commands intact if escaped
    try {
      return JSON.parse(s);
    } catch {
      return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    }
  }
  if (s === "true") return true;
  if (s === "false") return false;
  if (s === "null" || s === "~") return null;
  return s;
}

function parseYamlArray(inner) {
  const items = [];
  let cur = "";
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      cur += ch;
    } else if (ch === '"' && !inSingle && inner[i - 1] !== "\\") {
      inDouble = !inDouble;
      cur += ch;
    } else if (ch === "," && !inSingle && !inDouble) {
      if (cur.trim()) items.push(unquoteYamlScalar(cur));
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) items.push(unquoteYamlScalar(cur));
  return items;
}

function parseFrontmatter(raw, filePath) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`Missing YAML frontmatter in ${filePath}`);
  }
  const meta = {};
  const lines = match[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;
    const key = trimmed.slice(0, colonIdx).trim();
    const valRaw = trimmed.slice(colonIdx + 1).trim();
    if (valRaw.startsWith("[") && valRaw.endsWith("]")) {
      meta[key] = parseYamlArray(valRaw.slice(1, -1));
    } else {
      meta[key] = unquoteYamlScalar(valRaw);
    }
  }
  return { meta, body: match[2].trim() };
}

function estimateReadingTime(markdown) {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/[#>*_`[\]()]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 215))} min read`;
}

function parseDomainIndex(domainStr) {
  const m = String(domainStr || "").match(/^Domain\s+(\d+):/i);
  return m ? Number(m[1]) : 0;
}

function stripDomainPrefix(domainStr) {
  return String(domainStr || "").replace(/^Domain\s+\d+:\s*/i, "");
}

function formatDate(isoDate) {
  const [y, m, d] = String(isoDate || "2026-12-23").split("-").map(Number);
  if (!y || !m || !d) return String(isoDate || "");
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function checkBalancedDisplayMath(body) {
  // Ignore fenced code blocks
  const stripped = body.replace(/```[\s\S]*?```/g, "");
  const count = (stripped.match(/\$\$/g) || []).length;
  return count % 2 === 0;
}

function loadEntries() {
  const entries = [];
  const loadDir = (dir, expectedType) => {
    if (!fs.existsSync(dir)) return;
    for (const file of fs.readdirSync(dir).sort()) {
      if (!file.endsWith(".md")) continue;
      const absPath = path.join(dir, file);
      const relPath = path.relative(ROOT, absPath).replace(/\\/g, "/");
      const raw = fs.readFileSync(absPath, "utf8");
      const { meta, body } = parseFrontmatter(raw, relPath);
      const entry = {
        ...meta,
        type: meta.type || expectedType,
        body,
        absPath,
        relPath,
        readingTime: estimateReadingTime(body),
        domainIndex: expectedType === "limit" ? 0 : parseDomainIndex(meta.domain),
        path: `${expectedType === "limit" ? "limits" : "concepts"}/${meta.slug}/`,
        prerequisites: Array.isArray(meta.prerequisites) ? meta.prerequisites : [],
        related_concepts: Array.isArray(meta.related_concepts) ? meta.related_concepts : [],
        related_limits: Array.isArray(meta.related_limits) ? meta.related_limits : [],
        metalab_links: Array.isArray(meta.metalab_links) ? meta.metalab_links : [],
        blog_links: Array.isArray(meta.blog_links) ? meta.blog_links : [],
        references: Array.isArray(meta.references) ? meta.references : [],
        aliases: Array.isArray(meta.aliases) ? meta.aliases : [],
      };
      entries.push(entry);
    }
  };
  loadDir(CONCEPTS_DIR, "concept");
  loadDir(LIMITS_DIR, "limit");
  return entries;
}

function sortById(a, b) {
  const ta = a.id[0];
  const tb = b.id[0];
  if (ta !== tb) return ta === "C" ? -1 : 1;
  return Number(a.id.slice(1)) - Number(b.id.slice(1));
}

function renderInline(text, ctx) {
  const { entryMap, refsMap, citeOrder, citeNums, outgoingLinks, errors, sourcePath, depthPrefix } = ctx;
  const tokens = [];
  const stash = (html) => {
    const idx = tokens.length;
    tokens.push(html);
    return `\u0000T${idx}\u0000`;
  };

  // 1. Protect inline code
  let s = text.replace(/`([^`]+)`/g, (_, code) =>
    stash(`<code>${escapeHtml(code)}</code>`)
  );

  // 2. Protect inline math $...$
  s = s.replace(/\$([^\n$]+?)\$/g, (full, expr) => {
    if (/^\d/.test(expr.trim()) && !/[\\^_{}=+\-*/<>]/.test(expr)) {
      return full;
    }
    return stash(`$${escapeHtml(expr)}$`);
  });

  // 3. Protect wiki-links [[ID]] or [[ID|Label]] (including table-escaped [[ID\|Label]])
  s = s.replace(/\[\[([A-Za-z]\d+)(?:\\?\|([^\]]+))?\]\]/g, (_, rawId, label) => {
    const id = rawId.toUpperCase();
    const target = entryMap.get(id);
    if (!target) {
      errors.push(`Broken wiki-link [[${rawId}]] in ${sourcePath}`);
      return stash(`<span class="wiki-link-broken">[[${escapeHtml(rawId)}]]</span>`);
    }
    outgoingLinks.add(id);
    const displayLabel = label ? escapeHtml(label.trim()) : escapeHtml(target.short_title || target.title);
    const isLim = target.type === "limit";
    const cls = isLim ? "wiki-link is-limit" : "wiki-link";
    const href = `${depthPrefix}${target.path}`;
    return stash(
      `<a class="${cls}" href="${href}" title="${escapeHtml(target.id + ": " + target.title)}">${displayLabel}<span class="wiki-link-id">${escapeHtml(target.id)}</span></a>`
    );
  });

  // 4. Protect citations [@key] or [@k1; @k2]
  s = s.replace(/\[((?:@[a-zA-Z0-9_-]+(?:\s*[;,]\s*)?)+)\]/g, (_, group) => {
    const keys = [...group.matchAll(/@([a-zA-Z0-9_-]+)/g)].map((m) => m[1]);
    const parts = [];
    for (const key of keys) {
      if (!refsMap.has(key)) {
        errors.push(`Missing reference key [@${key}] in ${sourcePath}`);
        parts.push(`?${escapeHtml(key)}`);
        continue;
      }
      if (!citeNums.has(key)) {
        citeOrder.push(key);
        citeNums.set(key, citeOrder.length);
      }
      const num = citeNums.get(key);
      parts.push(`<a href="#ref-${num}" title="${escapeHtml(refsMap.get(key).citation)}">${num}</a>`);
    }
    return stash(`<sup class="cite-ref">[${parts.join(", ")}]</sup>`);
  });

  // 5. Escape remaining raw HTML
  s = escapeHtml(s);

  // 6. Standard Markdown links [label](url)
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const isExternal = /^https?:\/\//i.test(url);
    const resolvedUrl = isExternal || url.startsWith("#") ? url : `${depthPrefix}${url.replace(/^\.\//, "")}`;
    const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${resolvedUrl}"${attrs}>${label}</a>`;
  });

  // 7. Bold (supporting nested *italic*) and italic
  s = s.replace(/\*\*((?:(?!\*\*).)+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  // 8. Restore stashed tokens
  return s.replace(/\u0000T(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
}

function renderMarkdown(md, ctx) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  const toc = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      const cls = lang ? ` class="language-${escapeHtml(lang)}"` : "";
      out.push(`<pre><code${cls}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    // Display math block $$...$$
    if (trimmed.startsWith("$$")) {
      const mathLines = [];
      if (trimmed.length > 2 && trimmed.endsWith("$$")) {
        mathLines.push(trimmed);
        i++;
      } else {
        mathLines.push(line);
        i++;
        while (i < lines.length) {
          mathLines.push(lines[i]);
          if (lines[i].trim().endsWith("$$")) {
            i++;
            break;
          }
          i++;
        }
      }
      out.push(`<div class="math-block">${escapeHtml(mathLines.join("\n"))}</div>`);
      continue;
    }

    // Standalone image / SVG figure: ![alt](src)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const alt = imgMatch[1].trim();
      const rawSrc = imgMatch[2].trim();
      const isExt = /^https?:\/\//i.test(rawSrc);
      const src = isExt ? rawSrc : `${ctx.depthPrefix}${rawSrc.replace(/^\.\//, "")}`;
      out.push(
        `<figure class="wiki-figure"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" /><figcaption>${escapeHtml(alt)}</figcaption></figure>`
      );
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      out.push("<hr />");
      i++;
      continue;
    }

    // Headings
    const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const content = hMatch[2].trim();
      const plain = content.replace(/[*`[\]]/g, "").replace(/\|/g, " ");
      const id = slugify(plain) || `sec-${toc.length + 1}`;
      if (level === 2 || level === 3) {
        const tocText = content
          .replace(/\[\[([A-Za-z]\d+)(?:\\?\|([^\]]+))?\]\]/g, (_, rawId, lbl) => (lbl ? lbl.trim() : rawId.toUpperCase()))
          .replace(/\[((?:@[a-zA-Z0-9_-]+(?:\s*[;,]\s*)?)+)\]/g, "")
          .replace(/\*\*((?:(?!\*\*).)+)\*\*/g, "$1")
          .replace(/`([^`]+)`/g, "$1")
          .trim();
        toc.push({ level, id, text: tocText });
      }
      out.push(`<h${level} id="${id}">${renderInline(content, ctx)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote / Admonition (> [!NOTE])
    if (trimmed.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      const adMatch = qLines[0].match(/^\[!(NOTE|IMPORTANT|WARNING|TIP)\]\s*(.*)$/i);
      if (adMatch) {
        const kind = adMatch[1].toLowerCase();
        const titleOverride = adMatch[2].trim();
        const title = titleOverride || adMatch[1][0].toUpperCase() + adMatch[1].slice(1).toLowerCase();
        const rest = qLines.slice(1).join("\n").trim();
        const inner = rest
          .split(/\n{2,}/)
          .filter(Boolean)
          .map((p) => `<p>${renderInline(p.replace(/\n/g, " "), ctx)}</p>`)
          .join("");
        out.push(`<div class="callout callout-${kind}"><div class="callout-title">${renderInline(title, ctx)}</div>${inner}</div>`);
      } else {
        const inner = qLines
          .join("\n")
          .split(/\n{2,}/)
          .filter(Boolean)
          .map((p) => `<p>${renderInline(p.replace(/\n/g, " "), ctx)}</p>`)
          .join("");
        out.push(`<blockquote>${inner}</blockquote>`);
      }
      continue;
    }

    // Markdown table
    if (
      trimmed.includes("|") &&
      i + 1 < lines.length &&
      /^\|?[\s:-]+\|[\s|:-]+$/.test(lines[i + 1].trim())
    ) {
      const parseRow = (r) => {
        // Split on unescaped '|' outside inline $...$ math (supports \left|...\right| or $|...|$)
        const row = r.trim().replace(/^\|/, "").replace(/\|$/, "");
        const cells = [];
        let cur = "";
        let inMath = false;
        let inCode = false;
        let inWiki = false;
        for (let k = 0; k < row.length; k++) {
          const ch = row[k];
          if (ch === "`" && !inMath) inCode = !inCode;
          else if (ch === "$" && !inCode && row[k - 1] !== "\\") inMath = !inMath;
          else if (ch === "[" && row[k + 1] === "[" && !inCode && !inMath) { inWiki = true; cur += "[["; k++; continue; }
          else if (ch === "]" && row[k + 1] === "]" && inWiki) { inWiki = false; cur += "]]"; k++; continue; }
          if (ch === "|" && !inMath && !inCode && !inWiki && row[k - 1] !== "\\") {
            cells.push(cur.trim());
            cur = "";
          } else {
            cur += ch;
          }
        }
        cells.push(cur.trim());
        return cells;
      };

      const headers = parseRow(lines[i]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().includes("|")) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h, ctx)}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((row) => `<tr>${row.map((c) => `<td>${renderInline(c, ctx)}</td>`).join("")}</tr>`)
        .join("")}</tbody>`;
      out.push(`<div class="article-table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      out.push(`<ul>${items.map((item) => `<li>${renderInline(item, ctx)}</li>`).join("")}</ul>`);
      continue;
    }

    // Ordered list
    const olFirst = trimmed.match(/^(\d+)\.\s+/);
    if (olFirst) {
      const startNum = Number(olFirst[1]);
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      const startAttr = startNum > 1 ? ` start="${startNum}"` : "";
      out.push(`<ol${startAttr}>${items.map((item) => `<li>${renderInline(item, ctx)}</li>`).join("")}</ol>`);
      continue;
    }

    // Paragraph
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("$$") &&
      !/^!\[[^\]]*\]\([^)]+\)$/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${renderInline(pLines.join(" "), ctx)}</p>`);
  }

  return { html: out.join("\n\n"), toc };
}

function pageShell({ title, description, canonicalPath, depthPrefix, activeNav, bodyHtml, extraJsonLd }) {
  const canonical = canonicalPath ? `${SITE_URL}/${canonicalPath}` : `${SITE_URL}/`;
  const jsonLdScript = extraJsonLd
    ? `<script type="application/ld+json">\n${JSON.stringify(extraJsonLd, null, 2)}\n  </script>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${escapeHtml(canonical)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;1,6..72,400&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@${KATEX_VER}/dist/katex.min.css" crossorigin="anonymous" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23162647'/%3E%3Ctext x='32' y='45' text-anchor='middle' font-family='Georgia,serif' font-size='38' font-weight='600' fill='%23FAF9F6'%3EM%3C/text%3E%3C/svg%3E" />
  <link rel="stylesheet" href="${depthPrefix}assets/wiki.css" />
  ${jsonLdScript}
</head>
<body data-base="${depthPrefix}">
  <header class="site-header">
    <div class="container header-inner">
      <a href="${depthPrefix}" class="brand" aria-label="MetaPedia Home">
        <span class="brand-mark">M</span>
        <span class="brand-text">
          <span class="brand-name">MetaPedia</span>
          <span class="brand-sub">Metasurface Theory &amp; Physical Limits</span>
        </span>
      </a>

      <div class="header-search-wrap" role="search">
        <span class="header-search-icon" aria-hidden="true">⌕</span>
        <input type="search" id="global-search" class="header-search-input" placeholder="Search concepts, IDs (C04, L01), acronyms…" autocomplete="off" aria-label="Search MetaPedia" />
        <span class="header-search-kbd" aria-hidden="true">/</span>
        <div id="search-dropdown" class="search-dropdown" role="listbox"></div>
      </div>

      <nav aria-label="Primary Navigation">
        <ul class="nav-links">
          <li><a href="${depthPrefix}"${activeNav === "portal" ? ' class="active"' : ""}>Portal</a></li>
          <li><a href="${depthPrefix}#limits-section">Limits</a></li>
          <li><a href="${depthPrefix}references/"${activeNav === "refs" ? ' class="active"' : ""}>References</a></li>
          <li class="nav-divider" aria-hidden="true"></li>
          <li><a class="nav-ext" href="${HOMEPAGE_URL}" target="_blank" rel="noopener">Dr. Aamir Rashid ↗</a></li>
          <li><a class="nav-ext" href="${METALAB_URL}" target="_blank" rel="noopener">MetaLab ↗</a></li>
          <li><a class="nav-ext" href="${BLOG_URL}" target="_blank" rel="noopener">Blog ↗</a></li>
        </ul>
      </nav>

      <button type="button" id="mobile-menu-btn" class="mobile-menu-btn" aria-expanded="false" aria-controls="mobile-nav">Menu</button>
    </div>
    <div id="mobile-nav" class="mobile-nav">
      <a href="${depthPrefix}">Portal (All 99 Entries)</a>
      <a href="${depthPrefix}#limits-section">Physical Limits (L01–L15)</a>
      <a href="${depthPrefix}references/">Master References</a>
      <a href="${HOMEPAGE_URL}" target="_blank" rel="noopener">Dr. Aamir Rashid ↗</a>
      <a href="${METALAB_URL}" target="_blank" rel="noopener">MetaLab Playground ↗</a>
      <a href="${BLOG_URL}" target="_blank" rel="noopener">Technical Blog ↗</a>
    </div>
  </header>

  ${bodyHtml}

  <footer class="site-footer">
    <div class="container footer-inner">
      <span><strong>MetaPedia</strong> · Curated by Dr. Aamir Rashid, UET Taxila · Time-harmonic convention: $e^{+j\\omega t}$</span>
      <span class="footer-links">
        <a href="${REPO_URL}" target="_blank" rel="noopener">GitHub Source</a>
        <a href="${HOMEPAGE_URL}" target="_blank" rel="noopener">Academic Homepage</a>
        <a href="${METALAB_URL}" target="_blank" rel="noopener">MetaLab</a>
        <a href="${depthPrefix}references/">Bibliography</a>
      </span>
    </div>
  </footer>

  <script defer src="https://cdn.jsdelivr.net/npm/katex@${KATEX_VER}/dist/katex.min.js" crossorigin="anonymous"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@${KATEX_VER}/dist/contrib/auto-render.min.js" crossorigin="anonymous"
    onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});"></script>
  <script defer src="${depthPrefix}assets/wiki.js"></script>
</body>
</html>`;
}

function renderStatusPill(status) {
  const s = String(status || "baseline").toLowerCase();
  if (s === "complete") return `<span class="pill pill-complete">Complete</span>`;
  if (s === "draft") return `<span class="pill pill-draft">Draft</span>`;
  return `<span class="pill pill-baseline">Baseline</span>`;
}

function renderPriorityPill(priority, type) {
  if (type === "limit") return `<span class="pill pill-limit">Limit</span>`;
  const p = String(priority || "Recommended").toLowerCase();
  if (p === "core") return `<span class="pill pill-core">Core</span>`;
  if (p === "advanced") return `<span class="pill pill-advanced">Advanced</span>`;
  return `<span class="pill pill-recommended">Recommended</span>`;
}

function buildBibtex(entry) {
  const year = String(entry.last_updated || "2026").slice(0, 4);
  const key = `rashid${year}_metapedia_${entry.id.toLowerCase()}`;
  const url = `${SITE_URL}/${entry.path}`;
  return `@misc{${key},
  author       = {Rashid, Aamir},
  title        = {{${entry.title}} ({${entry.id}})},
  howpublished = {MetaPedia: Open Theoretical Encyclopedia of Metasurfaces},
  year         = {${year}},
  note         = {Last updated ${entry.last_updated}},
  url          = {${url}}
}`;
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const item of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, item.name);
    const destPath = path.join(dest, item.name);
    if (item.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  const errors = [];

  if (!fs.existsSync(REFS_PATH)) {
    throw new Error(`Missing centralized references registry at ${REFS_PATH}`);
  }
  const refsRaw = JSON.parse(fs.readFileSync(REFS_PATH, "utf8"));
  const refsMap = new Map(Object.entries(refsRaw));

  const entries = loadEntries();
  if (!entries.length) {
    throw new Error("No wiki entries found in content/wiki/concepts or content/wiki/limits.");
  }

  // 1. Validate uniqueness & required frontmatter
  const entryMap = new Map();
  const slugSet = new Set();
  const required = ["id", "type", "slug", "title", "domain", "priority", "status", "last_updated", "summary"];

  for (const e of entries) {
    for (const field of required) {
      if (!e[field] || String(e[field]).trim() === "") {
        errors.push(`Missing required field "${field}" in ${e.relPath}`);
      }
    }
    if (entryMap.has(e.id)) {
      errors.push(`Duplicate ID "${e.id}" in ${e.relPath} and ${entryMap.get(e.id).relPath}`);
    }
    entryMap.set(e.id, e);
    const slugKey = `${e.type}:${e.slug}`;
    if (slugSet.has(slugKey)) {
      errors.push(`Duplicate slug "${slugKey}" in ${e.relPath}`);
    }
    slugSet.add(slugKey);
    if (!["baseline", "draft", "complete"].includes(String(e.status).toLowerCase())) {
      errors.push(`Invalid status "${e.status}" in ${e.relPath}`);
    }
    if (!checkBalancedDisplayMath(e.body)) {
      errors.push(`Unbalanced $$ display math delimiters in ${e.relPath}`);
    }

    // Validate embedded custom SVG diagrams (required for all complete entries)
    const diagramMatches = [...e.body.matchAll(/!\[[^\]]*\]\((?:\.\/)?(diagrams\/[^)\s]+\.svg)\)/gi)];
    let validDiagramCount = 0;
    for (const m of diagramMatches) {
      const relDiag = m[1];
      const absDiag = path.join(CONTENT_DIR, relDiag);
      if (!fs.existsSync(absDiag)) {
        errors.push(`Missing SVG diagram "${relDiag}" referenced in ${e.relPath}`);
        continue;
      }
      const svgContent = fs.readFileSync(absDiag, "utf8");
      if (!/<svg[\s>]/i.test(svgContent) || !/<\/svg>/i.test(svgContent)) {
        errors.push(`Malformed SVG diagram "${relDiag}" (missing <svg>...</svg>) referenced in ${e.relPath}`);
        continue;
      }
      validDiagramCount++;
    }
    if (String(e.status).toLowerCase() === "complete" && validDiagramCount === 0) {
      errors.push(
        `Missing required custom SVG diagram (![caption](diagrams/${e.id.toLowerCase()}-<slug>.svg)) in complete entry ${e.relPath} — every complete MetaPedia article MUST include a custom SVG schematic (see WIKI_WORKFLOW.md).`
      );
    }
  }

  // 2. Validate frontmatter cross-links & references
  for (const e of entries) {
    for (const field of ["prerequisites", "related_concepts", "related_limits"]) {
      for (const targetId of e[field]) {
        if (!entryMap.has(targetId)) {
          errors.push(`Broken frontmatter link ${field}: "${targetId}" in ${e.relPath}`);
        }
      }
    }
    for (const refKey of e.references) {
      if (!refsMap.has(refKey)) {
        errors.push(`Missing reference key "${refKey}" in frontmatter of ${e.relPath}`);
      }
    }
  }

  // 3. Render every article body (captures inline [[ID]] links and [@ref] citations)
  const rendered = new Map();
  const backlinksMap = new Map(entries.map((e) => [e.id, new Set()]));
  const refUsageMap = new Map([...refsMap.keys()].map((k) => [k, new Set()]));
  const edges = [];
  const edgeDedup = new Set();

  const addEdge = (source, target, kind) => {
    if (source === target || !entryMap.has(source) || !entryMap.has(target)) return;
    const k = `${source}->${target}`;
    if (edgeDedup.has(k)) return;
    edgeDedup.add(k);
    edges.push({ source, target, kind });
  };

  for (const e of entries) {
    const citeOrder = [];
    const citeNums = new Map();
    const outgoingLinks = new Set();
    const ctx = {
      entryMap,
      refsMap,
      citeOrder,
      citeNums,
      outgoingLinks,
      errors,
      sourcePath: e.relPath,
      depthPrefix: "../../",
    };

    const { html, toc } = renderMarkdown(e.body, ctx);

    // Ensure all frontmatter references appear in numbered references list
    for (const key of e.references) {
      if (!refsMap.has(key)) continue;
      if (!citeNums.has(key)) {
        citeOrder.push(key);
        citeNums.set(key, citeOrder.length);
      }
    }
    for (const key of citeOrder) {
      refUsageMap.get(key)?.add(e.id);
    }

    // Track backlinks & graph edges
    const relatedAll = [
      ...e.prerequisites.map((id) => ({ id, kind: "prereq" })),
      ...e.related_concepts.map((id) => ({ id, kind: "concept" })),
      ...e.related_limits.map((id) => ({ id, kind: "limit" })),
      ...[...outgoingLinks].map((id) => ({ id, kind: entryMap.get(id)?.type === "limit" ? "limit" : "concept" })),
    ];
    for (const { id, kind } of relatedAll) {
      if (id !== e.id && backlinksMap.has(id)) {
        backlinksMap.get(id).add(e.id);
        addEdge(e.id, id, kind);
      }
    }

    rendered.set(e.id, { html, toc, citeOrder, outgoingLinks });
  }

  if (errors.length > 0) {
    console.error(`\n[MetaPedia Build FAILED] ${errors.length} validation error(s):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  const concepts = entries.filter((e) => e.type === "concept").sort(sortById);
  const limits = entries.filter((e) => e.type === "limit").sort(sortById);
  const completeEntries = entries.filter((e) => e.status === "complete").sort(sortById);
  const baselineCount = entries.filter((e) => e.status === "baseline").length;
  const coreCount = concepts.filter((e) => String(e.priority).toLowerCase() === "core").length;

  if (CHECK_ONLY) {
    console.log(`[MetaPedia Check PASSED] ${entries.length} entries (${concepts.length} concepts, ${limits.length} limits; ${completeEntries.length} complete, ${baselineCount} baseline), ${refsMap.size} references, ${edges.length} cross-links.`);
    return;
  }

  // 4. Clean & prepare dist/
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });
  fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "");
  copyDirRecursive(STATIC_ASSETS_DIR, path.join(DIST_DIR, "assets"));
  copyDirRecursive(DIAGRAMS_DIR, path.join(DIST_DIR, "diagrams"));

  // Group concepts by domain
  const domainGroups = DOMAIN_ORDER.map((domain, idx) => ({
    index: idx + 1,
    name: domain,
    short: stripDomainPrefix(domain),
    items: concepts.filter((c) => c.domain === domain).sort(sortById),
  }));

  // 5. Render each article page
  for (const e of entries) {
    const outDir = path.join(DIST_DIR, e.type === "limit" ? "limits" : "concepts", e.slug);
    fs.mkdirSync(outDir, { recursive: true });

    const { html: bodyHtml, toc, citeOrder } = rendered.get(e.id);
    const isLim = e.type === "limit";
    const siblings = isLim
      ? limits
      : concepts.filter((c) => c.domain === e.domain).sort(sortById);
    const sibIdx = siblings.findIndex((s) => s.id === e.id);
    const prevEntry = sibIdx > 0 ? siblings[sibIdx - 1] : null;
    const nextEntry = sibIdx >= 0 && sibIdx < siblings.length - 1 ? siblings[sibIdx + 1] : null;

    const backlinks = [...(backlinksMap.get(e.id) || [])]
      .map((id) => entryMap.get(id))
      .filter(Boolean)
      .sort(sortById);

    const infoboxChipList = (ids) => {
      if (!ids.length) return `<span style="color:#647182">—</span>`;
      return `<div class="infobox-chips">${ids
        .map((id) => {
          const t = entryMap.get(id);
          if (!t) return "";
          return `<a class="infobox-chip${t.type === "limit" ? " is-limit" : ""}" href="../../${t.path}" title="${escapeHtml(t.title)}">${escapeHtml(id)}</a>`;
        })
        .join("")}</div>`;
    };

    const extLinksHtml = [];
    for (const url of e.metalab_links) {
      extLinksHtml.push(`<a class="infobox-ext-btn" href="${escapeHtml(url)}" target="_blank" rel="noopener">Try in MetaLab ↗</a>`);
    }
    for (const url of e.blog_links) {
      extLinksHtml.push(`<a class="infobox-ext-btn" href="${escapeHtml(url)}" target="_blank" rel="noopener">Related Essay ↗</a>`);
    }

    const eqDisplay = e.core_equation
      ? `<div class="infobox-eq-box"><div class="infobox-eq-label">Governing Equation</div><div>$${escapeHtml(e.core_equation)}$</div></div>`
      : "";

    const infoboxHtml = `<aside class="infobox${isLim ? " is-limit" : ""}" aria-label="Entry summary">
      <div class="infobox-header">
        <div class="infobox-id-row">
          <span>${escapeHtml(e.id)} · ${isLim ? "Physical Limit" : `Domain ${e.domainIndex}`}</span>
          <span>${escapeHtml(e.status.toUpperCase())}</span>
        </div>
        <div class="infobox-title">${escapeHtml(e.short_title || e.title)}</div>
      </div>
      ${eqDisplay}
      <div class="infobox-rows">
        <div class="infobox-row"><span class="infobox-key">Category</span><span class="infobox-val">${escapeHtml(isLim ? "Fundamental Physical Limits" : stripDomainPrefix(e.domain))}</span></div>
        <div class="infobox-row"><span class="infobox-key">Tier</span><span class="infobox-val">${renderPriorityPill(e.priority, e.type)}${e.bloom_level ? ` <span class="pill pill-baseline">${escapeHtml(e.bloom_level)}</span>` : ""}</span></div>
        ${e.module && e.module !== "—" ? `<div class="infobox-row"><span class="infobox-key">Course Module</span><span class="infobox-val">${escapeHtml(e.module)}</span></div>` : ""}
        ${e.track ? `<div class="infobox-row"><span class="infobox-key">Short Course</span><span class="infobox-val">${escapeHtml(e.track)}</span></div>` : ""}
        <div class="infobox-row"><span class="infobox-key">Prerequisites</span><span class="infobox-val">${infoboxChipList(e.prerequisites)}</span></div>
        <div class="infobox-row"><span class="infobox-key">Related</span><span class="infobox-val">${infoboxChipList(e.related_concepts)}</span></div>
        <div class="infobox-row"><span class="infobox-key">Limits</span><span class="infobox-val">${infoboxChipList(e.related_limits)}</span></div>
        ${extLinksHtml.length ? `<div class="infobox-row"><span class="infobox-key">Interactive</span><span class="infobox-val"><div class="infobox-ext-links">${extLinksHtml.join("")}</div></span></div>` : ""}
      </div>
    </aside>`;

    const tocHtml = toc.length
      ? `<div class="rail-section"><div class="rail-title">On This Page</div><ul class="toc-list">${toc
          .map((t) => `<li class="toc-h${t.level}"><a href="#${t.id}">${escapeHtml(t.text)}</a></li>`)
          .join("")}</ul></div>`
      : "";

    const siblingsHtml = `<div class="rail-section"><div class="rail-title">${
      isLim ? "All Physical Limits" : `Domain ${e.domainIndex} Entries`
    }</div><ul class="sibling-list">${siblings
      .map(
        (s) => `<li><a href="../../${s.path}"${s.id === e.id ? ' class="current"' : ""}><span class="sibling-id">${escapeHtml(s.id)}</span><span>${escapeHtml(s.short_title || s.title)}</span>${s.status === "complete" ? '<span class="sibling-dot" title="Complete article"></span>' : ""}</a></li>`
      )
      .join("")}</ul></div>`;

    const refsHtml = citeOrder.length
      ? `<section class="wiki-auto-section" id="references"><h2>References</h2><ol class="ref-list">${citeOrder
          .map((key, idx) => {
            const ref = refsMap.get(key);
            const doiLink = ref.url
              ? `<a class="ref-doi" href="${escapeHtml(ref.url)}" target="_blank" rel="noopener">${escapeHtml(ref.doi ? `doi:${ref.doi}` : "Link ↗")}</a>`
              : "";
            return `<li id="ref-${idx + 1}"><span class="ref-num">[${idx + 1}]</span><span>${escapeHtml(ref.citation)}${doiLink}</span></li>`;
          })
          .join("")}</ol></section>`
      : "";

    const backlinksHtml = backlinks.length
      ? `<section class="wiki-auto-section" id="referenced-by"><h2>See Also &amp; Referenced By (${backlinks.length})</h2><div class="backlinks-grid">${backlinks
          .map(
            (b) => `<a class="backlink-chip${b.type === "limit" ? " is-limit" : ""}" href="../../${b.path}"><span class="id">${escapeHtml(b.id)}</span><span>${escapeHtml(b.short_title || b.title)}</span></a>`
          )
          .join("")}</div></section>`
      : "";

    const bibtex = buildBibtex(e);
    const citeHtml = `<section class="wiki-auto-section" id="cite-this-entry">
      <div class="cite-box">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap">
          <strong>Cite This MetaPedia Entry (BibTeX)</strong>
          <button type="button" class="copy-btn" data-copy-target="bibtex-code">Copy BibTeX</button>
        </div>
        <pre><code id="bibtex-code">${escapeHtml(bibtex)}</code></pre>
      </div>
    </section>`;

    const baselineNotice =
      e.status === "baseline"
        ? `<div class="baseline-notice"><strong>Baseline Reference Entry:</strong> This page is live as a structured quick-reference sheet bootstrapped from the <em>Master Concept &amp; Limits Shortlister</em>. A full textbook-grade expansion—including worked derivations, SVG schematics, and engineering trade-off tables—is queued in our daily expansion schedule (6 articles/day). You can also <a href="${REPO_URL}/edit/main/${e.relPath}" target="_blank" rel="noopener">expand this page on GitHub</a>.</div>`
        : "";

    const prevNextHtml = `<nav class="prev-next-nav" aria-label="Adjacent entries">
      ${
        prevEntry
          ? `<a class="prev-next-card" href="../../${prevEntry.path}"><span class="pn-dir">← Previous (${escapeHtml(prevEntry.id)})</span><span class="pn-title">${escapeHtml(prevEntry.short_title || prevEntry.title)}</span></a>`
          : `<div></div>`
      }
      ${
        nextEntry
          ? `<a class="prev-next-card next" href="../../${nextEntry.path}"><span class="pn-dir">Next (${escapeHtml(nextEntry.id)}) →</span><span class="pn-title">${escapeHtml(nextEntry.short_title || nextEntry.title)}</span></a>`
          : `<div></div>`
      }
    </nav>`;

    const domainHref = isLim ? "../../#limits-section" : `../../#domain-${e.domainIndex}`;
    const mainHtml = `<main class="container article-page-wrap">
      <div class="breadcrumb-bar">
        <div class="breadcrumbs">
          <a href="../../">MetaPedia</a>
          <span class="breadcrumb-sep">/</span>
          <a href="${domainHref}">${escapeHtml(isLim ? "Physical Limits" : `Domain ${e.domainIndex}`)}</a>
          <span class="breadcrumb-sep">/</span>
          <span>${escapeHtml(e.id)}</span>
        </div>
        <div class="article-actions">
          <a href="${REPO_URL}/edit/main/${e.relPath}" target="_blank" rel="noopener">Edit on GitHub ↗</a>
          <a href="${REPO_URL}/commits/main/${e.relPath}" target="_blank" rel="noopener">View History ↗</a>
        </div>
      </div>

      <div class="wiki-grid">
        <aside class="wiki-left-rail" aria-label="Navigation sidebar">
          ${tocHtml}
          ${siblingsHtml}
        </aside>

        <div>
          <article class="wiki-article">
            <header class="article-header">
              <div class="article-meta-row">
                <span class="id-badge${isLim ? " limit" : ""}">${escapeHtml(e.id)}</span>
                ${renderPriorityPill(e.priority, e.type)}
                ${renderStatusPill(e.status)}
                <span class="article-updated">Updated ${escapeHtml(formatDate(e.last_updated))} · ${escapeHtml(e.readingTime)}</span>
              </div>
              <h1>${escapeHtml(e.title)}</h1>
              ${e.aliases.length ? `<p class="article-aliases">Also known as: ${escapeHtml(e.aliases.join(" · "))}</p>` : ""}
            </header>

            ${baselineNotice}

            <div class="article-body">
              ${bodyHtml}
            </div>

            ${backlinksHtml}
            ${refsHtml}
            ${citeHtml}
          </article>
          ${prevNextHtml}
        </div>

        ${infoboxHtml}
      </div>
    </main>`;

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: `${e.id}: ${e.title}`,
      description: e.summary,
      dateModified: e.last_updated,
      author: {
        "@type": "Person",
        name: "Dr. Aamir Rashid",
        affiliation: "University of Engineering and Technology (UET) Taxila",
      },
      isPartOf: {
        "@type": "WebSite",
        name: "MetaPedia",
        url: SITE_URL,
      },
    };

    const html = pageShell({
      title: `${e.id}: ${e.title} — MetaPedia`,
      description: e.summary,
      canonicalPath: e.path,
      depthPrefix: "../../",
      activeNav: "",
      bodyHtml: mainHtml,
      extraJsonLd: jsonLd,
    });
    fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  }

  // 6. Render Main Portal (dist/index.html)
  const pct = Math.round((completeEntries.length / entries.length) * 100);

  const flagshipHtml = completeEntries.length
    ? `<section class="portal-section" id="flagship-section">
        <div class="section-heading-row">
          <h2>Featured Complete Articles</h2>
          <span class="section-count">${completeEntries.length} flagship ${completeEntries.length === 1 ? "entry" : "entries"}</span>
        </div>
        <div class="flagship-grid">
          ${completeEntries
            .slice(0, 6)
            .map((e) => {
              const isLim = e.type === "limit";
              return `<a class="flagship-card${isLim ? " limit-card-top" : ""}" href="${e.path}">
                <div class="flagship-meta">
                  <span class="id-badge${isLim ? " limit" : ""}">${escapeHtml(e.id)}</span>
                  ${renderPriorityPill(e.priority, e.type)}
                  ${renderStatusPill(e.status)}
                </div>
                <h3>${escapeHtml(e.title)}</h3>
                <p>${escapeHtml(e.summary)}</p>
                ${e.core_equation ? `<div class="flagship-eq">$${escapeHtml(e.core_equation)}$</div>` : ""}
              </a>`;
            })
            .join("")}
        </div>
      </section>`
    : "";

  const limitsHtml = `<section class="portal-section" id="limits-section" style="scroll-margin-top:135px">
    <div class="section-heading-row limits-heading">
      <h2>Fundamental Physical Limits (L01–L15)</h2>
      <span class="section-count">${limits.length} hard bounds</span>
    </div>
    <div class="limits-grid">
      ${limits
        .map(
          (l) => `<a class="limit-card" href="${l.path}" data-entry data-id="${escapeHtml(l.id)}" data-type="limit" data-priority="limit" data-status="${escapeHtml(l.status)}">
            <div class="limit-card-top-row">
              <span class="id-badge limit">${escapeHtml(l.id)}</span>
              ${renderStatusPill(l.status)}
            </div>
            <h3>${escapeHtml(l.title)}</h3>
            ${l.core_equation ? `<div class="limit-eq">$${escapeHtml(l.core_equation)}$</div>` : ""}
            <p>${escapeHtml(l.summary)}</p>
          </a>`
        )
        .join("")}
    </div>
  </section>`;

  const jumpStripHtml = `<div class="domain-jump-strip">${domainGroups
    .map(
      (g) => `<a class="domain-jump-chip" href="#domain-${g.index}">
        <span class="domain-jump-num">Domain ${g.index}</span>
        <span class="domain-jump-title">${escapeHtml(g.short)}</span>
        <span class="domain-jump-count">${g.items.length} concepts · ${g.items.filter((x) => x.status === "complete").length} complete</span>
      </a>`
    )
    .join("")}</div>`;

  const domainsHtml = `<section class="portal-section" id="domains-section">
    <div class="section-heading-row">
      <h2>Theoretical Concepts by Domain (C01–C84)</h2>
      <span class="section-count">${concepts.length} concepts across 8 domains</span>
    </div>
    ${jumpStripHtml}
    ${domainGroups
      .map(
        (g) => `<div class="domain-block" id="domain-${g.index}">
          <div class="domain-header">
            <h3><span class="domain-num">D${g.index}</span>${escapeHtml(g.short)}</h3>
            <span class="section-count">${g.items.length} concepts</span>
          </div>
          <div class="concept-grid">
            ${g.items
              .map(
                (c) => `<a class="concept-row-card${c.status === "complete" ? " is-complete" : ""}" href="${c.path}" data-entry data-id="${escapeHtml(c.id)}" data-type="concept" data-priority="${escapeHtml(c.priority)}" data-status="${escapeHtml(c.status)}">
                  <div class="concept-row-top">
                    <span class="id-badge">${escapeHtml(c.id)}</span>
                    <span class="concept-row-badges">
                      ${renderPriorityPill(c.priority, "concept")}
                      ${renderStatusPill(c.status)}
                    </span>
                  </div>
                  <div class="concept-row-title">${escapeHtml(c.title)}</div>
                  <div class="concept-row-summary">${escapeHtml(c.summary)}</div>
                </a>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("")}
  </section>`;

  // A-Z Index View
  const azSorted = [...entries].sort((a, b) => a.title.localeCompare(b.title));
  const azBuckets = new Map();
  for (const e of azSorted) {
    const ch = (e.title[0] || "#").toUpperCase();
    const key = /[A-Z]/.test(ch) ? ch : "#";
    if (!azBuckets.has(key)) azBuckets.set(key, []);
    azBuckets.get(key).push(e);
  }
  const letters = [...azBuckets.keys()].sort();
  const azHtml = `<div id="view-az" class="hidden">
    <div class="az-nav">${letters.map((l) => `<a href="#az-${l}">${l}</a>`).join("")}</div>
    ${letters
      .map(
        (l) => `<div class="az-letter-group" id="az-${l}">
          <h3 class="az-letter-heading">${l}</h3>
          <ul class="az-list">
            ${azBuckets
              .get(l)
              .map(
                (e) => `<li data-entry data-id="${escapeHtml(e.id)}" data-type="${escapeHtml(e.type)}" data-priority="${escapeHtml(e.type === "limit" ? "limit" : e.priority)}" data-status="${escapeHtml(e.status)}">
                  <span class="id-badge${e.type === "limit" ? " limit" : ""}">${escapeHtml(e.id)}</span>
                  <a href="${e.path}">${escapeHtml(e.title)}</a>
                </li>`
              )
              .join("")}
          </ul>
        </div>`
      )
      .join("")}
  </div>`;

  // Concept Map View
  const graphHtml = `<div id="view-graph" class="hidden">
    <div class="graph-panel">
      <div class="graph-toolbar">
        <span><strong>Interactive Dependency &amp; Limits Map</strong> — Hover or click any node (filled = complete, outlined = baseline) to trace prerequisites, cross-references, and governing physical limits.</span>
        <span class="graph-legend">
          <span><span class="legend-dot" style="background:#2A5480"></span>Concept link</span>
          <span><span class="legend-dot" style="background:#8B2635"></span>Physical limit bound</span>
        </span>
      </div>
      <div id="concept-map-container" class="graph-svg-wrap"></div>
      <div id="graph-inspector" class="graph-inspector">Click any node above to inspect its links.</div>
    </div>
  </div>`;

  const portalBody = `
    <section class="portal-hero">
      <div class="portal-container">
        <p class="hero-kicker">Open Theoretical Reference · Living Knowledge Base</p>
        <h1>MetaPedia: Encyclopedia of Metasurface Theory</h1>
        <p class="portal-lead">
          A structured, continuously expandable engineering encyclopedia unifying electromagnetic boundary formalisms, wavefront synthesis, polarization algebra, absorber design, 6G RIS theory, inverse design, and <strong>15 unbreakable physical limits</strong>—cross-linked with verified DOIs and the $e^{+j\\omega t}$ convention.
        </p>

        <div class="portal-stats-grid">
          <div class="stat-card">
            <div class="stat-value">${concepts.length}</div>
            <div class="stat-label">Theoretical Concepts (C01–C${String(concepts.length).padStart(2, "0")})</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" style="color:#8B2635">${limits.length}</div>
            <div class="stat-label">Physical Limits (L01–L${String(limits.length).padStart(2, "0")})</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${coreCount}</div>
            <div class="stat-label">Core Tier Concepts</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${refsMap.size}</div>
            <div class="stat-label">Verified DOI References</div>
          </div>
        </div>

        <div class="progress-banner">
          <div class="progress-text">
            <strong>${completeEntries.length} / ${entries.length} Complete</strong> (${pct}%) · ${
              baselineCount === 0
                ? `All ${concepts.length} theoretical concepts &amp; ${limits.length} physical limits published at flagship depth`
                : `${baselineCount} baseline quick-reference entries expanding at 6 pages/day`
            }
          </div>
          <div class="progress-bar-wrap" aria-label="Encyclopedia completion progress">
            <div class="progress-bar-fill" style="width:${Math.max(2, pct)}%"></div>
          </div>
        </div>
      </div>
    </section>

    <div class="controls-bar" id="portal-controls">
      <div class="portal-container controls-inner">
        <div class="filter-groups">
          <div class="filter-group" data-filter-group="type" aria-label="Filter by entry type">
            <button type="button" class="filter-btn active" data-value="all">All (${entries.length})</button>
            <button type="button" class="filter-btn" data-value="concept">Concepts (${concepts.length})</button>
            <button type="button" class="filter-btn" data-value="limit">Limits (${limits.length})</button>
          </div>
          <div class="filter-group" data-filter-group="priority" aria-label="Filter by tier">
            <button type="button" class="filter-btn active" data-value="all">All Tiers</button>
            <button type="button" class="filter-btn" data-value="core">Core</button>
            <button type="button" class="filter-btn" data-value="recommended">Recommended</button>
            <button type="button" class="filter-btn" data-value="advanced">Advanced</button>
          </div>
          <div class="filter-group" data-filter-group="status" aria-label="Filter by completeness">
            <button type="button" class="filter-btn active" data-value="all">All Status</button>
            <button type="button" class="filter-btn" data-value="complete">Complete (${completeEntries.length})</button>
            <button type="button" class="filter-btn" data-value="baseline">Baseline</button>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:0.85rem">
          <span id="filter-status" class="filter-status">Showing ${entries.length} entries</span>
          <div class="view-tabs" data-filter-group="view" aria-label="Switch portal view">
            <button type="button" class="filter-btn active" data-value="domain">By Domain</button>
            <button type="button" class="filter-btn" data-value="az">A–Z</button>
            <button type="button" class="filter-btn" data-value="graph">Concept Map</button>
          </div>
        </div>
      </div>
    </div>

    <main class="portal-container portal-main">
      <div id="view-domain">
        ${flagshipHtml}
        ${limitsHtml}
        ${domainsHtml}
      </div>
      ${azHtml}
      ${graphHtml}
    </main>
  `;

  fs.writeFileSync(
    path.join(DIST_DIR, "index.html"),
    pageShell({
      title: "MetaPedia — Encyclopedia of Metasurface Theory & Physical Limits",
      description:
        "Wikipedia-style academic encyclopedia of 84 metasurface theoretical concepts and 15 fundamental physical limits, curated by Dr. Aamir Rashid (UET Taxila).",
      canonicalPath: "",
      depthPrefix: "./",
      activeNav: "portal",
      bodyHtml: portalBody,
    }),
    "utf8"
  );

  // 7. Render Master Bibliography (dist/references/index.html)
  const refsOutDir = path.join(DIST_DIR, "references");
  fs.mkdirSync(refsOutDir, { recursive: true });
  const sortedRefs = [...refsMap.entries()].sort((a, b) => a[1].citation.localeCompare(b[1].citation));
  const refsBody = `<main class="portal-container portal-main">
    <div class="section-heading-row">
      <h2>Master Bibliography &amp; Verified DOIs</h2>
      <span class="section-count">${refsMap.size} canonical sources</span>
    </div>
    <p style="color:#3D4A5C;max-width:74ch;margin-bottom:1.6rem">Every citation across MetaPedia is managed in a single registry (<code>content/wiki/references.json</code>) to guarantee consistent metadata and verified DOI links.</p>
    ${sortedRefs
      .map(([key, ref]) => {
        const users = [...(refUsageMap.get(key) || [])].sort();
        return `<div class="master-ref-card" id="ref-${escapeHtml(key)}">
          <div class="master-ref-top">
            <span class="master-ref-key">@${escapeHtml(key)}</span>
            ${ref.url ? `<a href="${escapeHtml(ref.url)}" target="_blank" rel="noopener" style="font-family:var(--font-mono);font-size:0.78rem">${escapeHtml(ref.doi ? `https://doi.org/${ref.doi}` : "Open Source ↗")}</a>` : ""}
          </div>
          <div class="master-ref-citation">${escapeHtml(ref.citation)}</div>
          <div class="backlinks-grid">${users
            .map((id) => {
              const e = entryMap.get(id);
              return `<a class="backlink-chip${e.type === "limit" ? " is-limit" : ""}" href="../${e.path}"><span class="id">${escapeHtml(id)}</span><span>${escapeHtml(e.short_title || e.title)}</span></a>`;
            })
            .join("")}</div>
        </div>`;
      })
      .join("")}
  </main>`;

  fs.writeFileSync(
    path.join(refsOutDir, "index.html"),
    pageShell({
      title: "Master References — MetaPedia",
      description: "Centralized DOI-verified bibliography powering MetaPedia.",
      canonicalPath: "references/",
      depthPrefix: "../",
      activeNav: "refs",
      bodyHtml: refsBody,
    }),
    "utf8"
  );

  // 8. Emit search-index.json, graph.json, sitemap.xml, robots.txt
  const searchIndex = entries.sort(sortById).map((e) => ({
    id: e.id,
    type: e.type,
    title: e.title,
    aliases: e.aliases,
    domain: e.domain,
    priority: e.priority,
    status: e.status,
    summary: e.summary,
    path: e.path,
  }));
  fs.writeFileSync(path.join(DIST_DIR, "search-index.json"), JSON.stringify(searchIndex, null, 2), "utf8");

  const graphPayload = {
    nodes: entries.sort(sortById).map((e) => ({
      id: e.id,
      type: e.type,
      title: e.title,
      domain: e.domain,
      domainIndex: e.domainIndex,
      status: e.status,
      path: e.path,
    })),
    edges,
  };
  fs.writeFileSync(path.join(DIST_DIR, "graph.json"), JSON.stringify(graphPayload, null, 2), "utf8");

  const sitemapUrls = [
    `${SITE_URL}/`,
    `${SITE_URL}/references/`,
    ...entries.map((e) => `${SITE_URL}/${e.path}`),
  ];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls
    .map((u) => `  <url><loc>${escapeXml(u)}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`, "utf8");

  console.log(
    `[MetaPedia Build SUCCESS] ${entries.length} entries (${concepts.length} concepts, ${limits.length} limits; ${completeEntries.length} complete, ${baselineCount} baseline), ${refsMap.size} references, ${edges.length} graph edges → dist/`
  );
}

main();
