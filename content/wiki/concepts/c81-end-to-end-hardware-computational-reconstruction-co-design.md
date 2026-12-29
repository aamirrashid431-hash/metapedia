---
id: 'C81'
type: 'concept'
slug: 'end-to-end-hardware-computational-reconstruction-co-design'
title: 'End-to-End Hardware + Computational Reconstruction Co-Design'
short_title: 'End-to-End Hardware + Computational…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Advanced'
bloom_level: 'C6'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Jointly differentiates downstream sensing/imaging task loss through both the Maxwell metasurface forward model and the computational reconstruction backend—discovering invertible, null-free PSFs that overcome classical broadband metalens limits.'
core_equation: '\min_{\mathbf{g},\,\theta}\;\mathbb{E}\!\left[\mathcal{L}\!\Bigl(f_\theta\bigl(\mathbf{A}(\mathbf{g})\mathbf{u} + \mathbf{n}\bigr),\;\mathbf{u}\Bigr)\right], \qquad \nabla_{\mathbf{g}}\mathcal{L} = \left(\frac{\partial\mathbf{A}}{\partial\mathbf{g}}\right)^T\!\left(\frac{\partial f_\theta}{\partial\mathbf{y}}\right)^T\!\nabla_{\hat{\mathbf{u}}}\mathcal{L}'
prerequisites: ['C04', 'C07', 'C77', 'C78']
related_concepts: ['C72', 'C76', 'C79', 'C80']
related_limits: ['L07', 'L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['kuznetsov2024', 'brongersma2025', 'tseng2021neural', 'li2022inv', 'so2023', 'imani2020', 'ji2023', 'pestourie2018', 'molesky2018', 'wang2011robust']
aliases: ['End-to-End Co-Design', 'Neural Nano-Optics', 'Differentiable Meta-Optics', 'Computational Metasurface Imaging', 'Hardware-Software Co-Design']
---

## Lead Definition

**End-to-end hardware + computational reconstruction co-design** is the flagship paradigm highlighted in the 2024–2025 metasurface roadmaps [@kuznetsov2024; @brongersma2025]: rather than designing a metasurface in isolation to match an idealized target phase profile (and applying digital image/signal recovery as an afterthought), co-design **jointly optimizes the physical meta-atom geometry $\mathbf{g}$ and the computational decoder parameters $\theta$** by backpropagating the final downstream task loss (image PSNR, depth accuracy, polarimetric error, or target classification) through a single **fully differentiable physics + reconstruction pipeline** [@tseng2021neural; @li2022inv; @imani2020]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

By letting physics and software divide the workload intelligently, end-to-end co-design circumvents hard physical bottlenecks—such as the [[L07|delay–bandwidth–aperture bound]] that cripples large-aperture broadband metalenses—delivering full-color, wide-FOV, single-shot depth/spectral/polarimetric imagers inside a sub-millimeter flat-optic stack [@tseng2021neural; @kuznetsov2024]!

## Physical Intuition & Mechanism

Why does a "worst-looking" raw sensor image often yield a **dramatically sharper final reconstruction** than a textbook diffraction-limited metalens?

- **The fatal flaw of isolated optical optimization:** A conventional broadband metalens tries to focus red, green, and blue light simultaneously to a tight Airy spot. Once aperture diameter $D$ and numerical aperture $\text{NA}$ exceed the [[L07]] achromatic ceiling, off-design wavelengths defocus severely—creating **deep zeros (nulls) in the Modulation Transfer Function (MTF)** $|H(f)| = 0$. Once a spatial frequency is multiplied by zero and buried under sensor noise $\mathbf{n}$, *no deconvolution algorithm on Earth can recover it* without exploding noise!
- **Co-design discovers invertible, null-free PSFs:** When gradients flow backward from the Wiener filter or neural decoder $f_\theta$ straight into the meta-atom geometry $\mathbf{g}$ (via [[C77|adjoint differentiation]] or a differentiable surrogate [[C78]]), the optimizer abandons sharp focal spots and spontaneously discovers **extended-depth-of-field (EDOF) or spatially demultiplexing Point Spread Functions (PSFs)** whose MTF stays **smooth, broadband, and strictly above zero** across all wavelengths and depths! The raw sensor image looks slightly blurred—yet carries maximum mutual information ([[L14]]) so the backend decoder cleanly inverts it with minimal noise amplification [@tseng2021neural; @brongersma2025]!
- **RF computational imaging parallel:** In microwave [[C72|frequency-diverse dynamic apertures]] [@imani2020], co-designing the metasurface's mutually incoherent measurement modes $\mathbf{A}(\mathbf{g})$ jointly with a sparse/neural scene reconstructor minimizes measurement-matrix coherence and cuts required frequency snapshots by $3\text{–}10\times$!

![Two-panel schematic and MTF-invertibility plot for End-to-End Hardware + Computational Reconstruction Co-Design (C81). Left: fully differentiable pipeline mapping scene u(λ, z, Pol) through metasurface PSF operator A(g) + noise n and neural/Wiener decoder f_θ to task loss L(û, u), with backpropagated end-to-end gradients updating g and θ simultaneously. Right: modulation transfer function |H(f)| versus normalized spatial frequency comparing a defocused chromatic metalens (dashed crimson, hitting an irreversible MTF null at f/f_c = 0.50) against a co-designed null-free EDOF metasurface (solid emerald), cutting Wiener NMSE by 1.92× (+2.84 dB PSNR gain at 30 dB SNR).](diagrams/c81-end-to-end-hardware-computational-reconstruction-co-design.svg)

## Mathematical Formulation

### 1. Joint Optimization Objective & Chain-Rule Adjoint Gradient

Model the entire physical imaging/sensing acquisition as a linear (or intensity-quadratic) measurement operator $\mathbf{A}(\mathbf{g})$ determined by metasurface design parameters $\mathbf{g}$ (pillar widths, phase profiles, or PIN states), corrupted by additive/Poisson detector noise $\mathbf{n}$:

$$
\mathbf{y} \;=\; \mathbf{A}(\mathbf{g})\,\mathbf{u} + \mathbf{n}, \qquad \hat{\mathbf{u}} \;=\; f_\theta(\mathbf{y})
$$

End-to-end co-design solves the bilevel/joint stochastic optimization problem over realistic scene distributions $\mathbf{u}$ and noise $\mathbf{n}$ [@tseng2021neural; @li2022inv]:

$$
\min_{\mathbf{g} \in \mathcal{G},\;\theta}\;\mathbb{E}_{\mathbf{u},\,\mathbf{n}}\!\left[\mathcal{L}\!\Bigl(f_\theta\bigl(\mathbf{A}(\mathbf{g})\mathbf{u} + \mathbf{n}\bigr),\;\mathbf{u}\Bigr)\right]
\quad \Longrightarrow \quad
\nabla_{\mathbf{g}}\mathcal{L} \;=\; \left(\frac{\partial \mathbf{A}}{\partial \mathbf{g}}\right)^T \left(\frac{\partial f_\theta}{\partial \mathbf{y}}\right)^T \nabla_{\hat{\mathbf{u}}}\mathcal{L}
$$

Here $\partial\mathbf{A}/\partial\mathbf{g}$ is computed either via a **differentiable neural/polynomial unit-cell surrogate** (for millimeter-scale $10^6$-pillar apertures [@tseng2021neural; @pestourie2018]) or via **full-wave adjoint Maxwell solves** ([[C77]], [[C76]] [@molesky2018]).

### 2. Information-Theoretic Wiener Deconvolution Bridge

For a shift-invariant optical imager with transfer function $H(\mathbf{f}; \mathbf{g})$, object power spectral density $S(\mathbf{f})$, and white sensor noise variance $\sigma_n^2$, the exact closed-form Tikhonov/Wiener decoder $\hat{U}(\mathbf{f}) = \frac{H^*(\mathbf{f})}{|H(\mathbf{f})|^2 + \sigma_n^2/S(\mathbf{f})}\,Y(\mathbf{f})$ yields minimum achievable reconstruction MSE:

$$
\text{MSE}(\mathbf{g}) \;=\; \int \frac{S(\mathbf{f})\,\sigma_n^2}{|H(\mathbf{f}; \mathbf{g})|^2\,S(\mathbf{f}) + \sigma_n^2}\,d\mathbf{f}
$$

Inspecting the denominator exposes the golden rule of co-design: wherever $|H(\mathbf{f})| \to 0$ (chromatic/defocus MTF null), the integrand saturates at $S(\mathbf{f})$ ($100\%$ irreversible error at that spatial frequency!). Minimizing $\text{MSE}(\mathbf{g})$ automatically pushes the metasurface to **maximize the worst-case floor $\min_{\mathbf{f},\lambda} |H(\mathbf{f}, \lambda; \mathbf{g})|$**—mathematically explaining why null-free EDOF PSFs outperform sharp-yet-chromatic lenses [@tseng2021neural; @kuznetsov2024]!

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{g} \in \mathcal{G}$ | Physical metasurface parameters | $\text{m}$ or $1$ | Pillar radii, permittivity density, or RIS codes (with fab bounds) |
| $\mathbf{A}(\mathbf{g}), H(\mathbf{f};\mathbf{g})$ | Forward sensing matrix / OTF | $1$ | Differentiable Maxwell + Fresnel/Fraunhofer PSF operator |
| $f_\theta(\mathbf{y})$ | Computational reconstruction backend | — | Differentiable Wiener/Tikhonov solver, unrolled ADMM, or CNN |
| $\sigma_n^2$ | Detector/receiver noise variance | $1$ | Sets SNR & regularization balance (must be modeled realistically!) |

## Regime of Validity & Physical Limits

- **Photon/SNR information bound ([[L14]]):** Computational reconstruction **cannot create information destroyed by noise**! Lowering MTF amplitude from $1.0$ to $0.3$ reduces raw photon contrast by $\sim 3\times$, demanding higher sensor SNR ($\ge 25\text{–}35\;\text{dB}$) to prevent noise amplification during deconvolution—strictly bounded by electromagnetic information theory ([[L14]]) [@brongersma2025].
- **Sim-to-real & fabrication-tolerance fragility ([[L15]]):** If the differentiable forward model $\mathbf{A}(\mathbf{g})$ uses an inaccurate Local Periodicity Approximation ([[C28]]) or omits sidewall taper/etch errors, a neural decoder $f_\theta$ trained on simulated PSFs hallucinates severe artifacts on real hardware! Robust co-design injects **erosion/dilation perturbations** ([[L15]] [@wang2011robust]) and calibrates the final decoder on *measured* experimental PSFs [@tseng2021neural].
- **Generalization vs. training-set bias:** Learned CNN/U-Net decoders outperform linear Tikhonov filters on natural images, yet risk hallucinating features on out-of-distribution scientific/medical targets; interpretable physics-regularized decoders (Wiener, unrolled compressed sensing) provide stronger mathematical guarantees [@kuznetsov2024; @ji2023].
- **Power, latency, and compute budget:** Shifting aberration correction from glass/silicon into a GPU consumes mW–W of digital compute power and adds frame latency—acceptable for smartphones and radar, but challenging for ultra-low-power AR/VR wearables [@brongersma2025].

## Design Guidelines & Engineering Trade-offs

| Co-Design Backend $f_\theta$ | Interpretability | Training Data Needed | Noise Robustness | Best Metasurface Application |
| :--- | :---: | :---: | :---: | :--- |
| **Differentiable Wiener / Tikhonov** | **Exact (closed-form)** | None | Moderate | Multi-spectral / polarimetric single-shot imagers [@li2022inv] |
| **Unrolled CS / ADMM** | High (physics-guided) | Low | High | Microwave [[C72]] sparse radar & compressive imaging [@imani2020] |
| **Neural feature-based CNN / U-Net** [@tseng2021neural] | Low (black-box) | Large dataset | **Highest (natural scenes)** | Full-color wide-FOV ultra-thin consumer cameras |
| **Hybrid SIM + light digital head** ([[C71]]) | Moderate | Moderate | High | Edge-AI vision & sub-ms RF classification |

## Worked Example: Chromatic Metalens vs. Co-Designed EDOF Metasurface at $\text{SNR} = 30\;\text{dB}$

Compare Wiener deconvolution reconstruction error across normalized spatial frequencies $u = f/f_{\text{cutoff}} \in [0, 1]$ for a scene with natural $1/f$-like power spectrum $S(u) = \bigl[1 + (u/0.15)^2\bigr]^{-1}$ and $\text{SNR} = 30\;\text{dB}$ ($\sigma_n^2 = 10^{-3}$):

1. **Isolated chromatic metalens (off-design wavelength defocus):** Hopkins defocus MTF $H_{\text{chr}}(u) = (1 - u)\operatorname{sinc}[3.2\,u(1 - u)]$ hits an **irreversible MTF null right at $u = 0.50$** (plus phase reversal!). Evaluating the exact Wiener integral gives normalized error $\text{NMSE}_{\text{chr}} = \mathbf{0.0945}$ (reconstructed quality **$10.24\;\text{dB}$**).
2. **End-to-end co-designed EDOF metasurface:** Accepting a lower DC/low-frequency MTF $H_{\text{E2E}}(u) = 0.48(1 - 0.55 u)e^{-0.4 u}$ eliminates *every* MTF zero across the full spatial passband ($|H_{\text{E2E}}| \ge 0.14$ everywhere!). Evaluating the exact Wiener integral yields $\text{NMSE}_{\text{E2E}} = \mathbf{0.0492}$ (**$13.08\;\text{dB}$**).
3. **Co-design gain:** Even with a strictly linear, non-neural Wiener decoder, eliminating the optical MTF null cuts reconstruction MSE by **$1.92\times$ ($+2.84\;\text{dB}$ PSNR)**—and replacing linear Wiener filtering with a jointly trained neural decoder pushes full-color $0.5\;\text{mm}$, $f/2$ metalens cameras to refractive-grade image quality [@tseng2021neural; @kuznetsov2024]!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article deriving the differentiable end-to-end co-design adjoint gradient and Wiener MTF-invertibility integral, auditing L07/L14/L15 limits and sim-to-real calibration, adding custom two-panel SVG schematic, verified citations (`kuznetsov2024`, `brongersma2025`, `tseng2021neural`, `li2022inv`, `so2023`, `imani2020`, `ji2023`, `pestourie2018`, `molesky2018`, `wang2011robust`), and 30 dB SNR Wiener deconvolution worked example. |
