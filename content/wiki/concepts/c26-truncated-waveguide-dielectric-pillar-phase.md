---
id: 'C26'
type: 'concept'
slug: 'truncated-waveguide-dielectric-pillar-phase'
title: 'Truncated-Waveguide / Dielectric Pillar Phase'
short_title: 'Truncated-Waveguide / Dielectric Pillar…'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Recommended'
bloom_level: 'C3'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Implements full 0–2π transmission phase with >85–95% efficiency in all-dielectric metalenses by varying the width w of tall, weakly coupled high-index nanopillars acting as truncated vertical waveguides (Φ = k₀ n_eff(w) H).'
core_equation: '\Phi(w) = k_0\,n_{\text{eff}}(w)\,H, \qquad H \ge \frac{\lambda_0}{n_{\text{eff},\max} - n_{\text{eff},\min}}'
prerequisites: ['C04', 'C05']
related_concepts: ['C28', 'C29', 'C52', 'C53']
related_limits: ['L04', 'L05', 'L07', 'L08']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['chen2020natrev', 'khorasaninejad2017', 'khorasaninejad2016', 'arbabi2015nn']
aliases: ['Dielectric Pillar Phase', 'Propagation Phase', 'Nanopost Metalens', 'Truncated Waveguide', 'Effective Index Phase']
---

## Lead Definition

**Truncated-waveguide (dielectric pillar) phase control** is the primary high-efficiency mechanism behind modern all-dielectric optical, IR, THz, and mmWave metalenses [@khorasaninejad2017; @arbabi2015nn; @chen2020natrev]. Each high-index pillar of height $H$ and width/diameter $w$ acts as a short segment of vertical optical waveguide whose fundamental mode effective index $n_{\text{eff}}(w)$ scales smoothly with fill factor, imparting propagation phase **$\Phi(w) = k_0 n_{\text{eff}}(w) H$**. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Because optical energy stays tightly confined *inside* each lossless dielectric post ($\text{TiO}_2$, $\text{Si}$, $\text{GaN}$, $\text{Si}_3\text{N}_4$), nearest-neighbor crosstalk is weak, enabling **$0\text{–}2\pi$ wavefront shaping at $>85\%\text{–}95\%$ transmission efficiency** without ohmic metallic losses or sharp high-$Q$ resonance dips!

## Physical Intuition & Mechanism

- **Thin pillar vs. fat pillar:** A narrow post ($w \ll \lambda_0$) pushes most of the evanescent mode tail into the surrounding air ($n_{\text{eff}} \approx n_{\text{air}} = 1.0$, fast phase velocity, minimum phase delay). A wide post ($w \to p$) traps the mode inside the high-index dielectric ($n_{\text{eff}} \to n_{\text{mat}}$, slow phase velocity, maximum phase delay!).
- **Non-resonant efficiency:** Unlike narrowband plasmonic dipoles or resonant Huygens patches ([[C25]]), waveguiding is intrinsically smooth across wavelength—giving robust transmission amplitude and straightforward integration with birefringent polarization multiplexing (rectangular pillars, [[C29]], [@arbabi2015nn]) or dispersion-engineered achromatic metalenses ([[C53]])!

![Two-panel schematic of Truncated-Waveguide / Dielectric Pillar Phase (C26). Left: vertical array of TiO₂ nanopillars on SiO₂ showing increasing width w yielding 0° to 360° phase wrap with weak inter-pillar coupling and H ≥ λ₀/(n_eff,max − n_eff,min). Right: smooth propagation phase curve Φ(w) at λ₀ = 532 nm for H = 600 nm TiO₂ posts achieving full 2π coverage.](diagrams/c26-truncated-waveguide-dielectric-pillar-phase.svg)

## Mathematical Formulation

### 1. Propagation Phase & Minimum Pillar Height
For a vertical pillar of height $H$ supporting a single dominant guided mode $\mathrm{HE}_{11}$ of effective index $n_{\text{eff}}(w) \in (n_{\text{air}}, n_{\text{mat}})$:

$$
\Phi(w) = \frac{2\pi}{\lambda_0}\,n_{\text{eff}}(w)\,H, \qquad
H \ge \frac{\lambda_0}{n_{\text{eff},\max} - n_{\text{eff},\min}}
$$

Achieving full $2\pi$ coverage requires sufficient index contrast $\Delta n_{\text{eff}}$. At the same time, avoiding higher-order grating lobes inside a metalens of numerical aperture $\mathrm{NA}$ enforces the Nyquist sampling pitch ([[L04]], [[L08]]):

$$
p \le \frac{\lambda_0}{2\,\mathrm{NA}} \quad (\text{or } \le \frac{\lambda_0}{1 + \mathrm{NA}} \text{ for single-order exit})
$$

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $H$ | Pillar height | $\text{m}$ | Sets total phase accumulation span $\Delta\Phi = k_0 \Delta n_{\text{eff}} H$ |
| $w$ | Pillar width / diameter | $\text{m}$ | Tunes $n_{\text{eff}}(w)$ smoothly between air and $n_{\text{mat}}$ |
| $n_{\text{eff}}(w)$ | Guided-mode effective index | — | Solved via 2D waveguide eigenmode solver |
| $p$ | Lattice pitch | $\text{m}$ | Must prevent diffraction orders and satisfy Nyquist |

## Regime of Validity & Physical Limits

- **High-aspect-ratio fabrication limit ([[L15]]):** Lower-index materials (e.g., $\text{Si}_3\text{N}_4, n \approx 2.0$) need tall pillars ($H \gtrsim 1.5\lambda_0$), yielding aspect ratios $H/w_{\min} > 10\text{:}1$ that challenge deep etching.
- **High-NA local-periodicity breakdown ([[L07]], [[L08]]):** Steep phase gradients ($\mathrm{NA} > 0.7$) force strong adjacent-pillar width jumps ($w_m \ll w_{m+1}$), exciting shadowing and inter-waveguide coupling that lower experimental focusing efficiency [@khorasaninejad2017].
- **Group-delay dispersion ([[C52]], [[C53]]):** Simple single-height pillars are chromatic (focal length $f \propto 1/\lambda_0$); broadband focusing requires joint $(\Phi, \tau_g)$ library synthesis [@chen2020natrev].

## Design Guidelines & Engineering Trade-offs

| Band / Material | Index $n$ | Typical Height $H$ | Aspect Ratio | Key Benefit |
| :--- | :---: | :---: | :---: | :--- |
| **Visible ($\text{TiO}_2$, $532\;\text{nm}$)** | $2.45$ | $600\;\text{nm}$ | $\sim 6\text{–}10\text{:}1$ | Zero visible absorption [@khorasaninejad2016] |
| **NIR ($1550\;\text{nm}$, a-Si)** | $3.48$ | $650\text{–}800\;\text{nm}$ | $\sim 4\text{–}6\text{:}1$ | Compact CMOS-ready silicon photonics [@arbabi2015nn] |
| **mmWave / THz (3D-printed / Si)** | $1.6\text{–}3.4$ | $0.8\text{–}2.5\,\lambda_0$ | $3\text{–}6\text{:}1$ | Low-loss dielectric transmitarrays |

## Worked Example: Visible $532\;\text{nm}$ $\text{TiO}_2$ Metalens Pillar Height

For $\text{TiO}_2$ nanopillars ($n_{\text{mat}} = 2.45$) in air ($n_{\text{air}} = 1.0$) at $\lambda_0 = 532\;\text{nm}$:
1. Theoretical minimum height (if $n_{\text{eff}}$ spanned the full $1.00 \to 2.45$): $H_{\min} = 532 / (2.45 - 1.00) = \mathbf{366.9\;\text{nm}}$.
2. Practical finite-feature design ($H = \mathbf{600\;\text{nm}}$): required effective-index swing drops to $\Delta n_{\text{eff}} = 532 / 600 = \mathbf{0.887}$ (easily realized between $w = 80\;\text{nm}$ with $n_{\text{eff}} \approx 1.35$ and $w = 250\;\text{nm}$ with $n_{\text{eff}} \approx 2.24$, maintaining clean fabrication margin!) [@khorasaninejad2016].

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with waveguide phase formalism, sampling/aspect-ratio limits, custom two-panel SVG schematic, verified citations (`chen2020natrev`, `khorasaninejad2017`, `khorasaninejad2016`, `arbabi2015nn`), and 532 nm TiO₂ worked example. |
