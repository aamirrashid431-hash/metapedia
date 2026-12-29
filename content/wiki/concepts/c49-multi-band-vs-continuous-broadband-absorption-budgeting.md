---
id: 'C49'
type: 'concept'
slug: 'multi-band-vs-continuous-broadband-absorption-budgeting'
title: 'Multi-Band vs. Continuous Broadband Absorption Budgeting'
short_title: 'Multi-Band vs. Continuous Broadband…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Explains how ultra-thin single-layer FR-4 metasurfaces legally achieve 4–6 discrete absorption bands across 2–19 GHz by spending scarce Rozanov integral budget strictly on active Δλ bands while leaving reflective white space free.'
core_equation: '\int_0^\infty \ln\!\left|\frac{1}{\Gamma(\lambda)}\right|\,d\lambda \le 2\pi^2 \sum_i \mu_{s,i} d_i'
prerequisites: ['C02', 'C10']
related_concepts: ['C43', 'C44', 'C45', 'C46']
related_limits: ['L01', 'L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['rozanov2000', 'rashid2026', 'rashid2022', 'wang2023']
aliases: ['Multi-Band Absorber', 'Rozanov Budgeting', 'Discrete vs UWB', 'Bandwidth Budgeting', 'Spectral Allocation']
---

## Lead Definition

**Multi-band versus continuous broadband absorption budgeting** applies [[L01|Rozanov's causal thickness–bandwidth integral]] directly to answer one of the most frequently misunderstood claims in metasurface literature: *how can a thin $1.6\text{–}2.4\;\text{mm}$ FR-4 PCB legally absorb at $4\text{–}6$ frequencies spanning $2\text{–}19\;\text{GHz}$, while continuous $2\text{–}18\;\text{GHz}$ absorption on that exact same board is physically impossible?* [@rozanov2000; @rashid2026]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

The answer is **integral sparsity**: Rozanov constrains only the **summed area $\sum_k \Delta\lambda_k$ where $|\Gamma(\lambda)| < 1$**! Reflective "white space" between discrete narrowband notches contributes $\ln(1/1) = 0$—spending **zero Rozanov thickness budget** [@rashid2026; @wang2023].

## Physical Intuition & Mechanism

- **Think of Rozanov as a fixed currency:** Every millimeter of non-magnetic spacer buys exactly $2\pi^2 \cdot 1\;\text{mm} \approx 19.74\;\text{mm}$ of wavelength–neper area (or $171.45\;\text{dB}\cdot\text{mm}$ of $-S_{11,\text{dB}}\cdot\Delta\lambda$!).
- **Spend it continuously vs. sparsely:** Painting that budget *solidly* across $2\text{–}18\;\text{GHz}$ at $-10\;\text{dB}$ demands $\Delta\lambda = 133.2\;\text{mm} \implies d_{\min} = \mathbf{7.77\;\text{mm}}$ (impossible on $2.4\;\text{mm}$ FR-4!). Spending it instead on five discrete $2\%$-FBW radar/5G notches (`3, 6, 9, 13, 17 GHz`) sums to just $\sum\Delta\lambda = 4.48\;\text{mm} \implies d_{\min} = \mathbf{0.26\;\text{mm}}$—fitting inside $2.4\;\text{mm}$ FR-4 with **$9\times$ margin to spare** [@rashid2026]!

![Two-panel schematic of Multi-Band vs. Continuous Broadband Absorption Budgeting (C49). Left: same 2.4 mm FR-4 board showing illegal continuous 2–18 GHz absorption (d_min = 7.77 mm) vs. legal 5-band discrete notches across 3–17 GHz (ΣΔλ = 4.48 mm, d_min = 0.26 mm). Right: Rozanov minimum-thickness bar comparison vs. the 2.4 mm FR-4 ceiling for UWB 2–18 GHz, continuous X-band 8–12 GHz, and 5 discrete bands.](diagrams/c49-multi-band-vs-continuous-broadband-absorption-budgeting.svg)

## Mathematical Formulation

For a non-magnetic ($\mu_s = 1$) PEC-backed slab of thickness $h$, Rozanov's exact causal inequality [@rozanov2000] splits over $K$ discrete active bands $\{[\lambda_{k,1}, \lambda_{k,2}]\}$ where $|S_{11}|_{\text{dB}} \le -R_k$ ($R_k > 0$):

$$
d_{\min,\text{box}} = \frac{1}{171.45\,\mu_s}\sum_{k=1}^{K} R_k\,\bigl(\lambda_{k,2} - \lambda_{k,1}\bigr) \le h
$$

*(Note the conversion constant: $2\pi^2 \times \frac{20}{\ln 10} = 171.45\;\text{dB}$! Always remember that low-frequency bands consume **vastly** more wavelength span $\Delta\lambda \approx \frac{\lambda_0^2}{c_0}\Delta f$ than high-frequency bands of identical $\Delta f$!)*

### SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $R_k$ | Target return-loss depth | dB | Positive magnitude (e.g., $10$ for $90\%$ absorption) |
| $\lambda_{k,2} - \lambda_{k,1}$ | Active band wavelength width | $\text{m}$ | Low $f$ costs $\propto 1/f^2$ more per GHz! |
| $\mu_s$ | Static DC permeability | — | $1$ for FR-4/Rogers/foam; $>1$ only with ferrites/carbonyl Fe |

## Regime of Validity & Physical Limits

- **No hidden "magic" around [[L01]]:** Whenever a paper advertises "ultra-thin $1.6\;\text{mm}$ absorber operating across $2\text{–}18\;\text{GHz}$," check immediately whether absorption is *continuous* ($d_{\min} = 7.77\;\text{mm}$, impossible!) or *multi-band* (4–6 narrow notches, completely legal!) [@rozanov2000; @rashid2026].
- **Low-frequency tax ($\Delta\lambda \propto 1/f^2$):** Absorbing a $1\;\text{GHz}$ span at $2\text{–}3\;\text{GHz}$ costs $\Delta\lambda = 50\;\text{mm}$ ($d_{\min} = 2.9\;\text{mm}$!), whereas absorbing $1\;\text{GHz}$ at $17\text{–}18\;\text{GHz}$ costs only $\Delta\lambda = 0.98\;\text{mm}$ ($d_{\min} = 0.057\;\text{mm}$ — **$51\times$ cheaper**!).
- **Tails still count:** Even narrowband peaks have Lorentzian skirts outside $-10\;\text{dB}$, so the exact full-spectrum integral typically consumes $1.5\text{–}2.5\times$ the simple $-10\;\text{dB}$ box estimate!

## Design Guidelines & Engineering Trade-offs

| Target Allocation ($-10\;\text{dB}$) | $\sum\Delta\lambda$ | Box $d_{\min}$ | Fits $2.4\;\text{mm}$ FR-4? | Typical Architecture |
| :--- | :---: | :---: | :---: | :--- |
| **Continuous $2\text{–}18\;\text{GHz}$** | $133.2\;\text{mm}$ | **$7.77\;\text{mm}$** | **No (FAIL!)** | Multi-layer CA / Jaumann ([[C45]]) |
| **Continuous X-band $8\text{–}12\;\text{GHz}$** | $12.5\;\text{mm}$ | $0.73\;\text{mm}$ | Yes | Single-layer CA ([[C46]]) |
| **5 discrete $2\%$-FBW bands ($3\text{–}17\;\text{GHz}$)** | $4.48\;\text{mm}$ | **$0.26\;\text{mm}$** | **Yes (9× margin!)** | Nested concentric FR-4 loops [@rashid2026] |

## Worked Example: Exact Rozanov Audit on $2.4\;\text{mm}$ FR-4

1. **Continuous $2\text{–}18\;\text{GHz}$ at $-10\;\text{dB}$:** $\Delta\lambda = 149.90 - 16.66 = \mathbf{133.24\;\text{mm}} \implies d_{\min,\text{box}} = 10 \times 133.24 / 171.45 = \mathbf{7.77\;\text{mm}}$ — **impossible** on $2.4\;\text{mm}$ FR-4 (exceeds thickness by $3.24\times$)!
2. **Five discrete $2\%$-FBW bands at $3, 6, 9, 13, 17\;\text{GHz}$:** Individual spans $\Delta\lambda_k = \lambda_k(1/0.99 - 1/1.01) \approx 0.0200\,\lambda_k$ sum to $2.00 + 1.00 + 0.67 + 0.46 + 0.35 = \mathbf{4.48\;\text{mm}} \implies d_{\min,\text{box}} = 10 \times 4.48 / 171.45 = \mathbf{0.26\;\text{mm}}$ — completely **legal** inside $2.4\;\text{mm}$ FR-4 (`10.9%` box utilization, leaving generous headroom for Lorentzian tails and angular stability [@rashid2026])!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with discrete-band Rozanov budgeting law, $1/f^2$ low-frequency tax, custom two-panel SVG schematic, verified citations (`rozanov2000`, `rashid2026`, `rashid2022`, `wang2023`), and 2.4 mm FR-4 worked audit. |
