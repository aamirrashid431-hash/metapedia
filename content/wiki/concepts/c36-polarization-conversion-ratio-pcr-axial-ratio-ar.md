---
id: 'C36'
type: 'concept'
slug: 'polarization-conversion-ratio-pcr-axial-ratio-ar'
title: 'Polarization Conversion Ratio (PCR) & Axial Ratio (AR)'
short_title: 'Polarization Conversion Ratio (PCR) &…'
domain: 'Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Defines the standard quantitative figures of merit for linear cross-polarization conversion (PCR, warning against hiding loss!) and circular-polarization purity (Axial Ratio AR ≤ 3 dB) across bandwidth and angle.'
core_equation: '\text{PCR} = \frac{|r_{yx}|^2}{|r_{yx}|^2 + |r_{xx}|^2}, \qquad \text{AR}_{\text{dB}} = 20\log_{10}\!\left(\frac{E_{\text{maj}}}{E_{\text{min}}}\right)'
prerequisites: ['C05', 'C34']
related_concepts: ['C24', 'C25', 'C35', 'C37']
related_limits: ['L09', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['rashid2023', 'grady2013', 'menzel2010', 'glybovski2016']
aliases: ['PCR', 'Axial Ratio', 'AR', 'Polarization Conversion Ratio', '3 dB AR Bandwidth', 'Cross-Pol Efficiency']
---

## Lead Definition

**Polarization Conversion Ratio (PCR)** and **Axial Ratio (AR)** are the two canonical engineering figures of merit evaluating how cleanly a metasurface polarization converter reshapes an incident wave's polarization state across frequency and oblique incidence [@rashid2023; @grady2013]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

- **Polarization Conversion Ratio (PCR):** Measures the *relative* fraction of outgoing (reflected or transmitted) power residing in the **orthogonal linear polarization** rather than the co-polarized channel ($\text{PCR} \ge 90\%$ is the standard benchmark for linear-to-linear half-wave converters [@rashid2023]).
- **Axial Ratio (AR):** Measures the **major-to-minor axis ratio** of the outgoing polarization ellipse ($0\;\text{dB}$ for pure circular polarization, $\le 3\;\text{dB}$ defining the standard usable CP bandwidth, and $\infty$ for pure linear polarization).

## Physical Intuition & Mechanism

Consider an incident $\hat{x}$-polarized wave striking a $45^\circ$-rotated anisotropic reflector with equal eigen-axis magnitudes ($|r_{uu}| = |r_{vv}|$) and relative phase difference $\Delta\phi = \angle r_{uu} - \angle r_{vv}$:

- **$\Delta\phi = 0^\circ$:** Returns unchanged $\hat{x}$-polarized ($\text{PCR} = 0\%$, $\text{AR} = \infty$).
- **$\Delta\phi = 90^\circ$:** Equal quadrature $x$ and $y$ components sweep a perfect circle (**quarter-wave plate**: $\text{PCR} = 50\%$, $\text{AR} = \mathbf{0\;\text{dB}}$!).
- **$\Delta\phi = 180^\circ$:** Flips cleanly to $\hat{y}$-polarized (**half-wave plate**: $\text{PCR} = \mathbf{100\%}$, $\text{AR} = \infty$!).

> [!WARNING] Classic Paper-Review Red Flag — PCR Masks Loss!
> Notice the denominator of $\text{PCR}$ is **$|r_{yx}|^2 + |r_{xx}|^2$**, *not* $1$! A heavily lossy FR-4 metasurface that absorbs $96\%$ of incident energy and reflects $|r_{yx}| = 0.20, |r_{xx}| = 0.01$ reports a glowing **$\text{PCR} = 99.8\%$** while delivering only **$4\%$ actual power conversion efficiency**! Always audit **absolute power efficiency** $\eta_{\text{cross}} = |r_{yx}|^2$ (or insertion loss in dB) alongside PCR!

![Two-panel schematic of Polarization Conversion Ratio (PCR) & Axial Ratio (AR) (C36). Left: polarization ellipse showing major (a) and minor (b) axes, dB purity benchmarks (0 dB pure CP, ≤ 3 dB CP band, ∞ pure LP), and the critical audit warning box distinguishing PCR from true efficiency |r_yx|². Right: exact curves of PCR = sin²(Δφ/2) and Axial Ratio (dB) vs. eigen-axis phase difference Δφ (0°–180°), marking the 3 dB CP window (90° ± 19.4°) and PCR ≥ 90% half-wave band (Δφ ≥ 143°).](diagrams/c36-polarization-conversion-ratio-pcr-axial-ratio-ar.svg)

## Mathematical Formulation

### 1. Linear PCR, Absolute Efficiency & Energy-Loss Decomposition
For an $\hat{x}$-polarized wave incident on a reflective metasurface with Jones entries $(r_{xx}, r_{yx})$ ([[C34]]):

$$
\text{PCR} = \frac{|r_{yx}|^2}{|r_{yx}|^2 + |r_{xx}|^2}, \qquad
\eta_{\text{cross}} = |r_{yx}|^2 = \text{PCR}\cdot(1 - A)
$$

where $A = 1 - |r_{yx}|^2 - |r_{xx}|^2$ is ohmic/dielectric absorption loss (assuming no higher-order [[L04]] grating lobes). For a *lossless* equal-magnitude diagonal converter ($|r_{uu}| = |r_{vv}| = 1$, $\Delta\phi = \angle r_{uu} - \angle r_{vv}$):

$$
r_{xx} = \frac{r_{uu} + r_{vv}}{2}, \qquad r_{yx} = \frac{r_{uu} - r_{vv}}{2} \;\Longrightarrow\; \text{PCR} = \sin^2\!\left(\frac{\Delta\phi}{2}\right)
$$

(Replace $r$ with $t$ for transmissive converters; recall a single ultrathin electric sheet caps $|t_{yx}|^2 \le 25\%$ per [[C24]]!)

### 2. Exact Axial Ratio from Jones or Stokes Parameters
Defining complex polarization ratio $\rho = r_{yx}/r_{xx}$ and Stokes parameters $S_0 = |r_{xx}|^2 + |r_{yx}|^2$, $S_3 = 2\operatorname{Im}(r_{xx}^* r_{yx})$ ([[C35]]), ellipticity angle $\chi$ and Axial Ratio follow identically:

$$
\sin(2\chi) = \frac{S_3}{S_0} = \frac{2|r_{xx}||r_{yx}|\sin\Delta\phi_{yx}}{|r_{xx}|^2 + |r_{yx}|^2}, \qquad
\text{AR} = \frac{1}{|\tan\chi|} = \sqrt{\frac{1 + \sqrt{1 - \sin^2(2\chi)}}{1 - \sqrt{1 - \sin^2(2\chi)}}}, \qquad
\text{AR}_{\text{dB}} = 20\log_{10}(\text{AR})
$$

Setting $\text{AR}_{\text{dB}} \le 3\;\text{dB}$ ($\text{AR} \le 1.4125$) at equal eigen-amplitudes ($|r_{uu}| = |r_{vv}|$) yields the exact **phase-error tolerance** for quarter-wave converters:

$$
\Delta\phi \in \bigl[90^\circ - 19.4^\circ,\; 90^\circ + 19.4^\circ\bigr] = \bigl[70.6^\circ,\; 109.4^\circ\bigr]
$$

(Similarly, achieving $\text{AR} \le 3\;\text{dB}$ at exact $\Delta\phi = 90^\circ$ tolerates an amplitude imbalance $|r_{uu}|/|r_{vv}| \le 1.4125$, i.e., **$\le 3.0\;\text{dB}$**!)

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\text{PCR}$ | Polarization conversion ratio | — or $\%$ | Cross-pol share of *reflected/transmitted* power |
| $\eta_{\text{cross}}$ | Absolute conversion efficiency | — or $\%$ | True $|r_{yx}|^2$ including substrate loss |
| $\text{AR}, \text{AR}_{\text{dB}}$ | Axial ratio (linear / dB) | —, $\text{dB}$ | $E_{\text{maj}}/E_{\text{min}}$; $\le 3\;\text{dB}$ = usable CP |
| $\chi$ | Ellipticity angle | $\text{rad}$ or $\text{deg}$ | $\pm 45^\circ$ CP, $0^\circ$ LP |

## Regime of Validity & Physical Limits

- **Single-layer transmission cap ([[C24]], [[L06]]):** A single free-standing electric sheet can achieve $\text{PCR} = 100\%$ (by deleting co-pol!) while capping absolute $\eta_{\text{cross}} = |t_{yx}|^2$ at **$25\%$**!
- **Loss ceiling ([[L13]]):** High-$Q$ sharp resonances used to stretch PCR bandwidth inflate internal ohmic/dielectric loss; low-$\tan\delta$ substrates (Rogers 5880/RO4003C) preserve high $\eta_{\text{cross}} > 90\%$ [@rashid2023].
- **Reciprocity ([[L09]]):** Symmetric single-layer converters convert $x \to y$ and $y \to x$ identically ($|r_{yx}| = |r_{xy}|$).

## Design Guidelines & Engineering Trade-offs

| Metric / Target | Required Phase $\Delta\phi$ | Amplitude Constraint | Standard Benchmark |
| :--- | :---: | :---: | :--- |
| **Broadband LP-to-LP HWP** | $180^\circ \pm 37^\circ$ | $|r_{uu}| \approx |r_{vv}| \gtrsim 0.92$ | $\text{PCR} \ge 90\%$ & $|r_{yx}|^2 \ge 80\%$ [@rashid2023] |
| **Broadband LP-to-CP QWP** | $90^\circ \pm 19.4^\circ$ | $||r_{uu}|/|r_{vv}|| \le 3\;\text{dB}$ | $\text{AR} \le 3\;\text{dB}$ & IL $< 1\;\text{dB}$ |
| **Oblique angular stability** | $\theta \le 45^\circ\text{–}60^\circ$ | Keep $p \le \lambda_{\min}/4$ | Avoid [[C18\|Wood–Rayleigh]] notches |

## Worked Example: Auditing a Wideband Linear & Circular Converter

Evaluating an equal-amplitude converter ($|r_{uu}| = |r_{vv}| = 0.95$, absorption loss $A = 9.75\%$):

| Eigen-Phase $\Delta\phi$ | Co-pol $|r_{xx}|$ | Cross-pol $|r_{yx}|$ | $\text{PCR}$ | True Eff. $\eta_{\text{cross}} = |r_{yx}|^2$ | Axial Ratio $\text{AR}_{\text{dB}}$ | Regime |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **$180^\circ$** | $0.000$ | $0.950$ | **$100.0\%$** | $90.3\%$ | $\infty$ (pure LP) | Ideal HWP |
| **$160^\circ$** | $0.165$ | $0.936$ | **$97.0\%$** | $87.5\%$ | $15.07\;\text{dB}$ | Excellent HWP |
| **$140^\circ$** | $0.325$ | $0.893$ | $88.3\%$ | $79.7\%$ | $8.78\;\text{dB}$ | Just below $90\%$ PCR |
| **$120^\circ$** | $0.475$ | $0.823$ | $75.0\%$ | $67.7\%$ | $4.77\;\text{dB}$ | Elliptical (out of CP band) |
| **$90^\circ$** | $0.672$ | $0.672$ | $50.0\%$ | $45.1\%$ | **$0.00\;\text{dB}$** | Ideal QWP (pure CP!) |

Notice how cleanly **$\text{PCR} \ge 90\%$** maps to **$\Delta\phi \in [143.1^\circ, 216.9^\circ]$**, while **$\text{AR} \le 3\;\text{dB}$** maps to **$\Delta\phi \in [70.6^\circ, 109.4^\circ]$**—and lossy substrates pull $\eta_{\text{cross}}$ down by $(1 - A)$ even when $\text{PCR}$ looks near $100\%$!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with PCR vs. true efficiency ($\eta_{\text{cross}}$) audit warning, exact Stokes-to-AR formulas, $90^\circ \pm 19.4^\circ$ 3 dB CP tolerance proof, custom two-panel SVG schematic, verified citations (`rashid2023`, `grady2013`, `menzel2010`), and tabular worked audit. |
