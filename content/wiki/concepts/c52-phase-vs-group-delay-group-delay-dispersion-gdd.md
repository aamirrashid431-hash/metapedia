---
id: 'C52'
type: 'concept'
slug: 'phase-vs-group-delay-group-delay-dispersion-gdd'
title: 'Phase vs. Group Delay & Group-Delay Dispersion (GDD)'
short_title: 'Phase vs. Group Delay & Group-Delay…'
domain: 'Domain 6: Dispersion Engineering, Nonlocal Physics & Guided-Wave Metasurfaces'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Separates carrier phase Φ(ω₀) from group delay τ_g = −∂Φ/∂ω and group-delay dispersion GDD = −∂²Φ/∂ω²—explaining why phase-only metasurfaces suffer chromatic focal shift and wideband beam squint.'
core_equation: '\tau_g(\omega) = -\frac{\partial\Phi}{\partial\omega}, \qquad \mathrm{GDD}(\omega) = -\frac{\partial^2\Phi}{\partial\omega^2}'
prerequisites: ['C04', 'C08']
related_concepts: ['C26', 'C53', 'C60']
related_limits: ['L07', 'L08', 'L12', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['chen2020natrev', 'presutti2020', 'shrestha2018', 'wang2018nn']
aliases: ['Group Delay', 'Group-Delay Dispersion', 'GDD', 'Beam Squint', 'Chromatic Dispersion']
---

## Lead Definition

**Phase, group delay ($\tau_g$), and group-delay dispersion (GDD)** are the first three Taylor coefficients of a metasurface's spectral phase response $\Phi(\omega)$ around design frequency $\omega_0$ [@chen2020natrev; @presutti2020]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$, under which positive propagation delay corresponds to phase $\Phi(\omega) = -\omega\tau_g$—giving **$\tau_g = -\partial\Phi/\partial\omega > 0$** and **$\mathrm{GDD} = -\partial^2\Phi/\partial\omega^2$**.

Matching only carrier phase $\Phi(\omega_0)$ modulo $2\pi$ aligns wavefronts at *one* frequency, leaving wideband signals plagued by **beam squint** (steering angle drifts with $f$) and **chromatic aberration** (focal length shrinks with $\lambda$)!

## Physical Intuition & Mechanism

- **Phase velocity vs. packet velocity:** Carrier phase shifts align sinusoidal crests (allowing $2\pi$ wrapping). Group delay $\tau_g$ aligns the *arrival time of the pulse envelope* across the entire aperture—**it cannot wrap modulo $2\pi$**!
- **Why wideband beamformers squint:** A fixed linear phase ramp $\partial\Phi/\partial x = -k_0\sin\theta_0$ designed at $f_0 = 10\;\text{GHz}$ forces $\sin\theta(f) = (f_0/f)\sin\theta_0$—scanning the beam off-target by $14.1^\circ$ across $8\text{–}12\;\text{GHz}$! True-time-delay (TTD) metasurfaces eliminate squint by imparting matched group delay $\tau_g(x) = x\sin\theta_0 / c_0$ across the array [@chen2020natrev].

![Two-panel schematic of Phase vs. Group Delay & GDD (C52). Left: Taylor phase dispersion hierarchy comparing 0th-order carrier phase Φ(ω₀), 1st-order group delay τ_g = −∂Φ/∂ω, and 2nd-order GDD = −∂²Φ/∂ω². Right: exact wideband beam squint curve θ(f) for a 10 GHz 30° beamformer showing 14.1° drift across 8–12 GHz vs. flat 30° true-time delay.](diagrams/c52-phase-vs-group-delay-group-delay-dispersion-gdd.svg)

## Mathematical Formulation

Expanding the unwrapped metasurface transmission/reflection phase $\Phi(r, \omega)$ around center frequency $\omega_0$:

$$
\Phi(r, \omega) = \Phi(r, \omega_0) - \tau_g(r)\,(\omega - \omega_0) - \frac{1}{2}\,\mathrm{GDD}(r)\,(\omega - \omega_0)^2 + \mathcal{O}\!\bigl((\omega - \omega_0)^3\bigr)
$$

For a broadband beamformer pointing at $\theta_0$ (aperture coordinate $x$) and a flat achromatic metalens of focal length $F$ (radial coordinate $r$), dispersion-free operation demands simultaneously:

$$
\text{Beamformer: } \sin\theta(f) = \frac{f_0}{f}\sin\theta_0 \;\text{(phase-only)} \quad\text{vs.}\quad \tau_g(x) = \frac{x\sin\theta_0}{c_0} \;\text{(TTD)}
$$

### SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\Phi(\omega_0)$ | Carrier phase | rad | Modulo $2\pi$ alignment at center $\omega_0$ |
| $\tau_g = -\partial\Phi/\partial\omega$ | Group delay | s | Absolute pulse-envelope delay (cannot wrap!) |
| $\mathrm{GDD} = -\partial^2\Phi/\partial\omega^2$ | Group-delay dispersion | $\text{s}^2$ | Quadratic pulse chirping / broadening |

## Regime of Validity & Physical Limits

- **Delay–bandwidth product bound ([[L12]], [@presutti2020]):** Passive single-layer metasurfaces cannot deliver arbitrarily large $\tau_g$ *and* wide bandwidth $\Delta\omega$ simultaneously ($\Delta\omega\cdot\Delta\tau_g \le \kappa$)—forcing large achromatic lenses to grow thicker or accept reduced NA ([[C53]]).
- **Wigner causality:** Passive lossless resonant elements obey $\tau_g(\omega) > 0$ (related to [[C20|Foster's reactance theorem]] $dX/d\omega > 0$); apparent "negative group delay" occurs strictly inside deep lossy absorption notches.

## Design Guidelines & Engineering Trade-offs

| Dispersion Order Matched | Eliminates | Library Complexity | Typical Application |
| :--- | :--- | :--- | :--- |
| **$\Phi(\omega_0)$ only** | Single-$f$ error | 1D sweep | Narrowband CW radar / monochromatic laser |
| **$\Phi(\omega_0) + \tau_g$** | Linear focal shift & squint | 2D lookup ([[C53]]) | Broadband imaging & wideband 6G RIS |
| **$\Phi + \tau_g + \mathrm{GDD}$** | Ultrafast pulse broadening | Coupled multilayer | Femtosecond optics & THz time-domain pulses |

## Worked Example: Beam Squint Audit Across X-Band ($8\text{–}12\;\text{GHz}$)

A phase-only metasurface beamformer is programmed for $\theta_0 = 30^\circ$ ($\sin 30^\circ = 0.50$) at $f_0 = 10\;\text{GHz}$:
- At **$8\;\text{GHz}$:** $\theta = \arcsin\!\bigl(\frac{10}{8}\times 0.50\bigr) = \arcsin(0.625) = \mathbf{38.7^\circ}$ (**$+8.7^\circ$ squint!**).
- At **$10\;\text{GHz}$:** $\theta = \mathbf{30.0^\circ}$ (on target).
- At **$12\;\text{GHz}$:** $\theta = \arcsin\!\bigl(\frac{10}{12}\times 0.50\bigr) = \arcsin(0.417) = \mathbf{24.6^\circ}$ (**$-5.4^\circ$ squint!**).
Total swing is **$14.1^\circ$** across a $40\%$ fractional bandwidth—easily exceeding a $5^\circ$ pencil beamwidth unless replaced with true-time-delay resonators matching $\tau_g(x)$!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with $e^{+j\omega t}$ Taylor dispersion hierarchy, beam-squint vs. TTD proof, custom two-panel SVG schematic, verified citations (`chen2020natrev`, `presutti2020`, `shrestha2018`, `wang2018nn`), and X-band squint worked example. |
