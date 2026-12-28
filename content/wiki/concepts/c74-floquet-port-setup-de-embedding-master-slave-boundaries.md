---
id: 'C74'
type: 'concept'
slug: 'floquet-port-setup-de-embedding-master-slave-boundaries'
title: 'Floquet Port Setup, De-Embedding & Master/Slave Boundaries'
short_title: 'Floquet Port Setup, De-Embedding &…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Prevents the two #1 CST/HFSS unit-cell errors: forgetting to de-embed Floquet port phase back to the metasurface plane (z = 0) and truncating ports at 2 modes above the oblique grating-lobe cutoff.'
core_equation: '\mathbf{E}(\mathbf{r}+\mathbf{p}) = \mathbf{E}(\mathbf{r})\,e^{-j\mathbf{k}_t\cdot\mathbf{p}}, \qquad \Delta\phi_{\text{err}} = -2 k_0 \cos\theta\,\Delta z'
prerequisites: ['C04', 'C07']
related_concepts: ['C17', 'C18', 'C73', 'C75']
related_limits: ['L04', 'L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?tab=lab5']
blog_links: []
references: ['holloway2012', 'kuester2003', 'wood1902', 'rayleigh1907', 'brongersma2025']
aliases: ['Floquet Port', 'Master/Slave Boundaries', 'Unit-Cell De-Embedding', 'Periodic Boundary Conditions', 'PBC']
---

## Lead Definition

**Floquet port setup, reference-plane de-embedding, and Master/Slave periodic boundaries** turn a single simulated meta-atom into an exact model of an infinite 2D periodic metasurface illuminated at arbitrary angle $(\theta, \phi)$ [@holloway2012; @kuester2003]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Two setup errors cause over half of invalid student CST/HFSS results: **(1) failing to de-embed the Floquet port** from the top of the airbox back down to the metasurface interface ($z = 0$), which adds huge linear phase errors that ruin GSTC retrieval ([[C75]]) and RIS phase maps; and **(2) truncating the port to only 2 modes ($\text{TE}_{00}, \text{TM}_{00}$)** above the oblique grating cutoff $f_g(\theta) = c_0/[p(1+\sin\theta)]$, hiding diffracted power so $1 - |S_{11,00}|^2$ falsely mimics broadband absorption [@rayleigh1907; @wood1902]!

## Physical Intuition & Mechanism

- **Why air padding is mandatory:** Near the patterned copper or dielectric pillars, high-order *evanescent* Floquet harmonics decay exponentially as $e^{-\alpha_{mn} z}$. Placing the Floquet port too close lets evanescent fields hit the port wall and corrupt $S$-parameters; keep airbox height $\Delta z \ge \max(\lambda_{\max}/4,\; p)$.
- **Why de-embedding is mandatory:** Because the port sits $\Delta z$ above the metasurface ($z = 0$), a wave traveling to the surface and back acquires extra vacuum phase $e^{-j 2 k_z \Delta z}$—turning a flat $180^\circ$ AMC band into a wildly spinning sawtooth! Setting **De-embed distance = $+\Delta z$** mathematically multiplies out that excess vacuum propagation, restoring true surface phase $\angle\Gamma(z=0)$.
- **Why 2 modes fail at oblique angles:** Once $f > f_g(\theta)$ ([[L04]], [[C17]]), a $(−1, 0)$ diffraction beam turns propagating and carries real power back toward the port. If the port only extracts modes $(0,0)$, the solver either absorbs/drops the higher-order power silently—creating a *phantom* "100% absorber" that disappears in an actual chamber!

![Two-panel schematic of Floquet Port Setup, De-Embedding & Master/Slave Boundaries (C74). Left: unit-cell simulation box showing Floquet port Z_max (≥6–10 modes), air padding Δz ≥ λ₀/4, de-embedding distance back to z = 0, Master/Slave PBC walls, substrate, and PEC backing, highlighting the two #1 errors. Right: exact oblique grating cutoff f_g(θ) = c₀/(p(1+sin θ)) for p = 12 mm shading safe 2-mode vs. propagating multi-mode regions.](diagrams/c74-floquet-port-setup-de-embedding-master-slave-boundaries.svg)

## Mathematical Formulation

### 1. Bloch–Floquet Periodic Boundary Condition (Master / Slave)
For a rectangular lattice with lattice vectors $\mathbf{p}_x, \mathbf{p}_y$ and transverse incident wavevector $\mathbf{k}_t = k_0\sin\theta(\cos\phi\,\hat{\mathbf{x}} + \sin\phi\,\hat{\mathbf{y}})$ under $e^{+j\omega t}$:

$$
\mathbf{E}(\mathbf{r} + \mathbf{p}_i) = \mathbf{E}(\mathbf{r})\,e^{-j\mathbf{k}_t\cdot\mathbf{p}_i}, \qquad
\mathbf{H}(\mathbf{r} + \mathbf{p}_i) = \mathbf{H}(\mathbf{r})\,e^{-j\mathbf{k}_t\cdot\mathbf{p}_i}
$$

### 2. Reference-Plane De-Embedding & Grating-Lobe Cutoff
For the specular $(0, 0)$ mode with normal wavenumber $k_{z,00} = k_0\cos\theta$, shifting the reference plane inward by $\Delta z$ transforms the measured port reflection $S_{11}^{\text{port}}$ to the true surface reflection:

$$
S_{11}^{(z=0)} = S_{11}^{\text{port}}\,e^{+j\,2 k_0 \Delta z \cos\theta}, \qquad
\Delta\phi_{\text{err}} = -2 k_0 \Delta z \cos\theta
$$

For a square cell of period $p$, higher-order Floquet mode $(m, n)$ propagates whenever $k_{z,mn} = \sqrt{k_0^2 - |\mathbf{k}_t + \frac{2\pi}{p}(m\hat{\mathbf{x}} + n\hat{\mathbf{y}})|^2}$ becomes real; the lowest cutoff occurs at $(m, n) = (-1, 0)$ ([[L04]], [[C17]]):

$$
f_g(\theta) = \frac{c_0}{p\,(1 + \sin\theta)}, \qquad
A_{\text{true}} = 1 - \sum_{m,n \in \text{prop}}\!\bigl(|S_{11,mn}|^2 + |S_{21,mn}|^2\bigr)
$$

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{p}_i$ | Unit-cell lattice vector | $\text{m}$ | Master-to-Slave periodic translation |
| $\mathbf{k}_t$ | Transverse wavevector | $\text{rad/m}$ | $k_0\sin\theta(\cos\phi\,\hat{\mathbf{x}} + \sin\phi\,\hat{\mathbf{y}})$ |
| $\Delta z$ | Airbox padding / de-embed distance | $\text{m}$ | Keep $\ge \lambda_0/4$; enter $+\Delta z$ in port de-embed |
| $f_g(\theta)$ | First grating-lobe cutoff | $\text{Hz}$ | Lowest frequency where $(−1,0)$ propagates |

## Regime of Validity & Physical Limits

- **Sub-wavelength homogenization limit ([[L04]], [[C18]]):** Keep $p \le \lambda_{\min}/[1 + \sin\theta_{\max}]$ (ideally $p \le \lambda_{\min}/3$ to suppress Wood–Rayleigh coupling near $f_g(\theta)$ [@wood1902; @rayleigh1907]).
- **Infinite-array assumption ([[L15]], [[C83]]):** Floquet ports model an infinite periodic sheet with zero edge diffraction—never directly valid for sparse 3×3 or 4×4 panels!
- **Transmission de-embedding (2-port cells):** For unbacked metasurfaces of thickness $d$, de-embed *both* top port ($\Delta z_1$) and bottom port ($\Delta z_2$) to the top/bottom interfaces before applying GSTC/NRW retrieval ([[C75]]) [@holloway2012].

## Design Guidelines & Engineering Trade-offs

| Parameter | Student Mistake | Best-Practice Setting | Impact |
| :--- | :--- | :--- | :--- |
| **Airbox height $\Delta z$** | $\lambda_0/20$ (evanescent error) | $\max(\lambda_{\max}/4,\; p)$ | Clean decay of reactive Floquet modes |
| **De-embedding** | `0 mm` (left at port wall) | Exact `+Δz` to $z = 0$ plane | Restores flat physical AMC / GSTC phase |
| **Number of Floquet modes** | `2` (`TE00, TM00` only) | `6–10` modes (include all prop.) | Prevents fake absorption above $f_g(\theta)$ |
| **Symmetry walls (PEC/PMC)** | Used at oblique $\theta \neq 0^\circ$ | Master/Slave PBC only for $\theta > 0^\circ$ | PEC/PMC enforces $\mathbf{k}_t = 0$ (breaks oblique!) |

## Worked Example: De-Embedding Error & $p = 12\;\text{mm}$ Grating Cutoff

1. **Un-de-embedded airbox phase error ($\Delta z = 5.0\;\text{mm}$):**
   - At $10\;\text{GHz}$ ($\lambda_0 = 29.98\;\text{mm}$): $\Delta\phi_{\text{err}} = \mathbf{120.1^\circ}$ at $0^\circ$ ($84.9^\circ$ at $45^\circ$, $60.0^\circ$ at $60^\circ$)!
   - At $28\;\text{GHz}$ ($\lambda_0 = 10.71\;\text{mm}$): $\Delta\phi_{\text{err}} = \mathbf{336.2^\circ}$ at $0^\circ$ ($237.8^\circ$ at $45^\circ$, $168.1^\circ$ at $60^\circ$)! Even a **$1.0\;\text{mm}$** mis-offset at $28\;\text{GHz}$ ruins phase by **$67.2^\circ$**!
2. **Grating cutoff for $p = 12\;\text{mm}$ ([[L04]]):** At normal incidence, $f_g(0^\circ) = \mathbf{24.98\;\text{GHz}}$. Sweeping obliquely slashes $f_g$ to **$16.66\;\text{GHz}$** at $30^\circ$, **$14.63\;\text{GHz}$** at $45^\circ$, **$13.39\;\text{GHz}$** at $60^\circ$, and **$12.71\;\text{GHz}$** at $75^\circ$! Simulating Ku-band ($12\text{–}18\;\text{GHz}$) with only 2 modes hides propagating $(−1,0)$ energy above $13.4\;\text{GHz}$.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with Bloch–Floquet PBCs, de-embedding phase formula, grating-mode power-balance audit, custom two-panel SVG schematic, verified citations (`holloway2012`, `kuester2003`, `wood1902`, `rayleigh1907`, `brongersma2025`), and exact 10/28 GHz worked example. |
