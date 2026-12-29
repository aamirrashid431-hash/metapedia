---
id: 'C12'
type: 'concept'
slug: 'electric-magnetic-dipole-mie-resonances'
title: 'Electric & Magnetic Dipole (Mie) Resonances'
short_title: 'Electric & Magnetic Dipole (Mie) Resonances'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Core'
bloom_level: 'C2'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Multipole expansion of induced volume currents explaining how both metallic split-ring resonators and non-magnetic high-index dielectric Mie resonators support electric (p) and magnetic (m) dipole modes for wave control.'
core_equation: '\mathbf{p} = \int_V \mathbf{P}\,d^3r, \qquad \mathbf{m} = \frac{1}{2}\int_V \mathbf{r}\times\mathbf{J}\,d^3r, \qquad \sigma_{\text{sca}} = \frac{2\pi}{k_0^2}\sum_{n=1}^{\infty}(2n+1)\bigl(|a_n|^2 + |b_n|^2\bigr)'
prerequisites: ['C02', 'C04']
related_concepts: ['C01', 'C05', 'C09', 'C13', 'C14', 'C15', 'C16', 'C22', 'C26', 'C55']
related_limits: ['L03', 'L04', 'L11', 'L12', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['mie1908', 'pendry1999', 'evlyukhin2012', 'kuznetsov2012', 'kuznetsov2016', 'alaee2018', 'sun2019', 'kuznetsov2024', 'miroshnichenko2015', 'kerker1983', 'pfeiffer2013', 'chu1948', 'glybovski2016']
aliases: ['Mie Resonances', 'Magnetic Dipole Resonance', 'Electric Dipole Resonance', 'All-Dielectric Resonators', 'Multipole Expansion', 'Magnetic Light']
---

## Lead Definition

**Electric dipole (ED, $\mathbf{p}$) and magnetic dipole (MD, $\mathbf{m}$) resonances** are the two lowest-order electromagnetic multipole modes induced inside a sub-wavelength scatterer (meta-atom) by an incident wave's polarization current density $\mathbf{J}(\mathbf{r}) = j\omega\varepsilon_0[\varepsilon_r(\mathbf{r}) - 1]\mathbf{E}(\mathbf{r})$ (under $e^{+j\omega t}$) [@mie1908; @kuznetsov2016; @sun2019]. They explain why **both** conductive microwave split-ring resonators (SRRs) [@pendry1999] and non-magnetic ($\mu_r = 1$) high-index dielectric spheres, cylinders, or ceramic pucks [@evlyukhin2012; @kuznetsov2012] generate simultaneous electric ($\bar{\bar{\chi}}_{ee}$) and magnetic ($\bar{\bar{\chi}}_{mm}$) metasurface susceptibilities ([[C05]]), unlocking full $2\pi$ wavefront control, zero backscattering ([[C14]]), and low-loss flat optics [@kuznetsov2024].

## Physical Intuition & Mechanism

Ordinary atoms lack strong optical magnetic response because $\mu_r(\omega) \approx 1$ at terahertz and visible frequencies (and isotropic ferrites roll off above a few GHz per [[L11|Snoek's limit]]). Metasurfaces synthesize **artificial magnetism** using two distinct geometric realizations of a circulating current loop:

1. **Metallic conductive loop (RF / microwave SRRs):** An oscillating magnetic flux $\Phi_B$ threading a broken copper ring induces a conduction current $\mathbf{J}_c = \sigma\mathbf{E}$ around the perimeter, storing magnetic energy in the loop inductance $L$ and electric energy in the split gap capacitance $C$ [@pendry1999; @glybovski2016]. This works down to deeply sub-wavelength scales ($p \ll \lambda_0/10$), but ohmic skin-depth losses ([[C22]]) escalate sharply from THz into the visible spectrum.
2. **All-dielectric Mie resonator (mmWave ceramics & optical Si/TiO₂):** Inside a high-permittivity particle ($n = \sqrt{\varepsilon_r} \gg 1$, $\mu_r = 1$), the electromagnetic wavelength shrinks to $\lambda_d = \lambda_0/n$. When the particle diameter matches approximately one half-wavelength inside the dielectric (**$D \approx \lambda_0/n$**, i.e., $n k_0 R \approx \pi$), opposite phases of the incident electric field drive anti-parallel **displacement currents** $\mathbf{J}_d = +j\omega\mathbf{P}$ on opposing sides of the particle—forming a closed **displacement-current vortex** that radiates identically to a magnetic dipole $\mathbf{m}$ perpendicular to the loop, with virtually zero ohmic loss [@evlyukhin2012; @kuznetsov2012; @kuznetsov2016].

Crucially, ED and MD modes exhibit **opposite backward-scattering parity** for the radiated electric field: under $x$-polarized excitation propagating along $+z$, an induced $p_x$ radiates with the **same sign** in $+z$ and $-z$, whereas an induced $m_y$ radiates **in phase** along $+z$ and **with opposite sign** along $-z$ (due to $\hat{r}\times\mathbf{m}$ reversing with $\hat{r} = \pm\hat{z}$). That sign flip is the physical foundation of the 1st and 2nd Kerker conditions ([[C14]]) [@kerker1983; @pfeiffer2013].

![Two-panel schematic and exact Mie multipole spectrum for Electric and Magnetic Dipole resonances (C12). Left: displacement-current topologies and far-field E-field sign parity inside a high-index dielectric sphere for the electric dipole (ED, linear J_d, + back / + fwd) and magnetic dipole (MD, circulating vortex at D ≈ λ₀/n, − back / + fwd). Right: exact lossless Mie scattering efficiency Q_sca plotted versus dimensionless size parameter x = k₀R = πD/λ₀ from 0.40 to 1.70 (with a secondary top axis showing λ₀ in nm for a D = 200 nm silicon sphere, n = 3.5, εr = 12.25): total Q_sca (dashed navy), MD b₁ peaking at x = 0.859 (Q = 8.10, solid blue), ED a₁ peaking at x = 1.128 (Q = 4.64, solid crimson), MQ b₂ peaking at x = 1.243 (Q = 6.46, emerald), EQ a₂ peaking at x = 1.544 (Q = 4.19, brass), and the 1st Kerker crossing K₁ (a₁ = b₁ at x = 0.784).](diagrams/c12-electric-magnetic-dipole-mie-resonances.svg)

## Mathematical Formulation

### 1. Induced Current & Cartesian Multipole Moments ($e^{+j\omega t}$)
For a non-magnetic dielectric scatterer occupying volume $V$ inside free space ($\varepsilon_0, \mu_0$), the equivalent polarization current density under $e^{+j\omega t}$ is $\mathbf{J}(\mathbf{r}) = j\omega\varepsilon_0[\varepsilon_r(\mathbf{r}) - 1]\mathbf{E}(\mathbf{r})$ ($\text{A/m}^2$). In the long-wavelength approximation ($k_0 R \ll 1$), expanding the retarded Green's function yields the Cartesian **electric dipole** $\mathbf{p}$ ($\text{C}\cdot\text{m}$), **magnetic dipole** $\mathbf{m}$ ($\text{A}\cdot\text{m}^2$), and **toroidal dipole** $\mathbf{T}$ ([[C13]]) [@alaee2018; @miroshnichenko2015]:

$$
\mathbf{p} \;=\; \frac{1}{j\omega}\int_V \mathbf{J}(\mathbf{r})\,d^3r \;=\; \int_V \mathbf{P}(\mathbf{r})\,d^3r, \qquad
\mathbf{m} \;=\; \frac{1}{2}\int_V \mathbf{r}\times\mathbf{J}(\mathbf{r})\,d^3r
$$

When particle size grows comparable to $\lambda_0/2$ (common in Si nanodisks), higher-order spherical-Bessel terms combine the Cartesian electric dipole $\mathbf{p}$ with the toroidal dipole $\mathbf{T} = \frac{1}{10c_0}\int_V [(\mathbf{r}\cdot\mathbf{J})\mathbf{r} - 2r^2\mathbf{J}]\,d^3r$ into the exact total electric dipole $\mathbf{p}_{\text{tot}} \approx \mathbf{p} - j k_0 \mathbf{T}$ (under $e^{+j\omega t}$; substituting $-j \to +i$ gives $\mathbf{p} + i k_0 \mathbf{T}$ in $e^{-i\omega t}$ optics papers), whose destructive interference ($\mathbf{p} = +j k_0 \mathbf{T}$) forms a non-radiating **anapole** ([[C13]]) [@miroshnichenko2015; @alaee2018].

In the far field ($k_0 r \gg 1$), the scattered electric field from collocated $\mathbf{p}$ and $\mathbf{m}$ is:

$$
\mathbf{E}_{\text{sca}}(\mathbf{r}) \;=\; \frac{k_0^2}{4\pi\varepsilon_0}\frac{e^{-jk_0 r}}{r}\left[\hat{r}\times(\mathbf{p}\times\hat{r}) \;-\; \frac{\hat{r}\times\mathbf{m}}{c_0}\right]
$$

Notice the exact duality scaling **$\mathbf{p} \leftrightarrow \mathbf{m}/c_0$** (matching units $\text{C}\cdot\text{m} = (\text{A}\cdot\text{m}^2)/(\text{m/s})$) and the sign reversal of $\hat{r}\times\mathbf{m}$ between $\hat{r} = +\hat{z}$ and $\hat{r} = -\hat{z}$!

### 2. Exact Mie Scattering Coefficients ($a_n, b_n$) & Polarizabilities ($e^{+j\omega t}$)
For a homogeneous sphere of radius $R$, relative refractive index $m = \sqrt{\varepsilon_r(1 - j\tan\delta)}$, and dimensionless size parameter $x = k_0 R = \pi D/\lambda_0$, Maxwell's equations separate into vector spherical harmonics with exact **electric ($a_n$, $\text{TM}_n$)** and **magnetic ($b_n$, $\text{TE}_n$)** Mie coefficients [@mie1908; @kuznetsov2016]. Under $e^{+j\omega t}$, outgoing spherical waves are represented by the **Hankel function of the second kind**, $\xi_n(\rho) = \rho\,h_n^{(2)}(\rho) = \rho[j_n(\rho) - j\,y_n(\rho)]$, while interior fields use $\psi_n(\rho) = \rho\,j_n(\rho)$:

$$
a_n \;=\; \frac{m\,\psi_n(mx)\,\psi_n'(x) - \psi_n(x)\,\psi_n'(mx)}{m\,\psi_n(mx)\,\xi_n'(x) - \xi_n(x)\,\psi_n'(mx)}, \qquad
b_n \;=\; \frac{\psi_n(mx)\,\psi_n'(x) - m\,\psi_n(x)\,\psi_n'(mx)}{\psi_n(mx)\,\xi_n'(x) - m\,\xi_n(x)\,\psi_n'(mx)}
$$

> [!NOTE] Time-Convention Sign Check ($e^{+j\omega t}$ vs. $e^{-i\omega t}$)
> In optics papers using $e^{-i\omega t}$, outgoing waves use $h_n^{(1)}$ and passive loss uses $\operatorname{Im}(\varepsilon_r) > 0$. Under MetaPedia's IEEE **$e^{+j\omega t}$** convention ($h_n^{(2)}$, $\operatorname{Im}(\varepsilon_r) < 0$), the dipole polarizabilities ($\mathbf{p} = \alpha_{ee}\mathbf{E}_0$, $\mathbf{m} = \alpha_{mm}\mathbf{H}_0$) relate to $a_1, b_1$ via:
> $$\alpha_{ee} \;=\; -j\frac{6\pi\varepsilon_0}{k_0^3}\,a_1, \qquad \alpha_{mm} \;=\; -j\frac{6\pi}{k_0^3}\,b_1$$
> In the Rayleigh limit ($x \ll 1$), $a_1 \approx +j\frac{2}{3}x^3\frac{m^2-1}{m^2+2}$, recovering the exact Clausius–Mossotti polarizability $\alpha_{ee} \to 4\pi\varepsilon_0 R^3\frac{m^2-1}{m^2+2}$ with positive radiation-damping imaginary part $\operatorname{Im}(1/\alpha_{ee}) = +k_0^3/(6\pi\varepsilon_0)$ (so $\operatorname{Im}(\alpha_{ee}) \le 0$).

Total scattering efficiency $Q_{\text{sca}} = \sigma_{\text{sca}}/(\pi R^2)$ and the optical-theorem passivity bound follow immediately:

$$
Q_{\text{sca}} \;=\; \frac{2}{x^2}\sum_{n=1}^{\infty}(2n + 1)\bigl(|a_n|^2 + |b_n|^2\bigr) \;=\; \frac{k_0^4}{6\pi^2 R^2}\left(\left|\frac{\alpha_{ee}}{\varepsilon_0}\right|^2 + |\alpha_{mm}|^2\right) + Q_{\text{high}}, \qquad
\operatorname{Re}(a_n) \ge |a_n|^2
$$

with equality $\operatorname{Re}(a_n) = |a_n|^2$ (and $\operatorname{Re}(b_n) = |b_n|^2$) for strictly lossless scatterers. At exact dipole resonance ($a_1 = 1$ or $b_1 = 1$), a single lossless dipole channel saturates the **unitarity scattering limit** $\sigma_{\text{sca,max}} = \frac{3\lambda_0^2}{2\pi}$ ($Q_{\text{dip,max}} = 6/x^2$).

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{p}, \mathbf{m}$ | Electric / magnetic dipole moment | $\text{C}\cdot\text{m}$, $\text{A}\cdot\text{m}^2$ | Lowest-order multipoles of induced $\mathbf{J}(\mathbf{r})$; dual via $\mathbf{p} \leftrightarrow \mathbf{m}/c_0$ |
| $\alpha_{ee}, \alpha_{mm}$ | Electric / magnetic polarizability | $\text{F}\cdot\text{m}^2$, $\text{m}^3$ | $\mathbf{p} = \alpha_{ee}\mathbf{E}_0$, $\mathbf{m} = \alpha_{mm}\mathbf{H}_0$ (units match via $\alpha_{ee}/\varepsilon_0 \leftrightarrow \alpha_{mm}$) |
| $x = k_0 R$ | Dimensionless size parameter | — | $x = \pi D/\lambda_0$; first MD Mie peak occurs near $m x \approx \pi$ |
| $a_n, b_n$ | Mie electric ($\text{TM}_n$) / magnetic ($\text{TE}_n$) coeffs. | — | Complex partial-wave amplitudes; bounded by $|a_n|, |b_n| \le 1$ |
| $Q_{\text{sca}}$ | Normalized scattering efficiency | — | $\sigma_{\text{sca}}/(\pi R^2)$; peaks at $6/x^2$ per saturated dipole channel |

## Regime of Validity & Physical Limits

- **Chu–Harrington $Q$ bound ([[L03]]):** Miniaturizing either an SRR or a high-$\varepsilon_r$ Mie resonator forces $Q_{\min} = (ka)^{-3} + (ka)^{-1}$ for a single ED *or* MD mode, dropping by $2\times$ when **both** ED and MD are simultaneously excited [@chu1948]. In dielectrics, higher $n$ raises $Q_{\text{MD}} \propto n^3$ (narrowing bandwidth sharply as $n$ increases from Si $n \approx 3.5$ to microwave $\text{BaTiO}_3$ ceramics $\varepsilon_r \approx 38$).
- **Loss ceiling ([[L12]], [[L13]]):** Metallic SRRs suffer rapidly growing ohmic loss above THz, while dielectric Mie resonators stay nearly lossless *below* the material bandgap ($E_g = 1.12\;\text{eV}$ for Si, $\lambda_0 \gtrsim 1.1\;\mu\text{m}$; $\text{TiO}_2$ or $\text{Si}_3\text{N}_4$ for visible) [@kuznetsov2016]. At optical frequencies, local-conservation bounds ([[L12]]) limit peak scattering cross-sections of absorptive plasmonic dipoles.
- **No magnetic material required ([[L11]]):** Dielectric MD resonances synthesize $\mu_{\text{eff}} \neq 1$ purely from displacement currents, bypassing isotropic ferrite roll-off above a few GHz ([[L11]]).
- **Higher-order multipole overlap & grating lobes ([[L04]]):** Above $x \approx 1.2$ (for $n = 3.5$), the magnetic quadrupole (**MQ**, $b_2$) and electric quadrupole (**EQ**, $a_2$) intrude, breaking pure dipole GSTC models ([[C04]]) and single-mode homogenization ([[C07]]). In periodic arrays, ensure $p < \lambda_{\min}/(1 + \sin\theta_{\max})$ ([[L04]]) to prevent diffraction from distorting measured multipole spectra.

## Design Guidelines & Engineering Trade-offs

| Resonator Type | Typical Scale ($D/\lambda_0$) | Spectral Regime | Loss & Typical $Q$ | Primary Tuning Lever |
| :--- | :--- | :--- | :--- | :--- |
| **Metallic split-ring (SRR)** [@pendry1999] | $0.08\text{–}0.15$ | RF, microwave, low THz | Low at GHz; severe at optical ($Q \sim 10\text{–}80$) | Ring radius ($L$) & split gap ($C$) |
| **High-$\varepsilon_r$ ceramic puck** | $0.10\text{–}0.28$ | RF, X/Ku-band, mmWave | Ultra-low ($\tan\delta < 10^{-3}$, $Q \sim 100\text{–}10^4$) | $\varepsilon_r$ ($10\text{–}100$) & height/diameter $H/D$ |
| **Silicon (Si) nanodisk** [@kuznetsov2016] | $0.25\text{–}0.45$ | NIR / telecom (weakly lossy visible) | Very low at $1.1\text{–}2\;\mu\text{m}$ ($Q \sim 8\text{–}30$) | Aspect ratio $H/D$ tunes ED vs. MD crossing |
| **$\text{TiO}_2$ / $\text{Si}_3\text{N}_4$ nanopillar** | $0.30\text{–}0.60$ | Visible optics ($400\text{–}700\;\text{nm}$) | Negligible absorption ($Q \sim 5\text{–}20$) | Lower $n \approx 2.0\text{–}2.5$ favors waveguide mode ([[C26]]) |

## Worked Example: Exact Mie Spectrum of a $D = 200\;\text{nm}$ Si Sphere ($n = 3.5$) & X-Band Ceramic Scaling

Consider a lossless high-index sphere of refractive index $n = 3.5$ ($\varepsilon_r = 12.25$, $\mu_r = 1$) in free space, with diameter $D = 200\;\text{nm}$ ($R = 100\;\text{nm}$, representing an idealized crystalline Si nanosphere in the visible/NIR) [@evlyukhin2012; @kuznetsov2012]. Evaluating the exact Riccati–Bessel Mie equations ($n = 1, 2$) under $e^{+j\omega t}$ yields:

| Multipole Mode | Size Parameter $x = k_0 R$ | $D/\lambda_0$ | Resonance $\lambda_0$ ($D = 200\;\text{nm}$) | Peak Channel $Q_{\text{sca}}$ | Scaled $f_0$ ($D = 10\;\text{mm}$ Ceramic) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1st Kerker ($a_1 = b_1$)** | $0.784$ | $0.250$ | **$801.4\;\text{nm}$** | $Q_{\text{MD}} \approx Q_{\text{ED}} = 1.03$ | **$7.48\;\text{GHz}$** |
| **Magnetic Dipole (MD, $b_1$)** | **$0.859$** | $0.273$ | **$731.5\;\text{nm}$** | **$8.10$** ($Q_{\text{tot}} = 9.69$) | **$8.20\;\text{GHz}$** |
| **Electric Dipole (ED, $a_1$)** | **$1.128$** | $0.359$ | **$557.0\;\text{nm}$** | **$4.64$** ($Q_{\text{tot}} = 5.36$) | **$10.76\;\text{GHz}$** |
| **Magnetic Quadrupole (MQ, $b_2$)** | $1.243$ | $0.396$ | $505.5\;\text{nm}$ | $6.46$ ($Q_{\text{tot}} = 8.65$) | $11.85\;\text{GHz}$ |
| **Electric Quadrupole (EQ, $a_2$)** | $1.544$ | $0.491$ | $406.9\;\text{nm}$ | $4.19$ ($Q_{\text{tot}} = 5.06$) | $14.72\;\text{GHz}$ |

**Key quantitative observations:**
1. **Interior wavelength check:** At the MD peak ($x = 0.859$), the internal argument is $n x = 3.5 \times 0.859 = \mathbf{3.007 \approx \pi}$, directly validating the designer rule of thumb **$D \approx \lambda_0/n$** ($\lambda_0/n = 731.5/3.5 = 209\;\text{nm}$ vs. $D = 200\;\text{nm}$)!
2. **Passivity & dipole saturation check:** At $x = 0.859$, the unitarity ceiling for a single dipole channel is $6/x^2 = 6/(0.859)^2 = \mathbf{8.13}$, and our exact Mie partial wave achieves **$Q_{\text{MD}} = 8.10$** ($99.6\%$ of saturation!), with optical-theorem error $|\operatorname{Re}(c) - |c|^2| < 4\times 10^{-16}$.
3. **Scale invariance (Maxwell's theorem):** Replacing $D = 200\;\text{nm}$ by a **$D = 10\;\text{mm}$** alumina-like ceramic sphere ($\varepsilon_r = 12.25$, scale factor $5\times 10^4$) maps the exact same MD resonance to **$8.20\;\text{GHz}$** and ED to **$10.76\;\text{GHz}$**—spanning from nano-optics straight into X-band microwave metasurfaces! (For real Si in the visible below $700\;\text{nm}$, dispersion and absorption $\operatorname{Im}(\varepsilon_r) < 0$ broaden and attenuate the ED, MQ, and EQ peaks.)

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship concept article covering conductive SRRs vs. all-dielectric Mie resonators, Cartesian multipoles (`p`, `m`, `T`) and far-field parity, exact Riccati–Bessel Mie coefficients (`aₙ`, `bₙ`) and polarizability relations under `e^{+jωt}` (with `hₙ^{(2)}` sign check vs. optics `e^{-iωt}`), optical-theorem passivity bound, custom two-panel SVG (ED/MD currents & parity + exact `n = 3.5` `Q_sca` spectrum), verified citations (`mie1908`, `pendry1999`, `evlyukhin2012`, `kuznetsov2012`, `kuznetsov2016`, `alaee2018`), and exact `D = 200 nm` Si / `D = 10 mm` X-band ceramic worked table. |
