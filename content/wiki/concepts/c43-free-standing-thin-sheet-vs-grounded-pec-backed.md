---
id: 'C43'
type: 'concept'
slug: 'free-standing-thin-sheet-vs-grounded-pec-backed'
title: 'Free-Standing Thin-Sheet vs. Grounded (PEC-Backed) Absorbers'
short_title: 'Free-Standing Thin-Sheet vs. Grounded…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Establishes the electromagnetic energy balance with and without a ground plane—proving why a purely electric unbacked sheet tops out at 50% absorption (L06) while PEC backing unlocks 100% absorption.'
core_equation: 'A_{\text{free}} = \frac{4x}{(1+2x)^2} \le 0.50, \qquad A_{\text{PEC}}(\lambda_d/4) = \frac{4x}{(1+x)^2} \le 1.00 \quad (x = R_s/\eta_0)'
prerequisites: ['C02', 'C10']
related_concepts: ['C01', 'C14', 'C19', 'C44', 'C46', 'C47']
related_limits: ['L01', 'L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['radi2015', 'landy2008', 'thongrattanasiri2012', 'wang2023']
aliases: ['Free-Standing Sheet', 'PEC-Backed Absorber', '50% Limit', 'Transparent Absorber']
---

## Lead Definition

Comparing **free-standing thin-sheet absorbers** (no ground plane, $T \neq 0$) against **grounded (PEC-backed) absorbers** ($T = 0$) establishes the foundational energy-balance distinction of all electromagnetic absorption engineering [@radi2015; @wang2023]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

For a single ultrathin, non-magnetic, purely electric resistive sheet of resistance $R_s$ suspended in free space, tangential $\mathbf{E}$-field continuity forces **$T = 1 + R$**, strictly capping absorption at **$A_{\max} = 50\%$** (reached at $R_s = \eta_0/2 \approx 188.4\;\Omega/\text{sq}$, [[L06]]). Blocking transmission with a **PEC ground plane** (or adding a balanced magnetic dipole response, [[C14]]) breaks the $50\%$ ceiling and unlocks **$100\%$ perfect absorption**!

## Physical Intuition & Mechanism

- **Why an unbacked sheet stops at $50\%$:** An induced electric surface current $\mathbf{J}_s$ radiates **symmetrically** into both forward ($+z$) and backward ($-z$) half-spaces. When $R_s = \eta_0/2$, the sheet reflects $25\%$ ($R = -0.5$) and transmits $25\%$ ($T = +0.5$), dissipating the remaining **$50\%$** as heat! Making $R_s$ smaller reflects more; making $R_s$ larger lets more transmit straight through [@radi2015; @thongrattanasiri2012].
- **How a PEC ground plane doubles absorption to $100\%$:** Placing a solid metallic backing a quarter-wavelength behind the sheet eliminates transmission ($T = 0$) and presents an open circuit ($Y_d = 0$) at the sheet plane, allowing $R_s = \eta_0 \approx 376.7\;\Omega/\text{sq}$ to match free space with **$R = 0, T = 0 \implies A = 100\%$** ([[C44]]).
- **Two ground-free ways past $50\%$:** (1) Balanced electric + magnetic dipoles (**Huygens' absorber**, [[C14]], [@radi2015; @landy2008]) or (2) **coherent two-sided illumination** ([[C47|CPA]], [@chong2010]).

![Two-panel schematic comparing Free-Standing Thin-Sheet vs. Grounded (PEC-Backed) Absorbers (C43). Left: energy balance schematics showing the 25% reflected / 25% transmitted / 50% absorbed split at R_s = 188.4 Ω/sq (Limit L06) vs. 0% reflected / 0% transmitted / 100% absorbed PEC-backed Salisbury screen at R_s = 376.7 Ω/sq. Right: exact absorption, reflection, and transmission curves vs. log-scale R_s/η₀.](diagrams/c43-free-standing-thin-sheet-vs-grounded-pec-backed.svg)

## Mathematical Formulation

Define normalized sheet resistance $x = R_s / \eta_0$ ($\eta_0 = 376.73\;\Omega$).

1. **Free-standing electric sheet in air ([[C02]], [[L06]]):**
   $$
   R = \frac{-1}{1 + 2x}, \qquad T = \frac{2x}{1 + 2x} = 1 + R, \qquad A_{\text{free}} = 1 - |R|^2 - |T|^2 = \frac{4x}{(1 + 2x)^2}
   $$
   Differentiating $dA_{\text{free}}/dx = 0$ yields the unique maximum **$x = 0.5$** ($R_s = \eta_0/2 \approx 188.4\;\Omega/\text{sq}$), giving $A_{\max} = \mathbf{0.50}$ ($50\%$). *(Note: placing the sheet atop a dielectric half-space $n_s$ slightly raises the limit to $\frac{n_s}{n_s + 1}$ when illuminated from the dense medium, or $\frac{1}{n_s + 1}$ from air!)*
2. **PEC-backed quarter-wave absorber ($h = \lambda_d/4 \implies Y_d = 0$, $T = 0$):**
   $$
   \Gamma = \frac{x - 1}{x + 1}, \qquad A_{\text{PEC}} = 1 - |\Gamma|^2 = \frac{4x}{(1 + x)^2}
   $$
   Maximum **$A = 1.00$ ($100\%$)** occurs at **$x = 1.0$** ($R_s = \eta_0 \approx 376.7\;\Omega/\text{sq}$).

### SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $x = R_s/\eta_0$ | Normalized sheet resistance | — | Ratio of sheet resistance to free space |
| $R, T, A$ | Refl., trans., and absorptance | — | Energy balance: $|R|^2 + |T|^2 + A = 1$ |
| $A_{\max}$ | Maximum power absorption | — | $0.50$ (unbacked electric) vs. $1.00$ (PEC / Huygens) |

## Regime of Validity & Physical Limits

- **Free-standing electric ceiling ([[L06]]):** Applies strictly to any thin *non-magnetic* sheet illuminated from **one side** in air (graphene, ITO, resistive FSS, single copper layer).
- **Slotted-ground leakage trap ([[L01]]):** If a "grounded" absorber punches large slots into its back plane, $T \neq 0$ allows power to leak out the rear port—making `1 − |S11|²` falsely violate [[L01|Rozanov's bound]]! Always report `A = 1 − |S11|² − |S21|²`.
- **Bandwidth & thickness ([[L01]], [[L02]], [[L11]]):** PEC-backed broadband absorbers cannot beat Rozanov's minimum thickness $d_{\min} \approx |S_{11,\text{dB}}|\Delta\lambda/(171.45\mu_s)$.

## Design Guidelines & Engineering Trade-offs

| Absorber Class | Max $A$ | Transparent? | Min. Thickness | Typical Use |
| :--- | :---: | :---: | :---: | :--- |
| **Unbacked resistive film (ITO/graphene)** | $50\%$ | Yes (optical) | Ultrathin ($\ll \lambda$) | EMI shielding windows, broad low-profile loss |
| **PEC-backed [[C44\|Salisbury]] / [[C46\|CA]]** | $100\%$ | No (opaque) | [[L01\|Rozanov]]-bound | Radar stealth panels, anechoic liners |
| **All-dielectric / Huygens ([[C14]])** | $100\%$ | Out-of-band | Sub-$\lambda$ (resonant) | Window-transparent narrowband absorbers [@radi2015] |

## Worked Example: Auditing Sheet Resistance Errors ($R_s$ Sweep)

For a free-standing ITO film vs. a $\lambda_d/4$ PEC-backed Salisbury screen:

| Sheet Resistance $R_s$ | $x = R_s/\eta_0$ | Free-Standing $\|R\|^2$ / $\|T\|^2$ / $A$ | PEC-Backed $A_{\text{PEC}}$ |
| :---: | :---: | :---: | :---: |
| **$37.7\;\Omega/\text{sq}$** | $0.10$ | $69.4\%$ / $2.8\%$ / $27.8\%$ | $33.1\%$ |
| **$94.2\;\Omega/\text{sq}$** | $0.25$ | $44.4\%$ / $11.1\%$ / $44.4\%$ | $64.0\%$ |
| **$188.4\;\Omega/\text{sq}$** | **$0.50$** | $25.0\%$ / $25.0\%$ / **$50.0\%$** | $88.9\%$ |
| **$376.7\;\Omega/\text{sq}$** | **$1.00$** | $11.1\%$ / $44.4\%$ / $44.4\%$ | **$100.0\%$** |
| **$753.5\;\Omega/\text{sq}$** | $2.00$ | $4.0\%$ / $64.0\%$ / $32.0\%$ | $88.9\%$ |

Notice that a designer who accidentally orders **$188\;\Omega/\text{sq}$** instead of $377\;\Omega/\text{sq}$ for a Salisbury screen still achieves **$88.9\%$** absorption (nearly $-10\;\text{dB}$!), whereas putting a $377\;\Omega/\text{sq}$ Salisbury film in free space yields only **$44.4\%$**.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with exact unbacked vs. PEC-backed power balance ($e^{+j\omega t}$), proof of $50\%$ limit at $188.4\;\Omega/\text{sq}$, custom two-panel SVG schematic, verified citations (`radi2015`, `landy2008`, `thongrattanasiri2012`, `wang2023`), and quantitative $R_s$ audit table. |
