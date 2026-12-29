---
id: 'C65'
type: 'concept'
slug: 'amplitudephase-coupled-reflection-models'
title: 'Amplitude–Phase Coupled Reflection Models'
short_title: 'Amplitude–Phase Coupled Reflection Models'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Replaces naive unit-modulus |Γ| = 1 RIS assumptions with the practical resonant-varactor insertion-loss dip β(θ) near reflection resonance.'
core_equation: '\beta(\theta) = (1 - \beta_{\min})\left(\frac{\sin(\theta - \phi) + 1}{2}\right)^\alpha + \beta_{\min}'
prerequisites: ['C02', 'C22']
related_concepts: ['C62', 'C63', 'C66']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['abeywickrama2020', 'direnzo2020', 'liu2021', 'tang2021']
aliases: ['Phase-Dependent Amplitude', 'Practical RIS Reflection Model', 'Abeywickrama Model', 'Coupled Amplitude-Phase RIS']
---

## Lead Definition

**Amplitude–phase coupled reflection models** replace the idealized unit-modulus assumption ($\Gamma_n = e^{j\theta_n}$, $|\Gamma_n| = 1$) common in wireless communications theory with a physically faithful **phase-dependent reflection amplitude $\beta(\theta_n) \in [\beta_{\min}, 1]$**, capturing the sharp Ohmic and dielectric insertion-loss dip that occurs precisely where a tunable resonant unit cell traverses its steepest phase slope [@abeywickrama2020; @direnzo2020]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

## Physical Intuition & Mechanism

- **Why the loss notch aligns with resonance:** Consider a varactor-loaded patch over a grounded dielectric (an AMC / reflectarray element). Away from resonance, currents are weak and reflection magnitude approaches unity ($|\Gamma| \approx 1$, $\theta \approx \pm 180^\circ$). Near **in-phase resonance ($\theta \approx 0^\circ$)**, circulating surface currents and electric fields peak inside the varactor parasitic series resistance $R_s$ and lossy substrate ($\tan\delta$), causing the complex reflection locus $\Gamma(\theta)$ to bow inward toward the origin down to a minimum amplitude $\beta_{\min}$ [@abeywickrama2020].
- **System impact on 6G RIS beamforming:** Optimizing RIS phases assuming $|\Gamma| = 1$ pushes many elements directly into the deep loss notch near $\theta = 0^\circ$—degrading received SNR by **$3\text{–}5\;\text{dB}$** in high-loss designs compared to amplitude-aware optimization [@abeywickrama2020; @liu2021]!

![Two-panel schematic of amplitude-phase coupled reflection models (C65). Left: complex reflection plane showing the lossy resonant circle bowing inward to |Γ| = β_min near resonance compared to the ideal lossless |Γ| = 1 unit circle, plus the Abeywickrama et al. (2020) analytical formula. Right: amplitude β(θ) plotted versus reflection phase θ from −180° to +180° for α = 1.6, φ = 0.43π, and β_min = 0.2, 0.4, 0.8 against the ideal flat |Γ| = 1 dashed line.](diagrams/c65-amplitudephase-coupled-reflection-models.svg)

## Mathematical Formulation

### 1. Abeywickrama et al. (IEEE TCOM 2020) Parametric Model

Mapping the equivalent RLC/varactor reflection response into a compact closed form yields:

$$
\Gamma(\theta) = \beta(\theta)\,e^{j\theta}, \qquad \beta(\theta) = (1 - \beta_{\min})\!\left(\frac{\sin(\theta - \phi) + 1}{2}\right)^\alpha + \beta_{\min}
$$

where $\theta \in [-\pi, \pi)$ is the target reflection phase, $\beta_{\min} \in [0, 1]$ sets the worst-case notch amplitude, $\phi$ sets the horizontal phase offset of the dip, and $\alpha \ge 0$ controls the steepness of the loss curve [@abeywickrama2020].

- **Minimum amplitude occurs at:** $\theta_{\min} = \phi - \pi/2 \pmod{2\pi}$, where $\beta(\theta_{\min}) = \beta_{\min}$.
- **Maximum amplitude occurs at:** $\theta_{\max} = \phi + \pi/2 \pmod{2\pi}$, where $\beta(\theta_{\max}) = 1$.

For standard benchmark parameters $\phi = 0.43\pi$ and $\alpha = 1.6$, the deepest dip sits at $\theta_{\min} = -0.07\pi = -12.6^\circ$ and the peak sits at $\theta_{\max} = +0.93\pi = +167.4^\circ$.

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Typical Hardware Range |
| :--- | :--- | :--- | :--- |
| $\beta(\theta)$ | Phase-dependent reflection amplitude | $1$ | $[\beta_{\min}, 1]$ |
| $\beta_{\min}$ | Minimum resonant amplitude | $1$ | $0.2\text{–}0.8$ ($-14.0$ to $-1.9\;\text{dB}$) |
| $\phi$ | Phase offset of resonance notch | $\text{rad}$ | $\approx 0.43\pi$ (near $\theta_{\min} \approx -12.6^\circ$) |
| $\alpha$ | Notch sharpness exponent | $1$ | $1.0\text{–}2.5$ (typical $1.6$) |

## Regime of Validity & Physical Limits

- **Passivity bound ([[L09]]):** Any passive unit cell satisfies $0 \le \beta(\theta) \le 1$ across all $\theta$; fitting experimental VNA data outside this band violates energy conservation.
- **Physical circuit origin ([[C63]]):** In a series-$R_s L C(V)$ shunt-stub model over a ground plane, $\Gamma = (Z_{\text{in}} - \eta_0)/(Z_{\text{in}} + \eta_0)$. Reducing varactor series resistance $R_s$ or substrate $\tan\delta$ raises $\beta_{\min}$, whereas raising quality factor $Q$ to shrink patch size *deepens* the dip!
- **Interaction with quantization ([[L10]], [[C62]]):** In 1-bit or 2-bit PIN-diode RISs, discrete states rarely have equal amplitudes; choosing two states with balanced $|\Gamma_0| \approx |\Gamma_1|$ prevents DC specular leakage into the $\theta = 0^\circ$ mirror lobe [@tang2021].
- **Single-angle fit caveat:** $\beta(\theta)$ depends strongly on incidence angle $\theta_i$ and frequency $f$—wideband or wide-scan panels ([[L14]]) require angle-indexed lookup tables $\beta(\theta; \theta_i, f)$ extracted from Floquet full-wave runs ([[C74]]).

## Design Guidelines & Engineering Trade-offs

| $\beta_{\min}$ | Notch Insertion Loss | $\beta(0^\circ)$ ($\alpha=1.6,\;\phi=0.43\pi$) | Hardware Class | RIS Optimization Strategy |
| :---: | :---: | :---: | :--- | :--- |
| **$0.8$** | $-1.94\;\text{dB}$ | $0.800$ ($-1.94\;\text{dB}$) | Low-loss Rogers + GaAs varactor | Phase-only codes incur minimal SNR gap |
| **$0.4$** | $-7.96\;\text{dB}$ | $0.401$ ($-7.95\;\text{dB}$) | Standard FR4 / mid-grade diode | Coupled alternating optimization mandatory |
| **$0.2$** | $-13.98\;\text{dB}$ | $0.201$ ($-13.95\;\text{dB}$) | High-$Q$ compact cell or lossy substrate | Re-optimize common phase offset $\psi_0$ away from $\theta_{\min}$! |

## Worked Example: Common-Phase Shift Recovery for a Lossy RIS

Suppose a 1-bit or continuous RIS operating with Abeywickrama parameters $\beta_{\min} = 0.2$, $\alpha = 1.6$, $\phi = 0.43\pi$ is evaluated at three phase settings:

1. **Inside the resonance notch ($\theta = 0^\circ$):**
   $$\beta(0^\circ) = 0.8 \left(\frac{\sin(-0.43\pi) + 1}{2}\right)^{1.6} + 0.2 = 0.8(0.00085) + 0.2 = \mathbf{0.201}\;(-13.95\;\text{dB})$$
   Almost **$96\%$** of the incident power on this cell is dissipated as heat!
2. **At quadrature ($\theta = +90^\circ$):**
   $$\beta(+90^\circ) = 0.8 \left(\frac{\sin(0.07\pi) + 1}{2}\right)^{1.6} + 0.2 = \mathbf{0.562}\;(-5.01\;\text{dB})$$
3. **Near off-resonance ($\theta = +167.4^\circ = \phi + \pi/2$):**
   $$\beta(+167.4^\circ) = 0.8(1.0)^{1.6} + 0.2 = \mathbf{1.000}\;(0.00\;\text{dB})$$
4. **System takeaway:** Shifting the entire RIS phase map by a global constant $\psi_0$ (which leaves relative far-field phase differences unchanged) allows beamforming algorithms to push high-weight elements away from $\theta_{\min} = -12.6^\circ$, recovering several $\text{dB}$ of link budget with **zero hardware changes** [@abeywickrama2020]!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with Abeywickrama (2020) model under $e^{+j\omega t}$, exact $\theta_{\min}/\theta_{\max}$ extrema, custom two-panel SVG schematic, verified citations (`abeywickrama2020`, `direnzo2020`, `liu2021`, `tang2021`), and global-phase-shift worked example. |
