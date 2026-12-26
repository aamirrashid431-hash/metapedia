---
id: 'L11'
type: 'limit'
slug: 'snoek-s-ferromagnetic-permeabilityfrequency-limit'
title: 'Snoek''s Ferromagnetic Permeability–Frequency Limit'
short_title: 'Snoek''s Ferromagnetic…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'complete'
last_updated: '2026-12-26'
summary: 'Gyromagnetic precession locks isotropic polycrystalline ferrites to (μ_s − 1) f_r = (2/3) γ̄ μ_0 M_s (~3–8 GHz), starving X/Ku/mmWave absorbers of static magnetic loading (μ_s → 1) needed to beat the non-magnetic Rozanov thickness floor.'
core_equation: '(\mu_s - 1)\, f_r = \frac{2}{3}\bar{\gamma}\mu_0 M_s \;\quad \bigl(\text{often written } \tfrac{2}{3}\gamma M_s\bigr)'
prerequisites: ['C01', 'C07']
related_concepts: ['C07', 'C43', 'C44', 'C45', 'C46', 'C49', 'C50']
related_limits: ['L01', 'L02', 'L06', 'L09', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?preset=sixband-2026']
blog_links: ['https://aamirrashid431-hash.github.io/blog/rozanov-limit-broadband-metasurface-absorbers/']
references: ['snoek1948', 'kittel1948', 'gilbert2004', 'acher2000', 'acher2008', 'chai2008', 'lagarkov2009', 'rozanov2000', 'wang2023', 'yang2025']
aliases: ['Snoek Limit', 'Snoek''s Law', 'Acher''s Limit', 'Permeability-Frequency Product Limit', 'Ferromagnetic Resonance Roll-Off']
---

## Exact Bound / Law

For any **isotropic, polycrystalline, bulk-saturated ferromagnetic or ferrimagnetic material** (such as spinel NiZn or MnZn ferrites) driven by small-signal RF magnetic fields below eddy-current screening, J. L. Snoek proved [@snoek1948] that the product of the low-frequency relative magnetic susceptibility $(\mu_s - 1)$ and the natural ferromagnetic resonance (FMR) frequency $f_r$ is strictly bounded by the saturation magnetization $M_s$ and the electron gyromagnetic ratio:

$$
(\mu_s - 1)\, f_r \;=\; \frac{2}{3}\,\bar{\gamma}\,\mu_0 M_s \qquad \left(\text{SI: }\; \bar{\gamma} \equiv \frac{\gamma_e}{2\pi} \approx 28.0\;\text{GHz/T}\right)
$$

*(Notation bridge: In Track B lecture notes and classic microwave magnetics papers, the product is written compactly as $(\mu_s - 1) f_r = \frac{2}{3}\gamma M_s$, where CGS/engineering shorthand absorbs $\mu_0$ or $4\pi$ into $\gamma \approx 2.80\;\text{MHz/Oe} = 28.0\;\text{GHz/T}$ for $B_s = \mu_0 M_s$ in tesla or $4\pi M_s$ in gauss.)*

For **arbitrary dispersive, heterogeneous, or composite magnetic media**—where damping broadens the spectrum beyond a single Lorentzian peak—Acher, Adenot, and Dubourg generalized Snoek's law into an exact causal spectral sum rule [@acher2000; @acher2008] (under the $e^{+j\omega t}$ convention $\mu_r(f) = \mu'(f) - j\mu''(f)$ with $\mu''(f) > 0$):

$$
\int_{0}^{\infty} \mu''(f)\, f\, df \;=\; \frac{\pi}{2}\,\kappa\,\bigl(\bar{\gamma}\mu_0 M_s\bigr)^2 \qquad \left(\kappa = \begin{cases} 2/3 & \text{isotropic 3D bulk / random grains} \\ 1 & \text{uniformly magnetized soft thin film} \\ \le \phi & \text{composite with volume fraction } \phi \end{cases}\right)
$$

The practical consequence for **radar-absorbing metasurfaces** is stark: although static magnetic permeability $\mu_s > 1$ linearly relaxes [[L01|Rozanov's causal thickness–bandwidth bound]] ($d_{\min} \propto 1/\mu_s$), Snoek's product locks standard spinel ferrites to **$\sim 3\text{–}8\;\text{GHz}$**. Above $f \approx 8\text{–}10\;\text{GHz}$ (X, Ku, K, Ka, and mmWave bands), isotropic ferrite permeability rolls off steeply toward $\mu_s \to 1$, forcing practical broadband absorbers back onto **non-magnetic ($\mu_s = 1$) thickness budgets** [@rozanov2000; @wang2023; @yang2025].

![Two-panel plot quantifying Snoek's Ferromagnetic Permeability–Frequency Limit (L11). Left: exact Landau–Lifshitz–Gilbert complex permeability spectra (μ′ solid, μ″ dashed, e^{+jωt} convention, α_G = 0.35) for isotropic NiZn spinel ferrite (S = 6.53 GHz) at two anisotropy fields giving f_r = 0.6 GHz (μ_s = 11.9) and f_r = 2.5 GHz (μ_s = 3.6), illustrating collapse toward μ′ → 1 across the shaded X/Ku band. Right: log–log Snoek trade-off chart of static susceptibility (μ_s − 1) vs. FMR frequency f_r comparing YIG (3.3 GHz), NiZn spinel (6.5 GHz), easy-plane Co₂Z hexaferrite (~20 GHz), and bulk metallic iron (40.1 GHz) against a 3 mm UWB 2–18 GHz absorber target.](diagrams/l11-snoek-s-ferromagnetic-permeabilityfrequency-limit.svg)

## Physical Origin & Proof Sketch

### 1. Gyromagnetic Spin Precession (LLG Equation)
Inside each single magnetic domain magnetized along an internal anisotropy field $\mathbf{H}_{\text{eff}} = H_a \hat{\mathbf{z}}$ (magnitude $M_s$), an RF magnetic field $\mathbf{h}\,e^{+j\omega t}$ perpendicular to $\hat{\mathbf{z}}$ exerts a torque governed by the **Landau–Lifshitz–Gilbert (LLG)** equation [@kittel1948; @gilbert2004]:

$$
\frac{d\mathbf{M}}{dt} \;=\; -\gamma_e\,\mu_0\,(\mathbf{M} \times \mathbf{H}_{\text{eff}}) \;+\; \frac{\alpha_G}{M_s}\left(\mathbf{M} \times \frac{d\mathbf{M}}{dt}\right)
$$

Here $\alpha_G > 0$ is the dimensionless Gilbert damping factor. Linearizing $\mathbf{M}(t) = M_s \hat{\mathbf{z}} + \mathbf{m}\,e^{+j\omega t}$ with small transverse components $|\mathbf{m}| \ll M_s$ and writing $\omega_0 = \gamma_e \mu_0 H_a$ (natural FMR angular frequency) and $\omega_M = \gamma_e \mu_0 M_s$ yields the Polder susceptibility tensor:

$$
\begin{pmatrix} m_x \\ m_y \end{pmatrix} = \begin{pmatrix} \chi_{xx} & \chi_{xy} \\ -\chi_{xy} & \chi_{xx} \end{pmatrix} \begin{pmatrix} h_x \\ h_y \end{pmatrix}, \qquad \chi_{xx}(\omega) = \frac{\omega_M(\omega_0 + j\alpha_G \omega)}{(\omega_0 + j\alpha_G \omega)^2 - \omega^2}, \qquad \chi_{xy}(\omega) = \frac{j\omega\omega_M}{(\omega_0 + j\alpha_G \omega)^2 - \omega^2}
$$

Check the sign of dissipation under the **$e^{+j\omega t}$ convention**: at resonance $\omega = \omega_0$ (for small $\alpha_G \ll 1$), $(\omega_0 + j\alpha_G\omega_0)^2 - \omega_0^2 \approx 2j\alpha_G\omega_0^2$, so $\chi_{xx}(\omega_0) \approx -j\,\omega_M / (2\alpha_G\omega_0)$. Thus $\mu_r(\omega) = 1 + \chi_{xx} = \mu' - j\mu''$ has **strictly positive loss $\mu'' > 0$**! Notice also the antisymmetric off-diagonal $\chi_{xy} = -\chi_{yx}$ (gyrotropy), which breaks [[L09|Lorentz reciprocity]] when a macroscopic DC bias aligns domains rather than canceling across random grains!

### 2. Why Anisotropy Cancels Out — The Universal Product
Evaluate the static ($\omega \to 0$) transverse susceptibility of one grain and multiply by its resonant frequency $f_r = \omega_0 / (2\pi) = \bar{\gamma}\mu_0 H_a$:

$$
\chi_{xx}(0) \;=\; \frac{\omega_M}{\omega_0} \;=\; \frac{M_s}{H_a} \qquad \Longrightarrow \qquad \chi_{xx}(0)\cdot f_r \;=\; \left(\frac{M_s}{H_a}\right)\bigl(\bar{\gamma}\mu_0 H_a\bigr) \;=\; \bar{\gamma}\mu_0 M_s
$$

The internal anisotropy field $H_a$ **cancels identically**! Raising $H_a$ (via crystal chemistry or shape demagnetization) pushes the resonance frequency $f_r$ upward, *but softens the spin stiffness to transverse tilt by the exact same factor*, pulling $\chi_{xx}(0)$ downward proportionally.

### 3. Polycrystalline Spherical Averaging (The Factor of 2/3)
In an unbiased, isotropic, polycrystalline ferrite, grain easy axes $\hat{\mathbf{z}}'$ are randomly distributed over the unit sphere. The parallel response along $\hat{\mathbf{z}}'$ vanishes ($\chi_{zz} = 0$, because $|\mathbf{M}| = M_s$ is conserved in rotation), while the two orthogonal axes respond identically ($\chi_{xx} = \chi_{yy}$). Averaging over all orientations cancels the gyrotropic off-diagonal terms ($\langle \chi_{xy} \rangle = 0$) and leaves:

$$
\mu_s - 1 \;=\; \langle \chi \rangle_{\text{iso}} \;=\; \frac{1}{3}\bigl(\chi_{xx}(0) + \chi_{yy}(0) + 0\bigr) \;=\; \frac{2}{3}\frac{M_s}{H_a} \qquad \Longrightarrow \qquad (\mu_s - 1)\, f_r \;=\; \frac{2}{3}\,\bar{\gamma}\,\mu_0 M_s
$$

### 4. Generalized Integral Bound (Acher's Constraint) & Eddy-Current Roll-Off
Applying Kramers–Kronig analyticity to the high-frequency asymptotic decay $\chi_{xx}(\omega) \sim -\omega_M \omega_0 / \omega^2$ and noting $\int_0^\infty \omega\,\operatorname{Im}(-\chi_{xx})\,d\omega = \frac{\pi}{2}\omega_M\omega_0$ gives **Acher's integral sum rule** [@acher2000; @acher2008]—independent of damping linewidth $\alpha_G$! Even worse, in **conducting** magnetic alloys (Fe, Co, FeSiAl, Finemet flakes), if flake thickness $t$ exceeds the electromagnetic skin depth $\delta_s = 1/\sqrt{\pi f \mu_0 \mu_r \sigma}$, eddy currents screen out the interior RF field, reducing the *effective* high-frequency permeability integral even further [@lagarkov2009] unless particles are flattened into insulated micron/submicron flakes!

> [!IMPORTANT] Why Snoek's Bound Locks Together With Rozanov (L01)
> Substituting $\mu_s(f_{\max}) \le 1 + S_{\text{iso}} / f_{\max}$ directly into [[L01|Rozanov's bound]] shows that the maximum magnetic thickness-reduction factor shrinks rapidly as $f_{\max}$ climbs: for NiZn ferrite ($S_{\text{iso}} = 6.53\;\text{GHz}$), $\mu_s \le 1.65$ at $10\;\text{GHz}$ and $\le 1.23$ at $28\;\text{GHz}$—yielding barely $19\%$ thickness savings at $28\;\text{GHz}$ at huge weight, brittleness, and loss penalties!

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical Value / Constant |
| :--- | :--- | :--- | :--- |
| $\mu_s$ | Quasi-static initial relative permeability ($f \ll f_r$) | dimensionless | $10\text{–}1000$ (spinels at MHz); $1.2\text{–}1.8$ (X-band) |
| $\mu_r(f)$ | Complex relative permeability $\mu' - j\mu''$ ($e^{+j\omega t}$) | dimensionless | $\mu'' > 0$ for passive media |
| $f_r$ | Natural ferromagnetic resonance (FMR) frequency | $\text{Hz}$ ($\text{GHz}$) | $0.05\text{–}5\;\text{GHz}$ (isotropic spinels) |
| $M_s$ | Saturation magnetization | $\text{A/m}$ | $2.8\times 10^5\;\text{A/m}$ (NiZn); $1.71\times 10^6\;\text{A/m}$ (Fe) |
| $\mu_0 M_s$ | Saturation magnetic polarization ($= 4\pi M_s$ in CGS) | $\text{T}$ | $0.18\;\text{T}$ (YIG); $0.35\;\text{T}$ (NiZn); $2.15\;\text{T}$ (Fe) |
| $\gamma_e$ | Electron gyromagnetic ratio ($g \lvert e \rvert / 2 m_e$) | $\text{rad}\cdot\text{s}^{-1}\cdot\text{T}^{-1}$ | $1.759\times 10^{11}\;\text{rad/(s}\cdot\text{T)}$ ($g \approx 2$) |
| $\bar{\gamma} = \gamma_e / (2\pi)$ | Reduced gyromagnetic ratio | $\text{GHz/T}$ | $28.0\;\text{GHz/T}$ ($2.80\;\text{MHz/Oe}$) |
| $H_a$ | Effective internal anisotropy field | $\text{A/m}$ | $10^3\text{–}10^6\;\text{A/m}$ |
| $\alpha_G$ | Dimensionless Gilbert damping parameter | dimensionless | $10^{-4}$ (YIG); $0.05\text{–}0.5$ (polycrystalline ferrites) |
| $S_{\text{iso}}$ | Isotropic Snoek constant $(2/3)\bar{\gamma}\mu_0 M_s$ | $\text{GHz}$ | $3.3\;\text{GHz}$ (YIG); $6.5\;\text{GHz}$ (NiZn); $40.1\;\text{GHz}$ (Fe) |
| $\kappa$ | Orientation/geometry factor in Acher's sum rule | dimensionless | $2/3$ (3D isotropic); $1$ (in-plane film) |

## Regime of Validity & Related Bounds

- **Coupling to Rozanov's absorber bound ([[L01]]):** In a PEC-backed absorber of thickness $d$, [[L01]] bounds $\int_0^\infty \ln|1/\Gamma(\lambda)|\,d\lambda \le 2\pi^2 \mu_s d$. Crucially, $\mu_s$ in Rozanov is the *static* permeability—yet magnetic loading only lowers reflection over bands where the dynamic $\mu'(f) > 1$ and $\mu''(f)$ stays usefully matched! Once $f \gg f_r$, $\mu'(f) \to 1$ and the ferrite reverts to a heavy lossy dielectric with $\varepsilon_r \sim 10\text{–}15$ ([[C45]], [[C46]]).
- **Bode–Fano & non-magnetic alternatives ([[L02]], [[L06]], [[C50]]):** When Snoek kills $\mu_s$ above X-band, engineers fall back on multi-layer [[C45|Jaumann]] / [[C46|circuit-analog]] absorbers (bounded by [[L01]] and [[L02]]), [[C49|multi-band selective budgeting]], or lossless [[C50|chessboard diffusion coding]] to reduce monostatic RCS without thickness penalty.
- **Gyrotropic nonreciprocity ([[L09]]):** An unbiased polycrystalline ferrite averages $\langle \chi_{xy} \rangle = 0$ and remains reciprocal ($\mathbf{S} = \mathbf{S}^T$). Applying a static external DC bias $\mathbf{H}_0$ aligns domains, restores $\chi_{xy} \ne 0$, breaks [[L09|Lorentz reciprocity]], and shifts FMR upward to $\omega_0 = \gamma_e\mu_0 H_{\text{eff}}$—at the cost of bulky permanent magnets and narrowband resonance.
- **Effective-medium dilution in composites ([[C07]]):** Dispersing magnetic particles at volume fraction $\phi < 1$ inside a polymer/epoxy binder drops the effective Snoek product below the bulk value due to demagnetization factors ($N_d > 0$), reducing the composite's Acher integral by at least $\phi$ [@acher2008; @lagarkov2009].
- **Where classic isotropic Snoek does NOT apply:** (i) **Easy-plane hexagonal ferrites** (Z-type $\text{Co}_2\text{Z}$, Y-type $\text{Co}_2\text{Y}$), where out-of-plane anisotropy $H_{a,\theta} \gg H_{a,\phi}$ splits the stiffness along two orthogonal axes; (ii) **exchange-coupled / multilayer thin films** with interface anisotropy [@chai2008]; (iii) **strongly DC-biased ferrites** operating well above zero-field natural FMR; and (iv) **high-frequency exchange spin-wave modes** in nanometer-scale particles [@lagarkov2009].

## Quantitative Engineering Audit Table

| Material Class | $\mu_0 M_s$ (T) | Isotropic $S_{\text{iso}}$ (GHz) | Max $\mu_s$ @ $1\;\text{GHz}$ | Max $\mu_s$ @ $10\;\text{GHz}$ | Max $\mu_s$ @ $15\;\text{GHz}$ | Max $\mu_s$ @ $28\;\text{GHz}$ | Practical Absorber Regime |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **YIG (garnet)** | $0.178$ | **$3.32$** | $4.32$ | $1.33$ | $1.22$ | $1.12$ | Low-loss isolators / circulators (biased) |
| **NiZn spinel ferrite** | $0.350$ | **$6.53$** | $7.53$ | **$1.65$** | $1.44$ | **$1.23$** | UHF–L/S-band tiles ($0.1\text{–}3\;\text{GHz}$) |
| **MnZn spinel ferrite** | $0.450$ | **$8.40$** | $9.40$ | **$1.84$** | $1.56$ | **$1.30$** | kHz–MHz EMI cores; weak above $1\;\text{GHz}$ |
| **$\text{Co}_2\text{Z}$ hexaferrite (easy-plane)** | $0.335$ | $6.25$ *(iso)* / **$\sim 18\text{–}47$** *(planar)* | $\sim 12\text{–}20$ | $\sim 2.5\text{–}3.5$ | $\sim 2.0\text{–}2.5$ | $\sim 1.4\text{–}1.8$ | C–X band thin magnetic sheets (expensive) |
| **Bulk metallic Fe (theoretical)** | $2.150$ | **$40.13$** | $41.1$ | $5.01$ | $3.68$ | $2.43$ | Flake composites; **eddy-current limited** |

*Note: Table reports ideal upper ceilings from $(\mu_s - 1)f_r = S_{\text{iso}}$ (ignoring composite fill factor $\phi < 1$, demagnetization, and skin-depth eddy losses). Real epoxy-loaded composites typically realize $20\%\text{–}60\%$ of bulk $S_{\text{iso}}$ [@lagarkov2009].*

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Extends or Bypasses L11 | Secondary Limit / Trade-Off |
| :--- | :--- | :--- |
| **Easy-plane hexagonal ferrites ($\text{Co}_2\text{Z}$, $\text{Co}_2\text{Y}$)** | Huge out-of-plane anisotropy $H_\theta \gg H_\phi$ yields $f_r = \bar{\gamma}\mu_0\sqrt{H_\phi(H_\theta + M_s)}$ while basal $\mu_s - 1 \propto M_s/H_\phi$, multiplying Snoek by $\sqrt{(H_\theta + M_s)/H_\phi}$ | Brittle, dense ($\sim 5.3\;\text{g/cm}^3$), costly sintering ($>1200^\circ\text{C}$), and basal alignment required for peak gain |
| **High-$M_s$ metallic ferromagnetic flakes ($\text{Fe, FeCo, Finemet}$)** | Raises $\mu_0 M_s$ up to $2.15\;\text{T}$ ($6\times$ NiZn) and leverages flat-flake shape anisotropy ($N_z \approx 1$) [@lagarkov2009] | Metallic conductivity forces thickness $t \ll \delta_s$ ($\lesssim 1\;\mu\text{m}$) plus oxide insulation; high $\varepsilon_r$ hampers impedance matching |
| **Exchange-coupled multilayers** [@chai2008] | Interface anisotropy in $(\text{Co}_{96}\text{Zr}_4/\text{Cu})_n$ films shifts resonance above single-layer Acher limit ($1.76\times$) | Nanofabrication scale only; impractical for square-meter radar-absorbing airframes |
| **Accept $\mu_s = 1$ & use CA / multi-band / diffusion** | Eliminates ferrites above X-band via [[C46|multi-layer CA stacks]], [[C49|selective multi-band budgeting]], or [[C50|chessboard RCS diffusion]] | Governed by non-magnetic [[L01|Rozanov floor]] (absorption) or bistatic lobes (diffusion) |
| **External DC magnetic bias** | Tunes FMR directly to X/Ku/Ka-band ($\omega_0 \approx \gamma_e\mu_0 H_{\text{DC}}$) | Requires heavy magnets or electromagnets; narrow resonance bandwidth; introduces nonreciprocity ([[L09]]) |

## Worked Numerical Example

**Problem:** A radar-absorbing coating engineer proposes using an isotropic polycrystalline **NiZn spinel ferrite** ($\mu_0 M_s = 0.35\;\text{T}$) to build a **$3.0\;\text{mm}$ thick**, continuous **$-10\;\text{dB}$ ($90\%$)** absorber across **$2.0\text{–}18.0\;\text{GHz}$** (UWB). Next, evaluate (a) whether NiZn satisfies both [[L01|Rozanov]] and Snoek simultaneously, (b) what happens if you switch to an ideal *c*-axis-aligned easy-plane $\text{Co}_2\text{Z}$ hexaferrite ($\mu_0 M_s = 0.335\;\text{T}$, in-plane $\mu_0 H_\phi = 0.015\;\text{T}$, out-of-plane $\mu_0 H_\theta = 1.20\;\text{T}$), and (c) whether magnetic loading is worthwhile for a **$20\text{–}30\;\text{GHz}$** ($-10\;\text{dB}$) mmWave absorber.

**Solution:**
1. **Check UWB $2\text{–}18\;\text{GHz}$ ($-10\;\text{dB}$) required $\mu_s$ via [[L01]]:**
   Free-space wavelengths are $\lambda_{\max} = 300/2 = 150.0\;\text{mm}$ and $\lambda_{\min} = 300/18 = 16.67\;\text{mm}$ ($\Delta\lambda = 133.33\;\text{mm}$). For non-magnetic media ($\mu_s = 1$),
   $$
   d_{\min} = \frac{10 \times 133.33}{171.45} = 7.78\;\text{mm} \qquad \Longrightarrow \qquad \mu_{s,\text{req}} \ge \frac{7.78}{3.0} = \mathbf{2.59}
   $$
   For isotropic NiZn ferrite, $S_{\text{iso}} = \frac{2}{3}(28.0)(0.35) = \mathbf{6.53\;\text{GHz}}$. Sustaining $\mu_s = 2.59$ caps the FMR frequency at:
   $$
   f_{r,\max} = \frac{6.53}{2.59 - 1} = \mathbf{4.10\;\text{GHz}} \;\ll\; 18.0\;\text{GHz}
   $$
   Equivalently, at $18.0\;\text{GHz}$ the NiZn Snoek ceiling restricts $\mu_s \le 1 + 6.53/18 = \mathbf{1.36}$ (far short of $2.59$!). **Infeasible** with isotropic spinel ferrite across the full band. *(Even pure bulk iron at $S_{\text{iso}} = 40.1\;\text{GHz}$ only reaches $\mu_s \le 3.23$ at $18\;\text{GHz}$ before composite dilution and eddy-current screening erase most of the margin.)*
2. **Easy-plane $\text{Co}_2\text{Z}$ hexaferrite boost:**
   With $c$-axis alignment (random basal-plane orientation factor $\kappa = 1/2$), Kittel's easy-plane FMR formula yields:
   $$
   f_r = 28.0\sqrt{0.015\,(1.20 + 0.335)} = \mathbf{4.25\;\text{GHz}}, \qquad \mu_s - 1 = \frac{1}{2}\frac{0.335}{0.015} = \mathbf{11.17}
   $$
   giving a basal-plane Snoek product of $11.17 \times 4.25 = \mathbf{47.4\;\text{GHz}}$—a **$7.6\times$ boost** over isotropic $\text{Co}_2\text{Z}$ ($6.25\;\text{GHz}$)! *(In unaligned sintered ceramics, random 3D orientation and phase impurities reduce practical products to $\sim 15\text{–}22\;\text{GHz}$, helpful below X-band but still insufficient for a $3\;\text{mm}$ continuous $18\;\text{GHz}$ flat absorber.)*
3. **mmWave ($20\text{–}30\;\text{GHz}$, $-10\;\text{dB}$) check:**
   Here $\Delta\lambda = 15.0 - 10.0 = 5.0\;\text{mm}$, so the **non-magnetic** ($\mu_s = 1$) Rozanov floor is already only $d_{\min} = 10 \times 5.0 / 171.45 = \mathbf{0.29\;\text{mm}}$! Meanwhile NiZn at $28\;\text{GHz}$ offers $\mu_s \le 1.23$ (saving $< 0.06\;\text{mm}$). Clearly, X/Ku/mmWave absorbers should use lightweight non-magnetic dielectric/circuit-analog metasurfaces ([[C46]]).

## Paper-Review Red Flags

1. **Frequency-independent $\mu_r = 4 - j2$ across $2\text{–}18\;\text{GHz}$ in CST/HFSS:** A classic modeling artifact! Assigning constant $\mu_r > 2$ above $10\;\text{GHz}$ violates both Snoek's law (for isotropic ferrites) and Kramers–Kronig causality; demand measured complex $\mu(f)$ VNA extraction curves across the full band.
2. **Claiming isotropic spinel ferrite "beats Rozanov by $3\times$" at X- or Ku-band:** Check the material's $S_{\text{iso}}$ and Acher integral $\int \mu'' f\,df$ [@acher2008] immediately—if $\mu_s \ge 3$ is claimed at $12\;\text{GHz}$ without easy-plane hexaferrite texture, thin metallic flakes, or DC bias, suspect measurement calibration or air-gap errors.
3. **Ignoring eddy-current suppression in metallic magnetic absorber papers:** Bulk Fe/Co/Ni particles larger than a few $\mu\text{m}$ suffer skin-depth screening above $1\;\text{GHz}$, lowering dynamic $\mu'$ and shifting $\mu''$ downward while inflating apparent dielectric loss $\varepsilon''$.
4. **Conflating DC-biased FMR absorbers with passive zero-bias coatings:** Biased YIG/barium hexaferrite achieves narrowband resonance at Ka-band, but requires bulky bias magnets and breaks reciprocity ([[L09]]).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-26 | Expanded to complete flagship limit article with LLG/Kittel gyromagnetic derivation (`e^{+jωt}`), Acher's generalized sum rule, polycrystalline 2/3 averaging, SI unit conversion bridge (`γ̄ = 28 GHz/T`), custom two-panel SVG (LLG NiZn dispersion + log–log Snoek map), multi-material audit table, workarounds (easy-plane Co₂Z, metallic flakes, multilayers), UWB 3 mm & mmWave worked example, and paper-review red flags. |
