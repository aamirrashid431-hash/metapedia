---
id: 'C80'
type: 'concept'
slug: 'physics-informed-neural-networks-pinns-maxwell-residual-losses'
title: 'Physics-Informed Neural Networks (PINNs) & Maxwell Residual Losses'
short_title: 'Physics-Informed Neural Networks (PINNs)…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Recommended'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Embeds Maxwell PDE residuals, Floquet boundary conditions, passivity, and reciprocity directly inside neural-network loss functions to cut labeled full-wave data needs and curb unphysical extrapolation.'
core_equation: '\mathcal{L} = \mathcal{L}_{\text{data}} + \lambda_{\text{PDE}}\|\nabla\times\nabla\times\mathbf{E} - k_0^2\varepsilon_r\mathbf{E}\|^2'
prerequisites: ['C04', 'C07', 'C78']
related_concepts: ['C77', 'C79', 'C84']
related_limits: ['L01', 'L09', 'L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['raissi2019', 'chen2020pinn', 'so2023', 'li2022inv']
aliases: ['PINN', 'Physics-Informed Neural Network', 'Maxwell Residual Loss', 'Physics-Informed Machine Learning', 'EM PINN']
---

## Lead Definition

**Physics-Informed Neural Networks (PINNs)** incorporate the governing differential operators of electromagnetism—specifically the frequency-domain vector Helmholtz / curl–curl Maxwell residual $\nabla\times(\mu_r^{-1}\nabla\times\mathbf{E}) - k_0^2\varepsilon_r(\mathbf{r})\mathbf{E} = \mathbf{0}$, Floquet-periodic boundary conditions, and passive/reciprocal scattering constraints ($\mathbf{S}^\dagger\mathbf{S} \preceq \mathbf{I}$, $\mathbf{S} = \mathbf{S}^T$)—directly into the training loss via automatic differentiation (autodiff), slashing labeled full-wave simulation data requirements and suppressing unphysical extrapolation [@raissi2019; @chen2020pinn; @so2023]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

## Physical Intuition & Mechanism

- **Why pure black-box surrogates waste compute & break physics:** A conventional data-driven MLP ([[C78]]) only sees input–output pairs $(\mathbf{g}, \mathbf{S})$. Outside its training box, it can casually predict $|S_{11}|^2 + |S_{21}|^2 = 1.18$ (creating energy out of thin air, violating [[L09]]!) or miss sharp Fano resonances between sparse frequency samples.
- **Free supervision from Maxwell's equations:** At every unlabeled spatial collocation point $\mathbf{r}_c \in \Omega$, autodiff computes exact spatial derivatives $\partial_x, \partial_y, \partial_z$ of the predicted complex field $\hat{\mathbf{E}}(\mathbf{r}_c)$ with zero extra solver calls! Penalizing the curl–curl residual forces the neural field to obey Maxwell's equations continuously across space—dramatically cutting labeled simulation counts and even letting PINNs **infer unknown permittivity maps $\varepsilon_r(\mathbf{r})$** from sparse, noisy near-field scans [@chen2020pinn].

![Two-panel schematic of Physics-Informed Neural Networks and Maxwell Residual Losses (C80). Left: PINN architecture mapping coordinates (x, y, z, ω) through a smooth MLP/FNO into field Ê(r) and an AutoDiff block evaluating ∇×∇×Ê − k₀²εÊ, alongside the composite loss equation and key inverse-problem advantages. Right: comparison table contrasting Data-Only Surrogates versus PINNs across labeled simulations needed, OOD extrapolation, training time, and sharp metal-edge handling.](diagrams/c80-physics-informed-neural-networks-pinns-maxwell-residual-losses.svg)

## Mathematical Formulation

### 1. Composite Physics-Informed Loss Function (Time-Harmonic $e^{+j\omega t}$)

Parameterize real and imaginary field components $\hat{\mathbf{E}}_\theta(\mathbf{r}, \omega) = \operatorname{Re}(\hat{\mathbf{E}}) + j\operatorname{Im}(\hat{\mathbf{E}})$ using smooth activations (e.g., $\tanh$, $\sin$/SIREN, or Fourier-feature encodings—never piecewise-linear ReLU, whose second derivative is identically zero!). For non-magnetic media ($\mu_r = 1$):

$$
\mathcal{L}(\theta) = \mathcal{L}_{\text{data}} + \lambda_{\text{PDE}}\,\mathcal{L}_{\text{Maxwell}} + \lambda_{\text{BC}}\,\mathcal{L}_{\text{Floquet}} + \lambda_{\text{phys}}\,\mathcal{L}_{\text{passivity}}
$$

where the individual terms evaluate:

$$
\mathcal{L}_{\text{Maxwell}} = \frac{1}{N_c}\sum_{c=1}^{N_c}\left\|\nabla\times\nabla\times\hat{\mathbf{E}}_\theta(\mathbf{r}_c) - k_0^2\,\varepsilon_r(\mathbf{r}_c)\,\hat{\mathbf{E}}_\theta(\mathbf{r}_c)\right\|_2^2
$$

$$
\mathcal{L}_{\text{passivity}} = \frac{1}{N_\omega}\sum_{m=1}^{N_\omega}\left\|\operatorname{ReLU}\!\left(\sigma_{\max}(\mathbf{S}(\omega_m)) - 1\right)\right\|_2^2, \qquad \mathcal{L}_{\text{rec}} = \|\mathbf{S} - \mathbf{S}^T\|_F^2
$$

Here $\sigma_{\max}(\mathbf{S})$ denotes the largest singular value of the predicted multi-port scattering matrix, directly enforcing passive energy conservation $\mathbf{S}^\dagger\mathbf{S} \preceq \mathbf{I}$ ([[L09]]), while $\operatorname{Im}(\varepsilon_r) \le 0$ keeps dielectric loss strictly passive under $e^{+j\omega t}$!

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{r}_c$ | Unlabeled collocation point | $\text{m}$ | Sampled throughout unit-cell volume $\Omega$ |
| $\lambda_{\text{PDE}}, \lambda_{\text{BC}}, \lambda_{\text{phys}}$ | Loss-balancing weights | varies | Dynamically tuned (e.g., NTK/GradNorm) |
| $\sigma_{\max}(\mathbf{S})$ | Spectral norm of $\mathbf{S}$ | $1$ | Must satisfy $\sigma_{\max}(\mathbf{S}) \le 1$ (passive) |
| $\hat{\mathbf{E}}_\theta$ | Neural predicted field | $\text{V/m}$ | Smoothly differentiable in $(x, y, z)$ |

## Regime of Validity & Physical Limits

- **Spectral bias & stiff high-$k_0$ waves:** Standard MLPs learn low-frequency modes first and struggle on electrically large domains ($D \gg \lambda_0$) where fields oscillate rapidly. **Random Fourier features**, **periodic SIREN activations**, or **Fourier Neural Operators (FNOs)** mitigate spectral bias [@so2023].
- **Sharp PEC edge singularities:** True electric fields diverge as $r^{-1/2}$ at knife-edge metal patch corners ([[C73]]). Smooth PINNs smear out edge singularities—causing phase errors on resonant metallic RF patches unless paired with hard domain masks or integral-equation (MoM) formulations!
- **Soft penalty $\ne$ hard guarantee:** Minimizing $\mathcal{L}_{\text{passivity}}$ reduces passivity violations on average but *cannot* mathematically guarantee $|S_{11}|^2 + |S_{21}|^2 \le 1$ at unseen queries. For strict passive surrogates, parameterize $\mathbf{S}$ via a **Cayley transform / unitary layer** or enforce hard bounds at inference ([[L01]], [[L09]]).
- **Never skip full-wave sign-off:** PINNs accelerate inverse retrieval and exploration, but final tape-out/fabrication requires converged FEM, FDTD, or MoM verification ([[C73]]) and free-space VNA measurement ([[C84]]) [@li2022inv].

## Design Guidelines & Engineering Trade-offs

| Criterion | Data-Only Surrogate ([[C78]]) | PINN / Maxwell-Residual Loss |
| :--- | :--- | :--- |
| **Labeled full-wave runs** | High ($1{,}000\text{–}10{,}000$) | **Low ($50\text{–}500$ + free collocation)** |
| **Out-of-distribution physics** | Poor (can violate $\|\mathbf{S}\| \le 1$) | **Strong** (PDE-regularized) |
| **Training compute per epoch** | **Fast** (minutes, no 2nd derivs.) | Slower (autodiff Hessian/curl–curl) |
| **Sharp metallic corners** | Easy ($S$-parameters only) | Challenging (field singularities) |
| **Inverse $\varepsilon_r(\mathbf{r})$ from sparse scans** | Infeasible | **Native strength** [@chen2020pinn] |

## Worked Example: Diagnosing a Lossy-Dielectric PINN Residual & Passivity Check

Suppose a 2D TM PINN reconstructs the electric field $E_z(x, y)$ across a silicon meta-atom ($\varepsilon_r = 12.0 - j0.05$ at $f_0 = 10\;\text{GHz}$, $k_0 = 209.6\;\text{m}^{-1}$) over a $5\;\text{mm}\times 5\;\text{mm}$ domain using $N_c = 4{,}096$ collocation points and only $100$ sparse sensor samples:

1. **Scalar 2D TM Helmholtz residual:** Since $\mathbf{E} = E_z(x,y)\hat{\mathbf{z}}$, the curl–curl operator simplifies to the scalar residual:
   $$R_c = \frac{\partial^2 \hat{E}_z}{\partial x^2} + \frac{\partial^2 \hat{E}_z}{\partial y^2} + k_0^2(12.0 - j0.05)\,\hat{E}_z$$
   (Note the negative imaginary part $-j0.05$ ensures passive attenuation under $e^{+j\omega t}$!)
2. **Dimensionless normalization (critical for convergence!):** Scale coordinates to $\tilde{x} = k_0 x$ so $\tilde{\nabla}^2 \hat{E}_z + \varepsilon_r \hat{E}_z = 0$. Without scaling, $k_0^2 = 4.39 \times 10^4\;\text{m}^{-2}$ swamps $\mathcal{L}_{\text{data}}$ by four orders of magnitude and stalls gradient descent!
3. **Passivity audit at output port:** Evaluating a candidate prediction returning $S_{11} = 0.62 - j0.30$ and $S_{21} = 0.50 + j0.52$ gives $|S_{11}|^2 + |S_{21}|^2 = 0.4744 + 0.5204 = 0.9948 \le 1.00$ ($\sigma_{\max} \le 1$, passive ✅). If an unregularized baseline predicts $|S_{11}|^2 + |S_{21}|^2 = 1.08$, the ReLU passivity penalty fires immediately during training, driving energy balance back inside the physical unit ball [@raissi2019; @chen2020pinn].

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with normalized Maxwell curl–curl residual, passivity/reciprocity soft penalties under $e^{+j\omega t}$, custom two-panel SVG schematic, verified citations (`raissi2019`, `chen2020pinn`, `so2023`, `li2022inv`), and 10 GHz 2D TM PINN worked example. |
