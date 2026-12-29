---
id: 'C58'
type: 'concept'
slug: 'propagating-to-surface-wave-conversion'
title: 'Propagating-to-Surface-Wave Conversion'
short_title: 'Propagating-to-Surface-Wave Conversion'
domain: 'Domain 6: Dispersion Engineering, Nonlocal Physics & Guided-Wave Metasurfaces'
priority: 'Recommended'
bloom_level: 'C3'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Applies a super-critical phase gradient dΦ/dx > k₀ to push incident propagating waves beyond the light line (k_x > k₀), converting free-space radiation into tightly bound evanescent surface waves.'
core_equation: 'k_x = k_0\sin\theta_i + \frac{d\Phi}{dx} > k_0, \qquad \alpha_z = \sqrt{k_x^2 - k_0^2}'
prerequisites: ['C04', 'C08']
related_concepts: ['C22', 'C56', 'C57']
related_limits: ['L04', 'L07', 'L08', 'L12', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['sun2012', 'sun2019', 'yu2011', 'pendry2004']
aliases: ['Surface Wave Conversion', 'Propagating to Surface Wave', 'PW-to-SW', 'Momentum Matching Coupler']
---

## Lead Definition

**Propagating-to-surface-wave (PW-to-SW) conversion** uses a sub-wavelength phase-gradient metasurface with a **super-critical momentum kick $\xi = |d\Phi/dx| > k_0$** to drive an incident free-space plane wave strictly **beyond the light line ($|k_x| > k_0$)**, trapping it as an exponentially decaying surface wave bound to the interface [@sun2012; @sun2019]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Instead of bulky Kretschmann prisms or large end-fire horns, thin planar gradient sheets couple free-space RF/mmWave/optical beams straight into [[C56|SSPP waveguides]], integrated circuits, or planar surface-wave absorbers with **$\sim 70\%\text{–}94\%$ measured efficiency** [@sun2012]!

## Physical Intuition & Mechanism

- **Exceeding generalized Snell's critical angle:** In [[C22|generalized Snell's law]], $\sin\theta_r = \sin\theta_i + \xi/k_0$. Once $|\sin\theta_i + \xi/k_0| > 1$, there is *no real reflected angle $\theta_r$*—the wavevector normal component $k_z = \sqrt{k_0^2 - k_x^2}$ turns purely imaginary ($-j\alpha_z$), binding the wave tightly along the surface!
- **Why a matching waveguide is mandatory:** Conversion alone traps the wave *only while* it sees a guiding eigenmode matching $\beta_{\text{sw}} = k_x$ (such as a grounded slab or corrugated [[C56|SSPP]]). On a mismatched finite gradient patch, the surface wave bounces back or leaks off the far edge back into free space!

![Two-panel schematic of Propagating-to-Surface-Wave Conversion (C58). Left: incident propagating beam (k_x = k₀ sin θ_i) hitting a gradient sheet (dΦ/dx = 1.25 k₀) and emerging as a bound evanescent wave decaying over 1/α_z = 6.36 mm at 10 GHz. Right: momentum-space transfer arrow kicking k_x across the light line k_x = k₀ from the propagating zone into the bound surface-wave zone.](diagrams/c58-propagating-to-surface-wave-conversion.svg)

## Mathematical Formulation

For an incident plane wave at $\theta_i$ meeting a surface with linear phase gradient $\xi = d\Phi/dx$ ($e^{+j\omega t}$):

$$
k_x = k_0\sin\theta_i + \xi, \qquad
|k_x| > k_0 \implies k_z = -j\alpha_z = -j\sqrt{k_x^2 - k_0^2}
$$

The transverse field decays exponentially away from the surface as $E(x, z) \propto e^{-j k_x x}\,e^{-\alpha_z z}$ with $1/e$ penetration depth **$z_d = 1/\alpha_z$**. Extracting the trapped wave cleanly requires matching $\beta_{\text{sw}} = k_x$ into an adjacent guiding medium [@sun2012].

### SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\xi = d\Phi/dx$ | Phase gradient | rad/m | Supplies momentum kick beyond $k_0$ |
| $\alpha_z$ | Transverse attenuation constant | Np/m | $\sqrt{k_x^2 - k_0^2}$ (evanescent decay rate) |
| $z_d = 1/\alpha_z$ | Evanescent decay length | m | Tightness of surface confinement |

## Regime of Validity & Physical Limits

- **Ultra-fine discretization required ([[L04]]):** Supporting $\xi = 1.25\,k_0$ smoothly requires $p \le \lambda_0/6\text{–}\lambda_0/10$ so a $2\pi$ ramp covers $5\text{–}8$ sub-wavelength cells without parasitic back-diffraction!
- **Not a free absorber:** Trapping energy into a surface wave does *not* bypass [[L01|Rozanov]]—it only becomes broadband absorption if routed into a resistive termination or lossy surface!

## Design Guidelines & Engineering Trade-offs

| Parameter | Typical Choice | Effect |
| :--- | :---: | :--- |
| **Momentum kick $\xi / k_0$** | $1.15\text{–}1.50$ | Larger $\xi$ shrinks $z_d$, harder to sample |
| **Cell pitch $p$** | $\lambda_0/10$ to $\lambda_0/8$ | Suppresses unwanted $m = -1$ reflection |
| **Receiver waveguide** | SSPP / grounded slab | Matches $\beta_{\text{sw}} = k_x$ to prevent re-radiation [@sun2012] |

## Worked Example: $10\;\text{GHz}$ Normal-Incidence PW-to-SW Launcher

Illuminate a gradient sheet ($\xi = 1.25\,k_0$) normally ($\theta_i = 0^\circ$) at $10\;\text{GHz}$ ($\lambda_0 = 29.98\;\text{mm}$, $k_0 = 209.58\;\text{rad/m}$) using $p = 3.0\;\text{mm}$ ($\sim \lambda_0/10$) unit cells:
1. Phase step per cell: $\Delta\Phi = 1.25\,k_0 p = \mathbf{0.785\;\text{rad} = 45.0^\circ}$ ($8$ cells per $360^\circ$ supercell!).
2. Transverse decay constant: $\alpha_z = k_0\sqrt{1.25^2 - 1} = 0.75\,k_0 = \mathbf{157.2\;\text{Np/m}}$.
3. Surface-wave confinement depth: $z_d = 1/\alpha_z = \mathbf{6.36\;\text{mm}}$ ($\sim 0.21\,\lambda_0$ above the metal plane!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with momentum-matching light-line theory, decay-depth formulas, custom two-panel SVG schematic, verified citations (`sun2012`, `sun2019`, `yu2011`, `pendry2004`), and 10 GHz launcher worked example. |
