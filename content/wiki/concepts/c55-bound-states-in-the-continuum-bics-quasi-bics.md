---
id: 'C55'
type: 'concept'
slug: 'bound-states-in-the-continuum-bics-quasi-bics'
title: 'Bound States in the Continuum (BICs) & Quasi-BICs'
short_title: 'Bound States in the Continuum (BICs) &…'
domain: 'Domain 6: Dispersion Engineering, Nonlocal Physics & Guided-Wave Metasurfaces'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Symmetry-protected BICs trap radiation completely (Q_rad → ∞) inside the light cone; controlled symmetry breaking α converts them into tunable ultra-high-Q quasi-BICs obeying Q_rad ∝ α⁻².'
core_equation: 'Q_{\text{rad}}(\alpha) = \frac{Q_0}{\alpha^2}\;\;(\text{or } \frac{Q_0}{\sin^2\alpha}), \qquad \frac{1}{Q_{\text{tot}}} = \frac{1}{Q_{\text{rad}}} + \frac{1}{Q_{\text{abs}}}'
prerequisites: ['C04', 'C08']
related_concepts: ['C15', 'C16', 'C47', 'C82']
related_limits: ['L07', 'L08', 'L12', 'L13', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['hsu2016', 'koshelev2018', 'rybin2017', 'miroshnichenko2010']
aliases: ['BIC', 'Quasi-BIC', 'q-BIC', 'Bound State in the Continuum', 'Supercavity Mode']
---

## Lead Definition

**Bound States in the Continuum (BICs)** are localized electromagnetic eigenmodes whose frequency lies *inside* the radiating light cone ($\omega > c_0 k_\parallel$), yet remain **completely decoupled from far-field radiation ($Q_{\text{rad}} \to \infty$)** due to symmetry protection or destructive interference between leaky channels [@hsu2016; @koshelev2018]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Introducing a tiny geometric **asymmetry perturbation $\alpha$** (e.g., tilting a pair of dielectric bars or cutting unequal dipole lengths) turns the invisible BIC into an observable **quasi-BIC (q-BIC)** with a *continuously engineerable* radiative quality factor obeying the universal inverse-square law **$Q_{\text{rad}} \propto \alpha^{-2}$** [@koshelev2018]—unlocking $Q > 10^3\text{–}10^5$ planar arrays for biosensing, narrowband filtering, microlasing, and nonlinear optics!

## Physical Intuition & Mechanism

- **Antiparallel cancellation (true BIC):** Inside a symmetric unit cell of two identical parallel bars ($\alpha = 0^\circ$), the out-of-phase eigenmode drives equal and opposite electric dipoles ($\mathbf{p}_1 = -\mathbf{p}_2$). Net far-field dipole moment vanishes identically ($\mathbf{p}_{\text{net}} = 0$)—light simply *cannot* enter or exit!
- **Controlled leakage (quasi-BIC):** Tilting each bar inward by angle $\alpha$ creates a tiny net transverse dipole $p_{\text{net}} \propto \sin\alpha$. Radiative decay scales as power ($\gamma_{\text{rad}} \propto |p_{\text{net}}|^2 \propto \sin^2\alpha$), yielding **$Q_{\text{rad}} = Q_0 / \sin^2\alpha \approx Q_0/\alpha^2$**—giving you a geometric "knob" to dial $Q$ anywhere from $50$ to $10^5$!
- **Loss & finite-size ceiling:** Total loaded $Q_{\text{tot}} = (Q_{\text{rad}}^{-1} + Q_{\text{abs}}^{-1})^{-1}$ never exceeds material absorption $Q_{\text{abs}}$ (or finite-array radiative leakage, [[C83]])! Setting $Q_{\text{rad}} = Q_{\text{abs}}$ achieves **maximum field enhancement and critical coupling** ([[C47]], [[C15]])!

![Two-panel schematic of BICs & Quasi-BICs (C55). Left: symmetric antiparallel bar pair (true BIC, α = 0°, γ_rad = 0) vs. tilted dimer (quasi-BIC, α > 0°, net p_x ≠ 0) and inverse-square law Q_rad = Q₀/sin²α. Right: log–log plot of pure radiative Q_rad vs. loss-capped Q_tot (Q_abs = 10⁴) across tilt α = 1°–25°, marking critical coupling Q_rad = Q_abs.](diagrams/c55-bound-states-in-the-continuum-bics-quasi-bics.svg)

## Mathematical Formulation

### 1. Universal Asymmetry Scaling Law [@koshelev2018]
For a symmetry-protected BIC broken by dimensionless asymmetry parameter $\alpha \ll 1$ (e.g., $\alpha = \Delta L / L$ or $\sin\theta_{\text{tilt}}$):

$$
Q_{\text{rad}}(\alpha) = \frac{Q_0}{\alpha^2}\;\;\bigl(\text{or } \frac{Q_0}{\sin^2\alpha}\bigr), \qquad
Q_{\text{tot}} = \left(\frac{1}{Q_{\text{rad}}} + \frac{1}{Q_{\text{abs}}} + \frac{1}{Q_{\text{scat}}}\right)^{-1}
$$

Near resonance, the q-BIC produces a sharp **[[C16|Fano]] line shape** with vanishing linewidth $\Gamma \propto \alpha^2 \to 0$ as $\alpha \to 0$!

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\alpha$ | Asymmetry parameter | — | $\sin\theta_{\text{tilt}}$ or $\Delta L/L$ breaking unit-cell symmetry |
| $Q_0$ | Lattice-dependent prefactor | — | Determined by unit-cell geometry/index (often $10\text{–}300$) |
| $Q_{\text{abs}}, Q_{\text{scat}}$ | Material / roughness loss $Q$ | — | Hard ceiling capping observed $Q_{\text{tot}}$ |

## Regime of Validity & Physical Limits

- **Fabrication roughness & tolerance cliff ([[L15]], [[C82]]):** Chasing $Q = 10^5$ requires $\alpha \approx 1^\circ\text{–}2^\circ$, making the resonance hyper-sensitive to sidewall taper, surface roughness, and finite array truncation ([[C83]] — keep $N \gtrsim 20\times 20\text{–}50\times 50$ cells!) [@hsu2016; @rybin2017].
- **Solver warning ([[C73]]):** Never simulate high-$Q$ q-BICs with truncated FDTD runs — switch to **FEM eigenmode/frequency domain**!
- **Delay–bandwidth limit ([[L12]]):** Extreme $Q$ stores energy for long lifetimes, trading instantaneous bandwidth strictly for narrowband selectivity.

## Design Guidelines & Engineering Trade-offs

| Tilt Angle $\alpha$ | Ideal $Q_{\text{rad}}$ ($Q_0 = 100$) | Loss-Capped $Q_{\text{tot}}$ ($Q_{\text{abs}}=10^4$) | Practical Platform |
| :---: | :---: | :---: | :--- |
| **$1^\circ$** | $328{,}314$ | $9{,}704$ (under-coupled) | Fragile; needs ultra-pure Si + big array |
| **$5.7^\circ$** | **$10{,}000$** | **$5{,}000$ (critical!)** | Max field enhancement / absorber ([[C47]]) |
| **$10^\circ$** | $3{,}316$ | $2{,}490$ | Robust optical/THz biosensor |
| **$20^\circ$** | $855$ | $788$ | High-yield PCB / mmWave filter |

## Worked Example: Tuning a Tilted-Dimer q-BIC to Critical Coupling

Given a low-loss silicon metasurface dimer with $Q_0 = 100$ and intrinsic material/scattering loss $Q_{\text{abs}} = 10{,}000$:
1. **Optimal critical-coupling angle:** Solve $Q_{\text{rad}} = 100/\sin^2\alpha = 10{,}000 \implies \sin\alpha = 0.10 \implies \alpha = \mathbf{5.74^\circ}$.
2. **Loaded $Q$ & modulation depth:** At $\alpha = 5.74^\circ$, $Q_{\text{tot}} = \mathbf{5{,}000}$ and field enhancement peaks! Dropping further to $\alpha = 1^\circ$ pushes $Q_{\text{rad}} = 328\text{k} \gg Q_{\text{abs}}$, collapsing resonance visibility (severely under-coupled!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with symmetry-protected BIC physics, $Q_{\text{rad}} \propto \alpha^{-2}$ law, loss-cap critical coupling analysis, custom two-panel SVG schematic, verified citations (`hsu2016`, `koshelev2018`, `rybin2017`, `miroshnichenko2010`), and worked example. |
