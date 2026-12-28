---
id: 'C32'
type: 'concept'
slug: 'flat-lens-reflectarray-transmitarray-phase-synthesis'
title: 'Flat Lens / Reflectarray / Transmitarray Phase Synthesis'
short_title: 'Flat Lens / Reflectarray / Transmitarray…'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Core'
bloom_level: 'C5'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Derives exact hyperbolic Fresnel phase synthesis for diffraction-limited on-axis metalenses, reflectarrays, and transmitarrays—contrasting it with quadratic/doublet profiles for coma-free wide field-of-view imaging.'
core_equation: '\Phi_{\text{hyp}}(r) = -k_0\!\left(\sqrt{r^2 + F^2} - F\right) \;\;[\text{on-axis}], \qquad \Phi_{\text{quad}}(r) = -\frac{k_0 r^2}{2F}\;\;[\text{wide-FOV}]'
prerequisites: ['C04', 'C05', 'C23']
related_concepts: ['C24', 'C25', 'C28', 'C29']
related_limits: ['L04', 'L05', 'L07', 'L08', 'L10']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['chen2020natrev', 'aieta2012', 'khorasaninejad2016', 'groever2017', 'arbabi2015nn']
aliases: ['Metalens Phase', 'Hyperbolic Phase', 'Quadratic Metalens', 'Reflectarray Phase', 'Transmitarray Phase', 'Flat Lens']
---

## Lead Definition

**Flat lens, reflectarray, and transmitarray phase synthesis** computes the wrapped $0\text{–}2\pi$ spatial phase map $\Phi(x, y)$ required across a planar aperture to convert an incoming plane wave (or diverging feed-horn spherical wave) into a diffraction-limited spherical converging wavefront—or vice versa [@aieta2012; @khorasaninejad2016; @chen2020natrev]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

The central optical design choice separates **on-axis perfection** (**hyperbolic profile**, zero spherical aberration, severe off-axis coma!) from **wide field-of-view (FOV) imaging** (**quadratic profile** or **metalens doublet** correcting coma and field curvature at the cost of slight on-axis spherical aberration) [@groever2017; @chen2020natrev].

## Physical Intuition & Mechanism

- **Fermat equal-path condition:** To focus a normally incident plane wave to focal point $(0, 0, F)$, marginal rays traveling the longer slant path $\sqrt{r^2 + F^2}$ must be **advanced** (less delayed) relative to the central ray traveling distance $F$. Wrapping modulo $2\pi$ produces concentric **Fresnel zones** whose spacing tightens progressively toward the aperture edge ($r = R$).
- **Why hyperbolic lenses suffer severe off-axis coma:** Under oblique incidence at field angle $\theta_i$, adding linear tilt $k_0 r\sin\theta_i$ to a hyperbolic phase fails to keep the phase curvature shift-invariant—smearing off-axis foci into asymmetric comet-like tails (**coma**) and restricting high-NA singlets to narrow FOVs ($\lesssim \pm 5^\circ$).
- **Why quadratic phase unlocks wide FOV:** Adding $k_0 x\sin\theta_i$ to a **parabolic (quadratic)** profile $-\frac{k_0 x^2}{2F}$ completes the square exactly: $-\frac{k_0}{2F}(x - F\sin\theta_i)^2 + \text{const}$—merely **translating** the focal spot laterally without coma! Even better, pairing two metasurface layers (**Chevalier/metalens doublet**) cancels both spherical aberration *and* coma across $\pm 25^\circ\text{–}\pm 50^\circ$ FOV [@groever2017].
- **RF feed-horn reflectarrays / transmitarrays:** In microwave antennas illuminated by a nearby feed horn at $(x_f, y_f, F)$ (typically $F/D \approx 0.6\text{–}1.0$), phase synthesis simply subtracts the diverging feed path $k_0 d_f(x, y)$ and adds the desired collimated beam tilt $k_0(x\sin\theta_0\cos\phi_0 + y\sin\theta_0\sin\phi_0)$!

![Two-panel schematic of Flat Lens / Reflectarray / Transmitarray Phase Synthesis (C32). Left: wrapped hyperbolic Fresnel phase profile Φ(r) mod 2π for a visible metalens (λ = 532 nm, D = 16 μm, F = 8 μm, NA = 0.707), showing progressive zone crowding near r = R requiring Nyquist pitch p ≤ λ₀/(2 NA). Right: exact rim spherical-aberration phase error (quadratic minus hyperbolic, in wavelengths λ₀) vs. NA for an aperture D = 40λ₀ compared against the Maréchal λ/4 tolerance.](diagrams/c32-flat-lens-reflectarray-transmitarray-phase-synthesis.svg)

## Mathematical Formulation

### 1. Hyperbolic (On-Axis), Quadratic (Wide-FOV) & Feed-Horn Phase Profiles ($e^{+j\omega t}$)
Under $e^{+j\omega t}$, advancing outer rays to match the center requires positive phase relative to $r = 0$ (or equivalently wrapping $-\left(\sqrt{r^2+F^2}-F\right)$ if defining phase delay $\Phi_{\text{delay}} \in [0, 2\pi)$):

$$
\Phi_{\text{hyp}}(r) = -k_0\!\left(\sqrt{r^2 + F^2} - F\right) \pmod{2\pi} \quad (\text{exact focusing, zero spherical aberration})
$$

$$
\Phi_{\text{quad}}(r) = -\frac{k_0 r^2}{2F} \pmod{2\pi} \quad (\text{paraxial / wide-FOV shift-invariant})
$$

For an **RF reflectarray or transmitarray** illuminated by a feed horn at $\mathbf{r}_f$ steering a beam toward unit vector $\hat{u}_0$:

$$
\Phi_{\text{RA}}(x, y) = k_0\bigl(|\mathbf{r} - \mathbf{r}_f| - \mathbf{r}\cdot\hat{u}_0\bigr) + \Phi_0 \pmod{2\pi}
$$

*(Note: in a finite-bandwidth **achromatic** metalens, group delay $\tau_g(r) = -\frac{\partial\Phi}{\partial\omega} = -\frac{\sqrt{r^2+F^2}-F}{c_0}$ must simultaneously match across the aperture—bounded strictly by [[L07]]!)*

### 2. Numerical Aperture, Sampling Nyquist & Diffraction-Limited Spot
With lens diameter $D = 2R$, focal length $F$, and medium index $n$:

$$
\text{NA} = n\sin\!\left[\arctan\!\left(\frac{D}{2F}\right)\right] = \frac{n R}{\sqrt{R^2 + F^2}}, \qquad
\text{FWHM} \approx \frac{0.51\,\lambda_0}{\text{NA}}, \qquad
p_{\text{Nyq}} = \frac{\lambda_0}{2\,\text{NA}}
$$

(Note that the steepest local phase slope at the lens rim is $|d\Phi/dr|_{r=R} = k_0\,\text{NA}$; keeping at least $2$ cells per $2\pi$ zone yields $p < \lambda_0/(2\,\text{NA})$—and avoiding [[C28|LPA]] degradation needs $4\text{–}6\times$ finer sampling!)

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $D = 2R, F$ | Aperture diameter, focal length | $\text{m}$ | Define f-number $F/D$ and NA |
| $\text{NA}$ | Numerical aperture | — | $n\sin\theta_{\max}$; sets resolution & zone crowding |
| $p_{\text{Nyq}}$ | Spatial Nyquist cell pitch | $\text{m}$ | $\lambda_0/(2\,\text{NA})$ minimum sampling limit |
| $\text{FWHM}$ | Airy-disk focal spot width | $\text{m}$ | Diffraction-limited $\approx 0.51\lambda_0/\text{NA}$ |

## Regime of Validity & Physical Limits

- **Spatial Nyquist & grating lobes ([[L04]], [[C17]]):** Exceeding $p_{\text{Nyq}} = \lambda_0/(2\,\text{NA})$ aliases the outermost Fresnel zones, dumping energy into ghost foci and dropping Strehl ratio.
- **LPA & steep-angle drop ([[C28]], [[L05]], [[C29]]):** High-NA singlets ($\text{NA} \ge 0.8 \implies \theta_{\text{rim}} \ge 53^\circ$) hit both [[C28|LPA coupling error]] and [[L05]] local power mismatch, reducing measured focusing efficiency unless adjoint-optimized or built with tall isolated pillars [@khorasaninejad2016; @arbabi2015nn].
- **Delay–bandwidth achromatic limit ([[L07]]):** Broadband achromatic focusing hits a hard ceiling on $\Delta\omega \cdot \tau_{\text{edge}}$—wider diameter $D$ or higher $\text{NA}$ shrinks maximum achievable achromatic bandwidth!
- **Phase quantization loss ([[L10]]):** Quantizing $\Phi(x,y)$ on 1-bit/2-bit RIS reflectarrays lowers aperture gain by $-3.92\;\text{dB}$ (1-bit) or $-0.91\;\text{dB}$ (2-bit), though the spherical feed-horn illumination naturally **suppresses** the $-{\theta}_0$ quantization mirror lobe!

## Design Guidelines & Engineering Trade-offs

| Lens / Array Architecture | Typical $\text{NA}$ / $F/D$ | FOV | Aberration Profile | Best Application |
| :--- | :---: | :---: | :--- | :--- |
| **Hyperbolic singlet** | $\text{NA} = 0.6\text{–}0.9$ | $\pm 3^\circ\text{–}8^\circ$ | Zero spherical, severe coma | Laser collimators, microscopy [@khorasaninejad2016] |
| **Quadratic singlet** | $\text{NA} = 0.2\text{–}0.5$ | $\pm 20^\circ\text{–}40^\circ$ | Mild spherical, low coma | Compact wide-FOV sensors |
| **Metalens doublet** | $\text{NA} = 0.4\text{–}0.7$ | **$\pm 25^\circ\text{–}50^\circ$** | Coma + spherical corrected | Smartphone / AR cameras [@groever2017] |
| **Feed-horn reflectarray / RIS** | $F/D = 0.6\text{–}1.0$ | Steerable | Feed-spillover vs. edge taper | Satcom, 5G/6G FR2/FR3 relays |

## Worked Example: Visible Metalens vs. X-Band Reflectarray

1. **Visible $\text{TiO}_2$ Hyperbolic Metalens ($\lambda_0 = 532\;\text{nm}$, $D = 200\;\mu\text{m}$, $F = 100\;\mu\text{m}$, $F/\# = 0.5$):**
   - **NA & spot size:** $\text{NA} = \frac{100}{\sqrt{100^2+100^2}} = \mathbf{0.707}$, $\text{FWHM} \approx 0.51(532)/0.707 = \mathbf{383.7\;\text{nm}}$.
   - **Fresnel zones & Nyquist pitch:** Total optical path delay at rim $\sqrt{R^2+F^2}-F = 41.42\;\mu\text{m} \implies \mathbf{77.9\;\text{full }2\pi\text{ zones}}$! Nyquist requires **$p < \lambda_0/(2\,\text{NA}) = \mathbf{376.2\;\text{nm}}$** (practically $\sim 200\text{–}250\;\text{nm}$).
   - **Why quadratic fails here:** At $\text{NA} = 0.707$, the difference between quadratic and hyperbolic phase at the rim is **$16.13\;\lambda_0$** ($64\times$ above Maréchal's $\lambda/4$ diffraction limit!).
2. **X-Band Reflectarray ($f_0 = 10\;\text{GHz}$, $\lambda_0 = 29.98\;\text{mm}$, $D = 30\;\text{cm}$, $F/D = 0.8 \implies F = 24\;\text{cm}$):**
   - $\text{NA} = \mathbf{0.530}$, edge delay $= \mathbf{1.43\,\lambda_0}$ ($517^\circ$, just $1.4$ wraps!), and $p_{\text{Nyq}} = \mathbf{28.3\;\text{mm}}$ (standard $p = 10\text{–}12\;\text{mm}$ $\approx \lambda_0/3$ samples cleanly!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article comparing hyperbolic, quadratic, doublet, and RF feed-horn phase synthesis, Nyquist pitch and Airy spot formulas, custom two-panel SVG schematic, verified citations (`aieta2012`, `khorasaninejad2016`, `groever2017`, `arbabi2015nn`, `chen2020natrev`), and dual visible/X-band worked examples. |
