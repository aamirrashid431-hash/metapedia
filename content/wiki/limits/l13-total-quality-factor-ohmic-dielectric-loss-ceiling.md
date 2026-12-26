---
id: 'L13'
type: 'limit'
slug: 'total-quality-factor-ohmic-dielectric-loss-ceiling'
title: 'Total Quality Factor & Ohmic/Dielectric Loss Ceiling'
short_title: 'Total Quality Factor & Ohmic/Dielectric…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'complete'
last_updated: '2026-12-26'
summary: 'Parallel decay rates enforce 1/Q_tot = 1/Q_rad + 1/Q_abs (with Q_abs⁻¹ = η_e tan δ + Q_cond⁻¹). Even when a q-BIC drives Q_rad → ∞, FR-4 (tan δ ≈ 0.02 ⇒ Q_abs ≤ 50) clamps total Q_tot below 50 and destroys radiation efficiency.'
core_equation: '\frac{1}{Q_{\text{tot}}} = \frac{1}{Q_{\text{rad}}} + \frac{1}{Q_{\text{abs}}} \;\;;\qquad \frac{1}{Q_{\text{abs}}} = \eta_e \tan\delta + \frac{1}{Q_{\text{cond}}}'
prerequisites: ['C01', 'C15']
related_concepts: ['C12', 'C15', 'C16', 'C19', 'C21', 'C43', 'C54', 'C55', 'C84']
related_limits: ['L01', 'L02', 'L03', 'L06', 'L12', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['koshelev2018', 'hsu2016', 'fan2003', 'rybin2017', 'cong2019', 'kang2023', 'khurgin2015', 'tassin2012', 'krupka2006', 'sievenpiper1999', 'radi2015']
aliases: ['Q-Factor Loss Ceiling', 'Substrate Loss Tangent Limit', 'q-BIC Absorption Saturation', 'Radiation Efficiency Limit']
---

## Exact Bound / Law

In any linear, time-invariant resonant metasurface, meta-atom, or [[C55|quasi-bound state in the continuum (q-BIC)]], total stored energy decays simultaneously into **external far-field radiation** (rate $\gamma_{\text{rad}} = \omega_0 / [2 Q_{\text{rad}}]$) and **internal dissipation** (rate $\gamma_{\text{abs}} = \omega_0 / [2 Q_{\text{abs}}]$). Because decay rates add in parallel, the measured loaded (total) quality factor $Q_{\text{tot}}$ is strictly capped below *both* the radiative $Q_{\text{rad}}$ and the absorptive (unloaded material) ceiling $Q_{\text{abs}}$ [@fan2003; @koshelev2018; @kang2023]:

$$
\frac{1}{Q_{\text{tot}}} \;=\; \frac{1}{Q_{\text{rad}}} + \frac{1}{Q_{\text{abs}}} \qquad \Longrightarrow \qquad Q_{\text{tot}} \;=\; \frac{Q_{\text{rad}}\,Q_{\text{abs}}}{Q_{\text{rad}} + Q_{\text{abs}}} \;<\; \min\!\bigl(Q_{\text{rad}},\, Q_{\text{abs}}\bigr)
$$

Decomposing internal absorption into **dielectric loss** (loss tangent $\tan\delta = \varepsilon''/\varepsilon'$ under the $e^{+j\omega t}$ convention $\varepsilon = \varepsilon_0\varepsilon_r(1 - j\tan\delta)$) and **ohmic conductor loss** (surface resistance $R_s = \sqrt{\pi f \mu_0 / \sigma} = 1/(\sigma\delta_s)$) yields the universal engineering ceiling:

$$
\frac{1}{Q_{\text{abs}}} \;=\; \frac{1}{Q_{\text{diel}}} + \frac{1}{Q_{\text{cond}}}, \qquad Q_{\text{diel}} \;=\; \frac{1}{\eta_e\,\tan\delta} \;\ge\; \frac{1}{\tan\delta} \quad \bigl(\text{for } \eta_e \le 1\bigr)
$$

where $\eta_e \in [0, 1]$ is the electric-energy filling factor inside the lossy dielectric. Consequently, **radiation efficiency** $\eta_{\text{rad}}$ and **single-port resonant reflection** $|\Gamma(\omega_0)|^2$ (for a PEC-backed resonator) are locked tightly to the ratio $Q_{\text{rad}} / Q_{\text{abs}}$ [@fan2003; @radi2015]:

$$
\eta_{\text{rad}} \;=\; \frac{Q_{\text{tot}}}{Q_{\text{rad}}} \;=\; \frac{1}{1 + Q_{\text{rad}}/Q_{\text{abs}}}, \qquad \Gamma(\omega_0) \;=\; \frac{Q_{\text{abs}} - Q_{\text{rad}}}{Q_{\text{abs}} + Q_{\text{rad}}}
$$

**The core audit rule:** Even when symmetry-broken [[C55|q-BIC]] engineering sends $Q_{\text{rad}} \propto \alpha_{\text{asym}}^{-2} \to \infty$ [@koshelev2018; @cong2019], standard **FR-4 ($\tan\delta \approx 0.020 \implies Q_{\text{abs}} \approx 50$)** caps total measured $Q_{\text{tot}} \le 50$ (if $\eta_e \approx 1$), collapsing resonant contrast and killing high-$Q$ sensing, filtering, and Huygens' lens efficiency!

![Two-panel plot quantifying the Total Quality Factor & Ohmic/Dielectric Loss Ceiling (L13). Left: log–log plot of total measured Q_tot vs. radiative Q_rad across four practical substrates—FR-4 (tan δ = 0.020, Q_abs = 50 ceiling, crimson), Rogers RO4350B (0.0037, Q_abs = 270, gold), Rogers RT/duroid 5880 (0.0009, Q_abs = 1,111, slate blue), and fused silica/quartz (0.0001, Q_abs = 10,000, emerald)—showing the target Q = 120 lying strictly above FR-4's ceiling. Right: radiation efficiency η_rad (solid navy) and single-port resonant reflection |Γ(ω₀)|² (dashed crimson) vs. coupling ratio Q_rad/Q_abs, delineating over-coupled (antennas/lenses), critically coupled (perfect absorber A = 1 at Q_rad = Q_abs), and loss-limited (dead q-BIC) regimes.](diagrams/l13-total-quality-factor-ohmic-dielectric-loss-ceiling.svg)

## Physical Origin & Proof Sketch

### 1. Energy-Balance Definition & Additive Power Dissipation
By fundamental definition, the quality factor of a mode oscillating at angular frequency $\omega_0$ with time-averaged total stored electromagnetic energy $U_{\text{stored}} = U_e + U_m$ (at resonance $U_e = U_m$) is $Q \equiv \omega_0 U_{\text{stored}} / P_{\text{loss,tot}}$. Because the total power leaving the resonator equals the sum of independent channels—far-field radiation $P_{\text{rad}}$, volumetric dielectric heating $P_{\text{diel}}$, and surface ohmic Joule heating $P_{\text{cond}}$—their inverses add directly:

$$
\frac{1}{Q_{\text{tot}}} \;=\; \frac{P_{\text{rad}} + P_{\text{diel}} + P_{\text{cond}}}{\omega_0 U_{\text{stored}}} \;=\; \frac{1}{Q_{\text{rad}}} + \frac{1}{Q_{\text{diel}}} + \frac{1}{Q_{\text{cond}}}
$$

Evaluating $P_{\text{diel}}$ and $P_{\text{cond}}$ under **$e^{+j\omega t}$** ($\varepsilon = \varepsilon_0\varepsilon_r(1 - j\tan\delta)$, $\delta_s = 1/\sqrt{\pi f \mu_0 \sigma}$):

$$
P_{\text{diel}} = \frac{\omega_0}{2}\int_{V_d} \varepsilon_0 \varepsilon_r \tan\delta\,|\mathbf{E}|^2\,dV \;\implies\; \frac{1}{Q_{\text{diel}}} = \tan\delta \cdot \underbrace{\frac{\int_{V_d}\varepsilon_0\varepsilon_r|\mathbf{E}|^2\,dV}{2\,U_{\text{stored}}}}_{\eta_e\;\text{(filling factor)}}
$$

*(Note: at resonance $2 U_{\text{stored}} = 2 U_e = \int_{\text{all}} \varepsilon_0 \varepsilon_r |\mathbf{E}|^2\,dV$, so $\eta_e \in [0, 1]$ is the exact fraction of total electric energy residing inside the lossy dielectric! When fields reside mostly in the substrate, $\eta_e \approx 0.8\text{–}1.0 \implies Q_{\text{diel}} \approx 1/\tan\delta$. In hollow air-core cavities or suspended membranes, $\eta_e \ll 1$, legitimately pushing $Q_{\text{diel}}$ well above $1/\tan\delta$.)*

For metallic surfaces with tangential magnetic field $\mathbf{H}_\parallel$, ohmic dissipation is $P_{\text{cond}} = \frac{1}{2} R_s \oint_{S_m} |\mathbf{H}_\parallel|^2\,dS$, yielding:

$$
Q_{\text{cond}} \;=\; \frac{\omega_0 \mu_0 \int |\mathbf{H}|^2\,dV}{R_s \oint_{S_m} |\mathbf{H}_\parallel|^2\,dS} \;\sim\; \frac{G}{\delta_s}
$$

where $G$ is a characteristic volume-to-surface-area length scale (e.g., $G \sim h$ for parallel-plate modes in a substrate of height $h$). As frequency rises from microwave to THz and visible, skin depth shrinks ($\delta_s \propto f^{-1/2}$) while metal kinetic inductance and electron–phonon/Landau damping dominate—imposing an **intrinsic optical plasmonic $Q$ ceiling of $\sim 10\text{–}100$** independent of shape [@khurgin2015; @tassin2012]!

### 2. Temporal Coupled-Mode Theory (TCMT) & Critical-Coupling Extinction
From [[C15|TCMT]] [@fan2003], a single-port (PEC-backed) resonator of amplitude $a(t) \propto e^{+j\omega t}$ obeys $\frac{da}{dt} = (j\omega_0 - \gamma_{\text{rad}} - \gamma_{\text{abs}}) a + \sqrt{2\gamma_{\text{rad}}}\,s^+$, with outgoing wave $s^- = -s^+ + \sqrt{2\gamma_{\text{rad}}}\,a$ (assuming direct background reflection $-1$). Solving in steady state at $\omega = \omega_0$ yields:

$$
\Gamma(\omega) = -1 + \frac{2\gamma_{\text{rad}}}{j(\omega - \omega_0) + \gamma_{\text{rad}} + \gamma_{\text{abs}}} \qquad \Longrightarrow \qquad \Gamma(\omega_0) = \frac{\gamma_{\text{rad}} - \gamma_{\text{abs}}}{\gamma_{\text{rad}} + \gamma_{\text{abs}}} \quad\text{or}\quad \frac{Q_{\text{abs}} - Q_{\text{rad}}}{Q_{\text{abs}} + Q_{\text{rad}}}
$$

*(Checking signs carefully: when $Q_{\text{rad}} \ll Q_{\text{abs}}$ [over-coupled, lossless antenna], $\Gamma(\omega_0) \to +1$, $|\Gamma| = 1$ [zero absorption]; when **$Q_{\text{rad}} = Q_{\text{abs}}$ [critical coupling]**, $\Gamma(\omega_0) = 0$ and absorption hits **$A = 100\%$** [@radi2015]; and when $Q_{\text{rad}} \gg Q_{\text{abs}}$ [under-coupled q-BIC!], $\Gamma(\omega_0) \to -1$—the resonance *fades completely into the background*, losing modulation depth!)*

### 3. Why q-BIC Asymmetry Hits a Hard Wall
For a symmetry-protected [[C55|q-BIC]] meta-atom with geometric asymmetry parameter $\alpha$ (e.g., bar tilt angle $\theta$ so $\alpha = \sin\theta$), radiative $Q$ diverges universally as [@koshelev2018; @cong2019]:

$$
Q_{\text{rad}}(\alpha) \;=\; \frac{Q_0}{\alpha^2} \qquad \Longrightarrow \qquad Q_{\text{tot}}(\alpha) \;=\; \frac{Q_0\,Q_{\text{abs}}}{Q_0 + \alpha^2 Q_{\text{abs}}}
$$

Setting $\alpha \to 0$ drives $Q_{\text{tot}}$ flat to $Q_{\text{abs}}$, while peak resonance visibility drops to $1 - |\Gamma(\omega_0)|^2 = \frac{4 Q_{\text{rad}} Q_{\text{abs}}}{(Q_{\text{rad}} + Q_{\text{abs}})^2} \to 0$! Maximum resonant contrast occurs strictly at **$\alpha_{\text{crit}} = \sqrt{Q_0 / Q_{\text{abs}}}$**—*not* at $\alpha \to 0$!

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical Value / Range |
| :--- | :--- | :--- | :--- |
| $Q_{\text{tot}}$ | Total (loaded) measured quality factor | dimensionless | $5\text{–}50$ (FR-4); $10^2\text{–}10^5$ (low-loss dielectrics) |
| $Q_{\text{rad}}$ | Radiative (external leakage) quality factor | dimensionless | $\propto (ka)^{-3}$ ([[L03]]) or $\propto \alpha^{-2}$ ([[C55]]) |
| $Q_{\text{abs}}$ | Unloaded internal absorption quality factor | dimensionless | $(1/Q_{\text{diel}} + 1/Q_{\text{cond}})^{-1}$ |
| $\tan\delta$ | Dielectric loss tangent ($\varepsilon'' / \varepsilon'$, $e^{+j\omega t}$) | dimensionless | $0.020$ (FR-4); $0.0009$ (RT5880); $\sim 10^{-4}$ (quartz) |
| $\eta_e$ | Electric-energy filling factor in lossy dielectric | dimensionless | $0.7\text{–}1.0$ (grounded PCB); $0.05\text{–}0.3$ (suspended) |
| $R_s$ | Conductor surface resistance $1/(\sigma\delta_s)$ | $\Omega/\text{sq}$ | $26.1\;\text{m}\Omega/\text{sq}$ (Cu @ $10\;\text{GHz}$); $43.7\;\text{m}\Omega/\text{sq}$ ($28\;\text{GHz}$) |
| $\delta_s$ | Electromagnetic skin depth $1/\sqrt{\pi f \mu_0 \sigma}$ | $\text{m}$ | $0.66\;\mu\text{m}$ (Cu @ $10\;\text{GHz}$); $0.40\;\mu\text{m}$ ($28\;\text{GHz}$) |
| $\eta_{\text{rad}}$ | Radiation efficiency $Q_{\text{tot}} / Q_{\text{rad}}$ | dimensionless (%) | Require $Q_{\text{abs}} > 9 Q_{\text{rad}}$ for $\eta_{\text{rad}} > 90\%$ |
| $\alpha$ | Structural asymmetry parameter of a q-BIC | dimensionless | $\alpha_{\text{crit}} = \sqrt{Q_0 / Q_{\text{abs}}}$ (optimal contrast) |

## Regime of Validity & Related Bounds

- **Miniaturization + loss double squeeze ([[L03]]):** Shrinking a meta-atom to $ka = 0.25$ forces single-mode $Q_{\text{rad}} \ge 68$ via [[L03|Chu–Harrington]]. Placing that cell on FR-4 ($Q_{\text{abs}} \approx 50$) immediately caps efficiency at **$\eta_{\text{rad}} \le 50 / (68 + 50) = 42.4\%$**—over half of the RF power burns into substrate heat before it can radiate!
- **Huygens' transmitarrays & lenses ([[C14]], [[L07]]):** High-transmission resonant phase-shifting metasurfaces require $Q_{\text{rad}} \ll Q_{\text{abs}}$ (typically $Q_{\text{abs}} \ge 10\text{–}20\,Q_{\text{rad}}$) to hold per-layer insertion loss under $0.2\text{–}0.4\;\text{dB}$. FR-4 is structurally unsuitable for sharp high-$Q$ transmitarrays or narrowband filters!
- **Absorbers deliberately exploit critical coupling ([[L06]], [[C43]]):** In contrast to antennas and filters, metamaterial absorbers *want* $Q_{\text{rad}} = Q_{\text{abs}}$ so $\Gamma(\omega_0) = 0$! On lossy FR-4, matching $Q_{\text{rad}} \approx 50$ easily gives $>99\%$ narrowband absorption—which is why FR-4 excels for absorbers but fails for high-$Q$ sensors and antennas!
- **Finite-array truncation & inhomogeneity ([[L15]], [[C83]]):** In measured [[C55|q-BIC]] arrays, finite aperture size $L_{\text{panel}}$, surface roughness, and lithographic variance add an effective scattering channel $1/Q_{\text{scat}}$ in parallel ($1/Q_{\text{tot}} = 1/Q_{\text{rad}} + 1/Q_{\text{abs}} + 1/Q_{\text{scat}}$), further capping practical $Q_{\text{tot}}$ [@rybin2017; @kang2023].
- **Broadband conductor limits ([[L12]]):** At optical/IR frequencies, $\varepsilon''$ and free-electron relaxation directly cap $Q_{\text{abs}} \le \omega\,|d\varepsilon'/d\omega| / (2\varepsilon'')$ [@khurgin2015; @tassin2012], which links L13 directly to [[L12|Miller's material FOM]].

## Quantitative Engineering Audit Table

| Substrate / Platform (typ. $10\;\text{GHz}$) | $\varepsilon_r$ | $\tan\delta$ | $Q_{\text{abs}} \approx 1/\tan\delta$ | If $Q_{\text{rad}} = 120$: $Q_{\text{tot}}$ | $\eta_{\text{rad}}$ (%) | Recommended Use |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Standard FR-4** | $4.40$ | $0.0200$ | **$50$** | **$35.3$** | **$29.4\%$** | Broadband absorbers ([[C46]]), low-$Q$ demos |
| **Rogers RO4350B** | $3.48$ | $0.0037$ | **$270$** | $83.1$ | $69.3\%$ | Commercial RF arrays & filters ($Q \lesssim 40$) |
| **Rogers RO4003C** | $3.38$ | $0.0027$ | **$370$** | $90.6$ | $75.5\%$ | Low-cost transmitarrays / RIS ($< 20\;\text{GHz}$) |
| **Rogers RT/duroid 5880** | $2.20$ | $0.0009$ | **$1{,}111$** | **$108.3$** | **$90.3\%$** | High-$Q$ RF/mmWave filters, phased arrays |
| **High-Resistivity Si** | $11.7$ | $0.0002$ | **$5{,}000$** | $117.2$ | $97.7\%$ | THz / all-dielectric q-BIC & Mie optics |
| **Fused Silica / Quartz** | $3.78$ | $0.0001$ | **$10{,}000$** | **$118.6$** | **$98.8\%$** | Ultra-high-$Q$ q-BIC sensing & photonics |
| **Alumina ($99.6\%\;\text{Al}_2\text{O}_3$)** | $9.80$ | $0.0001$ | **$10{,}000$** | $118.6$ | $98.8\%$ | Compact high-$Q$ microwave dielectric resonators |

*Note: Datasheet $\tan\delta$ values depend on frequency, resin content, glass-weave style, and humidity; for ultra-low-loss ceramics ($Q_{\text{diel}} > 10^3$), cavity/split-post resonator characterization [@krupka2006] plus copper surface roughness ($R_{\text{rms}} \sim 0.5\text{–}2\;\mu\text{m}$ vs. $\delta_s = 0.66\;\mu\text{m}$ at $10\;\text{GHz}$) often sets the true $Q_{\text{cond}}$ ceiling!*

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Raises $Q_{\text{abs}}$ | Secondary Limit / Trade-Off |
| :--- | :--- | :--- |
| **Switch to ultra-low-loss substrates** | Moving FR-4 $\to$ RT/duroid 5880 or quartz lifts $Q_{\text{diel}}$ by $22\times$ to $200\times$ | $5\text{–}20\times$ higher PCB cost; PTFE/ceramic machining difficulty |
| **Reduce dielectric filling factor $\eta_e$** | Suspend resonators on air gaps, foam spacers, or thin membranes ($\eta_e \sim 0.1$) | Mechanical fragility; slightly taller stackup |
| **Eliminate metals (all-dielectric Mie / q-BIC)** | Removes skin-depth ohmic loss $Q_{\text{cond}}$ completely [@rybin2017; @koshelev2018] | Requires high-index ceramics/Si; bulkier than subwavelength metal patches at $< 10\;\text{GHz}$ |
| **Low-roughness / silver-plated copper or superconductors** | Minimizes $R_s$ (eliminating roughness factor $1\text{–}2\times$ at mmWave/THz) [@tassin2012] | Cryogenic cooling needed for superconductors (no room-temp advantage for high-$T_c$ at optical $\omega$ [@tassin2012]) |
| **Tune q-BIC to critical coupling ($\alpha_{\text{crit}}$)** | Maximizes resonant signal contrast / sensing FoM right at $Q_{\text{rad}} = Q_{\text{abs}}$ instead of chasing $\alpha \to 0$ | Caps $Q_{\text{tot}}$ at $Q_{\text{abs}}/2$ |

## Worked Numerical Example

**Problem:** An X-band ($f_0 = 10.0\;\text{GHz}$) refractive-index sensor metasurface targets a loaded resonance quality factor of **$Q_{\text{tot}} = 120$** using copper meta-atoms (conductivity $\sigma = 5.8\times 10^7\;\text{S/m}$, thickness $35\;\mu\text{m}$) on a $1.6\;\text{mm}$ dielectric substrate.
- **(a)** Prove whether $Q_{\text{tot}} = 120$ is physically possible on **FR-4** ($\tan\delta = 0.020$, assume $\eta_e \approx 0.90$), and find the maximum achievable $\eta_{\text{rad}}$ if the designer engineers $Q_{\text{rad}} = 120$.
- **(b)** Repeat on **Rogers RT/duroid 5880** ($\tan\delta = 0.0009$, $\eta_e \approx 0.90$), including estimated copper skin-depth loss ($Q_{\text{cond}} \approx h/\delta_s$ for a rough parallel-plate cavity bound, halved to account for surface roughness).
- **(c)** Find the optimal q-BIC asymmetry ratio $Q_{\text{rad}}/Q_{\text{abs}}$ and corresponding $Q_{\text{tot}}$ that maximizes reflection-dip contrast on RO4350B ($\tan\delta = 0.0037$, $\eta_e = 1.0$).

**Solution:**
1. **FR-4 audit:**
   With $\eta_e = 0.90$, $Q_{\text{diel}} = 1 / (0.90 \times 0.020) = \mathbf{55.6}$ (or $50.0$ for $\eta_e = 1$). Even with zero copper loss ($Q_{\text{cond}} \to \infty$) and zero radiation ($Q_{\text{rad}} \to \infty$), $Q_{\text{tot}} < 55.6 < 120$—so **$Q_{\text{tot}} = 120$ is physically impossible on FR-4!** Designing $Q_{\text{rad}} = 120$ yields only:
   $$
   Q_{\text{tot}} = \frac{120 \times 55.6}{120 + 55.6} = \mathbf{38.0}, \qquad \eta_{\text{rad}} = \frac{38.0}{120} = \mathbf{31.6\%}
   $$
   *(At $\eta_e = 1$, $Q_{\text{tot}} = 35.3$ and $\eta_{\text{rad}} = 29.4\%$—matching Track B Module 1!)*
2. **Rogers RT/duroid 5880 audit:**
   Dielectric ceiling: $Q_{\text{diel}} = 1 / (0.90 \times 0.0009) = \mathbf{1{,}235}$. Copper skin depth at $10\;\text{GHz}$ is $\delta_s = 1/\sqrt{\pi(10^{10})(4\pi\times 10^{-7})(5.8\times 10^7)} = \mathbf{0.661\;\mu\text{m}}$ ($R_s = 26.1\;\text{m}\Omega/\text{sq}$). For $h = 1.6\;\text{mm}$, $h/\delta_s = 2{,}421$; accounting for a $2\times$ roughness penalty gives $Q_{\text{cond}} \approx \mathbf{1{,}210}$. Combining loss channels:
   $$
   \frac{1}{Q_{\text{abs}}} = \frac{1}{1{,}235} + \frac{1}{1{,}210} \implies Q_{\text{abs}} \approx \mathbf{611}
   $$
   Notice that on RT/duroid 5880, **copper roughness loss rivals dielectric loss!** Choosing $Q_{\text{rad}} = 149.3$ gives $Q_{\text{tot}} = 120$ with $\eta_{\text{rad}} = 120/149.3 = \mathbf{80.4\%}$! *(And if $Q_{\text{rad}} = 120$, $Q_{\text{tot}} = 100.3$, $\eta_{\text{rad}} = 83.6\%$.)*
3. **Optimal q-BIC contrast on RO4350B:**
   With $Q_{\text{abs}} = 1/0.0037 = 270$, peak dip contrast $1 - |\Gamma(\omega_0)|^2 = 100\%$ occurs precisely at **critical coupling $Q_{\text{rad}} = Q_{\text{abs}} = 270$**, delivering a loaded quality factor of **$Q_{\text{tot}} = 270 / 2 = 135$** (not $\to \infty$!).

## Paper-Review Red Flags

1. **Simulated $Q > 10^3$ metasurface on "FR-4" with lossless defaults:** In CST/HFSS, leaving substrate `tan δ = 0` or conductor set to `PEC` hides $Q_{\text{abs}} \approx 50$ completely! Always check whether `lossy FR-4` and finite copper conductivity (`σ = 5.8×10⁷ S/m`) plus roughness were enabled before trusting sharp spectral spikes.
2. **Claiming "infinite-$Q$ sensing" by plotting $Q_{\text{rad}}$ from an eigenmode solver alone:** Eigenmode simulations ignoring $\tan\delta$, finite-array leakage, and fabrication roughness hide the flat plateau at $Q_{\text{abs}}$ [@koshelev2018; @kang2023]. Always ask for *loaded* measured $Q_{\text{tot}}$ and *resonance dip depth* together!
3. **Comparing experimental $Q_{\text{tot}}$ at microwave vs. visible without flagging substrate/metal losses:** Noble-metal plasmonic structures at visible wavelengths suffer intrinsic Drude/interband damping ($Q_{\text{abs}} \sim 10\text{–}50$) regardless of geometry [@khurgin2015].
4. **High-efficiency transmitarray or beam-steerer on thick lossy FR-4:** Resonant unit cells with narrowband $Q_{\text{rad}} \gtrsim 20$ on FR-4 ($\eta_{\text{rad}} \le 71\%$) lose $1.5\text{–}5\;\text{dB}$ per layer straight to dielectric heating!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-26 | Expanded to complete flagship limit article with parallel-decay derivation (`e^{+jωt}`), energy filling factor `η_e`, copper skin-depth `Q_cond`, TCMT critical coupling & q-BIC asymmetry saturation, custom two-panel SVG (`Q_tot` vs `Q_rad` for 4 substrates + `η_rad`/`|Γ(ω₀)|²` regimes), 7-substrate audit table, workarounds, X-band FR-4/RT5880/RO4350B worked example, and paper-review red flags. |
