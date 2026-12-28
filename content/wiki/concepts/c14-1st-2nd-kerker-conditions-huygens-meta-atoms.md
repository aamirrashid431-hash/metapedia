---
id: 'C14'
type: 'concept'
slug: '1st-2nd-kerker-conditions-huygens-meta-atoms'
title: '1st & 2nd Kerker Conditions & Huygens'' Meta-Atoms'
short_title: '1st & 2nd Kerker Conditions & Huygens''…'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Interference of collocated electric (p) and magnetic (m) dipoles: 1st Kerker eliminates backscattering (R = 0) and enables full 0–2π lossless transmission in Huygens'' metasurfaces; 2nd Kerker minimizes forward scattering within the optical theorem.'
core_equation: 'p_x = \frac{m_y}{c_0} \;\;(\text{1st Kerker, } R = 0), \qquad T(u) = \frac{ju - 1}{ju + 1} \;\;\bigl(|T| = 1,\;\angle T \in [0, 2\pi]\bigr)'
prerequisites: ['C02', 'C04', 'C12']
related_concepts: ['C01', 'C05', 'C06', 'C13', 'C15', 'C24', 'C26', 'C29', 'C32']
related_limits: ['L03', 'L04', 'L05', 'L06', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['kerker1983', 'pfeiffer2013', 'pfeiffer2014', 'geffrin2012', 'person2013', 'fu2013', 'staude2013', 'decker2015', 'wong2018', 'epstein2016tap', 'asadchy2016', 'kuznetsov2016', 'kuznetsov2024', 'sun2019', 'holloway2012']
aliases: ['Kerker Conditions', 'Huygens Metasurface', 'Huygens Meta-Atom', 'Zero Backscattering', 'First Kerker Condition', 'Second Kerker Condition', 'Reflectionless Transmitarray']
---

## Lead Definition

The **1st and 2nd Kerker conditions** specify the amplitude and phase balance between collocated electric dipole ($\mathbf{p}$) and magnetic dipole ($\mathbf{m}$) moments ([[C12]]) that produces **unidirectional scattering** [@kerker1983; @geffrin2012; @fu2013]. Under the **1st Kerker condition** ($p_x = +m_y/c_0$, or $a_1 = b_1$ in Mie theory), backward-scattered waves cancel **identically** ($R = 0$). Extending this balance to a 2D periodic array yields a **Huygens' metasurface** whose balanced surface susceptibilities ($\chi_{ee} = \chi_{mm}$) break the $180^\circ$ phase cap of electric-only sheets ([[C02]]), achieving **unity transmission ($|T| = 1$) across a full $0\text{–}2\pi$ phase sweep** [@pfeiffer2013; @decker2015]. Under the **2nd Kerker condition** ($p_x \approx -m_y/c_0$), forward scattering is **minimized**—though never strictly zero for a passive particle because of the Optical Theorem [@kerker1983; @geffrin2012].

## Physical Intuition & Mechanism

A single ultrathin electric sheet ($J_s$ only, $M_s = 0$) enforces continuous tangential $\mathbf{E}$, locking reflection and transmission together via **$T = 1 + R$** ([[C01]], [[C02]]). As a result, a lossless single-layer metallic FSS can never exceed $180^\circ$ of transmission phase and suffers complete reflection ($|T| = 0$) right at its resonance!

Huygens' equivalence principle ([[C01]]) reveals the fix: radiating strictly in the forward ($+z$) direction requires **both** electric ($\mathbf{J}_s$, from $\mathbf{p}$) and magnetic ($\mathbf{M}_s$, from $\mathbf{m}$) surface currents oscillating in phase with matched amplitudes:

- **1st Kerker (in-phase balance, $p_x = +m_y/c_0$):** Along $+z$, the far-field waves from $p_x$ ($+$) and $m_y$ ($+$) interfere **constructively**. Along $-z$, the magnetic dipole flips sign ($-$) relative to the electric dipole ($+$), causing **exact destructive interference**—zero backscattering ($S(\pi) = 0$, $R = 0$)! When the ED and MD resonances are spectrally overlapped (degenerate at $f_0$), their combined phase shifts add constructively ($180^\circ + 180^\circ = 360^\circ$) while $|T| = 1$ stays flat across the entire resonance [@pfeiffer2013; @decker2015].
- **2nd Kerker (out-of-phase balance, $p_x \approx -m_y/c_0$):** Reversing the relative phase between ED and MD redirects constructive interference **backward** ($-z$) and suppresses **forward** ($+z$) scattering. However, the **Optical Theorem** requires any passive scatterer with finite extinction ($\sigma_{\text{ext}} > 0$) to retain a positive forward scattering amplitude $\operatorname{Re}[S(0)] \propto \sigma_{\text{ext}} > 0$. Consequently, exact zero forward scattering is **impossible** for a lossless passive sphere at finite size $k_0 R > 0$ (it holds only asymptotically in the Rayleigh limit $x \to 0$ with magnetic materials satisfying $\frac{\varepsilon_r - 1}{\varepsilon_r + 2} = -\frac{\mu_r - 1}{\mu_r + 2}$, or with gain); real lossless particles achieve a finite minimum $F/B_{\min} < 1$ [@kerker1983; @geffrin2012; @fu2013].

![Two-panel diagram comparing 1st/2nd Kerker scattering and Huygens' vs. electric-only transmission (C14). Left: exact H-plane polar dipole scattering patterns |a₁ + b₁ cos θ|² for the lossless n = 3.5 sphere from C12 at the 1st Kerker condition (x = 0.784, a₁ = b₁, exact zero backscatter R = 0, green petal) and 2nd Kerker minimum-forward point (x = 0.952, F/B_min = 0.51, finite forward lobe required by optical theorem, crimson petal), plus the 2D Huygens' GSTC summary. Right: exact transmission phase ∠T (top) and amplitude |T| (bottom) versus normalized detuning u = (f − f₀)/γ_r comparing a balanced lossless Huygens' sheet T = (ju−1)/(ju+1) (solid emerald, |T| = 1.00, smooth 0° to −360° sweep) against an electric-only sheet T_e = u/(u−j) (dashed crimson, |T| = |cos φ| with null |T| = 0 and 180° jump at resonance).](diagrams/c14-1st-2nd-kerker-conditions-huygens-meta-atoms.svg)

## Mathematical Formulation

### 1. Single-Particle Kerker Conditions (Polarizability & Mie Basis, $e^{+j\omega t}$)
For an $x$-polarized plane wave ($\mathbf{E}_0 = E_0\hat{x}$, $\mathbf{H}_0 = (E_0/\eta_0)\hat{y}$) illuminating a dipole particle ($\mathbf{p} = \alpha_{ee} E_0\hat{x}$, $\mathbf{m} = \alpha_{mm} H_0\hat{y}$), evaluating the [[C12]] far-field formula along forward ($\theta = 0$, $\hat{r} = +\hat{z}$) and backward ($\theta = \pi$, $\hat{r} = -\hat{z}$) directions gives:

$$
\mathbf{E}_{\text{sca}}(\theta = 0) \;\propto\; \left(p_x + \frac{m_y}{c_0}\right)\hat{x} \;\propto\; (a_1 + b_1)\hat{x}, \qquad
\mathbf{E}_{\text{sca}}(\theta = \pi) \;\propto\; \left(p_x - \frac{m_y}{c_0}\right)\hat{x} \;\propto\; (a_1 - b_1)\hat{x}
$$

(Note: $\hat{z}\times\hat{y} = -\hat{x}$, so $-(\hat{z}\times\mathbf{m})/c_0 = +(m_y/c_0)\hat{x}$, whereas along $-\hat{z}$ it flips sign to $-(m_y/c_0)\hat{x}$!) The forward-to-backward power ratio is therefore:

$$
\frac{F}{B} \;=\; \frac{|\mathbf{E}_{\text{sca}}(0)|^2}{|\mathbf{E}_{\text{sca}}(\pi)|^2} \;=\; \frac{\left|\alpha_{ee}/\varepsilon_0 + \alpha_{mm}\right|^2}{\left|\alpha_{ee}/\varepsilon_0 - \alpha_{mm}\right|^2} \;=\; \frac{|a_1 + b_1|^2}{|a_1 - b_1|^2}
$$

This immediately distinguishes the two Kerker conditions:
- **1st Kerker (exact zero backscattering, $F/B \to \infty$):**
  $$
  \frac{\alpha_{ee}}{\varepsilon_0} = +\alpha_{mm} \quad \Longleftrightarrow \quad \alpha_{ee} = \frac{\alpha_{mm}}{\eta_0^2} \quad \Longleftrightarrow \quad a_1 = b_1 \quad \bigl(\text{bulk sphere: }\varepsilon_r = \mu_r\bigr)
  $$
- **2nd Kerker (minimum forward scattering for passive lossless scatterers):**
  Because passivity forces $\operatorname{Im}(\alpha_{ee}) < 0$ and $\operatorname{Im}(\alpha_{mm}) < 0$ (equivalently $\operatorname{Re}(a_1) = |a_1|^2 > 0$, $\operatorname{Re}(b_1) = |b_1|^2 > 0$ under $e^{+j\omega t}$), the real parts of $\alpha$ (imaginary parts of $a_1, b_1$) cancel while the damping terms add:
  $$
  \operatorname{Re}(\alpha_{ee}) = -\frac{\operatorname{Re}(\alpha_{mm})}{\eta_0^2} \quad \bigl(\text{equal-magnitude case: } a_1 = b_1^*\bigr), \qquad
  \text{ideal static limit: } \frac{\varepsilon_r - 1}{\varepsilon_r + 2} = -\frac{\mu_r - 1}{\mu_r + 2}
  $$

### 2. 2D Periodic Huygens' Metasurface via GSTCs ($e^{+j\omega t}$)
Applying the [[C04]] Generalized Sheet Transition Conditions at $z = 0$ for a non-bianisotropic symmetric sheet ($\chi_{em} = \chi_{me} = 0$) in free space defines the electric sheet admittance $Y_{es} = j\omega\varepsilon_0\chi_{ee}$ ($\text{S}$) and magnetic sheet impedance $Z_{ms} = j\omega\mu_0\chi_{mm}$ ($\Omega/\text{sq}$). Defining the dimensionless normalized quantities $y = \frac{\eta_0 Y_{es}}{2} = \frac{jk_0\chi_{ee}}{2}$ and $z = \frac{Z_{ms}}{2\eta_0} = \frac{jk_0\chi_{mm}}{2}$, the boundary jumps $1 - R - T = y(1 + R + T)$ and $1 + R - T = z(1 - R + T)$ solve cleanly to [@pfeiffer2013; @holloway2012]:

$$
R \;=\; \frac{z - y}{(1 + y)(1 + z)}, \qquad T \;=\; \frac{1 - yz}{(1 + y)(1 + z)}
$$

Checking limits confirms the algebra: $z = 0$ recovers the electric-only shunt sheet $R = -y/(1+y)$, $T = 1 + R$ ([[C02]]); $y = z$ (**the periodic 1st Kerker condition**, $\chi_{ee} = \chi_{mm} \iff Z_{ms}/\eta_0 = \eta_0 Y_{es}$) eliminates reflection identically:

$$
R \;=\; 0, \qquad T \;=\; \frac{1 - y}{1 + y} \;=\; \frac{1 - j\tfrac{k_0\chi}{2}}{1 + j\tfrac{k_0\chi}{2}}
$$

For **spectrally degenerate lossless Lorentzian ED and MD modes** resonating at $\omega_0$ with matched radiative linewidth $\gamma_r$, $\chi_{ee}(\omega) = \chi_{mm}(\omega) = \frac{-2}{k_0 u}$ where $u = (\omega - \omega_0)/\gamma_r$ is the normalized frequency detuning, giving $y = z = -j/u$ and the canonical **all-pass Huygens' transfer function**:

$$
T(u) \;=\; \frac{j u - 1}{j u + 1}, \qquad |T(u)| = 1, \qquad \angle T(u) = -2\operatorname{arccot}(-u) \in [0, -2\pi]
$$

As frequency sweeps across $u \in (-\infty, +\infty)$, $\angle T$ falls **monotonically through a full $360^\circ$** ($0^\circ \to -90^\circ$ at $u = -1 \to -180^\circ$ at $u = 0 \to -270^\circ$ at $u = +1 \to -360^\circ$) with positive causal group delay $\tau_g = -d\phi/d\omega > 0$ and zero reflection! In contrast, setting $z = 0$ produces $T_e(u) = \frac{u}{u - j}$, giving $|T_e| = |\cos(\angle T_e)|$, a zero-transmission null at $u = 0$, and a phase span trapped below $180^\circ$ [@decker2015].

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $Y_{es} = j\omega\varepsilon_0\chi_{ee}$ | Electric sheet admittance | $\text{S}$ ($1/(\Omega/\text{sq})$) | Supports tangential jump $\hat{z}\times\Delta\mathbf{H} = Y_{es}\mathbf{E}_{\text{av}}$ |
| $Z_{ms} = j\omega\mu_0\chi_{mm}$ | Magnetic sheet impedance | $\Omega/\text{sq}$ | Supports tangential jump $\Delta\mathbf{E}\times\hat{z} = Z_{ms}\mathbf{H}_{\text{av}}$ |
| $y, z$ | Normalized sheet parameters | — | $y = \eta_0 Y_{es}/2$, $z = Z_{ms}/(2\eta_0)$; Kerker match is $y = z$ |
| $u = (\omega - \omega_0)/\gamma_r$ | Normalized resonance detuning | — | Controls phase along all-pass locus $T = (ju - 1)/(ju + 1)$ |
| $F/B$ | Forward-to-backward power ratio | — | $\infty$ at exact 1st Kerker; $<1$ (minimum) at 2nd Kerker |

## Regime of Validity & Physical Limits

- **Local power-conservation bound for steep refraction ([[L05]]):** A *symmetric, non-bianisotropic* Huygens' metasurface ($\chi_{ee} = \chi_{mm}$, $\chi_{em} = \chi_{me} = 0$) achieves $R = 0$ only when input and output wave impedances match ($\eta_1 = \eta_2$, i.e., normal-to-normal transmission or symmetric media). For steep anomalous refraction ($\theta_i \to \theta_r$), $\eta_i/\eta_r \neq 1$, capping local passive efficiency at $\eta_{\max} = \frac{4\cos\theta_i\cos\theta_r}{(\cos\theta_i+\cos\theta_r)^2}$ [@asadchy2016; @epstein2016tap]. Eliminating that reflection requires **omega-bianisotropy** ([[C06]], [[C29]], [@pfeiffer2014]).
- **Bandwidth vs. $Q$ & loss ceiling ([[L03]], [[L13]]):** Because full $2\pi$ Huygens' phase is generated by **overlapping two resonant modes**, the operating bandwidth is inherently finite ($\propto \gamma_r$) and constrained by Chu's limit ([[L03]]). Right on resonance ($u = 0$), energy storage peaks—so dielectric loss ($\tan\delta$) causes a sharp transmission dip $\Delta|T|^2 \approx Q_{\text{rad}}/Q_{\text{abs}}$! Never build high-efficiency microwave Huygens' transmitarrays on lossy FR-4 ($Q_{\text{abs}} \approx 50$); use Rogers 5880/4003C or low-loss quartz [@pfeiffer2013].
- **Phase-sensitivity & fabrication tolerance:** Because $\angle T(u)$ is steepest at $u = 0$, small etch-width errors or angle shifts ([[C08]]) detune ED relative to MD, opening a reflection spike ($y \neq z$); slightly *separating* or broadening the two resonances (over-coupling) widens operational bandwidth at the cost of gentle $|T|$ ripple [@decker2015].
- **Diffraction & inter-cell coupling ([[L04]], [[C28]]):** Strong spatial phase gradients drive neighbor-to-neighbor mutual coupling that shifts ED and MD differently from periodic unit-cell simulations (LPA breakdown, [[C28]])—mitigate with sparse metagratings ([[C31]], [@wong2018]) or full-wave supercell optimization.

## Design Guidelines & Engineering Trade-offs

| Implementation | Spectral Band | Realization of Electric + Magnetic Currents | Typical Peak $\lvert T \rvert^2$ | Key Engineering Trade-Off |
| :--- | :--- | :--- | :--- | :--- |
| **3-layer cascaded impedance PCB** [@pfeiffer2013] | RF / X-band / mmWave | 2 outer + 1 inner copper sheets separated by $\sim\lambda_d/10$ spacers | $80\text{–}92\%$ | Easiest PCB fabrication; avoids vertical vias; careful bondply tolerance |
| **1-layer orthogonal strip + SRR** | Microwave / THz | Copper wire ($\mathbf{p}$) + orthogonal split-ring ($\mathbf{m}$) | $60\text{–}85\%$ | Requires edge-on or vertical fabrication; higher loss & narrower BW |
| **All-dielectric disk (Si, ceramic)** [@staude2013; @decker2015] | mmWave / NIR / visible | Aspect ratio $H/D \approx 0.45\text{–}0.55$ overlaps ED & MD Mie modes | $85\text{–}99\%$ (NIR) | Ultra-low loss, single lithography step; sensitive to substrate index & angle |
| **Bianisotropic 3-layer Huygens'** [@pfeiffer2014; @epstein2016tap] | Microwave / mmWave | Asymmetric 3-layer sheets adding $\Omega$-coupling ($\chi_{em}, \chi_{me}$) | $>90\%$ at $70^\circ$ | Solves steep refraction & unequal $\eta_1 \neq \eta_2$; larger lookup space |

## Worked Example: (A) $10\;\text{GHz}$ Huygens' Sheet vs. Electric-Only & (B) Exact Kerker Wavelengths of a Si Sphere

### Part A — Synthesizing a Reflectionless $-120^\circ$ Phase Shifter at $10.0\;\text{GHz}$
Target: $R = 0$ and $\angle T = -120^\circ$ (equivalently $240^\circ$ delay) at $f_0 = 10.0\;\text{GHz}$ ($\omega_0 = 6.283\times 10^{10}\;\text{rad/s}$, $k_0 = 209.59\;\text{rad/m}$, $\eta_0 = 376.73\;\Omega$).

1. **Solve $T = (1 - j\tilde{u})/(1 + j\tilde{u})$ for $\angle T = -2\arctan\tilde{u} = -120^\circ$:**
   $$
   \tilde{u} \;=\; \tan(60^\circ) \;=\; \sqrt{3} \;=\; \mathbf{1.7321} \qquad \bigl(y = z = +j\,1.7321\bigr)
   $$
2. **Required balanced sheet parameters & susceptibilities:**
   - **Electric sheet:** $Y_{es} = \frac{2y}{\eta_0} = \mathbf{+j\,9.195\;\text{mS}}$ ($X_{es} = \mathbf{-108.75\;\Omega/\text{sq}}$, capacitive $C_s = \mathbf{0.1463\;\text{pF}}$).
   - **Magnetic sheet:** $Z_{ms} = 2\eta_0 z = \mathbf{+j\,1305.03\;\Omega/\text{sq}}$ (inductive $L_s = \mathbf{20.77\;\text{nH}}$).
   - **Susceptibilities:** $\chi_{ee} = \chi_{mm} = \frac{2\tilde{u}}{k_0} = \mathbf{16.53\;\text{mm}}$ ($0.551\lambda_0$).
   - **Verification:** $R = 0$, $|T| = \mathbf{1.000}$, $\angle T = \mathbf{-120.00^\circ}$.
3. **Comparison with a single electric-only sheet ($Z_{ms} = 0$):** Achieving $-120^\circ$ is **strictly impossible** (electric sheets are bounded to $[-90^\circ, +90^\circ]$). Even attempting $-80^\circ$ collapses power transmission to $|T|^2 = \cos^2(80^\circ) = \mathbf{3.02\%}$ ($-15.2\;\text{dB}$ insertion loss)!

### Part B — Exact 1st & 2nd Kerker Points of a Lossless $n = 3.5$ Sphere ($D = 200\;\text{nm}$)
Using the exact Mie coefficients $a_1, b_1$ from [[C12]] (free-space $D = 200\;\text{nm}$ Si sphere; divide by $5\times 10^4$ scale for $D = 10\;\text{mm}$ X-band ceramic sphere):

- **Exact 1st Kerker ($a_1 = b_1$):** **$x = 0.784$** ($\lambda_0 = \mathbf{801.4\;\text{nm}}$, or $7.48\;\text{GHz}$ for $10\;\text{mm}$ ceramic): $a_1 = 0.1050 + j0.3066$, $b_1 = 0.1052 + j0.3068$ ($|a_1 - b_1| = 3.4\times 10^{-4}$), driving **$F/B > 3.5\times 10^6$** (zero backscattering!) with $Q_{\text{tot}} = 2.05$.
- **Equal-magnitude 2nd Kerker ($a_1 \approx b_1^*$):** **$x = 0.935$** ($\lambda_0 = \mathbf{672.0\;\text{nm}}$): $a_1 = 0.3440 + j0.4750$, $b_1 = 0.3450 - j0.4754$—the imaginary parts cancel cleanly while positive $\operatorname{Re}(a_1) + \operatorname{Re}(b_1) = 0.689$ enforces passivity, yielding $F/B = \mathbf{0.526}$.
- **Minimum $F/B$ point:** Slightly blue-shifted to **$x = 0.952$** ($\lambda_0 = \mathbf{660.0\;\text{nm}}$, or $9.08\;\text{GHz}$ ceramic), reaching **$F/B_{\min} = 0.51$**—vividly proving why passive lossless single particles never achieve exact zero forward scattering!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship concept article covering 1st & 2nd Kerker interference conditions (highlighting Optical Theorem constraint forbidding exact zero forward scattering in passive particles), full GSTC derivation of 2D Huygens' metasurfaces (`R = 0`, `T = (ju−1)/(ju+1)`, `|T| = 1`, `2π` sweep vs. electric-only `|T| = |cos φ|`), bianisotropy extension ([[L05]]), custom two-panel SVG (exact H-plane polar petals + Huygens' vs. electric-only transmission curves), verified citations (`geffrin2012`, `person2013`, `fu2013`, `staude2013`, `pfeiffer2014`, `decker2015`), and two-part worked example (10 GHz `-120°` Huygens' sheet + exact `n = 3.5` sphere Kerker wavelengths). |
