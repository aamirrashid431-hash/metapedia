---
id: 'C68'
type: 'concept'
slug: 'time-modulated-space-time-coding-stc-metasurfaces'
title: 'Time-Modulated & Space-Time-Coding (STC) Metasurfaces'
short_title: 'Time-Modulated & Space-Time-Coding (STC)…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Extends digital coding metasurfaces into time with cyclic modulation Γ(x,y,t), independently steering harmonic sidebands f₀ + m f_m and breaking Lorentz reciprocity without magnets.'
core_equation: '\Gamma(x, y, t) = \sum_{m=-\infty}^{\infty} a_m(x,y) e^{j 2\pi m f_m t}'
prerequisites: ['C02', 'C22', 'C61']
related_concepts: ['C41', 'C62', 'C66']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['zhang2018', 'zhang2021', 'caloz2018', 'cui2014']
aliases: ['Space-Time-Coding Metasurface', 'STC Metasurface', 'Time-Modulated Metasurface', '4D Coding Metasurface', 'Nonreciprocal Coding Metasurface']
---

## Lead Definition

**Time-modulated and space-time-coding (STC) metasurfaces** periodically switch the digital reflection state of each meta-atom in *both space and time* according to a cyclic FPGA coding matrix $\Gamma(x, y, t) = \Gamma(x, y, t + T_0)$, generating discrete **harmonic sidebands at $f_0 + m f_m$** ($f_m = 1/T_0$) whose spatial phase gradients $\nabla_\perp \arg[a_m(x,y)]$ independently steer each harmonic beam and **break Lorentz reciprocity ([[C41]], [[L09]]) without bulky magnets or ferrites** [@zhang2018; @zhang2021; @caloz2018]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

## Physical Intuition & Mechanism

- **Why time shifts act as frequency-selective phase shifters:** Delaying a unit cell's periodic switching waveform by $t_0$ leaves the carrier ($m = 0$) magnitude and phase untouched while multiplying the $m$-th Fourier harmonic $a_m$ by $e^{-j 2\pi m f_m t_0}$! Thus, a simple **cyclic diagonal shift** across columns applies a linear phase ramp *with opposite signs* to $+m$ and $-m$, splitting harmonic beams cleanly into distinct directions ($\theta_{+1} = +30^\circ$, $\theta_{-1} = -30^\circ$) even with binary **1-bit PIN diodes** [@zhang2018].
- **Magnet-free nonreciprocity:** In receive mode, a wave returning from angle $\theta_{+1}$ at frequency $f_0 + f_m$ sees the *same* temporal modulation direction rather than a time-reversed sequence, violating the symmetric scattering condition $S_{21} = S_{12}$ ([[C41]], [[L09]]) [@caloz2018].
- **Direct digital modulation:** By choosing time sequences to encode amplitude *and* phase directly into the $+1$ harmonic ($a_{+1} = |a_{+1}| e^{j\phi}$), STC panels act as direct-to-RF QPSK/QAM transmitters and simultaneous multi-user beamformers [@zhang2021; @cui2014].

![Two-panel schematic of Time-Modulated and Space-Time-Coding (STC) Metasurfaces (C68). Left: 4-column by 4-time-slot cyclic diagonal 1-bit space-time matrix with Fourier harmonic expansion and generalized steering law breaking Lorentz reciprocity. Right: harmonic sideband power bar chart |a_m|² for m = −3 to +3 of a cyclic 1-bit 25%-duty pulse (m=0: 25.0%, m=±1: 20.3%, m=±2: 10.1%, m=±3: 2.2%) noting that a 2-bit cyclic ramp reaches 81.1% in m=+1.](diagrams/c68-time-modulated-space-time-coding-stc-metasurfaces.svg)

## Mathematical Formulation

### 1. Fourier Harmonic Decomposition & Steering Law

Under a slow adiabatic switching rate ($f_m \ll f_0$, where quasi-static unit-cell reflection $\Gamma(x,y,t)$ holds during each slot), expanding the $T_0$-periodic reflection coefficient yields:

$$
\Gamma(x, y, t) = \sum_{m=-\infty}^{\infty} a_m(x, y)\, e^{j 2\pi m f_m t}, \qquad a_m(x, y) = \frac{1}{T_0}\int_0^{T_0} \Gamma(x, y, t)\, e^{-j 2\pi m f_m t}\,dt
$$

For an incident plane wave $E_i e^{+j\omega_0 t - j k_0 x \sin\theta_i}$, the scattered wave at harmonic $f_m' = f_0 + m f_m$ radiates toward angle $\theta_m$ given by the generalized space-time Snell law:

$$
\sin\theta_m = \sin\theta_i + \frac{\lambda_0}{2\pi}\,\frac{\partial \arg[a_m(x)]}{\partial x}
$$

When neighboring unit cells use identical waveforms shifted cyclically in time by $\Delta t_0$ ($\Gamma(x, t) = \Gamma_0(t - t_0(x))$), the phase of harmonic $m$ satisfies $\arg[a_m(x)] = \arg[a_{m,0}] - 2\pi m t_0(x)/T_0$, giving:

$$
\sin\theta_m = \sin\theta_i - m\,\frac{\lambda_0}{T_0}\,\frac{dt_0}{dx}
$$

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Meaning |
| :--- | :--- | :--- | :--- |
| $T_0 = 1/f_m$ | Modulation period | $\text{s}$ | Full cyclic switching frame ($\mu\text{s–ns}$) |
| $f_m$ | Modulation frequency | $\text{Hz}$ | Spectral spacing between adjacent sidebands |
| $a_m(x, y)$ | Complex $m$-th harmonic weight | $1$ | Satisfies Parseval $\sum_m |a_m|^2 = \frac{1}{T_0}\int |\Gamma|^2 dt \le 1$ |
| $d = \tau/T_0$ | Pulse duty cycle | $1$ | Controls harmonic envelope shape |

## Regime of Validity & Physical Limits

- **Quasi-static limit:** The product formula $E_r(t) = \Gamma(t) E_i(t)$ is accurate when $f_m \ll f_0$ and the switching edge time $t_r$ is far shorter than slot width $\tau$ ($t_r \ll T_0/L$). For ultra-fast modulation approaching $f_0$, full Floquet-Bloch dispersive solving is required.
- **Lorentz reciprocity exemption ([[L09]], [[C41]]):** STC surfaces bypass reciprocity strictly by injecting external DC/clock modulation energy—they are **time-variant**, not LTI passive elements.
- **Quantization & harmonic conversion efficiency ([[L10]], [[C62]]):** A 1-bit $50\%$-duty square wave puts $40.5\%$ power into $m=+1$ and $40.5\%$ into $m=-1$ (symmetric). A 2-bit cyclic phase ramp ($\Gamma \in \{1, j, -1, -j\}$) concentrates **$8/\pi^2 = 81.1\%$** into the single $+1$ harmonic ($m=-3$ holds $9.0\%$) [@zhang2018].
- **Unwanted sidebands & EMI:** Unused harmonics represent lost link power and out-of-band spectral splatter; wireless deployments must obey spectrum-mask limits (suppressing $m = 0, \pm 2, \pm 3$ via multi-bit or optimized genetic/binary codes).

## Design Guidelines & Engineering Trade-offs

| Cyclic STC Coding Scheme | States / Period $L$ | $|a_0|^2$ (Carrier) | $|a_{+1}|^2$ | $|a_{-1}|^2$ | Primary Use Case |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **1-bit, $d = 50\%$ square** | $L = 2$ | $0\%$ | $40.5\%$ | $40.5\%$ | Symmetric carrier-suppressed dual beams |
| **1-bit, $d = 25\%$ pulse** | $L = 4$ | $25.0\%$ | $20.3\%$ | $20.3\%$ | Multi-harmonic steering (carrier + $\pm 1, \pm 2$) |
| **2-bit linear ramp** | $L = 4$ | $0\%$ | **$81.1\%$** | $0\%$ | Single-sideband (SSB) nonreciprocal frequency shift |
| **3-bit linear ramp** | $L = 8$ | $0\%$ | **$95.0\%$** | $0\%$ | High-purity Doppler/frequency-translator RIS |

## Worked Example: Harmonic Power Budget of a 1-Bit $25\%$-Duty Cyclic STC Code

Consider a 1-bit STC coding surface ($\Gamma \in \{-1, +1\}$) switching one column ON ($+1$) for duty cycle $d = 1/4 = 0.25$ and OFF ($-1$) for $3/4$ of each period $T_0$:

1. **Exact Fourier coefficients:**
   $$a_0 = 2d - 1 = -0.500, \qquad a_m = \frac{2}{\pi m}\sin(\pi m d)\quad (m \ne 0)$$
2. **Harmonic power breakdown ($|a_m|^2$):**
   - $m = 0$: $(-0.500)^2 = \mathbf{25.00\%}$
   - $m = \pm 1$: $\left(\frac{2}{\pi}\sin\frac{\pi}{4}\right)^2 = \mathbf{20.26\%}$ each
   - $m = \pm 2$: $\left(\frac{1}{\pi}\sin\frac{\pi}{2}\right)^2 = \mathbf{10.13\%}$ each
   - $m = \pm 3$: $\left(\frac{2}{3\pi}\sin\frac{3\pi}{4}\right)^2 = \mathbf{2.25\%}$ each (rounded to `2.2%` in the chart)
   - Total in $m \in [-3, +3]$: $25.00 + 2(20.26 + 10.13 + 2.25) = \mathbf{90.30\%}$ (remaining $9.70\%$ lies in $|m| \ge 4$, satisfying Parseval's identity $\sum_m |a_m|^2 = 100\%$).
3. **Beam-steering angle for $m = \pm 1$:** Using $N_c = 4$ cyclically shifted columns spanning one spatial period $D_s = 2\lambda_0$ under normal incidence ($\theta_i = 0^\circ$), $\sin\theta_m = -m\,\lambda_0 / (2\lambda_0) = \mp 0.5 \implies \theta_{+1} = \mathbf{-30.0^\circ}$ and $\theta_{-1} = \mathbf{+30.0^\circ}$ (reversing cyclic shift direction swaps $\theta_{\pm 1} \leftrightarrow \pm 30.0^\circ$)! Upgrading to a 2-bit cyclic phase ramp collapses unwanted leakage and drives **$81.1\%$** into a single steered sideband.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with Fourier harmonic steering law under $e^{+j\omega t}$, exact 1-bit/2-bit power budgets, custom two-panel SVG schematic, verified citations (`zhang2018`, `zhang2021`, `caloz2018`, `cui2014`), and 4-column cyclic STC worked example. |
