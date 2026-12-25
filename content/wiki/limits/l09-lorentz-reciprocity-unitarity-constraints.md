---
id: 'L09'
type: 'limit'
slug: 'lorentz-reciprocity-unitarity-constraints'
title: 'Lorentz Reciprocity & Unitarity Constraints'
short_title: 'Lorentz Reciprocity & Unitarity Constraints'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'complete'
last_updated: '2026-12-25'
summary: 'No linear, passive, time-invariant metasurface with symmetric constitutive tensors can act as a true isolator or break symmetric TX/RX channel reciprocity, regardless of geometric asymmetry; passive power conservation simultaneously bounds all singular values of S to ≤ 1.'
core_equation: '\mathbf{S}(\omega) = \mathbf{S}^T(\omega) \;;\qquad \mathbf{S}^\dagger(\omega)\,\mathbf{S}(\omega) \preceq \mathbf{I}'
prerequisites: ['C01', 'C05']
related_concepts: ['C05', 'C40', 'C41', 'C42', 'C68', 'C69']
related_limits: ['L05', 'L06', 'L12', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['caloz2018', 'jalas2013', 'shi2015', 'sounas2017', 'fedotov2006', 'asadchy2016', 'zhang2018', 'zhang2021', 'guo2019', 'glybovski2016', 'radi2015', 'achouri2015']
aliases: ['Lorentz Reciprocity Bound', 'Scattering Matrix Symmetry', 'Passive Unitarity Constraint', 'No Passive LTI Isolator']
---

## Exact Bound / Law

Let any $N$-port linear, time-invariant (LTI) metasurface, antenna array, or periodic Floquet channel be described at angular frequency $\omega$ (under the $e^{+j\omega t}$ convention) by its normalized **scattering matrix** $\mathbf{S}(\omega) \in \mathbb{C}^{N\times N}$ mapping incident wave amplitudes $\mathbf{a}$ to outgoing wave amplitudes $\mathbf{b} = \mathbf{S}\mathbf{a}$. Two fundamental matrix constraints govern every physical structure [@caloz2018; @glybovski2016]:

1. **Lorentz Reciprocity Theorem:** If every constituent medium is linear, time-invariant, and satisfies the **Onsager–Casimir constitutive symmetries** ($\boldsymbol{\varepsilon} = \boldsymbol{\varepsilon}^T$, $\boldsymbol{\mu} = \boldsymbol{\mu}^T$, and $\boldsymbol{\xi} = -\boldsymbol{\zeta}^T$ in $\mathbf{D} = \boldsymbol{\varepsilon}\mathbf{E} + \boldsymbol{\xi}\mathbf{H}$, $\mathbf{B} = \boldsymbol{\zeta}\mathbf{E} + \boldsymbol{\mu}\mathbf{H}$—equivalently $\boldsymbol{\chi}_{ee} = \boldsymbol{\chi}_{ee}^T$, $\boldsymbol{\chi}_{mm} = \boldsymbol{\chi}_{mm}^T$, $\boldsymbol{\chi}_{em} = -\boldsymbol{\chi}_{me}^T$ for [[C05|GSTC surface susceptibility tensors]] [@achouri2015]), then the scattering matrix is strictly **symmetric**:
   $$
   \mathbf{S}(\omega) = \mathbf{S}^T(\omega) \qquad \Longleftrightarrow \qquad S_{ij}(\omega) = S_{ji}(\omega) \quad \forall\, i,j \in \{1,\dots,N\}
   $$
   (Equivalently, $\mathbf{Z} = \mathbf{Z}^T$, $\mathbf{Y} = \mathbf{Y}^T$, and the dyadic Green's function satisfies $\mathbf{G}(\mathbf{r}_1,\mathbf{r}_2) = \mathbf{G}^T(\mathbf{r}_2,\mathbf{r}_1)$.)

2. **Passive Power Conservation & Unitarity:** If the structure contains no internal gain, active sources, or energy-injecting modulation pumps ($P_{\text{loss}} \ge 0$ for every possible excitation $\mathbf{a}$), then $\mathbf{I} - \mathbf{S}^\dagger\mathbf{S}$ is positive semidefinite:
   $$
   \mathbf{S}^\dagger(\omega)\,\mathbf{S}(\omega) \;\preceq\; \mathbf{I} \qquad \bigl(\text{lossless equality: } \mathbf{S}^\dagger\mathbf{S} = \mathbf{I}\bigr)
   $$
   Consequently, every singular value satisfies $0 \le \sigma_k(\mathbf{S}) \le 1$, and for any single excited port $j$:
   $$
   \sum_{i=1}^{N} |S_{ij}(\omega)|^2 \;\le\; 1, \qquad A_j(\omega) = 1 - \sum_{i=1}^{N} |S_{ij}(\omega)|^2 \;\ge\; 0
   $$

**Corollary (No Passive LTI Non-Magnetic Isolator):** No geometric asymmetry—chiral spirals, twisted bilayers, tapered horns, asymmetric gratings, or bianisotropic omega inclusions—can produce a true one-way isolator ($S_{21} = 1, S_{12} = 0$ across all polarization states) or break symmetric TX/RX wireless channel reciprocity [@caloz2018; @jalas2013].

![Two-panel diagram illustrating Lorentz Reciprocity and Unitarity Constraints (L09). Left: (A) a passive chiral LTI slab achieving +11.8 dB apparent x-pol asymmetric transmission while strictly obeying S = S^T (t_xy^- = t_yx^+ = 0.85, NOT an isolator), contrasted with (B) a cyclic 2-bit space-time-coding (STC) metasurface shifting forward (0°, f₀) waves to (+30°, f₀+f_m) while deflecting backward (+30°, f₀+f_m) waves to (−90°, f₀+2f_m) with zero return at (0°, f₀). Right: 2×2 S-matrix classification separating reciprocal/nonreciprocal and lossless/lossy regimes alongside the three necessary reciprocity-breaking routes.](diagrams/l09-lorentz-reciprocity-unitarity.svg)

## Physical Origin & Proof Sketch

### 1. Lorentz Reaction Derivation (`e^{+j\omega t}`)
Take two independent time-harmonic electromagnetic states $(\mathbf{E}_1, \mathbf{H}_1)$ driven by $(\mathbf{J}_1, \mathbf{M}_1)$ and $(\mathbf{E}_2, \mathbf{H}_2)$ driven by $(\mathbf{J}_2, \mathbf{M}_2)$ at the same frequency $\omega$ in Maxwell's curl equations ($\nabla\times\mathbf{E} = -j\omega\mathbf{B} - \mathbf{M}$ and $\nabla\times\mathbf{H} = +j\omega\mathbf{D} + \mathbf{J}$). Applying the vector identity $\nabla\cdot(\mathbf{A}\times\mathbf{B}) = \mathbf{B}\cdot(\nabla\times\mathbf{A}) - \mathbf{A}\cdot(\nabla\times\mathbf{B})$ to the cross-flux $\mathbf{E}_1\times\mathbf{H}_2 - \mathbf{E}_2\times\mathbf{H}_1$ gives:

$$
\nabla\cdot(\mathbf{E}_1\times\mathbf{H}_2 - \mathbf{E}_2\times\mathbf{H}_1)
= -j\omega\bigl[\mathbf{H}_2\cdot\boldsymbol{\mu}\mathbf{H}_1 - \mathbf{H}_1\cdot\boldsymbol{\mu}\mathbf{H}_2
+ \mathbf{E}_2\cdot\boldsymbol{\varepsilon}\mathbf{E}_1 - \mathbf{E}_1\cdot\boldsymbol{\varepsilon}\mathbf{E}_2
+ \mathbf{H}_2\cdot\boldsymbol{\zeta}\mathbf{E}_1 - \mathbf{E}_1\cdot\boldsymbol{\xi}\mathbf{H}_2
+ \mathbf{E}_2\cdot\boldsymbol{\xi}\mathbf{H}_1 - \mathbf{H}_1\cdot\boldsymbol{\zeta}\mathbf{E}_2\bigr]
+ (\mathbf{E}_2\cdot\mathbf{J}_1 - \mathbf{H}_2\cdot\mathbf{M}_1) - (\mathbf{E}_1\cdot\mathbf{J}_2 - \mathbf{H}_1\cdot\mathbf{M}_2)
$$

Check the material bracket: $\mathbf{E}_2\cdot\boldsymbol{\varepsilon}\mathbf{E}_1 = \mathbf{E}_1\cdot\boldsymbol{\varepsilon}^T\mathbf{E}_2$, $\mathbf{H}_2\cdot\boldsymbol{\mu}\mathbf{H}_1 = \mathbf{H}_1\cdot\boldsymbol{\mu}^T\mathbf{H}_2$, and $\mathbf{H}_2\cdot\boldsymbol{\zeta}\mathbf{E}_1 = \mathbf{E}_1\cdot\boldsymbol{\zeta}^T\mathbf{H}_2$. Therefore, the entire volumetric material term **vanishes identically** if and only if:

$$
\boldsymbol{\varepsilon} = \boldsymbol{\varepsilon}^T, \qquad \boldsymbol{\mu} = \boldsymbol{\mu}^T, \qquad \boldsymbol{\xi} = -\boldsymbol{\zeta}^T
$$

Notice that $\boldsymbol{\varepsilon}$ and $\boldsymbol{\mu}$ **may be complex** (lossy, e.g. $\varepsilon = \varepsilon_0\varepsilon_r(1 - j\tan\delta)$) and **arbitrary functions of position** $\mathbf{r}$! Integrating over a closed volume $V$ bounded by surface $\partial V$ enclosing the scatterer (where the Silver–Müller radiation condition kills the surface integral at infinity) gives the **Lorentz reaction theorem**:

$$
\iiint_V (\mathbf{E}_1\cdot\mathbf{J}_2 - \mathbf{H}_1\cdot\mathbf{M}_2)\,dV = \iiint_V (\mathbf{E}_2\cdot\mathbf{J}_1 - \mathbf{H}_2\cdot\mathbf{M}_1)\,dV
$$

Evaluating on normalized modal ports $i, j$ yields directly $S_{ij} = S_{ji}$, i.e., **$\mathbf{S} = \mathbf{S}^T$** [@caloz2018].

### 2. Poynting Unitarity Proof & Crucial Distinction from Time-Reversal Symmetry
Under $e^{+j\omega t}$, the time-averaged net power entering volume $V$ through port boundary $\partial V$ is:

$$
P_{\text{in}} - P_{\text{out}} = \frac{1}{2}\bigl(\mathbf{a}^\dagger\mathbf{a} - \mathbf{b}^\dagger\mathbf{b}\bigr) = \frac{1}{2}\,\mathbf{a}^\dagger\bigl(\mathbf{I} - \mathbf{S}^\dagger\mathbf{S}\bigr)\mathbf{a} = P_{\text{loss}} \;\ge\; 0
$$

Since this must hold for every incident vector $\mathbf{a} \in \mathbb{C}^N$, $\mathbf{I} - \mathbf{S}^\dagger\mathbf{S}$ must be positive semidefinite ($\mathbf{S}^\dagger\mathbf{S} \preceq \mathbf{I}$). Crucially, **reciprocity ($\mathbf{S} = \mathbf{S}^T$) is distinct from time-reversal symmetry ($\mathbf{S}^*\mathbf{S} = \mathbf{I}$)** [@caloz2018]:
- A **lossy absorber** ([[L01]], [[L06]], [[L13]]) with symmetric complex $\boldsymbol{\varepsilon} = \boldsymbol{\varepsilon}^T$ breaks time-reversal symmetry ($P_{\text{loss}} > 0 \implies \mathbf{S}^\dagger\mathbf{S} \prec \mathbf{I}$), yet **remains strictly reciprocal** ($\mathbf{S} = \mathbf{S}^T$)!
- Conversely, a **lossless magnetized ferrite** breaks reciprocity ($\mathbf{S} \neq \mathbf{S}^T$) while remaining unitary ($\mathbf{S}^\dagger\mathbf{S} = \mathbf{I}$). A *lossless 2-port isolator* is doubly impossible: $\mathbf{S}^\dagger\mathbf{S} = \mathbf{I}$ with $S_{12} = 0$ forces $|S_{21}|^2 = 1 = |S_{11}|^2 + |S_{21}|^2 \implies S_{11} = 0, S_{22} = 0$, which forces $|S_{12}|^2 = 1$ (contradiction!). Real 2-port isolators **must** contain a lossy port/absorber load ($\mathbf{S}^\dagger\mathbf{S} \prec \mathbf{I}$) or divert rejected energy to a third port (circulator) [@jalas2013].

> [!IMPORTANT] Asymmetric Transmission ([[C40]]) Is NOT Nonreciprocity ([[C41]] / [[C42]])
> In a 4-port polarized slab with fixed global axes $(x_+, y_+, x_-, y_-)$, Lorentz reciprocity mandates $t_{xx}^+ = t_{xx}^-$, $t_{yy}^+ = t_{yy}^-$, **$t_{yx}^+ = t_{xy}^-$**, and **$t_{xy}^+ = t_{yx}^-$**—i.e., $\mathbf{T}^- = (\mathbf{T}^+)^T$. A planar chiral slab [@fedotov2006] can realize $|t_{yx}^+| \gg |t_{xy}^+|$, so an $x$-polarized wave transmits strongly forward ($+z$) and weakly backward ($-z$). Yet the *orthogonal* $y$-polarized wave does the exact opposite ($|t_{xy}^-| = |t_{yx}^+|$), so **every backward state is NOT blocked**—the device fails the Jalas isolator test [@jalas2013]!

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Constraint / Typical Value |
| :--- | :--- | :--- | :--- |
| $\mathbf{S}(\omega)$ | Normalized $N$-port scattering matrix ($\mathbf{b} = \mathbf{S}\mathbf{a}$) | dimensionless | $\mathbf{S} = \mathbf{S}^T$ (rec.), $\mathbf{S}^\dagger\mathbf{S} \preceq \mathbf{I}$ (pass.) |
| $\boldsymbol{\varepsilon},\, \boldsymbol{\mu}$ | Permittivity & permeability $3\times 3$ tensors | $\text{F/m},\; \text{H/m}$ | Symmetric ($\boldsymbol{\varepsilon}=\boldsymbol{\varepsilon}^T, \boldsymbol{\mu}=\boldsymbol{\mu}^T$) if rec. |
| $\boldsymbol{\xi},\, \boldsymbol{\zeta}$ | Bianisotropic magnetoelectric coupling tensors | $\text{s/m}$ | Antisymmetric cross ($\boldsymbol{\xi}=-\boldsymbol{\zeta}^T$) if rec. |
| $\boldsymbol{\chi}_{em},\, \boldsymbol{\chi}_{me}$ | Surface magnetoelectric susceptibility tensors ([[C05]]) | $\text{m}$ | $\boldsymbol{\chi}_{em} = -\boldsymbol{\chi}_{me}^T$ (e.g., $\Omega$-bianisotropic) |
| $\mathbf{T}^+,\, \mathbf{T}^-$ | Forward/backward $2\times 2$ Jones transmission matrices | dimensionless | $\mathbf{T}^- = (\mathbf{T}^+)^T$ (reciprocal, global basis) |
| $\sigma_k(\mathbf{S})$ | $k$-th singular value of $\mathbf{S}$ | dimensionless | $0 \le \sigma_k \le 1$ (passive); $=1$ (lossless) |
| $f_m = 1/T_0$ | STC temporal modulation frequency ([[C68]]) | $\text{Hz}$ | $\text{kHz–GHz}$ (RF PIN), $\text{THz}$ (optical Kerr) |
| $\Gamma(x,t),\, a_m(x)$ | Time-varying reflection coefficient & $m$-th harmonic | dimensionless | $\Gamma(x,t) = \sum_m a_m(x) e^{+j 2\pi m f_m t}$ |

## Regime of Validity & Related Bounds

- **All linear, time-invariant, symmetric-tensor systems:** L09 applies unconditionally across RF, mmWave, THz, and optics regardless of unit-cell subwavelength complexity, multilayer stacking, loss tangent, or [[C38|chiral symmetry breaking]].
- **Dynamic reciprocity trap in nonlinear "isolators":** Breaking linearity via intensity-dependent Kerr permittivity $\varepsilon(\mathbf{r}, |\mathbf{E}|^2)$ gives asymmetric transmission when tested *one port at a time*. However, Shi, Yu & Fan [@shi2015] proved that while a strong forward signal $E_0(\mathbf{r})$ is present, any weak counter-propagating noise wave $E_s$ ($|E_s| \ll |E_0|$) experiences a linearized, **static, scalar** perturbed medium $\varepsilon_{\text{eff}}(\mathbf{r}) = \varepsilon(\mathbf{r}) + \Delta\varepsilon(|\mathbf{E}_0|^2)$—making the device **dynamically reciprocal** to backward reflections/noise!
- **Space-time modulation generalizes unitarity across harmonics:** In a lossless time-modulated [[C68|STC]] array, $\mathbf{S}$ is replaced by a multi-frequency Floquet scattering matrix coupling harmonics $\omega_0 + m\omega_m$. Energy is no longer conserved strictly *per frequency* ($\omega_0$), because the modulation pump exchanges power with sidebands (allowing parametric gain or frequency-shifted nonreciprocity [@sounas2017; @zhang2018; @guo2019]).
- **Relation to [[L05]], [[L06]], and [[L12]]/[[L13]]:** [[L05|Local power conservation]] applies Poynting passivity pointwise across an anomalous reflector; [[L06|the 50% sheet limit]] applies $\mathbf{S}^\dagger\mathbf{S} \preceq \mathbf{I}$ plus symmetry to an ultrathin shunt sheet; [[L13|ohmic/dielectric Q limits]] quantify how loss drives $\sigma_k(\mathbf{S}) < 1$. Meanwhile, Lorentz reciprocity enables the **[[C77|Adjoint Variable Method]]** (computing gradients for 10,000+ parameters in just 2 full-wave simulations!).

## Quantitative Engineering Audit Table

| Metasurface / Component Class | Reciprocal ($\mathbf{S}=\mathbf{S}^T$)? | Passive Unitary ($\mathbf{S}^\dagger\mathbf{S}\preceq\mathbf{I}$)? | True Isolator Possible? | Primary Physical Trade-Off |
| :--- | :--- | :--- | :--- | :--- |
| **Dielectric / metallic static Huygens' sheet** | Yes | Yes ($\mathbf{S}^\dagger\mathbf{S}=\mathbf{I}$ lossless) | **No** | Zero loss; reciprocal phase/amplitude only |
| **Chiral / twisted multilayer ("diode") [@fedotov2006]** | **Yes** | Yes ($\mathbf{S}^\dagger\mathbf{S} \preceq \mathbf{I}$) | **No** | Asymmetric x/y conversion only; fails all-pol test [@jalas2013] |
| **Omega-bianisotropic metasurface ([[C05]], [@asadchy2016])** | **Yes** ($\boldsymbol{\chi}_{em}=-\boldsymbol{\chi}_{me}^T$) | Yes | **No** | Asymmetric *reflection* phase/magnitude from front vs back, yet $t^+ = t^-$! |
| **Magnetized ferrite / YIG / MO Faraday cell** | **No** ($\boldsymbol{\mu}\neq\boldsymbol{\mu}^T$) | Yes (lossy load for 2-port) | **Yes** | Bulky permanent magnet; rolls off above few GHz ([[L11]]) |
| **Kerr / $\text{VO}_2$ self-biased nonlinear metasurface** | Broken (single-port) | Yes (passive) | **No (CW noise)** [@shi2015] | Dynamic reciprocity & narrow power range (NRIR) |
| **Space-Time-Coding (STC) PIN-diode array [@zhang2018; @zhang2021]** | **No** (breaks $t$-inv.) | Pump-coupled (harmonic) | **Yes** (multi-freq) | Requires DC/RF switching clock $f_m$, diode loss ($1\text{–}2\text{ dB}$), sideband leakage |
| **Optical traveling-wave Kerr/EO STC [@guo2019; @sounas2017]** | **No** | Pump-coupled | **Yes** | High pump intensity or narrow modulator BW |

## Legitimate Workarounds & Their Own Limits

| Mechanism (Breaks Lorentz Hypothesis) | How Reciprocity Is Broken | Key Engineering Limitation |
| :--- | :--- | :--- |
| **Static magnetic bias ($\mathbf{B}_0$)** | Creates gyrotropic off-diagonal terms $\mu_{xy} = -\mu_{yx} = j\kappa$ ($\boldsymbol{\mu}\neq\boldsymbol{\mu}^T$) | Bulky magnets, CMOS incompatibility, weak optical MO response, microwave [[L11|Snoek roll-off]] |
| **[[C68|Space-time modulation]] ($\varepsilon(x,t),\, \Gamma(x,t)$)** | Breaks time-translation invariance via traveling phase wave $e^{j(\omega_m t - k_m x)}$ [@sounas2017; @zhang2018; @guo2019] | Shifts signal to sideband $f_0 + m f_m$ (unless paired in tandem), switching speed $f_m$, PIN loss ($1\text{–}2\text{ dB}$), spurious harmonics |
| **Intensity-dependent nonlinearity ($\chi^{(3)}$)** | Breaks linearity ($\mathbf{D}$ depends on $|\mathbf{E}|^2$) | Dynamic reciprocity [@shi2015] lets weak backward noise leak through during forward transmission; pulsed-only / limited NRIR |
| **Active non-Foster / transistor amplifiers** | Breaks passivity and unilateralizes ports (non-symmetric gain matrix) | Noise figure, DC power, thermal dissipation, and stability / oscillation risks |

## Worked Numerical Example

**Problem:** (a) A paper reports a passive, non-magnetic, LTI chiral bilayer metasurface with forward Jones transmission matrix (in a fixed global $(x,y)$ basis)
$$
\mathbf{T}^+ = \begin{pmatrix} 0.20 & 0.10 \\ 0.85 & 0.20 \end{pmatrix}
$$
and claims "+11.8 dB optical isolation for $x$-polarized waves." Audit passivity ($\mathbf{S}^\dagger\mathbf{S} \preceq \mathbf{I}$), reciprocity ($\mathbf{T}^- = (\mathbf{T}^+)^T$), and true isolation. (b) Design a 28 GHz ($\lambda_0 = 10.71\text{ mm}$) cyclic 2-bit **STC metasurface** (element pitch $d = \lambda_0/2$, 4-column modulation period $P = 4d = 2\lambda_0$, switching rate $f_m = 100\text{ MHz}$) that genuinely breaks single-frequency reciprocity between $\theta_i = 0^\circ$ ($f_0$) and $\theta_r = +30^\circ$ ($f_0 + f_m$).

**Solution:**
1. **Audit of the chiral "isolator":**
   - *Passivity check:* Compute $(\mathbf{T}^+)^\dagger\mathbf{T}^+$:
     $$
     (\mathbf{T}^+)^\dagger\mathbf{T}^+ = \begin{pmatrix} 0.20^2 + 0.85^2 & 0.20(0.10) + 0.85(0.20) \\ 0.10(0.20) + 0.20(0.85) & 0.10^2 + 0.20^2 \end{pmatrix} = \begin{pmatrix} 0.7625 & 0.1900 \\ 0.1900 & 0.0500 \end{pmatrix}
     $$
     Its eigenvalues are exact: $\lambda_1 = 0.8100$ ($\sigma_1 = 0.900 \le 1$) and $\lambda_2 = 0.0025$ ($\sigma_2 = 0.050 \le 1$). Thus the slab is **passive** (at least $19\%$ of power is reflected/absorbed in the highest-transmission eigenchannel).
   - *Reciprocity check:* By $\mathbf{S} = \mathbf{S}^T$, the reverse matrix must be $\mathbf{T}^- = (\mathbf{T}^+)^T = \begin{pmatrix} 0.20 & 0.85 \\ 0.10 & 0.20 \end{pmatrix}$. Comparing total transmitted power for $x$-pol from front vs. back gives:
     $$
     P_{x,\text{fwd}} = 0.7625, \qquad P_{x,\text{bwd}} = 0.20^2 + 0.10^2 = 0.0500 \implies \Delta_x = 10\log_{10}\!\left(\frac{0.7625}{0.0500}\right) = \mathbf{+11.83\text{ dB}}
     $$
     However, for backward **$y$-polarized** incidence, $P_{y,\text{bwd}} = 0.85^2 + 0.20^2 = \mathbf{0.7625}$ ($\Delta_y = -11.83\text{ dB}$)! Every $x$-pol wave converted to $y$-pol going forward simply returns backward along the *exact same* $y \to x$ reciprocal path with amplitude $0.85$. This is **asymmetric transmission ([[C40]])**, *not* isolation [@jalas2013].
2. **28 GHz cyclic 2-bit STC nonreciprocal metasurface:**
   Program the 4-column repeating sequence `00 → 01 → 10 → 11` ($\phi = 0^\circ, 90^\circ, 180^\circ, 270^\circ$) to step cyclically along $+x$ at frequency $f_m = 100\text{ MHz}$, approximating $\Gamma(x,t) \approx e^{+j(\omega_m t - k_m x)}$ with $k_m = 2\pi / (2\lambda_0) = 0.5\,k_0$. Its 2-bit Fourier series contains only harmonics $m \in \{+1, -3, +5, \dots\}$ (with **$a_{-1} \equiv 0$** identically! See [[L10]]):
   - **Forward incidence** ($\theta_i = 0^\circ$, $k_{x,\text{in}} = 0$, $f_{\text{in}} = 28.0\text{ GHz}$): Dominant $m = +1$ harmonic ($81.1\%$, $-0.91\text{ dB}$ quantization efficiency) exits at **$f_{\text{out}} = 28.1\text{ GHz}$** with $k_{x,\text{out}} = +0.5 k_0 \implies \theta_r = \arcsin(0.5) = \mathbf{+30.0^\circ}$. (The $m=-3$ order sits at $-1.5 k_0$, evanescent!)
   - **Reverse incidence** from $\theta_i = +30.0^\circ$ ($k_{x,\text{in}} = -0.5 k_0$) at **$28.1\text{ GHz}$**: Dominant $m = +1$ harmonic maps to **$28.2\text{ GHz}$** and $k_{x,\text{out}} = -0.5 k_0 - 0.5 k_0 = -1.0 k_0$ (grazing at $-90^\circ$); the $m = -3$ order sits at $-2.0 k_0$ (evanescent). Because $a_{-1} = 0$, **zero** coherent energy returns to $(0^\circ,\, 28.0\text{ GHz})$—breaking single-frequency reciprocity using ordinary reciprocal PIN diodes [@zhang2018; @zhang2021]!

## Paper-Review Red Flags

1. **"Magnet-free passive linear metasurface isolator" relying solely on chiral, twisted, or asymmetric geometry:** Immediately flag as a direct violation of L09. Require the full $4\times 4$ polarized $\mathbf{S}$-matrix ($\mathbf{T}^+$ and $\mathbf{T}^-$ across all input polarizations) rather than a single-polarization forward/backward ratio [@jalas2013].
2. **"Self-biased nonlinear optical isolator" tested only with alternating forward-then-backward single-port sweeps:** Demand a **simultaneous** strong-forward + weak-backward probe simulation/measurement to audit Shi–Yu–Fan dynamic reciprocity [@shi2015].
3. **Passive CST/HFSS/PINN surrogate outputs violating $|S_{11}|^2 + |S_{21}|^2 \le 1$ or $S_{21} \neq S_{12}$:** Spurious gain ($>0\text{ dB}$) or asymmetry in a passive LTI unit-cell simulation almost always signals coarse mesh error, missing Floquet-port de-embedding, unconverged PML boundaries, or an unconstrained neural-network surrogate!
4. **Claiming "simultaneous nonreciprocal transmission *without* frequency shift" from a single-layer thin STC sheet:** A single traveling-wave phase-modulated layer shifts frequency by $m f_m$; returning to the original carrier frequency $\omega_0$ requires cascaded tandem modulators or dual-resonance indirect transitions [@sounas2017].
5. **Conflating *absorptive loss* or *front-vs-back reflection asymmetry* ($R_{11} \neq R_{22}$) with nonreciprocity:** Remember omega-bianisotropic and lossy asymmetric absorbers routinely achieve $|S_{11}| \neq |S_{22}|$ (e.g., $S_{11} = 0$ on the absorber side, $|S_{22}| = 1$ on the PEC side!) while strictly obeying **$S_{21} = S_{12}$** and $\mathbf{S} = \mathbf{S}^T$!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-25 | Expanded to complete flagship limit article with full Lorentz reaction & Poynting unitarity proofs (`e^{+jωt}`), TR-symmetry vs. reciprocity distinction, dynamic reciprocity warning for nonlinear isolators, custom two-panel SVG schematic & 2×2 classification matrix, SI symbol table, audit & workaround tables, exact chiral-slab & 28 GHz STC worked examples, and paper-review red flags. |
