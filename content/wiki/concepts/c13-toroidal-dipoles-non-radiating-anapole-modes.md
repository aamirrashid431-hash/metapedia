---
id: 'C13'
type: 'concept'
slug: 'toroidal-dipoles-non-radiating-anapole-modes'
title: 'Toroidal Dipoles & Non-Radiating Anapole Modes'
short_title: 'Toroidal Dipoles & Non-Radiating Anapole…'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Advanced'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Poloidal current loops create a dynamic toroidal dipole T whose far-field radiation matches an electric dipole p; destructive interference (p − j k₀ T = 0 under e⁺ʲωᵗ) forms a non-radiating anapole mode that traps intense near-fields for sensing, nonlinear optics, and low-profile resonators.'
core_equation: '\mathbf{p}_{\text{tot}} = \mathbf{p} - j k_0 \mathbf{T}, \qquad \mathbf{p} = j k_0 \mathbf{T} \;\;(\text{anapole under } e^{+j\omega t})'
prerequisites: ['C02', 'C04', 'C12']
related_concepts: ['C05', 'C09', 'C14', 'C15', 'C16', 'C22', 'C55']
related_limits: ['L03', 'L04', 'L12', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['miroshnichenko2015', 'kaelberer2010', 'savinov2014', 'papasimakis2016', 'alaee2018', 'kuznetsov2016', 'rybin2017', 'koshelev2018', 'limonov2017', 'chu1948']
aliases: ['Toroidal Dipole', 'Anapole Mode', 'Dynamic Toroidal Moment', 'Non-Radiating Charge-Current Configuration', 'Toroidal Metasurface']
---

## Lead Definition

A **dynamic toroidal dipole ($\mathbf{T}$)** is a localized electromagnetic excitation produced by **poloidal currents** flowing along the meridians of a torus, wrapping an azimuthal ring of head-to-tail magnetic dipole moments ($\mathbf{m}_\phi \hat{\boldsymbol{\phi}}$) around its symmetry axis [@kaelberer2010; @papasimakis2016]. Although topologically distinct from both the linear electric dipole ($\mathbf{p}$) and the azimuthal magnetic dipole ($\mathbf{m}$), a dynamic toroidal dipole shares the **exact same far-field radiation pattern and space–time parity** ($\mathcal{P}$-odd, $\mathcal{T}$-even) as an electric dipole $\mathbf{p}$ [@savinov2014; @alaee2018]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

When a scatterer simultaneously excites an electric dipole and a toroidal dipole of equal radiation strength and **opposite far-field phase**, they cancel destructively along every emission angle—producing a **non-radiating anapole mode** (Greek *an-* + *polos*, "without poles") [@miroshnichenko2015]:

$$
\mathbf{p} - j k_0 \mathbf{T} = \mathbf{0} \qquad \bigl(e^{+j\omega t}\text{ convention}\bigr)
$$

Even though the electric-dipole far-field scattering drops strictly to zero, the **vector potential $\mathbf{A}(\mathbf{r})$ and internal displacement fields stay strongly enhanced and tightly confined** inside the meta-atom—enabling compact refractive-index sensors, enhanced harmonic generation, optical switches, and high-$Q$ metasurface cavities [@miroshnichenko2015; @kuznetsov2016; @papasimakis2016].

## Physical Intuition & Mechanism

The classical multipole expansion classifies charge-current sources into three elementary dipolar families [@kaelberer2010; @papasimakis2016]:

1. **Electric dipole (ED, $\mathbf{p}$):** Linear charge oscillation or conduction/displacement current $\mathbf{J}$ along an axis ($\mathcal{P}$-odd, $\mathcal{T}$-even).
2. **Magnetic dipole (MD, $\mathbf{m}$):** Single closed azimuthal current loop encircling a magnetic flux axis ($\mathcal{P}$-even, $\mathcal{T}$-odd), familiar from microwave split-ring resonators (SRRs) and dielectric [[C12|Mie magnetic-dipole modes]].
3. **Toroidal dipole (TD, $\mathbf{T}$):** Poloidal currents circulating along the minor loops of a torus, which confine magnetic field lines into a closed azimuthal vortex ($\mathbf{m}_\phi$) inside the toroidal volume and direct $\mathbf{T}$ along the torus symmetry axis ($\mathcal{P}$-odd, $\mathcal{T}$-even). In planar all-dielectric disks, a **pair of counter-rotating magnetic-dipole vortices** driven by the incident wave naturally produces a strong transverse toroidal moment along $\mathbf{E}_{\text{inc}}$ [@miroshnichenko2015].

Because $\mathbf{p}$ and $-j k_0 \mathbf{T}$ radiate identically in the far field ($\propto \hat{r}\times(\mathbf{p}_{\text{tot}}\times\hat{r})$), a distant detector cannot tell them apart individually—**only their vector sum $\mathbf{p}_{\text{tot}} = \mathbf{p} - j k_0 \mathbf{T}$ governs dipole scattering** [@savinov2014; @alaee2018]. Across a resonance inside a high-index dielectric disk or sphere, the relative phase/amplitude of the interior radial field profile evolves until the outer current ring cancels the core current contribution. At that exact frequency (the **anapole condition**), the scatterer stops radiating through the electric dipole channel while keeping large circulating poloidal currents trapped locally—turning the scatterer into a transparent, high-energy-density reservoir [@miroshnichenko2015].

![Two-panel schematic and exact Mie anapole spectrum for Toroidal Dipoles and Non-Radiating Anapole Modes (C13). Left: comparison of the three elementary dipole families—electric dipole p (linear current, P-odd T-even), magnetic dipole m (azimuthal loop, P-even T-odd), and toroidal dipole T (poloidal torus currents wrapping a head-to-tail m_φ ring, P-odd T-even)—above the destructive interference diagram p + (−jk₀T) = 0 showing zero ED radiation with trapped near-fields. Right: exact lossless Mie electric-dipole scattering efficiency Q_sca(a₁) (solid navy) alongside Cartesian electric dipole Q_p (dashed crimson) and toroidal dipole |k₀T| contribution Q_T (dotted emerald) for an n = 3.5 silicon sphere (D = 200 nm, εᵣ = 12.25) across x = k₀R from 0.95 to 1.60, highlighting the ED peak (x = 1.128, Q = 4.64), the exact Mie anapole zero a₁ = 0 at x = 1.351 (λ₀ = 465 nm), and the Cartesian crossing x = 1.360 where Q_p ≈ Q_T = 0.69.](diagrams/c13-toroidal-dipoles-non-radiating-anapole-modes.svg)

## Mathematical Formulation

### 1. Cartesian Multipole Integrals & Exact Far-Field Cancellation ($e^{+j\omega t}$)

For a localized, non-magnetic scatterer carrying harmonic current density $\mathbf{J}(\mathbf{r}) e^{+j\omega t}$ (for dielectrics, $\mathbf{J} = j\omega\varepsilon_0[\varepsilon_r(\mathbf{r}) - 1]\mathbf{E}(\mathbf{r})$), the retarded vector potential in the far zone ($k_0 r \gg 1$) expands as:

$$
\mathbf{A}(\mathbf{r}) \;=\; \frac{\mu_0 e^{-jk_0 r}}{4\pi r}\int_V \mathbf{J}(\mathbf{r}')\,e^{+jk_0 \hat{r}\cdot\mathbf{r}'}\,d^3r'
$$

Expanding $e^{+jk_0 \hat{r}\cdot\mathbf{r}'} = 1 + j k_0(\hat{r}\cdot\mathbf{r}') - \frac{k_0^2}{2}(\hat{r}\cdot\mathbf{r}')^2 + \cdots$ and isolating irreducible Cartesian moments yields the electric dipole $\mathbf{p}$, magnetic dipole $\mathbf{m}$, and **toroidal dipole $\mathbf{T}$** [@savinov2014; @kaelberer2010]:

$$
\mathbf{p} \;=\; \frac{1}{j\omega}\int_V \mathbf{J}(\mathbf{r})\,d^3r, \qquad
\mathbf{m} \;=\; \frac{1}{2}\int_V \mathbf{r}\times\mathbf{J}(\mathbf{r})\,d^3r, \qquad
\mathbf{T} \;=\; \frac{1}{10 c_0}\int_V \Bigl[(\mathbf{r}\cdot\mathbf{J})\mathbf{r} - 2 r^2 \mathbf{J}\Bigr]\,d^3r
$$

Notice that the $O(k_0^2)$ term in $\mathbf{A}(\mathbf{r})$ contributes a dipole-symmetry field identical to a point electric dipole of strength $-j k_0 \mathbf{T}$. Summing the electric and toroidal dipole channels yields the **effective radiating electric dipole moment** and total dipole-order scattered power [@savinov2014; @miroshnichenko2015]:

$$
\mathbf{p}_{\text{tot}} \;=\; \mathbf{p} - j k_0 \mathbf{T}, \qquad
P_{\text{sca}}^{\text{(dip)}} \;=\; \frac{c_0 k_0^4}{12\pi\varepsilon_0}\left|\mathbf{p} - j k_0 \mathbf{T}\right|^2 \;+\; \frac{k_0^4 \eta_0}{12\pi}\left|\mathbf{m}\right|^2
$$

Setting $\mathbf{p}_{\text{tot}} = \mathbf{0}$ yields the exact **Cartesian anapole condition** $\mathbf{p} = +j k_0 \mathbf{T}$ (destructive interference requires $|\mathbf{p}| = |k_0\mathbf{T}|$ and a $90^\circ$ phase lead of $\mathbf{p}$ relative to $\mathbf{T}$, which automatically occurs for purely real/co-phased interior polarization $\mathbf{P} = \mathbf{J}/(j\omega)$ because $\mathbf{T} \propto +j k_0 \int [(\mathbf{r}\cdot\mathbf{P})\mathbf{r} - 2r^2\mathbf{P}]\,d^3r$!).

> [!NOTE] Time-Convention Sign Check ($e^{+j\omega t}$ vs. $e^{-i\omega t}$)
> Optics papers following Miroshnichenko *et al.* [@miroshnichenko2015] and Savinov *et al.* [@savinov2014] adopt $e^{-i\omega t}$ and write the anapole condition as $\mathbf{p} + i k_0 \mathbf{T} = \mathbf{0}$ (with the identical integral $\mathbf{T} = \frac{1}{10 c_0}\int [(\mathbf{r}\cdot\mathbf{J})\mathbf{r} - 2r^2\mathbf{J}]\,d^3r$). Substituting $i \to -j$ to convert into MetaPedia's IEEE **$e^{+j\omega t}$** convention rigorously flips the sign to **$\mathbf{p} - j k_0 \mathbf{T} = \mathbf{0}$** (equivalently $\mathbf{p} = +j k_0 \mathbf{T}$). (If an author instead flips the sign inside the integrand to $[2r^2\mathbf{J} - (\mathbf{r}\cdot\mathbf{J})\mathbf{r}]$, the condition reads $\mathbf{p} + j k_0 \mathbf{T} = \mathbf{0}$ under $e^{+j\omega t}$.) Always verify $\mathbf{T}$'s sign convention before reading phase plots!

### 2. Exact Beyond-Long-Wavelength Expansion (Alaee *et al.*) & Sheet Scattering

In high-index particles where $k_0 R \gtrsim 1$, truncating at $O((k_0 R)^2)$ shifts the predicted anapole slightly from the true Mie zero. Alaee *et al.* [@alaee2018] showed that the **exact** spherical-harmonic electric dipole moment $\mathbf{p}_{\text{exact}}$ (proportional to Mie coefficient $a_1$ in [[C12]]) sums *all* orders of the toroidal/mean-square-radius family via spherical Bessel functions $j_0(k_0 r)$ and $j_2(k_0 r)$:

$$
\mathbf{p}_{\text{exact}} \;=\; \frac{1}{j\omega}\int_V j_0(k_0 r)\,\mathbf{J}(\mathbf{r})\,d^3r \;+\; \frac{k_0^2}{2 j\omega}\int_V \frac{j_2(k_0 r)}{(k_0 r)^2}\Bigl[3(\mathbf{r}\cdot\mathbf{J})\mathbf{r} - r^2\mathbf{J}\Bigr]\,d^3r
$$

Taylor-expanding $j_0(u) \approx 1 - u^2/6$ and $j_2(u)/u^2 \approx 1/15$ reproduces $\frac{1}{j\omega}\int \mathbf{J}\,d^3r + \frac{k_0^2}{10 j\omega}\int [(\mathbf{r}\cdot\mathbf{J})\mathbf{r} - 2r^2\mathbf{J}]\,d^3r = \mathbf{p} - j k_0 \mathbf{T}$ identically! Thus, the toroidal dipole is *not* missing from Maxwell's exact spherical harmonics—rather, it is the leading radial retardation term inside $a_1$, and anapoles occur at **exact zeros of $a_1(\omega)$**!

In periodic metasurface arrays of area $A_{\text{cell}}$ (Savinov *et al.* [@savinov2014]), the effective sheet current entering [[C04|GSTCs]] ([[C05]]) replaces $\mathbf{p}$ with $\mathbf{p}_{\text{tot}}$, modifying the normal-incidence reflection and transmission coefficients directly via $\mathbf{J}_s = \frac{j\omega}{A_{\text{cell}}}(\mathbf{p} - j k_0 \mathbf{T})$.

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{p}$ | Cartesian electric dipole moment | $\text{C}\cdot\text{m}$ | $\frac{1}{j\omega}\int_V \mathbf{J}\,d^3r$; leading $O(1)$ polar moment |
| $\mathbf{m}$ | Magnetic dipole moment | $\text{A}\cdot\text{m}^2$ | $\frac{1}{2}\int_V \mathbf{r}\times\mathbf{J}\,d^3r$; dual to $\mathbf{p}/c_0$ |
| $\mathbf{T}$ | Dynamic toroidal dipole moment | $\text{C}\cdot\text{m}^2$ | $\frac{1}{10c_0}\int_V [(\mathbf{r}\cdot\mathbf{J})\mathbf{r} - 2r^2\mathbf{J}]\,d^3r$; note $[k_0\mathbf{T}] = \text{C}\cdot\text{m}$ |
| $\mathbf{p}_{\text{tot}}$ | Total radiating electric dipole | $\text{C}\cdot\text{m}$ | $\mathbf{p} - j k_0 \mathbf{T}$ under $e^{+j\omega t}$; vanishes at Cartesian anapole |
| $a_1$ | Exact Mie $\text{TM}_1$ electric dipole coeff. | — | Zero ($a_1 = 0$) defines the exact spherical anapole |

## Regime of Validity & Physical Limits

- **Residual multipole leakage (not true invisibility!):** Zeroing the electric dipole ($\mathbf{p}_{\text{tot}} = \mathbf{0}$, $a_1 = 0$) cancels *only* the $\text{TM}_1$ channel. Magnetic dipole ($\mathbf{m}$, $b_1$), magnetic quadrupole ($b_2$), and electric quadrupole ($a_2$) continue to scatter unless pushed away in frequency via aspect-ratio engineering (e.g., flat Si nanodisks with $H/D \approx 0.25\text{–}0.33$ [@miroshnichenko2015]) or destructively suppressed in a **hybrid anapole** or **quasi-BIC** supercavity ([[C16]]) [@rybin2017; @koshelev2018; @limonov2017].
- **Chu–Harrington $Q$ bound ([[L03]]):** An isolated single-mode radiator obeys $Q_{\min} = (ka)^{-3} + (ka)^{-1}$ [@chu1948]. Anapoles suppress *external* far-field coupling to $\mathbf{p}_{\text{tot}}$ rather than shrinking the physical resonator below $ka \ll 1$; practical dielectric anapole disks operate near $D \approx 0.4\text{–}0.5\lambda_0$ (for $n \approx 3.5$), so they cannot violate Chu's electrically small bound!
- **Ohmic & dielectric loss ceiling ([[L13]], [[L12]]):** Because total quality factor follows $Q_{\text{tot}}^{-1} = Q_{\text{rad}}^{-1} + Q_{\text{mat}}^{-1}$, suppressing radiation loss ($Q_{\text{rad}} \to \infty$) exposes intrinsic conductor skin-depth loss ([[C22]]) in metallic toroidal split rings or dielectric $\tan\delta$ loss in ceramics/semiconductors [@papasimakis2016]. At optical frequencies, local conservation bounds ([[L12]]) further cap maximum near-field enhancement in lossy plasmonic metals.
- **Diffraction & inter-cell coupling ([[L04]], [[C09]]):** In periodic toroidal metasurfaces, keep cell pitch $p < \lambda_0/(1 + \sin\theta_{\max})$ ([[L04]]) to prevent grating lobes from opening parasitic radiation channels. Near the dark anapole dip, weak inter-cell coupling strongly reshapes the Fano/EIT transparency window ([[C16]]) [@limonov2017].

## Design Guidelines & Engineering Trade-offs

| Toroidal / Anapole Architecture | Typical Band | Size ($D/\lambda_0$) | Typical $Q$ | Key Engineering Trade-off |
| :--- | :--- | :---: | :---: | :--- |
| **3D quad-SRR toroidal array** [@kaelberer2010] | RF / X-band / THz | $0.20\text{–}0.35$ | $50\text{–}250$ | Strong pure TD; 3D assembly/vias & Cu loss limit scaling |
| **Planar dual/quad-SRR cluster** | Microwave / THz | $0.25\text{–}0.45$ | $20\text{–}150$ | Single-layer PCB/lithography; weaker TD, residual MD/MQ leakage |
| **High-$\varepsilon_r$ ceramic puck** | RF / mmWave | $0.18\text{–}0.30$ | $100\text{–}10^3$ | Ultra-low $\tan\delta < 10^{-3}$; narrow BW, bulky height |
| **Si nanodisk ($H/D \approx 0.25$)** [@miroshnichenko2015] | Visible / NIR | $0.40\text{–}0.55$ | $10\text{–}80$ | Clean CMOS fabrication; suppresses MD/MQ at anapole dip |
| **Toroidal quasi-BIC array** [@koshelev2018; @rybin2017] | Telecom / NIR | $0.45\text{–}0.65$ | $10^3\text{–}10^5$ | Extreme near-field & sensing FOM; ultra-sensitive to roughness/$\tan\delta$ |

## Worked Example: Exact Anapole Zero of a Lossless $n = 3.5$ Silicon Sphere & Microwave Scaling

Consider the same lossless crystalline-silicon sphere analyzed in [[C12]] ($n = 3.5$, $\varepsilon_r = 12.25$, $\mu_r = 1$, diameter $D = 200\;\text{nm}$, radius $R = 100\;\text{nm}$). Evaluating the exact Mie coefficient $a_1(x)$ under $e^{+j\omega t}$ alongside the radial-quadrature Cartesian electric dipole ($\mathbf{p}$) and toroidal dipole ($-j k_0 \mathbf{T}$) terms yields:

| Spectral Feature | Size Parameter $x = k_0 R$ | $\lambda_0$ ($D = 200\;\text{nm}$) | $Q_{a1}$ (Exact ED) | $Q_p$ (Cart. ED) | $Q_T$ (Cart. TD) | Residual Non-ED ($Q_{b1}, Q_{b2}, Q_{a2}$) |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **MD resonance peak ($b_1$)** | $0.859$ | $731.5\;\text{nm}$ | $1.59$ | $1.72$ | $0.003$ | $8.11,\; 0.000,\; 0.002$ |
| **ED resonance peak ($a_1$)** | $1.128$ | $557.0\;\text{nm}$ | **$4.64$** | $3.92$ | $0.036$ | $0.66,\; 0.034,\; 0.024$ |
| **MQ peak ($b_2$)** | $1.243$ | $505.5\;\text{nm}$ | $1.61$ | $0.43$ | $0.44$ | $0.52,\; 6.46,\; 0.061$ (constructive!) |
| **Exact Mie anapole ($a_1 = 0$)** | **$1.351$** | **$465.1\;\text{nm}$** | **$0.000$** | $0.55$ | $0.66$ | $0.44,\; 0.20,\; 0.16$ |
| **Cartesian anapole ($\mathbf{p} = j k_0\mathbf{T}$)** | **$1.360$** | **$462.0\;\text{nm}$** | $0.005$ | **$0.69$** | **$0.69$** | $0.43,\; 0.18,\; 0.18$ |

**Key quantitative insights:**
1. **Why destructive cancellation flips to constructive:** At $x = 1.243$, $Q_p = 0.432$ and $Q_T = 0.439$ are nearly equal yet add *constructively* to $Q_{|\mathbf{p}-jk_0\mathbf{T}|} = 1.74 \approx (\sqrt{0.432} + \sqrt{0.439})^2$! Moving slightly higher to $x = 1.360$, the inner/outer polarization integral $\mathbf{p}$ flips sign through zero and cancels $-j k_0 \mathbf{T}$ completely ($Q_p = Q_T = 0.69 \to Q_{pT} \approx 0$).
2. **Long-wavelength error:** The Cartesian formula predicts $x = 1.360$, only **$0.67\%$** above the exact spherical-Bessel zero $a_1 = 0$ at $x = 1.351$ ($D/\lambda_0 = 0.430$), demonstrating why Alaee *et al.*'s exact expansion [@alaee2018] matters for precision nanophotonic design.
3. **Microwave scaling:** Scaling the identical $n = 3.5$ sphere to $D = 10\;\text{mm}$ places its exact anapole at **$f_{\text{anapole}} = \frac{c_0 x}{\pi D} = \mathbf{12.89\;\text{GHz}}$** (Ku-band); raising permittivity to a $\text{BaTiO}_3$-class ceramic ($\varepsilon_r = 38$, $n = 6.164$) shrinks the electrical size to $x = 0.739$ ($D/\lambda_0 = 0.235$), moving the $10\;\text{mm}$ sphere anapole down to **$7.05\;\text{GHz}$** (C-band)!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with exact Cartesian and Alaee spherical-Bessel multipole derivation under $e^{+j\omega t}$ (explicitly reconciling the $\mathbf{p} - j k_0 \mathbf{T} = 0$ vs. $e^{-i\omega t}$ $\mathbf{p} + i k_0 \mathbf{T} = 0$ sign convention), custom two-panel SVG schematic with exact $n = 3.5$ Mie anapole spectrum, verified citations (`miroshnichenko2015`, `kaelberer2010`, `savinov2014`, `papasimakis2016`, `alaee2018`, `kuznetsov2016`, `rybin2017`, `koshelev2018`, `limonov2017`, `chu1948`), and Si/microwave-ceramic worked example. |
