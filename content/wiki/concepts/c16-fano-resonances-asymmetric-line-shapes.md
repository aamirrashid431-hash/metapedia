---
id: 'C16'
type: 'concept'
slug: 'fano-resonances-asymmetric-line-shapes'
title: 'Fano Resonances & Asymmetric Line Shapes'
short_title: 'Fano Resonances & Asymmetric Line Shapes'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Recommended'
bloom_level: 'C3'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Interference between a narrow discrete dark mode and a broad bright continuum produces sharp asymmetric zero-to-unity Fano spectral slopes ideal for ultrasensitive biosensing, switching, and filtering.'
core_equation: 'T(\varepsilon) = \frac{(q + \varepsilon)^2}{(1 + q^2)(1 + \varepsilon^2)}, \qquad \varepsilon = \frac{2(\omega - \omega_0)}{\Gamma}'
prerequisites: ['C02', 'C04']
related_concepts: ['C14', 'C15', 'C55']
related_limits: ['L03', 'L04', 'L13', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['fan2003', 'miroshnichenko2010', 'limonov2017', 'koshelev2018']
aliases: ['Fano Resonance', 'Asymmetric Resonance', 'Dark Mode', 'Fano Line Shape', 'Fano Parameter']
---

## Lead Definition

**Fano resonances** arise when a narrow, weakly radiating **discrete ("dark") mode** interferes coherently with a broad, directly excited **continuum ("bright") channel**, producing a strikingly asymmetric spectral transition jumping rapidly from **$0\%$ (destructive zero)** to **$100\%$ (constructive peak)** [@miroshnichenko2010; @limonov2017; @fan2003]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Because that abrupt zero-to-unity edge is far steeper than a symmetric Lorentzian of the same linewidth $\Gamma$, Fano metasurfaces—especially symmetry-broken **asymmetric split-ring resonators** and **quasi-BIC arrays** ([[C55]], [@koshelev2018])—power high-figure-of-merit refractive-index biosensors, optical/THz modulators, and sharp channel filters!

## Physical Intuition & Mechanism

- **Phase jump across resonance:** As frequency sweeps through $\omega_0$, the dark mode's scattered phase swings abruptly by $180^\circ$ while the bright continuum's background phase barely moves. On one side of $\omega_0$, the two pathways interfere *constructively* (peak $= 1$); immediately across $\omega_0$, they swing out of phase and cancel *destructively* (zero $= 0$)!
- **Asymmetry factor $q$:** Defined as the ratio of discrete-to-continuum transition amplitudes, $q$ dials smoothly from a **symmetric notch ($q = 0$, EIT-like dip)** to a **maximally asymmetric steep ramp ($q = \pm 1$)** to a **classic symmetric Lorentzian peak ($|q| \to \infty$)** [@miroshnichenko2010].

![Two-panel schematic of Fano Resonances & Asymmetric Line Shapes (C16). Left: two-path interference block diagram (broad bright continuum + narrow dark trapped mode summing to sharp 0%-to-100% Fano slope) and canonical formula. Right: exact normalized Fano profiles T(ε) vs. reduced detuning ε = 2(ω − ω₀)/Γ for q = 0 (symmetric dip), q = +1 (steepest slope), and q = −2 (flipped asymmetry).](diagrams/c16-fano-resonances-asymmetric-line-shapes.svg)

## Mathematical Formulation

### 1. Canonical Fano Formula & Extremum Locations [@miroshnichenko2010; @limonov2017]
$$
T(\varepsilon) = \frac{(q + \varepsilon)^2}{(1 + q^2)(1 + \varepsilon^2)}, \qquad \varepsilon = \frac{2(\omega - \omega_0)}{\Gamma}
$$

Setting $dT/d\varepsilon = 0$ locates the exact spectral zero, unity peak, and peak-to-zero spacing:

$$
T_{\min} = 0 \;\;\text{at}\;\; \varepsilon_{\text{zero}} = -q, \qquad
T_{\max} = 1 \;\;\text{at}\;\; \varepsilon_{\text{peak}} = \frac{1}{q}, \qquad
|\varepsilon_{\text{peak}} - \varepsilon_{\text{zero}}| = |q| + \frac{1}{|q|} \ge 2
$$

Crucially, the minimum peak-to-zero frequency spacing **$\Delta\omega = \Gamma$** occurs strictly at **$q = \pm 1$**—maximizing amplitude-modulation slope $|dT/d\omega|$ for fixed $Q$!

### 2. Connection to TCMT Background Matrix ([[C15]] [@fan2003])
In [[C15|TCMT]], a lossless 2-port slab with non-zero direct background transmission $t_{\text{bg}}$ and reflection $r_{\text{bg}}$ yields $T(\omega) = \left|t_{\text{bg}} - \frac{(r_{\text{bg}} \pm t_{\text{bg}})\gamma_r}{j(\omega - \omega_0) + \gamma_r}\right|^2$, which reduces identically to the Fano formula with **$q = \pm t_{\text{bg}}/r_{\text{bg}}$** (for symmetric even/odd modes).

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $q$ | Fano asymmetry parameter | — | $q = 0$: dip; $q = \pm 1$: sharpest slope; $|q|\to\infty$: Lorentzian |
| $\varepsilon$ | Reduced frequency detuning | — | $2(\omega - \omega_0)/\Gamma$ |
| $\Gamma$ | Resonance linewidth (FWHM) | $\text{rad/s}$ | Set by radiative + loss rates $2(\gamma_r + \gamma_a)$ |

## Regime of Validity & Physical Limits

- **Loss washes out the $0\text{–}100\%$ contrast:** Finite intrinsic damping $\gamma_a > 0$ lifts the zero off $0$ and depresses the peak below $1$; high-$Q$ Fano sensors require low-loss dielectrics or superconductors/Rogers ([[C47]], [[C82]]).
- **Fabrication robustness ceiling ([[L15]], [[C82]]):** Pushing $Q > 10^3$ shrinks linewidth below PCB/lithography drift, turning nominal sharp slopes into low-yield fragile chips!

## Design Guidelines & Engineering Trade-offs

| Parameter $q$ | Line Shape | Zero $\varepsilon$ | Peak $\varepsilon$ | Best Application |
| :---: | :--- | :---: | :---: | :--- |
| **$q = 0$** | Symmetric notch | $0$ | $\pm\infty$ | Narrowband bandstop / EIT transparency |
| **$q = \pm 1$** | **Steep asymmetric ramp** | $\mp 1$ | $\pm 1$ | **Max-slope biosensors & EO modulators** |
| **$q = \pm 2$** | Flipped sharp dip–peak | $\mp 2$ | $\pm 0.5$ | Steep filter roll-off skirt |
| **$|q| \to \infty$** | Symmetric Lorentzian | $\mp\infty$ | $0$ | Standard bandpass resonator |

## Worked Example: Extremum Audit Across $q = 0, +1, +2, -2$

For a $100\;\text{GHz}$ metasurface with $\Gamma / (2\pi) = 1.0\;\text{GHz}$ ($Q = 100$):
- **$q = 0$:** Zero sits at $100.0\;\text{GHz}$ ($T = 0$), recovering to $1$ asymptotically far from resonance.
- **$q = +1$:** Zero sits at $\varepsilon = -1$ ($99.5\;\text{GHz}$), unity peak at $\varepsilon = +1$ ($100.5\;\text{GHz}$) — the entire $0\% \to 100\%$ swing happens inside just **$1.0\;\text{GHz}$** ($1\%$ bandwidth)!
- **$q = +2$:** Zero at $\varepsilon = -2$ ($99.0\;\text{GHz}$), peak at $\varepsilon = +0.5$ ($100.25\;\text{GHz}$), spacing $1.25\;\text{GHz}$.
- **$q = -2$:** Mirror image — peak at $99.75\;\text{GHz}$ ($\varepsilon = -0.5$), zero at $101.0\;\text{GHz}$ ($\varepsilon = +2$).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with canonical Fano derivation, TCMT link, extremum spacing proof, custom two-panel SVG schematic, verified citations (`fan2003`, `miroshnichenko2010`, `limonov2017`, `koshelev2018`), and 100 GHz worked example. |
