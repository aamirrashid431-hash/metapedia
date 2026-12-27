---
id: 'C05'
type: 'concept'
slug: 'surface-susceptibility-tensors'
title: 'Surface Susceptibility Tensors'
short_title: 'Surface Susceptibility Tensors'
domain: 'Domain 1: Electromagnetic Foundations, Homogenization & Boundary Formalisms'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'complete'
last_updated: '2026-12-27'
summary: 'Encodes electric, magnetic, and magnetoelectric responses in 36 complex tensor components (units: m)—the thickness-independent, universal constitutive language of bianisotropic metasurface synthesis.'
core_equation: '\mathbf{P} = \varepsilon_0 \bar{\bar{\chi}}_{ee}\,\mathbf{E}_{\text{av}} + \frac{1}{c_0}\bar{\bar{\chi}}_{em}\,\mathbf{H}_{\text{av}}, \qquad \mathbf{M} = \bar{\bar{\chi}}_{mm}\,\mathbf{H}_{\text{av}} + \frac{1}{\eta_0}\bar{\bar{\chi}}_{me}\,\mathbf{E}_{\text{av}}'
prerequisites: ['C01', 'C04']
related_concepts: ['C02', 'C06', 'C07', 'C08', 'C09', 'C14', 'C29', 'C37', 'C41', 'C75']
related_limits: ['L03', 'L05', 'L06', 'L09', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: ['https://aamirrashid431-hash.github.io/blog/oblique-incidence-angular-stability-metasurfaces/']
references: ['achouri2015', 'kuester2003', 'holloway2009', 'holloway2012', 'asadchy2016', 'asadchy2018', 'epstein2016tap', 'achouri2023', 'tretyakov2015', 'radi2015', 'glybovski2016']
aliases: ['Surface Susceptibilities', 'Bianisotropic Susceptibility Tensors', 'GSTC Susceptibilities', '36-Component Surface Tensor']
---

## Lead Definition

**Surface susceptibility tensors** ($\bar{\bar{\chi}}_{ee}, \bar{\bar{\chi}}_{mm}, \bar{\bar{\chi}}_{em}, \bar{\bar{\chi}}_{me}$) constitute the four $3\times 3$ macroscopic constitutive tensors—**36 complex scalar components in total**—that linearly relate the induced electric and magnetic surface polarization densities ($\mathbf{P}, \mathbf{M}$) of an electrically thin metasurface to the average macroscopic electromagnetic fields ($\mathbf{E}_{\text{av}}, \mathbf{H}_{\text{av}}$) at its equivalent plane $z = 0$ [@achouri2015; @kuester2003; @holloway2009]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Unlike bulk effective parameters ($\varepsilon_r, \mu_r$), which depend on an arbitrary slab thickness $h$ and develop unphysical artifacts as $h \to 0$, every surface susceptibility component carries SI units of **meters ($\text{m}$)** (representing a bulk susceptibility integrated across the vanishing thickness $h$) and is uniquely defined for a sub-wavelength meta-atom lattice [@holloway2009; @holloway2012]. Together with [[C04|Generalized Sheet Transition Conditions (GSTCs)]], these tensors form the universal synthesis and characterization language for everything from single-layer frequency-selective surfaces ([[C02]]) to asymmetric, polarization-rotating, and power-conserving [[C06|bianisotropic]] metasurfaces [@asadchy2018; @achouri2015].

## Physical Intuition & Mechanism

Think of a metasurface unit cell as a miniature scattering black box carrying two types of dipolar antenna moments per unit area: an electric surface dipole density $\mathbf{P}$ ($\text{C/m}$) and a magnetic surface dipole density $\mathbf{M}$ ($\text{A}$). In an ordinary thin dielectric film, $\mathbf{E}_{\text{av}}$ drives only $\mathbf{P}$ ($\bar{\bar{\chi}}_{ee}$) and $\mathbf{H}_{\text{av}}$ drives only $\mathbf{M}$ ($\bar{\bar{\chi}}_{mm}$). In a general structured meta-atom—such as a split-ring resonator, a 3D helix, or an asymmetric 3-layer copper stack—the same circulating current produces *both* charge separation and magnetic flux, turning on the cross-coupling **magnetoelectric tensors** $\bar{\bar{\chi}}_{em}$ and $\bar{\bar{\chi}}_{me}$ [@asadchy2018; @tretyakov2015]:

- **Electric ($\bar{\bar{\chi}}_{ee}$):** Symmetric in-plane strips or patches support even-parity electric currents where $\mathbf{E}_t$ is continuous; alone, $\bar{\bar{\chi}}_{ee}$ reproduces shunt sheet impedance ([[C02]]) and cannot exceed $50\%$ free-space absorption ([[L06]]) [@radi2015].
- **Magnetic ($\bar{\bar{\chi}}_{mm}$):** Current loops, SRRs, or high-index Mie magnetic-dipole disks ([[C12]]) produce odd-parity fields where $\mathbf{H}_t$ is continuous; balancing $\chi_{ee}^{xx} = \chi_{mm}^{yy}$ unlocks reflectionless $2\pi$ [[C14|Huygens' metasurfaces]].
- **Omega coupling ($\chi_{em}^{xy} = -\chi_{me}^{yx}$):** Breaking mirror symmetry along the surface normal $z$ (e.g., an asymmetric 3-layer PCB stack or $\Omega$-shaped inclusion) couples $E_x \leftrightarrow H_y$, yielding *different* wave impedances on opposite sides ($R^+ \neq R^-$) without breaking [[L09|reciprocity]]—essential for lossless steep-angle anomalous refraction ([[C29]], [[L05]]) [@epstein2016tap; @asadchy2016].
- **Chiral coupling ($\chi_{em}^{xx} = -\chi_{me}^{xx}$):** Breaking all mirror and inversion symmetries (3D helices, twisted dual-layer crosses) couples collinear $E_x \leftrightarrow H_x$, generating optical activity and circular dichroism ([[C06]], [[C39]]) [@achouri2015; @asadchy2018].

Meanwhile, the $z$-row and $z$-column entries ($\chi^{zz}, \chi^{xz}, \dots$) govern out-of-plane polarization densities $P_z, M_z$. Although invisible at strictly normal incidence for purely transverse plane waves, they couple into the tangential GSTCs through lateral spatial gradients ($\nabla_\parallel P_z, \nabla_\parallel M_z$) at oblique incidence—providing the lowest-order signature of [[C08|spatial dispersion]] [@kuester2003; @achouri2023].

![Two-panel diagram of Surface Susceptibility Tensors (C05). Left: complete 6×6 block matrix mapping (E_av, H_av) to (P, M) via four 3×3 quadrants (χ_ee, χ_em, χ_me, χ_mm) highlighting diagonal, omega (Ω), chiral (κ), and normal (zz) entries, plus the symmetry-reduction funnel from 36 general components to 21 reciprocal, 10 tangential, 4 diagonal, and 1 scalar sheet Z_s. Right: four physical coupling archetype cards (electric dipole strip, magnetic SRR/Mie disk, omega 3-layer/Ω-cell, and chiral helix) with exact e^{+jωt} passivity and losslessness rules.](diagrams/c05-surface-susceptibility-tensors.svg)

## Mathematical Formulation

### 1. Full 36-Component Surface Constitutive Relations
Following Kuester *et al.* [@kuester2003] and Achouri *et al.* [@achouri2015] under the $e^{+j\omega t}$ convention (matching Track B Module 1), the induced surface polarization densities at $z = 0$ satisfy:

$$
\begin{pmatrix} \mathbf{P} \\ \mathbf{M} \end{pmatrix}
\;=\;
\begin{pmatrix}
\varepsilon_0 \bar{\bar{\chi}}_{ee} & \dfrac{1}{c_0}\bar{\bar{\chi}}_{em} \\[8pt]
\dfrac{1}{\eta_0}\bar{\bar{\chi}}_{me} & \bar{\bar{\chi}}_{mm}
\end{pmatrix}
\begin{pmatrix} \mathbf{E}_{\text{av}} \\ \mathbf{H}_{\text{av}} \end{pmatrix}
$$

Equivalently, $\mathbf{P} = \varepsilon_0 \bar{\bar{\chi}}_{ee}\,\mathbf{E}_{\text{av}} + \frac{1}{c_0}\bar{\bar{\chi}}_{em}\,\mathbf{H}_{\text{av}}$ and $\mathbf{M} = \bar{\bar{\chi}}_{mm}\,\mathbf{H}_{\text{av}} + \frac{1}{\eta_0}\bar{\bar{\chi}}_{me}\,\mathbf{E}_{\text{av}}$, where $c_0 = 1/\sqrt{\mu_0\varepsilon_0}$ and $\eta_0 = \sqrt{\mu_0/\varepsilon_0} \approx 376.73\;\Omega$. Note that the prefactor $\frac{1}{c_0} = \varepsilon_0 \eta_0$ ensures $\mathbf{P}$ has units $\text{C/m}$, $\mathbf{M}$ has units $\text{A}$, and **all four tensors share the exact same SI unit of meters ($\text{m}$)**—simplifying algebraic inversion alongside the tangential GSTCs ([[C04]]):

$$
\hat{z}\times\Delta\mathbf{H} = j\omega\mathbf{P}_\parallel - \hat{z}\times\nabla_\parallel M_z, \qquad
\Delta\mathbf{E}\times\hat{z} = j\omega\mu_0\mathbf{M}_\parallel - \nabla_\parallel\!\left(\frac{P_z}{\varepsilon_0}\right)\times\hat{z}
$$

Substituting the $3\times 3$ tensors into the surface relation reveals the direct bridge from microscopic unit-cell polarizabilities ($\bar{\bar{\alpha}}$) and lattice interaction constant ($\bar{\bar{C}}$, see [[C09]]) to macroscopic susceptibilities: for a sparse planar array of period $p$ (surface number density $n_s = 1/p^2$), $\bar{\bar{\chi}} = n_s\,\bigl(\bar{\bar{\alpha}}^{-1} - \bar{\bar{C}}\bigr)^{-1}$ [@kuester2003; @holloway2012].

### 2. Fundamental Symmetry, Reciprocity, Passivity & Losslessness Constraints
Applying Lorentz reciprocity ([[L09]], [[C41]]) and Poynting power conservation to the GSTC sheet rigorously constrains the 36 complex components [@achouri2015; @asadchy2018; @epstein2016tap]:

- **Lorentz Reciprocity (36 $\to$ 21 independent complex components):**
  $$
  \bar{\bar{\chi}}_{ee} = \bar{\bar{\chi}}_{ee}^T, \qquad \bar{\bar{\chi}}_{mm} = \bar{\bar{\chi}}_{mm}^T, \qquad \bar{\bar{\chi}}_{em} = -\bar{\bar{\chi}}_{me}^T
  $$
  Here $\bar{\bar{\chi}}_{ee}$ and $\bar{\bar{\chi}}_{mm}$ each drop from 9 to 6 independent entries, while $\bar{\bar{\chi}}_{em}$ (9 entries) fixes $\bar{\bar{\chi}}_{me}$ uniquely—giving $6 + 6 + 9 = 21$ complex parameters (or $10$ when restricted purely to tangential $2\times 2$ sub-tensors: $3 + 3 + 4 = 10$).
- **Losslessness (Energy Conservation):** For a reciprocal, **lossless** metasurface under $e^{+j\omega t}$, the electric and magnetic tensors are **purely real** ($\bar{\bar{\chi}}_{ee} = \bar{\bar{\chi}}_{ee}^*$, $\bar{\bar{\chi}}_{mm} = \bar{\bar{\chi}}_{mm}^*$) while the magnetoelectric tensors are **purely imaginary** ($\bar{\bar{\chi}}_{em} = -\bar{\bar{\chi}}_{em}^*$, $\bar{\bar{\chi}}_{me} = -\bar{\bar{\chi}}_{me}^*$) [@achouri2015; @epstein2016tap].
- **Passivity (Non-Negative Dissipated Power, $e^{+j\omega t}$):** Integrating time-averaged Poynting flux $\frac{1}{2}\operatorname{Re}(\mathbf{E}^+\times\mathbf{H}^{+*} - \mathbf{E}^-\times\mathbf{H}^{-*})\cdot(-\hat{z}) \ge 0$ yields the $6\times 6$ positive-semidefinite dissipation matrix condition (consistent with $\varepsilon = \varepsilon_0\varepsilon_r(1 - j\tan\delta)$):
  $$
  \frac{j}{2}\bigl(\bar{\bar{X}} - \bar{\bar{X}}^\dagger\bigr) \;\succeq\; 0, \qquad
  \bar{\bar{X}} \;\equiv\; \begin{pmatrix} \bar{\bar{\chi}}_{ee} & \bar{\bar{\chi}}_{em} \\ \bar{\bar{\chi}}_{me} & \bar{\bar{\chi}}_{mm} \end{pmatrix}
  $$
  For diagonal (non-bianisotropic) sheets, this simplifies immediately to **$\operatorname{Im}(\chi_{ee}^{ii}) \le 0$ and $\operatorname{Im}(\chi_{mm}^{ii}) \le 0$** under $e^{+j\omega t}$! Positive imaginary parts indicate either unphysical gain or a reversed time-harmonic convention ($e^{-j\omega t}$) / de-embedding error.

### 3. Tangential $2\times 2$ Decomposition & Relation to Sheet Impedance ($Z_s$)
When normal dipoles vanish or are absorbed into angular dependence, the $x$–$y$ tangential sub-matrix $\bar{\bar{\chi}}_\parallel$ reduces cleanly by [[C37|point-group symmetry]] (Neumann's principle) [@achouri2023]:

| Symmetry / Device Class | Non-Zero Tangential Components | DOF (Recip.) | Characteristic EM Behavior |
| :--- | :--- | :---: | :--- |
| **Pure Electric Sheet ([[C02]])** | $\chi_{ee}^{xx}$ (or $\chi_{ee}^{yy}$) | $1$ | Shunt $Z_s = \frac{1}{j\omega\varepsilon_0\chi_{ee}^{xx}}$; $T=1+R$, $A \le 50\%$ |
| **Monoanisotropic Huygens ([[C14]])** | $\chi_{ee}^{xx}, \chi_{mm}^{yy}$ (and dual $y, x$) | $2$–$4$ | Symmetric $R^+ = R^-$; full $2\pi$ transmission when $\chi_{ee}^{xx} = \chi_{mm}^{yy}$ |
| **Omega-Bianisotropic ([[C06]], [[C29]])** | $\chi_{ee}^{xx}, \chi_{mm}^{yy}, \chi_{em}^{xy} = -\chi_{me}^{yx}$ | $3$–$6$ | Asymmetric $R^+ \neq R^-$; impedance matching ($\eta_1 \leftrightarrow \eta_2$) & [[L05]] bypass |
| **Chiral / Optical Activity ([[C39]])** | $\chi_{ee}^{xx}=\chi_{ee}^{yy}, \chi_{mm}^{xx}=\chi_{mm}^{yy}, \chi_{em}^{xx}=-\chi_{me}^{xx}$ | $3$–$4$ | Polarization rotation & circular dichroism; mirror symmetry broken |
| **General Planar Bianisotropic** | Full $2\times 2$ blocks ($\chi_{ee}, \chi_{mm}, \chi_{em}, \chi_{me}$) | $10$ | Arbitrary polarization conversion, asymmetric transmission & wavefront shaping |
| **Full Nonreciprocal 3D Tensor** | All 36 complex entries ($\chi_{ee} \neq \chi_{ee}^T$ or $\chi_{em} \neq -\chi_{me}^T$) | $36$ | Requires external bias (ferrite, graphene) or time modulation ([[C42]], [[C68]]) |

For a single purely electric sheet ($\bar{\bar{\chi}}_{mm} = \bar{\bar{\chi}}_{em} = \bar{\bar{\chi}}_{me} = 0$), comparing $\mathbf{J}_s = j\omega\mathbf{P}_\parallel = j\omega\varepsilon_0\bar{\bar{\chi}}_{ee,\parallel}\mathbf{E}_{\text{av},t}$ directly to [[C02]] gives the exact equivalence $\bar{\bar{Y}}_s = j\omega\varepsilon_0\bar{\bar{\chi}}_{ee,\parallel} = j\frac{k_0}{\eta_0}\bar{\bar{\chi}}_{ee,\parallel}$. For a diagonal monoanisotropic sheet at normal incidence ($E_x, H_y$), exact forward scattering and bidirectional retrieval under $e^{+j\omega t}$ read:

$$
\chi_{ee}^{xx} = -\frac{2j}{k_0}\,\frac{1 - T - R}{1 + T + R}, \qquad
\chi_{mm}^{yy} = -\frac{2j}{k_0}\,\frac{1 - T + R}{1 + T - R}
$$

$$
R = \frac{j k_0 (\chi_{mm}^{yy} - \chi_{ee}^{xx})}{2\!\left(1 - \frac{k_0^2}{4}\chi_{ee}^{xx}\chi_{mm}^{yy}\right) + j k_0 (\chi_{ee}^{xx} + \chi_{mm}^{yy})}, \qquad
T = \frac{2\!\left(1 + \frac{k_0^2}{4}\chi_{ee}^{xx}\chi_{mm}^{yy}\right)}{2\!\left(1 - \frac{k_0^2}{4}\chi_{ee}^{xx}\chi_{mm}^{yy}\right) + j k_0 (\chi_{ee}^{xx} + \chi_{mm}^{yy})}
$$

### 4. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{P}, \mathbf{M}$ | Electric / magnetic surface polarization density | $\text{C/m}$, $\text{A}$ | Dipole moments per unit area induced on $z = 0$ |
| $\bar{\bar{\chi}}_{ee}, \bar{\bar{\chi}}_{mm}$ | Electric / magnetic surface susceptibility tensor | $\text{m}$ | Co-coupled surface polarizability density ($\int_h \chi_{\text{bulk}}\,dz$) |
| $\bar{\bar{\chi}}_{em}, \bar{\bar{\chi}}_{me}$ | Magnetoelectric (bianisotropic) tensors | $\text{m}$ | Encodes omega ($\Omega$, off-diag.) and chiral ($\kappa$, diag.) coupling |
| $\bar{\bar{X}}$ | Unified $6\times 6$ susceptibility matrix | $\text{m}$ | Compact block tensor governing passivity $\frac{j}{2}(\bar{\bar{X}}-\bar{\bar{X}}^\dagger)\succeq 0$ |
| $\varepsilon_0, \mu_0, \eta_0, c_0$ | Vacuum permittivity, permeability, impedance, light speed | SI | $\eta_0 = \sqrt{\mu_0/\varepsilon_0} \approx 376.73\;\Omega$, $c_0 = 2.998\times 10^8\;\text{m/s}$ |
| $k_0$ | Free-space wavenumber | $\text{rad/m}$ | $\omega / c_0 = 2\pi / \lambda_0$ |

## Regime of Validity & Physical Limits

- **Sub-wavelength homogenization & multipoles ([[C07]], [[L04]]):** The dipolar 36-component model holds accurately only while unit-cell pitch satisfies $p \ll \lambda_0$ (practically $p \lesssim \lambda_0/5$) and no higher-order propagating [[L04|Floquet grating lobes]] or strong quadrupole/octupole resonances dominate [@holloway2009; @achouri2023]. Larger dielectric resonators or quasi-BIC cells require extended multipolar GSTCs incorporating quadrupolar tensors [@achouri2023].
- **Spatial dispersion ([[C08]]):** Strict locality assumes $\bar{\bar{\chi}}$ is independent of transverse wavevector $\mathbf{k}_\parallel$. Near resonances, surface-wave poles, or steep phase gradients, $\bar{\bar{\chi}}(\omega, \mathbf{k}_\parallel)$ varies significantly with incidence angle $\theta$ [@asadchy2016; @asadchy2018].
- **Power conservation & bianisotropic necessity ([[L05]], [[L06]]):** Omitting $\bar{\bar{\chi}}_{mm}$ enforces the $50\%$ free-space absorption ceiling ([[L06]]). Omitting omega coupling $\chi_{em}^{xy}$ caps local passive anomalous reflection efficiency at $\eta_{\max} = \frac{4\cos\theta_i\cos\theta_r}{(\cos\theta_i+\cos\theta_r)^2}$ ([[L05]]), forcing reflectionless wide-angle designs to engage $\bar{\bar{\chi}}_{em}$ or auxiliary surface waves [@epstein2016tap; @asadchy2016].
- **Bandwidth & material loss bounds ([[L03]], [[L13]]):** Large resonant values of $|\chi_{ee}|$ or $|\chi_{mm}|$ concentrate stored reactive energy, constraining passive fractional bandwidth via [[L03|Chu–Harrington]] and amplifying dielectric/ohmic loss via [[L13]].
- **Reciprocity & unitarity ([[L09]]):** Any linear, time-invariant (LTI) passive meta-atom built from symmetric $\varepsilon, \mu$ media cannot realize nonreciprocal isolation ($\chi_{ee} \neq \chi_{ee}^T$ or $\chi_{em} \neq -\chi_{me}^T$) without biasing or time modulation.

> [!IMPORTANT] Sign-Convention Alert (`e^{+jωt}` vs. `e^{-jωt}`)
> Under MetaPedia's $e^{+j\omega t}$ convention ($\varepsilon = \varepsilon_0\varepsilon_r(1 - j\tan\delta)$), **passive loss requires $\operatorname{Im}(\chi_{ee}), \operatorname{Im}(\chi_{mm}) \le 0$**, and the monoanisotropic inversion formula carries **$-2j/k_0$** (verified directly against a $188.4\;\Omega/\text{sq}$ lossy sheet, which yields $\chi_{ee}^{xx} = -j\,9.54\;\text{mm}$, and a passive lossy Huygens cell $(9.55 - 1.5j)\;\text{mm}$, which gives $|R|^2+|T|^2 = 0.731 < 1$). Papers written in optics under $e^{-j\omega t}$ conjugate every $j$, flipping $-2j/k_0 \to +2j/k_0$ and $\operatorname{Im}(\chi) \le 0 \to \operatorname{Im}(\chi) \ge 0$ [@achouri2015]. Never mix formulas across the two conventions!

## Design Guidelines & Engineering Trade-offs

| Synthesis Target | Minimum Required Tensor Entries | Physical Unit-Cell Architecture | Key Practical Trade-Off |
| :--- | :--- | :--- | :--- |
| **Single-layer FSS / resistive sheet** | $\chi_{ee}^{xx}$ (1 scalar $\equiv Z_s$) | Etched Cu patch/grid, ITO film | Lowest cost & profile; $|T|^2 = \cos^2(\angle T)$ and $A \le 50\%$ |
| **Reflectionless $2\pi$ transmitarray** | $\chi_{ee}^{xx} = \chi_{mm}^{yy}$ (Huygens) | High-index Mie disks or Cu wire + SRR | Full $2\pi$ phase at $|T|\approx 1$; sensitive to loss ([[L13]]) & oblique detuning |
| **Impedance-matched AR / steep refractor** | $\chi_{ee}^{xx}, \chi_{mm}^{yy}, \chi_{em}^{xy} = -\chi_{me}^{yx}$ ($\Omega$) | Asymmetric 3-layer PCB cascade [@epstein2016tap] | Eliminates Fresnel mismatch & beats local [[L05]] drop; thicker stackup ($\sim\lambda/10\text{–}\lambda/4$) |
| **Polarization rotator / CD filter** | $\chi_{em}^{xx} = -\chi_{me}^{xx}$ ($\kappa$) + diag. | Twisted bilayer crosses, 3D helices | Compact chiral response; narrowband resonance & alignment tolerance |
| **Multipolar / quasi-BIC filter** | Dipolar $\bar{\bar{\chi}}$ + quadrupolar tensors | Symmetry-broken Si/ceramic arrays | Ultra-high $Q$ selectivity; strongly spatially dispersive ([[C08]]) |

## Worked Example: Synthesizing a Purely $\Omega$-Bianisotropic AR Sheet at $10\;\text{GHz}$

Suppose we eliminate the normal-incidence Fresnel reflection between **free space** ($z < 0$, $\eta_1 = \eta_0 = 376.73\;\Omega$) and a **dielectric half-space** ($z > 0$, $n_2 = 2$, $\varepsilon_{r2} = 4$, $\eta_2 = \eta_0/2 = 188.37\;\Omega$) at $f_0 = 10.0\;\text{GHz}$ ($\omega = 6.283\times 10^{10}\;\text{rad/s}$, $k_0 = 209.58\;\text{rad/m}$) using a **zero-thickness metasurface** at $z = 0$ with zero phase shift ($\phi_t = 0$). Without the sheet, Fresnel reflection wastes $|R_{\text{bare}}|^2 = \left|\frac{\eta_2 - \eta_1}{\eta_2 + \eta_1}\right|^2 = \left(-\frac{1}{3}\right)^2 = \mathbf{11.11\%}$ of incident power.

1. **Specify target boundary fields (zero reflection, unit power transmission):**
   For unit-amplitude $+z$ incidence ($E_i = 1\;\text{V/m}$), $R = 0$ gives $E^- = 1$, $H^- = 1/\eta_0$. Power conservation ($|E_t|^2/\eta_2 = |E_i|^2/\eta_1$) requires $E^+ = \sqrt{\eta_2/\eta_1} = 1/\sqrt{2} = 0.7071$ and $H^+ = E^+/\eta_2 = \sqrt{2}/\eta_0$. Hence:
   $$
   \Delta E_x = -0.2929,\quad \eta_0\Delta H_y = +0.4142,\quad E_{\text{av},x} = 0.8536,\quad \eta_0 H_{\text{av},y} = 1.2071
   $$
2. **Invert tangential GSTCs directly for polarization densities:**
   Using $\hat{z}\times\Delta\mathbf{H} = -\Delta H_y\hat{x} = j\omega P_x\hat{x}$ and $\Delta\mathbf{E}\times\hat{z} = -\Delta E_x\hat{y} = j\omega\mu_0 M_y\hat{y}$:
   $$
   P_x = \frac{j\,\Delta H_y}{\omega}, \qquad M_y = \frac{j\,\Delta E_x}{\omega\mu_0}
   $$
3. **Solve for the susceptibility tensors:**
   Notice $\Delta E_x$ and $\Delta H_y$ are purely real, making $P_x$ and $M_y$ **purely imaginary** while $E_{\text{av},x}$ and $H_{\text{av},y}$ are purely real! Therefore, a **lossless reciprocal solution** has **$\chi_{ee}^{xx} = \chi_{mm}^{yy} = 0$** and *pure* omega-bianisotropy:
   $$
   \chi_{em}^{xy} = \frac{c_0 P_x}{H_{\text{av},y}} = \frac{j}{k_0}\frac{\eta_0\Delta H_y}{\eta_0 H_{\text{av},y}} = \mathbf{+j\,1.637\;\text{mm}} \qquad (k_0|\Omega| = 0.343)
   $$
   $$
   \chi_{me}^{yx} = \frac{\eta_0 M_y}{E_{\text{av},x}} = \frac{j}{k_0}\frac{\Delta E_x}{E_{\text{av},x}} = \mathbf{-j\,1.637\;\text{mm}}
   $$
4. **Verify reciprocity, passivity & reverse illumination:**
   - **Reciprocity:** $\chi_{em}^{xy} = -\chi_{me}^{yx}$ holds to machine precision, and $\chi_{em}^{xy} \in j\mathbb{R}$ confirms **zero ohmic loss**!
   - **Reverse ($-z$) incidence test:** Sending a unit wave from the $n_2=2$ dielectric into air ($E^+ = 1, H^+ = -2/\eta_0 \to E^- = \sqrt{2}, H^- = -\sqrt{2}/\eta_0$) satisfies both GSTCs with **zero residual**, confirming simultaneous zero reflection from *both* sides ($R^+ = R^- = 0$, $S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$)—something physically impossible with any symmetric non-bianisotropic sheet ($\chi_{em} = 0$)!
   - **Contrast with a lossy electric resistor ($R_s = \eta_0/2$):** Plugging $R = -0.5, T = +0.5$ into $\chi_{ee}^{xx} = -\frac{2j}{k_0}\frac{1-T-R}{1+T+R}$ yields $\chi_{ee}^{xx} = \mathbf{-j\,9.543\;\text{mm}}$ ($\operatorname{Im}\chi_{ee}^{xx} < 0$, confirming passive dissipation!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-27 | Expanded to complete flagship concept article covering the full 36-component $6\times 6$ bianisotropic constitutive matrix (units: m), Lorentz reciprocity ($36\to 21\to 10$), losslessness and $e^{+j\omega t}$ passivity matrix conditions ($\operatorname{Im}\chi_{ee,mm} \le 0$), point-group reduction table, custom two-panel SVG schematic, verified citations (`asadchy2018`, `holloway2009`, `achouri2023`), and exact 10 GHz purely $\Omega$-bianisotropic AR coating worked example. |
