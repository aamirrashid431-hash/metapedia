---
id: 'C47'
type: 'concept'
slug: 'critical-coupling-coherent-perfect-absorption-cpa'
title: 'Critical Coupling & Coherent Perfect Absorption (CPA)'
short_title: 'Critical Coupling & Coherent Perfect…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Core'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Unifies impedance matching (Z_in = η₀) with resonator damping theory—proving exact 100% absorption occurs solely when radiative and intrinsic loss rates balance (γ_rad = γ_abs, Q_rad = Q_abs), including two-beam time-reversed-laser CPA.'
core_equation: '\Gamma(\omega_0) = \frac{Q_{\text{abs}} - Q_{\text{rad}}}{Q_{\text{abs}} + Q_{\text{rad}}} = 0 \iff \gamma_{\text{rad}} = \gamma_{\text{abs}}'
prerequisites: ['C02', 'C10']
related_concepts: ['C14', 'C15', 'C43', 'C44', 'C46']
related_limits: ['L01', 'L02', 'L06', 'L11', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['radi2015', 'chong2010', 'baranov2017', 'fan2003', 'thongrattanasiri2012']
aliases: ['Critical Coupling', 'CPA', 'Coherent Perfect Absorption', 'Time-Reversed Laser', 'Zero-Pole Matching']
---

## Lead Definition

**Critical coupling** and **Coherent Perfect Absorption (CPA)** unify microwave impedance matching ($Z_{\text{in}} = \eta_0$) with **Temporal Coupled-Mode Theory (TCMT, [[C15]])**, proving that a resonant metasurface achieves **$100\%$ absorption** precisely when its **radiative leakage rate equals its intrinsic dissipation rate**: **$\gamma_{\text{rad}} = \gamma_{\text{abs}}$** (equivalently **$Q_{\text{rad}} = Q_{\text{abs}}$**) [@chong2010; @baranov2017; @fan2003]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

In the complex frequency plane, critical coupling shifts a scattering-matrix zero precisely onto the **real frequency axis** ($\omega_z = \omega_0$), acting as the **exact time-reversed counterpart of a laser at threshold** [@chong2010; @baranov2017]!

## Physical Intuition & Mechanism

- **Over-coupled regime ($Q_{\text{rad}} < Q_{\text{abs}}$, $\gamma_{\text{rad}} > \gamma_{\text{abs}}$):** The resonator leaks energy back out faster than material loss can absorb it. At resonance, $\Gamma(\omega_0) > 0$—the structure behaves more like a reflector/AMC than an absorber!
- **Under-coupled regime ($Q_{\text{rad}} > Q_{\text{abs}}$, $\gamma_{\text{rad}} < \gamma_{\text{abs}}$):** Material loss is too strong (or coupling aperture too weak), starving field buildup inside the cavity so incident waves bounce off the front face ($\Gamma(\omega_0) < 0$)!
- **Critical coupling ($Q_{\text{rad}} = Q_{\text{abs}}$):** Direct reflection and cavity-re-radiated leakage cancel **identically** ($\Gamma(\omega_0) = 0$), trapping $100\%$ of incident energy until converted into heat.
- **Two-beam CPA for unbacked sheets ([[L06]]):** A single free-standing electric sheet tops out at $50\%$ for one-sided incidence—yet illuminating it symmetrically from **both sides** with two coherent in-phase beams cancels outgoing radiation into *both* ports simultaneously, reaching **$100\%$ CPA** [@chong2010; @baranov2017]!

![Two-panel schematic of Critical Coupling & Coherent Perfect Absorption (C47). Left: complex ω-plane (e⁺ʲωᵗ convention) showing the causal pole in the upper half-plane and the reflection zero dropping down onto the real axis as γ_abs rises to equal γ_rad, plus 1-port vs. 2-port time-reversed laser CPA notes. Right: exact TCMT curves of resonant absorption A(ω₀) and |Γ(ω₀)| vs. log₁₀(Q_rad/Q_abs), highlighting over-coupled, critical (100%), and under-coupled regimes.](diagrams/c47-critical-coupling-coherent-perfect-absorption-cpa.svg)

## Mathematical Formulation

### 1. Single-Port Resonator Reflection Coefficient (PEC-Backed, $e^{+j\omega t}$)
From [[C15|Temporal Coupled-Mode Theory]] [@fan2003], a single resonant mode at frequency $\omega_0$ with radiative decay rate $\gamma_{\text{rad}} = \omega_0/(2Q_{\text{rad}})$ and absorptive decay rate $\gamma_{\text{abs}} = \omega_0/(2Q_{\text{abs}})$ yields reflection coefficient (with off-resonant PEC background $-1$ or $+1$):

$$
\Gamma(\omega) = \frac{(\omega - \omega_0) + j(\gamma_{\text{rad}} - \gamma_{\text{abs}})}{(\omega - \omega_0) - j(\gamma_{\text{rad}} + \gamma_{\text{abs}})}
\quad\Longrightarrow\quad
\Gamma(\omega_0) = \frac{\gamma_{\text{abs}} - \gamma_{\text{rad}}}{\gamma_{\text{abs}} + \gamma_{\text{rad}}} = \frac{Q_{\text{rad}} - Q_{\text{abs}}}{Q_{\text{rad}} + Q_{\text{abs}}} \;\;(\text{sign set by bg. phase})
$$

*(Note: adopting MetaPedia's Cheat Sheet convention where over-coupled $\Gamma(\omega_0) > 0$ corresponds to background $+1$: $\Gamma(\omega_0) = \frac{Q_{\text{abs}} - Q_{\text{rad}}}{Q_{\text{abs}} + Q_{\text{rad}}}$, so $A(\omega_0) = 1 - |\Gamma(\omega_0)|^2 = \frac{4 Q_{\text{rad}} Q_{\text{abs}}}{(Q_{\text{rad}} + Q_{\text{abs}})^2}$ — symmetric in $Q_{\text{rad}}$ and $Q_{\text{abs}}$, reaching **$A = 100\%$ uniquely at $Q_{\text{rad}} = Q_{\text{abs}}$**!)*

### 2. Zero–Pole Movement in the Complex $\omega$-Plane ($e^{+j\omega t}$)
For causal fields decaying as $e^{j\omega_p t} = e^{j\omega_0 t - (\gamma_{\text{rad}} + \gamma_{\text{abs}})t}$:
- **Pole:** $\omega_p = \omega_0 + j(\gamma_{\text{rad}} + \gamma_{\text{abs}})$ (strictly in the upper half-plane).
- **Zero:** $\omega_z = \omega_0 + j(\gamma_{\text{abs}} - \gamma_{\text{rad}})$ (crosses the real axis **at $\gamma_{\text{abs}} = \gamma_{\text{rad}}$**!).

Total loaded quality factor obeys $1/Q_{\text{tot}} = 1/Q_{\text{rad}} + 1/Q_{\text{abs}} \implies Q_{\text{tot}} = \frac{1}{2} Q_{\text{rad}} = \frac{1}{2} Q_{\text{abs}}$ **at critical coupling**!

### 3. Two-Port Symmetric CPA Condition
For an ultrathin symmetric unbacked sheet with $R = -1/(1+2x)$ and $T = 1 + R$, equal in-phase inputs ($a_+ = a_- = 1$) produce outgoing amplitude $b_\pm = R + T = 1 + 2R = \frac{2x - 1}{2x + 1} = 0$ identically at **$x = 0.5$** ($R_s = \eta_0/2 \approx 188.4\;\Omega/\text{sq}$) — achieving **$100\%$ coherent absorption** of *both* beams [@chong2010; @thongrattanasiri2012]!

### 4. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\gamma_{\text{rad}}, \gamma_{\text{abs}}$ | Radiative / loss decay rates | $\text{rad/s}$ | Equal at critical coupling ($\omega_0/2Q$) |
| $Q_{\text{rad}}, Q_{\text{abs}}$ | Radiative / absorptive $Q$ | — | $Q_{\text{tot}} = Q_{\text{abs}}/2$ at exact match |
| $\omega_z, \omega_p$ | Reflection zero / pole | $\text{rad/s}$ | $\operatorname{Im}(\omega_z) = 0$ defines exact CPA |

## Regime of Validity & Physical Limits

- **Total-$Q$ ceiling ([[L13]]):** A critically coupled absorber on FR-4 ($Q_{\text{abs}} \approx 50$) *automatically* forces $Q_{\text{rad}} = 50$ and loaded $Q_{\text{tot}} = 25$ ($\sim 4\%$ FBW)—wider bandwidth demands either **extra resistive loss** ($Q_{\text{abs}} \downarrow$) or **multiple overlapping poles** ([[C46]], [[L01]])!
- **Free-standing single-beam limit ([[L06]]):** Achieving single-beam $100\%$ absorption without a ground plane requires **two degenerate modes** of opposite parity (**Huygens' CPA**: $\gamma_{\text{rad},e} = \gamma_{\text{abs},e}$ AND $\gamma_{\text{rad},m} = \gamma_{\text{abs},m}$, see [[C14]]) [@radi2015].

## Design Guidelines & Engineering Trade-offs

- **Tuning an over-coupled absorber ($Q_{\text{rad}} < Q_{\text{abs}}$, low absorption):** Increase substrate $\tan\delta$, add resistive ink/chip-R, or reduce metal conductivity.
- **Tuning an under-coupled absorber ($Q_{\text{rad}} > Q_{\text{abs}}$, too lossy/closed):** Lower $R_s$, widen patch coupling gap, or increase spacer height $h$ to boost radiation leakage $\gamma_{\text{rad}}$.
- **Smart optical switching:** In 2-port CPA, shifting the relative phase of the two beams from $0^\circ$ to $180^\circ$ switches total absorption instantaneously from **$100\%$** (antinode on sheet!) to **$0\%$** (node on sheet!) [@baranov2017].

## Worked Example: Diagnosing FR-4 vs. Rogers 5880 Resonant Absorber Damping

Suppose a single-mode PEC-backed patch resonator has fixed geometry giving **$Q_{\text{rad}} = 50$** at $10\;\text{GHz}$:

| Substrate | $Q_{\text{abs}} \approx 1/\tan\delta$ | $Q_{\text{rad}} / Q_{\text{abs}}$ | Regime | $\Gamma(\omega_0)$ | Peak $A(\omega_0)$ | Loaded $Q_{\text{tot}}$ |
| :--- | :---: | :---: | :--- | :---: | :---: | :---: |
| **Rogers 5880** ($\tan\delta=0.0009$) | $1111$ | $0.045$ | Strongly over-coupled | $+0.914$ | **$16.5\%$** | $47.8$ |
| **RO4003C** ($\tan\delta=0.0027$) | $370$ | $0.135$ | Over-coupled | $+0.762$ | **$41.9\%$** | $44.0$ |
| **FR-4** ($\tan\delta=0.020$) | **$50$** | **$1.000$** | **CRITICAL COUPLING** | **$0.000$** | **$100.0\%$** | **$25.0$** ($4\%$ BW) |
| **High-loss ink** (effective) | $12.5$ | $4.000$ | Under-coupled | $-0.600$ | **$64.0\%$** | $10.0$ |

*(Note: verify $A(\omega_0)$ symmetry — $Q_{\text{rad}}/Q_{\text{abs}} = 0.25$ and $4.0$ both give identical $A(\omega_0) = 64.0\%$!)*

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article unifying TCMT damping ($\gamma_{\text{rad}} = \gamma_{\text{abs}}$), $e^{+j\omega t}$ complex-frequency zero–pole plane, 2-port time-reversed-laser CPA, custom two-panel SVG schematic, verified citations (`radi2015`, `chong2010`, `baranov2017`, `fan2003`, `thongrattanasiri2012`), and FR-4/Rogers/RO4003C worked diagnosis. |
