---
id: 'C70'
type: 'concept'
slug: 'direct-baseband-to-rf-wave-domain-modulation'
title: 'Direct Baseband-to-RF Wave-Domain Modulation'
short_title: 'Direct Baseband-to-RF Wave-Domain Modulation'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Advanced'
bloom_level: 'C5'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Eliminates DACs, I/Q mixers, and RF phase-shifter chains by mapping digital baseband symbols (BPSK/QPSK/16-QAM/256-QAM) directly onto the +1st harmonic reflection coefficient of a time-domain digital coding metasurface illuminated by a single CW carrier.'
core_equation: 'a_{+1}(d, t_0) = \frac{2}{\pi}\sin(\pi d)\,e^{-j 2\pi t_0 / T_0}, \qquad d = \frac{1}{\pi}\arcsin\!\left(\frac{\pi}{2}|a_{+1}|\right)'
prerequisites: ['C02', 'C22', 'C61', 'C68']
related_concepts: ['C62', 'C65', 'C66', 'C69']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['zhang2021', 'zhang2018', 'cui2014', 'tang2021', 'li2022em']
aliases: ['Direct RF Modulation', 'RF-Chain-Free Transmitter', 'Metasurface Transmitter', 'Harmonic Constellation Synthesis', 'Wave-Domain Modulation']
---

## Lead Definition

**Direct baseband-to-RF wave-domain modulation** is an **RF-chain-free wireless transmitter architecture** in which an FPGA translates digital bit streams directly into time-domain switching waveforms on a programmable metasurface illuminated by a single unmodulated continuous-wave (CW) carrier $f_0$—**eliminating high-speed I/Q DACs, analog RF mixers, local-oscillator distribution trees, and multi-channel power-amplifier/phase-shifter arrays** [@zhang2021; @zhang2018; @li2022em]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

By jointly controlling two orthogonal digital timing parameters within each symbol period $T_0 = 1/f_m$—the **switching duty cycle $d$** (amplitude) and the **cyclic time delay $t_0$** (phase)—even an inexpensive **1-bit PIN-diode metasurface** ($\Gamma \in \{-1, +1\}$) synthesizes arbitrary high-order **BPSK, QPSK, 16-QAM, and 256-QAM constellations** directly in the electromagnetic wave domain on the $+1$st harmonic $f_0 + f_m$ while simultaneously steering the radiated beam [@zhang2021; @cui2014]!

## Physical Intuition & Mechanism

In a conventional mmWave or 6G massive-MIMO transmitter, every antenna branch demands costly high-frequency mixers, DACs, phase shifters, and linear power amplifiers whose power consumption and cost explode above $28\;\text{GHz}$. **Wave-domain modulation merges the modulator, up-converter, and phased-array radiator into a single reflective metasurface** [@zhang2021; @li2022em]:

- **How 1-bit switches create continuous 16-QAM / 256-QAM:** A single 1-bit PIN-diode meta-atom only has two static reflection states ($\Gamma = +1$ and $\Gamma = -1$). Naively, static switching could only send BPSK! However, switching periodically at rate $f_m = 1/T_0$ moves the transmitted symbol onto the **$+1$st Fourier harmonic ($f_0 + f_m$)**, whose complex phasor $a_{+1}(d, t_0) = \frac{2}{\pi}\sin(\pi d)\,e^{-j 2\pi t_0/T_0}$ spans the **entire continuous complex disk $|a_{+1}| \le 2/\pi$**:
  - **Amplitude ring control:** Narrowing the ON-pulse duty cycle $d$ from $0.50$ down to $0.108$ smoothly scales $|a_{+1}|$ from outer to inner QAM rings!
  - **Continuous $360^\circ$ phase control:** Shifting the pulse start time by $t_0 \in [0, T_0)$ rotates the harmonic constellation point continuously through $0\text{–}360^\circ$ with **zero varactor nonlinearity and zero analog I/Q imbalance**!
- **Simultaneous beamforming + data modulation:** Adding an element-dependent spatial offset $t_{0,\text{beam}}(x,y)$ on top of the common symbol delay $t_{0,\text{sym}}$ steers the modulated QAM beam toward a targeted user while scrambling the constellation off-axis (**directional physical-layer security**) [@zhang2021; @zhang2018].

![Two-panel schematic and 16-QAM constellation plot for Direct Baseband-to-RF Wave-Domain Modulation (C70). Left: architecture contrast between a bulky superheterodyne RF chain and an RF-chain-free direct metasurface transmitter (FPGA mapping bits to duty cycle d and delay t₀ on a 1-bit PIN TDCM fed by a single 28 GHz CW horn), with the exact +1st harmonic synthesis formula a_+1(d, t₀) = (2/π) sin(π d) exp(−j 2π t₀/T₀). Right: synthesized 16-QAM constellation inside the complex disk |a_+1| ≤ 2/π = 0.637 showing outer (d = 0.500, 40.5%), middle (d = 0.268, 22.5%), and inner (d = 0.108, 4.5%) rings (average +1st harmonic power 22.5%, PAPR = 2.55 dB).](diagrams/c70-direct-baseband-to-rf-wave-domain-modulation.svg)

## Mathematical Formulation

### 1. Exact Harmonic Constellation Mapping on a 1-Bit TDCM ($e^{+j\omega t}$)

Consider a 1-bit reflective metasurface illuminated by a monochromatic CW tone $E_i(t) = E_0 e^{+j 2\pi f_0 t}$. During each symbol interval of duration $T_s = K T_0$ (containing $K \ge 1$ modulation cycles of period $T_0 = 1/f_m$), the FPGA drives the PIN diodes with a periodic binary square pulse of duty cycle $d \in (0, 0.5]$ and cyclic delay $t_0 \in [0, T_0)$:

$$
\Gamma(t) \;=\; \begin{cases}
+1, & t \in [t_0 - \tfrac{d T_0}{2},\; t_0 + \tfrac{d T_0}{2}) \pmod{T_0} \\
-1, & \text{otherwise}
\end{cases}
$$

Evaluating the $m$-th Fourier series coefficient $a_m = \frac{1}{T_0}\int_0^{T_0}\Gamma(t)\,e^{-j 2\pi m f_m t}\,dt$ gives (matching [[C68]]):

$$
a_0 \;=\; 2d - 1, \qquad
a_m(d, t_0) \;=\; \frac{2}{\pi m}\sin(\pi m d)\,e^{-j 2\pi m t_0 / T_0} \qquad (m \neq 0)
$$

Choosing the **$m = +1$ harmonic ($f_{\text{TX}} = f_0 + f_m$)** as the RF data carrier maps any target complex constellation symbol $s_k = A_k e^{j\Phi_k}$ (normalized so $\max_k A_k = 1$) uniquely to exact FPGA timing parameters:

$$
d_k \;=\; \frac{1}{\pi}\arcsin(A_k) \;\in\; \left(0,\; \tfrac{1}{2}\right], \qquad
\frac{t_{0,k}}{T_0} \;=\; \left(-\frac{\Phi_k}{2\pi}\right) \bmod 1
$$

Notice that imperfect real-world 1-bit states ($\Gamma_1, \Gamma_2 \in \mathbb{C}$ with $\Delta\Gamma = \Gamma_1 - \Gamma_2$) simply scale $a_{+1}$ by the constant complex factor $\frac{\Delta\Gamma}{2}$—meaning **relative constellation geometry (I/Q orthogonality and ring ratios) stays distortion-free across ultra-wide RF bandwidths even when the meta-atom's phase difference drifts away from $180^\circ$**!

### 2. Timing Jitter & EVM Sensitivity

An FPGA clock/diode jitter of RMS duration $\sigma_t$ introduces RMS constellation phase error $\sigma_\phi = 2\pi f_m \sigma_t$, setting an error-vector magnitude floor:

$$
\text{EVM}_{\text{jitter}} \;\approx\; 2\pi f_m \sigma_t \qquad \bigl(\sigma_\phi \ll 1\bigr)
$$

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $f_0, f_m$ | CW carrier / modulation frequency | $\text{Hz}$ | Modulated RF channel sits at $f_0 + f_m$ |
| $d_k, t_{0,k}$ | Symbol pulse duty cycle & delay | $1,\; \text{s}$ | Orthogonal FPGA levers controlling QAM amplitude & phase |
| $a_{+1}(d_k, t_{0,k})$ | Complex $+1$st harmonic symbol | $1$ | Bounded by $|a_{+1}| \le 2/\pi$ ($40.53\%$ max power for 1-bit) |
| $\text{EVM}$ | Error Vector Magnitude | $\%$ or $\text{dB}$ | Measures constellation fidelity; bounded by jitter & rise time |

## Regime of Validity & Physical Limits

- **Harmonic power efficiency & spectrum-mask limit ([[L10]]):** A 1-bit pulse caps peak $+1$st-harmonic power at $4/\pi^2 = 40.53\%$, while the remaining $59.47\%$ radiates into the carrier ($m = 0$, when $d < 0.5$), mirror image ($m = -1$), and odd harmonics ($m = \pm 3, \pm 5, \dots$). Practical wireless compliance requires either a **2-bit/3-bit cyclic waveform** (pushing peak $+1$ efficiency to $81.1\%\text{–}95.0\%$ and suppressing $m = -1$) or **spatial harmonic filtering** (steering unwanted harmonics away from the receiver via STC gradients, [[C68]]) [@zhang2018; @zhang2021]!
- **Symbol-rate ceiling ($R_s \le f_m \ll f_{\text{sw,max}}$):** Because accurate pulse-width/delay quantization for 16-QAM/256-QAM requires $\sim 16\text{–}64$ clock ticks per period $T_0$, achievable data bandwidth is limited by PIN/varactor switching speed ($R_s \sim 1\text{–}20\;\text{Msym/s}$ for discrete RF PIN diodes, rising to Gsym/s with GaAs/CMOS integrated switches).
- **Quasi-static approximation:** The simple multiplier $E_r(t) = \Gamma(t) E_i(t)$ holds when $f_m \ll f_0$ and the meta-atom's resonant bandwidth exceeds $f_m$ ([[L03]]).
- **Nonreciprocal & MIMO multi-user extension ([[L09]], [[L14]]):** Assigning distinct harmonic offsets $f_m$ or orthogonal spatial-coding patterns enables simultaneous multi-user space–frequency multiplexing from a single CW feed [@zhang2021; @tang2021].

## Design Guidelines & Engineering Trade-offs

| Direct-Modulation Scheme | Meta-Atom Hardware | Peak $+1$ Eff. | Constellation Order | Key Strength / Limitation |
| :--- | :--- | :---: | :---: | :--- |
| **Static spatial/phase keying** | 1/2-bit PIN or varactor | $80\text{–}95\%$ | BPSK / QPSK / 8PSK | High eff.; sensitive to element phase error |
| **1-bit harmonic TDCM** [@zhang2021] | **1-bit PIN diode** | $40.5\%$ | **Up to 256-QAM!** | Ultra-broadband & robust to state phase error; $m=-1$ image |
| **2-bit SSB harmonic TDCM** | 2-bit PIN / varactor | **$81.1\%$** | QPSK / 16-QAM | Suppresses $m = 0$ and $m = -1$ image cleanly |
| **Conventional mmWave phased array** | DAC + Mixer + PA/elem | High PA eff. | 1024-QAM, GHz BW | Unmatched bandwidth; $10\times$ higher RF BOM & power |

## Worked Example: $28\;\text{GHz}$ 1-Bit Wave-Domain 16-QAM Transmitter

Synthesize a standard 16-QAM constellation ($\{\pm 1, \pm 3\} + j\{\pm 1, \pm 3\}$, peak radius $3\sqrt{2}$) on the $+1$st harmonic ($f_{\text{TX}} = 28.001\;\text{GHz}$) using a 1-bit PIN-diode metasurface fed by a $28.000\;\text{GHz}$ CW horn at modulation rate $f_m = 1.0\;\text{MHz}$ ($T_0 = 1.0\;\mu\text{s}$, symbol rate $R_s = 1\;\text{Msym/s} \implies 4\;\text{Mbps}$):

| 16-QAM Ring (Count) | Normalized Radius $A_k$ | Exact Duty Cycle $d_k$ | Sample Phase $\Phi_k$ | Delay $t_{0,k}/T_0$ ($t_{0,k}$) | $+1$st Harmonic Power $|a_{+1}|^2$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Inner** ($\pm 1 \pm j$, 4 pts) | $1/3 = 0.3333$ | **$0.1082$** ($108.2\;\text{ns}$) | $+45.0^\circ$ | $0.8750$ ($875.0\;\text{ns}$) | **$4.50\%$** |
| **Middle** ($\pm 3 \pm j, \pm 1 \pm 3j$, 8 pts) | $\sqrt{5}/3 = 0.7454$ | **$0.2677$** ($267.7\;\text{ns}$) | $+18.4^\circ$ | $0.9488$ ($948.8\;\text{ns}$) | **$22.52\%$** |
| **Outer** ($\pm 3 \pm 3j$, 4 pts) | $1.0000$ | **$0.5000$** ($500.0\;\text{ns}$) | $+45.0^\circ$ | $0.8750$ ($875.0\;\text{ns}$) | **$40.53\%$** |

1. **Average radiated $+1$st harmonic efficiency:** Averaging across all 16 equiprobable symbols yields $\bar{\eta}_{+1} = \frac{4(1/9) + 8(5/9) + 4(1)}{16} \times 40.53\% = \mathbf{22.52\%}$ ($-6.47\;\text{dB}$ harmonic conversion loss; constellation $\text{PAPR} = 10\log_{10}(18/10) = \mathbf{2.55\;\text{dB}}$).
2. **FPGA timing budget:** A standard $200\;\text{MHz}$ FPGA clock ($5.0\;\text{ns}$ step, $\sigma_t \lesssim 5\;\text{ns}$) gives phase precision $\Delta\phi = 2\pi(10^6)(5\times 10^{-9}) = 0.0314\;\text{rad} = \mathbf{1.80^\circ}$ ($\text{EVM} \approx 3.1\%$, well below the $12.5\%$ 3GPP 16-QAM ceiling!)—using **zero RF mixers and zero DACs**!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article deriving exact 1-bit harmonic QAM synthesis $(d_k, t_{0,k})$ and timing-jitter EVM bounds under $e^{+j\omega t}$, adding custom two-panel SVG schematic, verified citations (`zhang2021`, `zhang2018`, `cui2014`, `tang2021`, `li2022em`), and 28 GHz 16-QAM direct-modulation worked example. |
