---
id: 'C19'
type: 'concept'
slug: 'transmission-line-multi-branch-rlc-equivalent-circuit-modeling'
title: 'Transmission-Line & Multi-Branch RLC Equivalent Circuit Modeling (ECM)'
short_title: 'Transmission-Line & Multi-Branch RLC…'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Core'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Models patterned metasurface layers as parallel series-RLC admittances cascaded with oblique TE/TM transmission-line slabs—giving instant Smith Chart matching intuition and sub-millisecond design screening (implemented in MetaLab).'
core_equation: 'Y_{\text{in}}(\omega,\theta) = \sum_{m=1}^{M}\left[R_m + j\left(\omega L_m - \frac{1}{\omega C_m}\right)\right]^{-1} + \frac{1}{j\eta_d(\theta)\tan(k_{z,d} h)}'
prerequisites: ['C02', 'C04', 'C10']
related_concepts: ['C08', 'C16', 'C20', 'C43', 'C44', 'C46', 'C48', 'C49']
related_limits: ['L01', 'L02', 'L03', 'L04', 'L06', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?preset=xband-fr4&theta=0']
blog_links: []
references: ['costa2010', 'costa2012', 'langley1982', 'luukkonen2008', 'wang2023', 'rashid2026', 'rozanov2000']
aliases: ['ECM', 'Equivalent Circuit Model', 'RLC Metasurface Model', 'Transmission-Line Model', 'Multi-Branch Absorber ECM', 'Smith Chart Matching']
---

## Lead Definition

**Transmission-Line & Multi-Branch RLC Equivalent Circuit Modeling (ECM)** reduces a stratified planar metasurface—containing one or more patterned metallic sheets over lossy dielectric spacers and an optional PEC ground plane—to an analytical 1D microwave network of **cascaded transmission-line segments** shunted by **parallel series-$RLC$ admittances** [@langley1982; @costa2010; @costa2012]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Rather than waiting minutes per sweep in 3D full-wave solvers (CST/HFSS), ECM executes in **sub-milliseconds**, exposing the exact impedance-matching trajectory on the **Smith Chart**, separating substrate dielectric loss ($\tan\delta$) from copper/lumped-resistor loss ($R_m$), and guiding systematic single-band, dual-band, and multi-band absorber/FSS synthesis—forming the real-time simulation kernel of [MetaLab](https://aamirrashid431-hash.github.io/metalab/) [@wang2023; @rashid2026].

## Physical Intuition & Mechanism

Every physical element inside a sub-wavelength ($p \ll \lambda_0$, [[C07]]) unit cell maps directly to a lumped or distributed circuit primitive:

- **Metallic trace inductance ($L_m$):** Narrow conductive loops, rings, or inductive strips carry flowing surface current $\mathbf{J}_s$, storing magnetic near-field energy ($Z_L = j\omega L_m$).
- **Inter-element gap capacitance ($C_m$):** Narrow slots or gaps between adjacent patches/rings accumulate opposite surface charges, storing electric near-field energy ($Z_C = 1/[j\omega C_m]$).
- **Ohmic & lumped loss resistance ($R_m$):** Finite copper sheet resistance, skin-depth losses ([[C22]]), resistive ink/ITO films, or soldered SMD chip resistors dissipate real power ($R_m > 0$).
- **Multi-mode resonators (parallel branches):** Nested concentric rings, split loops, or Jerusalem crosses support $M$ distinct current paths operating as **$M$ series-$RLC$ branches in parallel**—each branch passing through its own series self-resonant frequency (SRF) $f_{\text{SRF},m} = 1/[2\pi\sqrt{L_m C_m}]$ [@costa2012; @rashid2026].
- **Dielectric spacer & ground plane ($Z_d$):** A finite-thickness dielectric slab of thickness $h$ behaves as a short transmission line of characteristic impedance $\eta_d(\theta)$ and propagation constant $k_{z,d}(\theta)$. When backed by a PEC ground plane ($h < \lambda_d/4$), it presents an **inductive shunt reactance** $Z_d \approx j\omega\mu_0 h$—which cancels the **capacitive** region of an $RLC$ branch operating *below* its SRF to achieve perfect impedance matching ($Z_{\text{in}} = \eta_0$, $A = 100\%$) [@costa2010]!

On the **Smith Chart**, $A \ge 90\%$ absorption ($|\Gamma| \le \sqrt{0.1} \approx 0.316$, $S_{11} \le -10\;\text{dB}$) corresponds to a compact circle centered at the origin ($z_{\text{in}} = 1$). Every additional $RLC$ branch adds a **loop/cusp** pulling the impedance locus back inside the $90\%$ circle across another target band—subject strictly to [[L01|Rozanov's causal area budget]] and [[L02|Bode–Fano]].

![Two-panel schematic of Transmission-Line & Multi-Branch RLC Equivalent Circuit Modeling (C19). Left: parallel M-branch RLC metasurface admittance shunted across a short-circuited oblique TE/TM grounded dielectric slab transmission line, above the exact 4–14 GHz Smith Chart reflection locus for a 1-branch 10 GHz FR-4 absorber and a 2-branch dual-band (6 & 10 GHz) FR-4 absorber entering the shaded A ≥ 90% (|Γ| ≤ 0.316) circle. Right: exact absorption spectra A(f) on 1.6 mm FR-4 comparing 1-branch normal incidence (−10 dB BW: 13.3%), 2-branch dual-band (100% peaks at both 6.0 and 10.0 GHz), and oblique 45° TE (96.9%) / TM (94.8%) retention.](diagrams/c19-transmission-line-multi-branch-rlc-equivalent-circuit-modeling.svg)

## Mathematical Formulation

### 1. Multi-Branch Sheet Admittance & Grounded Input Impedance ($e^{+j\omega t}$)
A patterned planar metasurface containing $M$ decoupled resonant modes presents the complex sheet admittance:

$$
Y_s(\omega) = \sum_{m=1}^{M} Y_m(\omega) = \sum_{m=1}^{M} \frac{1}{R_m + j\!\left(\omega L_m - \dfrac{1}{\omega C_m}\right)}
$$

For a single-layer PEC-backed structure on a dielectric slab of complex permittivity $\varepsilon_{r,c} = \varepsilon_r(1 - j\tan\delta)$ and thickness $h$, oblique plane-wave illumination at angle $\theta$ sets $k_{z,d} = k_0\sqrt{\varepsilon_{r,c} - \sin^2\theta}$. Using the polarization-dependent wave impedances:

$$
\eta_0^{\text{TE}} = \frac{\eta_0}{\cos\theta}, \quad \eta_d^{\text{TE}} = \frac{\omega\mu_0}{k_{z,d}}; \qquad
\eta_0^{\text{TM}} = \eta_0\cos\theta, \quad \eta_d^{\text{TM}} = \frac{k_{z,d}}{\omega\varepsilon_0\varepsilon_{r,c}}
$$

the grounded slab input impedance and total input admittance at the top interface ($z = 0$) are [@costa2010; @luukkonen2008]:

$$
Z_d^{(p)}(\omega, \theta) = j\,\eta_d^{(p)}\tan(k_{z,d} h), \qquad
Y_{\text{in}}^{(p)}(\omega, \theta) = Y_s(\omega, \theta) + \frac{1}{Z_d^{(p)}(\omega, \theta)}
$$

The reflection coefficient and power absorption follow directly ($T = 0$ due to solid PEC ground):

$$
\Gamma^{(p)}(\omega, \theta) = \frac{1 - \eta_0^{(p)} Y_{\text{in}}^{(p)}}{1 + \eta_0^{(p)} Y_{\text{in}}^{(p)}}, \qquad
A^{(p)}(\omega, \theta) = 1 - \left|\Gamma^{(p)}(\omega, \theta)\right|^2
$$

*(Note: For **unbacked / transmissive** multilayer FSSs or [[C45|Jaumann stacks]], replace the shorted stub with standard $2\times 2$ **ABCD transfer matrices**—cascading shunt admittance matrices $\begin{pmatrix} 1 & 0 \\ Y_{s,k} & 1 \end{pmatrix}$ and dielectric spacer line matrices $\begin{pmatrix} \cos(k_{z,k} h_k) & j\eta_{d,k}\sin(k_{z,k} h_k) \\ j\eta_{d,k}^{-1}\sin(k_{z,k} h_k) & \cos(k_{z,k} h_k) \end{pmatrix}$ to obtain $R, T$, and $A = 1 - |R|^2 - |T|^2$ cleanly!)*

### 2. Exact Single-Frequency Synthesis & Why Branches Couple!
To synthesize **perfect absorption** ($\Gamma = 0$, $Y_{\text{in}} = 1/\eta_0$) at target frequency $\omega_0$ with a single $RLC$ branch on a fixed slab $Y_d(\omega_0) = G_d + jB_d$ ($B_d < 0$, inductive):

$$
Y_{s,\text{req}} = \left(\frac{1}{\eta_0} - G_d\right) - j B_d \;\equiv\; G_s + j B_s \;\Longrightarrow\; R = \frac{G_s}{G_s^2 + B_s^2}, \qquad X = \frac{-B_s}{G_s^2 + B_s^2}
$$

Because $B_s > 0$ (capacitive), the branch must satisfy $\omega_0 L - \frac{1}{\omega_0 C} = X < 0$, meaning **perfect absorption occurs *below* the branch's series self-resonance** ($f_0 < f_{\text{SRF}}$)—a crucial subtlety missed by novices who assume $f_0 = 1/[2\pi\sqrt{LC}]$! In fact, as soon as $M \ge 2$ branches are connected in parallel, **Branch 1 crosses *above* $f_{\text{SRF},1}$ at Branch 2's frequency $f_2$**, presenting an inductive/lossy parasitic admittance $Y_1(\omega_2)$ that detunes naive independent synthesis and requires iterative co-optimization (shown in the worked example below!).

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $R_m, L_m, C_m$ | Branch resistance, inductance, capacitance | $\Omega$, $\text{H}$, $\text{F}$ | Lumped equivalent of the $m$-th meta-atom current mode |
| $f_{\text{SRF},m}$ | Series self-resonant frequency of branch $m$ | $\text{Hz}$ | $1/[2\pi\sqrt{L_m C_m}]$; lies *above* absorption peak on thin slab |
| $Y_s, Y_d, Y_{\text{in}}$ | Sheet, grounded-slab, & total admittances | $\text{S}$ | Parallel sum at top plane $z = 0$ |
| $\eta_0^{(p)}, \eta_d^{(p)}$ | Oblique free-space / slab wave impedances | $\Omega$ | Polarization $p \in \{\text{TE}, \text{TM}\}$ |
| $\Gamma, A$ | Complex reflection coeff. & absorptance | — | $A = 1 - |\Gamma|^2$ (PEC-backed, $T = 0$) |

## Regime of Validity & Physical Limits

- **Single-mode homogenization & Floquet cutoff ([[C07]], [[L04]]):** The standard 1D transmission-line ECM tracks *only* the fundamental $(0, 0)$ propagating Floquet mode. It loses accuracy once unit-cell period approaches $p \gtrsim \lambda_0/3$ or enters the [[C18|Wood–Rayleigh]] / [[L04]] regime—and **fails silently** if inter-layer spacer thickness $h \lesssim p/(2\pi)$ allows higher-order evanescent modes to couple between stacked metallic sheets [@costa2012].
- **Causal & matching bounds ([[L01]], [[L02]]):** Adding more parallel $RLC$ branches cannot bypass [[L01|Rozanov's integral]] ($\int \ln(1/|\Gamma|)d\lambda \le 2\pi^2\mu_s h$) or [[L02|Bode–Fano]]! Spreading $M$ branches across a fixed $h = 1.6\;\text{mm}$ FR-4 board either splits bandwidth into discrete narrow bands (like the 6-band design in [@rashid2026]) or forces shallow matching dips.
- **Parasitic angular shift & Foster's theorem ([[C08]], [[C20]]):** Lumped frequency-independent $(R_m, L_m, C_m)$ obey Foster's reactance slope ($dX/d\omega > 0$) and omit angular capacitance/inductance scaling unless the analytical Luukkonen corrections ([[C10]]) are inserted [@luukkonen2008].
- **Free-standing 50% ceiling ([[L06]]):** Removing the PEC ground plane replaces $Y_d$ with free-space admittance $1/\eta_0$, capping absorption strictly at $50\%$.
- **Ohmic/dielectric partition & high-$Q$ ceiling ([[L13]]):** Extracting $R_m$ from full-wave $S$-parameters bundles copper loss and radiation/coupling artifacts together; on thin FR-4, $G_d = \operatorname{Re}(Y_d)$ sets a floor on loss even if $R_m \to 0$.

## Design Guidelines & Engineering Trade-offs

| ECM / Absorber Strategy | Number of Branches $M$ | Typical $h / \lambda_0$ | $-10\;\text{dB}$ BW | Ideal Application |
| :--- | :---: | :---: | :---: | :--- |
| **[[C44\|Salisbury screen]]** | $0$ ($R_s = \eta_0$ sheet) | $0.25/\sqrt{\varepsilon_r}$ | $\sim 50\text{–}75\%$ | Reference benchmark; thick spacer blue-shifts at $45^\circ$ |
| **Single-band circuit-analog (CA)** | $1$ ($R, L, C$) | $0.03\text{–}0.08$ | $8\text{–}18\%$ | Ultra-thin single-frequency EMI / radar notch |
| **Multi-band discrete absorber** | $2\text{–}6$ parallel branches | $0.05\text{–}0.10$ | $3\text{–}8\%$ each | Multi-band Wi-Fi / X / Ku / K-band stealth [@rashid2026] |
| **Broadband resistively loaded HIS** | $1\text{–}3$ high-$R$ branches | $0.08\text{–}0.15$ | $50\text{–}110\%$ | UWB radar absorbers approaching [[L01]] [@costa2010; @wang2023] |
| **Multilayer [[C45\|Jaumann]] / ABCD cascade** | $2\text{–}5$ stacked sheets | $0.15\text{–}0.35$ | $>120\%$ | Aerospace broadband RAM panels |

**Fast Parameter Extraction Workflow (CST/HFSS $\to$ ECM):**
1. Simulate the unit cell *without* dielectric loss ($\tan\delta = 0$) and *without* ground plane to extract raw sheet impedance $Z_s(\omega) = \frac{\eta_0}{2}\frac{T}{1-T}$ ([[C02]])—poles/zeros reveal exact $L_m, C_m$ and $f_{\text{SRF},m}$ cleanly!
2. Re-introduce substrate $\tan\delta$ and copper $\sigma$ to fit $R_m$ from the notch depth and linewidth.
3. Verify oblique $\theta = 30^\circ, 45^\circ, 60^\circ$ TE/TM predictions against full-wave sweeps to confirm evanescent spacer isolation ($h \gtrsim p/(2\pi)$) and absence of [[C18|Wood–Rayleigh]] glitches.

## Worked Example: Synthesizing 1-Branch & 2-Branch Absorbers on $1.6\;\text{mm}$ FR-4

Target standard **$h = 1.6\;\text{mm}$ FR-4** ($\varepsilon_r = 4.4$, $\tan\delta = 0.02$, solid PEC ground) at X-band (**$f_0 = 10.0\;\text{GHz}$**).

### Part A — Exact Single-Branch $10.0\;\text{GHz}$ Absorber
1. From [[C10]], the grounded $1.6\;\text{mm}$ FR-4 slab at $10.0\;\text{GHz}$ presents $Y_d = 0.0280 - j\,6.5650\;\text{mS}$.
2. Matching to free space ($Y_{\text{in}} = 1/\eta_0 = 2.6544\;\text{mS}$) requires sheet admittance:
   $$
   Y_s = (2.6544 - 0.0280) + j\,6.5650 = 2.6265 + j\,6.5650\;\text{mS}
   \;\Longrightarrow\; Z_s = \frac{1}{Y_s} = \mathbf{52.53 - j\,131.31\;\Omega}
   $$
3. Choosing a typical patch/loop inductance $L_1 = 2.00\;\text{nH}$ ($\omega_0 L_1 = 125.66\;\Omega$) gives:
   $$
   R_1 = \mathbf{52.53\;\Omega}, \qquad C_1 = \frac{1}{\omega_0(\omega_0 L_1 - X_s)} = \mathbf{0.0619\;\text{pF}} \qquad (f_{\text{SRF},1} = 14.30\;\text{GHz} > 10\;\text{GHz}!)
   $$
4. **Performance & oblique stability:** Hits exact $A(10\;\text{GHz}) = \mathbf{100.0\%}$ ($Z_{\text{in}} = 376.73 + j0\;\Omega$), with $-10\;\text{dB}$ bandwidth **$9.41\text{–}10.74\;\text{GHz}$** ($\text{FBW} = \mathbf{13.3\%}$, Rozanov utilization $14.4\%$: $d_{\min} = 0.23\;\text{mm}$ vs. $h = 1.60\;\text{mm}$). At $\theta = 45^\circ$, Snell refraction locks phase inside FR-4, preserving **$A_{\text{TE}} = 96.9\%$** and **$A_{\text{TM}} = 94.8\%$** (even at $60^\circ$: $88.6\%$ TE / $85.7\%$ TM!).

### Part B — Why Naive 2-Branch Design Fails & Converged Dual-Band ($6$ & $10\;\text{GHz}$) Solution
If we naively compute a second independent branch at $6.0\;\text{GHz}$ ($R_1 = 16.4\;\Omega$, $L_1 = 3.5\;\text{nH}$, $C_1 = 0.127\;\text{pF}$) and place it in parallel with Part A, **inter-branch loading collapses absorption at $10.0\;\text{GHz}$ from $100\%$ down to just $30.2\%$** (shifting the upper peak to $11.69\;\text{GHz}$)!

Iteratively solving the coupled parallel network ($L_1 = 5.00\;\text{nH}$, $L_2 = 2.00\;\text{nH}$) converges cleanly to:
- **Branch 1 ($6.0\;\text{GHz}$):** $R_1 = \mathbf{32.41\;\Omega}$, $L_1 = 5.00\;\text{nH}$, $C_1 = \mathbf{0.0895\;\text{pF}}$ ($f_{\text{SRF},1} = 7.52\;\text{GHz}$).
- **Branch 2 ($10.0\;\text{GHz}$):** $R_2 = \mathbf{5.33\;\Omega}$, $L_2 = 2.00\;\text{nH}$, $C_2 = \mathbf{0.0798\;\text{pF}}$ ($f_{\text{SRF},2} = 12.59\;\text{GHz}$).

Both peaks hit **exact $100.0\%$ absorption** ($5.83\text{–}6.20\;\text{GHz}$ and $9.80\text{–}10.18\;\text{GHz}$ at $-10\;\text{dB}$)! Notice that $R_2$ drops sharply ($5.33\;\Omega$ vs. $52.53\;\Omega$) because at $10.0\;\text{GHz}$, Branch 1 operates *above* its $7.52\;\text{GHz}$ SRF—acting as an inductive, lossy shunt that already supplies most of the required real conductance!

> [!TIP] Explore Interactively in MetaLab
> Open [MetaLab X-Band ECM Preset](https://aamirrashid431-hash.github.io/metalab/?preset=xband-fr4&theta=0) or switch to *Six-Band $C_4$ (2026)* [@rashid2026] to watch the multi-branch locus loop cleanly inside the $|\Gamma| \le 0.316$ Smith Chart circle while tracking the live Rozanov Causal Bound bar.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship concept article with multi-branch parallel series-$RLC$ admittance and ABCD cascade formalism under $e^{+j\omega t}$, exact single-frequency matching inversion ($f_0 < f_{\text{SRF}}$), custom two-panel SVG schematic (Smith Chart locus + exact $1$-branch / $2$-branch / $45^\circ$ TE/TM spectra), verified citations (`costa2010`, `costa2012`, `langley1982`, `luukkonen2008`, `wang2023`, `rashid2026`), and dual worked X-band FR-4 synthesis examples. |
