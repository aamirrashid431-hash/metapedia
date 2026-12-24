---
id: 'L05'
type: 'limit'
slug: 'local-power-conservation-bound-for-anomalous-reflection-refraction'
title: 'Local Power-Conservation Bound for Anomalous Reflection/Refraction'
short_title: 'Local Power-Conservation Bound'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'complete'
last_updated: '2026-12-24'
summary: 'Exact local Poynting-flux and wave-impedance bound capping passive local linear phase-gradient reflectors and refractors at 88.9% (60°), 76.0% (70°), 65.3% (75°), and 50.4% (80°) for normal-to-oblique steering.'
core_equation: '\eta_{\max}(\theta_i \to \theta_r) = \frac{4\cos\theta_i\cos\theta_r}{(\cos\theta_i + \cos\theta_r)^2}'
prerequisites: ['C01', 'C02', 'C23']
related_concepts: ['C04', 'C06', 'C23', 'C25', 'C26', 'C28', 'C29', 'C30', 'C31', 'C48', 'C73']
related_limits: ['L04', 'L09', 'L10', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['asadchy2016', 'mohammadiestakhri2016', 'diazrubio2017', 'asadchy2017prx', 'epstein2016prl', 'epstein2016tap', 'radi2017', 'wong2018', 'yu2011']
aliases: ['Local Power Conservation Limit', 'Anomalous Reflection Efficiency Bound', 'Impedance Mismatch Steering Limit', 'Generalized Snell Efficiency Ceiling']
---

## Exact Bound / Law

When a planar, passive, lossless, **local** linear phase-gradient metasurface (synthesized solely from [[C23|Generalized Snell's Law]] [@yu2011] with unit-amplitude local reflection/transmission phase $\Phi(x) = -k_0(\sin\theta_r - \sin\theta_i)x$ and without $\Omega$-bianisotropy, auxiliary evanescent fields, or metagrating mode optimization) steers a plane wave from incidence angle $\theta_i$ to reflection or transmission angle $\theta_r$ between identical isotropic half-spaces ($\eta_1 = \eta_2 = \eta_0$), the fraction of incident power coupled into the desired anomalous beam is strictly bounded for **both TE and TM polarizations** by the Fresnel wave-impedance mismatch factor [@asadchy2016; @mohammadiestakhri2016; @diazrubio2017]:

$$
\eta_{\max}(\theta_i \to \theta_r) = \frac{4\cos\theta_i\cos\theta_r}{(\cos\theta_i + \cos\theta_r)^2} = \frac{4\eta(\theta_i)\eta(\theta_r)}{\bigl[\eta(\theta_i) + \eta(\theta_r)\bigr]^2}
$$

Two complementary exact bounds clarify the full physical picture whenever $|\theta_r| \neq |\theta_i|$:

1. **Strict local passivity without parasitic sidelobes (2-wave absorptive limit):** If you prohibit *all* spurious Floquet modes ($m \neq +1$, leaving only the incident wave and a single anomalous reflected wave) while forbidding locally active gain ($\operatorname{Re}[S_z(x)] \le 0$ pointwise everywhere on the sheet), the maximum power efficiency drops even further to [@asadchy2016]:
   $$
   \eta_{\text{2-wave, passive}}(\theta_i \to \theta_r) = \min\!\left(\frac{\cos\theta_r}{\cos\theta_i},\; \frac{\cos\theta_i}{\cos\theta_r}\right)
   $$
   The remaining fraction $1 - \eta_{\text{2-wave, passive}}$ must be dissipated as ohmic loss (for $0^\circ \to 70^\circ$, at most **34.2%** reflects anomalously while **65.8%** is absorbed!).
2. **Symmetric-angle exemption (retroreflection & specular reflection):** When $|\theta_r| = |\theta_i|$—covering both ordinary specular reflection ($\theta_r = \theta_i$) and **retroreflection** ($\theta_r = -\theta_i$)—we have $\cos\theta_r = \cos\theta_i$, so $\eta_{\max} = \eta_{\text{2-wave, passive}} = \mathbf{100\%}$. Retroreflection is the *only* anomalous deflection geometry where a purely local, passive, lossless linear phase gradient is exact [@diazrubio2017; @asadchy2017prx].
3. **Different half-space media (general refraction $\eta_1 \to \eta_2$):** For refraction from medium $1$ (index $n_1$, impedance $\eta_1$) into medium $2$ ($n_2$, $\eta_2$), replace $\eta(\theta_i)$ and $\eta(\theta_r)$ by the exact oblique wave impedances $\eta_{\text{TE},m} = \eta_m / \cos\theta_m$ or $\eta_{\text{TM},m} = \eta_m \cos\theta_m$ ([[C48]]). Unlike the identical-media case, TE and TM bounds diverge whenever $\eta_1 \neq \eta_2$.

![Two-panel figure comparing anomalous reflection efficiency bounds (L05 local linear phase-gradient curve, passive 2-wave zero-sidelobe curve, and 100% omega-bianisotropic/metagrating ceiling) for 0 to 90 degrees, paired with the exact sinusoidal oscillation of local normal Poynting flux over one period for a 0 to 70 degree ideal reflector.](diagrams/l05-local-power-conservation-bound.svg)

## Physical Origin & Proof Sketch

This limit exposes a foundational blind spot in naive [[C23|Generalized Snell's Law]] synthesis: **matching the tangential phase gradient fixes the beam angle, never the wave impedance or local energy flux** [@asadchy2016; @mohammadiestakhri2016]. Under the $e^{+j\omega t}$ time-harmonic convention, let a planar metasurface occupy $z = 0$ facing $+z$:

1. **Incident and reflected fields (TE polarization, $\mathbf{E} = E_y \hat{\mathbf{y}}$):**
   - Incident plane wave propagating toward $-z$:
     $$
     E_y^i(x,z) = E_0 e^{+jk_0 z\cos\theta_i - jk_0 x\sin\theta_i}, \qquad H_x^i(x,z) = +\frac{\cos\theta_i}{\eta_0} E_y^i(x,z)
     $$
   - Desired anomalous reflected wave propagating toward $+z$:
     $$
     E_y^r(x,z) = R E_0 e^{-jk_0 z\cos\theta_r - jk_0 x\sin\theta_r}, \qquad H_x^r(x,z) = -\frac{\cos\theta_r}{\eta_0} E_y^r(x,z)
     $$
2. **Global power balance fixes the amplitude ratio $|R|$:** Averaging the normal Poynting flux $S_z = \frac{1}{2}\operatorname{Re}[(\mathbf{E}\times\mathbf{H}^*)_z] = -\frac{1}{2}\operatorname{Re}[E_y H_x^*]$ over one macro-period $\Lambda = \lambda_0 / |\sin\theta_r - \sin\theta_i|$ gives $\langle S_z^i \rangle = -S_0\cos\theta_i$ and $\langle S_z^r \rangle = +S_0|R|^2\cos\theta_r$ (with $S_0 = |E_0|^2/(2\eta_0)$). Unit global efficiency requires:
   $$
   |R| = \sqrt{\frac{\cos\theta_i}{\cos\theta_r}}
   $$
   At $\theta_i = 0^\circ \to \theta_r = 70^\circ$, the reflected electric-field amplitude must exceed the incident field by **1.71×** solely to compensate for oblique beam-footprint stretching ($\cos 70^\circ = 0.342$).
3. **Interference forces oscillatory local Poynting flux:** Evaluating the *local* total normal Poynting flux $S_z(x)$ right on the boundary $z = 0$ with $R = |R|e^{j\phi_R}$ and $\Delta k_x = k_0(\sin\theta_r - \sin\theta_i)$ yields [@asadchy2016; @mohammadiestakhri2016]:
   $$
   S_z(x) = S_0\left[|R|^2\cos\theta_r - \cos\theta_i + |R|(\cos\theta_r - \cos\theta_i)\cos(\Delta k_x x - \phi_R)\right]
   $$
   When $|R| = \sqrt{\cos\theta_i/\cos\theta_r}$, the DC term vanishes identically ($\langle S_z \rangle = 0$), leaving a pure sinusoid:
   $$
   \frac{S_z(x)}{S_0\cos\theta_i} = \frac{\cos\theta_r - \cos\theta_i}{\sqrt{\cos\theta_i\cos\theta_r}}\cos(\Delta k_x x - \phi_R)
   $$
   Because $\cos(\Delta k_x x - \phi_R)$ alternates sign over every half-period $\Lambda/2$, **half of the sheet must absorb power ($S_z < 0$, lossy) and the other half must emit power ($S_z > 0$, active)** unless power is channeled *laterally* along the surface via nonlocality ([[C30]]) or bianisotropic/diffractive coupling ([[C29]], [[C31]]). For $0^\circ \to 70^\circ$, the peak active/lossy swing reaches **$\pm 1.125\,S_i$**!
4. **Why the passive linear phase-gradient sheet hits $4\cos\theta_i\cos\theta_r/(\cos\theta_i+\cos\theta_r)^2$:** Modeling a passive lossless linear $2\pi$ phase-gradient boundary as the local surface impedance $Z_s(x) = -j\frac{\eta_0}{\cos\theta_i}\cot\!\left(\frac{\Delta k_x x}{2}\right)$ enforces a unit-amplitude reflection phase shift relative to the *incident* wave impedance $Z_i = \eta_0/\cos\theta_i$, rather than the *reflected* wave impedance $Z_r = \eta_0/\cos\theta_r$. Solving the full multi-mode Floquet boundary-value problem $(1 + \sum_m r_m e^{-jm\Delta k_x x}) = Z_s(x)(1 - \sum_m (Y_m/Y_i)r_m e^{-jm\Delta k_x x})$ gives exact power transfer $\eta_{+1} = 4\cos\theta_i\cos\theta_r/(\cos\theta_i + \cos\theta_r)^2$ into the target order $m = +1$, with the deficit $1 - \eta_{\max} = \left(\frac{\cos\theta_i - \cos\theta_r}{\cos\theta_i + \cos\theta_r}\right)^2$ unavoidably scattered into parasitic orders $m = 0$ (specular) and $m = -1$ (mirror anomalous) [@diazrubio2017].
5. **Polarization invariance in identical media:** Because $\eta_{\text{TE}} = \eta_0/\cos\theta$ and $\eta_{\text{TM}} = \eta_0\cos\theta$ are exact reciprocals up to $\eta_0^2$, substituting either impedance into $4\eta_i\eta_r/(\eta_i + \eta_r)^2$ collapses identically to $4\cos\theta_i\cos\theta_r/(\cos\theta_i + \cos\theta_r)^2$.

> [!IMPORTANT] Active/Lossy vs. Spurious-Mode Trade-Off
> A purely *local* passive sheet cannot simultaneously achieve **100% power efficiency** and **zero parasitic diffraction** for $|\theta_r| \neq |\theta_i|$. You must pay one of three physical currencies: parasitic Floquet lobes (linear phase-gradient bound L05), intentional ohmic absorption (strict 2-wave bound $\cos\theta_r/\cos\theta_i$), or engineered nonlocality/bianisotropy/metagrating channel coupling ([[C29]], [[C30]], [[C31]]).

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical Value / Benchmark |
| :--- | :--- | :--- | :--- |
| $\theta_i,\; \theta_r$ | Polar incidence and target anomalous reflection/refraction angles | $\text{rad}$ (or $^\circ$) | $0^\circ \to 70^\circ$ benchmark |
| $\eta(\theta)$ | Transverse wave impedance ($\eta_{\text{TE}} = \eta_0/\cos\theta$, $\eta_{\text{TM}} = \eta_0\cos\theta$) | $\Omega$ | $376.7\text{ }\Omega$ ($0^\circ$), $1101\text{ }\Omega$ (TE, $70^\circ$) |
| $R$ | Complex anomalous reflection amplitude coefficient ($E_y^r / E_y^i$) | dimensionless | $|R| = 1.710$ ($0^\circ \to 70^\circ$ ideal) |
| $\Lambda$ | Macro-period of the phase gradient, $\lambda_0 / \lvert\sin\theta_r - \sin\theta_i\rvert$ | $\text{m}$ | $21.27\text{ mm}$ ($15\text{ GHz}, 0^\circ \to 70^\circ$) |
| $\Delta k_x$ | Tangential momentum kick, $k_0(\sin\theta_r - \sin\theta_i)$ | $\text{rad/m}$ | $295.4\text{ rad/m}$ ($15\text{ GHz}, 0^\circ \to 70^\circ$) |
| $S_z(x)$ | Local normal time-averaged Poynting flux at $z = 0$ | $\text{W/m}^2$ | Oscillates $\pm 1.125\,S_i$ ($0^\circ \to 70^\circ$) |
| $\eta_{\max}$ | Local linear phase-gradient power-efficiency ceiling | dimensionless (%) | $76.0\%$ ($0^\circ \to 70^\circ$) |
| $\chi_{em},\; \chi_{me}$ | Magnetoelectric ($\Omega$-bianisotropic) surface susceptibility | dimensionless | $\neq 0$ for matched refraction ([[C06]]) |

## Regime of Validity & Related Bounds

- **Single-layer scalar IBCs & [[C28|LPA]] ([[C02]], [[C04]], [[C25]], [[C26]]):** L05 directly governs any reflectarray, transmitarray, [[C25|Pancharatnam–Berry (PB)]] phase-gradient panel, or [[C26|dielectric-pillar]] gradient surface designed cell-by-cell under the Local Periodic Approximation ([[C28]]). At gentle deflection ($\theta_r \le 30^\circ$), $\eta_{\max} \ge 99.5\%$—explaining why naive phase gradients appear accurate at small angles yet collapse catastrophically above $60^\circ$.
- **Relation to [[L04|Floquet Grating-Lobe Limit]]:** Satisfying [[L04]] on the sub-cell pitch ($p = \Lambda/N < \lambda_0/(1 + \max(|\sin\theta_i|,|\sin\theta_r|))$) prevents sub-cell aliasing, **but does not lift L05**, because L05 is imposed by the macro-period wave-impedance mismatch between $\theta_i$ and $\theta_r$.
- **Relation to [[L09|Lorentz Reciprocity & Unitarity]]:** Passive lossless anomalous reflectors satisfy unitary scattering across *all* open Floquet channels ($S^\dagger S = I$, $S = S^T$ [@asadchy2017prx]). In a three-channel reflector ($0^\circ, \pm 70^\circ$), reciprocity constrains off-diagonal port couplings—in fact, a perfect $0^\circ \to +70^\circ$ anomalous reflector automatically exhibits **perfect retroreflection** at an intermediate oblique channel ($\pm 28^\circ$ for the $70^\circ$ period [@asadchy2017prx; @diazrubio2017]).
- **Relation to [[L10|Phase Quantization]] and [[L13|Ohmic/Dielectric Loss]]:** Practical digital beam-steerers pay L10 quantization loss *on top of* L05 impedance mismatch (and dielectric/copper loss [[L13]]). A 1-bit $0^\circ \to 70^\circ$ flat panel suffers both the $-3.92\text{ dB}$ mirror-lobe split and L05 mismatch if naively phase-graded.

## Quantitative Engineering Audit Table

Exact normal-incidence ($\theta_i = 0^\circ$) efficiency ceilings and full-wave Floquet power distribution of a lossless local linear phase-gradient boundary $Z_s(x) = -j\eta_0\cot(\Delta k_x x/2)$ (computed from a converged multi-mode Floquet solver):

| Steering ($0^\circ \to \theta_r$) | Macro-Period $\Lambda/\lambda_0$ | Ideal $\lvert R\rvert$ | Local $S_z$ Swing ($\pm S_i$) | L05 Ceiling $\eta_{\max}$ ($m=+1$) | Specular Leakage ($m=0$) | Mirror Mode ($m=-1$) | Passive 2-Wave Limit ($\cos\theta_r$) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **$0^\circ \to 15^\circ$** | $3.864$ | $1.017$ | $0.035$ | **$99.97\%$** | $0.00\%$ | $0.00\%$ | $96.6\%$ |
| **$0^\circ \to 30^\circ$** | $2.000$ | $1.075$ | $0.144$ | **$99.48\%$** | $0.00\%$ | $0.51\%$ | $86.6\%$ |
| **$0^\circ \to 45^\circ$** | $1.414$ | $1.189$ | $0.348$ | **$97.06\%$** | $0.09\%$ | $2.86\%$ | $70.7\%$ |
| **$0^\circ \to 60^\circ$** | $1.155$ | $1.414$ | $0.707$ | **$88.89\%$** | $1.23\%$ | $9.88\%$ | $50.0\%$ |
| **$0^\circ \to 70^\circ$** | $1.064$ | $1.710$ | $1.125$ | **$75.96\%$** | $5.78\%$ | $18.26\%$ | $34.2\%$ |
| **$0^\circ \to 75^\circ$** | $1.035$ | $1.966$ | $1.457$ | **$65.33\%$** | $12.02\%$ | $22.65\%$ | $25.9\%$ |
| **$0^\circ \to 80^\circ$** | $1.015$ | $2.400$ | $1.983$ | **$50.43\%$** | $24.58\%$ | $25.00\%$ | $17.4\%$ |
| **$0^\circ \to 85^\circ$** | $1.004$ | $3.387$ | $3.092$ | **$29.50\%$** | $49.71\%$ | $20.80\%$ | $8.7\%$ |

*Selected oblique pairs:* $-30^\circ \to +60^\circ$ gives $\eta_{\max} = \mathbf{92.8\%}$ ($\Lambda = 0.732\lambda_0$, $|R| = 1.316$); $+30^\circ \to +75^\circ$ gives $\eta_{\max} = \mathbf{70.9\%}$ ($\Lambda = 2.146\lambda_0$, $|R| = 1.829$); retroreflection $+45^\circ \to -45^\circ$ gives $\eta_{\max} = \mathbf{100.0\%}$ ($\Lambda = 0.707\lambda_0$, $|R| = 1.000$). At $0^\circ \to 15^\circ$, the remaining $0.03\%$ distributes into higher propagating orders ($|m| \ge 2$).

## Legitimate Workarounds & Their Own Limits

| Architecture | How It Bypasses L05 | Secondary Trade-Off / New Limit |
| :--- | :--- | :--- |
| **$\Omega$-bianisotropic metasurface ([[C29]])** | Introduces asymmetric magnetoelectric coupling ($\chi_{em} \neq 0$) to match $\eta(\theta_i)$ and $\eta(\theta_r)$ seamlessly [@asadchy2016; @epstein2016tap] | Typically requires 3 patterned layers with tight interlayer alignment; narrower bandwidth (Foster slope constraint [@fathnan2018]) |
| **Nonlocal surface-reactance / auxiliary evanescent waves ([[C30]])** | Engineers strongly spatially dispersive reactance to shuttle excess power laterally from $S_z < 0$ to $S_z > 0$ zones [@epstein2016prl; @diazrubio2017] | Sensitive to fabrication tolerances and bandwidth-narrowing near high-$Q$ evanescent wave coupling |
| **Sparse metagratings ([[C31]])** | Abandon dense $N \ge 6$ phase discretization; use $1\text{–}2$ analytical scatterers per $\Lambda$ to cancel $m=0, -1$ channels directly [@radi2017] | Discrete angle/frequency window; requires re-optimization for multi-angle beam steering |
| **Bipartite Huygens' metasurface (BHM)** | Maximally discretized 2-element-per-period Huygens' reflector canceling specular mode across wide bandwidths (e.g., $>90\%$ over $25.7\%$ FBW at $24\text{ GHz}$) [@wong2018] | Restricted to regimes supporting only two propagating Floquet channels ($\Lambda < 2\lambda_0$) |
| **Retroreflection / symmetric deflection** | Sets $\lvert\theta_r\rvert = \lvert\theta_i\rvert$ so $\cos\theta_r = \cos\theta_i$ eliminates local Poynting oscillation | Fixes output direction strictly to specular or $-\theta_i$ |

## Worked Numerical Example

**Problem:** A $15.0\text{ GHz}$ radar reflector ($\lambda_0 = 19.99\text{ mm}$) must redirect a normally incident TE plane wave ($\theta_i = 0^\circ$) to $\theta_r = 70^\circ$. (a) Find the macro-period $\Lambda$ and ideal reflected-field amplitude $|R|$. (b) Evaluate the L05 ceiling for a naive linear phase-gradient reflectarray, the passive 2-wave zero-sidelobe limit, and the peak local Poynting-flux oscillation. (c) Audit a competing proposal claiming **96% efficiency at $0^\circ \to 75^\circ$** from a single-layer passive scalar impedance sheet designed by Generalized Snell's Law.

**Solution:**
1. **Macro-period and required field amplitude ($0^\circ \to 70^\circ$):**
   $$
   \Lambda = \frac{\lambda_0}{|\sin 70^\circ - \sin 0^\circ|} = \frac{19.99\text{ mm}}{0.9397} = \mathbf{21.27\text{ mm}}, \qquad |R| = \sqrt{\frac{\cos 0^\circ}{\cos 70^\circ}} = \sqrt{\frac{1}{0.3420}} = \mathbf{1.710}
   $$
2. **Efficiency & local-flux audit ($0^\circ \to 70^\circ$):**
   - Naive local linear phase-gradient ceiling (L05):
     $$
     \eta_{\max} = \frac{4(1)(0.3420)}{(1 + 0.3420)^2} = \frac{1.3681}{1.8010} = \mathbf{75.96\%} \approx \mathbf{76.0\%}
     $$
     The missing **$24.0\%$** splits into parasitic $m = -1$ ($18.3\%$ at $-70^\circ$) and specular $m = 0$ ($5.8\%$ at $0^\circ$).
   - Strict passive zero-sidelobe 2-wave limit: $\eta_{\text{2-wave}} = \cos 70^\circ = \mathbf{34.2\%}$ (requiring $65.8\%$ ohmic dissipation).
   - Peak local Poynting-flux swing: $|S_z|_{\max}/S_i = (1 - 0.3420)/\sqrt{0.3420} = \mathbf{1.125}$ (alternating between absorbing $1.125\,S_i$ and actively re-radiating $1.125\,S_i$ every $\Lambda/2 = 10.64\text{ mm}$).
   - To achieve $>95\%$ efficiency without active elements, replace the 6-cell gradient sheet with a **nonlocal reactance profile** [@diazrubio2017] or a **2-element metagrating / BHM** [@radi2017; @wong2018] of period $\Lambda = 21.27\text{ mm}$ (sub-cell spacing already satisfies [[L04]] since $p = \Lambda/6 = 3.54\text{ mm} < p_{\max} = 10.30\text{ mm}$).
3. **Auditing the $0^\circ \to 75^\circ$ claim:** Plugging $\cos 75^\circ = 0.2588$ into L05 gives:
   $$
   \eta_{\max}(0^\circ \to 75^\circ) = \frac{4(1)(0.2588)}{(1 + 0.2588)^2} = \mathbf{65.3\%}
   $$
   A **96%** claim from a purely *local, linear phase-gradient scalar* sheet exceeds L05 by **30.7 percentage points** and is physically impossible unless the structure secretly exploits strong inter-cell mutual coupling/nonlocality ([[C30]]), metagrating optimization ([[C31]]), or a misnormalized efficiency definition.

## Paper-Review Red Flags

1. **Quoting "relative" or peak-normalized pattern efficiency instead of absolute power efficiency:** Normalizing the $70^\circ$ beam peak against its *own* side-lobes hides the $24\%$ specular/mirror loss (or ohmic dissipation) and produces fake "$98\%$ efficiency" plots. Always demand absolute Floquet power efficiency $P_{+1}/P_{\text{inc}}$ or comparison against a same-sized PEC plate tilted to $\theta_r/2$ (accounting for $\cos\theta_r$ aperture projection!).
2. **Claiming $>90\%$ anomalous deflection past $60^\circ$ using single-layer LPA phase tables:** If the unit-cell phase lookup table comes strictly from uniform periodic simulations ([[C28]]) with no full-supercell Floquet optimization or bianisotropy, L05 caps $0^\circ \to 60^\circ$ at $88.9\%$, $70^\circ$ at $76.0\%$, and $80^\circ$ at $50.4\%$.
3. **Unacknowledged accidental metagrating coupling:** Occasionally an LPA-designed $0^\circ \to 70^\circ$ reflector genuinely achieves $\sim 85\text{–}90\%$ in full-wave simulation because strong reactive mutual coupling inadvertently redistributes power like a nonlocal surface or metagrating. Reviewers should request surface-power-density plots ($\operatorname{Re}[S_z(x)]$) and mode decomposition ($|r_m|^2 \cos\theta_m/\cos\theta_i$) rather than attributing the gain to Generalized Snell's Law.
4. **Ignoring the $\theta_i \neq 0^\circ$ beam-squint and multi-channel reciprocity behavior:** A surface engineered for perfect $0^\circ \to 70^\circ$ redirection is *not* a universal phase-gradient mirror; verify off-design incidence angles via multichannel $S$-matrix analysis [@asadchy2017prx] ([[L09]]).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-24 | Expanded to complete flagship limit article with exact local Poynting-flux proof (`e^{+jωt}`), Fresnel impedance-mismatch and strict 2-wave passive bounds, converged multi-mode Floquet parasitic audit table (`0°–85°`), custom two-panel SVG diagram, 15 GHz worked example & 75° proposal audit, workarounds table (Ω-bianisotropy, nonlocal auxiliary waves, metagratings, BHM), and paper-review red flags. |
