---
id: 'C33'
type: 'concept'
slug: 'orbital-angular-momentum-oam-vortex-beams'
title: 'Orbital Angular Momentum (OAM) & Vortex Beams'
short_title: 'Orbital Angular Momentum (OAM) & Vortex…'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Imprints an azimuthal spiral phase Φ(φ) = ℓφ onto a beam to create orthogonal Laguerre–Gaussian vortex modes carrying ℓℏ angular momentum per photon for mmWave/optical spatial multiplexing and radar imaging.'
core_equation: '\Phi(x, y) = \ell\,\operatorname{atan2}(y, x) = \ell\varphi, \qquad \ell \in \mathbb{Z}'
prerequisites: ['C04', 'C05']
related_concepts: ['C22', 'C28', 'C61', 'C66']
related_limits: ['L04', 'L05', 'L07', 'L08', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['allen1992', 'sun2019', 'yu2011', 'cui2014']
aliases: ['OAM', 'Vortex Beam', 'Orbital Angular Momentum', 'Spiral Phase Plate', 'Laguerre-Gaussian Mode']
---

## Lead Definition

**Orbital Angular Momentum (OAM) vortex beams** carry a helical phase front **$\exp(j\ell\varphi)$** (or $e^{-j\ell\varphi}$, depending on sign convention) wrapping by $2\pi\ell$ radians around the propagation axis, imparting **$\ell\hbar$** of orbital angular momentum per photon [@allen1992; @yu2011]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Because integer topological charges **$\ell \in \{0, \pm 1, \pm 2, \dots\}$** form a mutually orthogonal basis over azimuth $\varphi \in [0, 2\pi)$, flat metasurfaces encoding a spiral phase **$\Phi(\varphi) = \ell\varphi$** generate and multiplex independent vortex data channels at the **same frequency and polarization**—widely explored for short-range mmWave/THz links, optical communications, and rotational-Doppler radar [@sun2019; @cui2014]!

## Physical Intuition & Mechanism

- **Phase singularity creates a dark donut:** Around the exact center ($r = 0$), phase takes *every* value from $0$ to $2\pi\ell$ simultaneously—forcing destructive cancellation ($|E(0)|^2 = 0$) and sculpting the beam into a hollow donut ring whose radius expands with $\sqrt{|\ell|/2}$.
- **Orthogonal multiplexing:** Co-propagating $\ell = +1, -1, +2, -2$ modes cancel to zero under azimuthal cross-correlation ($\int_0^{2\pi} e^{j(\ell_1 - \ell_2)\varphi}\,d\varphi = 2\pi\delta_{\ell_1,\ell_2}$), allowing a matched spiral-phase Rx metasurface to peel apart each stream independently!
- **Not a cheat around MIMO DoF ([[L14]]):** OAM is mathematically a unitary *basis transformation* (discrete Fourier basis) of a concentric ring MIMO aperture—its channel capacity over finite Tx/Rx apertures **never exceeds** the fundamental spatial-DoF ceiling ([[L14]]).

![Two-panel schematic of Orbital Angular Momentum & Vortex Beams (C33). Left: quantized spiral phase maps Φ(φ) = ℓφ for ℓ = +1 (2π twist) and ℓ = +2 (4π twist) with central vortex singularity and orthogonality integral. Right: exact normalized Laguerre–Gaussian radial intensity profiles |E(r)|² for ℓ = 0 (Gaussian), ℓ = ±1 (ring peak 0.71w), and ℓ = ±2 (ring peak 1.00w).](diagrams/c33-orbital-angular-momentum-oam-vortex-beams.svg)

## Mathematical Formulation

### 1. Metasurface Spiral Phase Profile & Combined Focusing
To generate an OAM mode of topological charge $\ell$ (optionally collimating a horn feed at focal length $F$ and steering to $\theta_0$), program each unit cell at $(x_m, y_n)$ with:

$$
\Phi_{\text{cell}}(x_m, y_n) = \ell\operatorname{atan2}(y_n, x_m) + k_0\!\left(\sqrt{x_m^2 + y_n^2 + F^2} - F\right) - k_0 x_m\sin\theta_0 \pmod{2\pi}
$$

### 2. Laguerre–Gaussian ($p = 0$) Radial Intensity & Divergence
The transverse field magnitude of a pure $p = 0$ vortex mode scales as:

$$
|E_{0\ell}(r, z)|^2 \propto \left(\frac{r}{w(z)}\right)^{2|\ell|}\exp\!\left(-\frac{2r^2}{w^2(z)}\right), \qquad r_{\text{peak}}(z) = w(z)\sqrt{\frac{|\ell|}{2}}
$$

Note that beam divergence grows as $\propto \sqrt{|\ell|}$—making large-$|\ell|$ RF links impractical over long distances unless the receiver aperture captures the entire expanding donut ring!

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\ell$ | Topological charge (OAM index) | — | Integer number of $2\pi$ azimuthal phase twists |
| $\varphi$ | Azimuthal angle | rad | $\operatorname{atan2}(y, x) \in [-\pi, \pi)$ |
| $r_{\text{peak}}(z)$ | Ring intensity peak radius | m | Scales as $w(z)\sqrt{|\ell|/2}$ |

## Regime of Validity & Physical Limits

- **EIT spatial-DoF ceiling ([[L14]]):** OAM cannot surpass $N_{\text{DoF}} \approx A_{\text{tx}} A_{\text{rx}} / (\lambda_0 R)^2$! If Rx is misaligned or smaller than the donut ring $r_{\text{peak}}$, orthogonality collapses and inter-mode crosstalk surges!
- **Phase-quantization efficiency ([[L10]], [[C62]]):** A 2-bit coding metasurface ($0/90/180/270^\circ$) cleanly supports $|\ell| = 1, 2$ with only $-0.91\;\text{dB}$ loss; 1-bit panels mix $+\ell$ and $-\ell$ identically under plane-wave illumination!
- **Sector discretization rule:** Generating clean charge $|\ell|$ requires at least $N_\varphi \ge 4|\ell|$ (ideally $8|\ell|$) azimuthal unit cells per circle so the $2\pi\ell$ spiral stays smoothly sampled.

## Design Guidelines & Engineering Trade-offs

| Mode Order $|\ell|$ | Ring Radius $r_{\text{peak}}/w$ | Azimuthal Sectors Needed | Practical RF Link Use |
| :---: | :---: | :---: | :--- |
| **$0$ (Gaussian)** | $0$ (on-axis) | 1 | Standard long-range beam |
| **$\pm 1$** | $0.707\,w$ | $\ge 8$ | Robust short-range multiplexing |
| **$\pm 2$** | $1.000\,w$ | $\ge 16$ | Controlled LoS / optical fiber |
| **$\pm 4$** | $1.414\,w$ | $\ge 32$ | Lab demo / large aperture only |

## Worked Example: $28\;\text{GHz}$ Reflective Metasurface Vortex Generator

Designing a $20\;\text{cm}$ diameter panel ($p = 5.35\;\text{mm}$, $37\times 37$ cells) at $28\;\text{GHz}$ ($\lambda_0 = 10.71\;\text{mm}$) for $\ell = +1, +2$:
1. At beam waist $w_0 = 6.0\;\text{cm}$, the $\ell = +1$ ring peaks at $r_{\text{peak}} = 6.0/\sqrt{2} = \mathbf{4.24\;\text{cm}}$, while $\ell = +2$ peaks at $\mathbf{6.00\;\text{cm}}$ (requiring a larger Rx dish to capture both simultaneously!).
2. Using a **2-bit PIN coding panel** ([[C61]], [[C62]]) divides the aperture into 4 clean quadrants for $\ell = +1$ ($0^\circ, 90^\circ, 180^\circ, 270^\circ$) and 8 alternating sectors for $\ell = +2$, delivering **$-0.91\;\text{dB}$** quantization efficiency without twin $-\ell$ contamination!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with spiral phase synthesis, Laguerre–Gaussian radial scaling, L14 DoF realism note, custom two-panel SVG schematic, verified citations (`allen1992`, `sun2019`, `yu2011`, `cui2014`), and 28 GHz worked example. |
