---
id: 'C53'
type: 'concept'
slug: 'achromatic-dispersion-engineered-metasurface-design'
title: 'Achromatic & Dispersion-Engineered Metasurface Design'
short_title: 'Achromatic & Dispersion-Engineered…'
domain: 'Domain 6: Dispersion Engineering, Nonlocal Physics & Guided-Wave Metasurfaces'
priority: 'Recommended'
bloom_level: 'C5'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Designs broadband achromatic metalenses and antennas via joint 2D library lookup over (Φ(ω₀), τ_g), decoupling carrier phase from required absolute group delay within the L12 delay–bandwidth ceiling.'
core_equation: '\tau_g(r) = \tau_g(0) - \frac{\sqrt{r^2 + F^2} - F}{c_0}, \qquad \Delta\omega\cdot\Delta\tau_g \le \kappa'
prerequisites: ['C04', 'C08']
related_concepts: ['C26', 'C52', 'C28']
related_limits: ['L07', 'L08', 'L12', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['chen2020natrev', 'wang2018nn', 'shrestha2018', 'presutti2020']
aliases: ['Achromatic Metalens', 'Dispersion Engineering', 'Broadband Metalens', 'Phase-Dispersion Library']
---

## Lead Definition

**Achromatic and dispersion-engineered metasurface design** eliminates chromatic focal shift across a broad spectral band by synthesizing each meta-atom to hit *both* a target center-frequency phase **$\Phi(r, \omega_0)$** (modulo $2\pi$) *and* a target **absolute group delay $\tau_g(r)$** simultaneously [@wang2018nn; @shrestha2018; @chen2020natrev]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Because simple single-width nanopillars ([[C26]]) lock $\tau_g$ monotonically to $\Phi$, achieving achromatic focusing requires richer geometries—such as **coupled nanofin pairs, cross/slot dielectric pillars, or multilayer resonators**—populating a 2D $(\Phi_0, \tau_g)$ lookup library, strictly bounded by [[L12|Presutti's delay–bandwidth limit]] [@presutti2020]!

## Physical Intuition & Mechanism

- **Why standard metalenses suffer giant chromatic shift:** Rays hitting the lens edge travel *farther* to the focus ($\sqrt{R^2 + F^2}$) than rays hitting the center ($F$). An achromatic lens must *delay* the central rays by an extra pulse time $\Delta\tau_g = (\sqrt{R^2 + F^2} - F)/c_0$—independently of modulo-$2\pi$ carrier phase wrapping!
- **2D library decoupling:** Varying *two or more* geometric features (e.g., nanofin length, width, and coupled gap) spreads unit cells across a broad vertical stripe in the $(\Phi_0, \tau_g)$ plane so every radial coordinate $r$ finds an element matching both coordinates accurately [@shrestha2018; @wang2018nn].

![Two-panel schematic of Achromatic & Dispersion-Engineered Metasurface Design (C53). Left: 2D (Φ₀, τ_g) coupled-resonator lookup library vs. L12 ceiling Δω·Δτ_g ≤ κ. Right: exact required radial group delay profile τ_g(r) for an R = 25 μm, F = 50 μm (NA = 0.45) metalens showing center leading edge by Δτ_g = 19.7 fs.](diagrams/c53-achromatic-dispersion-engineered-metasurface-design.svg)

## Mathematical Formulation

### 1. Simultaneous Phase & Group-Delay Target (Normal Incidence)
For a flat achromatic metalens of focal length $F$ operating over $[\omega_{\min}, \omega_{\max}]$ centered at $\omega_0$:

$$
\Phi(r, \omega_0) = -\frac{\omega_0}{c_0}\!\left(\sqrt{r^2 + F^2} - F\right) \pmod{2\pi}, \qquad
\tau_g(r) = \tau_g(0) - \frac{\sqrt{r^2 + F^2} - F}{c_0}
$$

### 2. Fundamental Achromatic Size–Bandwidth Trade-off ([[L12]], [@presutti2020])
For a single-layer metasurface of thickness $H$ and refractive index contrast $\Delta n$, the maximum achievable center-to-edge group delay $\Delta\tau_g$ and bandwidth $\Delta\omega$ are strictly constrained by:

$$
\Delta\omega\,\Delta\tau_g \le \kappa \approx 2\pi \;\;(\text{single-layer waveguide}), \qquad
\Delta\tau_{g,\max} \approx \frac{H\,\Delta n_{\text{eff}}}{c_0}
$$

Hence, doubling lens radius $R$ at fixed $\mathrm{NA}$ doubles $\Delta\tau_g$, inevitably **halving** the achievable broadband achromatic span $\Delta\omega$ (unless pillar height $H$ scales proportionally or multi-zone Fresnel stacking is used [@chen2020natrev; @presutti2020])!

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\Delta\tau_g$ | Required center-to-edge delay | s | $(\sqrt{R^2 + F^2} - F)/c_0$ |
| $\kappa$ | Time–bandwidth bound constant | rad | Set by layer thickness $H$ & index contrast ([[L12]]) |
| $R, F, \mathrm{NA}$ | Radius, focal length, numerical aperture | m, m, — | $\mathrm{NA} = R / \sqrt{R^2 + F^2}$ |

## Regime of Validity & Physical Limits

- **Hard [[L12]] scaling law:** Large macroscopic camera lenses ($R \sim 1\;\text{cm}$) cannot be made single-layer broadband achromatic across visible light—no AI optimizer can beat $\Delta\omega\cdot\Delta\tau_g \le \kappa$!
- **Transmission efficiency dip:** Resonant coupled-fin cells providing high $\tau_g$ often suffer higher loss and steeper fabrication sensitivity ([[L15]]), dropping measured achromatic efficiency to $35\text{–}65\%$ vs. $>85\%$ for monochromatic pillars ([[C26]]) [@wang2018nn].

## Design Guidelines & Engineering Trade-offs

| Architecture | Achieved $\Delta\tau_g$ | Typical Efficiency | Best Regime |
| :--- | :---: | :---: | :--- |
| **Simple pillar ([[C26]])** | Tied to $\Phi$ | $>85\%$ | Narrowband monochromatic |
| **Coupled nanofins (1-layer)** | $15\text{–}40\;\text{fs}$ | $40\text{–}65\%$ | Small $\mu$m-scale broadband lenses [@wang2018nn; @shrestha2018] |
| **Hybrid refractive + meta** | Large (mm) | $>85\%$ | Macroscopic camera objectives [@chen2020natrev] |

## Worked Example: $R = 25\;\mu\text{m}$, $F = 50\;\mu\text{m}$ Visible Achromatic Metalens

For a compact $\mathrm{NA} = 0.447$ lens at $\lambda_0 = 550\;\text{nm}$ ($f_0 = 545\;\text{THz}$):
1. Path difference edge-to-center: $\Delta s = \sqrt{25^2 + 50^2} - 50 = \mathbf{5.90\;\mu\text{m}}$.
2. Required center-to-edge group delay: $\Delta\tau_g = 5.90\;\mu\text{m} / c_0 = \mathbf{19.69\;\text{fs}}$ (center cells must delay pulses by $19.7\;\text{fs}$ longer than edge cells!).
3. Quick [[L12]] check: $\Delta f_{\text{est}} \sim 1/(2\pi\Delta\tau_g)$ gives $\mathbf{8.1\;\text{THz}}$ per $1\;\text{rad}$ of $\kappa$—meaning $\kappa \sim 2\pi$–$4\pi$ coupled nanofins cover $\sim 50\text{–}100\;\text{THz}$ (visible band!), whereas scaling $R$ up to $2.5\;\text{mm}$ ($100\times$ larger) collapses single-layer achromatic bandwidth by $100\times$!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with joint $(\Phi_0, \tau_g)$ synthesis, Presutti L12 delay–bandwidth ceiling, custom two-panel SVG schematic, verified citations (`chen2020natrev`, `wang2018nn`, `shrestha2018`, `presutti2020`), and 550 nm metalens worked example. |
