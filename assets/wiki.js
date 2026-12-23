/* ==========================================================================
   MetaPedia — Client-Side Interactivity
   Search, Portal Filtering, A–Z Toggle, Interactive Concept Map & Copy BibTeX
   Zero external dependencies. Uses relative base path from body[data-base].
   ========================================================================== */

(function () {
  "use strict";

  const BASE = (document.body && document.body.dataset.base) || "./";
  const normalizeBase = (b) => (b.endsWith("/") ? b : b + "/");
  const rootPrefix = normalizeBase(BASE);

  /* --- Mobile nav toggle --- */
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
  }

  /* --- Copy BibTeX / citation buttons --- */
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-copy-target");
      const el = document.getElementById(targetId);
      if (!el) return;
      const text = el.textContent || "";
      navigator.clipboard.writeText(text).then(() => {
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      });
    });
  });

  /* --- Instant Search (loads search-index.json lazily/on init) --- */
  const searchInput = document.getElementById("global-search");
  const searchDropdown = document.getElementById("search-dropdown");
  let searchData = null;
  let activeIdx = -1;

  async function loadSearchIndex() {
    if (searchData) return searchData;
    try {
      const res = await fetch(rootPrefix + "search-index.json");
      if (!res.ok) return [];
      searchData = await res.json();
    } catch {
      searchData = [];
    }
    return searchData;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSearchResults(query, items) {
    if (!searchDropdown) return;
    if (!query.trim()) {
      searchDropdown.classList.remove("open");
      searchDropdown.innerHTML = "";
      activeIdx = -1;
      return;
    }

    const q = query.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);

    const scored = [];
    for (const item of items) {
      const id = (item.id || "").toLowerCase();
      const title = (item.title || "").toLowerCase();
      const aliases = (item.aliases || []).join(" ").toLowerCase();
      const domain = (item.domain || "").toLowerCase();
      const summary = (item.summary || "").toLowerCase();
      const haystack = `${id} ${title} ${aliases} ${domain} ${summary}`;

      if (!tokens.every((t) => haystack.includes(t))) continue;

      let score = 0;
      if (id === q) score += 120;
      else if (id.startsWith(q)) score += 70;
      if (title.startsWith(q)) score += 50;
      else if (title.includes(q)) score += 30;
      if (aliases.includes(q)) score += 25;
      if (item.status === "complete") score += 6;
      if (item.type === "limit") score += 4;
      scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id));
    const top = scored.slice(0, 10);

    if (!top.length) {
      searchDropdown.innerHTML = `<div class="search-result-item"><span class="search-result-meta">No matches for "${escapeHtml(query)}". Try an ID like <code>C04</code>, <code>L01</code>, or a term like <em>GSTC</em>, <em>Rozanov</em>, <em>RIS</em>.</span></div>`;
      searchDropdown.classList.add("open");
      activeIdx = -1;
      return;
    }

    searchDropdown.innerHTML = top
      .map(({ item }, idx) => {
        const isLim = item.type === "limit";
        const badgeCls = isLim ? "id-badge limit" : "id-badge";
        const statusCls = item.status === "complete" ? "pill pill-complete" : "pill pill-baseline";
        return `<a class="search-result-item${idx === 0 ? " active" : ""}" href="${rootPrefix}${item.path}">
          <div class="search-result-top">
            <span class="${badgeCls}">${escapeHtml(item.id)}</span>
            <span class="search-result-title">${escapeHtml(item.title)}</span>
            <span class="${statusCls}" style="margin-left:auto">${escapeHtml(item.status)}</span>
          </div>
          <div class="search-result-meta">${escapeHtml(item.summary)}</div>
        </a>`;
      })
      .join("");
    searchDropdown.classList.add("open");
    activeIdx = 0;
  }

  if (searchInput && searchDropdown) {
    searchInput.addEventListener("focus", () => {
      loadSearchIndex();
    });

    searchInput.addEventListener("input", async (e) => {
      const data = await loadSearchIndex();
      renderSearchResults(e.target.value, data);
    });

    searchInput.addEventListener("keydown", (e) => {
      const items = searchDropdown.querySelectorAll("a.search-result-item");
      if (e.key === "Escape") {
        searchDropdown.classList.remove("open");
        searchInput.blur();
        return;
      }
      if (!items.length || !searchDropdown.classList.contains("open")) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        items[activeIdx]?.classList.remove("active");
        activeIdx = (activeIdx + 1) % items.length;
        items[activeIdx].classList.add("active");
        items[activeIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        items[activeIdx]?.classList.remove("active");
        activeIdx = (activeIdx - 1 + items.length) % items.length;
        items[activeIdx].classList.add("active");
        items[activeIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && activeIdx >= 0 && items[activeIdx]) {
        e.preventDefault();
        window.location.href = items[activeIdx].getAttribute("href");
      }
    });

    document.addEventListener("click", (e) => {
      if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
        searchDropdown.classList.remove("open");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (
        e.key === "/" &&
        document.activeElement.tagName !== "INPUT" &&
        document.activeElement.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInput.focus();
      }
    });
  }

  /* --- Portal Filtering & View Switching --- */
  const portalControls = document.getElementById("portal-controls");
  if (portalControls) {
    const state = {
      type: "all",
      priority: "all",
      status: "all",
      view: "domain",
    };

    const viewDomain = document.getElementById("view-domain");
    const viewAz = document.getElementById("view-az");
    const viewGraph = document.getElementById("view-graph");
    const filterStatus = document.getElementById("filter-status");
    const limitsSection = document.getElementById("limits-section");
    const domainsSection = document.getElementById("domains-section");
    const flagshipSection = document.getElementById("flagship-section");
    let graphRendered = false;

    function applyFilters() {
      // View toggle
      if (viewDomain) viewDomain.classList.toggle("hidden", state.view !== "domain");
      if (viewAz) viewAz.classList.toggle("hidden", state.view !== "az");
      if (viewGraph) viewGraph.classList.toggle("hidden", state.view !== "graph");

      if (state.view === "graph" && !graphRendered) {
        graphRendered = true;
        renderConceptMap();
      }

      let visibleCount = 0;
      const cards = document.querySelectorAll("[data-entry]");
      const seenIds = new Set();

      cards.forEach((card) => {
        const type = card.dataset.type;
        const prio = (card.dataset.priority || "").toLowerCase();
        const status = (card.dataset.status || "").toLowerCase();
        const id = card.dataset.id;

        const matchType = state.type === "all" || type === state.type;
        const matchPrio =
          state.priority === "all" ||
          (type === "limit" && state.type === "limit") ||
          prio === state.priority;
        const matchStatus = state.status === "all" || status === state.status;

        const show = matchType && matchPrio && matchStatus;
        card.classList.toggle("hidden", !show);
        if (show && card.closest("#view-domain")) {
          if (!seenIds.has(id)) {
            seenIds.add(id);
            visibleCount++;
          }
        }
      });

      // Toggle flagship strip only when unfiltered in domain view
      if (flagshipSection) {
        const isUnfiltered =
          state.type === "all" && state.priority === "all" && state.status === "all";
        flagshipSection.classList.toggle("hidden", !isUnfiltered);
      }

      // Hide empty domain blocks & limits section
      document.querySelectorAll(".domain-block").forEach((block) => {
        const anyVisible = block.querySelectorAll("[data-entry]:not(.hidden)").length > 0;
        block.classList.toggle("hidden", !anyVisible);
      });
      if (limitsSection) {
        const anyLim = limitsSection.querySelectorAll("[data-entry]:not(.hidden)").length > 0;
        limitsSection.classList.toggle("hidden", !anyLim || state.type === "concept");
      }
      if (domainsSection) {
        domainsSection.classList.toggle("hidden", state.type === "limit");
      }

      // Hide empty A-Z letter groups
      document.querySelectorAll(".az-letter-group").forEach((grp) => {
        const anyVisible = grp.querySelectorAll("[data-entry]:not(.hidden)").length > 0;
        grp.classList.toggle("hidden", !anyVisible);
      });

      if (filterStatus) {
        filterStatus.textContent = `Showing ${visibleCount} entries`;
      }
    }

    portalControls.querySelectorAll("[data-filter-group]").forEach((group) => {
      const groupName = group.getAttribute("data-filter-group");
      group.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          group.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          state[groupName] = btn.getAttribute("data-value");
          applyFilters();
        });
      });
    });

    applyFilters();
  }

  /* --- Lightweight Layered SVG Concept Map --- */
  async function renderConceptMap() {
    const container = document.getElementById("concept-map-container");
    const inspector = document.getElementById("graph-inspector");
    if (!container) return;

    container.innerHTML = `<div style="padding:2rem;text-align:center;color:#647182">Loading knowledge graph…</div>`;
    let graph;
    try {
      const res = await fetch(rootPrefix + "graph.json");
      graph = await res.json();
    } catch {
      container.innerHTML = `<div style="padding:2rem;text-align:center;color:#8B2635">Could not load graph.json.</div>`;
      return;
    }

    const SVG_NS = "http://www.w3.org/2000/svg";
    const width = 1100;
    const colColors = {
      0: "#8B2635", // Limits
      1: "#162647",
      2: "#2A5480",
      3: "#1B6B4A",
      4: "#8C6D3F",
      5: "#56376B",
      6: "#1E607A",
      7: "#3D4A5C",
      8: "#4A6136",
    };

    const groups = new Map();
    for (let g = 0; g <= 8; g++) groups.set(g, []);
    for (const node of graph.nodes) {
      const g = node.type === "limit" ? 0 : node.domainIndex || 1;
      groups.get(g).push(node);
    }

    // Place Limits vertically on left, Domains 1-8 in neat columns
    const marginX = 56;
    const marginY = 48;
    const colW = (width - marginX * 2) / 8;
    const maxRows = Math.max(...[...groups.values()].map((arr) => arr.length));
    const rowH = 38;
    const height = marginY * 2 + maxRows * rowH + 20;

    const pos = new Map();
    const shortColNames = [
      "Limits",
      "D1 · Bounds",
      "D2 · Reson.",
      "D3 · Wavefr.",
      "D4 · Polar.",
      "D5 · Absorb.",
      "D6 · Disper.",
      "D7 · RIS/Active",
      "D8 · AI/VNA",
    ];

    // Put Limits in rightmost column for crisp left-to-right flow
    const colOrder = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    const colStep = (width - 100) / (colOrder.length - 1);

    colOrder.forEach((g, ci) => {
      const arr = groups.get(g).sort((a, b) => a.id.localeCompare(b.id));
      const x = 50 + ci * colStep;
      const totalH = (arr.length - 1) * rowH;
      const startY = marginY + 18 + Math.max(0, ((maxRows - 1) * rowH - totalH) / 2);
      arr.forEach((n, ri) => {
        pos.set(n.id, { x, y: startY + ri * rowH, color: colColors[g] });
      });
    });

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("width", "100%");
    svg.style.minWidth = "900px";
    svg.style.display = "block";

    // Column labels
    colOrder.forEach((g, ci) => {
      const x = 50 + ci * colStep;
      const lbl = document.createElementNS(SVG_NS, "text");
      lbl.setAttribute("x", x);
      lbl.setAttribute("y", 26);
      lbl.setAttribute("text-anchor", "middle");
      lbl.setAttribute("font-family", "JetBrains Mono, monospace");
      lbl.setAttribute("font-size", "10.5");
      lbl.setAttribute("font-weight", "600");
      lbl.setAttribute("fill", colColors[g]);
      lbl.textContent = shortColNames[g];
      svg.appendChild(lbl);
    });

    const edgeEls = [];
    const edgeGroup = document.createElementNS(SVG_NS, "g");
    for (const e of graph.edges) {
      const a = pos.get(e.source);
      const b = pos.get(e.target);
      if (!a || !b) continue;
      const path = document.createElementNS(SVG_NS, "path");
      const mx = (a.x + b.x) / 2;
      const curve = a.x === b.x ? 26 : 0;
      const d =
        a.x === b.x
          ? `M ${a.x} ${a.y} Q ${a.x + curve} ${(a.y + b.y) / 2} ${b.x} ${b.y}`
          : `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", e.kind === "limit" ? "#D49AA3" : "#C8D3E0");
      path.setAttribute("stroke-width", "0.9");
      path.setAttribute("opacity", "0.35");
      edgeGroup.appendChild(path);
      edgeEls.push({ el: path, source: e.source, target: e.target, kind: e.kind });
    }
    svg.appendChild(edgeGroup);

    const nodeEls = new Map();
    const nodeGroup = document.createElementNS(SVG_NS, "g");
    for (const n of graph.nodes) {
      const p = pos.get(n.id);
      const g = document.createElementNS(SVG_NS, "g");
      g.style.cursor = "pointer";

      const rect = document.createElementNS(SVG_NS, "rect");
      rect.setAttribute("x", p.x - 24);
      rect.setAttribute("y", p.y - 11);
      rect.setAttribute("width", 48);
      rect.setAttribute("height", 22);
      rect.setAttribute("rx", 4);
      rect.setAttribute("fill", n.status === "complete" ? p.color : "#FFFFFF");
      rect.setAttribute("stroke", p.color);
      rect.setAttribute("stroke-width", n.status === "complete" ? "1.6" : "1.1");

      const txt = document.createElementNS(SVG_NS, "text");
      txt.setAttribute("x", p.x);
      txt.setAttribute("y", p.y + 3.5);
      txt.setAttribute("text-anchor", "middle");
      txt.setAttribute("font-family", "JetBrains Mono, monospace");
      txt.setAttribute("font-size", "9.5");
      txt.setAttribute("font-weight", "600");
      txt.setAttribute("fill", n.status === "complete" ? "#FFFFFF" : p.color);
      txt.textContent = n.id;

      g.appendChild(rect);
      g.appendChild(txt);

      g.addEventListener("click", () => selectNode(n));
      g.addEventListener("mouseenter", () => highlightNode(n.id));
      nodeGroup.appendChild(g);
      nodeEls.set(n.id, { g, rect, node: n });
    }
    svg.appendChild(nodeGroup);

    function highlightNode(nodeId) {
      const connected = new Set([nodeId]);
      for (const e of edgeEls) {
        const hit = e.source === nodeId || e.target === nodeId;
        if (hit) {
          connected.add(e.source);
          connected.add(e.target);
          e.el.setAttribute("opacity", "0.95");
          e.el.setAttribute("stroke-width", "1.9");
          e.el.setAttribute("stroke", e.kind === "limit" ? "#8B2635" : "#2A5480");
        } else {
          e.el.setAttribute("opacity", "0.08");
          e.el.setAttribute("stroke-width", "0.8");
          e.el.setAttribute("stroke", "#C8D3E0");
        }
      }
      for (const [id, obj] of nodeEls.entries()) {
        obj.g.setAttribute("opacity", connected.has(id) ? "1" : "0.28");
      }
    }

    function selectNode(n) {
      highlightNode(n.id);
      if (!inspector) return;
      const deg = edgeEls.filter((e) => e.source === n.id || e.target === n.id).length;
      const statusCls = n.status === "complete" ? "pill pill-complete" : "pill pill-baseline";
      inspector.innerHTML = `
        <div>
          <span class="${n.type === "limit" ? "id-badge limit" : "id-badge"}">${escapeHtml(n.id)}</span>
          <strong style="margin-left:0.45rem;color:#0F1B33">${escapeHtml(n.title)}</strong>
          <span class="${statusCls}" style="margin-left:0.45rem">${escapeHtml(n.status)}</span>
          <div style="font-size:0.78rem;color:#647182;margin-top:0.2rem">${escapeHtml(n.domain)} · ${deg} cross-links</div>
        </div>
        <a href="${rootPrefix}${n.path}" class="copy-btn" style="text-decoration:none">Open Entry →</a>
      `;
    }

    container.innerHTML = "";
    container.appendChild(svg);
    if (graph.nodes.length) {
      const def = graph.nodes.find((n) => n.id === "C04") || graph.nodes[0];
      selectNode(def);
    }
  }
})();
