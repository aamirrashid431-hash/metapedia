#!/usr/bin/env python3
"""
Bootstrap all 99 MetaPedia entries (C01-C84 + L01-L15) and references.json
from the exported Master Concept & Limits Shortlister XLSX (/tmp/shortlister.xlsx)
and Crossref metadata cache (/tmp/crossref_cache.json).

Zero external dependencies (stdlib zipfile + xml.etree.ElementTree).
"""

import json
import os
import re
import sys
import unicodedata
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONCEPTS_DIR = ROOT / "content" / "wiki" / "concepts"
LIMITS_DIR = ROOT / "content" / "wiki" / "limits"
REFS_PATH = ROOT / "content" / "wiki" / "references.json"
XLSX_PATH = Path("/tmp/shortlister.xlsx")
CROSSREF_PATH = Path("/tmp/crossref_cache.json")
FORCE = "--force" in sys.argv

NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}


def read_xlsx(path: Path):
    out = {}
    with zipfile.ZipFile(path) as z:
        ss = []
        if "xl/sharedStrings.xml" in z.namelist():
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in root.findall("m:si", NS):
                ss.append("".join(t.text or "" for t in si.iter("{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t")))
        wb = ET.fromstring(z.read("xl/workbook.xml"))
        rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        rmap = {r.attrib["Id"]: r.attrib["Target"] for r in rels}
        for sh in wb.findall(".//m:sheet", NS):
            name = sh.attrib["name"]
            rid = sh.attrib["{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"]
            sroot = ET.fromstring(z.read("xl/" + rmap[rid].lstrip("/")))
            rows = []
            for row in sroot.findall(".//m:sheetData/m:row", NS):
                vals = {}
                for c in row.findall("m:c", NS):
                    col = re.match(r"[A-Z]+", c.attrib["r"]).group()
                    idx = 0
                    for ch in col:
                        idx = idx * 26 + (ord(ch) - 64)
                    t = c.attrib.get("t")
                    v = c.find("m:v", NS)
                    if t == "s" and v is not None:
                        val = ss[int(v.text)]
                    elif t == "inlineStr":
                        val = "".join(x.text or "" for x in c.iter("{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t"))
                    elif v is not None:
                        val = v.text
                    else:
                        val = ""
                    vals[idx - 1] = val
                if vals:
                    mx = max(vals) + 1
                    rows.append([vals.get(k, "") for k in range(mx)])
            out[name] = rows
    return out


def slugify(text: str) -> str:
    # Remove LaTeX commands and braces for clean URLs
    s = re.sub(r"\\text\{([^}]*)\}", r"\1", text)
    s = re.sub(r"\\[a-zA-Z]+", " ", s)
    s = s.replace("$", "").replace("^", "").replace("_", "")
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode("ascii")
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s.lower()).strip("-")
    # Keep slugs concise
    parts = [p for p in s.split("-") if p]
    return "-".join(parts[:8]) or "entry"


def clean_title(text: str) -> str:
    # Replace inline LaTeX markers in titles with readable Unicode for HTML headings/SEO
    t = text.strip()
    t = t.replace(r"k_\parallel", "k∥").replace(r"\Omega", "Ω").replace(r"\kappa", "κ")
    t = t.replace(r"\cos\theta", "cos θ").replace(r"^\circ", "°").replace(r"C_4", "C4")
    t = t.replace(r"q\text{-BIC}", "q-BIC").replace(r"\lambda", "λ").replace(r"\varepsilon", "ε")
    t = t.replace(r"\mu", "μ").replace(r"\chi", "χ")
    t = t.replace("$", "")
    t = re.sub(r"\s+", " ", t).strip()
    return t


def yaml_sq(val: str) -> str:
    return "'" + str(val).replace("'", "''") + "'"


def yaml_list(items) -> str:
    if not items:
        return "[]"
    return "[" + ", ".join(yaml_sq(x) for x in items) + "]"


def looks_like_latex(eq: str) -> bool:
    if not eq or not eq.strip():
        return False
    s = eq.strip()
    # Filter out pure prose descriptions in the sheet's equation column
    prose_markers = [
        "vs. perforated",
        "trade-offs",
        "vs. GSTC",
        "parasitic equivalents",
        "Absence of all mirror",
        "Single-layer (",
        "Selective allocation",
    ]
    if any(p in s for p in prose_markers):
        return False
    return bool(re.search(r"[\\=<>^_≤≥∈→]", s))


def clean_equation_for_katex(eq: str) -> str:
    s = eq.strip()
    # Strip markdown italics notes like *(specular purity)* or *(reciprocity)*
    s = re.sub(r"\*\(([^)]+)\)\*", "", s)
    # Replace pipe separator between two formulas with \quad;\quad
    s = s.replace(" | ", r",\quad ")
    # Replace "(hyperbolic) vs. quadratic (wide-FoV)" or similar prose tail
    s = re.sub(r"\s*\(hyperbolic\)\s*vs\.\s*quadratic\s*\(wide-FoV\)", "", s)
    s = re.sub(r"\s*\(far-field\)\s*vs\.\s*specular mirror\s*\(near-field\)", "", s)
    s = re.sub(r"\s*;\s*Min-feature.*$", "", s)
    s = re.sub(r";\s*$", "", s)
    s = re.sub(r",\s*$", "", s)
    s = s.strip()
    # Check if prose-heavy (e.g. "Min-max optimization over ...")
    if s.startswith("Min-max optimization") or s.startswith("Metal-plate reflection") or s.startswith("Projected aperture"):
        return ""
    return s


def make_ref_key(lead: str, year: str, doi: str, used: set) -> str:
    base_lead = re.sub(r"[^a-z]", "", unicodedata.normalize("NFKD", lead).encode("ascii", "ignore").decode("ascii").lower()) or "ref"
    # Disambiguate known pairs cleanly
    special = {
        "10.1109/tap.2016.2588495": "epstein2016tap",
        "10.1103/physrevlett.117.256103": "epstein2016prl",
        "10.1103/physrevapplied.3.037001": "radi2015",
        "10.1103/physrevlett.119.067404": "radi2017",
        "10.1021/acsphotonics.1c01850": "li2022inv",
        "10.1186/s43593-022-00013-3": "li2022em",
        "10.1364/oe.384875": "chen2020pinn",
        "10.1038/s41578-020-0203-3": "chen2020natrev",
        "10.1364/aop.11.000679": "miller2019",
        "10.1126/science.ade3395": "miller2023",
        "10.1364/oe.24.003329": "miller2016",
        "10.1371/journal.pone.0353606": "rashid2026",
        "10.1371/journal.pone.0280469": "rashid2023",
        "10.1038/s41598-022-24691-8": "rashid2022",
        "10.1109/8.884491": "rozanov2000",
        "10.1109/tap.1971.1139999": "harrington1971",
        "10.1016/0016-0032(50)90006-8": "fano1950",
        "10.1109/tcomm.2020.3001125": "abeywickrama2020",
        "10.1016/j.jcp.2018.10.045": "raissi2019",
        "10.1103/physrevlett.97.167401": "fedotov2006",
    }
    if doi.lower() in special:
        k = special[doi.lower()]
        used.add(k)
        return k
    k = f"{base_lead}{year}"
    if k not in used:
        used.add(k)
        return k
    idx = 2
    while f"{k}_{idx}" in used:
        idx += 1
    k2 = f"{k}_{idx}"
    used.add(k2)
    return k2


# Exact verified overrides for the 11 rows split by '|' inside the source Google Sheet
CONCEPT_OVERRIDES = {
    "C21": {
        "domain": "Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits",
        "title": "Characteristic Mode Analysis (CMA)",
        "priority": "Recommended",
        "bloom": "C4",
        "track": "Track B — Included",
        "module": "Module 4: 6G RIS, Coding, Space-Time & CMA Antennas",
        "why": "Reveals natural resonant current modes of a metasurface antenna *before* adding a feed, turning wideband/CP antenna design into modal engineering.",
        "equation": r"X \mathbf{J}_n = \lambda_n R \mathbf{J}_n,\quad \text{MS}_n = |1 + j\lambda_n|^{-1}",
        "dois": ["10.1109/tap.1971.1139999"],
    },
    "C36": {
        "domain": "Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity",
        "title": "Polarization Conversion Ratio (PCR) & Axial Ratio (AR)",
        "priority": "Core",
        "bloom": "C3",
        "track": "Track B — Included",
        "module": "Module 3: Polarization, Absorbers, Oblique & Rozanov",
        "why": "Standard quantitative metrics measuring cross-polarization conversion efficiency (linear) and circular-polarization purity across bandwidth and incidence angle.",
        "equation": r"\text{PCR} = \frac{|r_{yx}|^2}{|r_{yx}|^2 + |r_{xx}|^2}",
        "dois": ["10.1371/journal.pone.0280469"],
    },
    "C40": {
        "domain": "Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity",
        "title": "Asymmetric Transmission (Reciprocal Polarization Diode)",
        "priority": "Recommended",
        "bloom": "C4",
        "track": "Deferred (Track C)",
        "module": "—",
        "why": "Shows how a passive, reciprocal chiral/anisotropic sheet can transmit forward vs. backward waves differently for a *fixed* polarization—without violating Lorentz reciprocity (L09).",
        "equation": r"\Delta_{\text{lin}} = |t_{xy}|^2 - |t_{yx}|^2 \neq 0",
        "dois": ["10.1103/physrevlett.97.167401", "10.1103/physrevapplied.10.047001"],
    },
    "C43": {
        "domain": "Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering",
        "title": "Free-Standing Thin-Sheet vs. Grounded (PEC-Backed) Absorbers",
        "priority": "Core",
        "bloom": "C3",
        "track": "Track B — Included",
        "module": "Module 3: Polarization, Absorbers, Oblique & Rozanov",
        "why": "Establishes the absorption energy balance with and without a ground plane—directly explaining why a purely electric sheet suspended in air tops out at 50% absorption (L06).",
        "equation": r"A = 1 - |S_{11}|^2 - |S_{21}|^2 \quad (\text{PEC: } T = 0)",
        "dois": ["10.1103/physrevapplied.3.037001"],
    },
    "C49": {
        "domain": "Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering",
        "title": "Multi-Band vs. Continuous Broadband Absorption Budgeting",
        "priority": "Recommended",
        "bloom": "C4",
        "track": "Deferred (Track C)",
        "module": "—",
        "why": "Explains how compact single-layer FR-4 cells achieve 4–6 discrete bands across 2–19 GHz without violating Rozanov's thickness bound (L01).",
        "equation": r"\int_0^\infty \ln\left|\frac{1}{\Gamma(\lambda)}\right|\,d\lambda \le 2\pi^2 \sum_i \mu_{s,i} d_i",
        "dois": ["10.1109/8.884491", "10.1371/journal.pone.0353606"],
    },
    "C50": {
        "domain": "Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering",
        "title": "Chessboard 180° Phase-Cancellation & Coding Diffusion Surfaces",
        "priority": "Core",
        "bloom": "C3",
        "track": "Track B — Included",
        "module": "Module 3: Polarization, Absorbers, Oblique & Rozanov",
        "why": "Reduces monostatic radar cross-section across ultra-wide bands in ultra-thin lossless PCBs by scattering energy away from boresight.",
        "equation": r"\text{RCS}_{\text{red}} = 10\log_{10}\left|\frac{R_1 + R_2}{2}\right|^2",
        "dois": ["10.1038/lsa.2014.99", "10.1016/j.cja.2025.103711"],
    },
    "C65": {
        "domain": "Domain 7: Active, Programmable, Space-Time & 6G RIS Theory",
        "title": "Amplitude–Phase Coupled Reflection Models",
        "priority": "Recommended",
        "bloom": "C4",
        "track": "Deferred (Track C)",
        "module": "—",
        "why": "Replaces naive unit-modulus |Γ| = 1 assumptions with realistic resonant-varactor insertion-loss dip near resonance.",
        "equation": r"\beta(\theta) = (1 - \beta_{\min})\left(\frac{\sin(\theta - \phi) + 1}{2}\right)^\alpha + \beta_{\min}",
        "dois": ["10.1109/tcomm.2020.3001125"],
    },
    "C80": {
        "domain": "Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory",
        "title": "Physics-Informed Neural Networks (PINNs) & Maxwell Residual Losses",
        "priority": "Recommended",
        "bloom": "C5",
        "track": "Track B — Included",
        "module": "Module 5: Solvers, AI/PINN Inverse Design & VNA Test",
        "why": "Reduces full-wave training-data requirements dramatically and enforces physical consistency (passivity, reciprocity, causality) outside training sets.",
        "equation": r"\mathcal{L} = \mathcal{L}_{\text{data}} + \lambda_{\text{PDE}}\|\nabla\times\nabla\times\mathbf{E} - k_0^2\varepsilon_r\mathbf{E}\|^2",
        "dois": ["10.1016/j.jcp.2018.10.045", "10.1364/oe.384875"],
    },
}

LIMIT_OVERRIDES = {
    "L01": {
        "title": "Rozanov Causal Thickness–Bandwidth Limit",
        "track": "Track B — Included",
        "module": "Module 3: Polarization, Absorbers, Oblique & Rozanov",
        "equation": r"\int_0^\infty \ln\left|\frac{1}{\Gamma(\lambda)}\right|\,d\lambda \le 2\pi^2 \sum_i \mu_{s,i} d_i",
        "origin": "Causality, passivity, and analyticity of the reflection coefficient Γ(λ) in the complex wavelength plane.",
        "takeaway": "For a non-magnetic (μₛ = 1) grounded absorber, continuous −10 dB coverage across a wavelength span Δλ requires d_min ≈ |S₁₁,dB|·Δλ / 171.45 (e.g., 6.73 mm across 2.28–18.7 GHz).",
        "workarounds": "Static magnetic loading (up to Snoek's limit L11), selective multi-band budgeting (C49), lossless chessboard RCS scattering (C50), or active non-Foster matching.",
        "dois": ["10.1109/8.884491", "10.1002/adfm.202213818", "10.1016/j.cja.2025.103711", "10.1371/journal.pone.0353606"],
    },
    "L02": {
        "title": "Bode–Fano Broadband Matching Limit",
        "track": "Track B — Included",
        "module": "Module 3: Polarization, Absorbers, Oblique & Rozanov",
        "equation": r"\int_0^\infty \ln\left|\frac{1}{\Gamma(\omega)}\right|\,d\omega \le \frac{\pi}{RC}",
        "origin": "Analyticity & passivity of lossless reciprocal matching networks driving a parallel RC load.",
        "takeaway": "Sets a hard ceiling on the product of reflection depth and fractional bandwidth for any resonant meta-atom matched via a passive lossless network.",
        "workarounds": "Accept higher in-band ripple (Chebyshev response), introduce controlled ohmic damping, or merge staggered coupled resonances.",
        "dois": ["10.1016/0016-0032(50)90006-8", "10.1109/8.884491"],
    },
    "L12": {
        "title": "Local Conservation & Optical-Response Bounds in Absorptive Media",
        "track": "Deferred (Track C)",
        "module": "—",
        "equation": r"\sigma_{\text{abs/ext}} \le \frac{\omega}{c} V \frac{|\chi|^2}{\operatorname{Im}\chi}",
        "origin": "Poynting's theorem and quadratic local conservation laws (QCQP) over material susceptibility χ(ω).",
        "takeaway": "Establishes shape-independent upper bounds on scattering, absorption, Purcell enhancement, and near-field coupling given only material permittivity χ(ω) and bounding volume V.",
        "workarounds": "Choose higher |χ|²/Im(χ) plasmonic/dielectric materials, expand bounding volume V, or operate near low-loss dielectric resonances.",
        "dois": ["10.1364/oe.24.003329"],
    },
}

# Seed domain-level cross-links so the Concept Map & Infoboxes are rich on day 1
DOMAIN_LIMITS = {
    1: ["L03", "L06", "L13"],
    2: ["L03", "L04", "L13"],
    3: ["L04", "L05", "L07", "L08"],
    4: ["L09"],
    5: ["L01", "L02", "L06", "L11"],
    6: ["L07", "L08", "L12", "L13"],
    7: ["L09", "L10", "L14"],
    8: ["L14", "L15"],
}

DOMAIN_PREREQS = {
    1: ["C01"],
    2: ["C02", "C04"],
    3: ["C04", "C05"],
    4: ["C05"],
    5: ["C02", "C10"],
    6: ["C04", "C08"],
    7: ["C02", "C22"],
    8: ["C04", "C07"],
}

LIMIT_LINKS = {
    "L01": ["C43", "C44", "C46", "C49", "C50"],
    "L02": ["C19", "C44", "C46"],
    "L03": ["C07", "C12", "C15", "C21"],
    "L04": ["C07", "C23", "C25"],
    "L05": ["C04", "C06", "C25", "C26"],
    "L06": ["C01", "C02", "C43"],
    "L07": ["C32", "C52", "C53"],
    "L08": ["C08", "C56", "C57"],
    "L09": ["C05", "C40", "C68"],
    "L10": ["C66", "C67"],
    "L11": ["C45", "C46", "C49"],
    "L12": ["C12", "C17", "C54"],
    "L13": ["C18", "C54"],
    "L14": ["C66", "C72"],
    "L15": ["C79", "C80", "C82", "C83", "C84"],
}


def main():
    if not XLSX_PATH.exists():
        print(f"ERROR: {XLSX_PATH} missing", file=sys.stderr)
        sys.exit(1)

    with open(CROSSREF_PATH) as f:
        cr_cache = json.load(f)

    # Build deduplicated references.json
    doi_to_key = {}
    refs_json = {}
    used_keys = set()

    for doi, info in sorted(cr_cache.items()):
        if "error" in info:
            continue
        key = make_ref_key(info["lead"], info["year"], doi, used_keys)
        doi_to_key[doi.lower()] = key
        parts = [info["authors"]]
        if info["title"]:
            parts.append(f'"{info["title"]}"')
        jstr = info["journal"]
        if info["volume"]:
            jstr += f", vol. {info['volume']}"
        if info["page"]:
            jstr += f", pp. {info['page']}"
        if info["year"]:
            jstr += f", {info['year']}"
        parts.append(jstr.strip(", ") + ".")
        refs_json[key] = {
            "citation": ", ".join(p for p in parts if p).replace("., ", ". "),
            "authors": info["authors"],
            "year": info["year"],
            "doi": doi,
            "url": f"https://doi.org/{doi}",
        }

    # Check if any DOI from sheet is missing from cr_cache
    wb = read_xlsx(XLSX_PATH)
    concepts_rows = wb["Concepts (C01-C84)"][1:]
    limits_rows = wb["Physical Limits (L01-L15)"][1:]

    CONCEPTS_DIR.mkdir(parents=True, exist_ok=True)
    LIMITS_DIR.mkdir(parents=True, exist_ok=True)

    # Preserve existing complete files unless --force
    existing_complete = set()
    for d in (CONCEPTS_DIR, LIMITS_DIR):
        for p in d.glob("*.md"):
            txt = p.read_text(encoding="utf-8")
            if re.search(r"status:\s*'complete'", txt) and not FORCE:
                m = re.search(r"id:\s*'([A-Z]\d+)'", txt)
                if m:
                    existing_complete.add(m.group(1))

    def resolve_dois(raw_list):
        keys = []
        for raw in raw_list:
            d = raw.strip().rstrip(".").lower()
            if d in doi_to_key:
                k = doi_to_key[d]
                if k not in keys:
                    keys.append(k)
        return keys

    def extract_dois_from_text(text: str):
        return re.findall(r"doi\.org/([^\s)\];,]+)", text or "", re.I)

    # Track domain members for tidy sibling cross-links
    created_concepts = 0
    created_limits = 0
    missing_dois = set()

    for r in concepts_rows:
        cid = r[0].strip()
        if cid in existing_complete:
            continue
        if cid in CONCEPT_OVERRIDES:
            ov = CONCEPT_OVERRIDES[cid]
            domain = ov["domain"]
            title = clean_title(ov["title"])
            priority = ov["priority"]
            bloom = ov["bloom"]
            track = ov["track"]
            module = ov["module"]
            why = ov["why"]
            raw_eq = ov["equation"]
            raw_dois = ov["dois"]
            notes = ""
        else:
            domain = r[1].strip()
            title = clean_title(r[2].strip())
            priority = r[3].strip()
            bloom = r[4].strip()
            track = r[5].strip()
            module = r[6].strip() if len(r) > 6 else "—"
            why = r[7].strip() if len(r) > 7 else ""
            raw_eq = r[8].strip() if len(r) > 8 else ""
            ref_cell = r[9].strip() if len(r) > 9 else ""
            notes = r[10].strip() if len(r) > 10 else ""
            raw_dois = extract_dois_from_text(ref_cell)

        for d in raw_dois:
            dl = d.strip().rstrip(".").lower()
            if dl not in doi_to_key:
                # Try snoek parenthesis quirk
                if "0031-8914(48" in dl:
                    raw_dois = ["10.1016/0031-8914(48)90038-x"]
                else:
                    missing_dois.add(dl)

        ref_keys = resolve_dois(raw_dois)
        eq_clean = clean_equation_for_katex(raw_eq) if looks_like_latex(raw_eq) else ""
        d_idx = int(re.match(r"Domain\s+(\d+):", domain).group(1))
        slug = slugify(title)
        fname = f"{cid.lower()}-{slug}.md"

        prereqs = [p for p in DOMAIN_PREREQS.get(d_idx, []) if p != cid]
        rel_limits = DOMAIN_LIMITS.get(d_idx, [])
        rel_concepts = []
        if d_idx == 1 and cid != "C04":
            rel_concepts.append("C04")
        if d_idx == 5 and cid != "C43":
            rel_concepts.append("C43")
        if d_idx == 7 and cid != "C66":
            rel_concepts.append("C66")

        summary_plain = re.sub(r"\*([^*]+)\*", r"\1", why).replace("\n", " ").strip()
        summary_plain = re.sub(r"\$([^$]+)\$", r"\1", summary_plain)

        body_lines = [
            "## Lead Definition",
            "",
            f"{why}" + (f" {''.join(f'[@{k}]' for k in ref_keys[:1])}" if ref_keys else ""),
            "",
            "## Core Formalism",
            "",
        ]
        if eq_clean:
            body_lines += ["$$", eq_clean, "$$", ""]
            if raw_eq != eq_clean and "*(" in raw_eq:
                note_match = re.findall(r"\*\(([^)]+)\)\*", raw_eq)
                if note_match:
                    body_lines += [f"*Context note:* {'; '.join(note_match)}.", ""]
        else:
            body_lines += [f"{raw_eq}", ""]

        body_lines += [
            "## Why a Metasurface Designer Needs This",
            "",
            f"{why}",
            "",
        ]
        if notes:
            body_lines += [f"> [!NOTE] Instructor Note\n> {notes}", ""]

        body_lines += [
            "## Governing Physical Limits & Cross-Links",
            "",
            "In practical metasurface synthesis, this concept operates inside the bounds of "
            + ", ".join(f"[[{lid}]]" for lid in rel_limits)
            + ".",
            "",
            "## Planned Full Expansion",
            "",
            "- Physical intuition and mechanism with a custom SVG schematic.",
            "- Complete step-by-step mathematical derivation under the $e^{+j\\omega t}$ convention and symbol table.",
            "- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).",
            "- Worked numerical example and literature citations.",
            "",
            "## Revision History",
            "",
            "| Date | Change Summary |",
            "| :--- | :--- |",
            "| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |",
        ]

        frontmatter = "\n".join([
            "---",
            f"id: {yaml_sq(cid)}",
            "type: 'concept'",
            f"slug: {yaml_sq(slug)}",
            f"title: {yaml_sq(title)}",
            f"short_title: {yaml_sq(title if len(title) <= 44 else title[:41].rsplit(' ', 1)[0] + '…')}",
            f"domain: {yaml_sq(domain)}",
            f"priority: {yaml_sq(priority)}",
            f"bloom_level: {yaml_sq(bloom)}",
            f"track: {yaml_sq(track)}",
            f"module: {yaml_sq(module)}",
            "status: 'baseline'",
            "last_updated: '2026-12-23'",
            f"summary: {yaml_sq(summary_plain)}",
            f"core_equation: {yaml_sq(eq_clean)}",
            f"prerequisites: {yaml_list(prereqs)}",
            f"related_concepts: {yaml_list(rel_concepts)}",
            f"related_limits: {yaml_list(rel_limits)}",
            "metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']",
            "blog_links: []",
            f"references: {yaml_list(ref_keys)}",
            "aliases: []",
            "---",
            "",
        ])

        (CONCEPTS_DIR / fname).write_text(frontmatter + "\n".join(body_lines) + "\n", encoding="utf-8")
        created_concepts += 1

    for r in limits_rows:
        lid = r[0].strip()
        if lid in existing_complete:
            continue
        if lid in LIMIT_OVERRIDES:
            ov = LIMIT_OVERRIDES[lid]
            title = clean_title(ov["title"])
            track = ov["track"]
            module = ov["module"]
            raw_eq = ov["equation"]
            origin = ov["origin"]
            takeaway = ov["takeaway"]
            workarounds = ov["workarounds"]
            raw_dois = ov["dois"]
        else:
            title = clean_title(r[1].strip())
            track = r[2].strip()
            module = r[3].strip() if len(r) > 3 else "—"
            raw_eq = r[4].strip() if len(r) > 4 else ""
            origin = r[5].strip() if len(r) > 5 else ""
            takeaway = r[6].strip() if len(r) > 6 else ""
            workarounds = r[7].strip() if len(r) > 7 else ""
            ref_cell = r[8].strip() if len(r) > 8 else ""
            raw_dois = extract_dois_from_text(ref_cell)
            fixed_dois = []
            for d in raw_dois:
                if "0031-8914(48" in d:
                    fixed_dois.append("10.1016/0031-8914(48)90038-x")
                else:
                    fixed_dois.append(d)
            raw_dois = fixed_dois

        for d in raw_dois:
            dl = d.strip().rstrip(".").lower()
            if dl not in doi_to_key:
                missing_dois.add(dl)

        ref_keys = resolve_dois(raw_dois)
        eq_clean = clean_equation_for_katex(raw_eq)
        slug = slugify(title)
        fname = f"{lid.lower()}-{slug}.md"

        rel_concepts = LIMIT_LINKS.get(lid, [])
        summary_plain = re.sub(r"\*([^*]+)\*", r"\1", takeaway).replace("\n", " ").strip()
        summary_plain = re.sub(r"\$([^$]+)\$", r"\1", summary_plain)

        body_lines = [
            "## Exact Bound / Law",
            "",
        ]
        if eq_clean:
            body_lines += ["$$", eq_clean, "$$", ""]
        if ref_keys:
            body_lines += [f"Canonical formulation established in {''.join(f'[@{k}]' for k in ref_keys[:2])}.", ""]

        body_lines += [
            "## Physical Origin",
            "",
            origin,
            "",
            "## Quantitative Audit Takeaway",
            "",
            takeaway,
            "",
            "## Legitimate Workarounds",
            "",
            workarounds,
            "",
            "## Planned Full Expansion",
            "",
            "- Formal proof sketch / causal or Poynting-flux derivation.",
            "- Multi-band quantitative audit table and custom SVG trade-off plot.",
            "- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.",
            "",
            "## Revision History",
            "",
            "| Date | Change Summary |",
            "| :--- | :--- |",
            "| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |",
        ]

        frontmatter = "\n".join([
            "---",
            f"id: {yaml_sq(lid)}",
            "type: 'limit'",
            f"slug: {yaml_sq(slug)}",
            f"title: {yaml_sq(title)}",
            f"short_title: {yaml_sq(title if len(title) <= 44 else title[:41].rsplit(' ', 1)[0] + '…')}",
            "domain: 'Fundamental Physical Limits'",
            "priority: 'Limit'",
            f"track: {yaml_sq(track)}",
            f"module: {yaml_sq(module)}",
            "status: 'baseline'",
            "last_updated: '2026-12-23'",
            f"summary: {yaml_sq(summary_plain)}",
            f"core_equation: {yaml_sq(eq_clean)}",
            "prerequisites: ['C01']",
            f"related_concepts: {yaml_list(rel_concepts)}",
            "related_limits: []",
            "metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']",
            "blog_links: []",
            f"references: {yaml_list(ref_keys)}",
            "aliases: []",
            "---",
            "",
        ])

        (LIMITS_DIR / fname).write_text(frontmatter + "\n".join(body_lines) + "\n", encoding="utf-8")
        created_limits += 1

    REFS_PATH.write_text(json.dumps(refs_json, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Bootstrapped {created_concepts} concepts, {created_limits} limits, {len(refs_json)} references.")
    if missing_dois:
        print(f"WARNING: Unresolved DOIs: {sorted(missing_dois)}")


if __name__ == "__main__":
    main()
