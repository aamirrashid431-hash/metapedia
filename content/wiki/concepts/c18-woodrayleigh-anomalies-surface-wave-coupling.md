---
id: 'C18'
type: 'concept'
slug: 'woodrayleigh-anomalies-surface-wave-coupling'
title: 'Wood–Rayleigh Anomalies & Surface-Wave Coupling'
short_title: 'Wood–Rayleigh Anomalies & Surface-Wave…'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Explains abrupt mid-band S-parameter cusps and sharp Fano notches near Floquet grazing cutoffs (k_z,mn = 0) and substrate-guided TM₀/SPP surface-wave poles—often striking 2%–15% below the free-space grating threshold.'
core_equation: 'k_{z,mn} = 0\;\;(\text{Rayleigh}), \qquad \mathbf{k}_{t,mn} = \pm\beta_{\text{SW}}(\omega)\;\;(\text{Wood pole})'
prerequisites: ['C02', 'C04', 'C17']
related_concepts: ['C07', 'C08', 'C10', 'C16', 'C54', 'C55', 'C56']
related_limits: ['L03', 'L04', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?preset=oversized-cell&theta=0']
blog_links: []
references: ['wood1902', 'rayleigh1907', 'hessel1965', 'garciadeabajo2007', 'mittra1988', 'sun2019']
aliases: ['Wood Anomaly', 'Rayleigh Anomaly', 'Wood-Rayleigh Anomaly', 'Grating Coupling', 'Surface Lattice Resonance', 'Mid-Band Glitch']
---

## Lead Definition

**Wood–Rayleigh anomalies** are abrupt, narrowband discontinuities, spikes, or deep dips in the reflection and transmission spectra of periodic metasurfaces, gratings, and frequency-selective surfaces (FSSs) caused by the onset of grazing Floquet diffraction or phase-matched excitation of bound **surface waves** [@wood1902; @rayleigh1907; @hessel1965]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Rigorous electromagnetics distinguishes **two coupled but physically distinct mechanisms** [@hessel1965; @garciadeabajo2007]:

- **Rayleigh (kinematic) anomaly:** Occurs precisely at the **branch-point cutoff $k_{z,mn} = 0$** (where $|\mathbf{k}_{t,mn}| = n_b k_0$), as a diffracted Floquet order switches from evanescent to propagating along the grazing plane ($\theta_{mn} = 90^\circ$), producing a sharp square-root **cusp or slope kink** in $S$-parameters [@rayleigh1907].
- **Wood's (resonant) anomaly:** Occurs when an *evanescent* Floquet harmonic phase-matches to a **guided surface mode** (such as a grounded dielectric slab $\text{TM}_0$ mode, surface plasmon polariton (SPP), or dielectric waveguide mode) at $|\mathbf{k}_{t,mn}| = \beta_{\text{SW}}(\omega) > k_0$ [@hessel1965]. Because $\beta_{\text{SW}} > k_0$, this sharp **Fano-shaped pole notch** ([[C16]]) strikes **below** the free-space Rayleigh threshold—routinely ambushing RF and optical designs $2\%\text{–}15\%$ before $f_{\text{grating}}(\theta)$!

## Physical Intuition & Mechanism

When an array of period $p$ sits on a grounded dielectric slab (e.g., FR-4) or plasmonic metal film, the system supports bound waves propagating laterally along the surface with effective index $n_{\text{eff}} = \beta_{\text{SW}}/k_0 > 1$. A uniform plane wave in air ($|\mathbf{k}_{t,0}| = k_0\sin\theta < k_0$) normally **cannot** excite those slow waves directly because of momentum mismatch.

Adding periodic metallic patches or dielectric pillars supplies the missing **lattice momentum** $\frac{2\pi m}{p_x}\hat{x} + \frac{2\pi n}{p_y}\hat{y}$ ([[C17]]). As frequency rises toward the free-space grating threshold $f_{\text{grating}}(\theta)$, the $(-1, 0)$ Floquet wavevector first sweeps across the **substrate-trapped $\text{TM}_0$ (or SPP) dispersion curve** before reaching the air light line:

1. **Energy siphoning & Fano interference:** Incident radiation couples resonantly into the laterally trapped surface wave, which propagates across dozens of unit cells before either dissipating via dielectric/ohmic loss (producing a narrow **fake/spurious absorption spike**) or re-radiating into the specular beam with opposite phase (creating an asymmetric **Fano dip**, [[C16]]) [@hessel1965].
2. **Surface lattice resonances (SLRs) in optics:** When the Rayleigh cutoff lies just next to a localized dipole resonance ([[C12]]), radiative coupling between every particle in the array hybridizes into an ultra-narrow, high-$Q$ **collective SLR** [@garciadeabajo2007]—desirable for biosensing and filters, but catastrophic in broadband absorbers or wide-angle antennas!
3. **Why anomalies vanish in homogenized designs:** Keeping $p \ll \lambda_{\min}/n_{\text{sub}}$ pushes *all* nonzero Floquet harmonics far beyond $\beta_{\text{SW}}$ so neither the Rayleigh branch point nor any Wood guided-mode crossing enters the operating band.

![Two-panel schematic of Wood–Rayleigh Anomalies & Surface-Wave Coupling (C18). Left: physical contrast between (1) a Rayleigh kinematic grazing anomaly (k_z,mn = 0 branch-point cusp) and (2) a Wood / Hessel–Oliner resonant anomaly where an evanescent Floquet order phase-matches a trapped TM₀ mode inside a grounded dielectric slab (β_SW > k₀), causing sharp Fano notches below the air cutoff. Right: exact computed anomaly frequency vs. incidence angle θ for a p = 15 mm lattice on 1.6 mm FR-4 (ε_r = 4.4), showing the (−1,0) TM₀ Wood pole landing at 17.07 GHz (−14.6% below the 19.99 GHz air Rayleigh line at θ = 0°!) and shading the pre-cutoff glitch window.](diagrams/c18-woodrayleigh-anomalies-surface-wave-coupling.svg)

## Mathematical Formulation

### 1. Rayleigh Grazing Condition vs. Dielectric Substrate Cutoff
From the [[C17|Floquet–Bloch wavevector]], the Rayleigh cutoff for harmonic $(m, n)$ inside an adjacent unbounded medium of refractive index $n_b$ ($n_b = 1$ in air, $n_b = \sqrt{\varepsilon_r}$ inside a thick substrate) occurs when $k_{z,mn}^{(b)} = 0$:

$$
\left|\mathbf{k}_{t,0} + \frac{2\pi m}{p_x}\hat{x} + \frac{2\pi n}{p_y}\hat{y}\right| = n_b k_0
$$

Along principal plane $\phi_i = 0$ for the first backward order $(-1, 0)$:

$$
f_{\text{R}}^{(b)}(\theta_i) = \frac{c_0}{p_x\bigl(n_b + \sin\theta_i\bigr)}
$$

For a *thin* grounded dielectric slab of thickness $h$ and permittivity $\varepsilon_r$, no power escapes into an infinite substrate—instead, $f_{\text{R}}^{(\text{sub})}$ acts only as a **lower bound** on guided-mode coupling, while the true Wood pole lies between $f_{\text{R}}^{(\text{sub})}$ and $f_{\text{R}}^{(\text{air})}$.

### 2. Phase-Matched Surface-Wave Coupling (Hessel–Oliner Pole)
A Wood anomaly occurs wherever a Floquet harmonic intersects the **eigenmode propagation constant** $\beta_{\text{SW}}(\omega)$ of the host structure [@hessel1965]:

$$
\bigl|\mathbf{k}_{t,mn}(\omega, \theta_i)\bigr| = \operatorname{Re}\bigl[\beta_{\text{SW}}(\omega)\bigr]
$$

For the two canonical metasurface host platforms:

1. **Grounded dielectric slab $\text{TM}_0$ mode (RF / microwave PCBs — zero cutoff frequency!):**
   With $k_{z,d} = \sqrt{\varepsilon_r k_0^2 - \beta^2}$ and free-space decay $\alpha_0 = \sqrt{\beta^2 - k_0^2}$ ($k_0 < \beta < \sqrt{\varepsilon_r} k_0$):
   $$
   \frac{k_{z,d}}{\varepsilon_r}\tan(k_{z,d} h) = \alpha_0
   $$
   *(Higher $\text{TE}_1$ modes turn on only above $f_c = c_0 / [4h\sqrt{\varepsilon_r - 1}]$, e.g., $25.4\;\text{GHz}$ on $1.6\;\text{mm}$ FR-4—explaining why $\text{TM}_0$ dominates X/Ku-band glitches!)*
2. **Plasmonic / optical SPP mode (metal-dielectric interface, $\operatorname{Re}\varepsilon_m < -\varepsilon_d$):**
   $$
   \beta_{\text{SPP}}(\omega) = k_0\sqrt{\frac{\varepsilon_m(\omega)\,\varepsilon_d}{\varepsilon_m(\omega) + \varepsilon_d}}
   $$
   In **Hessel–Oliner scattering theory**, near an isolated pole $\kappa_p = \beta_{\text{SW}} - j\alpha_{\text{rad}}$, the specular reflection coefficient acquires the classic Fano pole-zero factor:
   $$
   S_{11}(\mathbf{k}_t) \approx S_{11}^{\text{bg}}\,\frac{k_{t,mn} - \kappa_z}{k_{t,mn} - \kappa_p}
   $$
   whose interference between broad background scattering ($S_{11}^{\text{bg}}$) and narrow pole radiation produces an asymmetric bright/dark line shape ([[C16]]). In **lattice-sum dipole theory** ([[C09]]), the denominator of $\alpha_{\text{eff}} = (\alpha^{-1} - C)^{-1}$ exhibits a sharp divergence of the lattice interaction sum $C(\omega, \mathbf{k}_t)$ at $k_{z,mn} \to 0$, giving collective surface lattice resonances [@garciadeabajo2007].

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $k_{z,mn}^{(b)}$ | Normal wavenumber in medium $b$ | $\text{rad/m}$ | Zero defines the Rayleigh branch-point cutoff |
| $n_b, n_{\text{eff}}$ | Background / guided-mode effective index | — | $n_{\text{eff}} = \beta_{\text{SW}}/k_0 \in [1, \sqrt{\varepsilon_r}]$ on grounded slab |
| $\beta_{\text{SW}}, \alpha_{\text{rad}}$ | Surface-wave phase & leakage constants | $\text{rad/m}$ | Real/imag parts of the Hessel–Oliner guided-mode pole |
| $f_{\text{R}}^{(\text{air})}, f_{\text{R}}^{(\text{sub})}$ | Air / substrate Rayleigh frequencies | $\text{Hz}$ | Upper and lower limits bracketing the $\text{TM}_0$ Wood anomaly |
| $\alpha_0, k_{z,d}$ | Air decay & slab transverse wavenumbers | $\text{rad/m}$ | Enter the exact $\text{TM}_0$ transcendental dispersion equation |

## Regime of Validity & Physical Limits

- **Floquet periodicity margin ([[L04]], [[C17]]):** Because Wood's $\text{TM}_0$ anomaly always precedes $f_{\text{grating}}(\theta)$, merely enforcing $p = 0.99\,\lambda_{\min}/(1+\sin\theta_{\max})$ is **insufficient** on dielectric-loaded PCBs! Keep $p \le \lambda_{\min}/3$ (or verify $f_{\text{TM0}} > f_{\max}$ explicitly).
- **Loss ceiling on anomaly sharpness ([[L13]]):** While a lossless dielectric grating yields an infinitely sharp Rayleigh cusp or arbitrarily high-$Q$ SLR, finite substrate $\tan\delta$ (e.g., FR-4 $Q_{\text{abs}} \approx 50$) caps the Wood/SLR quality factor and converts coupled surface-wave energy directly into a narrow **parasitic absorption spike**.
- **Spatial dispersion & nonlocal coupling ([[C08]], [[C54]]):** Near any Wood–Rayleigh crossing, unit-cell susceptibilities vary wildly with incidence angle $\theta$ (breaking local homogenization [[C07]]). Conversely, **nonlocal metasurfaces** ([[C54]]) and **quasi-BICs** ([[C55]]) deliberately engineer these lattice-mediated poles for narrowband optical filtering and wave-domain differentiation.
- **Scan blindness in phased arrays & RIS:** When $\beta_{\text{SW}}$ matches the $(-1, 0)$ order of a transmit/reflectarray during beam scanning, the active reflection coefficient spikes toward $|\Gamma| \to 1$—dropping radiated power abruptly to zero at a specific **blind angle** $\theta_{\text{blind}}$!

## Design Guidelines & Engineering Trade-offs

| Symptom in Full-Wave / VNA Data | Root Cause | Verification Check | Practical Engineering Fix |
| :--- | :--- | :--- | :--- |
| **Sharp narrow dip at $f \approx 2\text{–}15\%$ below $f_{\text{grating}}(\theta)$** | $\text{TM}_0$ Wood surface-wave pole | Solve $\frac{k_{z,d}}{\varepsilon_r}\tan(k_{z,d}h) = \alpha_0$ with $\beta = k_{t,-1,0}$ | Reduce $p$ by $20\text{–}35\%$ or add **mushroom vias** ([[C10]]) to open TM bandgap |
| **Slope kink / cusp at exact $c_0/[p(1+\sin\theta)]$** | Air Rayleigh branch point | Plot $f_{\text{R}}^{(\text{air})}(\theta)$ overlay | Shrink $p < \lambda_{\min}/(1+\sin\theta_{\max})$ ([[L04]]) |
| **Sudden "100% absorption" glitch at $\theta > 30^\circ$** | Either Wood loss trap OR omitted grating port | Inspect surface-current / $E_z$ field plot + enable $\ge 10$ Floquet modes | Shrink $p$ or switch to lower-$\tan\delta$ spacer |
| **Phased-array scan blindness at $\theta_{\text{blind}}$** | Array-guided surface-wave pole | Check active $S_{11}(\theta)$ sweep | Reduce element spacing, thin substrate, or insert via fences |
| **Intentional ultra-high-$Q$ optical peak** | Collective SLR / quasi-BIC | Match index of superstrate & substrate ($n_{\text{sup}} = n_{\text{sub}}$) | Maximize array size ($N \gg 100$) to suppress finite-edge damping ([[L15]]) |

*(Note that matching $n_{\text{sup}} = n_{\text{sub}}$ is essential in optical SLR sensors: strong index asymmetry between air and glass suppresses the grazing Rayleigh wave amplitude inside the substrate, washing out the narrow Fano resonance [@garciadeabajo2007].)*

## Worked Example: Pinpointing the Pre-Cutoff $\text{TM}_0$ Glitch on $1.6\;\text{mm}$ FR-4

Consider the same oversized **$p = 15.0\;\text{mm}$** periodic metasurface from [[C17]] printed on standard **$h = 1.6\;\text{mm}$ FR-4** ($\varepsilon_r = 4.4$, $n_s = 2.098$) backed by a solid PEC ground plane.

1. **Bracket the anomaly window ($\phi_i = 0^\circ$, $(-1,0)$ order):**
   - At normal incidence ($\theta_i = 0^\circ$): $f_{\text{R}}^{(\text{sub})} = \frac{c_0}{n_s p} = \mathbf{9.53\;\text{GHz}}$ and $f_{\text{R}}^{(\text{air})} = \frac{c_0}{p} = \mathbf{19.99\;\text{GHz}}$.
   - At $\theta_i = 45^\circ$: $f_{\text{R}}^{(\text{sub})} = \frac{c_0}{p(2.098 + 0.707)} = \mathbf{7.13\;\text{GHz}}$ and $f_{\text{R}}^{(\text{air})} = \mathbf{11.71\;\text{GHz}}$.
   *(Notice that for a thick dielectric lens/superstrate, Rayleigh diffraction inside the glass already kicks in at $9.53\;\text{GHz}$ at normal incidence!)*

2. **Solve the exact $\text{TM}_0$ Wood pole equation:**
   Setting $\beta = \frac{2\pi}{p} - k_0\sin\theta_i$ in $\frac{k_{z,d}}{\varepsilon_r}\tan(k_{z,d}h) = \alpha_0$ numerically yields the exact phase-matched $\text{TM}_0$ anomaly frequencies:

| Incidence Angle $\theta_i$ | Air Rayleigh $f_{\text{R}}^{(\text{air})}$ | Exact FR-4 $\text{TM}_0$ Wood Pole | Effective Index $n_{\text{eff}}$ | Early-Onset Offset |
| :---: | :---: | :---: | :---: | :---: |
| **$0^\circ$** | $19.99\;\text{GHz}$ | **$17.07\;\text{GHz}$** | $1.171$ | **$-14.6\%$** ($-2.92\;\text{GHz}$ early!) |
| **$30^\circ$** | $13.32\;\text{GHz}$ | **$12.70\;\text{GHz}$** | $1.074$ | **$-4.7\%$** |
| **$45^\circ$** | $11.71\;\text{GHz}$ | **$11.34\;\text{GHz}$** | $1.055$ | **$-3.1\%$** |
| **$60^\circ$** | $10.71\;\text{GHz}$ | **$10.46\;\text{GHz}$** | $1.045$ | **$-2.3\%$** |

3. **Physical interpretation & fix:** Even though the textbook free-space [[L04]] bound says a $15\;\text{mm}$ cell at normal incidence stays grating-lobe-free up to **$19.99\;\text{GHz}$**, a sharp Ku-band $\text{TM}_0$ surface-wave glitch strikes at **$17.07\;\text{GHz}$**—nearly **$3\;\text{GHz}$ early**! Shrinking $p$ to **$8.0\;\text{mm}$** shifts the normal-incidence $\text{TM}_0$ pole above $25\;\text{GHz}$, restoring a completely clean X/Ku-band spectrum. *(Note: actual copper patches add inductive/capacitive loading to the slab, shifting $n_{\text{eff}}$ even higher—pushing the real Wood notch slightly lower still than the bare-slab value!)*

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship concept article distinguishing Rayleigh branch-point cutoffs vs. Hessel–Oliner / Wood guided-mode poles, deriving exact grounded-slab $\text{TM}_0$ and SPP dispersion relations, Fano pole-zero form, custom two-panel SVG schematic with exact FR-4 $\text{TM}_0$ early-onset glitch plot, verified citations (`wood1902`, `rayleigh1907`, `hessel1965`, `garciadeabajo2007`, `mittra1988`), and quantitative $15\;\text{mm}$ FR-4 worked audit. |
