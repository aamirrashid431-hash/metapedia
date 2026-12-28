---
id: 'C10'
type: 'concept'
slug: 'artificial-magnetic-conductors-amc-high-impedance-surfaces-his'
title: 'Artificial Magnetic Conductors (AMC) & High-Impedance Surfaces (HIS)'
short_title: 'Artificial Magnetic Conductors (AMC) &…'
domain: 'Domain 1: Electromagnetic Foundations, Homogenization & Boundary Formalisms'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Resonant grounded impedance surfaces that mimic a Perfect Magnetic Conductor (Γ = +1, 0° reflection phase, Z_in → ∞) across a finite ±90° band, enabling ultra-low-profile antennas (h ≪ λ₀/4) and—when augmented with vias—surface-wave suppression.'
core_equation: '\Gamma(\omega) = \dfrac{Z_{\text{in}}(\omega) - \eta_0}{Z_{\text{in}}(\omega) + \eta_0} = +1 \;\;(0^\circ), \qquad f_{\text{AMC}} = \dfrac{1}{2\pi\sqrt{L_d C_s}}, \qquad \text{FBW}_{\pm 90^\circ} \approx \dfrac{2\pi h}{\lambda_0}'
prerequisites: ['C01', 'C02']
related_concepts: ['C04', 'C08', 'C19', 'C22', 'C44', 'C48', 'C50', 'C59']
related_limits: ['L01', 'L02', 'L03', 'L06', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?preset=xband-fr4&theta=0']
blog_links: ['https://aamirrashid431-hash.github.io/blog/oblique-incidence-angular-stability-metasurfaces/']
references: ['sievenpiper1999', 'yang2003', 'feresidis2005', 'simovski2005', 'kern2005', 'luukkonen2008', 'costa2012', 'holloway2012', 'glybovski2016', 'rozanov2000', 'fano1950', 'chu1948', 'rashid2023']
aliases: ['AMC', 'HIS', 'High-Impedance Surface', 'Artificial Magnetic Conductor', 'Mushroom EBG', 'Sievenpiper Surface', 'PMC Metasurface']
---

## Lead Definition

An **Artificial Magnetic Conductor (AMC)** is a sub-wavelength periodic surface placed over a conductive ground plane that exhibits an open-circuit input surface impedance ($Z_{\text{in}} \to \infty$) and in-phase plane-wave reflection ($\Gamma = +1$, $\angle\Gamma = 0^\circ$) at its design frequency $f_{\text{AMC}}$—locally emulating a **Perfect Magnetic Conductor (PMC)**, which does not exist in nature [@sievenpiper1999; @feresidis2005]. A **High-Impedance Surface (HIS)** is the closely related class of textured ground planes—canonicalized by Sievenpiper's grounded "mushroom" lattice—that combines this high tangential surface impedance with a **forbidden electromagnetic bandgap (EBG)** suppressing bound TM and TE surface waves [@sievenpiper1999; @yang2003]. Throughout MetaPedia, we use the $e^{+j\omega t}$ time-harmonic convention.

Crucially, **AMC $\neq$ EBG**: a via-free capacitive patch array over a grounded slab behaves as a valid AMC (reflecting plane waves in phase within its conventional $\pm 90^\circ$ bandwidth), yet it still supports a zero-cutoff $\text{TM}_0$ parallel-plate/surface-wave mode unless vertical grounding vias or engineered lattice periodicity open a true surface-wave stopband [@sievenpiper1999; @luukkonen2008].

## Physical Intuition & Mechanism

When a horizontal electric dipole ($\mathbf{J}_s$) is placed at height $h \ll \lambda_0/4$ above a conventional **Perfect Electric Conductor (PEC)** ($\mathbf{E}_t = 0$, $\Gamma = -1$, $\angle\Gamma = 180^\circ$), image theory mandates an **anti-parallel image current ($-\mathbf{J}_s$)** that cancels the radiated field, collapsing radiation resistance and antenna efficiency. Quarter-wave separation ($h = \lambda_0/4$) converts the round-trip phase delay into another $180^\circ$, restoring constructive interference—but produces bulky profiles at RF and microwave frequencies.

An AMC collapses that $\lambda_0/4$ spacing to $h \approx \lambda_0/20\text{–}\lambda_0/10$ by replacing the PEC boundary with a **parallel $LC$ resonant tank**:

1. **Inductive backing stub ($L_d$):** A short-circuited grounded dielectric slab of thickness $h < \lambda_d/4$ presents a positive (inductive) input reactance $Z_d = j\eta_d\tan(k_d h) \approx j\omega\mu_0 h$—acting physically as the single-turn magnetic flux loop enclosed between the top patches and the ground plane [@sievenpiper1999; @costa2012].
2. **Capacitive top texture ($C_s$):** Sub-wavelength metallic patches separated by narrow gaps $g \ll p$ store electric energy across inter-patch fringes, forming a shunt sheet capacitance $C_s$ ([[C02]], [[C19]]).
3. **Parallel resonance ($Z_{\text{in}} \to \infty$):** At $f_{\text{AMC}} = 1/(2\pi\sqrt{L_d C_s})$, inductive and capacitive susceptances cancel ($Y_s + Y_d = 0$), forcing the tangential magnetic field $\mathbf{H}_t \to 0$ (PMC condition) and the **image current ($+\mathbf{J}_s$) to flow in phase** with the overlying radiator [@yang2003; @feresidis2005].
4. **Surface-wave bandgap (HIS with vias):** Below $f_{\text{AMC}}$, $Z_{\text{in}}$ is inductive and can bind TM surface waves; above $f_{\text{AMC}}$, $Z_{\text{in}}$ is capacitive and can bind TE surface waves. Near $f_{\text{AMC}}$, the diverging impedance creates a stopband in which neither TM nor TE currents propagate efficiently—provided grounding vias interrupt the low-frequency parallel-plate $\text{TM}_0$ mode [@sievenpiper1999; @simovski2005].

![Two-panel schematic and exact reflection-phase plot for AMC and HIS surfaces (C10). Left: PEC (−J destructive image) versus AMC (+J constructive image) for a low-profile dipole, cross-section of a Sievenpiper mushroom HIS (period p, gap g forming Cs, substrate εr/tan δ of thickness h forming Ld, optional vias blocking TM0), parallel Cs ∥ Ld ∥ Gloss equivalent circuit, and f_AMC / FBW_±90° formulas. Right: exact normal-incidence reflection phase ∠Γ(f) from 5 to 15 GHz tuned to f₀ = 10 GHz comparing Rogers 5880 (h = 1.6 mm, εr = 2.2, FBW = 33.5%, solid blue), FR-4 (h = 1.6 mm, εr = 4.4, FBW = 33.3%, dotted crimson), and a bare λ_d/4 FR-4 grounded slab with no patches (h = 3.57 mm, FBW = 56.6%, dashed brass), shading the ±90° in-phase AMC bandwidth.](diagrams/c10-artificial-magnetic-conductors-amc-high-impedance-surfaces-his.svg)

## Mathematical Formulation

### 1. Grounded Dielectric Stub & Luukkonen Sheet Admittance ($e^{+j\omega t}$)
Under $e^{+j\omega t}$, an oblique plane wave ($\theta$ in air, transverse wavenumber $k_\parallel = k_0\sin\theta$) entering a PEC-backed dielectric slab of relative permittivity $\varepsilon_r(1 - j\tan\delta)$ and thickness $h$ sees longitudinal wavenumber $k_{z,d} = k_0\sqrt{\varepsilon_r(1 - j\tan\delta) - \sin^2\theta}$. The exact short-circuited stub impedance transformed to the top plane ($z = 0$) is [@luukkonen2008; @costa2012]:

$$
Z_d^{\text{TE/TM}}(\omega, \theta) \;=\; j\,\eta_d^{\text{TE/TM}}(\theta)\,\tan(k_{z,d} h), \qquad
\eta_d^{\text{TE}} = \frac{\eta_0}{\sqrt{\varepsilon_r - \sin^2\theta}}, \qquad
\eta_d^{\text{TM}} = \frac{\eta_0}{\varepsilon_r}\sqrt{\varepsilon_r - \sin^2\theta}
$$

For an electrically thin lossless slab ($|k_{z,d}| h \ll 1$), $\tan(k_{z,d} h) \approx k_{z,d} h$, yielding:

$$
Z_d^{\text{TE}}(\omega, \theta) \;\approx\; j\omega\mu_0 h, \qquad
Z_d^{\text{TM}}(\omega, \theta) \;\approx\; j\omega\mu_0 h\!\left(1 - \frac{\sin^2\theta}{\varepsilon_r}\right)
$$

Notice the remarkable normal-incidence result: **$L_d \approx \mu_0 h$ is independent of $\varepsilon_r$** in the thin-slab limit, whereas raising $\varepsilon_r$ stabilizes TM oblique drift via Snell refraction ([[C08]], [[C48]]) [@luukkonen2008].

For a square metallic patch array (period $p \ll \lambda_0$, inter-patch gap $g$, effective interfacial permittivity $\varepsilon_{\text{eff}} = (\varepsilon_r + 1)/2$), **Luukkonen *et al.*** [@luukkonen2008] give the closed-form capacitive grid admittance $Y_s = j\omega C_s$ with:

$$
C_s \;=\; \frac{2\varepsilon_0 \varepsilon_{\text{eff}}\, p}{\pi}\,\ln\!\left[\csc\!\left(\frac{\pi g}{2p}\right)\right] \quad [\text{F}], \qquad
Y_s^{\text{TE}}(\theta) = j\omega C_s, \qquad
Y_s^{\text{TM}}(\theta) = j\omega C_s\!\left(1 - \frac{\sin^2\theta}{2\varepsilon_{\text{eff}}}\right)
$$

### 2. Parallel-Tank Input Impedance, Reflection Phase & Exact $\pm 90^\circ$ Bandwidth
Combining the capacitive sheet in parallel with the grounded slab and an equivalent loss conductance $G_{\text{loss}}$ (representing substrate dielectric loss plus patch/varactor ohmic dissipation) yields:

$$
Y_{\text{in}}(\omega) \;=\; G_{\text{loss}} + Y_s(\omega) + \frac{1}{Z_d(\omega)}, \qquad
Z_{\text{in}}(\omega) \;=\; \frac{1}{Y_{\text{in}}(\omega)}, \qquad
\Gamma(\omega, \theta) \;=\; \frac{Z_{\text{in}}(\omega, \theta) - \eta^{\text{TE/TM}}(\theta)}{Z_{\text{in}}(\omega, \theta) + \eta^{\text{TE/TM}}(\theta)}
$$

In the lossless lumped approximation ($Z_d = j\omega L_d$, $G_{\text{loss}} = 0$), resonance occurs at $\omega_{\text{AMC}} = 1/\sqrt{L_d C_s}$ where $Z_{\text{in}} \to \infty$ and $\Gamma = +1$ ($0^\circ$). The useful AMC **in-phase reflection band** is defined by $-90^\circ \le \angle\Gamma \le +90^\circ$, which corresponds exactly to $|X_{\text{in}}| \ge \eta_0$, or $|B_{\text{in}}| = |\omega C_s - (\omega L_d)^{-1}| \le 1/\eta_0$ [@sievenpiper1999; @yang2003]. Denoting the $+90^\circ$ lower band edge $\omega_-$ and $-90^\circ$ upper band edge $\omega_+$ (so $\omega_+\omega_- = \omega_{\text{AMC}}^2$), subtracting gives $(\omega_+ - \omega_-)C_s = 1/\eta_0$, yielding the **exact lossless fractional bandwidth**:

$$
\text{FBW}_{\pm 90^\circ} \;=\; \frac{\omega_+ - \omega_-}{\omega_{\text{AMC}}} \;=\; \frac{1}{\eta_0}\sqrt{\frac{L_d}{C_s}} \;=\; \frac{\omega_{\text{AMC}} L_d}{\eta_0} \;\xrightarrow{\;k_d h \ll 1\;}\; k_0 h \;=\; \frac{2\pi h}{\lambda_0}
$$

Two crucial corollaries follow directly from this identity:
- **Thickness sets bandwidth, not $\varepsilon_r$ (in the thin limit):** Adding a high-$\varepsilon_r$ substrate miniaturizes the patch ($C_s \propto \varepsilon_{\text{eff}}$), keeping $p \ll \lambda_0$, but **cannot beat $\text{FBW}_{\pm 90^\circ} \approx 2\pi h/\lambda_0$** for a fixed $h/\lambda_0$ [@luukkonen2008; @rozanov2000].
- **Bare quarter-wave slab vs. loaded AMC:** Without patches ($C_s = 0$, $h = \lambda_d/4 = \lambda_0/(4\sqrt{\varepsilon_r})$), $\pm 90^\circ$ crossings occur at $\tan(k_d h) = \pm\sqrt{\varepsilon_r}$, yielding the exact analytic bandwidth $\text{FBW}_{\text{bare}} = \frac{2}{\pi}\left[\pi - 2\arctan(\sqrt{\varepsilon_r})\right]$, which shrinks roughly as $4/(\pi\sqrt{\varepsilon_r})$ for high-$\varepsilon_r$ slabs.
- **Loss threshold (AMC $\to$ absorber transition):** At resonance, $Z_{\text{in}}(\omega_{\text{AMC}}) = R_{\text{res}} = 1/G_{\text{loss}}$. As long as $R_{\text{res}} > \eta_0$, $\Gamma(\omega_{\text{AMC}}) > 0$ ($0^\circ$ AMC behavior persists, albeit with $|\Gamma| < 1$). If parasitic ohmic resistance $R_{\text{ser}}$ in thin loaded cells or varactors pulls $R_{\text{res}} = X_d^2/R_{\text{ser}}$ down to $\eta_0$, the surface crosses **critical coupling** (perfect absorber, [[C46]], [[C47]]); for $R_{\text{res}} < \eta_0$, $\angle\Gamma$ no longer crosses $0^\circ$ and instead swings rapidly across $\pm 180^\circ$!

### 3. Surface-Wave Dispersion Condition (HIS / EBG Mode)
For a homogenized reactive sheet impedance $Z_{\text{in}} = j X_{\text{in}}$, transverse resonance yields the bound surface-wave wavenumbers $k_{\text{sw}} > k_0$ [@sievenpiper1999]:

$$
k_{\text{sw}}^{\text{TM}} \;=\; k_0\sqrt{1 + \left(\frac{X_{\text{in}}}{\eta_0}\right)^2} \quad (X_{\text{in}} > 0,\text{ inductive}), \qquad
k_{\text{sw}}^{\text{TE}} \;=\; k_0\sqrt{1 + \left(\frac{\eta_0}{X_{\text{in}}}\right)^2} \quad (X_{\text{in}} < 0,\text{ capacitive})
$$

Near $f_{\text{AMC}}$, $|X_{\text{in}}| \gg \eta_0$ pushes the TM branch toward cutoff ($k_{\text{sw}}^{\text{TM}} \to \infty$) while TE modes become weakly bound only above $f_{\text{AMC}}$; finite-thickness substrates with vertical vias additionally shift the TM cutoff above TE onset, opening a complete omnidirectional **EBG surface-wave stopband** [@sievenpiper1999; @simovski2005].

### 4. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $Z_{\text{in}}, Y_{\text{in}}$ | Input surface impedance / admittance | $\Omega/\text{sq}$, $\text{S}$ | Parallel combination of top sheet ($Y_s$), stub ($Y_d$), and loss ($G_{\text{loss}}$) |
| $Z_d, L_d$ | Grounded slab impedance / eff. inductance | $\Omega/\text{sq}$, $\text{H}$ | $L_d \approx \mu_0 h$ for $k_d h \ll 1$; magnetic flux stored beneath patches |
| $C_s$ | Capacitive patch-grid sheet capacitance | $\text{F}$ | Fringing capacitance across inter-patch gap $g$ (per square) |
| $f_{\text{AMC}}, \text{FBW}_{\pm 90^\circ}$ | AMC resonance & in-phase bandwidth | $\text{Hz}$, — | Frequency of $\angle\Gamma = 0^\circ$ and span where $|\angle\Gamma| \le 90^\circ$ |
| $R_{\text{res}} = 1/G_{\text{loss}}$ | Resonant parallel tank resistance | $\Omega/\text{sq}$ | Sets $|\Gamma(f_{\text{AMC}})|$; flips AMC $\to$ absorber at $R_{\text{res}} = \eta_0$ |
| $k_{\text{sw}}^{\text{TM/TE}}$ | Bound surface-wave wavenumber | $\text{rad/m}$ | Propagating lateral mode ($k_{\text{sw}} > k_0$) on inductive/capacitive HIS |

## Regime of Validity & Physical Limits

- **Causal bandwidth–thickness limits ([[L01]], [[L02]]):** Just as Rozanov ([[L01]]) caps absorber bandwidth by $\Sigma \mu_{s,i} d_i$, **Bode–Fano** ([[L02]]) and Foster's reactance theorem ([[C20]]) force a single-resonance AMC's $\pm 90^\circ$ phase bandwidth to obey $\text{FBW}_{\pm 90^\circ} \approx 2\pi h/\lambda_0$ [@rozanov2000; @fano1950]. Multi-band or broadband AMCs require stacked capacitive layers ([[C45]], [@kern2005]) or magnetic superstrates (subject to [[L11|Snoek's limit]])—you cannot cheat the integral bound on a fixed non-magnetic thickness!
- **Electrically small resonator $Q$ ceiling ([[L03]]):** Miniaturizing the unit cell to suppress grating lobes or pack elements closely ($ka \ll 1$) forces $Q_{\min} = (ka)^{-3} + (ka)^{-1}$ [@chu1948], locking narrow fractional bandwidth and high peak gap fields.
- **Dielectric / ohmic loss ceiling ([[L13]]):** High-$\varepsilon_r$ FR-4 ($\tan\delta \approx 0.02$, $Q_{\text{abs}} \approx 50$) severely attenuates high-$Q$ AMC/HIS cavities and thin varactor-tuned RIS panels (where $R_{\text{ser}}$ drops $R_{\text{res}}$ toward $\eta_0$). Use Rogers RT/duroid 5880 ($\tan\delta = 0.0009$) or low-loss PTFE for tight-tolerance high-efficiency antennas.
- **Oblique spatial dispersion & diffraction ([[L04]], [[C08]], [[C48]]):** Via-free AMCs suffer asymmetric TE/TM resonance splitting at $\theta > 45^\circ$ (driven by $\eta^{\text{TE}}/\eta^{\text{TM}} = 1/\cos^2\theta$ plus Luukkonen TM $k_\parallel^2$ dispersion). Grounding vias introduce wire-medium spatial dispersion that can paradoxically *stabilize* TM oblique resonance [@simovski2005; @luukkonen2008], while keeping $p < \lambda_{\min}/(1 + \sin\theta_{\max})$ prevents grating lobes ([[L04]]).
- **No-transmission / single-sheet distinction ([[L06]]):** Adding a solid PEC ground plane closes the transmission port, bypassing the 50% unbacked absorption cap ([[L06]]) if the AMC is intentionally converted into a Salisbury or circuit-analog absorber ([[C44]], [[C46]]).

> [!IMPORTANT] Practical Design Pitfall: Grounded Vias vs. Fabrication Cost
> Omit vias when your goal is strictly **normal-incidence reflectarray / RIS / chessboard RCS reduction** ([[C50]], [@rashid2023]): via-free patches save drilling cost, simplify double-sided PCB etching, and deliver nearly identical $\angle\Gamma(f)$ at $\theta = 0^\circ$. Include vias when mounting **low-profile horizontal antennas or MIMO arrays** ([[C59]]) where suppressing $\text{TM}_0$ surface waves, back-lobe diffraction, and mutual coupling is mandatory [@sievenpiper1999; @yang2003].

## Design Guidelines & Engineering Trade-offs

| Architecture / Topology | Typical $h/\lambda_0$ | $\pm 90^\circ$ FBW | Surface-Wave Bandgap? | Best Application & Key Trade-Off |
| :--- | :--- | :--- | :--- | :--- |
| **Via-free patch AMC** | $0.03\text{–}0.08$ | $15\text{–}35\%$ | No ($\text{TM}_0$ propagates) | Chessboard RCS diffusers ([[C50]]), reflectarrays, low-cost RIS |
| **Sievenpiper mushroom HIS** | $0.04\text{–}0.08$ | $15\text{–}35\%$ | Yes (full TM+TE EBG) | Low-profile dipoles, MIMO decoupling ([[C59]]); requires plated vias |
| **Stacked / dual-band FSS AMC** [@kern2005] | $0.06\text{–}0.12$ | Dual-band or $40\text{–}60\%$ | Optional (with vias) | Multi-band wearable / 5G antennas; thicker stackup & alignment cost |
| **Bare $\lambda_d/4$ grounded slab** | $1/(4\sqrt{\varepsilon_r})$ | $56\%$ ($\varepsilon_r{=}4.4$) | No (thick slab modes) | Simple reference / Salisbury spacer ([[C44]]); bulkier at $<5\;\text{GHz}$ |
| **Active varactor / PIN AMC** | $0.04\text{–}0.10$ | Narrow inst., wide tune | Partial | Steerable RIS ([[C63]]); diode $R_{\text{ser}}$ drops $|\Gamma|$ on thin PCBs |

## Worked Example: Sizing a $10.0\;\text{GHz}$ X-Band AMC (FR-4 vs. Rogers 5880 vs. Bare $\lambda_d/4$ Slab)

Design a $10.0\;\text{GHz}$ ($\lambda_0 = 29.98\;\text{mm}$, $k_0 = 209.59\;\text{rad/m}$, $\eta_0 = 376.73\;\Omega$) square patch AMC of period $p = 6.0\;\text{mm}$ ($0.20\lambda_0$, bounding radius $a = p/\sqrt{2} = 4.24\;\text{mm} \Rightarrow ka = 0.889$, $Q_{\min} = 2.55$ by [[L03]]) on **$h = 1.6\;\text{mm}$** FR-4 ($\varepsilon_r = 4.4$, $\tan\delta = 0.02$) and compare against Rogers RT/duroid 5880 ($\varepsilon_r = 2.2$, $\tan\delta = 0.0009$) and a bare $\lambda_d/4$ FR-4 slab ($h = 3.57\;\text{mm}$).

1. **$h = 1.6\;\text{mm}$ FR-4 ($\varepsilon_r = 4.4$, $\tan\delta = 0.02$, $Q_{\text{abs}} \approx 50$):**
   - Electrical thickness: $k_d h = k_0\sqrt{4.4}\times 1.6\;\text{mm} = 0.703\;\text{rad}$ ($40.3^\circ$), $\eta_d = 179.60\;\Omega$.
   - Exact stub reactance: $X_d = 179.60\tan(0.7034) = \mathbf{+152.32\;\Omega}$ ($L_{d,\text{eff}} = 2.424\;\text{nH}$, vs. thin-slab $\mu_0 h = 2.011\;\text{nH}$).
   - Required patch capacitance: $C_s = 1/(\omega_0 X_d) = \mathbf{0.1045\;\text{pF}}$. Using Luukkonen's formula with $\varepsilon_{\text{eff}} = 2.70$ yields gap **$g = 1.24\;\text{mm}$** (patch width $w = 4.76\;\text{mm}$).
   - Full-dispersion lossy reflection (including stub loss $G_d = 0.028\;\text{mS}$): $|\Gamma(10\;\text{GHz})| = \mathbf{0.979}$ ($-0.18\;\text{dB}$); adding effective gap-capacitor dissipation ($G_c \approx \omega_0 C_s \frac{\varepsilon_r}{\varepsilon_r+1}\tan\delta = 0.107\;\text{mS}$) brings $R_{\text{res}} = 7.41\;\text{k}\Omega$ and $|\Gamma| = \mathbf{0.903}$ ($-0.88\;\text{dB}$).
   - Exact $\pm 90^\circ$ bandwidth: **$8.47\text{–}11.80\;\text{GHz}$ ($\text{FBW} = 33.3\%$)**, matching the thin-slab rule $k_0 h = \mathbf{33.5\%}$!
2. **$h = 1.6\;\text{mm}$ Rogers 5880 ($\varepsilon_r = 2.2$, $\tan\delta = 0.0009$, $Q_{\text{abs}} \approx 1111$):**
   - Stub reactance: $X_d = +137.89\;\Omega$ ($C_s = \mathbf{0.1154\;\text{pF}}$, $\varepsilon_{\text{eff}} = 1.60$, narrower gap **$g = 0.45\;\text{mm}$**).
   - Lossy reflection at $10\;\text{GHz}$: $|\Gamma| = \mathbf{0.9995}$ ($<0.01\;\text{dB}$ stub loss).
   - Exact $\pm 90^\circ$ bandwidth: **$8.46\text{–}11.81\;\text{GHz}$ ($\text{FBW} = 33.5\%$)**—virtually *identical* to FR-4 despite half the $\varepsilon_r$, confirming that **physical thickness $h/\lambda_0$, not permittivity, governs AMC bandwidth!**
3. **Bare $\lambda_d/4$ FR-4 slab ($h = 3.57\;\text{mm}$, no patches) & thin-lossy failure check:**
   - Exact $\pm 90^\circ$ bandwidth rises to **$7.17\text{–}12.83\;\text{GHz}$ ($\text{FBW} = 56.6\%$)**, matching $\frac{2}{\pi}[\pi - 2\arctan(\sqrt{4.4})] = 56.6\%$, while stub loss dips $|\Gamma|$ to $0.936$ ($-0.57\;\text{dB}$).
   - Conversely, shrinking FR-4 to **$h = 0.4\;\text{mm}$** ($X_d = 31.9\;\Omega$, $C_s = 0.50\;\text{pF}$) with a varactor/patch series resistance $R_{\text{ser}} = 3.0\;\Omega$ yields $R_{\text{res}} = X_d^2/R_{\text{ser}} = \mathbf{339.5\;\Omega < 376.7\;\Omega}$, collapsing $\Gamma(10\;\text{GHz})$ to **$-0.052$**—destroying the AMC completely and turning it into an unintended absorber!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship concept article distinguishing AMC vs. EBG/HIS, deriving grounded-stub + Luukkonen parallel-tank ECM, exact $\pm 90^\circ$ fractional bandwidth (`k₀h` thin-slab invariance), bare $\lambda_d/4$ formula, loss-driven AMC→absorber flip threshold, TM/TE surface-wave dispersion, custom two-panel SVG (PEC vs. AMC image currents + mushroom HIS cross-section + exact 5–15 GHz reflection phase curves), verified citations (`yang2003`, `feresidis2005`, `simovski2005`, `kern2005`), and 10 GHz FR-4 vs. Rogers 5880 worked example. |
