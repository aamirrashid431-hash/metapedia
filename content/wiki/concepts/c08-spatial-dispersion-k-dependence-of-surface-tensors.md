---
id: 'C08'
type: 'concept'
slug: 'spatial-dispersion-k-dependence-of-surface-tensors'
title: 'Spatial Dispersion (k∥-Dependence of Surface Tensors)'
short_title: 'Spatial Dispersion (k∥-Dependence of…'
domain: 'Domain 1: Electromagnetic Foundations, Homogenization & Boundary Formalisms'
priority: 'Core'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-27'
summary: 'Explains why surface impedance Z_s(ω, k_∥) and susceptibility χ(ω, k_∥) depend explicitly on transverse wavevector k_∥ = k_0 sin θ, driving oblique TE/TM detuning, nonlocality, and surface-wave coupling.'
core_equation: '\tilde{\mathbf{P}}(\omega, \mathbf{k}_\parallel) = \varepsilon_0 \bar{\bar{\chi}}_{ee}(\omega, \mathbf{k}_\parallel)\,\tilde{\mathbf{E}}_{\text{av}}(\omega, \mathbf{k}_\parallel), \qquad \bar{\bar{Z}}_s(\omega, \mathbf{k}_\parallel) \approx \bar{\bar{Z}}_s(\omega, \mathbf{0}) + \alpha_2(\omega) k_\parallel^2'
prerequisites: ['C01', 'C02', 'C04', 'C05']
related_concepts: ['C06', 'C07', 'C09', 'C17', 'C18', 'C28', 'C48', 'C54', 'C55']
related_limits: ['L03', 'L04', 'L05', 'L06', 'L08', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: ['https://aamirrashid431-hash.github.io/blog/oblique-incidence-angular-stability-metasurfaces/']
references: ['asadchy2016', 'belov2003', 'luukkonen2008', 'kuester2003', 'silveirinha2007', 'alu2011', 'achouri2023', 'overvig2022', 'shastri2023', 'shastri2022', 'reshef2021', 'holloway2012', 'costa2012']
aliases: ['Spatial Dispersion', 'Nonlocal Response', 'Angular Dispersion', 'k-Space Metasurface Tensors', 'Oblique Sheet Impedance']
---

## Lead Definition

**Spatial dispersion** (equivalently, **electromagnetic nonlocality**) is the explicit dependence of a metasurface's effective constitutive parameters—sheet impedance $\bar{\bar{Z}}_s(\omega, \mathbf{k}_\parallel)$ or surface susceptibility tensors $\bar{\bar{\chi}}(\omega, \mathbf{k}_\parallel)$—on the transverse wavevector $\mathbf{k}_\parallel = k_x\hat{x} + k_y\hat{y}$ ($|\mathbf{k}_\parallel| = k_0\sin\theta$ in free space), in direct analogy to temporal dispersion's dependence on frequency $\omega$ [@belov2003; @asadchy2016; @shastri2023]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$ (so $\nabla_\parallel \leftrightarrow -j\mathbf{k}_\parallel$).

In real space, spatial dispersion means that the polarization induced at point $\mathbf{r}_\parallel$ depends not solely on the local field at $\mathbf{r}_\parallel$, but on a **spatial convolution** over neighboring meta-atoms at $\mathbf{r}_\parallel'$ [@shastri2023; @overvig2022]. Ignoring $\mathbf{k}_\parallel$-dependence explains why oblique-incidence performance routinely diverges from normal-incidence [[C19|equivalent-circuit models]] (ECMs), yet deliberately *engineering* strong spatial dispersion unlocks [[C54|nonlocal flat optics]], analog spatial differentiation, [[C55|quasi-BICs]], and ultra-selective angular filters [@reshef2021; @shastri2022].

## Physical Intuition & Mechanism

Whereas temporal dispersion arises from inertia and finite relaxation time inside a resonator (memory in $t$), **spatial dispersion arises from finite lateral electromagnetic communication** across the metasurface (coupling in $x, y$). Three distinct physical mechanisms make an array's response shift with incidence angle $\theta$:

1. **Out-of-plane normal polarizations ($P_z, M_z$):** Even inside a deeply sub-wavelength sheet ($p \ll \lambda_0$), an oblique TM electric field has a vertical component $E_z = E_0\sin\theta$ driving $P_z$, and an oblique TE magnetic field drives $M_z$. In the [[C04|GSTCs]], those dipoles enter through their lateral gradient $\nabla_\parallel \to -j\mathbf{k}_\parallel$, explicitly injecting linear and quadratic factors of $k_\parallel$ into the effective tangential boundary condition [@kuester2003; @achouri2023].
2. **Inter-cell near-field, guided-mode & surface-wave coupling:** Neighboring unit cells exchange fields through quasi-static capacitance/inductance, substrate slab modes, or spoof surface plasmons ([[C56]]). Whenever the incident tangential momentum $k_\parallel = k_0\sin\theta$ approaches a lateral mode wavenumber $k_{\text{sw}}(\omega)$ or a [[C18|Wood–Rayleigh anomaly]] ($|k_{t,mn}| = k_0$), the lattice interaction constant $C(\omega, \mathbf{k}_\parallel)$ ([[C09]]) develops a sharp pole—producing dramatic **strong spatial dispersion** [@belov2003; @shastri2023].
3. **Ambient modal impedance splitting & dielectric slab phase:** Even for a *perfectly local* sheet, free space splits TE and TM wave impedances by $1/\cos^2\theta$ ($\eta^{\text{TE}} = \eta_0/\cos\theta$ vs. $\eta^{\text{TM}} = \eta_0\cos\theta$: a $2{:}1$ ratio at $45^\circ$ and $4{:}1$ at $60^\circ$!), while a grounded dielectric backing slab (thickness $h$, $\varepsilon_r$) shifts its stub reactance with $k_{z,d} = k_0\sqrt{\varepsilon_r - \sin^2\theta}$ ([[C48]]) [@luukkonen2008; @costa2012]. Engineers must carefully separate this *extrinsic* Fresnel/slab angular shift from *intrinsic* $\mathbf{k}_\parallel$-dependence of $\bar{\bar{Z}}_s$ or $\bar{\bar{\chi}}$ itself!

![Two-panel schematic and exact angular-dispersion plot for Spatial Dispersion (C08). Left: cross-section of an oblique plane wave (k₀, angle θ, k_∥ = k₀ sin θ) illuminating a metasurface unit-cell array, annotating the three mechanisms (normal P_z/M_z via −jk_∥, inter-cell/SW mutual coupling C(k_∥), and TE/TM modal impedance split), local vs. nonlocal convolution/Fourier equations, and the weak Taylor expansion Z_s(ω,k_∥) ≈ Z_s(0) + α₂k_∥². Right: exact normalized ratios plotted from θ = 0° to 70° comparing free-space η^TE/η₀ (dashed blue, 2.00× at 60°), η^TM/η₀ (dashed emerald, 0.50× at 60°), constant TE patch |X_s| (dotted navy, 1.00×), and Luukkonen TM patch reactance shift |X_s^TM(θ)/X_s(0)| for free-standing air (crimson, 1.60× at 60°) vs. FR-4/air interface ε_eff = 2.7 (brass, 1.16× at 60°).](diagrams/c08-spatial-dispersion-k-dependence-of-surface-tensors.svg)

## Mathematical Formulation

### 1. Real-Space Convolution vs. Spectral ($\mathbf{k}_\parallel$-Domain) Constitutive Law
For a laterally shift-invariant (uniform periodic, homogenized) metasurface under $e^{+j\omega t}$, the most general linear surface polarization response is a 2D spatial convolution transformed into a product in transverse momentum space ($\mathbf{k}_\parallel$) [@shastri2023; @achouri2023]:

$$
\mathbf{P}(\omega, \mathbf{r}_\parallel) \;=\; \varepsilon_0 \iint \bar{\bar{\chi}}_{ee}(\omega, \mathbf{r}_\parallel - \mathbf{r}_\parallel')\,\mathbf{E}_{\text{av}}(\omega, \mathbf{r}_\parallel')\,d^2\mathbf{r}_\parallel'
\quad \xleftrightarrow{\;\mathcal{F}_\parallel\;} \quad
\tilde{\mathbf{P}}(\omega, \mathbf{k}_\parallel) \;=\; \varepsilon_0 \bar{\bar{\chi}}_{ee}(\omega, \mathbf{k}_\parallel)\,\tilde{\mathbf{E}}_{\text{av}}(\omega, \mathbf{k}_\parallel)
$$

with analogous relations for $\bar{\bar{\chi}}_{mm}(\omega, \mathbf{k}_\parallel)$, $\bar{\bar{\chi}}_{em}(\omega, \mathbf{k}_\parallel)$, and $\bar{\bar{\chi}}_{me}(\omega, \mathbf{k}_\parallel)$. Note the strict duality with **frequency dispersion**: temporal locality gives $\mathbf{P}(t) = \varepsilon_0\chi\mathbf{E}(t)$ (non-dispersive in $\omega$), while spatial locality gives $\bar{\bar{\chi}}(\omega, \mathbf{k}_\parallel) = \bar{\bar{\chi}}(\omega, \mathbf{0})$ (independent of $\theta$).

### 2. Weak Spatial Dispersion Expansion & Equivalence to Bianisotropy
When the lattice operates far from guided-mode resonances and deep below the grating cutoff ($k_\parallel p \ll 1$), $\bar{\bar{\chi}}(\omega, \mathbf{k}_\parallel)$ or $\bar{\bar{Z}}_s(\omega, \mathbf{k}_\parallel)$ admits a convergent Taylor series around $\mathbf{k}_\parallel = \mathbf{0}$ [@alu2011; @achouri2023]:

$$
\bar{\bar{Z}}_s(\omega, \mathbf{k}_\parallel) \;\approx\; \bar{\bar{Z}}_s(\omega, \mathbf{0}) \;+\; \sum_{\alpha} \bar{\bar{\alpha}}_{1,\alpha}(\omega)\,k_\alpha \;+\; \sum_{\alpha,\beta} \bar{\bar{\alpha}}_{2,\alpha\beta}(\omega)\,k_\alpha k_\beta \;+\; \cdots
$$

- **First-order terms ($O(k_\parallel)$, linear in $\mathbf{k}_\parallel$):** Represent spatial first derivatives ($\nabla_\parallel$) and are **mathematically equivalent to reciprocal bianisotropy** (chirality $\kappa$ and omega $\Omega$; see [[C05]], [[C06]])! In centrosymmetric cells with $z$-mirror symmetry, symmetry forces $\bar{\bar{\alpha}}_1 = 0$ [@alu2011; @achouri2023].
- **Second-order terms ($O(k_\parallel^2)$, proportional to $\sin^2\theta$):** Survive even in perfectly symmetric, non-bianisotropic sheets! They originate from quadrupolar moments ([[C12]]) and normal dipoles $P_z, M_z$ eliminated from the tangential GSTCs. For instance, substituting $P_z = \varepsilon_0\chi_{ee}^{zz} E_{\text{av},z}$ and $M_z = \chi_{mm}^{zz} H_{\text{av},z}$ with $\nabla_\parallel \to -j\mathbf{k}_\parallel$ and $E_z = -\frac{k_x}{\omega\varepsilon_0} H_y$ (TM plane wave in free space) produces an **exact $k_x^2$-dependent effective magnetic susceptibility** [@kuester2003]:
  $$
  \chi_{mm,\text{eff}}^{yy}(\omega, k_x) \;=\; \chi_{mm}^{yy} \;+\; \frac{k_x^2}{k_0^2}\,\chi_{ee}^{zz} \;=\; \chi_{mm}^{yy} \;+\; \chi_{ee}^{zz}\sin^2\theta
  $$
  (and dually $\chi_{ee,\text{eff}}^{xx}(\omega, k_y) = \chi_{ee}^{xx} + \chi_{mm}^{zz}\sin^2\theta$ for TE waves!).

### 3. Closed-Form Oblique Grid Dispersion (Luukkonen Model) & Strong Nonlocality
For a sub-wavelength capacitive copper patch array ($p \ll \lambda_0$, gap $g$, average interfacial permittivity $\varepsilon_{\text{eff}} = (\varepsilon_{r1}+\varepsilon_{r2})/2$, parameter $\alpha_g = \frac{k_0 p}{\pi}\sqrt{\varepsilon_{\text{eff}}}\ln[\csc(\pi g/2p)]$), **Luukkonen *et al.*** [@luukkonen2008] proved that spatial dispersion enters **asymmetrically between TE and TM** ($k_\parallel = k_0\sin\theta$):

$$
Z_{s,\text{patch}}^{\text{TE}}(\omega, \mathbf{k}_\parallel) \;=\; \frac{-j\eta_{\text{eff}}}{2\alpha_g}, \qquad
Z_{s,\text{patch}}^{\text{TM}}(\omega, \mathbf{k}_\parallel) \;=\; \frac{-j\eta_{\text{eff}}}{2\alpha_g\!\left(1 - \dfrac{k_\parallel^2}{2 k_0^2 \varepsilon_{\text{eff}}}\right)} \;=\; \frac{Z_s(0)}{1 - \dfrac{\sin^2\theta}{2\varepsilon_{\text{eff}}}}
$$

Conversely, for the Babinet-dual inductive wire grid (strip width $w$ replacing gap $g$), the **TE** polarization carries the $1 - \frac{\sin^2\theta}{2\varepsilon_{\text{eff}}}$ spatial-dispersion factor while TM stays nearly constant [@luukkonen2008]. Raising $\varepsilon_{\text{eff}}$ directly suppresses the $\frac{\sin^2\theta}{2\varepsilon_{\text{eff}}}$ term via **Snell refraction** ([[C48]]).

In **strong spatial dispersion**—famously demonstrated by Belov *et al.* in parallel wire media even as $p/\lambda_0 \to 0$ [@belov2003]—the Taylor series diverges completely because of a propagating longitudinal/TEM pole: $\varepsilon_{zz}(\omega, k_z) = \varepsilon_h\bigl(1 - \frac{k_p^2}{k_0^2\varepsilon_h - k_z^2}\bigr)$. In 2D metasurfaces, the same pole structure enables sharp momentum-space filters ($T(k_x) \propto \frac{k_x^2 - k_z^2}{\dots}$) for optical Laplacian edge detection and space compression ([[C54]]) [@reshef2021; @shastri2022; @shastri2023].

### 4. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{k}_\parallel = (k_x, k_y)$ | Transverse (in-plane) wavevector | $\text{rad/m}$ | $|\mathbf{k}_\parallel| = k_0\sin\theta$ in free space; conserved across planar interfaces |
| $\bar{\bar{Z}}_s(\omega, \mathbf{k}_\parallel)$ | Spatially dispersive sheet impedance | $\Omega/\text{sq}$ | Angle- and polarization-dependent shunt impedance tensor |
| $\bar{\bar{\chi}}(\omega, \mathbf{k}_\parallel)$ | Nonlocal surface susceptibility | $\text{m}$ | Spatial Fourier transform of nonlocal kernel $\bar{\bar{\chi}}(\omega, \mathbf{r}_\parallel - \mathbf{r}_\parallel')$ |
| $\bar{\bar{\alpha}}_1, \bar{\bar{\alpha}}_2$ | 1st / 2nd-order dispersion coefficients | $\Omega\cdot\text{m}$, $\Omega\cdot\text{m}^2$ | Odd terms map to bianisotropy; even terms persist in symmetric sheets |
| $\varepsilon_{\text{eff}}$ | Interfacial average permittivity | — | $(\varepsilon_{r1} + \varepsilon_{r2})/2$; suppresses patch TM dispersion via $1/(2\varepsilon_{\text{eff}})$ |
| $k_{\text{sw}}$ | Guided / surface-wave wavenumber | $\text{rad/m}$ | Produces resonant nonlocal poles when $k_\parallel \approx k_{\text{sw}}$ |

## Regime of Validity & Physical Limits

- **Diffraction & Wood–Rayleigh threshold ([[L04]], [[C18]]):** As $k_\parallel$ increases, the first grating order turns propagating at $p = \lambda_0 / (1 + \sin\theta)$, producing sharp cusps and anomalies in $Z_s(\omega, \mathbf{k}_\parallel)$ where single-mode impedance definitions collapse [@holloway2012; @costa2012].
- **Local power-conservation bound vs. nonlocality ([[L05]]):** Strictly *local* passive gradient metasurfaces hit $\eta_{\max} = \frac{4\cos\theta_i\cos\theta_r}{(\cos\theta_i+\cos\theta_r)^2}$ ($50.4\%$ at $0^\circ \to 80^\circ$). Deliberately harnessing **nonlocality / auxiliary evanescent waves** ([[C30]]) redistributes Poynting flux laterally to bypass [[L05]] [@asadchy2016; @epstein2016tap].
- **Thickness–nonlocality trade-off ([[L08]]):** Optical **spaceplates** and Fourier-domain spatial filters fundamentally require finite lateral propagation (hence finite thickness or high-$Q$ nonlocal delay)—quantified by the overlapping-channels thickness bound [[L08]] [@reshef2021; @shastri2023].
- **Nonlocal $Q$-factor & loss ceiling ([[L03]], [[L13]]):** Engineering steep angular selectivity ($\Delta\theta$ narrow, i.e., large $|\partial\chi/\partial k_\parallel|$) concentrates laterally propagating energy over an effective aperture $L_{\text{eff}} \sim 1/\Delta k_\parallel$, driving high radiative $Q$ that is capped by ohmic/dielectric loss ([[L13]]).
- **LPA breakdown in gradient arrays ([[C28]]):** Strong spatial dispersion **breaks the Local Periodic Approximation (LPA)**: a cell whose response depends sharply on $k_\parallel$ behaves completely differently when placed beside dissimilar neighbors than inside an infinite periodic array [@asadchy2016; @overvig2022].

> [!NOTE] Intrinsic Spatial Dispersion vs. Extrinsic Oblique-Incidence Shift
> Even if you measure a **thin, homogeneous nichrome film** ($Z_s = 188.4\;\Omega/\text{sq}$, zero intrinsic $k_\parallel$-dependence!), its reflection/transmission *still* varies dramatically with angle $\theta$ because free-space modal impedance splits as $\eta^{\text{TE}} = \eta_0/\cos\theta$ and $\eta^{\text{TM}} = \eta_0\cos\theta$! Always retrieve $Z_s(\theta)$ or $\chi(\theta)$ using the **angle-dependent modal impedances $\eta^{\text{TE/TM}}(\theta)$** to diagnose true spatial dispersion.

## Design Guidelines & Engineering Trade-offs

| Goal | Strategy for Spatial Dispersion | Typical Implementation | Key Engineering Trade-Off |
| :--- | :--- | :--- | :--- |
| **Wide-angle absorber / AMC ($\pm 60^\circ$)** | **Suppress** $k_\parallel$-dependence | Thin high-$\varepsilon_r$ substrate ($\varepsilon_r \ge 4.4$), tiny $p \le \lambda_0/8$, vertical vias ([[C10]], [[C48]]) | Higher dielectric $\tan\delta$ (FR-4) or via cost; bandwidth constrained by [[L01]] |
| **Steep beam-steering / refraction** | **Account for** $k_\parallel$ in lookup + $\Omega$-coupling | 3-layer omega PCB or angle-indexed $\chi(\theta)$ library [@asadchy2016] | Larger design space; tighter sensitivity to neighbor coupling ([[C28]]) |
| **Spaceplate / analog edge detector** | **Maximize** controlled $k_\parallel^2$ dispersion | Coupled multilayer stacks, [[C55|quasi-BIC]] / guided-mode slabs [@reshef2021; @shastri2022] | Narrow fractional BW ($\propto 1/Q$); strict fabrication tolerances & [[L13]] loss |
| **Wire-medium / mushroom suppression** | Terminate wires with patches or load $C/L$ | Sievenpiper mushroom EBG ([[C10]], [@belov2003]) | Adds via fabrication complexity; eliminates unwanted TEM leakage modes |

## Worked Example: Quantifying Oblique TE/TM & Spatial-Dispersion Error at $10\;\text{GHz}$

Revisit the exact lossless capacitive copper patch array from [[C02]] ($p = 6.0\;\text{mm} = 0.20\lambda_0$, $f_0 = 10.0\;\text{GHz}$, $k_0 = 209.58\;\text{rad/m}$, $\eta_0 = 376.73\;\Omega$, normal-incidence reactance $X_s(0) = -187.24\;\Omega/\text{sq}$, corresponding to $C_s = 0.085\;\text{pF}$). Compare performance at **normal incidence ($\theta = 0^\circ$)** versus **$\theta = 60^\circ$** ($k_\parallel = k_0\sin 60^\circ = 181.51\;\text{rad/m}$).

1. **Free-space ambient impedance split at $\theta = 60^\circ$:**
   $$
   \eta^{\text{TE}}(60^\circ) = \frac{376.73}{\cos 60^\circ} = \mathbf{753.46\;\Omega}, \qquad
   \eta^{\text{TM}}(60^\circ) = 376.73\cos 60^\circ = \mathbf{188.37\;\Omega}
   $$
   A full **$4.00{:}1$ impedance ratio** between TE and TM even before touching $X_s$!
2. **Intrinsic Luukkonen spatial dispersion of $X_s(\theta)$:**
   - **Free-standing patch array ($\varepsilon_{\text{eff}} = 1.0$):**
     $$
     X_{s,\text{patch}}^{\text{TE}}(60^\circ) = \mathbf{-187.24\;\Omega/\text{sq}}, \qquad
     X_{s,\text{patch}}^{\text{TM}}(60^\circ) = \frac{-187.24}{1 - \frac{\sin^2 60^\circ}{2(1.0)}} = \frac{-187.24}{0.625} = \mathbf{-299.58\;\Omega/\text{sq}}\quad (\mathbf{+60.0\%}\text{ shift!})
     $$
   - **Same patch printed on FR-4 / air interface ($\varepsilon_{\text{eff}} = (1 + 4.4)/2 = 2.7$):**
     $$
     X_{s,\text{patch}}^{\text{TM}}(60^\circ) = \frac{-187.24}{1 - \frac{0.75}{2(2.7)}} = \mathbf{-217.44\;\Omega/\text{sq}}\quad (\mathbf{+16.1\%}\text{ shift!})
     $$
     High-index substrate refraction cuts the intrinsic TM reactance drift by nearly **$4\times$**!
3. **Error from ignoring $k_\parallel$-dependence in a free-standing ECM ($T = \frac{2jX_s}{2jX_s + \eta(\theta)}$):**
   - At $\theta = 0^\circ$ (baseline): $|T|^2 = \mathbf{0.497}$, $\angle T = \mathbf{-45.2^\circ}$.
   - **TE at $60^\circ$:** $|T|^2 = \mathbf{0.198}$, $\angle T = \mathbf{-63.6^\circ}$ (dominated by the $2\times$ rise in $\eta^{\text{TE}}$).
   - **TM at $60^\circ$ (naive local $X_s(0) = -187.24\;\Omega/\text{sq}$):** predicts $|T|^2 = \mathbf{0.798}$, $\angle T = \mathbf{-26.7^\circ}$.
   - **TM at $60^\circ$ (exact Luukkonen $X_s^{\text{TM}} = -299.58\;\Omega/\text{sq}$):** yields $|T|^2 = \mathbf{0.910}$, $\angle T = \mathbf{-17.5^\circ}$.

Neglecting intrinsic $k_\parallel$-dispersion in a single sub-wavelength copper patch sheet already creates an **11.2 percentage-point transmission-power error** and a **$9.2^\circ$ phase error** at $60^\circ$—demonstrating why full-wave Floquet oblique sweeps ([[C74]]) or Luukkonen/GSTC models are mandatory for wide-angle metasurface designs!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-27 | Expanded to complete flagship concept article detailing real-space convolution vs. spectral `χ(ω, k_∥)` tensors, weak Taylor expansion (linking linear `k_∥` terms to bianisotropy and quadratic `k_∥²` terms to normal dipoles `P_z, M_z`), Luukkonen TE/TM oblique patch dispersion, strong nonlocality in wire media/BICs, custom two-panel SVG (3 physical mechanisms + exact 0°–70° impedance dispersion curves), verified citations (`belov2003`, `alu2011`, `silveirinha2007`, `achouri2023`, `luukkonen2008`, `overvig2022`, `shastri2023`, `reshef2021`), and exact 10 GHz 0° vs. 60° TE/TM worked example. |
