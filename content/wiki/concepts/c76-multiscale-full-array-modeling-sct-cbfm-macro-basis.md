---
id: 'C76'
type: 'concept'
slug: 'multiscale-full-array-modeling-sct-cbfm-macro-basis'
title: 'Multiscale Full-Array Modeling (SCT, CBFM, Macro-Basis Functions)'
short_title: 'Multiscale Full-Array Modeling (SCT,…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Recommended'
bloom_level: 'C5'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Compresses each meta-atom into a few precomputed macro-basis functions or surface-equivalence sources so large finite non-uniform arrays solve on a single workstation with full mutual coupling.'
core_equation: '\mathbf{Z}_{\text{red}} = \mathbf{J}_{\text{MBF}}^T\,\mathbf{Z}\,\mathbf{J}_{\text{MBF}}, \qquad N_{\text{red}} \ll N_{\text{raw}}'
prerequisites: ['C04', 'C07']
related_concepts: ['C73', 'C74', 'C83']
related_limits: ['L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['sun2019', 'harrington1971', 'brongersma2025']
aliases: ['CBFM', 'Characteristic Basis Function Method', 'Macro-Basis Functions', 'MBF', 'Synthetic Functions', 'SCT', 'Surface Equivalence Domain Decomposition']
---

## Lead Definition

**Multiscale full-array modeling**—encompassing the **Characteristic Basis Function Method (CBFM)**, **Macro-Basis Functions (MBFs)**, **Surface Current / Equivalence-Principle Domain Decomposition (SCT / EPDA)**, and **multilevel fast multipole acceleration (MLFMM)**—replaces hundreds of fine mesh unknowns inside each individual meta-atom with a handful ($2\text{–}6$) of precomputed domain-level basis modes, bridging the accuracy–runtime chasm between fast infinite-array **Local Periodicity Approximation (LPA)** and prohibitively expensive brute-force full-panel 3D FEM/FDTD [@sun2019; @brongersma2025]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

## Physical Intuition & Mechanism

- **Why both extremes break on real hardware:**
  - **Brute-force full-panel FEM/FDTD** captures every edge truncation and neighbor coupling exactly, but a $50\times 50$ non-uniform metasurface panel reaches $10^7\text{–}10^9$ volumetric unknowns—exhausting RAM and taking days per design iteration ([[C73]]).
  - **Unit-cell LPA** finishes in seconds, yet assumes every cell sits inside an *infinite identical array* ([[C74]]). It breaks down sharply at panel rims, steep phase gradients ($>45^\circ$), and sparse or resonant aperiodic panels ([[C83]]) [@brongersma2025].
- **The domain-decomposition shortcut:** Fine sub-wavelength copper or silicon details inside a meta-atom support only a few dominant resonant current patterns (analogous to Characteristic Modes, [[C21]] [@harrington1971]). Solving each cell *once* inside a small local neighborhood (primary + secondary coupled modes) yields a tiny macro-basis matrix $\mathbf{J}_{\text{MBF}}$ that captures genuine inter-cell mutual coupling and finite-edge truncation across thousands of elements on a single workstation [@sun2019]!

![Two-panel schematic of Multiscale Full-Array Modeling (C76). Left: comparison stack contrasting Brute-Force 3D FEM/FDTD (exact but days/cluster), Local Periodicity Approximation (fast but fails at edges and steep gradients), and CBFM/MBF/SCT Domain Decomposition (100x smaller matrix on 1 workstation). Right: 50x50 array compression bar chart comparing raw MoM (1,250,000 unknowns, 12.5 TB complex64 RAM) versus CBFM/MBF (4 modes/cell = 10,000 unknowns, 0.8 GB complex64 RAM, a 15,625x RAM reduction) with reduced system equation Z_red = J_MBF^T Z J_MBF.](diagrams/c76-multiscale-full-array-modeling-sct-cbfm-macro-basis.svg)

## Mathematical Formulation

### 1. Galerkin Projection onto Macro-Basis Functions

Consider a Method-of-Moments (MoM) full-array impedance equation $\mathbf{Z}\mathbf{I} = \mathbf{V}$ with $N = \sum_{b=1}^{B} N_b$ fine RWG basis functions partitioned across $B$ meta-atom blocks. For each block $b$, solving local isolated/extended problems yields $M_b \ll N_b$ orthonormalized macro-basis current vectors collected in $\mathbf{J}_b \in \mathbb{C}^{N_b \times M_b}$:

$$
\mathbf{I} \approx \mathbf{J}_{\text{MBF}}\,\mathbf{c}, \qquad \mathbf{J}_{\text{MBF}} = \operatorname{blkdiag}(\mathbf{J}_1, \mathbf{J}_2, \dots, \mathbf{J}_B)
$$

Substituting into $\mathbf{Z}\mathbf{I} = \mathbf{V}$ and left-multiplying by $\mathbf{J}_{\text{MBF}}^T$ (symmetric Galerkin testing under reciprocity) produces the compressed macro-system:

$$
\mathbf{Z}_{\text{red}}\,\mathbf{c} = \mathbf{V}_{\text{red}}, \qquad \mathbf{Z}_{\text{red}} = \mathbf{J}_{\text{MBF}}^T\,\mathbf{Z}\,\mathbf{J}_{\text{MBF}}, \qquad \mathbf{V}_{\text{red}} = \mathbf{J}_{\text{MBF}}^T\,\mathbf{V}
$$

The reduced dimension $N_{\text{red}} = \sum_b M_b$ shrinks by a compression factor $r = N / N_{\text{red}} \sim 50\text{–}150\times$, shrinking dense matrix storage by $r^2$ and direct LU solve cost ($\mathcal{O}(N^3)$) by $r^3$!

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{Z}$ | Fine MoM impedance matrix | $\Omega$ | $N \times N$ operator across all RWG edges |
| $\mathbf{J}_b$ | Macro-basis matrix for block $b$ | $1$ | $M_b$ SVD-orthonormalized primary + secondary modes |
| $\mathbf{c}$ | Macro-mode expansion weights | $\text{A}$ | Solved in the reduced $N_{\text{red}} \times N_{\text{red}}$ system |
| $r = N/N_{\text{red}}$ | Unknown compression ratio | $1$ | Typically $50\text{–}150\times$ for patch/meta-atom arrays |

## Regime of Validity & Physical Limits

- **When LPA suffices vs. when MBF/SCT is required:** For slowly varying phase gradients ($\Delta\Phi < 30^\circ$/cell) on large uniform-period panels ($D > 15\lambda_0$), LPA agrees within $\sim 0.5\text{–}1\;\text{dB}$. Steep beam-deflection gradients ($>45^\circ$), near-field feeds, multi-state coded panels, or compact finite arrays ([[C83]]) require multiscale full-array verification [@sun2019; @brongersma2025].
- **SVD threshold & accuracy control:** Discarding secondary modes below a singular-value threshold $\sigma_{\text{SVD}} / \sigma_{\max} \sim 10^{-3}$ preserves $<1\%$ surface-current error while eliminating redundant degrees of freedom.
- **Computational scaling ([[L14]], [[L15]]):** Even with CBFM, a *dense* $\mathbf{Z}_{\text{red}}$ still scales as $\mathcal{O}(B^2)$ for very large optical metalenses ($D > 1000\lambda_0$), motivating hybridization with **Adaptive Cross Approximation (ACA)**, **MLFMM**, or overlapping-domain Schwarz methods [@brongersma2025].
- **Lossy substrate & dielectric bodies:** Pure metallic RWG CBFM extends naturally to finite dielectrics via PMCHWT/EFIE-MFIE surface equivalence (SCT), assigning equivalent electric ($\mathbf{J}_s$) and magnetic ($\mathbf{M}_s$) macro-currents on each unit-cell enclosing Huygens box.

## Design Guidelines & Engineering Trade-offs

| Solver Strategy | Typical Array Size | Mutual Coupling | Edge Truncation | Memory / Runtime |
| :--- | :--- | :---: | :---: | :--- |
| **LPA (Unit Cell)** | Any (assumes $\infty$) | Identical neighbors only | Ignored | Minimal (seconds) |
| **CBFM / MBF + ACA** | $20\times 20$ to $100\times 100$ | **Full aperiodic** | **Exact** | Workstation ($0.5\text{–}16\;\text{GB}$, mins) |
| **Brute-Force FEM / FDTD** | $\le 15\times 15$ (typical) | Exact | Exact | HPC cluster (tens–hundreds of GB, hours–days) |

## Worked Example: Memory Compression for a $50\times 50$ Reconfigurable Panel

Consider a $50\times 50$ coding reflectarray ($B = 2{,}500$ distinct meta-atoms), each requiring $N_b = 500$ fine RWG mesh unknowns in standard MoM:

1. **Raw dense MoM system:** $N = 2{,}500 \times 500 = \mathbf{1{,}250{,}000}$ unknowns. Storing $\mathbf{Z}$ densely requires:
   - Single precision (`complex64`, $8\;\text{B}$/entry): $(1.25\times 10^6)^2 \times 8\;\text{B} = \mathbf{12.5\;\text{TB}}$ RAM.
   - Double precision (`complex128`, $16\;\text{B}$/entry): $\mathbf{25.0\;\text{TB}}$ RAM.
2. **CBFM / MBF compression ($M_b = 4$ modes/cell):** $N_{\text{red}} = 2{,}500 \times 4 = \mathbf{10{,}000}$ unknowns—a compression ratio of $r = 125\times$.
3. **Reduced dense storage & solve speedup:**
   - Memory drops by $r^2 = 125^2 = \mathbf{15{,}625\times}$: **$0.80\;\text{GB}$** (`complex64`) or **$1.60\;\text{GB}$** (`complex128`)—fitting effortlessly in a standard laptop GPU or CPU RAM!
   - Direct LU factorization cost ($\propto N^3$) drops by a factor of $125^3 \approx \mathbf{1.95\times 10^6\times}$ (excluding the parallelizable one-time block-fill and ACA compression step) [@sun2019]!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with Galerkin CBFM/MBF projection, custom two-panel SVG schematic, verified citations (`sun2019`, `harrington1971`, `brongersma2025`), and 50×50 array RAM/FLOP compression worked example. |
