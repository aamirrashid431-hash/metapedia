---
id: 'C69'
type: 'concept'
slug: 'synthetic-doppler-shifts-time-domain-nonreciprocity'
title: 'Synthetic Doppler Shifts & Time-Domain Nonreciprocity'
short_title: 'Synthetic Doppler Shifts & Time-Domain…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Advanced'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Traveling spatiotemporal phase modulation imparts asymmetric energy–momentum transitions (Δω, Δk_x) on a standard PIN-diode PCB—producing programmable synthetic radar Doppler shifts (spoofing/cloaking) and magnet-free nonreciprocal beam isolation.'
core_equation: '\Delta f_d = m f_m \iff v_{\text{app}} = \frac{m f_m \lambda_0}{2}, \qquad \sin\theta_r = -\sin\theta_i + \frac{m\beta_m}{k_0}'
prerequisites: ['C02', 'C22', 'C41', 'C68']
related_concepts: ['C42', 'C62', 'C66', 'C70']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['zhang2021', 'zhang2019nonrecip', 'zhang2018', 'guo2019', 'sounas2017', 'caloz2018']
aliases: ['Synthetic Doppler Shift', 'Doppler Cloaking', 'Doppler Spoofing Metasurface', 'Time-Domain Nonreciprocity', 'Space-Time Nonreciprocal Isolator']
---

## Lead Definition

**Synthetic Doppler shifts and time-domain nonreciprocity** arise when a [[C68|space-time-coding (STC) metasurface]] modulates its local reflection phase as a **traveling wave** $\Gamma(x, t) = \Gamma(x - v_m t)$ across an ordinary PIN-diode or varactor PCB, imparting **asymmetric energy–momentum transitions $(\Delta\omega, \Delta k_x) = (+m\omega_m, +m\beta_m)$** to reflected waves [@zhang2021; @zhang2019nonrecip; @guo2019; @sounas2017]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

This single physical mechanism unlocks two transformative RF capabilities **without moving parts or bulky ferrite magnets**:

1. **Programmable Synthetic Doppler Shift (Spoofing & Cloaking):** Switching a stationary metasurface through a cyclic $0 \to 2\pi$ temporal phase ramp translates the reflected carrier cleanly to $f_0 + f_m$, making a stationary target appear to a Doppler radar as moving at artificial velocity $v_{\text{app}} = f_m\lambda_0/2$—or cancelling a moving vehicle's real Doppler signature (**Doppler cloaking**) [@zhang2021].
2. **Magnet-Free Time-Domain Nonreciprocity ([[L09]], [[C42]]):** Adding a spatial phase gradient $\beta_m$ tilts the $(\omega, k_x)$ transition vector so forward scattering $(f_0, \theta_1) \to (f_0 + f_m, \theta_2)$ is **not** inverted upon reverse incidence—yielding programmable nonreciprocal beam routing and $>20\text{–}30\;\text{dB}$ isolation on a standard FR-4/Rogers PCB [@zhang2019nonrecip; @caloz2018]!

## Physical Intuition & Mechanism

Why does a stationary electronic board mimic a jet flying at $540\;\text{km/h}$?

- **Synthetic Doppler equivalence:** A real mirror moving toward a radar at velocity $v$ shortens the round-trip path at rate $2v$, advancing the reflected wave's phase continuously at rate $\frac{d\Phi}{dt} = 2 k_0 v = 2\pi\left(\frac{2v}{\lambda_0}\right)$. A stationary metasurface whose FPGA steps its uniform reflection phase smoothly from $0 \to 2\pi$ every modulation period $T_0 = 1/f_m$ injects the **exact same phase ramp $\Phi(t) = +2\pi f_m t$**, making the reflected field $E_r(t) = E_0 e^{+j 2\pi (f_0 + f_m) t}$ indistinguishable from a physical target moving at $v_{\text{app}} = f_m \lambda_0 / 2$! Reversing the coding sequence flips $f_m \to -f_m$ (receding target or Doppler cancellation) [@zhang2021].
- **Asymmetric $(\omega, k_x)$ light-cone transition:** Unlike a static phase-gradient metasurface (which pushes waves purely *horizontally* in $k_x$ at constant $\omega$ and remains strictly reciprocal), a traveling-wave STC panel pushes waves **diagonally** by $(+\omega_m, +\beta_m)$ on the dispersion diagram! In reverse, a wave returning from angle $\theta_2$ at frequency $f_0 + f_m$ sees two blocked paths back to the $(f_0, \theta_1)$ port:
  - Its $m = +1$ interaction shifts upward again to **$f_0 + 2f_m$** (outside the narrowband $f_0$ receiver filter!).
  - Its $m = -1$ interaction back to $f_0$ carries **zero power** for a single-sideband 2-bit cyclic ramp ($|a_{-1}|^2 = 0\%$) *and* gets kicked to **$\sin\theta_3 = \sin\theta_1 - 2\beta_m/k_0$** (pushed completely into the evanescent zone $|k_x| > k_0$ whenever $2\beta_m/k_0 > 1 + \sin\theta_1$!) [@zhang2019nonrecip; @guo2019; @sounas2017].

![Two-panel schematic for Synthetic Doppler Shifts & Time-Domain Nonreciprocity (C69). Left: (ω, k_x) light-cone dispersion diagram illustrating a magnet-free nonreciprocal 2-bit STC transition (β_m/k₀ = 0.60) mapping (f₀, 0°) forward to (f₀ + f_m, +36.9°), while the reverse wave from +36.9° at f₀ + f_m is doubly blocked—its m = +1 branch lands off-band at f₀ + 2f_m and its m = −1 branch has 0% power AND lands at −1.20 k₀ inside the evanescent cutoff zone. Right: 10 GHz stationary 2-bit STC radar Doppler spoofing setup (f_m = +10 kHz, mimicking v_app = +149.9 m/s = 540 km/h) above the exact 2-bit cyclic ramp harmonic spectrum (81.1% at +f_m, 0% at f₀ and −f_m, 9.0% at −3f_m).](diagrams/c69-synthetic-doppler-shifts-time-domain-nonreciprocity.svg)

## Mathematical Formulation

### 1. Traveling-Wave Space-Time Modulation & Selection Rules ($e^{+j\omega t}$)

Let a programmable reflector implement a discrete $L$-state cyclic phase ramp $\Gamma(x, t) = \Gamma_0(t - x/v_m)$ with temporal frequency $f_m = 1/T_0$ ($\omega_m = 2\pi f_m$) and spatial modulation wavenumber $\beta_m = \omega_m/v_m = 2\pi/D_s$. Expanding in a space-time Fourier series yields [@zhang2018; @zhang2019nonrecip]:

$$
\Gamma(x, t) \;=\; \sum_{m=-\infty}^{\infty} a_m\,e^{+j m (\omega_m t - \beta_m x)}, \qquad
|a_m|^2 \;=\; \begin{cases}
\operatorname{sinc}^2\!\left(\dfrac{m}{L}\right) & \text{if } m \equiv +1 \pmod{L} \\[6pt]
0 & \text{otherwise (for uniform } L\text{-phase ramp!)}
\end{cases}
$$

*(Here $\operatorname{sinc}(u) \equiv \sin(\pi u)/(\pi u)$! For a 2-bit ramp $L = 4$: $|a_{+1}|^2 = (2\sqrt{2}/\pi)^2 = \mathbf{81.1\%}$, $|a_{-3}|^2 = \mathbf{9.0\%}$, $|a_{+5}|^2 = \mathbf{3.2\%}$, and $a_0 = a_{-1} = a_{\pm 2} = 0$ identically!)*

For a wave incident from angle $\theta_i$ (measured from $+\hat{z}$ toward $+\hat{x}$, so $k_{x,i} = -k_0\sin\theta_i$) at frequency $f_1$, harmonic $m$ reflects toward angle $\theta_r$ ($k_{x,r} = +k_0\sin\theta_r$) at frequency $f_2$ obeying:

$$
f_2 \;=\; f_1 + m f_m, \qquad
\sin\theta_r \;=\; -\sin\theta_i + \frac{m\beta_m}{k_0} \qquad \bigl(f_m \ll f_1\bigr)
$$

### 2. Synthetic Doppler Velocity & Cloaking Law

For monostatic radar backscattering ($\theta_i = \theta_r = 0^\circ$, uniform spatial phase $\beta_m = 0$) from a platform moving at true radial velocity $v_{\text{true}}$ toward the radar, the total reflected frequency shift combines physical and synthetic Doppler terms:

$$
f_{\text{echo}} - f_0 \;=\; \frac{2 v_{\text{true}}}{\lambda_0} + m f_m \quad \Longrightarrow \quad
v_{\text{app}} \;=\; v_{\text{true}} + \frac{m f_m \lambda_0}{2}
$$

Setting $f_m = -2 v_{\text{true}}/\lambda_0$ on the $m = +1$ single-sideband harmonic cancels the target's Doppler velocity completely ($v_{\text{app}} = 0$, hiding a moving UAV inside stationary ground clutter!), whereas sweeping $f_m(t)$ creates arbitrary false velocity tracks [@zhang2021].

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $f_m, \beta_m$ | Temporal / spatial modulation rate | $\text{Hz},\; \text{rad/m}$ | Define traveling modulation velocity $v_m = 2\pi f_m / \beta_m$ |
| $L = 2^B$ | Discrete cyclic phase states ($B$ bits) | $1$ | Sets SSB purity $|a_{+1}|^2 = \operatorname{sinc}^2(1/L)$ ([[L10]]) |
| $v_{\text{app}}$ | Apparent radar target velocity | $\text{m/s}$ | $m f_m \lambda_0 / 2$ for stationary panel ($+f_m$: approaching) |
| $a_m$ | Complex $m$-th harmonic amplitude | $1$ | $a_{-1} = 0$ for $B \ge 2$-bit cyclic ramps (one-way SSB!) |

## Regime of Validity & Physical Limits

- **Lorentz reciprocity exemption ([[L09]], [[C41]]):** Nonreciprocity holds *strictly* because the FPGA clock supplies external modulation power to time-varying diodes ($\partial\Gamma/\partial t \neq 0$). Turning off the clock immediately restores $S_{12} = S_{21}$.
- **Phase-quantization & image-harmonic leakage ([[L10]]):** A 1-bit board ($L = 2$) cannot create a **unidirectional** Doppler shift—it splits power symmetrically into $+f_m$ ($40.5\%$) and $-f_m$ ($40.5\%$), producing *twin* approaching/receding ghost targets! True single-sideband Doppler spoofing and strong nonreciprocity require **$\ge 2$-bit cyclic ramps** ($81.1\%$ in $+f_m$, $9.0\%$ in $-3f_m$) or **3-bit ramps** ($95.0\%$ in $+f_m$) [@zhang2018; @zhang2021].
- **Diode switching-speed ceiling:** Clean harmonic generation requires PIN/varactor rise time $t_r \ll T_0/L$. Standard RF PIN diodes ($t_r \sim 5\text{–}20\;\text{ns}$) cleanly support $f_m$ up to $\sim 5\text{–}10\;\text{MHz}$ (covering every physical aircraft/missile Doppler shift from Hz to hundreds of kHz, plus MHz-offset RF isolators!).
- **Amplitude–phase coupling distortion ([[C65]]):** If the 4 discrete diode states exhibit unequal reflection magnitudes $|\Gamma_\ell|$ or phase errors, residual carrier ($m = 0$) and image ($m = -1$) leakage appear, capping real-world isolation around $20\text{–}30\;\text{dB}$ [@zhang2019nonrecip].

## Design Guidelines & Engineering Trade-offs

| Cyclic Modulation Bits | States $L$ | $+1$ SSB Purity $|a_{+1}|^2$ | Carrier $m=0$ | Strongest Spur | Best Use Case |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **1-bit ($50\%$ square)** | $2$ | $40.5\%$ | $0\%$ | $m=-1$ ($40.5\%$) | Dual-target symmetric micro-Doppler clutter |
| **2-bit linear ramp** | $4$ | **$81.1\%$** | **$0\%$** | $m=-3$ ($9.0\%$) | **PCB nonreciprocal isolator & Doppler spoofing** [@zhang2019nonrecip] |
| **3-bit linear ramp** | $8$ | **$95.0\%$** | **$0\%$** | $m=-7$ ($1.9\%$) | High-purity radar deception & Doppler cloaking |
| **Continuous varactor sawtooth** | $\infty$ | $\to 100\%$ | $0\%$ | Flyback glitch | Analog serrodyne frequency translator |

## Worked Example: $10\;\text{GHz}$ 2-Bit STC Doppler Spoofer & Nonreciprocal Beam Isolator

Consider a $10.0\;\text{GHz}$ ($\lambda_0 = 29.98\;\text{mm}$) 2-bit PIN-diode STC metasurface ($L = 4$ states $\{0^\circ, 90^\circ, 180^\circ, 270^\circ\}$, SSB efficiency $|a_{+1}|^2 = \mathbf{81.1\%}$, $|a_{-1}|^2 = \mathbf{0\%}$, $|a_{-3}|^2 = \mathbf{9.0\%}$):

1. **Mode A — Stationary Radar Doppler Spoofing ($\beta_m = 0$, $f_m = +10.0\;\text{kHz}$):**
   - Slot duration: $\tau = T_0/4 = 1/(4 \times 10^4) = \mathbf{25.0\;\mu\text{s}}$ (effortless for low-cost PIN diodes!).
   - Reflected echo lands at $10.000010\;\text{GHz}$ ($81.1\%$ power, $-0.91\;\text{dB}$ loss vs. PEC mirror) with zero carrier ($m = 0$) and zero $-10\;\text{kHz}$ image.
   - Apparent radial velocity seen by an X-band pulse-Doppler radar:
     $$v_{\text{app}} \;=\; \frac{f_m \lambda_0}{2} \;=\; \frac{(10^4)(0.02998)}{2} \;=\; \mathbf{+149.90\;\text{m/s}} \;\;(\mathbf{539.6\;\text{km/h}})$$
   - Flipping the cyclic ramp order reverses $v_{\text{app}} = -149.90\;\text{m/s}$ (or cancels a real $+150\;\text{m/s}$ UAV echo to $0\;\text{m/s}$!).
2. **Mode B — Magnet-Free Nonreciprocal Beam Isolator ($D_s = 50.0\;\text{mm} \implies \beta_m/k_0 = 0.60$, $f_m = 10\;\text{MHz}$):**
   - **Forward path:** Normal-incidence wave $(f_0 = 10.00\;\text{GHz}, \theta_1 = 0^\circ)$ reflects via $m = +1$ to **$\theta_2 = \arcsin(0.60) = \mathbf{+36.87^\circ}$** at **$10.01\;\text{GHz}$** ($81.1\%$ power).
   - **Reverse path:** Wave entering from $+36.87^\circ$ at $10.01\;\text{GHz}$ ($k_{x,i} = -0.60\,k_0$) sees **both** reverse return channels blocked: $m = +1$ shifts off-band to **$10.02\;\text{GHz}$** (filtered out), while $m = -1$ has **$|a_{-1}|^2 = 0\%$** *and* lands at $\sin\theta_3 = -0.60 - 0.60 = \mathbf{-1.20}$ (strictly evanescent cutoff!)—breaking [[L09]] cleanly without magnets!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article deriving traveling-wave STC $(\Delta\omega, \Delta k_x)$ selection rules, single-sideband $L$-state purity, synthetic Doppler spoofing/cloaking, and double-barrier magnet-free isolation under $e^{+j\omega t}$, adding custom two-panel SVG schematic, verified citations (`zhang2021`, `zhang2019nonrecip`, `zhang2018`, `guo2019`, `sounas2017`, `caloz2018`), and 10 GHz 2-bit worked example. |
