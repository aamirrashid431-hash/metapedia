---
id: 'C44'
type: 'concept'
slug: 'salisbury-screen-quarter-wave-interference-theory'
title: 'Salisbury Screen & Quarter-Wave Interference Theory'
short_title: 'Salisbury Screen & Quarter-Wave…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'complete'
last_updated: '2026-12-28'
summary: 'The canonical textbook RF absorber: placing a 376.7 Ω/sq resistive sheet λ_d/4 above a PEC ground plane creates an open-circuit stub (Y_d = 0) and destructive interference yielding 100% absorption.'
core_equation: 'R_s = \eta_0 \approx 376.73\;\Omega/\text{sq}, \qquad h = \frac{\lambda_0}{4\sqrt{\varepsilon_r}}'
prerequisites: ['C02', 'C10']
related_concepts: ['C19', 'C43', 'C45', 'C46', 'C48']
related_limits: ['L01', 'L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['fante1988', 'wang2023', 'rozanov2000', 'radi2015']
aliases: ['Salisbury Screen', 'Quarter-Wave Absorber', 'Dallenbach Layer', 'Interference Absorber']
---

## Lead Definition

The **Salisbury screen** is the canonical textbook benchmark for all resonant electromagnetic absorbers: it places a uniform, purely resistive thin sheet of surface resistance **$R_s = \eta_0 \approx 376.73\;\Omega/\text{sq}$** a **quarter dielectric wavelength ($h = \lambda_d/4 = \lambda_0/[4\sqrt{\varepsilon_r}]$)** in front of a PEC ground plane [@fante1988; @wang2023]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

At design frequency $f_0$, the short-circuited $\lambda_d/4$ stub transforms the PEC short ($Z = 0$) into an **exact open circuit** ($Z_d \to \infty$, $Y_d = 0$), presenting $Z_{\text{in}}(f_0) = R_s = \eta_0$ to free space—yielding **$100\%$ absorption** ($S_{11} = -\infty\;\text{dB}$) and cleanly demonstrating parallel admittance cancellation on the Smith Chart.

## Physical Intuition & Mechanism

Two equivalent pictures explain why a Salisbury screen extinguishes reflection completely:

1. **Circuit / Smith Chart view:** The resistive sheet ($Y_s = 1/\eta_0$) sits in parallel with the grounded dielectric stub ($Y_d = -j\eta_d^{-1}\cot(k_d h)$). At $k_d h = \pi/2$, $\cot(\pi/2) = 0$ so $Y_d = 0$—leaving the bare $376.7\;\Omega/\text{sq}$ resistor matched directly to free space ($\Gamma = 0$, dead center of the Smith Chart)! Below $f_0$, the stub is inductive (lower half of admittance Smith Chart); above $f_0$, it turns capacitive.
2. **Quarter-wave Fabry–Pérot interference view:** With $R_s = \eta_0$, the front shunt sheet alone gives $\Gamma_s = -1/3$ and transmits $t_s = 2/3$ toward the PEC. Each round trip of $2h = \lambda_d/2$ ($e^{-j\pi} = -1$) plus the PEC flip ($-1$) gives a net factor of $+1$, so the summed multiple bounces emerge as $+t_s^2 / (1 - \Gamma_s) = +(4/9)/(4/3) = +1/3$—cancelling $\Gamma_s = -1/3$ strictly to zero [@fante1988].

![Two-panel schematic of the Salisbury Screen & Quarter-Wave Interference Theory (C44). Left: physical stackup (376.7 Ω/sq resistive sheet, λ_d/4 dielectric spacer, PEC backing) with wave-path phase summary and exact 10 GHz Foam vs. FR-4 trade-offs. Right: exact absorption spectra A(f) across 2–20 GHz comparing Foam (εᵣ = 1.05, h = 7.31 mm, 73.4% BW, 45° drift +38%!) against FR-4 (εᵣ = 4.4, h = 3.57 mm, 39.7% BW, 45° drift +6%!).](diagrams/c44-salisbury-screen-quarter-wave-interference-theory.svg)

## Mathematical Formulation

For a non-magnetic spacer ($\varepsilon_{r,c} = \varepsilon_r(1 - j\tan\delta)$) of thickness $h$ illuminated at angle $\theta$ ($k_{z,d} = k_0\sqrt{\varepsilon_{r,c} - \sin^2\theta}$):

$$
Z_d^{(p)}(\omega, \theta) = j\,\eta_d^{(p)}\tan(k_{z,d} h), \qquad
Y_{\text{in}}^{(p)}(\omega, \theta) = \frac{1}{R_s} + \frac{1}{Z_d^{(p)}(\omega, \theta)}, \qquad
A^{(p)} = 1 - \left|\frac{1 - \eta_0^{(p)} Y_{\text{in}}^{(p)}}{1 + \eta_0^{(p)} Y_{\text{in}}^{(p)}}\right|^2
$$

At normal incidence on a lossless air spacer ($\varepsilon_r = 1$, $R_s = \eta_0$), setting $|\Gamma|^2 = 0.10$ ($-10\;\text{dB}$ absorption) gives the exact **closed-form fractional bandwidth**:

$$
|\Gamma|^2 = \left|\frac{j\cot(k_0 h)}{2 - j\cot(k_0 h)}\right|^2 = \frac{\cot^2(k_0 h)}{4 + \cot^2(k_0 h)} \le 0.10 \iff |\cot(k_0 h)| \le \frac{2}{3}
$$

Thus $k_0 h = \frac{\pi}{2} \pm \arctan(2/3) = 90^\circ \pm 33.7^\circ$, giving a **benchmark $-10\;\text{dB}$ FBW of $\frac{2\times 33.7^\circ}{90^\circ} = \mathbf{74.9\%}$** (in an air spacer, $h = \lambda_0/4 = 7.50\;\text{mm}$ at $10\;\text{GHz}$)—and for a dielectric spacer of permittivity $\varepsilon_r$, bandwidth shrinks approximately as $1/\sqrt{\varepsilon_r}$ while thickness shrinks by the exact same factor, leaving the **[[L01|Rozanov]] area product unchanged** [@rozanov2000; @fante1988]!

Odd-harmonic absorption peaks recur at $3f_0, 5f_0, \dots$ (where $h = (2m+1)\lambda_d/4$), separated by zero-absorption nulls at $2f_0, 4f_0, \dots$ (where $h = m\lambda_d/2$ shorts out the resistive sheet).

### SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $R_s$ | Sheet resistance | $\Omega/\text{sq}$ | Matched at $\eta_0 \approx 376.73\;\Omega/\text{sq}$ |
| $h$ | Quarter-wave spacer thickness | $\text{m}$ | $\lambda_0/(4\sqrt{\varepsilon_r})$ |
| $k_{z,d}$ | Normal wavenumber in spacer | $\text{rad/m}$ | $k_0\sqrt{\varepsilon_{r,c} - \sin^2\theta}$ |
| $f_0$ | Fundamental absorption frequency | $\text{Hz}$ | Repeats at $3f_0, 5f_0, \dots$ |

## Regime of Validity & Physical Limits

- **Rozanov causal ceiling ([[L01]]):** A single-layer air Salisbury screen uses $\sim 55\text{–}60\%$ of the theoretical Rozanov integral; raising $\varepsilon_r$ shrinks $h$ *without* reducing the fundamental thickness–bandwidth ratio [@rozanov2000].
- **Oblique blue-shift ([[C48]]):** On foam ($\varepsilon_r \approx 1$), $\cos\theta$ reduces effective electrical thickness by $29\%$ at $45^\circ$, driving $f_0$ sharply upward from $10.0$ to **$13.8\;\text{GHz}$**!
- **Beating Salisbury bandwidth:** Adding a second sheet yields a [[C45|Jaumann]] stack; making the front sheet *capacitively resonant* yields a [[C46|circuit-analog (CA) absorber]] that achieves wider BW at **half the thickness**.

## Design Guidelines & Engineering Trade-offs

| Spacer Choice ($10\;\text{GHz}$) | Thickness $h$ | $-10\;\text{dB}$ Band (FBW) | $45^\circ$ TE Peak Shift | Best Use |
| :--- | :---: | :---: | :---: | :--- |
| **Air / Foam ($\varepsilon_r = 1.05$)** | $7.31\;\text{mm}$ | $6.33\text{–}13.67\;\text{GHz}$ ($73.4\%$) | **$13.81\;\text{GHz}$ ($+38.1\%$!)** | Normal-incidence broadband reference |
| **FR-4 ($\varepsilon_r = 4.4$, $\tan\delta=0.02$)** | $3.57\;\text{mm}$ | $8.03\text{–}12.00\;\text{GHz}$ ($39.7\%$) | **$10.60\;\text{GHz}$ ($+6.0\%$)** | Compact angularly stable narrowband baseline |

## Worked Example: Exact $10\;\text{GHz}$ Salisbury Screen Comparison

Verifying Foam ($\varepsilon_r = 1.05, \tan\delta = 0.001$) vs. FR-4 ($\varepsilon_r = 4.4, \tan\delta = 0.02$) with $R_s = 376.73\;\Omega/\text{sq}$ at $10.0\;\text{GHz}$:

1. **Foam ($h = 7.31\;\text{mm}$):** $-10\;\text{dB}$ band **$6.33\text{–}13.67\;\text{GHz}$** ($\text{FBW} = \mathbf{73.4\%}$). At $\theta = 45^\circ$, TE peaks at $97.0\%$ @ **$13.81\;\text{GHz}$** (TM: $97.1\%$ @ $13.82\;\text{GHz}$); at $60^\circ$, TE/TM drop to **$88.8\%\text{–}89.0\%$ @ $18.7\;\text{GHz}$**!
2. **FR-4 ($h = 3.57\;\text{mm}$):** $-10\;\text{dB}$ band **$8.03\text{–}12.00\;\text{GHz}$** ($\text{FBW} = \mathbf{39.7\%}$). At $\theta = 45^\circ$, TE stays locked at $96.5\%$ @ **$10.60\;\text{GHz}$** (TM: $97.7\%$ @ $10.65\;\text{GHz}$); even at $60^\circ$, TE/TM peak at $87.8\%\text{–}90.1\%$ @ $10.95\text{–}11.07\;\text{GHz}$!
*(Check MetaLab's `Salisbury · Foam` vs. `Salisbury · FR-4` presets to visualize this shift live!)*

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with closed-form $-10\;\text{dB}$ FBW proof ($74.9\%$ in air), oblique TE/TM transmission-line equations, custom two-panel SVG schematic, verified citations (`fante1988`, `wang2023`, `rozanov2000`, `radi2015`), and exact 10 GHz Foam vs. FR-4 audit. |
