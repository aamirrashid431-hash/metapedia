---
id: 'C22'
type: 'concept'
slug: 'conductor-skin-depth-dielectric-loss-physics'
title: 'Conductor Skin Depth & Dielectric Loss Physics'
short_title: 'Conductor Skin Depth & Dielectric Loss…'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Core'
bloom_level: 'C3'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Quantifies high-frequency ohmic dissipation (δ_s, R_s, Hammerstad foil roughness) and complex dielectric attenuation (tan δ, α_d) across GHz, THz, and optical bands—distinguishing beneficial absorber damping from parasitic insertion loss.'
core_equation: '\delta_s = \sqrt{\frac{2}{\omega\mu\sigma}}, \qquad R_s = \frac{1}{\sigma\delta_s}, \qquad \tilde{\varepsilon}_r = \varepsilon_r(1 - j\tan\delta)'
prerequisites: ['C02', 'C04']
related_concepts: ['C10', 'C12', 'C19', 'C43', 'C46']
related_limits: ['L03', 'L04', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['glybovski2016', 'hammerstad1980', 'khurgin2015', 'tassin2012', 'krupka2006']
aliases: ['Skin Depth', 'Loss Tangent', 'Surface Resistance', 'Hammerstad Roughness', 'Ohmic Loss', 'Dielectric Loss']
---

## Lead Definition

**Conductor skin depth ($\delta_s$)** and **dielectric loss tangent ($\tan\delta$)** govern the two fundamental electromagnetic dissipation channels inside passive metasurfaces under the $e^{+j\omega t}$ convention: finite-conductivity Joule heating concentrated within a thin metal skin layer ($\mathbf{J} = \sigma\mathbf{E}$), and bound-charge polarization lag inside dielectric substrates ($\tilde{\varepsilon}_r = \varepsilon_r(1 - j\tan\delta)$) [@glybovski2016; @krupka2006].

Understanding both channels resolves a core design dichotomy: in **metasurface absorbers** ([[C19]], [[C43]]), controlled dissipation matches input impedance to free space and maximizes bandwidth; in **reflectarrays, transmitarrays, RIS, metalenses, and high-$Q$ filters** ([[C10]], [[C14]], [[C32]]), those exact same losses inflict insertion loss and cap resonator sharpness via [[L13]].

## Physical Intuition & Mechanism

- **Skin effect in good conductors ($\sigma \gg \omega\varepsilon$):** Time-varying magnetic fields induce eddy currents that cancel interior fields exponentially from the metal surface inward as $e^{-z/\delta_s}$. As frequency rises ($\delta_s \propto f^{-1/2}$), current squeezes into a thinner sheet, driving **surface resistance** up as $R_s \propto f^{1/2}$—even if bulk copper is $35\;\mu\text{m}$ (1 oz) thick!
- **Foil surface roughness penalty:** When $\delta_s$ shrinks below the RMS roughness $R_q$ of electrodeposited copper foil ($\sim 0.8\text{–}1.5\;\mu\text{m}$ above $10\;\text{GHz}$), currents wind across microscopic peaks and valleys, nearly **doubling** effective $R_s$ (`K_H → 2`) [@hammerstad1980].
- **Dielectric loss ($\tan\delta = \varepsilon''/\varepsilon'$):** Under an alternating field, molecular dipoles lag behind $\mathbf{E}(t)$, causing $\tilde{\varepsilon}_r = \varepsilon_r(1 - j\tan\delta)$ (strictly negative imaginary part for passive media under $e^{+j\omega t}$!). Remarkably, **attenuation per dielectric wavelength** ($\alpha_d\lambda_d \approx 27.29\tan\delta\;\text{dB}/\lambda_d$) is independent of both frequency and $\varepsilon_r$!
- **Optical & THz regime shift:** Above $\sim 10\text{–}100\;\text{THz}$, electron scattering rate $\gamma$ becomes comparable to $\omega$, invalidating the quasi-static good-conductor formula and requiring the **Drude model** $\varepsilon_m(\omega) = \varepsilon_\infty - \omega_p^2/(\omega^2 - j\gamma\omega)$—where metals turn strongly lossy and motivate all-dielectric Mie resonators ([[C12]]) [@khurgin2015; @tassin2012].

![Two-panel schematic of Conductor Skin Depth & Dielectric Loss Physics (C22). Left: copper skin depth δ_s(f) and smooth vs. Hammerstad-rough surface resistance R_s(f) (R_q = 1.0 μm) from 1 GHz to 1 THz (log-log), highlighting δ_s = 0.66 μm at 10 GHz and the ~2× roughness penalty above 28 GHz. Right: horizontal comparison of attenuation per dielectric wavelength (dB/λ_d) and Q_abs ≈ 1/tan δ across FR-4, RO4003C, Rogers RT/duroid 5880, and fused silica.](diagrams/c22-conductor-skin-depth-dielectric-loss-physics.svg)

## Mathematical Formulation

### 1. Good-Conductor Skin Depth, Surface Impedance & Roughness ($e^{+j\omega t}$)
For a non-magnetic metal ($\mu = \mu_0$) with $\sigma \gg \omega\varepsilon_0$, the complex propagation constant is $\gamma = \sqrt{j\omega\mu_0\sigma} = (1 + j)/\delta_s$, giving:

$$
\delta_s = \sqrt{\frac{2}{\omega\mu_0\sigma}}, \qquad
Z_s^{\text{metal}} = \frac{1 + j}{\sigma\delta_s} = R_s(1 + j), \qquad
R_s = \sqrt{\frac{\omega\mu_0}{2\sigma}}
$$

Note the intrinsic equality of surface resistance and **internal inductive reactance** ($X_s = R_s$, producing a $+45^\circ$ current-voltage lag). When copper thickness $t \lesssim 3\delta_s$ (e.g., thin-film ITO, evaporated gold, or graphene), replace $R_s$ by the DC sheet resistance $1/(\sigma t)$ or exact $\coth(\gamma t)$ expression: $Z_s = \frac{\gamma}{\sigma}\coth(\gamma t)$.

Accounting for RMS conductor surface roughness $R_q$ via the **Hammerstad–Jensen factor** [@hammerstad1980]:

$$
K_H = 1 + \frac{2}{\pi}\arctan\!\left[1.4\left(\frac{R_q}{\delta_s}\right)^2\right], \qquad R_{s,\text{eff}} = K_H\,R_s \quad (1 \le K_H \le 2)
$$

### 2. Complex Permittivity & Dielectric Attenuation Constant
Under $e^{+j\omega t}$, a lossy non-magnetic dielectric has $\tilde{\varepsilon}_r = \varepsilon_r' - j\varepsilon_r'' = \varepsilon_r'(1 - j\tan\delta)$ with effective conductivity $\sigma_{\text{eff}} = \omega\varepsilon_0\varepsilon_r''$. Solving $\gamma = \alpha_d + j\beta_d = j k_0\sqrt{\tilde{\varepsilon}_r}$ yields (exact, and low-loss $\tan\delta \ll 1$ approximation):

$$
\alpha_d \approx \frac{\pi f\sqrt{\varepsilon_r'}}{c_0}\tan\delta \quad [\text{Np/m}], \qquad
\alpha_d\lambda_d \approx 8.686\cdot\pi\tan\delta = 27.29\tan\delta \quad [\text{dB}/\lambda_d]
$$

For a resonant cavity whose fields reside predominantly in the dielectric, the intrinsic dielectric absorption quality factor is simply $Q_d = 1/\tan\delta$, feeding directly into [[L13]]: $1/Q_{\text{tot}} = 1/Q_{\text{rad}} + 1/Q_c + 1/Q_d$.

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\delta_s$ | Conductor skin depth | $\text{m}$ | $1/e$ field decay depth into a good conductor |
| $R_s, Z_s^{\text{metal}}$ | Surface resistance / impedance | $\Omega/\text{sq}$ | $1/(\sigma\delta_s)$; reactive part equals $+jR_s$ |
| $K_H, R_q$ | Hammerstad factor, RMS roughness | —, $\text{m}$ | Doubles $R_s$ when $R_q \gg \delta_s$ |
| $\tan\delta$ | Dielectric loss tangent | — | $\varepsilon_r''/\varepsilon_r'$; sets $Q_d \approx 1/\tan\delta$ |
| $\alpha_d$ | Attenuation constant | $\text{Np/m}$ or $\text{dB/m}$ | Real part of $\gamma = \alpha_d + j\beta_d$ |

## Regime of Validity & Physical Limits

- **Total-$Q$ ceiling ([[L13]]):** Regardless of how high $Q_{\text{rad}}$ is pushed in a lossless simulation, measured resonator linewidth saturates at $Q_{\text{tot}} \le \min(Q_c, Q_d)$—making ultra-high-$Q$ filters impossible on FR-4 ($Q_d \approx 50$) [@krupka2006].
- **Good-conductor breakdown (THz/optics):** Above $\sim 10\;\text{THz}$, $\omega\tau \gtrsim 1$ activates electron inertia (kinetic inductance), shifting metallic response into the Drude plasma regime where losses spike dramatically [@tassin2012; @khurgin2015].
- **Thin-film & 2D materials:** Graphene, ITO, and ultrathin Au ($t \ll \delta_s$) ignore skin depth; instead, their loss is set directly by complex sheet conductivity $\sigma_s$ (note [[L06]] $50\%$ free-standing absorption cap!).

## Design Guidelines & Engineering Trade-offs

| Material / Substrate | Typical Band | $\varepsilon_r$ | $\tan\delta$ | $\alpha_d$ (dB/$\lambda_d$) | $Q_d = 1/\tan\delta$ | Best Metasurface Use |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **FR-4** | $0.5\text{–}18\;\text{GHz}$ | $4.4$ | $0.020$ | $0.5457$ | $50$ | Low-cost absorbers ([[C19]]), broadband AMCs ($h \ge \lambda/20$) |
| **Rogers RO4003C** | $1\text{–}40\;\text{GHz}$ | $3.55$ | $0.0027$ | $0.0737$ | $370$ | Commercial reflectarrays, moderate-$Q$ FSS |
| **Rogers RT/duroid 5880** | $1\text{–}100\;\text{GHz}$ | $2.2$ | $0.0009$ | $0.0246$ | $1111$ | Low-loss mmWave RIS, Huygens' transmitarrays ([[C14]]) |
| **Fused Silica / Quartz** | GHz – Visible | $3.8$ | $0.0001$ | $0.0027$ | $10000$ | THz/optical substrates, ultra-high-$Q$ BICs ([[C55]]) |

## Worked Example: Copper & Substrate Loss Budget at $10\;\text{GHz}$ vs. $28\;\text{GHz}$

Taking standard annealed copper ($\sigma = 5.8\times 10^7\;\text{S/m}$, foil thickness $t = 35\;\mu\text{m}$, ED roughness $R_q = 1.0\;\mu\text{m}$):

1. **Copper skin depth & effective surface resistance:**
   - **$1\;\text{GHz}$:** $\delta_s = 2.090\;\mu\text{m}$, smooth $R_s = 8.25\;\text{m}\Omega/\text{sq}$, $K_H = 1.197 \implies R_{s,\text{eff}} = \mathbf{9.88\;\text{m}\Omega/\text{sq}}$.
   - **$10\;\text{GHz}$:** $\delta_s = 0.661\;\mu\text{m}$, smooth $R_s = 26.09\;\text{m}\Omega/\text{sq}$, $K_H = 1.807 \implies R_{s,\text{eff}} = \mathbf{47.16\;\text{m}\Omega/\text{sq}}$.
   - **$28\;\text{GHz}$ (5G mmWave):** $\delta_s = 0.395\;\mu\text{m}$, smooth $R_s = 43.66\;\text{m}\Omega/\text{sq}$, $K_H = 1.929 \implies R_{s,\text{eff}} = \mathbf{84.23\;\text{m}\Omega/\text{sq}}$ (**$+93\%$ penalty** over smooth copper—specifying low-profile rolled annealed foil $R_q \approx 0.25\;\mu\text{m}$ is essential!).
   - **$1\;\text{THz}$:** $\delta_s = 0.066\;\mu\text{m}$, $R_{s,\text{eff}} = \mathbf{521.3\;\text{m}\Omega/\text{sq}}$ (Drude effects already emerging).
2. **Dielectric attenuation comparison ($10\;\text{GHz} \to 28\;\text{GHz}$):**
   - **FR-4:** $\alpha_d = 38.18\;\text{dB/m}$ ($10\;\text{GHz}$) $\to \mathbf{106.91\;\text{dB/m}}$ ($28\;\text{GHz}$), always **$0.5457\;\text{dB}/\lambda_d$** ($Q_d = 50$).
   - **Rogers 5880:** $\alpha_d = 1.22\;\text{dB/m}$ ($10\;\text{GHz}$) $\to \mathbf{3.40\;\text{dB/m}}$ ($28\;\text{GHz}$), always **$0.0246\;\text{dB}/\lambda_d$** ($Q_d = 1111$ — **$31\times$ lower attenuation** than FR-4!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with good-conductor skin depth, Hammerstad–Jensen foil roughness correction, complex permittivity attenuation formulas ($e^{+j\omega t}$), Drude THz/optical crossover, custom two-panel SVG schematic, verified citations (`hammerstad1980`, `khurgin2015`, `tassin2012`, `krupka2006`), and 1 GHz–1 THz copper/substrate worked example. |
