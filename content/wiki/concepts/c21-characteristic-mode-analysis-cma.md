---
id: 'C21'
type: 'concept'
slug: 'characteristic-mode-analysis-cma'
title: 'Characteristic Mode Analysis (CMA)'
short_title: 'Characteristic Mode Analysis (CMA)'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Decomposes the MoM impedance operator into feed-independent orthogonal surface-current eigenmodes (X J_n = λ_n R J_n), guiding systematic wideband (>30% FBW) and circularly polarized low-profile metasurface antenna design.'
core_equation: '\mathbf{X}\mathbf{J}_n = \lambda_n \mathbf{R}\mathbf{J}_n, \qquad \mathrm{MS}_n = \frac{1}{|1 + j\lambda_n|}'
prerequisites: ['C02', 'C04']
related_concepts: ['C59', 'C73']
related_limits: ['L03', 'L04', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?tab=lab4']
blog_links: []
references: ['harrington1971', 'yang2025ojap', 'chen2018nn', 'alibakhshikenari2020']
aliases: ['CMA', 'Characteristic Modes', 'Modal Significance', 'Characteristic Angle', 'Metasurface Antenna']
---

## Lead Definition

**Characteristic Mode Analysis (CMA)** (formulated by Harrington and Mautz [@harrington1971]) decomposes the Method-of-Moments (MoM, [[C73]]) impedance operator $\mathbf{Z} = \mathbf{R} + j\mathbf{X}$ of any conducting metasurface radiator into a complete set of **real, feed-independent, orthogonal surface-current eigenmodes $\mathbf{J}_n$** satisfying the generalized eigenvalue problem **$\mathbf{X}\mathbf{J}_n = \lambda_n\mathbf{R}\mathbf{J}_n$** [@harrington1971; @yang2025ojap]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Instead of blindly sweeping feed positions inside a full-wave solver, antenna engineers inspect each mode's **Modal Significance ($\mathrm{MS}_n$)** and **Characteristic Angle ($\beta_n$)** *before placing a feed*—turning low-profile ($h < 0.08\,\lambda_0$) wideband ($>30\%$ FBW) and circularly polarized metasurface antennas into systematic modal engineering [@yang2025ojap]!

## Physical Intuition & Mechanism

- **Eigenvalue $\lambda_n$ measures reactive energy:** Because $\mathbf{R}$ governs radiated power and $\mathbf{X}$ governs stored reactive power, $\lambda_n = 0$ means exact **radiation resonance** ($W_m = W_e$, $\mathrm{MS}_n = 1.0$). Positive $\lambda_n > 0$ marks an *inductive* mode (magnetic energy dominates); negative $\lambda_n < 0$ marks a *capacitive* mode (electric energy dominates).
- **Modal orthogonality guarantees clean patterns:** Characteristic modes radiate orthogonally in the far field—so combining two orthogonal modes ($\mathbf{J}_1 \perp \mathbf{J}_2$) with $\mathrm{MS}_1 \approx \mathrm{MS}_2 \ge 0.707$ and characteristic angle split **$\Delta\beta = |\beta_1 - \beta_2| \approx 90^\circ$** directly yields **broadband circular polarization**!
- **Feed-placement recipe:** Total induced current is $\mathbf{J}_{\text{total}} = \sum_n \frac{V_n^i}{1 + j\lambda_n}\mathbf{J}_n$. To excite a mode strongly, place a slot or probe feed where $|\mathbf{J}_n|$ is *maximum*; to suppress an unwanted cross-pol or MIMO-coupling mode ([[C59]]), cut a slot perpendicular to $\mathbf{J}_n$ or feed at its current null!

![Two-panel schematic of Characteristic Mode Analysis (C21). Left: orthogonal fundamental eigenmodes J₁ (TM₁₀) and J₂ (TM₀₁) of a 4×4 patch metasurface radiator with Harrington–Mautz equations MS_n and β_n. Right: exact dual-mode Modal Significance curves MS_n(f) for merged modes at 5.1 GHz and 5.9 GHz showing MS ≥ 0.707 across 4.68–6.32 GHz (29.8% FBW).](diagrams/c21-characteristic-mode-analysis-cma.svg)

## Mathematical Formulation

### 1. Generalized Eigenproblem & Modal Metrics [@harrington1971]
Splitting the symmetric MoM operator $\mathbf{Z} = \mathbf{R} + j\mathbf{X}$ yields real orthogonal currents $\mathbf{J}_n$ obeying $\langle\mathbf{J}_m, \mathbf{R}\mathbf{J}_n\rangle = \delta_{mn}$:

$$
\mathbf{X}\mathbf{J}_n = \lambda_n \mathbf{R}\mathbf{J}_n, \qquad
\mathbf{J}_{\text{total}} = \sum_{n=1}^{\infty} \frac{\langle\mathbf{J}_n, \mathbf{E}^i\rangle}{1 + j\lambda_n}\,\mathbf{J}_n
$$

Two universal design metrics follow immediately:

$$
\mathrm{MS}_n = \frac{1}{|1 + j\lambda_n|} = \frac{1}{\sqrt{1 + \lambda_n^2}} \in [0, 1], \qquad
\beta_n = 180^\circ - \arctan(\lambda_n)
$$

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\lambda_n$ | Characteristic eigenvalue | — | $\lambda_n = 0$ at resonance; $>0$ ind., $<0$ cap. |
| $\mathrm{MS}_n$ | Modal significance | — | $\ge 0.707$ ($|\lambda_n| \le 1$) defines usable BW |
| $\beta_n$ | Characteristic angle | deg | $180^\circ$ at resonance; $\Delta\beta = 90^\circ$ yields CP |
| $\mathbf{J}_n$ | Eigenmode surface current | $\text{A/m}$ | Real orthogonal currents (far-field orthogonal) |

## Regime of Validity & Physical Limits

- **Lossless-PEC formulation:** Classical CMA assumes lossless conductors and lossless homogeneous/layered dielectrics so $\mathbf{R}$ is real symmetric positive-definite; lossy substrates require careful dielectric-loss exclusion or modified energy-based formulations [@yang2025ojap].
- **Chu–Wheeler bandwidth bound ([[L03]]):** Merging two modes widens impedance bandwidth inside a fixed footprint without breaking Chu's fundamental single-volume $Q$-bound!
- **Modal tracking artifacts:** Frequency sweeps can experience *eigenvalue crossing/swapping* between closely spaced modes—verify mode identity via far-field/current correlation rather than raw solver index!

## Design Guidelines & Engineering Trade-offs

| Eigenvalue $\lambda_n$ | Modal Significance $\mathrm{MS}_n$ | Char. Angle $\beta_n$ | Physical Status |
| :---: | :---: | :---: | :--- |
| **$0.0$** | **$1.000$** | **$180.0^\circ$** | Exact radiation resonance |
| **$0.5$** | $0.894$ | $153.4^\circ$ | Strongly radiating (inductive) |
| **$1.0$** | **$0.707$** | **$135.0^\circ$** | Half-power modal BW edge |
| **$2.0$** | $0.447$ | $116.6^\circ$ | Weakly excited |
| **$5.0$** | $0.196$ | $101.3^\circ$ | Effectively dark / reactive |

## Worked Example: Dual-Mode Wideband $4\times 4$ Patch Metasurface Antenna

A low-profile ($h < 0.08\,\lambda_0$) $4\times 4$ metallic patch metasurface exhibits two orthogonal modes tracked by CMA with half-bandwidth $\delta f = 0.42\;\text{GHz}$ centered at $f_1 = 5.10\;\text{GHz}$ and $f_2 = 5.90\;\text{GHz}$:

1. Each mode stays above $\mathrm{MS}_n \ge 0.707$ ($|\lambda_n| \le 1$) across $f_n \pm 0.42\;\text{GHz}$: Mode 1 spans $4.68\text{–}5.52\;\text{GHz}$ and Mode 2 spans $5.48\text{–}6.32\;\text{GHz}$.
2. Because the two bands overlap cleanly near $5.50\;\text{GHz}$ ($\mathrm{MS}_1 = \mathrm{MS}_2 = 0.724$), a single slot feed placed at the shared central current maximum excites both modes simultaneously—producing a merged bandwidth of **$4.68\text{–}6.32\;\text{GHz}$ ($29.8\%$ FBW)** on an ultra-thin PCB [@yang2025ojap]!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with Harrington–Mautz eigenproblem, MS/β metrics, feed-placement rule, custom two-panel SVG schematic, verified citations (`harrington1971`, `yang2025ojap`, `chen2018nn`, `alibakhshikenari2020`), and 5.5 GHz dual-mode worked example. |
