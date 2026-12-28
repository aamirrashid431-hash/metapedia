---
id: 'C62'
type: 'concept'
slug: 'phase-quantization-theory-gain-loss-parasitic-lobes'
title: 'Phase-Quantization Theory (Gain Loss & Parasitic Lobes)'
short_title: 'Phase-Quantization Theory (Gain Loss &…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Derives the exact Fourier phase-quantization aperture efficiency η_q(b) = sinc²(1/2ᵇ)—quantifying 1-bit gain loss (−3.92 dB + equal −θ₀ mirror lobe) vs. 2-bit (−0.91 dB) and focal-horn mirror-lobe suppression.'
core_equation: '\eta_q(b) = \operatorname{sinc}^2\!\left(\frac{1}{2^b}\right) = \left[\frac{\sin(\pi/2^b)}{\pi/2^b}\right]^2'
prerequisites: ['C02', 'C22', 'C61']
related_concepts: ['C32', 'C63', 'C66', 'C68']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?tab=lab4']
blog_links: []
references: ['liu2021', 'kamoda2011', 'yang2016', 'direnzo2020', 'cui2014']
aliases: ['Phase Quantization', 'Quantization Loss', '1-Bit Mirror Lobe', '2-Bit RIS', 'Quantization Lobes']
---

## Lead Definition

**Phase-quantization theory** quantifies the exact peak-gain degradation and parasitic **quantization sidelobes (mirror/grating lobes)** incurred when a continuous progressive aperture phase $\Phi(x, y)$ is rounded to a discrete **$b$-bit digital alphabet** ($2^b$ uniform states spaced by $\Delta\phi = 2\pi/2^b$) [@kamoda2011; @yang2016; @liu2021]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Expanding the periodic sawtooth quantization error in a Fourier series proves the exact **digital aperture efficiency bound ([[L10]])**: **$\eta_q(b) = \operatorname{sinc}^2(1/2^b)$**—yielding **$-3.92\;\text{dB}$** ($40.5\%$) for 1-bit, **$-0.91\;\text{dB}$** ($81.1\%$) for 2-bit, and **$-0.22\;\text{dB}$** ($95.0\%$) for 3-bit!

## Physical Intuition & Mechanism

- **Why 1-bit plane-wave RIS spawns an identical mirror lobe at $-\theta_0$:** Rounding a linear ramp $e^{-j k_x x}$ to binary states $\{+1, -1\}$ produces a **purely real square wave** $\operatorname{sgn}(\cos k_x x) = \frac{4}{\pi}\cos k_x x - \frac{4}{3\pi}\cos 3k_x x + \dots$. Because $\cos k_x x = \frac{1}{2}(e^{+jk_x x} + e^{-jk_x x})$, **half of the fundamental power ($40.5\%$) steers to $+\theta_0$ while the exact same $40.5\%$ leaks into a twin mirror lobe at $-\theta_0$!** (The remaining $19\%$ scatters into $m = \pm 3, \pm 5$ harmonics!)
- **How 2-bit eliminates the mirror lobe:** Adding quadrature states ($90^\circ, 270^\circ$) turns the coded wave complex, shifting the leading negative harmonic from $m = -1$ ($-\theta_0$) up to **$m = -3$** (often pushed outside visible space!) while lifting efficiency to **$81.1\%$** ($-0.91\;\text{dB}$).
- **Clever 1-bit fix (spherical horn feed or random pre-phase):** Illuminating a 1-bit reflectarray with a nearby **focal horn ($F/D \approx 0.8$)** adds quadratic spatial phase curvature that **breaks the periodicity of the quantization error**—suppressing the $-\theta_0$ mirror lobe by $>18\;\text{dB}$ without needing extra diodes [@kamoda2011; @yang2016]!

![Two-panel schematic of Phase-Quantization Theory (C62). Left: horizontal bar comparison of exact L10 quantization efficiency η_q(b) = sinc²(1/2ᵇ) for 1-bit (40.5%, −3.92 dB), 2-bit (81.1%, −0.91 dB), 3-bit (95.0%, −0.22 dB), and 4-bit (98.7%, −0.06 dB), plus Fourier proof of the 1-bit ±θ₀ twin lobe. Right: exact 16-element linear RIS array factor (d = λ₀/2, θ₀ = +35°, uniform plane wave) showing continuous, 2-bit (−0.78 dB), and 1-bit (−3.87 dB with equal 0 dB mirror lobe at −35°).](diagrams/c62-phase-quantization-theory-gain-loss-parasitic-lobes.svg)

## Mathematical Formulation

### 1. Exact Fourier Derivation of $\eta_q(b)$ & Harmonic Lobe Levels
Rounding $\Phi \in [0, 2\pi)$ to the nearest $b$-bit state leaves a uniform sawtooth quantization error $e_\phi \in [-\Delta/2, +\Delta/2]$ where $\Delta = 2\pi/2^b$. Averaging $e^{j e_\phi}$ across one quantization bin gives the exact coherent main-beam amplitude factor:

$$
\left\langle e^{j e_\phi} \right\rangle = \frac{1}{\Delta}\int_{-\Delta/2}^{+\Delta/2} e^{j\xi}\,d\xi = \frac{\sin(\Delta/2)}{\Delta/2} = \frac{\sin(\pi/2^b)}{\pi/2^b} = \operatorname{sinc}\!\left(\frac{1}{2^b}\right)
$$

Squaring gives exact **power quantization efficiency ([[L10]])** and the **dominant harmonic order** $m_k = 1 + k\,2^b$ ($k \in \mathbb{Z}$) with power $\eta_{m_k} = \frac{1}{(1 + k\,2^b)^2}\cdot\text{norm}$:

$$
\eta_q(b) = \left[\frac{\sin(\pi/2^b)}{\pi/2^b}\right]^2, \qquad
\text{Loss}_{\text{dB}} = 20\log_{10}\!\left[\operatorname{sinc}\!\left(\frac{1}{2^b}\right)\right]
$$

- **$b = 1$ ($2^b = 2$):** Leading spurious order $k = -1 \implies m = 1 - 2 = \mathbf{-1}$ (exact **equal-power mirror lobe** at $-\theta_0$, ratio $= 0\;\text{dB}$!).
- **$b = 2$ ($2^b = 4$):** Leading spurious order $k = -1 \implies m = 1 - 4 = \mathbf{-3}$ (power down $1/3^2 = \mathbf{-9.54\;\text{dB}}$ relative to main beam, and evanescent if $|3\sin\theta_0| > 1$!).
- **$b = 3$ ($2^b = 8$):** Leading spurious order $m = \mathbf{-7}$ (power down $1/7^2 = \mathbf{-16.9\;\text{dB}}$!).

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $b$ | Quantization resolution | bits | Number of control bits per cell |
| $\Delta = 2\pi/2^b$ | Phase-bin width | $\text{rad}$ | Uniform rounding interval |
| $\eta_q(b)$ | Quantization efficiency | — or $\text{dB}$ | Exact coherent main-beam gain retention ([[L10]]) |
| $m_k = 1 + k\,2^b$ | Quantization harmonic index | — | Predicts parasitic lobe angles $\sin\theta = m_k\sin\theta_0$ |

## Regime of Validity & Physical Limits

- **Plane-wave vs. spherical-feed distinction ([[L10]]):** The exact equal-power $-\theta_0$ mirror lobe occurs under *periodic uniform plane-wave* illumination (far-field RIS). Adding spherical feed-horn curvature ([[C32]]) or pseudo-random fixed element phase offsets breaks periodicity and disperses the mirror lobe into a low background floor!
- **Combined link-budget penalty ([[C66]]):** Multiply $\eta_q(b)$ directly by finite switch/diode reflection loss $|\Gamma_{\text{eff}}|^2$ ([[C63]]) inside the 6G cascaded path-loss formula!

## Design Guidelines & Engineering Trade-offs

| Bit Depth $b$ | States | $\eta_q(b)$ | Loss (dB) | Leading Spurious Order | Hardware Sweet Spot |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **1-bit** | $2$ | $40.53\%$ | **$-3.92\;\text{dB}$** | $m = -1$ ($0\;\text{dB}$ twin!) | Low-cost horn-fed reflectarrays [@kamoda2011; @yang2016] |
| **2-bit** | $4$ | **$81.06\%$** | **$-0.91\;\text{dB}$** | $m = -3$ ($-9.5\;\text{dB}$) | **Standard 6G RIS** (best gain/cost ratio!) |
| **3-bit** | $8$ | $94.96\%$ | $-0.22\;\text{dB}$ | $m = -7$ ($-16.9\;\text{dB}$) | Precision radar / satellite beams |
| **4-bit** | $16$ | $98.72\%$ | $-0.06\;\text{dB}$ | $m = -15$ ($-23.5\;\text{dB}$) | Diminishing returns vs. routing complexity |

## Worked Example: 16-Element $28\;\text{GHz}$ Linear RIS Steering to $\theta_0 = +35^\circ$

Evaluating a 16-element uniform linear array ($d = \lambda_0/2 = 5.36\;\text{mm}$) illuminated by a normally incident plane wave steering to $\theta_0 = +35^\circ$ (matching **MetaLab Lab 4**!):

1. **Continuous ideal phase:** $\text{AF}(+35^\circ) = \mathbf{0.00\;\text{dB}}$; $\text{AF}(-35^\circ) = -29.39\;\text{dB}$.
2. **2-bit quantized (`00/01/10/11`):** $\text{AF}(+35^\circ) = \mathbf{-0.78\;\text{dB}}$ (asymptotically $-0.91\;\text{dB}$ for large $N$); $\text{AF}(-35^\circ) = \mathbf{-21.05\;\text{dB}}$ (mirror lobe completely suppressed!).
3. **1-bit quantized (`0/1`):** $\text{AF}(+35^\circ) = \mathbf{-3.87\;\text{dB}}$ (asymptotically $-3.92\;\text{dB}$); **$\text{AF}(-35^\circ) = \mathbf{-3.87\;\text{dB}}$** (exact equal-amplitude twin mirror beam!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with Fourier derivation of $\eta_q(b) = \operatorname{sinc}^2(1/2^b)$, harmonic-lobe index formula ($m_k = 1 + k2^b$), focal-horn suppression fix, custom two-panel SVG schematic (bars + exact 16-element array factor), verified citations (`liu2021`, `kamoda2011`, `yang2016`, `direnzo2020`, `cui2014`), and 28 GHz Lab 4 worked example. |
