---
id: 'C60'
type: 'concept'
slug: 'near-field-beamfocusing-fresnel-zone-wavefronts'
title: 'Near-Field Beamfocusing & Fresnel-Zone Wavefronts'
short_title: 'Near-Field Beamfocusing & Fresnel-Zone…'
domain: 'Domain 6: Dispersion Engineering, Nonlocal Physics & Guided-Wave Metasurfaces'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Replaces planar far-field steering with spherical phase compensation Φ_n = k₀(‖r_n − r_f‖ − r_f) inside the Rayleigh distance r < 2D²/λ₀—enabling 3D angle-and-range beamfocusing for large 6G RIS and WPT.'
core_equation: '\Phi_n = k_0\bigl(\|\mathbf{r}_n - \mathbf{r}_f\| - r_f\bigr) \pmod{2\pi}, \qquad r < d_R = \frac{2D^2}{\lambda_0}'
prerequisites: ['C04', 'C08']
related_concepts: ['C28', 'C66', 'C83']
related_limits: ['L07', 'L08', 'L12', 'L13', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?tab=lab4']
blog_links: []
references: ['direnzo2020', 'tang2021', 'liu2021', 'miller2019']
aliases: ['Near-Field Beamfocusing', 'Fresnel Zone Focusing', 'Spherical Wavefront', 'Radiative Near Field', '6G Near-Field RIS']
---

## Lead Definition

**Near-field beamfocusing** operates inside the **radiative near field (Fresnel zone, $0.62\sqrt{D^3/\lambda_0} < r < d_R = 2D^2/\lambda_0$)**, where spherical wavefront curvature across an electrically large metasurface or 6G RIS panel becomes significant ($>\pi/8 = 22.5^\circ$ edge phase error) [@direnzo2020; @tang2021; @liu2021]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

By replacing linear far-field steering gradients with **exact spherical phase compensation $\Phi_n = k_0(\|\mathbf{r}_n - \mathbf{r}_f\| - r_f)$**, the panel collapses energy onto a compact **3D focal spot $(r_f, \theta_f)$**—unlocking range-selective multi-user 6G multiplexing (even at identical angle $\theta_f$!) and high-efficiency wireless power transfer (WPT)!

## Physical Intuition & Mechanism

- **Why far-field codebooks fail indoors:** For a $34\;\text{cm}$ $28\;\text{GHz}$ $64\times 64$ RIS, the Rayleigh distance reaches **$d_R = 21.9\;\text{m}$**! Every user in a conference room ($r = 3\text{–}10\;\text{m}$) sits *deep inside the near field*, suffering up to **$164.5^\circ$** quadratic phase error if driven with a flat far-field beam!
- **Angle + range multiplexing:** Far-field beams separate users *only by angle*. Near-field beamfocusing creates finite *focal depth* along range $r$—serving two users standing in line behind each other along the same ray $\theta_0$ with minimal interference (expanding active spatial DoF toward [[L14]] [@miller2019])!

![Two-panel schematic of Near-Field Beamfocusing & Fresnel-Zone Wavefronts (C60). Left: planar far-field steering (r ≥ 2D²/λ₀, angle only) vs. spherical near-field focusing (r < 2D²/λ₀, 3D spot r, θ). Right: exact quadratic edge phase error vs. range r for a 64×64 28 GHz RIS (D = 34.3 cm, d_R = 21.9 m), highlighting 164.5° cancellation error at r = 3 m.](diagrams/c60-near-field-beamfocusing-fresnel-zone-wavefronts.svg)

## Mathematical Formulation

### 1. Exact Spherical Phase Compensation
For unit cell $n$ located at $\mathbf{r}_n$ focusing an incoming plane wave onto 3D target $\mathbf{r}_f$ ($r_f = \|\mathbf{r}_f\|$):

$$
\Phi_n = k_0\!\left(\|\mathbf{r}_n - \mathbf{r}_f\| - r_f\right) \pmod{2\pi}
$$

Under the Fresnel (paraxial) expansion ($\mathbf{r}_n = (x_n, y_n, 0)$ along broadside), the quadratic curvature error at the panel edge ($x = D/2$) is:

$$
\Delta\Phi_{\text{edge}}(r) \approx \frac{k_0 (D/2)^2}{2r} = \frac{\pi D^2}{4\lambda_0 r}
$$

Setting $\Delta\Phi_{\text{edge}} = \pi/8$ ($22.5^\circ$) yields the classic Fraunhofer/Rayleigh distance **$d_R = 2 D^2 / \lambda_0$** ([[L14]], [[C83]])!

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $d_R = 2D^2/\lambda_0$ | Rayleigh distance | m | Boundary separating near-field & far-field |
| $\mathbf{r}_f$ | 3D focal spot coordinate | m | $(r_f, \theta_f, \phi_f)$ focus target |
| $\Delta\Phi_{\text{edge}}$ | Quadratic edge phase error | rad | $22.5^\circ$ at $r = d_R$; grows as $1/r$ |

## Regime of Validity & Physical Limits

- **Finite focal depth:** Focusing collapses back toward planar steering beyond the *effective Rayleigh distance* $r \gtrsim 0.1\text{–}0.2\,d_R$ (and vanishes completely off-broadside by $\cos^2\theta$!).
- **EIT spatial DoF ([[L14]]):** Near-field focusing activates multi-rank LoS MIMO channels ($N_{\text{DoF}} \approx A_{\text{tx}} A_{\text{rx}} / (\lambda_0 r)^2$), strictly bounded by aperture size [@miller2019].
- **Phase-quantization efficiency ([[L10]], [[C62]]):** Spherical Fresnel curvature *naturally breaks* the periodic symmetry of 1-bit quantization—dramatically suppressing the 1-bit twin mirror lobe compared to planar steering (verified in MetaLab Lab 4)!

## Design Guidelines & Engineering Trade-offs

| 28 GHz RIS Panel | Side $D$ | $d_R$ (Side) | Indoor Zone ($r = 5\;\text{m}$) | Recommended Codebook |
| :--- | :---: | :---: | :--- | :--- |
| **$16\times 16$** | $8.57\;\text{cm}$ | $1.37\;\text{m}$ | Far field | Planar DFT steering |
| **$32\times 32$** | $17.1\;\text{cm}$ | $5.48\;\text{m}$ | Transition | Spherical polar codebook |
| **$64\times 64$** | **$34.3\;\text{cm}$** | **$21.9\;\text{m}$** | **Deep near field!** | **Full 3D $(r, \theta)$ beamfocusing** |

## Worked Example: $28\;\text{GHz}$ $64\times 64$ RIS at $r = 3.0\;\text{m}$

With $N = 64\times 64 = 4{,}096$ half-wavelength cells ($D = 34.26\;\text{cm}$, $\lambda_0 = 10.71\;\text{mm}$):
1. **Rayleigh distance:** $d_R = 2(0.3426)^2 / 0.01071 = \mathbf{21.93\;\text{m}}$ (using side length; $43.9\;\text{m}$ diagonal!).
2. **Edge phase error at $r = 3.0\;\text{m}$:** $\Delta\Phi_{\text{edge}} = \frac{\pi (0.3426)^2}{4(0.01071)(3.0)} = \mathbf{2.87\;\text{rad} = 164.5^\circ}$! Applying a flat far-field phase beam causes outer elements to nearly *cancel* the center! Switching to exact spherical phase compensation $\Phi_n = k_0(\|\mathbf{r}_n - \mathbf{r}_f\| - r_f)$ restores full coherent aperture gain!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with Fresnel spherical phase formula, Rayleigh distance error derivation, custom two-panel SVG schematic, verified citations (`direnzo2020`, `tang2021`, `liu2021`, `miller2019`), and 64×64 28 GHz worked example. |
