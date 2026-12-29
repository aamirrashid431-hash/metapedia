---
id: 'C77'
type: 'concept'
slug: 'adjoint-variable-method-topology-optimization'
title: 'Adjoint Variable Method & Topology Optimization'
short_title: 'Adjoint Variable Method & Topology…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Recommended'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Exploits Lorentz reciprocity to compute the exact gradient ∂F/∂ε(r) with respect to 10,000+ freeform design pixels in just 2 full-wave simulations per iteration.'
core_equation: '\frac{\partial\mathcal{F}}{\partial\varepsilon_r(\mathbf{r})} = 2\operatorname{Re}\!\left[\mathbf{E}_{\text{fwd}}(\mathbf{r})\cdot\mathbf{E}_{\text{adj}}(\mathbf{r})\right]'
prerequisites: ['C04', 'C07', 'C41']
related_concepts: ['C73', 'C78', 'C82']
related_limits: ['L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['li2022inv', 'molesky2018', 'pestourie2018', 'wang2011robust']
aliases: ['Adjoint Method', 'Topology Optimization', 'Inverse Design', 'Freeform Metasurfaces', 'Shape Optimization']
---

## Lead Definition

The **adjoint variable method** (paired with density-based **topology optimization**) exploits **Lorentz reciprocity ([[C41]])** to evaluate the exact derivative $\partial\mathcal{F}/\partial\varepsilon_r(\mathbf{r})$ of an electromagnetic figure of merit $\mathcal{F}$ with respect to **every pixel inside a design region $\Omega$ simultaneously—requiring exactly two full-wave simulations (one forward, one adjoint) per optimization step**, regardless of whether the design contains $10$ or $10^6$ freeform geometric degrees of freedom [@molesky2018; @li2022inv]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

## Physical Intuition & Mechanism

- **Why finite differences fail at freeform scale:** Estimating $\partial\mathcal{F}/\partial p_k$ via one-sided finite differences on a $100\times 100$ pixelated metagrating ($N_p = 10{,}000$ pixels) requires **$N_p + 1 = 10{,}001$** full-wave solves *per gradient step*—computationally hopeless!
- **The physical meaning of the adjoint overlap:** By perturbing permittivity $\delta\varepsilon_r(\mathbf{r})$ at pixel $\mathbf{r}$, Maxwell's equations induce an equivalent dipole current $\delta\mathbf{J}_{\text{ind}} = j\omega\varepsilon_0\,\delta\varepsilon_r(\mathbf{r})\,\mathbf{E}_{\text{fwd}}(\mathbf{r})$. By reciprocity, the change this dipole produces at the target output port equals its inner product with the field $\mathbf{E}_{\text{adj}}(\mathbf{r})$ launched *backward* from that target port (with amplitude proportional to $\partial\mathcal{F}/\partial\mathbf{E}^*$) [@molesky2018]. One forward run plus one adjoint run therefore delivers the entire 2D/3D gradient map at $\mathcal{O}(1)$ cost!
- **From grayscale to fabricable devices:** Gradient ascent drives continuous permittivity $\rho(\mathbf{r}) \in [0, 1]$ between background ($\varepsilon_{\text{low}}$) and solid ($\varepsilon_{\text{high}}$). Pairing projection ($\beta$-continuation) with **erosion–dilation robust filters ([[C82]])** forces binary, minimum-feature-size-compliant masks ready for lithography or PCB etching [@wang2011robust].

![Two-panel schematic of the Adjoint Variable Method and Topology Optimization (C77). Left: three-box workflow showing Run 1 Forward Simulation (E_fwd), Run 2 Adjoint Simulation (E_adj from virtual target port), and the exact pixelwise gradient formula ∂F/∂ε(r) = 2 Re(E_fwd · E_adj). Right: log-log cost comparison showing Finite Differences scaling as N_p + 1 runs/step versus the flat Adjoint line of always 2 runs/step (5,000x faster at N_p = 10,000 pixels).](diagrams/c77-adjoint-variable-method-topology-optimization.svg)

## Mathematical Formulation

### 1. Exact Adjoint Gradient Derivation (Time-Harmonic $e^{+j\omega t}$)

Write discretized Maxwell's curl–curl equation as $\mathbf{A}(\mathbf{p})\mathbf{e} = \mathbf{b}$, where $\mathbf{A} = \nabla\times\mu_r^{-1}\nabla\times - k_0^2\operatorname{diag}(\boldsymbol{\varepsilon}_r(\mathbf{p}))$ is complex symmetric ($\mathbf{A}^T = \mathbf{A}$) for reciprocal media ([[C41]]). Differentiating a real-valued figure of merit $\mathcal{F}(\mathbf{e}, \mathbf{e}^*)$ with respect to real pixel variable $p_k$ gives:

$$
\frac{d\mathcal{F}}{dp_k} = 2\operatorname{Re}\!\left[\left(\frac{\partial\mathcal{F}}{\partial\mathbf{e}}\right)^T \frac{\partial\mathbf{e}}{\partial p_k}\right] = -2\operatorname{Re}\!\left[\left(\frac{\partial\mathcal{F}}{\partial\mathbf{e}}\right)^T \mathbf{A}^{-1}\,\frac{\partial\mathbf{A}}{\partial p_k}\,\mathbf{e}\right]
$$

Defining the **adjoint field** $\mathbf{e}_{\text{adj}}$ as the solution to $\mathbf{A}^T \mathbf{e}_{\text{adj}} = -\partial\mathcal{F}/\partial\mathbf{e}$ (for reciprocal media $\mathbf{A}^T = \mathbf{A}$, reusing the *exact same* LU factorization!), and substituting $\partial\mathbf{A}/\partial p_k = -k_0^2\,(\partial\varepsilon_r/\partial p_k)$ yields (up to the constant $k_0^2$ normalization absorbed into the adjoint source scaling):

$$
\frac{d\mathcal{F}}{d\varepsilon_r(\mathbf{r})} = 2\operatorname{Re}\!\left[\mathbf{E}_{\text{fwd}}(\mathbf{r})\cdot\mathbf{E}_{\text{adj}}(\mathbf{r})\right]
$$

> **Sign check (non-conjugate dot product!):** Notice the **unconjugated** inner product $\mathbf{E}_{\text{fwd}}\cdot\mathbf{E}_{\text{adj}}$ when $\mathbf{A}^T \mathbf{e}_{\text{adj}} = -\partial\mathcal{F}/\partial\mathbf{e}$ (equivalently $\mathbf{A}^\dagger \tilde{\mathbf{e}}_{\text{adj}} = -\partial\mathcal{F}/\partial\mathbf{e}^*$ gives the conjugated form $\operatorname{Re}[\tilde{\mathbf{e}}_{\text{adj}}^H (\partial\mathbf{A}/\partial p_k)\mathbf{e}_{\text{fwd}}]$; both are mathematically identical under the Wirtinger derivative convention $\partial/\partial e = (\partial/\partial e^*)^*$) [@molesky2018; @li2022inv].

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Meaning |
| :--- | :--- | :--- | :--- |
| $\mathcal{F}(\mathbf{e}, \mathbf{e}^*)$ | Real objective (FoM) | varies | E.g., diffraction efficiency, Strehl ratio, gain |
| $\mathbf{E}_{\text{fwd}}(\mathbf{r})$ | Forward electric field | $\text{V/m}$ | Driven by physical incident source |
| $\mathbf{E}_{\text{adj}}(\mathbf{r})$ | Adjoint electric field | $\text{m/V}$ (norm.) | Driven by virtual source $-\partial\mathcal{F}/\partial\mathbf{e}$ |
| $\rho(\mathbf{r}) \in [0, 1]$ | Continuous density variable | $1$ | Mapped to $\varepsilon_r = \varepsilon_1 + (\varepsilon_2-\varepsilon_1)\rho$ |

## Regime of Validity & Physical Limits

- **Local optimum, not global:** Gradient-based topology optimization converges rapidly ($20\text{–}50$ steps) to a *high-performing local optimum*. Multi-start random seeds or generative neural initialization ([[C79]]) diversify designs [@li2022inv].
- **Broadband & multi-angle cost:** While cost is independent of *pixel count $N_p$*, it scales linearly with the number of *frequencies and incident angles* ($N_\omega \times N_\theta$) unless reduced via stochastic minimax or rational interpolation.
- **Fabrication robustness ([[C82]]):** Unregularized topology optimization exploits sub-wavelength "checkerboard" needles and ultra-sharp corners that break under wet etching or lithography. Always apply Gaussian conic filtering + $\tanh$ projection + worst-case eroded/nominal/dilated robust formulation [@wang2011robust].
- **Non-reciprocal media:** If magneto-optic or time-modulated tensors make $\mathbf{A}^T \ne \mathbf{A}$, the adjoint solve requires the **transposed operator $\mathbf{A}^T$** (a distinct physical system with flipped bias field $\mathbf{B}_0 \to -\mathbf{B}_0$).
- **Physical ceilings ([[L14]], [[L15]]):** Topology optimization finds the *best geometry permitted by Maxwell's equations*, but cannot beat passive diffraction/efficiency, bandwidth, or causality limits—making inverse design strongest when paired with a priori physical bounds!

## Design Guidelines & Engineering Trade-offs

| Method | Gradient Runs / Step | Design Space | Multi-Cell Reuse | Best Application |
| :--- | :---: | :--- | :---: | :--- |
| **Finite Differences** | $N_p + 1$ | Low-dim ($N_p < 10$) | No | Tuning 2–5 parametric patch dimensions |
| **Adjoint Topology Opt.** | **$2$** (exact!) | Freeform ($10^3\text{–}10^6$ px) | One-off hero device | High-efficiency metagratings, metalenses [@pestourie2018] |
| **Tandem / cVAE ([[C79]])** | Amortized ($\mu\text{s}$ query) | Parametric / 2D | **High** | Real-time library lookup across large apertures |

## Worked Example: Speedup & Workflow on a $100\times 100$ Freeform Metagrating

Optimize a single-period dielectric metagrating ($\text{Si}$ in $\text{SiO}_2$, $\lambda_0 = 1.55\;\mu\text{m}$) discretized onto a $100\times 100$ binary grid ($N_p = 10{,}000$ pixels) to maximize $+1$ diffraction-order efficiency $\mathcal{F} = |c_{+1}|^2$:

1. **Finite-difference cost per step:** $N_p + 1 = \mathbf{10{,}001}$ RCWA/FDTD runs. At $1\;\text{s}$ per run, just *one* gradient step takes **$2.78\;\text{hours}$** ($50$ steps $= 5.8\;\text{days}$!).
2. **Adjoint method cost per step:** Exactly **$2$** runs (`forward` + `adjoint`) $= \mathbf{2.0\;\text{s}}$ per step—a **$5{,}000.5\times$ speedup**! Fifty iterations finish in **$< 2\;\text{minutes}$** on a single workstation!
3. **Robust binarization:** Continuation over projection sharpness $\beta \in \{2, 4, 8, 16, 32\}$ with a conic filter radius $r_f = 80\;\text{nm}$ converts grayscale intermediate permittivities into clean, lithographically printable silicon ridges satisfying $\ge 80\;\text{nm}$ minimum feature size [@wang2011robust; @pestourie2018].

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article matching Module 5 notation under $e^{+j\omega t}$, exact reciprocal adjoint derivation, custom two-panel SVG schematic, verified citations (`li2022inv`, `molesky2018`, `pestourie2018`, `wang2011robust`), and 10,000-pixel metagrating worked example. |
