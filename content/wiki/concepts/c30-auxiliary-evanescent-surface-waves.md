---
id: 'C30'
type: 'concept'
slug: 'auxiliary-evanescent-surface-waves'
title: 'Auxiliary Evanescent Surface Waves'
short_title: 'Auxiliary Evanescent Surface Waves'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Advanced'
bloom_level: 'C5'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Synthesizes non-radiating high-k∥ evanescent surface waves strictly inside the near field to shuttle power laterally along a sheet—enabling strictly passive, lossless, reciprocal, and even non-bianisotropic metasurfaces to achieve 100% power efficiency without local gain or loss.'
core_equation: '\operatorname{Re}\!\left[S_z^{\text{PW}}(x) + S_z^{\text{aux}}(x)\right] = 0 \;\;(\forall x), \qquad k_{x,\text{aux}} > k_0 \;\implies\; \alpha_z = \sqrt{k_{x,\text{aux}}^2 - k_0^2}'
prerequisites: ['C04', 'C05', 'C29']
related_concepts: ['C06', 'C08', 'C18', 'C28', 'C31', 'C77']
related_limits: ['L04', 'L05', 'L07', 'L08', 'L09']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['epstein2016prl', 'diazrubio2017', 'kwon2018sw', 'epstein2016tap', 'asadchy2016', 'asadchy2017prx', 'mohammadiestakhri2016', 'wong2018', 'radi2017', 'diazrubio2021']
aliases: ['Auxiliary Surface Waves', 'Evanescent Power Channeling', 'Nonlocal Power Redistribution', 'Custom Surface Wave Synthesis', 'Power-Conserving Auxiliary Fields']
---

## Lead Definition

**Auxiliary evanescent surface waves (SWs)** are deliberately synthesized, non-radiating electromagnetic modes with supercritical tangential wavevector ($|k_x| > k_0$, decaying exponentially as $e^{-\alpha_z |z|}$ away from the sheet) superposed onto the target propagating fields *exclusively in the near field* so that **local normal Poynting power balances pointwise everywhere along the metasurface** [@epstein2016prl; @diazrubio2017; @kwon2018sw]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

As established in [[C29]] and [[L05]], enforcing $100\%$ anomalous reflection or reflectionless beam splitting between interfering propagating waves forces the *local* sheet impedance $Z_s(x)$ to alternate between **active gain ($\operatorname{Re} Z_s < 0$)** and **dissipation ($\operatorname{Re} Z_s > 0$)**—even though total power is globally conserved! Introducing auxiliary evanescent surface waves resolves this paradox completely: they act as an **invisible reactive waveguide** inside the metasurface's near zone, absorbing surplus power from the "lossy" patches, shuttling it **laterally along $x$**, and re-radiating it out of the "gain" patches—enabling **strictly passive, lossless, reciprocal, and even *non-bianisotropic* surfaces** to reach unitary $100\%$ efficiency without disturbing the far field [@epstein2016prl; @kwon2018sw].

## Physical Intuition & Mechanism

Think of a steep anomalous reflector ($0^\circ \to 70^\circ$) like a wide solar panel feeding a narrower, brighter spotlight tilted sideways. Even when total incoming watts equal total outgoing watts across one supercell period $\Lambda$, the **standing-wave interference pattern** between $\mathbf{E}_i$ and $\mathbf{E}_r$ creates alternating stripes along $x$:

- **"Absorbing" stripes ($S_{\text{in}}^{\text{PW}}(x) > 0$):** More power enters the sheet from the air than leaves—demanding resistive loss in any purely local model.
- **"Emitting" stripes ($S_{\text{in}}^{\text{PW}}(x) < 0$):** More power exits the sheet into the $70^\circ$ beam than arrives—demanding active amplifiers in any purely local model.

Because a local sheet cannot communicate sideways from stripe to stripe, it hits the [[L05]] efficiency ceiling ($76.0\%$ at $70^\circ$, $50.4\%$ at $80^\circ$). **Auxiliary evanescent surface waves supply the missing lateral energy highway** [@epstein2016prl; @diazrubio2017]:

1. In an **absorbing** zone, the metasurface scatters surplus propagating-wave (PW) power into a **growing evanescent surface wave** bound tightly to $z = 0$ ($|z| \lesssim \lambda_0/2$).
2. Along intermediate regions, that SW glides losslessly sideways along $x$ with constant net power flow $P_x^{\text{sw}}$.
3. In an **emitting** zone, the SW **decays** as it leaks back out into the exact desired propagating wavefront—keeping total normal power strictly zero ($\operatorname{Re}[S_z^{\text{tot}}(x)] \equiv 0$) at *every* coordinate $x$ so that $Z_s(x) = j X_s(x)$ is **purely reactive everywhere**!

Because every auxiliary harmonic obeys $|k_{x,\text{aux}}| > k_0$, its fields decay as $e^{-\alpha_z z}$ and vanish below $1\%$ within roughly half a wavelength—leaving the **far-field pattern mathematically pristine** [@epstein2016prl; @kwon2018sw].

![Two-panel schematic and exact power-shuttle profile for Auxiliary Evanescent Surface Waves (C30). Left: cross-section of a purely reactive impenetrable reflector (Z_s = jX_s over PEC ground plane) redirecting 0° to 70° with zero gain and zero loss by shuttling surplus power laterally from Absorb (S_in > 0) to Emit (S_in < 0) zones via bound evanescent SWs (e^(−α_z z)) that decay below 1% before reaching the far field (z > 0.5 λ₀). Right: exact spatial profile across one supercell period x/Λ from 0 to 1 for 0° → 70° TE reflection at 10 GHz (Λ = 31.90 mm), plotting oscillating normal propagating flux S_in^PW(x)/S_inc = 1.125 cos(2πx/Λ) (solid crimson, showing +2459 Ω lossy peak and −169 Ω gain trough) alongside the required orthogonal TM lateral surface-wave power 5× P_x^sw(x)/(S_inc Λ) (dashed navy, peaking at 17.9% of one supercell's incident power).](diagrams/c30-auxiliary-evanescent-surface-waves.svg)

## Mathematical Formulation

### 1. Exact Local Power Imbalance for Anomalous TE Reflection ($e^{+j\omega t}$)

Consider a TE-polarized plane wave ($\mathbf{E} = E_y \hat{y}$) incident normally ($\theta_i = 0^\circ$) onto an impenetrable metasurface at $z = 0$ and reflecting perfectly into $\theta_r$ with power-conserving amplitude ratio $r = 1/\sqrt{\cos\theta_r}$ ([[C29]], [[L05]]). Defining $k_x = k_0\sin\theta_r$, $k_{z,r} = k_0\cos\theta_r$, $\Lambda = 2\pi/k_x = \lambda_0/\sin\theta_r$, and $\phi(x) = k_x x$:

$$
E_y^{\text{PW}}(x, 0) \;=\; E_0\!\left(1 + r\,e^{-j\phi(x)}\right), \qquad
H_x^{\text{PW}}(x, 0) \;=\; \frac{E_0}{\eta_0}\!\left(1 - r\cos\theta_r\,e^{-j\phi(x)}\right)
$$

(Check Poynting direction under $e^{+j\omega t}$: incident wave $e^{+jk_0 z}$ gives $\mathbf{E}_i \times \mathbf{H}_i^* = \hat{y}\times\hat{x} = -\hat{z}$, propagating *down* into $z=0$; reflected wave $e^{-jk_x x - jk_{z,r} z}$ yields $\mathbf{E}_r \times \mathbf{H}_r^* \cdot \hat{z} = +r^2\cos\theta_r = +1$!) The exact net downward power density entering the sheet is:

$$
S_{\text{in}}^{\text{PW}}(x) \;=\; \frac{1}{2}\operatorname{Re}\!\left[E_y^{\text{PW}}(x,0)\,H_x^{\text{PW}*}(x,0)\right]
\;=\; S_{\text{inc}}\,r\,(1 - \cos\theta_r)\,\cos\!\left(\frac{2\pi x}{\Lambda}\right)
$$

where $S_{\text{inc}} = |E_0|^2/(2\eta_0)$ and the DC term $(1 - r^2\cos\theta_r) = 0$ vanishes identically! Thus the sheet requires zero *net* power ($\int_0^\Lambda S_{\text{in}}^{\text{PW}}\,dx = 0$) yet oscillates wildly with peak amplitude $\pm S_{\text{inc}}\,\frac{1 - \cos\theta_r}{\sqrt{\cos\theta_r}}$—forcing $\operatorname{Re}[Z_s(x)] < 0$ across half of every period!

### 2. Two Auxiliary Evanescent Surface-Wave Closure Strategies

1. **Co-polarized evanescent Floquet spectrum (Epstein & Eleftheriades [@epstein2016prl]; Díaz-Rubio *et al.* [@diazrubio2017]):** Add a finite sum of non-radiating higher-order Floquet harmonics ($|n\sin\theta_r| > 1$, so for $\theta_r > 30^\circ$ every $|n| \ge 2$ is strictly evanescent!):
   $$
   E_y^{\text{aux}}(x, z) \;=\; \sum_{|n k_x| > k_0} A_n\,e^{-j n k_x x - \alpha_n z}, \qquad \alpha_n \;=\; \sqrt{(n k_x)^2 - k_0^2}
   $$
   with vertical $1/e$ decay length $\ell_n = 1/\alpha_n = \frac{\lambda_0}{2\pi\sqrt{n^2\sin^2\theta_r - 1}}$ (falling to $1\%$ at height $z_{1\%} = \ln(100)\,\ell_n \approx 4.605\,\ell_n$). The complex weights $\{A_n\}$ are numerically optimized so that $\operatorname{Re}[E_y^{\text{tot}}(x)\,H_x^{\text{tot}*}(x)] \approx 0\;\forall x$, yielding a strictly **passive, lossless, reactive** profile $Z_s(x) = j X_s(x) = E_y^{\text{tot}}/H_x^{\text{tot}}$ (or passive non-bianisotropic [[C04|GSTC]] sheet in transmission [@epstein2016prl]).

2. **Orthogonally polarized custom surface wave (Kwon & Tretyakov [@kwon2018sw]):** Adding an auxiliary **TM** surface wave ($E_x^{\text{sw}}, H_y^{\text{sw}}$) to a **TE** propagating wave pair eliminates cross-interference between PW and SW normal fluxes completely! Exact pointwise power conservation simplifies directly to an ordinary differential equation linking the SW's lateral power density $P_x^{\text{sw}}(x) = \int_0^\infty \frac{1}{2}\operatorname{Re}(-E_z^{\text{sw}} H_y^{\text{sw}*})\,dz$ to $S_{\text{in}}^{\text{PW}}(x)$:
   $$
   \frac{d P_x^{\text{sw}}(x)}{dx} \;=\; S_{\text{in}}^{\text{PW}}(x) \quad \Longrightarrow \quad
   P_x^{\text{sw}}(x) \;=\; P_0 \;+\; S_{\text{inc}}\Lambda\,\frac{1 - \cos\theta_r}{2\pi\sqrt{\cos\theta_r}}\,\sin\!\left(\frac{2\pi x}{\Lambda}\right)
   $$
   Here the integration constant $P_0 \ge \max |P_x^{\text{sw}} - P_0|$ sets the baseline unidirectional guiding power (making $P_x^{\text{sw}}(x) \ge 0$ everywhere), and the coupling between TE propagating fields and the TM surface wave is realized via a **purely reactive anisotropic impedance tensor** $\bar{\bar{X}}_s(x)$ printed on a grounded dielectric slab [@kwon2018sw]!

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $S_{\text{in}}^{\text{PW}}(x)$ | Local net PW flux into sheet | $\text{W/m}^2$ | Zero period average, swings $\pm S_{\text{inc}}(1-\cos\theta_r)/\sqrt{\cos\theta_r}$ |
| $\alpha_n$ | Evanescent decay constant | $\text{Np/m}$ | $\sqrt{(n k_x)^2 - k_0^2}$ for $|n k_x| > k_0$; controls near-field depth |
| $\ell_n = 1/\alpha_n$ | $1/e$ near-field decay length | $\text{m}$ | Clearance needed before placing radomes/sensors ($z \gtrsim 4.6\,\ell_n$) |
| $P_x^{\text{sw}}(x)$ | Lateral SW power flow per width | $\text{W/m}$ | Integrates $S_{\text{in}}^{\text{PW}}(x)$ laterally along the metasurface |
| $Z_s(x) = jX_s(x)$ | Purely reactive sheet impedance | $\Omega$ | Strictly lossless & passive everywhere once SW closure holds |

## Regime of Validity & Physical Limits

- **Reactive energy storage & bandwidth penalty ([[L03]], [[L07]]):** High-$k_x$ auxiliary waves trap substantial reactive energy in the near field, raising effective $Q$ and narrowing operational bandwidth compared to gentle-gradient reflectors (typically $3\text{–}10\%$ fractional BW at $70^\circ\text{–}80^\circ$ vs. $>20\%$ at $30^\circ$).
- **Ohmic & dielectric loss amplification ([[L13]]):** Large circulating surface-wave currents amplify resistive loss ($P_{\text{loss}} \propto \int R_s |\mathbf{J}_s|^2\,dx$), so excessive SW amplitude ($P_0 \gg S_{\text{inc}}\Lambda$) degrades realized efficiency! Optimization routines therefore **minimize the auxiliary-wave energy norm** $\sum |A_n|^2$ alongside power-mismatch error [@epstein2016prl; @diazrubio2017].
- **Breakdown of LPA & strong nonlocality ([[C28]], [[C08]]):** By construction, auxiliary SW synthesis relies on **strong inter-cell coupling ([[C08]])**—naive periodic unit-cell lookup tables ([[C28]]) fail severely! Practical synthesis uses ultra-fine sampling ($p \le \lambda_0/8$–$\lambda_0/12$), metallic baffles between cells (for TM), or full-wave integral-equation/MoM optimization ([[C77]]) [@diazrubio2021; @wong2018].
- **Near-field clearance & finite-aperture edges ([[L08]]):** Placing a dielectric radome, sensor, or support bracket within $\sim 0.3\text{–}0.5\lambda_0$ detunes the auxiliary SWs and drops efficiency abruptly. At finite array edges, unlaunched SWs scatter into parasitic edge diffraction unless smoothly tapered [@kwon2018sw].
- **Reciprocity preserved ([[L09]]):** Auxiliary SW metasurfaces are fully LTI and **strictly reciprocal**—reversing illumination redirects power along the time-reversed SW path.

## Design Guidelines & Engineering Trade-offs

| Synthesis Strategy | Mode / Polarization | Efficiency Ceiling | Fabrication Complexity | Primary Strength / Weakness |
| :--- | :--- | :---: | :---: | :--- |
| **Local $\Omega$-bianisotropic** ([[C29]]) [@epstein2016tap] | Refraction only (TE/TM) | **$100\%$** | 3-layer asymmetric PCB | Clean transmission; cannot alone fix reflection |
| **Co-pol aux. SWs** [@epstein2016prl; @diazrubio2017] | Refl. or Trans. (same pol.) | **$100\%$** | Fine cells ($\lambda/10$) or multi-layer | Eliminates gain/loss; high sensitivity to Cu loss |
| **Orthogonal TM/TE custom SW** [@kwon2018sw] | Reflection (arbitrary beams!) | **$100\%$** | 1-layer anisotropic grounded PCB | Decouples SW/PW cleanly; narrow BW, needs edge taper |
| **Sparse metagrating** ([[C31]]) [@radi2017] | Discrete Floquet orders | **$100\%$** | Coarse 1–2 elements per $\Lambda$ | Highest realized RF eff. ($94\text{–}99\%$); fixed discrete angles |

## Worked Example: $10\;\text{GHz}$ $0^\circ \to 70^\circ$ TE Anomalous Reflector Power Shuttle

Consider the exact $10.0\;\text{GHz}$ ($\lambda_0 = 29.98\;\text{mm}$) $0^\circ \to 70^\circ$ TE anomalous reflector ($\cos 70^\circ = 0.3420$, $\sin 70^\circ = 0.9397$, $\Lambda = \lambda_0/\sin 70^\circ = \mathbf{31.90\;\text{mm}}$, $r = 1/\sqrt{\cos 70^\circ} = \mathbf{1.7099}$):

1. **Exact normal Poynting swing (matching [[C29]]):**
   $$S_{\text{in}}^{\text{PW}}(x) \;=\; S_{\text{inc}}\,(1.7099)(1 - 0.3420)\cos\!\left(\frac{2\pi x}{\Lambda}\right) \;=\; \mathbf{+1.1251\,S_{\text{inc}}\cos\!\left(\frac{2\pi x}{\Lambda}\right)}$$
   At $x = 0$ ($\phi = 0^\circ$), $S_{\text{in}} = +1.125\,S_{\text{inc}}$ ($\operatorname{Re} Z_s = +2459.0\;\Omega$); at $x = \Lambda/4$ ($\phi = 90^\circ$), $S_{\text{in}} = 0$ ($Z_s = -j\,644.2\;\Omega$); at $x = \Lambda/2$ ($\phi = 180^\circ$), $S_{\text{in}} = -1.125\,S_{\text{inc}}$ (impossible local gain $\operatorname{Re} Z_s = -168.8\;\Omega$!).
2. **Required lateral orthogonal-SW power flow:**
   Integrating $S_{\text{in}}^{\text{PW}}(x)$ gives the sinusoidal power exchange envelope:
   $$P_x^{\text{sw}}(x) - P_0 \;=\; \frac{1.1251}{2\pi}\,S_{\text{inc}}\Lambda\,\sin\!\left(\frac{2\pi x}{\Lambda}\right) \;=\; \mathbf{0.1791\,S_{\text{inc}}\Lambda\,\sin\!\left(\frac{2\pi x}{\Lambda}\right)}$$
   At least **$17.9\%$** of the total power illuminating one $31.90\;\text{mm}$ supercell must travel laterally sideways inside the near field from the absorbing half ($x \in [-\Lambda/4, +\Lambda/4]$) to the emitting half ($x \in [\Lambda/4, 3\Lambda/4]$)!
3. **Near-field vertical confinement (evanescent orders $|m| = 2, 3$):**
   - For $|m| = 2$ ($k_x/k_0 = 1.879$): $\alpha_2/k_0 = \sqrt{1.879^2 - 1} = \mathbf{1.591}$, giving $1/e$ decay length $\ell_2 = \mathbf{3.00\;\text{mm}}$ ($0.100\,\lambda_0$) and $1\%$ clearance height $z_{1\%} = 4.605\,\ell_2 = \mathbf{13.81\;\text{mm}}$ ($0.461\,\lambda_0$).
   - For $|m| = 3$ ($k_x/k_0 = 2.819$): $\alpha_3/k_0 = \mathbf{2.636}$, giving $\ell_3 = \mathbf{1.81\;\text{mm}}$ ($0.060\,\lambda_0$) and $z_{1\%} = \mathbf{8.34\;\text{mm}}$ ($0.278\,\lambda_0$).
   **Practical clearance rule:** keep protective radomes or probes at least **$14\text{–}15\;\text{mm}$ ($\ge 0.5\lambda_0$)** away from this $10\;\text{GHz}$ reflector so the auxiliary surface-wave channel remains unperturbed!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article deriving exact $S_{\text{in}}^{\text{PW}}(x)$ power imbalance and both co-polarized evanescent Floquet and orthogonal-TM custom SW closure laws under $e^{+j\omega t}$, adding custom two-panel SVG schematic, verified citations (`epstein2016prl`, `diazrubio2017`, `kwon2018sw`, `epstein2016tap`, `asadchy2016`, `asadchy2017prx`, `mohammadiestakhri2016`, `wong2018`, `radi2017`, `diazrubio2021`), and 10 GHz $0^\circ \to 70^\circ$ worked example. |
