---
id: 'C24'
type: 'concept'
slug: 'resonant-propagating-phase-control'
title: 'Resonant / Propagating Phase Control'
short_title: 'Resonant / Propagating Phase Control'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Proves geometrically why a single lossless electric sheet caps transmission phase at < π (and 25% cross-pol power efficiency), contrasting PEC-backed reflective cells, 3-layer cascaded transmitarrays, Huygens'' cells, and dielectric waveguides.'
core_equation: '|T| = \cos(\angle T),\quad |T_{\text{cross}}|_{\max}^2 = \frac{1}{4}\;(25\%)\;\text{[single electric sheet]}'
prerequisites: ['C04', 'C05', 'C12']
related_concepts: ['C01', 'C02', 'C14', 'C23', 'C25', 'C32']
related_limits: ['L03', 'L04', 'L06', 'L07', 'L08', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['yu2011', 'pfeiffer2013', 'monticone2013', 'arbabi2015nn', 'grady2013']
aliases: ['Resonant Phase', 'Propagating Phase', '3-Layer Transmitarray', '25% Cross-Pol Limit', 'Single-Layer Phase Limit']
---

## Lead Definition

**Resonant and propagating phase control** are the two primary physical mechanisms for imparting polarization-independent (or linear-polarization) $0\text{–}2\pi$ spatial phase profiles across a metasurface aperture by varying meta-atom geometry (patch width, resonator length, pillar diameter, or stub length) [@yu2011; @monticone2013; @arbabi2015nn]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

A foundational theorem of planar electromagnetics proves that a **single ultrathin, lossless, purely electric sheet** in free space obeys $|T - \tfrac{1}{2}| = \tfrac{1}{2}$—strictly capping co-polarized transmission phase to **$< \pi$ ($180^\circ$)** and cross-polarized transmission efficiency to **$25\%$**! Achieving full $2\pi$ phase at near-unit efficiency requires breaking that constraint via a **PEC ground plane** (reflection), **$\ge 3$ cascaded impedance sheets**, balanced **Huygens' ED+MD dipoles** ([[C14]]), or tall **dielectric waveguide nanopillars** [@pfeiffer2013; @monticone2013; @arbabi2015nn].

## Physical Intuition & Mechanism

- **Single-layer electric sheet trap:** Because tangential $\mathbf{E}_t$ is continuous across an ultrathin electric current sheet ($\mathbf{M}_s = 0$, [[C01]]), scattering is strictly symmetric ($T = 1 + R$). Eliminating reflection forces $T = 1$ ($0^\circ$), while hitting resonance kills transmission completely ($T = 0$, $|R| = 1$). On the complex $T$-plane, $T$ traces only the smaller circle centered at $(\frac{1}{2}, 0)$—never reaching the left half-plane ($\operatorname{Re} T < 0$, $\pi$ phase)!
- **Why 3 cascaded layers unlock full $2\pi$:** Adding a second sheet separated by $\sim\lambda_0/4$ expands phase coverage to $\sim 270^\circ$ with amplitude ripple, while **three** cascaded lossless sheets spaced by $\lambda_0/4$ introduce sufficient electric + effective magnetic degrees of freedom (matching a Huygens' sheet!) to trace the entire **$360^\circ$ unit circle** at $|T| = 1$ [@monticone2013; @pfeiffer2013].
- **Propagating (waveguide) phase:** Instead of sharp narrowband resonances, high-index tall dielectric nanopillars ($H \sim 0.5\text{–}1.5\,\lambda_0$, e.g., $\text{Si}$ or $\text{TiO}_2$) act as miniature truncated waveguides with effective index $n_{\text{eff}}(D)$ set by pillar diameter $D$, accumulating $\Phi = k_0 n_{\text{eff}}(D) H$ smoothly across $0\text{–}2\pi$ with broad bandwidth and low resonant loss [@arbabi2015nn].

![Two-panel schematic of Resonant & Propagating Phase Control (C24). Left: complex transmission plane comparing the single electric sheet circle |T − ½| = ½ (stuck in the right half-plane, phase < π, max cross-pol vector diameter = ½) against the unit circle |T| = 1 unlocked by 3-layer cascades, Huygens' cells, or PEC-backed reflectors. Right: magnitude |T| vs. achieved phase ∠T illustrating |T| = cos(∠T) collapse for a single layer, the 25% cross-pol power ceiling, and flat |T| = 1 across 360° for multi-layer/Huygens/pillar designs.](diagrams/c24-resonant-propagating-phase-control.svg)

## Mathematical Formulation

### 1. Exact Proof of the $\pi$-Phase & $25\%$ Cross-Pol Limits ($e^{+j\omega t}$)
For a lossless, purely electric shunt sheet of normalized susceptance $b = B_s\eta_0 \in (-\infty, +\infty)$ in free space ([[C02]]):

$$
T = \frac{1}{1 + j b/2} = \cos\phi_T\,e^{j\phi_T}, \qquad \phi_T = -\arctan(b/2) \in \left(-\frac{\pi}{2}, +\frac{\pi}{2}\right)
$$

Thus $|T| = \cos\phi_T$, making $\pm 90^\circ$ phase yield **zero transmission**! Rewriting $T(\phi_T) = \frac{1}{2}(1 + e^{j2\phi_T})$ instantly proves the **anisotropic single-layer cross-polarization ceiling** (e.g., V-antennas in [@yu2011; @grady2013]): rotating principal axes $(u, v)$ by $45^\circ$ yields:

$$
T_{\text{cross}} = \frac{T_u - T_v}{2} = \frac{e^{j2\phi_u} - e^{j2\phi_v}}{4} \;\Longrightarrow\; \left|T_{\text{cross}}\right|_{\max} = \frac{1}{2} \;\Longrightarrow\; \eta_{\text{cross},\max} = \left|T_{\text{cross}}\right|_{\max}^2 = \mathbf{25\%}
$$

achieved strictly at $\phi_u = +45^\circ$, $\phi_v = -45^\circ$ (while $50\%$ reflects and $25\%$ remains co-polarized!).

### 2. Three-Layer Quarter-Wave Matched Transmitarray
Cascading three lossless shunt sheets (outer normalized susceptances $b_{\text{out}}$, center $b_{\text{mid}}$) separated by $\lambda_0/4$ air/dielectric spacers yields exact ABCD matrix cancellation of reflection ($R = 0$, $|T| = 1$) whenever [@monticone2013]:

$$
b_{\text{mid}} = \frac{2 b_{\text{out}}}{1 + b_{\text{out}}^2}
$$

Sweeping $b_{\text{out}} \in (-\infty, +\infty)$ drives $|T| = 1.000$ continuously around the full **$360^\circ$ phase circle** (e.g., $b_{\text{out}} = -3 \to -36.9^\circ$; $-1 \to -90^\circ$; $0 \to -180^\circ$; $+1 \to +90^\circ$; $+3 \to +36.9^\circ$)!

### 3. Propagating Waveguide Phase
For a truncated dielectric pillar of height $H$ and diameter-dependent fundamental mode index $n_{\text{eff}}(D) \in [n_{\text{sub}}, n_{\text{mat}}]$:

$$
\Delta\Phi = k_0 H \bigl[n_{\text{eff}}(D_{\max}) - n_{\text{eff}}(D_{\min})\bigr] \ge 2\pi \;\Longrightarrow\; H_{\min} \approx \frac{\lambda_0}{n_{\text{mat}} - 1}
$$

### 4. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $b = B_s\eta_0$ | Normalized sheet susceptance | — | Purely real for lossless capacitive/inductive grid |
| $T_{\text{cross}}$ | Cross-pol transmission amplitude | — | Capped at $0.5$ ($25\%$ power) for 1 electric layer |
| $b_{\text{out}}, b_{\text{mid}}$ | Outer / center layer susceptances | — | 3-layer zero-reflection condition $b_{\text{mid}} = 2b_{\text{out}}/(1+b_{\text{out}}^2)$ |
| $H_{\min}$ | Minimum waveguide pillar height | $\text{m}$ | $\sim\lambda_0/(n_{\text{mat}} - 1)$ for $2\pi$ propagating phase |

## Regime of Validity & Physical Limits

- **Minimum thickness & overlapping channels ([[L08]]):** Expanding beyond a single layer's $\pi$ limit into full $2\pi$ lossless transmission fundamentally requires finite thickness (either cascaded $\lambda/4$ spacers, magnetic loop height, or tall pillar height $H \sim \lambda_0/(n-1)$).
- **Bandwidth & $Q$ tradeoff ([[L03]], [[L07]]):** High-slope resonant phase cells narrow operational fractional bandwidth ($Q_{\min} \propto (ka)^{-3}$); propagating pillars widen operational BW at the cost of aspect ratio and oblique dispersion ([[C08]]).
- **Loss amplification ([[L13]]):** At $180^\circ$ resonance, a lossy Huygens' or 3-layer cell hits maximum internal field storage, producing an insertion-loss dip unless $Q_{\text{abs}} \gg Q_{\text{rad}}$.

## Design Guidelines & Engineering Trade-offs

| Phase Architecture | Layers / Height | Max Phase Span | Max Efficiency | Ideal Platform |
| :--- | :---: | :---: | :---: | :--- |
| **1-layer electric sheet (co-pol)** | 1 sheet ($h \ll \lambda$) | $<180^\circ$ | Drops to $0\%$ @ $90^\circ$ | Band-pass FSS only |
| **1-layer V-antenna / cross-pol** | 1 sheet ($h \ll \lambda$) | $360^\circ$ (cross) | **$25\%$ ceiling** | Proof-of-concept THz/IR demos [@yu2011; @grady2013] |
| **PEC-backed reflectarray / RIS** | 1 sheet + GND | $360^\circ$ (refl.) | $>90\text{–}98\%$ | Microwave/mmWave reflectarrays & RIS |
| **3-layer QW transmitarray** | 3 sheets ($\sim\lambda/2$) | $360^\circ$ (trans.) | $85\text{–}95\%$ | X/Ku/Ka-band PCB transmitarrays [@monticone2013] |
| **Dielectric nanopillars** | $H \approx \lambda/(n-1)$ | $360^\circ$ (trans.) | $85\text{–}98\%$ | Telecom/visible metalenses [@arbabi2015nn] |

## Worked Example: 3-Layer Transmitarray Phase Design & Pillar Height Sizing

1. **Synthesizing $\phi_T = -90^\circ$ and $-180^\circ$ at $10\;\text{GHz}$ ($\lambda_0 = 29.98\;\text{mm}$):**
   Using quarter-wave air spacers ($d = 7.50\;\text{mm}$) and $b_{\text{mid}} = 2b_{\text{out}}/(1 + b_{\text{out}}^2)$:
   - **$-90^\circ$ cell:** $b_{\text{out}} = b_{\text{mid}} = -1.0$ ($X_s = +\eta_0 = +376.7\;\Omega/\text{sq}$, inductive wire grid) $\implies |T| = \mathbf{1.000}$, $\angle T = \mathbf{-90.0^\circ}$.
   - **$-180^\circ$ cell:** $b_{\text{out}} = b_{\text{mid}} = 0$ (open/transparent) $\implies |T| = \mathbf{1.000}$, $\angle T = \mathbf{-180.0^\circ}$ (purely from the two $\lambda/4$ spacers!).
   - **$-36.9^\circ$ cell:** $b_{\text{out}} = -3.0$ ($X_s = +125.6\;\Omega/\text{sq}$), $b_{\text{mid}} = -0.60$ ($X_s = +627.9\;\Omega/\text{sq}$) $\implies |T| = \mathbf{1.000}$, $\angle T = \mathbf{-36.9^\circ}$.
2. **Visible $\text{TiO}_2$ vs. Telecom Si pillar height:**
   - **Silicon at $1550\;\text{nm}$ ($n = 3.48$):** $H_{\min} \approx \frac{1550\;\text{nm}}{3.48 - 1} \approx \mathbf{625\;\text{nm}}$ (easy etch, aspect ratio $\sim 3:1$).
   - **$\text{TiO}_2$ at $532\;\text{nm}$ ($n = 2.40$):** $H_{\min} \approx \frac{532\;\text{nm}}{2.40 - 1} \approx \mathbf{380\;\text{nm}}$ (practically $\sim 600\;\text{nm}$ to keep pillars well-confined with low inter-pillar coupling!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with complex $T$-plane proof of $\pi$-phase and $25\%$ cross-pol ceilings, exact 3-layer QW matching law ($b_{\text{mid}} = 2b_{\text{out}}/(1+b_{\text{out}}^2)$), dielectric nanopillar scaling, custom two-panel SVG schematic, verified citations (`monticone2013`, `arbabi2015nn`, `grady2013`), and dual 10 GHz / optical worked examples. |
