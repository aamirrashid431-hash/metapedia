---
id: 'C20'
type: 'concept'
slug: 'foster-s-reactance-theorem-non-foster-circuits'
title: 'Foster''s Reactance Theorem & Non-Foster Circuits'
short_title: 'Foster''s Reactance Theorem & Non-Foster…'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Proves why passive lossless metasurfaces must obey dX/dω > 0—driving Rozanov, Bode–Fano, and Chu bandwidth limits—and shows how active negative-L/C NIC circuits invert reactance slope at the cost of power, noise, and stability.'
core_equation: '\frac{dX(\omega)}{d\omega} \ge \frac{|X(\omega)|}{\omega} > 0 \quad (\text{passive lossless})'
prerequisites: ['C02', 'C04']
related_concepts: ['C19', 'C46', 'C63']
related_limits: ['L01', 'L02', 'L03', 'L04', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['foster1924', 'wang2023', 'chu1948', 'fano1950']
aliases: ['Foster Reactance Theorem', 'Non-Foster Metasurface', 'Negative Capacitance', 'Negative Inductor', 'NIC']
---

## Lead Definition

**Foster's reactance theorem** [@foster1924] states that the input reactance $X(\omega)$ and susceptance $B(\omega)$ of *any* passive, linear, time-invariant, lossless one-port network—including lossless FSS sheets, metasurface antennas, and grounded dielectric slabs—must **increase strictly monotonically with frequency ($dX/d\omega > 0$, $dB/d\omega > 0$)** between poles [@foster1924; @wang2023]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Because passive reactance slopes are *always positive*, a passive metasurface can never cancel a slab's or antenna's dispersive reactance across arbitrary bandwidth—directly underlying **[[L01|Rozanov]]**, **[[L02|Bode–Fano]]**, and **[[L03|Chu]]**! Active **Non-Foster circuits** (Negative Impedance Converters, NICs) synthesize effective $-L$ or $-C$ elements with **$dX/d\omega < 0$**, bypassing passive limits at the expense of DC power, added noise, and potential instability [@wang2023].

## Physical Intuition & Mechanism

- **Energy-positivity root:** Stored electric ($W_e \ge 0$) and magnetic ($W_m \ge 0$) energies are strictly non-negative in passive media. Both an inductor ($X = +\omega L \implies dX/d\omega = +L > 0$) and a capacitor ($X = -1/(\omega C) \implies dX/d\omega = +1/(\omega^2 C) > 0$) curve *upward* vs. frequency! Trying to flatten an inductive grounded slab ($+L$) with a passive capacitor ($-1/\omega C$) cancels $X$ at *one* frequency $\omega_0$, yet their *slopes add together* ($+L + 1/(\omega_0^2 C)$), sharpening resonance!
- **How Non-Foster NICs cheat Foster:** A cross-coupled transistor pair (Linvill NIC) flips current polarity so $Z_{\text{NIC}} = -Z_{\text{load}}$. Connecting a positive capacitor $+C$ yields **$Z_{\text{NIC}} = +j/(\omega C)$** ($dX/d\omega = -1/(\omega^2 C) < 0$), tracking and cancelling a real patch's $-1/(\omega C)$ over *octaves*!

![Two-panel schematic of Foster's Reactance Theorem & Non-Foster Circuits (C20). Left: Foster positive-slope theorem (from W_e + W_m > 0, driving L01–L03) contrasted with active NIC negative-slope cancellation (−C, −L) and stability/noise risks. Right: exact reactance X(ω) across 6–14 GHz comparing passive series LC (L = 2.5 nH, C = 0.1 pF, dX/dω > 0), ideal active NIC (−LC, dX/dω < 0), and broadband flat X_net = 0.](diagrams/c20-foster-s-reactance-theorem-non-foster-circuits.svg)

## Mathematical Formulation

### 1. Foster's Exact Energy Inequality (Lossless Passive 1-Port [@foster1924])
For any lossless passive network driven by sinusoidal current $I$ under $e^{+j\omega t}$:

$$
\frac{dX(\omega)}{d\omega} = \frac{4(W_m + W_e)}{|I|^2} \ge \frac{4|W_m - W_e|}{|I|^2} = \frac{|X(\omega)|}{\omega} > 0
$$

Equivalently, all zeros and poles of $X(\omega)$ lie on the real frequency axis and **strictly alternate** (interlace), guaranteeing no negative slope anywhere except instantaneous jumps from $+\infty$ to $-\infty$ at poles!

### 2. Active Non-Foster Cancellation Condition
To cancel a passive patch or dipole capacitance $C_p$ and inductance $L_p$ across a wideband range, an ideal NIC must supply:

$$
Z_{\text{NIC}}(\omega) = -j\omega L_p + \frac{j}{\omega C_p} \implies \frac{dX_{\text{NIC}}}{d\omega} = -L_p - \frac{1}{\omega^2 C_p} < 0
$$

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $X(\omega), B(\omega)$ | Reactance / susceptance | $\Omega, \text{S}$ | Imaginary part of $Z = R + jX$ or $Y = G + jB$ |
| $W_e, W_m$ | Time-average stored energies | $\text{J}$ | Always $\ge 0$ in passive media |
| $Z_{\text{NIC}}$ | Active NIC input impedance | $\Omega$ | Synthesizes $-C$ or $-L$ using DC-powered gain |

## Regime of Validity & Physical Limits

- **Lossy passive exception (small window):** Near a *highly lossy* resonance (anomalous dispersion!), $dX/d\omega$ can briefly dip negative inside the loss band—without violating passivity, because dissipation replaces stored energy (still bounded by [[L01|Rozanov]] & [[L02|Bode–Fano]]!).
- **Fundamental stability constraint:** Non-Foster loaded antennas and metasurfaces are conditionally unstable! Connecting a $-C$ that exceeds the patch's actual $+C_p$ pushes a closed-loop pole across the imaginary axis, turning the metasurface into an oscillator!
- **Frequency ceiling:** Transistor phase lag and parasitic lead inductance limit practical rf-stable Non-Foster metasurfaces primarily below **$\sim 1\text{–}5\;\text{GHz}$** [@wang2023].

## Design Guidelines & Engineering Trade-offs

| Approach | Slope $dX/d\omega$ | Beats L01–L03? | Main Drawback |
| :--- | :---: | :---: | :--- |
| **Passive Foster ($+L, +C$)** | $> 0$ always | No | Bandwidth bounded by thickness/size |
| **Passive lossy dispersion** | Local $< 0$ near peak | No | Sacrifices efficiency to heat |
| **Active Non-Foster NIC** | **$< 0$ broadband** | **Yes (powered!)** | Oscillation, noise figure, DC power, $<5\;\text{GHz}$ |

## Worked Example: Reactance Slope of a $10\;\text{GHz}$ Patch Meta-Atom

For a passive patch equivalent series tank with $L = 2.5\;\text{nH}$ and $C = 0.10\;\text{pF}$:
1. Center resonance: $f_0 = \frac{1}{2\pi\sqrt{LC}} = \mathbf{10.07\;\text{GHz}}$.
2. Minimum passive Foster slope at $10\;\text{GHz}$ ($\omega_0 = 6.283 \times 10^{10}\;\text{rad/s}$):
   $$
   \left.\frac{dX}{d\omega}\right|_{10\,\text{GHz}} = L + \frac{1}{\omega_0^2 C} = 2.50 + 2.53 = \mathbf{5.03\;\Omega / (\text{Grad/s})}
   $$
3. Exact Non-Foster compensation requires an active NIC presenting **$L_{\text{neg}} = -2.5\;\text{nH}$** and **$C_{\text{neg}} = -0.10\;\text{pF}$** (slope $-5.03\;\Omega/(\text{Grad/s})$)—strictly maintaining $|C_{\text{neg}}| < C_{\text{patch}}$ margin for unconditional stability!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with Foster energy proof, passive vs. active NIC comparison, stability caveats, custom two-panel SVG schematic, verified citations (`foster1924`, `wang2023`, `chu1948`, `fano1950`), and 10 GHz worked example. |
