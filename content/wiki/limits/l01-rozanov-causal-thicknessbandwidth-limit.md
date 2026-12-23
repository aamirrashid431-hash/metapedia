---
id: 'L01'
type: 'limit'
slug: 'rozanov-causal-thicknessbandwidth-limit'
title: 'Rozanov Causal Thickness–Bandwidth Limit'
short_title: 'Rozanov Thickness–Bandwidth Limit'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'complete'
last_updated: '2026-12-23'
summary: 'Unbreakable Kramers–Kronig causal bound setting the minimum physical thickness of any passive, linear, time-invariant, PEC-backed absorber for a given reflection-loss bandwidth.'
core_equation: '\int_0^\infty \ln\left|\frac{1}{\Gamma(\lambda)}\right|\,d\lambda \le 2\pi^2 \sum_i \mu_{s,i} d_i'
prerequisites: ['C01', 'C02', 'C43']
related_concepts: ['C43', 'C44', 'C46', 'C48', 'C49', 'C50']
related_limits: ['L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?preset=salisbury-fr4']
blog_links: ['https://aamirrashid431-hash.github.io/blog/rozanov-limit-broadband-metasurface-absorbers/']
references: ['rozanov2000', 'wang2023', 'yang2025', 'rashid2026', 'snoek1948', 'fano1950', 'cui2014']
aliases: ['Rozanov Bound', 'Rozanov Limit', 'Causal Thickness-Bandwidth Limit', 'Absorber Thickness Floor']
---

## Exact Bound / Law

For **any** planar, passive, linear, time-invariant, causal absorber of total thickness $d = \sum_i d_i$ backed by a perfect electric conductor (PEC) ground plane and illuminated at normal incidence, Konstantin Rozanov proved [@rozanov2000] that the wavelength-integrated logarithmic reflection magnitude is strictly bounded by the total thickness weighted by each layer's static relative magnetic permeability $\mu_{s,i}$:

$$
\int_{0}^{\infty} \ln\!\left|\frac{1}{\Gamma(\lambda)}\right|\, d\lambda \le 2\pi^2 \sum_{i} \mu_{s,i}\, d_i
$$

When the absorber uses only **non-magnetic** dielectrics and spacers ($\mu_{s,i} = 1$, such as FR-4, Rogers laminates, foam, or air) and targets a continuous reflection floor $|\Gamma(\lambda)| \le \Gamma_0$ across $[\lambda_{\min}, \lambda_{\max}]$, the integral collapses into a closed-form engineering thickness floor [@rozanov2000; @wang2023]:

$$
d_{\min} = \frac{|\ln \Gamma_0|\,(\lambda_{\max} - \lambda_{\min})}{2\pi^2} \approx \frac{|S_{11,\text{dB}}|\,(\lambda_{\max} - \lambda_{\min})}{171.45}
$$

Here $|S_{11,\text{dB}}| = -20\log_{10}|\Gamma_0| > 0$ (e.g., $10$ for $90\%$ absorption, $20$ for $99\%$ absorption), and $\Delta\lambda = \lambda_{\max} - \lambda_{\min}$ is the free-space wavelength span. The exact denominator is $20\pi^2 / \ln(10) \approx 171.45$.

![Bar chart comparing minimum non-magnetic continuous -10 dB thickness across S, C, X, and 2.28-18.7 GHz bands against a 2.4 mm six-band FR-4 design, paired with causal area budgeting illustration.](diagrams/l01-rozanov-bound.svg)

## Physical Origin

The Rozanov limit is the planar electromagnetic counterpart of [[L02|the Bode–Fano broadband matching limit]] [@fano1950]. Its proof rests solely on **causality, passivity, and Maxwell's equations**—making it completely immune to clever copper pattern geometry, fractals, deep-learning inverse design, or exotic meta-atom topologies:

1. **Analyticity in the complex wavelength plane:** Because a causal time-domain impulse response vanishes for $t < 0$, the reflection coefficient $\Gamma(\lambda)$ is analytic in the upper half-plane (excluding zeros/poles handled via Blaschke products).
2. **Low-frequency ($\lambda \to \infty$) asymptotic anchor:** At the PEC ground plane, tangential $\mathbf{E}_\parallel = \mathbf{0}$ while tangential $\mathbf{H}_\parallel$ is maximized. In the quasi-static limit $\lambda \to \infty$, the input impedance of a thin grounded slab depends strictly on inductive magnetic flux storage:
   $$
   Z_{\text{in}}(\lambda) \approx j\frac{2\pi}{\lambda}\,\eta_0 \sum_i \mu_{s,i} d_i \quad \implies \quad \Gamma(\lambda) \approx -1 + j\frac{4\pi}{\lambda}\sum_i \mu_{s,i} d_i
   $$
3. **Why permittivity $\varepsilon_r$ does NOT appear in Rozanov's bound:** This is the single most common misconception in absorber engineering. Raising $\varepsilon_r$ from foam ($\varepsilon_r \approx 1$) to FR-4 ($\varepsilon_r = 4.4$) *does* shrink the quarter-wave resonant thickness of a [[C44|Salisbury screen]] (from $7.31\text{ mm}$ to $3.57\text{ mm}$ at $10\text{ GHz}$), **but** it simultaneously lowers the slab wave impedance $\eta_d = \eta_0/\sqrt{\varepsilon_r}$, increasing cavity $Q$ and narrowing bandwidth in exact proportion—so the integral $\int \ln|1/\Gamma(\lambda)|\,d\lambda$ never increases [@rozanov2000; @wang2023].

> [!IMPORTANT] What Permittivity Actually Buys You
> Higher $\varepsilon_r$ buys **single-frequency miniaturization** and **oblique-incidence angular stability** via Snell's law refraction ([[C48]]), never free continuous broadband thickness reduction beyond Rozanov.

## Quantitative Engineering Audit

The table below evaluates the exact non-magnetic ($\mu_s = 1$) continuous thickness floor $d_{\min}$ for a rectangular reflection profile:

| Band Specification | Wavelength Span $\Delta\lambda$ | Target $|S_{11}|$ | Minimum Thickness $d_{\min}$ | Realistic CA/Jaumann Budget ($1.3\times$) |
| :--- | :--- | :--- | :--- | :--- |
| **X-band ($8\text{–}12\text{ GHz}$)** | $12.5\text{ mm}$ | $-10\text{ dB}$ ($90\%$) | **$0.73\text{ mm}$** | $\sim 0.95\text{ mm}$ |
| **C-band ($4\text{–}8\text{ GHz}$)** | $37.5\text{ mm}$ | $-10\text{ dB}$ ($90\%$) | **$2.19\text{ mm}$** | $\sim 2.85\text{ mm}$ |
| **S-band ($2\text{–}4\text{ GHz}$)** | $75.0\text{ mm}$ | $-10\text{ dB}$ ($90\%$) | **$4.37\text{ mm}$** | $\sim 5.70\text{ mm}$ |
| **UWB ($2\text{–}18\text{ GHz}$)** | $133.2\text{ mm}$ | $-10\text{ dB}$ ($90\%$) | **$7.77\text{ mm}$** | $\sim 10.1\text{ mm}$ |
| **UWB ($2\text{–}18\text{ GHz}$, stealth)** | $133.2\text{ mm}$ | $-20\text{ dB}$ ($99\%$) | **$15.54\text{ mm}$** | $\sim 20.2\text{ mm}$ |
| **$2.28\text{–}18.70\text{ GHz}$ (continuous)** | $115.4\text{ mm}$ | $-10\text{ dB}$ ($90\%$) | **$6.73\text{ mm}$** | $\sim 8.75\text{ mm}$ |

### Case Study: Six-Band Thin FR-4 Absorber vs. Continuous Limit

In a single-layer $2.40\text{ mm}$ FR-4 metasurface absorber [@rashid2026], six distinct absorption bands above $90\%$ span from $2.28\text{ GHz}$ to $18.70\text{ GHz}$. A naive glance at the outer frequency envelope suggests an apparent violation of the $6.73\text{ mm}$ continuous floor. However, because **Rozanov bounds the integral rather than the span**, a multi-band design spends its scarce area $\le 2\pi^2 d$ exclusively inside six narrow channels—leaving high reflection ($\ln|1/\Gamma| \approx 0$) in the unused gaps ([[C49|Multi-Band Absorption Budgeting]]). You can verify the numerical integral directly inside the interactive [MetaLab Rozanov Audit](https://aamirrashid431-hash.github.io/metalab/?preset=sixband-2026).

### Rozanov Thickness Efficiency Metric

To benchmark any absorber rigorously rather than quoting peak $S_{11}$ alone, compute the **Rozanov efficiency** $\eta_{\text{Roz}}$ [@wang2023; @yang2025]:

$$
\eta_{\text{Roz}} = \frac{1}{2\pi^2 \mu_s d}\int_{\lambda_{\min}}^{\lambda_{\max}} \ln\!\left|\frac{1}{\Gamma(\lambda)}\right|\,d\lambda \le 100\%
$$

Typical single-layer copper/FR-4 resonant absorbers achieve $\eta_{\text{Roz}} \approx 10\%\text{–}35\%$, whereas optimized multi-layer resistive-sheet circuit-analog absorbers ([[C46]]) reach $55\%\text{–}85\%$.

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Relates to Rozanov | Secondary Limit / Trade-Off |
| :--- | :--- | :--- |
| **Static magnetic loading ($\mu_s > 1$)** | Multiplies the RHS of the bound linearly by $\mu_s$ | Heavy, costly, and rolled off above a few GHz by **[[L11|Snoek's ferromagnetic limit]]** [@snoek1948] |
| **Multi-band selective budgeting ([[C49]])** | Concentrates $\ln|1/\Gamma|$ into discrete channels instead of continuous UWB [@rashid2026] | Unprotected reflective gaps between absorption bands |
| **Chessboard / diffusion coding ([[C50]])** | Scatters energy into off-boresight bistatic angles instead of dissipating it as heat [@cui2014] | Only reduces *monostatic* specular RCS; bistatic radar lobes remain |
| **Resistive / multi-layer CA stacks ([[C46]])** | Approximates $\eta_{\text{Roz}} \to 85\%$ by damping out-of-band tails smoothly | Still strictly $\le 100\%$; requires $7\text{–}12\text{ mm}$ foam spacers for $2\text{–}18\text{ GHz}$ |
| **Active non-Foster / time-modulated loads** | Breaks *passive* or *time-invariant* theorem hypotheses | Demands DC power, stability margins, and strict noise/linearity management |

## Paper-Review Red Flags

If a published paper or inverse-design optimization claims a passive, linear, non-magnetic, PEC-backed absorber with $\eta_{\text{Roz}} > 100\%$ (e.g., "$2\text{ mm}$ continuous $2\text{–}18\text{ GHz}$ absorber on FR-4"), immediately inspect for:

1. **Hidden transmission ($T > 0$):** A slotted or incomplete ground plane leaks power into the back half-space, violating the PEC-backed assumption (check $A = 1 - |S_{11}|^2 - |S_{21}|^2$).
2. **Cross-polarization leakage:** Co-polarized $|S_{11,\text{co}}|$ dips below $-10\text{ dB}$ simply because energy converted to the orthogonal polarization ($|r_{yx}|^2$, see [[C36]]) instead of being absorbed.
3. **Grating-lobe scattering ([[L04]]):** Above $f_{\text{grating}} = c_0/[p(1+\sin\theta)]$, power leaves the specular port into higher-order Floquet beams and gets miscounted as "absorption."
4. **Discrete-band averaging or unphysical AI targets:** Feeding sub-Rozanov specs to an inverse-design neural network wastes simulation budgets chasing an impossible optimum.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Initial complete flagship physical-limit entry authored with SVG multi-band comparison chart, quantitative band audit table, FR-4 six-band case study, and paper-review red flags. |
