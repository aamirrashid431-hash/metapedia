---
id: 'C45'
type: 'concept'
slug: 'jaumann-multi-layer-graded-absorbers'
title: 'Jaumann & Multi-Layer Graded Absorbers'
short_title: 'Jaumann & Multi-Layer Graded Absorbers'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Recommended'
bloom_level: 'C5'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Cascades multiple λ_d/4 resistive sheets with tapered sheet resistance (highest at front, lowest near PEC) to expand −10 dB absorption bandwidth from 74.7% (1-layer) to 148.4% (3-layer) toward Rozanov L01.'
core_equation: 'R_{s,N} > R_{s,N-1} > \dots > R_{s,1}, \qquad h_{\text{total}} = N\,\frac{\lambda_d}{4}'
prerequisites: ['C02', 'C10']
related_concepts: ['C43', 'C44', 'C46', 'C49']
related_limits: ['L01', 'L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['wang2023', 'fante1988', 'rozanov2000', 'costa2010']
aliases: ['Jaumann Absorber', 'Multi-Layer Absorber', 'Graded Absorber', 'Tapered Resistive Stack', 'Cascade Absorber']
---

## Lead Definition

A **Jaumann absorber** generalizes the single-layer [[C44|Salisbury screen]] by cascading **$N$ uniform purely resistive sheets**, each separated by a **quarter dielectric wavelength ($\lambda_d/4$)** spacer above a PEC backing [@fante1988; @wang2023]. By tapering the sheet resistances monotonically from **highest at the air interface** to **lowest near the PEC** ($R_{s,N} > \dots > R_{s,1}$), the stack creates $N$ staggered impedance-matching loops inside the Smith Chart—expanding $-10\;\text{dB}$ bandwidth from **$74.7\%$ (1 layer)** to **$121.2\%$ (2 layers)** and **$148.4\%$ (3 layers)**! Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

## Physical Intuition & Mechanism

- **Gentle impedance transition:** A single $377\;\Omega/\text{sq}$ sheet hits free space abruptly; away from $\lambda_d/4$, the shorted stub pulls input impedance rapidly off center. Placing a high-resistance sheet ($1{,}200\;\Omega/\text{sq}$) first intercepts only part of the wave, letting lower frequencies penetrate deeper into the $600\;\Omega/\text{sq}$ and $300\;\Omega/\text{sq}$ stages—creating a **broadband multi-octave impedance taper**!
- **Thickness penalty vs. CA absorbers ([[C46]]):** Because every layer adds a full $\lambda_d/4$ spacer, a 3-layer X-band air Jaumann reaches **$22.5\;\text{mm}$** thick (only $\sim 26\%$ Rozanov box utilization!). Replacing pure resistors with capacitive-resonant **multi-layer circuit-analog (CA)** sheets ([[C46]]) achieves the *same* $2\text{–}18\;\text{GHz}$ bandwidth at roughly half the thickness [@costa2010; @wang2023]!

![Two-panel schematic of Jaumann & Multi-Layer Graded Absorbers (C45). Left: 3-layer air Jaumann stackup (1200 Ω → 600 Ω → 300 Ω sheets on 7.5 mm λ/4 spacers over PEC) showing the high-to-low taper rule. Right: exact transmission-line absorption spectra A(f) across 1–20 GHz comparing 1-layer Salisbury (74.7% FBW), 2-layer Jaumann (121.2% FBW), and 3-layer Jaumann (148.4% FBW).](diagrams/c45-jaumann-multi-layer-graded-absorbers.svg)

## Mathematical Formulation

Starting at the PEC backing ($Y_0 \to \infty$, $Z_0 = 0$) and cascading upward through $n = 1, 2, \dots, N$ layers (spacer thickness $h_n$, normal wavenumber $k_{z,n}$, sheet resistance $R_{s,n}$) under $e^{+j\omega t}$:

$$
Z_n^- = \eta_n\,\frac{Z_{n-1} + j\eta_n\tan(k_{z,n} h_n)}{\eta_n + j Z_{n-1}\tan(k_{z,n} h_n)}, \qquad
Y_n = \frac{1}{Z_n^-} + \frac{1}{R_{s,n}}, \qquad
A(\omega) = 1 - \left|\frac{1 - \eta_0 Y_N}{1 + \eta_0 Y_N}\right|^2
$$

A classic geometric-ratio design taper places $R_{s,n}$ growing outward by roughly $2\text{–}3.8\times$ per stage (e.g., `[300, 600, 1200] Ω/sq` from PEC to air for a 3-layer stack).

### SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $N$ | Number of resistive sheets | — | Sets total thickness $N\lambda_d/4$ and pole count |
| $R_{s,n}$ | $n$-th sheet resistance | $\Omega/\text{sq}$ | Tapered high (front) → low (near PEC) |
| $h_n$ | $n$-th spacer thickness | $\text{m}$ | Typically $\lambda_d/4$ at center $f_0$ |

## Regime of Validity & Physical Limits

- **Rozanov bound ([[L01]]):** Purely resistive Jaumann stacks typically reach only $20\text{–}30\%$ of Rozanov's theoretical box limit (and $\sim 55\text{–}70\%$ integrating the full tails)—well below optimized graded continuous tapers or multi-layer CA designs [@rozanov2000; @wang2023].
- **Oblique blue-shift ([[C48]]):** On air/foam spacers, all $N$ layers shift upward together by $1/\cos\theta$ at oblique angles; filling with moderate-$\varepsilon_r$ foam/honeycomb stabilizes angle at reduced bandwidth per layer.
- **Bode–Fano ripple trade-off ([[L02]]):** Widening the taper trades in-band dip depth (e.g., $-10\;\text{dB}$ ripple vs. $-20\;\text{dB}$ flat center).

## Design Guidelines & Engineering Trade-offs

| Air Stack ($f_0 = 10\;\text{GHz}$) | Sheet Resistances (PEC → Air) | Total $h$ | $-10\;\text{dB}$ Band | FBW | Box Rozanov $d_{\min}$ |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **1-layer Salisbury ([[C44]])** | `[376.7] Ω/sq` | $7.5\;\text{mm}$ | $6.26\text{–}13.72\;\text{GHz}$ | $74.7\%$ | $1.52\;\text{mm}$ ($20.3\%$) |
| **2-layer Jaumann** | `[235, 900] Ω/sq` | $15.0\;\text{mm}$ | $3.94\text{–}16.06\;\text{GHz}$ | **$121.2\%$** | $3.35\;\text{mm}$ ($22.3\%$) |
| **3-layer Jaumann** | `[300, 600, 1200] Ω/sq` | $22.5\;\text{mm}$ | $2.58\text{–}17.42\;\text{GHz}$ | **$148.4\%$** | $5.77\;\text{mm}$ ($25.7\%$) |

## Worked Example: Exact 3-Layer $2\text{–}18\;\text{GHz}$ Air Jaumann Audit

Using three $7.5\;\text{mm}$ air/foam spacers ($h_{\text{total}} = 22.5\;\text{mm}$) with resistive films ordered PEC-to-air as **`300 Ω/sq`**, **`600 Ω/sq`**, and **`1,200 Ω/sq`**:
1. Exact transmission-line cascading yields continuous $-10\;\text{dB}$ absorption from **$2.58\;\text{GHz}$ to $17.42\;\text{GHz}$** ($\text{FBW} = \mathbf{148.4\%}$ — a **$6.75\text{:}1$** bandwidth ratio!).
2. Active wavelength span is $\Delta\lambda = 116.2 - 17.2 = \mathbf{99.0\;\text{mm}}$, giving Rozanov box bound $d_{\min,\text{box}} = 10\times 99.0 / 171.45 = \mathbf{5.77\;\text{mm}}$ vs. $h = 22.5\;\text{mm}$ (**$25.7\%$** utilization — verifying huge margin to compress thickness via capacitive CA loading [[C46]]!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with recursive transmission-line formulation, taper synthesis rule, custom two-panel SVG schematic, verified citations (`wang2023`, `fante1988`, `rozanov2000`, `costa2010`), and exact 1/2/3-layer Jaumann audit. |
