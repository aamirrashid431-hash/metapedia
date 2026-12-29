---
id: 'C15'
type: 'concept'
slug: 'temporal-coupled-mode-theory-tcmt'
title: 'Temporal Coupled-Mode Theory (TCMT)'
short_title: 'Temporal Coupled-Mode Theory (TCMT)'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Analytical energy-conserving framework predicting metasurface reflection, transmission, and absorption spectra directly from resonance ω₀, radiative decay γ_r, and intrinsic loss γ_a without fitting full-wave geometry.'
core_equation: '\frac{da}{dt} = (j\omega_0 - \gamma_r - \gamma_a)a + \boldsymbol{\kappa}^T \mathbf{s}_+, \qquad \mathbf{s}_- = \mathbf{C}\mathbf{s}_+ + \mathbf{d}a'
prerequisites: ['C02', 'C04']
related_concepts: ['C14', 'C16', 'C47', 'C55']
related_limits: ['L03', 'L04', 'L06', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['fan2003', 'chong2010', 'baranov2017', 'miroshnichenko2010']
aliases: ['TCMT', 'Coupled-Mode Theory', 'Fan TCMT', 'Resonator Scattering Matrix', 'Decay-Rate Model']
---

## Lead Definition

**Temporal Coupled-Mode Theory (TCMT)** (developed in its general scattering form by Fan, Suh, and Joannopoulos [@fan2003]) is the minimal, exact energy-conserving model linking a resonant metasurface mode amplitude $a(t)$ (normalized so $|a|^2$ equals stored electromagnetic energy) to incoming ($\mathbf{s}_+$) and outgoing ($\mathbf{s}_-$) wave ports [@fan2003; @baranov2017]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

From just three physical numbers—center frequency **$\omega_0$**, radiative decay rate **$\gamma_r$**, and intrinsic ohmic/dielectric loss rate **$\gamma_a$**—TCMT predicts reflection, transmission, absorption, **critical coupling** ($\gamma_r = \gamma_a$, [[C47]]), the **$50\%$ unbacked single-beam ceiling** ([[L06]]), and **Fano asymmetry** ([[C16]])!

## Physical Intuition & Mechanism

- **Leakage balance controls peak absorption:** A resonator fed from a port leaks energy *back out* into radiation ($\gamma_r$) and *into heat* ($\gamma_a$). When $\gamma_r \gg \gamma_a$ (over-coupled), energy escapes before dissipating; when $\gamma_r \ll \gamma_a$ (under-coupled), waves bounce off the front without entering. Exact **critical coupling ($\gamma_r = \gamma_a$)** extinguishes reflection completely on a 1-port PEC-backed metasurface!
- **Why symmetric 2-port sheets cap at $50\%$:** An isolated electric-dipole sheet radiates *equally* to port 1 and port 2 ($\gamma_{r1} = \gamma_{r2} = \gamma_r/2$). A single-side wave excites the even mode symmetrically, leaving half its power escaping out the back/front—capping single-beam absorption strictly at **$50\%$** ([[L06]], [[C43]]) unless driven coherently from *both* sides (CPA, [[C47]], [@chong2010])!

![Two-panel schematic of Temporal Coupled-Mode Theory (C15). Left: single-resonator energy-flow diagram showing mode a(t), incoming/outgoing ports s₁₊, s₁₋, s₂₋, radiative rate γ_r, ohmic loss rate γ_a, and exact 1-port vs. 2-port peak absorption equations. Right: exact critical-coupled (γ_a = γ_r) Lorentzian spectra vs. normalized detuning (ω − ω₀)/γ_r showing 1-port A(ω₀) = 100%, 2-port A(ω₀) = 50% (L06), and 2-port T(ω₀) = 25%.](diagrams/c15-temporal-coupled-mode-theory-tcmt.svg)

## Mathematical Formulation

### 1. Dynamic Mode Equations ($e^{+j\omega t}$ Convention [@fan2003])
$$
\frac{da}{dt} = (j\omega_0 - \gamma_r - \gamma_a)\,a + \boldsymbol{\kappa}^T \mathbf{s}_+, \qquad
\mathbf{s}_- = \mathbf{C}\,\mathbf{s}_+ + \mathbf{d}\,a
$$

Energy conservation and time-reversal symmetry (for lossless $\gamma_a = 0$) impose three exact constraints on direct background matrix $\mathbf{C}$ and coupling vectors $\boldsymbol{\kappa}, \mathbf{d}$:

$$
\mathbf{d}^\dagger \mathbf{d} = 2\gamma_r, \qquad \boldsymbol{\kappa} = \mathbf{d} \;\;(\text{reciprocal}), \qquad \mathbf{C}\,\mathbf{d}^* = -\mathbf{d}, \qquad \mathbf{C}^\dagger \mathbf{C} = \mathbf{I}
$$

### 2. Closed-Form 1-Port & Symmetric 2-Port Scattering
Setting $d/dt = j\omega$ gives the exact resonant scattering matrix $\mathbf{S}(\omega) = \mathbf{C} + \frac{\mathbf{d}\mathbf{d}^T}{j(\omega - \omega_0) + \gamma_r + \gamma_a}$:

- **1-port (PEC-backed absorber, $C = -1$, $d = \sqrt{2\gamma_r}$):**
  $$
  \Gamma(\omega) = -1 + \frac{2\gamma_r}{j(\omega - \omega_0) + \gamma_r + \gamma_a}, \qquad
  A_1(\omega) = \frac{4\gamma_r\gamma_a}{(\omega - \omega_0)^2 + (\gamma_r + \gamma_a)^2}
  $$
- **2-port symmetric single-mode sheet ($t_{\text{bg}} = 1, r_{\text{bg}} = 0$, $d_1 = d_2 = \sqrt{\gamma_r}$):**
  $$
  A_2(\omega) = \frac{2\gamma_r\gamma_a}{(\omega - \omega_0)^2 + (\gamma_r + \gamma_a)^2} \le 50\% \quad \text{at } \gamma_a = \gamma_r
  $$

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $a(t)$ | Mode amplitude | $\text{J}^{1/2}$ | $|a|^2$ = total stored EM energy |
| $\gamma_r, \gamma_a$ | Radiative / absorptive decay rates | $\text{s}^{-1}$ | Total loaded linewidth $\Delta\omega_{\text{FWHM}} = 2(\gamma_r + \gamma_a)$ |
| $Q_r, Q_a$ | Partial quality factors | — | $Q_r = \omega_0/(2\gamma_r)$, $Q_a = \omega_0/(2\gamma_a)$ |
| $\mathbf{C}$ | Direct background matrix | — | Non-resonant reflection/transmission (generates [[C16|Fano]]!) |

## Regime of Validity & Physical Limits

- **Weak-coupling / high-$Q$ approximation:** Exact when total linewidth $\gamma_r + \gamma_a \ll \omega_0$ ($Q_{\text{tot}} \gtrsim 5$) and neighboring modes are well separated; strongly overlapping resonances require multi-mode TCMT!
- **Passive absorption limits ([[L06]], [[C47]]):** Single-mode symmetric 2-port sheets strictly cap at $50\%$; achieving $100\%$ without a PEC demands *either* two degenerate odd/even modes (Huygens/Kerker!) *or* coherent two-sided CPA illumination [@baranov2017].
- **Time-domain pole convention:** Under $e^{+j\omega t}$, causal poles sit strictly in the **upper half-plane** $\omega_{\text{pole}} = \omega_0 + j(\gamma_r + \gamma_a)$!

## Design Guidelines & Engineering Trade-offs

| Coupling Regime | Ratio $Q_r / Q_a = \gamma_a / \gamma_r$ | 1-Port $A(\omega_0)$ | 2-Port $A(\omega_0)$ | Practical Example |
| :--- | :---: | :---: | :---: | :--- |
| **Over-coupled** | $0.20$ | $55.6\%$ | $27.8\%$ | Low-loss Rogers sensing cavity |
| **Critical coupling** | **$1.00$** | **$100.0\%$** | **$50.0\%$ ([[L06]])** | Perfect narrowband absorber ([[C47]]) |
| **Under-coupled** | $5.00$ | $55.6\%$ | $27.8\%$ | Over-damped resistive sheet |

## Worked Example: 1-Port vs. 2-Port Coupling Audit

Compare three single-mode metasurfaces with partial quality factors $(Q_r, Q_a)$ at $\omega_0$:
1. **Over-coupled ($Q_r = 30, Q_a = 150$):** $\gamma_a/\gamma_r = 0.20 \implies$ 1-port **$A = 55.6\%$**, 2-port **$A = 27.8\%$**, 2-port peak transmission **$T = 69.4\%$** (mostly re-radiated!).
2. **Critically coupled ($Q_r = 50, Q_a = 50$):** $\gamma_a/\gamma_r = 1.00 \implies$ 1-port **$A = 100.0\%$**, 2-port **$A = 50.0\%$**, 2-port **$T = 25.0\%$** ($|R|^2 = 25.0\%$).
3. **Under-coupled ($Q_r = 150, Q_a = 30$):** $\gamma_a/\gamma_r = 5.00 \implies$ 1-port **$A = 55.6\%$**, 2-port **$A = 27.8\%$**, and for a resonant opaque-wall aperture ($t_{\text{bg}} = 0$), peak transmission drops to $T(\omega_0) = Q_a^2/(Q_r + Q_a)^2 = \mathbf{2.8\%}$ (vs. $69.4\%$ over-coupled and $25.0\%$ critical; for a direct-pass sheet with $t_{\text{bg}} = 1$, $T = |1 - \gamma_r/(\gamma_r+\gamma_a)|^2 = 69.4\%$!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with $e^{+j\omega t}$ TCMT matrix formalism, time-reversal/energy constraints, 1-port vs. 2-port spectra, custom two-panel SVG schematic, verified citations (`fan2003`, `chong2010`, `baranov2017`, `miroshnichenko2010`), and worked coupling audit. |
