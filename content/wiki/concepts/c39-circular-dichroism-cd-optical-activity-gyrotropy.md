---
id: 'C39'
type: 'concept'
slug: 'circular-dichroism-cd-optical-activity-gyrotropy'
title: 'Circular Dichroism (CD) & Optical Activity (Gyrotropy)'
short_title: 'Circular Dichroism (CD) & Optical…'
domain: 'Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity'
priority: 'Advanced'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Differential absorption (CD = A_RCP − A_LCP) and polarization-plane rotation (optical activity) between circularly polarized eigenwaves in chiral and gyrotropic metasurfaces—enabling spin-selective absorption, polarization imaging, and enantiomer biosensing.'
core_equation: 'n_{\pm} = n \pm \kappa, \qquad \theta_{\text{ORD}} = k_0 d\,\operatorname{Re}(\kappa), \qquad \text{CD}_A = A_{\text{RCP}} - A_{\text{LCP}}'
prerequisites: ['C05', 'C06', 'C34', 'C38']
related_concepts: ['C35', 'C36', 'C37', 'C40', 'C41', 'C42']
related_limits: ['L06', 'L09', 'L12', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['khaliq2023', 'plum2009', 'menzel2010', 'fedotov2006', 'asadchy2018', 'achouri2015', 'caloz2018']
aliases: ['Circular Dichroism', 'Optical Activity', 'Optical Rotatory Dispersion', 'Gyrotropy', 'Chiral Absorption', 'Cotton Effect']
---

## Lead Definition

**Circular dichroism (CD)** and **optical activity** (optical rotatory dispersion, **ORD**) are the imaginary and real manifestations of **circular birefringence** ($n_+ \neq n_-$) experienced by right-circularly polarized (RCP) and left-circularly polarized (LCP) eigenwaves traversing a chiral or gyrotropic metasurface [@khaliq2023; @asadchy2018]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

- **Optical Activity (ORD):** Arises from a difference in **phase velocity** ($\operatorname{Re}(n_+) \neq \operatorname{Re}(n_-)$), rotating the azimuth of an incident linearly polarized wave by $\theta_{\text{ORD}} = k_0 d\,\operatorname{Re}(\kappa)$ per pass.
- **Circular Dichroism (CD):** Arises from differential **attenuation / absorption** ($\operatorname{Im}(n_+) \neq \operatorname{Im}(n_-)$), producing spin-selective absorption ($\text{CD}_A = A_{\text{RCP}} - A_{\text{LCP}}$) or transmission ($\text{CD}_T = T_{\text{RCP}} - T_{\text{LCP}}$) that converts linear polarization into elliptical polarization [@khaliq2023; @menzel2010].

Whereas natural chiral molecules exhibit tiny Pasteur parameters ($\kappa \sim 10^{-5}\text{–}10^{-4}$), engineered 3D helical, twisted bilayer, and quasi-BIC chiral metasurfaces achieve **giant optical activity ($\sim 10^4\times$ stronger than quartz)** and near-unitary circular dichroism ($\text{CD} \to \pm 1$) within sub-wavelength thickness [@khaliq2023; @plum2009].

## Physical Intuition & Mechanism

In a structurally chiral meta-atom—such as a gold nanohelix, twisted bilayer split-ring resonator, or slanted dielectric pillar lacking all mirror and inversion planes ([[C38]])—an incident electric field drives a **collinear magnetic dipole moment** ($\mathbf{p} \parallel \mathbf{m}$, encoded by diagonal magnetoelectric susceptibility $\chi_{em}^{xx} = -\chi_{me}^{xx}$ in [[C05]], [[C06]]). Because RCP and LCP waves carry opposite relative phase ($\pm 90^\circ$) between $\mathbf{E}$ and $\mathbf{H}$, one handedness drives the electric and magnetic resonances **in phase** (strong resonant excitation and ohmic/dielectric absorption), while the opposite handedness drives them **out of phase** (weak interaction and high transmission) [@khaliq2023; @asadchy2018]!

Crucially, designers must separate **two fundamentally different forms of gyrotropy** via a mirror round-trip test [@caloz2018; @menzel2010]:

1. **Reciprocal chiral optical activity (Pasteur $\kappa$, [[L09]]):** Breaking spatial mirror symmetry (*parity* $\mathcal{P}$) while preserving time-reversal symmetry ($\mathcal{T}$) causes polarization rotation to **unwind completely upon reflection from an ordinary mirror** ($+\theta - \theta = 0^\circ$)!
2. **Nonreciprocal Faraday gyrotropy ($\mathbf{B}_0$ magnetic bias, [[C42]]):** Applying an axial DC magnetic field breaks time-reversal symmetry ($\mathcal{T}$) while preserving mirror parity, causing polarization rotation to **double on round-trip reflection** ($+\theta + \theta = 2\theta$)—enabling true optical and microwave isolators!

![Two-panel schematic and Cotton-effect dispersion plot for Circular Dichroism (CD) & Optical Activity (C39). Left: mirror round-trip contrast between reciprocal chiral optical activity (Pasteur κ, rotation +θ unwinds to 0° upon reflection) and nonreciprocal Faraday gyrotropy (ferrite B₀ bias, +45° doubles to +90° on return). Right: Kramers–Kronig Cotton-effect curves vs. normalized frequency ω/ω₀ showing dispersive ORD θ = k₀ d Re(κ) crossing zero exactly at the resonance ω₀ where CD = A_RCP − A_LCP (Im κ) peaks, annotated with the 10 GHz worked slab (θ_ORD = 8.41°, CD_A = +24.6%).](diagrams/c39-circular-dichroism-cd-optical-activity-gyrotropy.svg)

## Mathematical Formulation

### 1. Chiral Constitutive Relations, Eigenwaves & Cotton Effect ($e^{+j\omega t}$)

For an isotropic reciprocal chiral (Pasteur) slab of thickness $d$, the Tellegen/Pasteur constitutive equations under $e^{+j\omega t}$ ([[C06]]) read [@asadchy2018; @achouri2015]:

$$
\mathbf{D} \;=\; \varepsilon_0 \varepsilon_r \mathbf{E} \;-\; j\frac{\kappa}{c_0}\mathbf{H}, \qquad
\mathbf{B} \;=\; \mu_0 \mu_r \mathbf{H} \;+\; j\frac{\kappa}{c_0}\mathbf{E}
$$

Diagonalizing Maxwell's equations in the circular basis $\mathbf{e}_{\pm} = \frac{1}{\sqrt{2}}(\hat{x} \mp j\hat{y})$ yields two circularly polarized eigenwaves with **identical wave impedance** $\eta = \eta_0\sqrt{\mu_r/\varepsilon_r}$ (zero polarization mixing at normal incidence!) and split refractive indices:

$$
n_{\pm} \;=\; n \pm \kappa, \qquad n = \sqrt{\varepsilon_r \mu_r} = n' - j n'', \qquad \kappa = \kappa' - j\kappa''
$$

Under $e^{+j\omega t}$, passivity requires $\operatorname{Im}(n_\pm) \le 0 \implies \mathbf{|\kappa''| \le n''}$ (lossless media cannot exhibit absorption CD!). For an impedance-matched slab of thickness $d$, circular transmission coefficients $t_{\pm} = e^{-j k_0 (n \pm \kappa) d}$ yield exact optical rotation $\theta_{\text{ORD}}$, ellipticity $\psi$, and circular dichroism [@khaliq2023; @menzel2010]:

$$
\theta_{\text{ORD}} \;=\; \frac{1}{2}\arg\!\left(\frac{t_{--}}{t_{++}}\right) \;=\; k_0 d\,\operatorname{Re}(\kappa), \qquad
\psi \;=\; \arctan\!\left(\frac{|t_{--}| - |t_{++}|}{|t_{--}| + |t_{++}|}\right) \;=\; \arctan\!\bigl[\tanh(k_0 d\,\kappa'')\bigr]
$$

$$
\text{CD}_T \;=\; |t_{++}|^2 - |t_{--}|^2, \qquad \text{CD}_A \;=\; A_{\text{RCP}} - A_{\text{LCP}}
$$

Because $\kappa(\omega)$ obeys causal Kramers–Kronig relations (e.g., Condon Lorentzian $\kappa(\omega) = \frac{F\,\omega_0\omega}{\omega_0^2 - \omega^2 + j\omega\gamma}$ under $e^{+j\omega t}$), **$\operatorname{Re}(\kappa)$ (ORD) exhibits an antisymmetric zero-crossing right where $-\operatorname{Im}(\kappa)$ (CD) reaches its resonant peak**—the celebrated **Cotton effect**!

### 2. Circular Jones Matrix Test: True Chirality vs. Asymmetric Transmission

In the circular Jones transmission matrix $\mathbf{T}_{\text{circ}} = \begin{pmatrix} t_{++} & t_{+-} \\ t_{-+} & t_{--} \end{pmatrix}$ ([[C34]], [[C37]]):

- **True 3D chiral optical activity / CD** resides on the **diagonal**: **$t_{++} \neq t_{--}$** (requires breaking all mirror planes in 3D, or oblique extrinsic chirality [[C38]] [@plum2009]). For a **$C_4$-symmetric** chiral metasurface, $t_{+-} = t_{-+} = 0$ identically, giving pure, polarization-azimuth-independent CD!
- **Planar 2D asymmetric transmission ([[C40]])** resides on the **off-diagonal**: **$t_{+-} \neq t_{-+}$** (occurs in achiral/planar anisotropic lossy structures where $t_{++} = t_{--}$ yet $T_{\text{RCP}} = |t_{++}|^2 + |t_{-+}|^2 \neq T_{\text{LCP}}$ [@fedotov2006; @menzel2010]). Always inspect the full $2\times 2$ circular Jones matrix—never report $|t_{-+}|^2 - |t_{+-}|^2$ as intrinsic CD!

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\kappa = \kappa' - j\kappa''$ | Pasteur chirality parameter | $1$ | Splits eigen-indices $n_\pm = n \pm \kappa$; passivity needs $|\kappa''| \le n''$ |
| $\theta_{\text{ORD}}$ | Optical rotation angle | $\text{rad}$ or $\text{deg}$ | Azimuth rotation of LP wave; $= k_0 d\,\kappa'$ for matched slab |
| $\psi$ | Polarization ellipticity angle | $\text{rad}$ or $\text{deg}$ | Measures differential amplitude attenuation of RCP vs. LCP |
| $\text{CD}_A, \text{CD}_T$ | Absorption / transmission CD | $1$ | Bounded in $[-1, +1]$; maximum $\pm 0.5$ on free-standing electric sheet ([[L06]]) |

## Regime of Validity & Physical Limits

- **Reciprocity ([[L09]], [[C41]]):** Chiral metasurfaces are strictly reciprocal ($t_{++}^+ = t_{++}^-$, $t_{--}^+ = t_{--}^-$, and $t_{+-}^+ = t_{-+}^-$). A chiral absorber can exhibit $A_{\text{RCP}} = 100\%, A_{\text{LCP}} = 0\%$, yet it **cannot** act as a one-way optical isolator [@caloz2018; @menzel2010].
- **Single-layer absorption ceiling ([[L06]]):** A free-standing ultrathin electric sheet cannot exceed $50\%$ absorption; pushing $\text{CD}_A \to 1.0$ requires a **PEC ground plane** (chiral mirror reflecting one spin and absorbing the other) or a **3D / bilayer magnetoelectric stack** [@khaliq2023].
- **Loss & Kramers–Kronig bandwidth trade-off ([[L12]], [[L13]]):** Giant CD requires deliberate loss ($\kappa'' \neq 0$) at resonance, while low-loss pure ORD rotators must operate off-resonance on the dispersive wings of $\kappa'(\omega)$ (limiting fractional bandwidth).
- **Substrate symmetry breaking ([[C38]]):** Even a strictly planar 2D chiral pattern placed on a dielectric substrate breaks front–back mirror symmetry weakly, generating weak true CD ($t_{++} \neq t_{--}$) that vanishes if embedded in a symmetric superstrate!

## Design Guidelines & Engineering Trade-offs

| Chiral Metasurface Class | Symmetry Required | Typical Peak CD / ORD | Bandwidth | Primary Application |
| :--- | :--- | :---: | :---: | :--- |
| **Twisted bilayer PCB / SRR** | $C_4$ twist ($\Delta\phi \neq 0, 90^\circ$) | $\text{CD}_A \sim 0.6\text{–}0.9$, ORD $\sim 45^\circ\text{–}90^\circ$ | $5\text{–}15\%$ | Microwave/THz spin filters & rotators |
| **3D gold nanohelix array** | 3D helical (no $\sigma$ plane) | $\text{CD}_T \sim 0.7\text{–}0.85$ | Octave (broadband!) | Broadband optical circular polarizers [@khaliq2023] |
| **Dielectric chiral quasi-BIC** | Perturbed slanted Si dimer | $\text{CD}_T > 0.90$, $Q \sim 10^2\text{–}10^4$ | Ultra-narrow | Chiral lasing & enantiomer sensing [@khaliq2023] |
| **Extrinsic tilted achiral array** [@plum2009] | Oblique $\mathbf{k}_i$ breaks $\sigma$ | $\text{CD}_T \sim 0.3\text{–}0.6$ | Moderate | Simple planar fab; angle-tunable sign flip! |

## Worked Example: $10\;\text{GHz}$ Matched Chiral Metasurface Slab ($d = 2.0\;\text{mm}$)

Consider a $d = 2.0\;\text{mm}$ impedance-matched bilayer chiral metasurface operating at $f = 10.0\;\text{GHz}$ ($k_0 = 209.58\;\text{rad/m}$) with effective index $n = 2.00 - j\,0.25$ and Pasteur parameter $\kappa = 0.35 - j\,0.18$ (satisfying passivity $|\kappa''| = 0.18 \le n'' = 0.25$):

1. **Split eigenwave refractive indices:**
   $$n_+ = n + \kappa = 2.35 - j\,0.43 \;\;(\text{RCP}), \qquad n_- = n - \kappa = 1.65 - j\,0.07 \;\;(\text{LCP})$$
2. **Circular transmission amplitudes & powers ($t_\pm = e^{-j k_0 n_\pm d}$):**
   - RCP: $|t_{++}| = e^{-209.58 \times 0.43 \times 0.002} = \mathbf{0.8351} \implies T_{\text{RCP}} = \mathbf{69.73\%}$, $A_{\text{RCP}} = \mathbf{30.27\%}$.
   - LCP: $|t_{--}| = e^{-209.58 \times 0.07 \times 0.002} = \mathbf{0.9711} \implies T_{\text{LCP}} = \mathbf{94.30\%}$, $A_{\text{LCP}} = \mathbf{5.70\%}$.
3. **Optical activity, ellipticity, and circular dichroism:**
   - **ORD rotation:** $\theta_{\text{ORD}} = k_0 d\,\kappa' = 209.58 \times 0.002 \times 0.35 = 0.1467\;\text{rad} = \mathbf{8.41^\circ}$ (giant rotatory power of **$4205^\circ/\text{m}$** in just $\lambda_0/15$ thickness!).
   - **Ellipticity:** $\psi = \arctan\!\left(\frac{0.9711 - 0.8351}{0.9711 + 0.8351}\right) = \mathbf{4.31^\circ}$.
   - **Absorption CD:** $\text{CD}_A = A_{\text{RCP}} - A_{\text{LCP}} = \mathbf{+24.57\%}$ ($\text{CD}_T = -24.57\%$).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with Pasteur constitutive derivation under $e^{+j\omega t}$, Kramers–Kronig Cotton effect, circular Jones diagnostic separating true 3D chirality from planar asymmetric transmission and Faraday gyrotropy, custom two-panel SVG schematic, verified citations (`khaliq2023`, `plum2009`, `menzel2010`, `fedotov2006`, `asadchy2018`, `achouri2015`, `caloz2018`), and 10 GHz chiral slab worked example. |
