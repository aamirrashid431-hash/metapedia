---
id: 'L07'
type: 'limit'
slug: 'delaybandwidthaperture-limit-achromatic-metalens-bound'
title: 'Delay–Bandwidth–Aperture Limit (Achromatic Metalens Bound)'
short_title: 'Delay–Bandwidth–Aperture Limit'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-24'
summary: 'Time-bandwidth product (TBP) ceiling fixing a rigid trade-off among achromatic metalens bandwidth, diameter D, numerical aperture NA, pillar height H, and refractive-index contrast—paired with a competing Bode–Fano reflection bound.'
core_equation: '\Delta\omega \cdot \Delta T \le \kappa \implies \text{FBW}\cdot D\cdot\text{NA} \lesssim 4 n_b H \Delta n'
prerequisites: ['C01', 'C32', 'C52']
related_concepts: ['C24', 'C25', 'C26', 'C32', 'C52', 'C53', 'C54', 'C60']
related_limits: ['L02', 'L03', 'L08', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['presutti2020', 'engelberg2021', 'miller2007', 'tucker2005', 'fathnan2018', 'chen2018nn', 'wang2018nn', 'shrestha2018', 'chen2020natrev', 'kuznetsov2024', 'fano1950']
aliases: ['Achromatic Metalens Limit', 'Delay-Bandwidth-Aperture Bound', 'Presutti-Monticone Bound', 'Metalens TBP Limit']
---

## Exact Bound / Law

A diffraction-limited (Strehl ratio $S = 1$), broadband achromatic flat lens of focal length $F$, diameter $D$, numerical aperture $\mathrm{NA} = n_b \sin[\arctan(D/(2F))]$, and physical thickness (pillar/layer height) $H$ embedded in a background medium of index $n_b$ must simultaneously supply a center-frequency phase profile and a dispersionless radial group delay $\Delta T_{\max} = \frac{F}{c_0}\bigl(\sqrt{1 + (D/(2F))^2} - 1\bigr)$ from center to rim. Because causality and finite stored energy cap the **time–bandwidth product (TBP)** of every linear, time-invariant 1D delay line by $\Delta\omega\cdot\Delta T \le \kappa$ [@tucker2005; @miller2007], Presutti & Monticone proved the exact universal bandwidth ceiling [@presutti2020]:

$$
\Delta\omega \;\le\; \frac{\kappa\, c_0}{F}\,\Theta\!\left(\frac{\mathrm{NA}}{n_b}\right), \qquad \Theta\!\left(u\right) \;\equiv\; \frac{\sqrt{1 - u^2}}{1 - \sqrt{1 - u^2}}
$$

Equivalently, eliminating $F$ in favor of aperture diameter $D$ via the exact geometric identity $\Delta T_{\max} = \frac{D}{2c_0}\tan(\theta/2)$ yields the explicit **Delay–Bandwidth–Aperture bound** on fractional bandwidth $\mathrm{FBW} = \Delta\omega/\omega_c$:

$$
\mathrm{FBW}\cdot D \;\le\; \frac{\kappa\,\lambda_c}{\pi\,\tan(\theta/2)} = \frac{\kappa\,\lambda_c\,(\mathrm{NA}/n_b)}{\pi\bigl(1 - \sqrt{1 - (\mathrm{NA}/n_b)^2}\bigr)}
$$

Three canonical TBP bounds $\kappa$ cover all thin ($H \lesssim 5\lambda_c$) flat-lens platforms [@presutti2020]:

1. **Deeply sub-wavelength single-resonator metalenses ($H \ll \lambda_c$):** Coupled-mode theory fixes $\kappa = 2$ (independent of material or shape!), giving:
   $$
   \Delta\omega_{\text{SR}} \le \frac{2c_0}{F}\,\Theta\!\left(\frac{\mathrm{NA}}{n_b}\right) \qquad \Longleftrightarrow \qquad \mathrm{FBW}\cdot D \le \frac{2\lambda_c}{\pi\tan(\theta/2)}
   $$
2. **Dielectric waveguide / nanopillar metalenses (Tucker bound [@tucker2005]):** For lossless dielectric structures of height $H$ and maximum refractive index $n_{\max}$ ($\Delta n = n_{\max} - n_b$), $\kappa = 2\pi\frac{H}{\lambda_c}\Delta n$ gives:
   $$
   \Delta\omega_{\text{Tucker}} \le \omega_c\,\frac{H\,\Delta n}{F}\,\Theta\!\left(\frac{\mathrm{NA}}{n_b}\right) \qquad \Longleftrightarrow \qquad \mathrm{FBW}\cdot\frac{D}{H\Delta n} \le \frac{2}{\tan(\theta/2)} \;\xrightarrow{\text{paraxial}}\; \frac{4 n_b}{\mathrm{NA}}
   $$
3. **Arbitrary material / lossy / metallic delay lines (Miller bound [@miller2007]):** In terms of maximum relative permittivity contrast $\eta_{\max} = \bigl|(\varepsilon_{\max} - \varepsilon_b)/\varepsilon_b\bigr|$, $\kappa = \frac{\pi}{\sqrt{3}}\frac{H}{\lambda_c}\eta_{\max}$ gives:
   $$
   \Delta\omega_{\text{Miller}} \le \frac{\omega_c}{2\sqrt{3}}\,\frac{H\,\eta_{\max}}{F}\,\Theta\!\left(\frac{\mathrm{NA}}{n_b}\right) \qquad \Longleftrightarrow \qquad \mathrm{FBW}\cdot\frac{D}{H\eta_{\max}} \le \frac{1}{\sqrt{3}\,\tan(\theta/2)}
   $$
   Miller's bound is design-independent (covering metals/resonators) and exceeds Tucker's bound whenever $\varepsilon_{\max} \gtrsim 6$ in air [@presutti2020].

![Two-panel figure plotting the universal normalized achromatic metalens bound FBW·D/(H·Δn) against numerical aperture NA with published visible and near-IR metalens benchmarks (Chen 2018, Wang 2018, Shrestha 2018), paired with the competing Miller TBP and Bode–Fano anti-reflection curves revealing the optimal thickness-contrast Pareto knee.](diagrams/l07-delay-bandwidth-aperture-limit.svg)

## Physical Origin & Proof Sketch

Achromatic flat focusing requires **both** a spatial phase profile and an exact, dispersion-free **time-of-flight equalization** across the aperture ([[C32]], [[C52]], [[C53]]) [@chen2018nn; @chen2020natrev]:

1. **Exact Taylor expansion of the focusing phase:** Under the $e^{+j\omega t}$ convention, focusing a plane wave in medium $n_b$ (wave speed $c = c_0/n_b$—here written in air $n_b = 1$ for clarity) at a frequency-independent focal distance $F$ demands:
   $$
   \varphi(r,\omega) = -\frac{\omega}{c_0}\!\left(\sqrt{F^2 + r^2} - F\right) = \underbrace{\varphi(r,\omega_c)}_{\text{carrier phase}} + (\omega - \omega_c)\underbrace{\left.\frac{\partial\varphi}{\partial\omega}\right|_{\omega_c}}_{\text{group delay}} + \underbrace{0}_{\text{GDD = 0!}}
   $$
   Notice the phase is **strictly linear** in frequency: all higher-order dispersion terms ($\partial^2\varphi/\partial\omega^2$, GDD, etc., see [[C52]]) must vanish identically across the operating band $\Delta\omega = \omega_{\max} - \omega_{\min}$ [@chen2018nn; @presutti2020].
2. **Center-to-rim group-delay demand $\Delta T_{\max}$:** Wavepackets entering at the lens rim ($r = R = D/2$) travel farther to the focus by $\sqrt{F^2 + R^2} - F$ than on-axis wavepackets ($r = 0$). To arrive simultaneously at the focus, the center meta-atom must *delay* light relative to the rim by:
   $$
   \Delta T_{\max} = \frac{1}{c_0}\!\left(\sqrt{F^2 + R^2} - F\right) = \frac{F}{c_0}\!\left(\frac{1}{\sqrt{1 - (\mathrm{NA}/n_b)^2}} - 1\right) = \frac{D}{2c_0}\tan\!\left(\frac{\theta}{2}\right)
   $$
   As $\mathrm{NA} \to n_b$ ($\theta \to 90^\circ$), $\Delta T_{\max}$ diverges rapidly—making high-NA, large-diameter, broadband flat lenses exponentially harder!
3. **1D delay-line TBP ceiling:** Approximating a thin ($H \lesssim 5\lambda_c$) metalens as a radial array of independent 1D slow-light delay buffers (where lateral propagation is negligible), causality and orthogonal-scattering mode counting cap the achievable delay–bandwidth product $\Delta\omega\cdot\Delta T_{\max} \le \kappa$ [@tucker2005; @miller2007]. Substituting $\Delta T_{\max}$ immediately yields the universal bandwidth limits above. Note that **[[C25|PB geometric phase]]** decouples $\varphi(r,\omega_c)$ from $\Delta T(r)$ [@chen2018nn], helping fill the available TBP envelope—but never raising $\kappa$!
4. **Aberration relaxation (Strehl ratio $S < 1$):** Published designs can *appear* to surpass the ideal $S = 1$ curve if they tolerate focal-length shift or wavefront error $\Delta T_{\text{err}}$. Using the extended Maréchal approximation ($\alpha \approx 4.5$ for low-order aberrations) [@presutti2020]:
   $$
   S \approx \exp\!\left[-\bigl(\alpha^{-1}(\omega - \omega_c)\Delta T_{\text{err}}\bigr)^2\right]
   $$
   Replacing $\Delta T_{\max}$ by $\Delta T_{\max} - \Delta T_{\text{err}}$ loosens the bound (e.g., $\Delta T_{\text{err}} = 0.8\,\Delta T_{\max}$ raises the ceiling $5\times$, at the penalty of $S < 0.5$ off-center!).
5. **Competing [[L02|Bode–Fano]] transmission ceiling:** Modeling the metalens as a homogeneous slab of index $n_{\text{avg}}$ ($\varepsilon = n_{\text{avg}}^2$) with target in-band reflection $|\Gamma|$ gives the competing impedance-matching bound [@presutti2020; @fano1950]:
   $$
   \frac{\Delta\omega}{\omega_c} \;\le\; \frac{1}{(H/\lambda_c)(\varepsilon - \varepsilon_b)\ln(1/|\Gamma|)}
   $$
   **Achromaticity scales *linearly* with $\eta_{\max} H/\lambda_c$, whereas anti-reflection bandwidth scales *inversely* with it!** Their intersection sets an optimal thickness–contrast Pareto knee maximizing *efficient* broadband focusing (see right panel of the figure above) [@presutti2020].

> [!IMPORTANT] Why You Cannot Simply Make a Centimeter-Wide Visible Achromatic Metalens at $H = 1\text{ }\mu\text{m}$
> Doubling aperture diameter $D$ at fixed $\mathrm{NA}$ and $\mathrm{FBW}$ requires **doubling pillar height $H$** (doubling etch aspect ratio!)—because $\mathrm{FBW}\cdot D \cdot \tan(\theta/2) \le 2 H\Delta n$ linearly (paraxially $\mathrm{FBW}\cdot D\cdot\mathrm{NA} \le 4 n_b H\Delta n$). For a $10\text{ mm}$ diameter, $\mathrm{NA} = 0.5$, visible ($\mathrm{FBW} = 0.35$) $\text{TiO}_2$ ($\Delta n = 1.55$) metalens, Tucker's *optimistic* bound demands **$H \ge 303\text{ }\mu\text{m}$** ($282\text{ }\mu\text{m}$ paraxially)—over $500\times$ thicker than a $600\text{ nm}$ metasurface!

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical Optical / RF Value |
| :--- | :--- | :--- | :--- |
| $D = 2R$ | Metalens clear aperture diameter | $\text{m}$ | $25\text{–}100\text{ }\mu\text{m}$ (visible), $10\text{–}50\text{ cm}$ (RF) |
| $F$ | Constant achromatic focal length | $\text{m}$ | $30\text{–}800\text{ }\mu\text{m}$ (visible) |
| $\mathrm{NA} = n_b\sin\theta$ | Numerical aperture in background index $n_b$ | dimensionless | $0.1\text{–}0.86$ |
| $H$ | Physical metasurface height / thickness ($L$ in [@presutti2020]) | $\text{m}$ | $0.6\text{–}1.4\text{ }\mu\text{m}$ (optical), $1\text{ cm}$ (X-band) |
| $\Delta T_{\max}$ | Center-to-rim required relative group delay | $\text{s}$ | $4.3\text{–}96\text{ fs}$ (visible/NIR) |
| $\mathrm{FBW} = \Delta\omega/\omega_c$ | Fractional operating bandwidth | dimensionless (%) | $15\%\text{–}49\%$ |
| $\kappa$ | Dimensionless delay–bandwidth product ceiling | dimensionless | $2$ (SR), $2\pi(H/\lambda_c)\Delta n$ (Tucker) |
| $\Delta n = n_{\max} - n_b$ | Refractive-index contrast vs. background | dimensionless | $1.55$ ($\text{TiO}_2$), $2.67$ (a-Si) |
| $\eta_{\max} = \lvert(\varepsilon_{\max}-\varepsilon_b)/\varepsilon_b\rvert$ | Maximum relative permittivity contrast | dimensionless | $5.5$ ($\text{TiO}_2$), $12.5$ (a-Si) |
| $S$ | Strehl ratio (peak focal intensity vs. ideal) | dimensionless | $1.0$ (diffraction-limited) |

## Regime of Validity & Related Bounds

- **Thickness ceiling ($H \lesssim 5\lambda_c$) & 1D approximation:** L07's closed-form formulas assume waves traverse thickness $H$ primarily *longitudinally* without extended radial/lateral bouncing. Once $H \gg 5\lambda_c$ (volumetric metamaterials, stacked multi-layer doublets, or folded waveguides), lateral propagation expands the effective path length beyond $H$ [@presutti2020]—bridging directly into **[[L08|Miller's "Why Optics Needs Thickness" overlapping-channels limit]]**.
- **Single-element vs. refractive–meta hybrid:** L07 governs *standalone* achromatic flat lenses. Pairing a single thin metalens with a conventional refractive lens flips the goal: the metalens's *large negative chromatic dispersion* cancels the glass's positive dispersion, avoiding group-delay storage entirely [@engelberg2021]!
- **Fresnel-number scaling & multi-order diffractive lenses (MODs):** Engelberg & Levy [@engelberg2021] generalize L07 to show that *both* achromatic metalenses and multi-order diffractive lenses achieve near-diffraction-limited broadband performance only at low Fresnel numbers ($\mathrm{FN} \approx 2\Delta T_{\max} c_0/\lambda_c \lesssim 2m$, where $m$ is the diffractive order).
- **Printed-circuit RF metasurfaces (Foster theorem):** For 3-layer sub-wavelength microwave Huygens'/$\Omega$-bianisotropic transmitarrays, Fathnan & Powell [@fathnan2018] derive an analogous aperture–bandwidth ceiling directly from **Foster's reactance theorem** ($dX/d\omega > 0$)—showing $\Omega$-bianisotropic stacks face an even tighter constraint than symmetric Huygens' layers.
- **Material loss ([[L13]]):** Attempting to inflate $\eta_{\max}$ using plasmonic metals ($\varepsilon_{\max} \approx -100$ in NIR) hits severe ohmic dissipation ([[L13]]) and anomalous dispersion near resonances, preventing practical attainment of the theoretical Miller bound [@presutti2020].
- **Related bounds:** [[L02|Bode–Fano]] sets the competing anti-reflection trade-off; [[L03|Chu–Harrington–Gustafsson]] caps single-resonator bandwidth at $\kappa = 2$.

## Quantitative Engineering Audit Table

### 1. Published Benchmark Metalenses Audited Against L07 (Exact Table 1 Check [@presutti2020])

| Benchmark Design | Platform ($\varepsilon_{\max}, H$) | $\mathrm{NA}$ | $D$ ($\mu\text{m}$) | Band ($\mathrm{FBW}$) | $\Delta T_{\max}$ | $\Delta\omega$ (rad/ps) | SR Limit | Tucker Limit | Miller Limit |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Chen et al. (2018) `a1`** [@chen2018nn] | $\text{TiO}_2$ ($6.5,\; 600\text{ nm}$) | $0.20$ | $25.7$ | $470\text{–}670\text{ nm}$ ($35.1\%$) | $4.3\text{ fs}$ | $1196$ | $462$ | $2440$ | $2500$ |
| **Chen et al. (2018) `a2`** [@chen2018nn] | $\text{TiO}_2$ ($6.5,\; 600\text{ nm}$) | $0.02$ | $440.1$ | $470\text{–}670\text{ nm}$ ($35.1\%$) | $7.3\text{ fs}$ | $1196$ | $272$ | $1440$ | $1476$ |
| **Wang et al. (2018) `k1`** [@wang2018nn] | $\text{GaN}$ ($6.5,\; 800\text{ nm}$) | $0.106$ | $50.1$ | $400\text{–}660\text{ nm}$ ($49.1\%$) | $4.4\text{ fs}$ | $1855$ | $450$ | $3521$ | $3608$ |
| **Wang et al. (2018) `k3`** [@wang2018nn] | $\text{GaN}$ ($6.5,\; 800\text{ nm}$) | $0.15$ | $35.8$ | $400\text{–}660\text{ nm}$ ($49.1\%$) | $4.5\text{ fs}$ | $1855$ | $444$ | $3472$ | $3557$ |
| **Shrestha et al. (2018) `d1`** [@shrestha2018] | $\text{a-Si}$ ($13.5,\; 800\text{ nm}$) | $0.24$ | $98.9$ | $1300\text{–}1650\text{ nm}$ ($23.7\%$) | $20.1\text{ fs}$ | $307$ | $99.6$ | $460$ | $621$ |
| **Shrestha et al. (2018) `d4`** [@shrestha2018] | $\text{a-Si}$ ($13.5,\; 1400\text{ nm}$) | $0.86$ | $101.1$ | $1200\text{–}1400\text{ nm}$ ($15.4\%$) | $96.0\text{ fs}$ | **$224$** | $20.8$ | **$190^*$** | $256$ |

*\*Shrestha `d4` slightly exceeds the ideal $S = 1$ Tucker ceiling ($224 > 190\text{ rad/ps}$) because practical high-NA metalenses exhibit modest wavefront aberrations ($\Delta T_{\text{err}} > 0$); it stays far below the aberrated $\Delta T_{\text{err}} = 0.8\,\Delta T$ envelope ($948\text{ rad/ps}$) and below Miller's bound ($256\text{ rad/ps}$) [@presutti2020].*

### 2. Maximum Visible $\text{TiO}_2$ Achromatic Aperture ($H = 600\text{ nm},\; \lambda_c = 550\text{ nm},\; n_{\max} = 2.55,\; \mathrm{FBW} = 35\%$)

| Numerical Aperture $\mathrm{NA}$ | Angular Factor $\Theta(\mathrm{NA})$ | Max $D_{\text{SR}}$ ($\kappa = 2$) | Max $D_{\text{Tucker}}$ | Corresponding Focal Length $F$ | Max $D_{\text{Miller}}$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$0.10$** | $198.5$ | $10.0\text{ }\mu\text{m}$ | **$106.0\text{ }\mu\text{m}$** | $527\text{ }\mu\text{m}$ | $108.6\text{ }\mu\text{m}$ |
| **$0.20$** | $48.50$ | $5.0\text{ }\mu\text{m}$ | **$52.6\text{ }\mu\text{m}$** | $129\text{ }\mu\text{m}$ | $53.9\text{ }\mu\text{m}$ |
| **$0.30$** | $20.71$ | $3.3\text{ }\mu\text{m}$ | **$34.6\text{ }\mu\text{m}$** | $55.0\text{ }\mu\text{m}$ | $35.5\text{ }\mu\text{m}$ |
| **$0.50$** | $6.464$ | $1.9\text{ }\mu\text{m}$ | **$19.8\text{ }\mu\text{m}$** | $17.2\text{ }\mu\text{m}$ | $20.3\text{ }\mu\text{m}$ |
| **$0.70$** | $2.498$ | $1.2\text{ }\mu\text{m}$ | **$13.0\text{ }\mu\text{m}$** | $6.6\text{ }\mu\text{m}$ | $13.3\text{ }\mu\text{m}$ |
| **$0.85$** | $1.113$ | $0.9\text{ }\mu\text{m}$ | **$9.5\text{ }\mu\text{m}$** | $3.0\text{ }\mu\text{m}$ | $9.8\text{ }\mu\text{m}$ |
| **$0.95$** | $0.454$ | $0.7\text{ }\mu\text{m}$ | **$7.3\text{ }\mu\text{m}$** | $1.2\text{ }\mu\text{m}$ | $7.5\text{ }\mu\text{m}$ |

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Sidesteps Continuous L07 | Secondary Trade-Off / Limit |
| :--- | :--- | :--- |
| **Discrete multi-wavelength focusing** | Matches phase only at $2\text{–}3$ isolated RGB lines (phase-wrapping modulo $2\pi$ independently per band) rather than continuous $\Delta T(r)$ | Strong defocus and rainbow blur at intermediate wavelengths |
| **Hybrid refractive–meta achromat** | Uses a thin metalens's strong negative dispersion to cancel positive dispersion of a bulk glass lens [@engelberg2021] | Sacrifices purely flat single-element form factor |
| **Multi-layer / volumetric optics ($H \gg 5\lambda_c$)** | Exploits lateral 2D/3D wave propagation and cascaded phase planes to increase path length ([[L08]]) [@presutti2020] | Bulkier assembly, alignment errors, and interlayer reflections |
| **Computational imaging co-design** | Accepts predictable chromatic PSF blur across $\Delta\omega$ (relaxing $\Delta T_{\text{err}}$) and recovers sharp images via deconvolution / neural post-processing | Amplifies sensor noise at low-MTF spatial frequencies; adds latency/power |
| **Spatial / zone interleaving** | Dedicates interleaved sub-apertures to distinct sub-bands | Drops focusing efficiency linearly by $1/N_{\text{bands}}$ |

## Worked Numerical Example

**Problem:** (a) A visible smartphone camera team asks for a standalone $\text{TiO}_2$ ($n = 2.55,\; \varepsilon = 6.5$) continuous-achromatic metalens covering $470\text{–}670\text{ nm}$ ($\lambda_c = 552.5\text{ nm}$, $\mathrm{FBW} = 35.1\%$) with diameter $D = 2.0\text{ mm}$ and $\mathrm{NA} = 0.25$ in air. Compute the minimum pillar height $H_{\min}$ under Tucker's bound and check its aspect ratio assuming a $100\text{ nm}$ minimum feature width. (b) Repeat for an X-band ($10\text{ GHz},\; \lambda_c = 3.0\text{ cm},\; \mathrm{FBW} = 40\%$) flat dielectric lens made from Rogers RO3010 ($\varepsilon_r = 10.0,\; n = 3.16,\; H = 10\text{ mm}$) at $\mathrm{NA} = 0.5$. (c) Locate the Miller/Bode–Fano Pareto knee for $F = 100\lambda_c,\; \mathrm{NA} = 0.5,\; |\Gamma| = -10\text{ dB}$.

**Solution:**
1. **Visible $2.0\text{ mm}$ smartphone metalens ($\mathrm{NA} = 0.25$, $\Delta n = 1.55$, $\mathrm{FBW} = 0.351$):**
   $$
   \tan(\theta/2) = \frac{1 - \sqrt{1 - 0.25^2}}{0.25} = \frac{1 - 0.9682}{0.25} = 0.1270
   $$
   $$
   H_{\min,\text{Tucker}} = \frac{\mathrm{FBW}\cdot D\cdot\tan(\theta/2)}{2\,\Delta n} = \frac{0.351 \times 2000\text{ }\mu\text{m} \times 0.1270}{2 \times 1.55} = \mathbf{28.8\text{ }\mu\text{m}}
   $$
   With $100\text{ nm}$ lithography lines, the aspect ratio is **288:1**—far beyond planar nanofabrication (standard $\text{TiO}_2$ ALD metalenses sit at $H \approx 0.6\text{–}1.5\text{ }\mu\text{m}$, aspect ratio $\sim 10\text{–}15\text{:}1$). Thus a $2\text{ mm}$ standalone visible achromatic metalens is **physically unbuildable** at single-layer metasurface thickness; the team must use a refractive–meta hybrid, discrete RGB wavelengths, or computational reconstruction!
2. **X-band $10\text{ GHz}$ flat dielectric lens ($H = 10\text{ mm},\; \Delta n = 2.16,\; \mathrm{FBW} = 0.40,\; \mathrm{NA} = 0.5$):**
   $$
   \tan(\theta/2) = \frac{1 - \sqrt{0.75}}{0.5} = 0.2679 \implies D_{\max,\text{Tucker}} = \frac{2(10\text{ mm})(2.162)}{0.40 \times 0.2679} = \mathbf{403\text{ mm} = 40.3\text{ cm}}
   $$
   (Corresponding focal length $F = 34.9\text{ cm}$.) At microwave frequencies, thick machined/printed ceramic slabs easily deliver true-time-delay achromatic apertures exceeding $13\lambda_0$—still obeying the exact same dimensionless L07 bound!
3. **Miller vs. Bode–Fano Pareto knee ($F = 100\lambda_c,\; \mathrm{NA} = 0.5,\; |\Gamma| = -10\text{ dB} = 0.3162$):**
   Setting $\frac{\Theta(0.5)}{2\sqrt{3}(100)} x = \frac{1}{x\ln(1/0.3162)}$ with $\Theta(0.5) = 6.464$ and $\ln(1/|\Gamma|) = 1.1513$ yields:
   $$
   x_{\text{opt}} = \left(\frac{\eta_{\max} H}{\lambda_c}\right)_{\text{opt}} = \mathbf{6.83} \quad \Longrightarrow \quad \mathrm{FBW}_{\max} = \frac{1}{6.83 \times 1.1513} = \mathbf{12.7\%}
   $$
   Tightening the reflection target to $|\Gamma| = -20\text{ dB}$ lowers the optimal knee to $x_{\text{opt}} = 4.83$ and $\mathrm{FBW}_{\max} = \mathbf{9.0\%}$ (see right panel of the SVG figure).

## Paper-Review Red Flags

1. **"Centimeter-scale broadband visible achromatic metalens" with $H \sim 1\text{ }\mu\text{m}$:** Audit $\mathrm{FBW}\cdot D / (H\Delta n)$ against $2/\tan(\theta/2)$ immediately. Any continuous-band claim exceeding the ideal bound by $>2\times$ almost certainly hides severe Strehl-ratio drop, discrete-wavelength optimization, or a tiny unilluminated sub-aperture!
2. **Omitting Strehl ratio / MTF or measuring only focal-spot *position*:** Showing a constant peak depth $F(\lambda)$ across $400\text{–}700\text{ nm}$ without absolute **focusing efficiency** and Strehl ratio hides $\Delta T_{\text{err}}$ aberrations and background diffraction halo (remember: a flat glass plate produces a spot at every depth too).
3. **Conflating *polarization-conversion* bandwidth with *achromatic focusing* bandwidth:** High transmission of cross-polarized light across a broad band does **not** prove constant $F(\lambda)$ or high diffraction-limited MTF.
4. **Ignoring competing [[L02|Bode–Fano]] reflections in high-index designs:** Pushing $H$ and $\varepsilon_{\max}$ upward to stretch $\Delta\omega_{\text{Tucker}}$ degrades average transmittance unless broadband impedance-matching tapers or anti-reflection layers are budgeted into the total height $H$.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-24 | Expanded to complete flagship limit article with Presutti–Monticone single-resonator, Tucker, and Miller TBP bounds (`e^{+jωt}`), aberration Strehl relaxation, competing Bode–Fano reflection Pareto optimum, custom two-panel SVG diagram benchmarking Chen/Wang/Shrestha 2018 designs, quantitative optical/RF audit tables, smartphone & X-band worked examples, workarounds table, and paper-review red flags. |
