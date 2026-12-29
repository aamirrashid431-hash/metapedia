---
id: 'C09'
type: 'concept'
slug: 'individual-polarizability-lattice-interaction-constant'
title: 'Individual Polarizability & Lattice Interaction Constant'
short_title: 'Individual Polarizability & Lattice…'
domain: 'Domain 1: Electromagnetic Foundations, Homogenization & Boundary Formalisms'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Links isolated meta-atom polarizability α to collective 2D array response α_eff via the lattice interaction constant β_lattice, explaining collective resonance red-shifts and modified radiation damping.'
core_equation: '\hat{\alpha}_{\text{eff}}^{-1} = \hat{\alpha}^{-1} - \hat{\beta}_{\text{lattice}}, \qquad \operatorname{Im}\bigl(\alpha_{\text{eff}}^{-1}\bigr) = \frac{k_0}{2\varepsilon_0 p^2}'
prerequisites: ['C01']
related_concepts: ['C04', 'C05', 'C18', 'C75']
related_limits: ['L03', 'L04', 'L06', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['glybovski2016', 'tretyakov2015', 'kuester2003', 'garciadeabajo2007']
aliases: ['Lattice Interaction Constant', 'Effective Polarizability', 'Dipole Coupling', 'Lattice Sum', 'Array Polarizability']
---

## Lead Definition

**Individual polarizability ($\alpha$) and the lattice interaction constant ($\beta_{\text{lattice}}$)** connect the electromagnetic scattering response of a single *isolated* meta-atom to the collective response of an infinite 2D periodic metasurface via the Dyson relation **$\alpha_{\text{eff}}^{-1} = \alpha^{-1} - \beta_{\text{lattice}}$** [@glybovski2016; @tretyakov2015]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$, so passive electric polarizability obeys **$\operatorname{Im}(\alpha) \le 0$** (equivalently **$\operatorname{Im}(\alpha^{-1}) \ge 0$**).

Because every dipole feels not only the incident wave $\mathbf{E}_{\text{inc}}$ but also the summed fields of all neighboring dipoles ($\beta_{\text{lattice}}\mathbf{p}$), placing meta-atoms in a lattice **shifts resonance frequency** ($\operatorname{Re}\beta$) and **replaces single-dipole radiation damping with planar-array radiation damping** ($\operatorname{Im}\beta$) [@garciadeabajo2007; @tretyakov2015]!

## Physical Intuition & Mechanism

- **Frequency shift from neighbor coupling ($\operatorname{Re}\beta$):** For electric dipoles aligned along the array plane at sub-wavelength square pitch $p$, neighboring near fields pull in phase with the local dipole—softening the restoring force and **red-shifting** resonance frequency below the isolated particle resonance!
- **Radiation damping cancellation ($\operatorname{Im}\beta$):** An isolated dipole radiates isotropically into $4\pi$ steradians with damping $\operatorname{Im}(\alpha^{-1}) = k_0^3/(6\pi\varepsilon_0)$. An infinite sub-wavelength array cancels all sideways radiation by destructive interference, leaving *only* two plane waves ($+z, -z$) with damping **$k_0/(2\varepsilon_0 p^2)$**—which is **$3\lambda_0^2/(4\pi p^2)$ times stronger** than the isolated dipole!
- **Surface lattice resonances ([[C18]]):** As $p \to \lambda_0$, grazing diffraction rays interfere constructively across all cells and $\operatorname{Im}(\beta)$ develops a sharp Wood–Rayleigh singularity, producing ultra-narrow $Q > 10^3$ peaks [@garciadeabajo2007].

![Two-panel schematic of Individual Polarizability & Lattice Interaction Constant (C09). Left: 3×3 periodic dipole array highlighting E_loc = E_inc + β_lat·p, static red-shift Re(β) ≈ 0.36/(ε₀p³), and exact radiation damping replacement Im(α_eff⁻¹) = k₀/(2ε₀p²). Right: exact array-to-isolated damping ratio Γ_array/Γ_iso = 3λ₀²/(4πp²) vs. normalized pitch p/λ₀ (log scale), highlighting 2.15× at p = λ₀/3 and 23.9× at p = 0.1 λ₀.](diagrams/c09-individual-polarizability-lattice-interaction-constant.svg)

## Mathematical Formulation

### 1. Local Field & Dyson Relation ($e^{+j\omega t}$ Convention)
Under normal incidence, the induced electric dipole $\mathbf{p} = \alpha\mathbf{E}_{\text{loc}}$ sits in the local field $\mathbf{E}_{\text{loc}} = \mathbf{E}_{\text{inc}} + \beta_{\text{lattice}}\mathbf{p}$, giving:

$$
\mathbf{p} = \alpha_{\text{eff}}\mathbf{E}_{\text{inc}}, \qquad
\alpha_{\text{eff}}^{-1} = \alpha^{-1} - \beta_{\text{lattice}}
$$

For a lossless single electric dipole, energy conservation fixes $\operatorname{Im}(\alpha^{-1}) = +k_0^3/(6\pi\varepsilon_0)$. For an infinite square lattice of period $p < \lambda_0$, the dynamic interaction constant satisfies [@tretyakov2015; @glybovski2016]:

$$
\operatorname{Re}(\beta_{\text{lattice}}) \approx \frac{0.36}{\varepsilon_0 p^3}\quad(p \ll \lambda_0), \qquad
\operatorname{Im}(\beta_{\text{lattice}}) = \frac{k_0^3}{6\pi\varepsilon_0} - \frac{k_0}{2\varepsilon_0 p^2}
$$

Subtracting $\beta_{\text{lattice}}$ from $\alpha^{-1}$ **cancels** the $k_0^3/(6\pi\varepsilon_0)$ term *identically*, leaving the exact collective planar-array radiation damping:

$$
\operatorname{Im}\bigl(\alpha_{\text{eff}}^{-1}\bigr) = \frac{k_0}{2\varepsilon_0 p^2} \implies \frac{\Gamma_{\text{array}}}{\Gamma_{\text{iso}}} = \frac{3\pi}{k_0^2 p^2} = \frac{3\lambda_0^2}{4\pi p^2}
$$

### 2. Connection to Sheet Impedance $Z_s$ & GSTC $\chi_{ee}$
With surface dipole density $n_s = 1/p^2$, sheet admittance follows directly: $Y_s = j\omega n_s \alpha_{\text{eff}} = j\omega\varepsilon_0 \chi_{ee}$ (so $\chi_{ee} = \alpha_{\text{eff}} / (\varepsilon_0 p^2)$).

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\alpha, \alpha_{\text{eff}}$ | Isolated / array polarizability | $\text{F}\cdot\text{m}^2$ | Passive: $\operatorname{Im}(\alpha) \le 0$ ($e^{+j\omega t}$) |
| $\beta_{\text{lattice}}$ | Lattice interaction constant | $\text{F}^{-1}\cdot\text{m}^{-2}$ | Summed dipolar Green's function over $n \neq 0$ |
| $p$ | Square unit-cell pitch | $\text{m}$ | Sub-wavelength regime: $p < \lambda_0$ |

## Regime of Validity & Physical Limits

- **Point-dipole approximation:** Holds when meta-atom size $a \ll p$ (or inter-cell gap $g \gtrsim 0.2 p$); ultra-tight gaps excite strong quadrupole/higher-multipole coupling beyond scalar $\beta_{\text{lattice}}$.
- **Grating-lobe threshold ([[L04]], [[C18]]):** At $p = \lambda_0$, higher-order diffractive terms enter $\operatorname{Im}(\beta)$ and invalidate single-channel damping $k_0/(2\varepsilon_0 p^2)$.
- **Ohmic loss competition:** Collective broadening boosts $\Gamma_{\text{rad}}$ relative to fixed material loss $\Gamma_{\text{abs}}$, shifting critical coupling ([[C47]], [[C15]]) whenever cell pitch $p$ changes!

## Design Guidelines & Engineering Trade-offs

| Pitch $p/\lambda_0$ | Damping Ratio $\Gamma_{\text{array}}/\Gamma_{\text{iso}}$ | Neighbor Shift $\operatorname{Re}(\beta)$ | Practical Regime |
| :---: | :---: | :--- | :--- |
| **$0.10$** | **$23.9\times$** | Very strong red-shift | Ultra-broadband homogenized sheet |
| **$0.25$** | $3.82\times$ | Strong coupling | Standard RF/microwave unit cell |
| **$0.33$ ($\lambda_0/3$)** | **$2.15\times$** | Moderate coupling | Recommended absorber/RIS pitch |
| **$0.50$ ($\lambda_0/2$)** | $0.95\times$ | Weak static shift | Sparse antenna/reflectarray grid |

## Worked Example: $10\;\text{GHz}$ Square Dipole Array ($p = 10\;\text{mm} = \lambda_0/3$)

At $f = 10\;\text{GHz}$ ($\lambda_0 = 29.98\;\text{mm}$, $k_0 = 209.58\;\text{rad/m}$) with $p = 10\;\text{mm}$:
1. Static real shift: $\operatorname{Re}(\beta_{\text{lattice}}) \approx \frac{0.36}{\varepsilon_0 (0.01)^3} = \mathbf{4.07 \times 10^{16}\;\text{F}^{-1}\text{m}^{-2}}$.
2. Single-dipole radiation term: $\frac{k_0^3}{6\pi\varepsilon_0} = \mathbf{5.52 \times 10^{16}\;\text{F}^{-1}\text{m}^{-2}}$.
3. Array radiation term: $\frac{k_0}{2\varepsilon_0 p^2} = \mathbf{1.18 \times 10^{17}\;\text{F}^{-1}\text{m}^{-2}}$ — exactly **$2.15\times$ larger** than the isolated dipole, broadening radiative linewidth by more than a factor of two even without adding resistive loss!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with Dyson relation, exact $e^{+j\omega t}$ radiation damping cancellation, GSTC bridge, custom two-panel SVG schematic, verified citations (`glybovski2016`, `tretyakov2015`, `kuester2003`, `garciadeabajo2007`), and 10 GHz worked example. |
