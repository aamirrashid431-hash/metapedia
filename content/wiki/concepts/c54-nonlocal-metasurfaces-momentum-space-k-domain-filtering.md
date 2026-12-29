---
id: 'C54'
type: 'concept'
slug: 'nonlocal-metasurfaces-momentum-space-k-domain-filtering'
title: 'Nonlocal Metasurfaces & Momentum-Space (k-Domain) Filtering'
short_title: 'Nonlocal Metasurfaces & Momentum-Space…'
domain: 'Domain 6: Dispersion Engineering, Nonlocal Physics & Guided-Wave Metasurfaces'
priority: 'Advanced'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Moves beyond pixel-by-pixel local phase masks by engineering extended lattice dispersion ω(k∥) directly in momentum space—enabling single-slab spatial differentiation, edge detection, angle-selective filtering, and spaceplates.'
core_equation: '\tilde{E}_{\text{out}}(\mathbf{k}_\parallel) = H(\mathbf{k}_\parallel)\,\tilde{E}_{\text{in}}(\mathbf{k}_\parallel), \qquad H_{\text{Lap}}(\mathbf{k}_\parallel) \propto -k_\parallel^2, \qquad H_{\text{SP}}(\mathbf{k}_\parallel) = e^{-j d_{\text{eff}}\sqrt{k_0^2 - k_\parallel^2}}'
prerequisites: ['C04', 'C08', 'C15', 'C16']
related_concepts: ['C17', 'C18', 'C55', 'C71']
related_limits: ['L07', 'L08', 'L12', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['overvig2022', 'shastri2023', 'silva2014', 'guo2020', 'reshef2021', 'shastri2022', 'koshelev2018', 'hsu2016']
aliases: ['Nonlocal Metasurface', 'Momentum-Space Filtering', 'k-Space Metasurface', 'Optical Spaceplate', 'Analog Edge Detection Metasurface']
---

## Lead Definition

**Nonlocal metasurfaces and momentum-space ($k$-domain) filtering** deliberately harness **strong inter-cell coupling and extended Bloch/guided-mode dispersion $\omega(\mathbf{k}_\parallel)$** ([[C08]], [[C55]]) so that a thin periodic or quasi-periodic slab operates directly on an incident wave's **angular spectrum** $\tilde{E}_{\text{out}}(\mathbf{k}_\parallel) = H(\mathbf{k}_\parallel)\,\tilde{E}_{\text{in}}(\mathbf{k}_\parallel)$ rather than acting as a local pixel-by-pixel phase mask $t(x,y)$ [@overvig2022; @shastri2023; @silva2014]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Because any linear, shift-invariant spatial convolution (differentiation, Laplacian edge extraction, angular bandpass filtering, or free-space propagation compression via a **spaceplate**) is simply a **pointwise multiplication in transverse momentum space $\mathbf{k}_\parallel = (k_x, k_y)$**, nonlocal metasurfaces collapse an entire bulky $4f$ Fourier optical processor into a **single wavelength-scale photonic slab** operating at the speed of light [@silva2014; @shastri2023; @guo2020].

## Physical Intuition & Mechanism

Standard metalenses and phased arrays ([[C24]], [[C25]]) fight hard to *suppress* [[C08|spatial dispersion]] so every meta-atom acts as an isolated local pixel regardless of incidence angle $\theta$. **Nonlocal metasurfaces invert that philosophy completely** [@overvig2022; @shastri2023]:

- **Guided-mode & quasi-BIC band engineering:** Inside a periodic dielectric grating or photonic-crystal slab, light couples into laterally propagating waveguide modes (or symmetry-protected **quasi-BICs**, [[C55]] [@hsu2016; @koshelev2018]) that travel across dozens of unit cells before re-radiating. Near a quadratic band edge $\omega(\mathbf{k}_\parallel) = \omega_0 + \alpha k_\parallel^2$, the transmission amplitude and phase vary sharply with transverse wavevector $k_\parallel = k_0\sin\theta$!
- **All-optical edge detection (no $4f$ lenses!):** Tuning the operating frequency right onto a transmission zero at normal incidence ($k_\parallel = 0$) blocks uniform background light (DC spatial frequency) while transmitting tilted wave components quadratically as $|H(k_\parallel)| \propto k_\parallel^2$—computing the **2D spatial Laplacian $\nabla_\parallel^2 E(x,y)$** directly in real space [@shastri2023; @silva2014]!
- **Optical spaceplates (squeezing free space):** Propagating across an empty air gap of length $d_{\text{eff}}$ adds a quadratic angular phase delay $e^{-j d_{\text{eff}}\sqrt{k_0^2 - k_\parallel^2}}$. A nonlocal slab of physical thickness $d \ll d_{\text{eff}}$ that mimics that exact $k_\parallel$-dependent phase dispersion replaces thick empty space inside cameras and flat telescopes—with compression ratio $\mathcal{R} = d_{\text{eff}}/d$ strictly governed by the [[L08]] overlapping-channel thickness bound [@guo2020; @reshef2021; @shastri2022]!

![Two-panel schematic and momentum-space transfer-function plot for Nonlocal Metasurfaces & k-Domain Filtering (C54). Left: direct comparison of local real-space metasurfaces (E_out(x,y) = t(x,y) E_in(x,y)) versus nonlocal momentum-space lattices (Ẽ_out(k_∥) = H(k_∥) Ẽ_in(k_∥)) driven by guided-mode / quasi-BIC dispersion ω(k_∥) = ω₀ + α k_∥², summarizing the three canonical kernels (1st derivative j k_x, 2D Laplacian −k_∥², and spaceplate). Right: quadratic k-domain transfer magnitude |H(k_∥)| ∝ k_∥² with DC zero at k_∥ = 0 (solid navy) and spaceplate quadratic phase profile ΔΦ(k_∥) across NA = 0.25 (dashed emerald), noting the 1550 nm spaceplate bound (d_eff = 100 μm requires ΔΦ = 12.87 rad and ≥ 5 coupled resonances per L08).](diagrams/c54-nonlocal-metasurfaces-momentum-space-k-domain-filtering.svg)

## Mathematical Formulation

### 1. Spatial-Frequency Transfer Function & Canonical Kernels ($e^{+j\omega t}$)

Decomposing an incident monochromatic field at $z = 0$ into its 2D angular spectrum $\tilde{E}_{\text{in}}(\mathbf{k}_\parallel) = \iint E_{\text{in}}(x,y)\,e^{+j(k_x x + k_y y)}\,dx\,dy$ (with $e^{-j k_x x - j k_y y}$ plane-wave basis under $e^{+j\omega t}$), a shift-invariant nonlocal metasurface transforms the output field via:

$$
E_{\text{out}}(x, y) \;=\; \frac{1}{(2\pi)^2}\iint H(k_x, k_y)\,\tilde{E}_{\text{in}}(k_x, k_y)\,e^{-j(k_x x + k_y y)}\,dk_x\,dk_y
$$

Three canonical mathematical operators map directly to targeted $k$-space profiles [@silva2014; @shastri2023; @guo2020]:

1. **1st-order spatial differentiator ($\partial/\partial x$):** $H_1(k_x) = C_1(-j k_x)$ (odd symmetry around $k_x = 0$, realized via Brewster-angle reflection zero, plasmonic Kretschmann coupling, or broken-symmetry Fano/quasi-BIC modes).
2. **2D isotropic Laplacian ($\nabla_\parallel^2 = \partial_x^2 + \partial_y^2$):** Near a $C_4$-symmetric guided-mode / quasi-BIC band edge $\omega(k_\parallel) = \omega_0 + \alpha k_\parallel^2$ with radiative decay rate $\gamma$, [[C15|TCMT]] gives the transmission transfer function at $\omega = \omega_0$:
   $$
   H_{\text{Lap}}(k_\parallel) \;=\; \frac{j\,\alpha k_\parallel^2}{\gamma + j\,\alpha k_\parallel^2} \;\approx\; j\frac{\alpha}{\gamma}\,k_\parallel^2 \qquad \bigl(|\alpha| k_\parallel^2 \ll \gamma\bigr)
   $$
   which vanishes cleanly at $k_\parallel = 0$ and acts as an exact isotropic 2D edge detector up to numerical aperture $\text{NA}_{\text{eff}} \approx \sqrt{\gamma / (|\alpha| k_0^2)}$ [@shastri2023]!
3. **Spaceplate (free-space compressor, $\mathcal{R} = d_{\text{eff}}/d$):** Matching free-space propagation across distance $d_{\text{eff}}$ requires unimodular transmission ($|H_{\text{SP}}| = 1$) with quadratic angular phase:
   $$
   H_{\text{SP}}(k_\parallel) \;=\; \exp\!\left(-j\,d_{\text{eff}}\sqrt{k_0^2 - k_\parallel^2}\right) \;\approx\; e^{-j k_0 d_{\text{eff}}}\,\exp\!\left(+j\frac{d_{\text{eff}}}{2 k_0}\,k_\parallel^2\right)
   $$
   Total phase variation required across angular aperture $\text{NA} = k_{\max}/k_0 = \sin\theta_{\max}$ is $\Delta\Phi_{\text{SP}} = k_0 d_{\text{eff}}\bigl(1 - \sqrt{1 - \text{NA}^2}\bigr)$ [@guo2020; @shastri2022].

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{k}_\parallel = (k_x, k_y)$ | Transverse wavevector | $\text{rad/m}$ | Encodes incidence angle $|\mathbf{k}_\parallel| = k_0\sin\theta$ |
| $H(\mathbf{k}_\parallel)$ | Momentum-space transfer function | $1$ | Fourier multiplier implementing analog wave computation |
| $\alpha, \gamma$ | Band curvature & radiative linewidth | $\text{m}^2/\text{s},\; \text{rad/s}$ | Set Laplacian sensitivity $\alpha/\gamma$ and operating NA |
| $\mathcal{R} = d_{\text{eff}}/d$ | Spaceplate compression factor | $1$ | Effective replaced air gap divided by physical slab thickness |

## Regime of Validity & Physical Limits

- **Spaceplate thickness–NA–bandwidth ceiling ([[L07]], [[L08]]):** Because every single-mode lossless Lorentzian resonance spans at most $\pi$ ($180^\circ$) of transmission phase across its linewidth, Shastri *et al.* [@shastri2022] proved that achieving compression $\mathcal{R}$ over numerical aperture $\text{NA}$ and fractional bandwidth $\Delta\omega/\omega_0$ requires **multiple coupled resonances** and strictly obeys Miller's overlapping-channel thickness limit ([[L08]]): larger $\mathcal{R}$ and larger $\text{NA}$ force either **narrower bandwidth** or **thicker multilayer stacks** [@reshef2021; @shastri2022]!
- **Finite-aperture spatial walk-off:** Nonlocal resonances rely on lateral guided-wave propagation across coherence length $L_c \sim v_g / \gamma \propto Q\,\lambda_0$. Truncating the aperture to width $W \lesssim L_c$ degrades the $k_\parallel = 0$ null and blurs the transfer function [@overvig2022].
- **Intrinsic loss & $Q$ ceiling ([[L12]], [[L13]]):** High-$Q$ quasi-BIC edge detectors and resonant spaceplates suffer sharply reduced peak transmittance once material loss $\gamma_{\text{mat}}$ approaches radiative coupling $\gamma_{\text{rad}}$—favoring low-loss all-dielectric $\text{Si}$, $\text{Si}_3\text{N}_4$, or $\text{TiO}_2$ slabs over plasmonic metals [@shastri2023].
- **Diffractive nonlocal hybridization:** Slowly modulating the local perturbation angle $\theta(x,y)$ of a quasi-BIC lattice combines **nonlocal spectral/angular selectivity** with **local geometric-phase wavefront shaping** in one unified platform [@overvig2022].

## Design Guidelines & Engineering Trade-offs

| Nonlocal Platform | Primary Function | Typical NA | Fractional BW | Key Engineering Constraint |
| :--- | :--- | :---: | :---: | :--- |
| **Dielectric PhC slab (quasi-BIC)** [@overvig2022] | 2D Laplacian edge detection | $0.15\text{–}0.35$ | $0.5\text{–}3\%$ | Sensitive to fabrication disorder & $\tan\delta$ |
| **Thin-film / Brewster interface** | 1D spatial differentiation | $0.10\text{–}0.25$ | **Broadband** | Low peak efficiency near Brewster null |
| **Uniaxial crystal spaceplate** [@reshef2021] | Broadband space compression | $0.30\text{–}0.50$ | **Octave** | Modest compression ($\mathcal{R} \sim 1.1\text{–}1.5$) |
| **Coupled Fabry–Pérot / PhC spaceplate** [@guo2020] | High-$\mathcal{R}$ space compression | $0.10\text{–}0.25$ | $0.1\text{–}2\%$ | High $\mathcal{R} \sim 5\text{–}340$ trades off directly with BW ([[L08]]) |

## Worked Example: $1550\;\text{nm}$ Nonlocal Spaceplate Resonance Budget ($\mathcal{R} = 10$, $\text{NA} = 0.25$)

Suppose an engineer wants a $d = 10.0\;\mu\text{m}$ silicon nonlocal spaceplate at telecom wavelength $\lambda_0 = 1550\;\text{nm}$ ($k_0 = 4.0537\;\mu\text{m}^{-1}$) to compress $d_{\text{eff}} = \mathbf{100.0\;\mu\text{m}}$ of free space ($\mathcal{R} = 10$) across $\text{NA} = 0.25$ ($\theta_{\max} = \arcsin(0.25) = \mathbf{14.48^\circ}$):

1. **Required angular phase span across $k_\parallel \in [0, 0.25\,k_0]$:**
   $$\Delta\Phi_{\text{SP}} \;=\; k_0 d_{\text{eff}}\!\left(1 - \sqrt{1 - 0.25^2}\right) \;=\; (4.0537)(100.0)(0.03175) \;=\; \mathbf{12.87\;\text{rad}} \;\;(\mathbf{2.05\text{ full }2\pi\text{ cycles!}})$$
2. **Single-resonance bound audit ([[L08]]):** A single lossless guided-mode resonance can supply at most $\pi = 3.14\;\text{rad}$ of monotonic phase shift—capping maximum replaced free space at:
   $$d_{\text{eff,max}}^{\text{(1 mode)}} \;=\; \frac{\pi}{k_0\left(1 - \sqrt{1 - 0.25^2}\right)} \;=\; \mathbf{24.41\;\mu\text{m}}$$
3. **Design verdict:** Reaching $d_{\text{eff}} = 100\;\mu\text{m}$ at $\text{NA} = 0.25$ strictly requires **at least $\lceil 12.87/\pi \rceil = \mathbf{5}$ cascaded or coupled high-transmission resonances** (e.g., a 5-cavity dielectric Bragg / coupled-PhC stack [@guo2020; @shastri2022])—proving quantitatively why single-layer ultrathin spaceplates cannot deliver both high compression $\mathcal{R}$ and wide NA!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article deriving $k$-space Fourier transfer functions for 1st-order differentiation, TCMT 2D Laplacian quasi-BICs, and optical spaceplates under $e^{+j\omega t}$, adding custom two-panel SVG schematic, verified citations (`overvig2022`, `shastri2023`, `silva2014`, `guo2020`, `reshef2021`, `shastri2022`, `koshelev2018`, `hsu2016`), and 1550 nm spaceplate resonance-budget worked example. |
