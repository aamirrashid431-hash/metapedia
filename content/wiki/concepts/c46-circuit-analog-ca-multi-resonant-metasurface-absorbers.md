---
id: 'C46'
type: 'concept'
slug: 'circuit-analog-ca-multi-resonant-metasurface-absorbers'
title: 'Circuit-Analog (CA) & Multi-Resonant Metasurface Absorbers'
short_title: 'Circuit-Analog (CA) & Multi-Resonant…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Core'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Replaces the purely resistive Salisbury film with patterned RLC sheets (broadband capacitive reactance compensation or nested multi-band loops)—achieving 2.8× wider bandwidth at identical 3.5 mm profile while honoring Rozanov L01.'
core_equation: 'Y_{\text{in}}(\omega) = \sum_{m=1}^{M}\left[R_m + j\left(\omega L_m - \frac{1}{\omega C_m}\right)\right]^{-1} + \frac{1}{j\eta_d\tan(k_d h)}'
prerequisites: ['C02', 'C10', 'C19']
related_concepts: ['C43', 'C44', 'C45', 'C48', 'C49']
related_limits: ['L01', 'L02', 'L06', 'L11', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?preset=xband-fr4&theta=0']
blog_links: []
references: ['costa2010', 'costa2012', 'wang2023', 'rozanov2000', 'rashid2022', 'rashid2026']
aliases: ['Circuit-Analog Absorber', 'CA Absorber', 'Multi-Resonant Absorber', 'Resistive HIS Absorber', 'Metamaterial Absorber']
---

## Lead Definition

**Circuit-Analog (CA) and multi-resonant metasurface absorbers** replace the uniform, purely resistive film of a [[C44|Salisbury screen]] with a patterned periodic metasurface carrying **both resistance ($R_m$) and frequency-selective reactance ($L_m, C_m$)** [@costa2010; @wang2023]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Two complementary design philosophies fall under this umbrella:
1. **Broadband CA absorbers:** Use a resistively loaded high-impedance surface (resistive ink, ITO, or lumped chip resistors, $R \approx 180\text{–}350\;\Omega$) whose **capacitive reactance compensates the inductive grounded slab** across an octave or more—dramatically outperforming a Salisbury screen at the same thickness [@costa2010].
2. **Multi-band discrete absorbers:** Nest $M$ concentric metallic loops/resonators (e.g., 6-band single-layer $2.4\;\text{mm}$ FR-4 [@rashid2026]) to allocate scarce [[L01|Rozanov]] integral budget selectively into targeted communication or radar bands!

## Physical Intuition & Mechanism

- **Broadband reactance compensation:** Below $\lambda_d/4$, a PEC-backed slab looks *inductive* ($B_d < 0$). A Salisbury resistor adds zero susceptance ($B_s = 0$), so mismatch grows rapidly away from $\lambda_d/4$. A patterned CA patch adds *capacitive* susceptance ($B_s > 0$) that tracks $-B_d(\omega)$ across a wide frequency span—flattening $\operatorname{Im}(Y_{\text{in}}) \approx 0$ while $R \approx 280\;\Omega$ damps $Q$ smoothly across $9\text{–}31\;\text{GHz}$!
- **Multi-band selective budgeting:** Instead of chasing impossible continuous $2\text{–}18\;\text{GHz}$ absorption on thin FR-4 (which requires $h \ge 7.77\;\text{mm}$ per [[L01]]), nesting multiple resonators creates sharp parallel-$RLC$ absorption bands whose *active* $\Delta\lambda$ fits cleanly inside $1.6\text{–}2.4\;\text{mm}$ FR-4 [@rashid2026; @rashid2022].

![Two-panel schematic of Circuit-Analog (CA) & Multi-Resonant Metasurface Absorbers (C46). Left: reactance-compensation principle for broadband resistive CA patches vs. nested multi-band loops allocating scarce Rozanov L01 budget selectively. Right: exact absorption spectra A(f) comparing 3.5 mm foam CA absorber (R = 280 Ω, L = 2.0 nH, C = 0.06 pF; 9.1–31.3 GHz, 110% FBW), 3.57 mm FR-4 Salisbury (39.7% FBW), and 1.6 mm thin FR-4 single-band (13.3% FBW).](diagrams/c46-circuit-analog-ca-multi-resonant-metasurface-absorbers.svg)

## Mathematical Formulation

Modeling the patterned top layer with $M$ parallel series-$RLC$ branches ([[C19]]) over a grounded slab of thickness $h$ and complex permittivity $\varepsilon_{r,c} = \varepsilon_r(1 - j\tan\delta)$ gives:

$$
Y_s(\omega) = \sum_{m=1}^{M}\frac{1}{R_m + j\!\left(\omega L_m - \dfrac{1}{\omega C_m}\right)}, \qquad
Y_{\text{in}}(\omega, \theta) = Y_s(\omega) + \frac{1}{j\,\eta_d^{(p)}(\theta)\tan(k_{z,d} h)}
$$

For **broadband single-layer CA synthesis**, minimizing the reflection integral subject to [[L01|Rozanov's bound]] yields the optimal damping rule of thumb (on low-$\varepsilon_r$ foam spacers):

$$
R \approx 0.7\,\eta_0\text{–}0.95\,\eta_0 \;\;(260\text{–}360\;\Omega), \qquad h \approx 0.09\text{–}0.15\,\lambda_0
$$

*(Note: in **double-resonance** designs, choosing $L, C$ so the sheet passes through series resonance *slightly above* the slab's $\lambda_d/4$ pole creates two distinct reflection zeros in the Smith Chart—widening bandwidth past the single-pole [[L02|Bode–Fano]] curve!)*

### SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $R_m, L_m, C_m$ | Branch $RLC$ elements | $\Omega, \text{H}, \text{F}$ | Mode resistance (ink/chip/Cu), inductance, gap capacitance |
| $M$ | Number of nested resonators | — | Controls number of absorption peaks/zeros |
| $d_{\min}$ | Rozanov minimum thickness | $\text{m}$ | $\approx |S_{11,\text{dB}}|\Delta\lambda_{\text{active}} / (171.45\mu_s)$ |

## Regime of Validity & Physical Limits

- **Rozanov causal ceiling ([[L01]]):** CA absorbers routinely achieve $40\%\text{–}85\%$ of Rozanov's ultimate integral bound—**never $>100\%$** [@rozanov2000; @wang2023]!
- **Bode–Fano trade-off ([[L02]]):** Trying to force deeper return loss ($-20\;\text{dB}$ vs. $-10\;\text{dB}$) shrinks fractional bandwidth proportionally.
- **Floquet / Wood–Rayleigh purity ([[L04]], [[C18]]):** Keep unit-cell period $p \le \lambda_{\min}/3$ at the *highest* operating frequency ($f_{\max}$), and ensure spacer $h \gtrsim p/(2\pi)$ so higher-order evanescent modes decay cleanly.
- **Resistor realization:** Lumped SMD chip resistors work well below $\sim 12\text{–}15\;\text{GHz}$; above X-band, parasitic pad capacitance/inductance favors **screen-printed carbon/resistive ink** or **ITO/TaN thin films** [@costa2010; @wang2023].

## Design Guidelines & Engineering Trade-offs

| Architecture | Spacer | Typical $h$ | $-10\;\text{dB}$ FBW | Fabrication Cost |
| :--- | :--- | :---: | :---: | :--- |
| **Narrowband single-layer FR-4** | FR-4 | $1.6\;\text{mm}$ ($10\;\text{GHz}$) | $10\text{–}16\%$ | Very low (standard PCB) |
| **Multi-band nested FR-4** | FR-4 | $1.6\text{–}2.4\;\text{mm}$ | $4\text{–}6$ discrete bands | Very low [@rashid2026] |
| **Broadband resistive CA (1-layer)** | Foam | $3.5\text{–}5.0\;\text{mm}$ | **$90\text{–}115\%$** | Moderate (resistive ink/chip-R) [@costa2010] |
| **Anti-reflective dual-layer CA** | FR-4 / Air | $3\text{–}6\;\text{mm}$ | $>120\%$ (Ku/X) | Moderate [@rashid2022] |

## Worked Example: Broadband $3.5\;\text{mm}$ CA Foam Absorber vs. Salisbury

Comparing three absorbers across $2\text{–}35\;\text{GHz}$:

1. **Broadband resistive CA on $3.5\;\text{mm}$ foam ($\varepsilon_r = 1.05$, $\tan\delta = 0.001$):** With $R = 280\;\Omega$, $L = 2.0\;\text{nH}$, $C = 0.06\;\text{pF}$, $-10\;\text{dB}$ absorption spans **$9.09\text{–}31.28\;\text{GHz}$** (**$\text{FBW} = 109.9\%$**!).
   - **Rozanov audit ([[L01]]):** Over the $-10\;\text{dB}$ band, $\Delta\lambda = \lambda(9.09) - \lambda(31.28) = 32.98 - 9.58 = 23.40\;\text{mm} \implies d_{\min,\text{box}} = \frac{10\times 23.40}{171.45} = \mathbf{1.36\;\text{mm}}$ vs. $h = 3.50\;\text{mm}$ (**$39.0\%$ box utilization**; integrating the full absorption tails across $1\text{–}41\;\text{GHz}$ raises the exact integral bound to **$2.50\;\text{mm}$, $71.5\%$**, still strictly below $h$!).
2. **Comparison at identical $\sim 3.5\;\text{mm}$ thickness:** The $3.57\;\text{mm}$ FR-4 Salisbury screen ([[C44]]) delivers only **$39.7\%$ FBW** ($8.03\text{–}12.00\;\text{GHz}$)—so capacitive reactance compensation expands bandwidth by **$2.8\times$**!
3. **Comparison with $1.6\;\text{mm}$ thin FR-4 ([[C19]]):** Delivers **$13.3\%$ FBW** ($9.41\text{–}10.74\;\text{GHz}$) using pure copper + FR-4 dielectric loss with zero resistive ink.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article covering broadband reactance compensation vs. multi-band nested loops, damping synthesis rule, custom two-panel SVG schematic, verified citations (`costa2010`, `costa2012`, `wang2023`, `rozanov2000`, `rashid2022`, `rashid2026`), and exact 3.5 mm CA vs. Salisbury Rozanov audit. |
