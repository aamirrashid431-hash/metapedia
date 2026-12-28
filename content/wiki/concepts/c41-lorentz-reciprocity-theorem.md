---
id: 'C41'
type: 'concept'
slug: 'lorentz-reciprocity-theorem'
title: 'Lorentz Reciprocity Theorem'
short_title: 'Lorentz Reciprocity Theorem'
domain: 'Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Proves that any linear, time-invariant (LTI) metasurface made of symmetric ε, μ media strictly obeys S = Sᵀ—demystifying "passive one-way isolator" myths and classifying the only 3 physical routes to break reciprocity.'
core_equation: '\oint_S (\mathbf{E}_1\times\mathbf{H}_2 - \mathbf{E}_2\times\mathbf{H}_1)\cdot d\mathbf{S} = 0 \implies \mathbf{S} = \mathbf{S}^T'
prerequisites: ['C05', 'C34']
related_concepts: ['C06', 'C37', 'C40', 'C42', 'C68']
related_limits: ['L09', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['caloz2018', 'jalas2013', 'shi2015', 'sounas2017', 'zhang2018', 'fedotov2006']
aliases: ['Lorentz Reciprocity', 'Reciprocity Theorem', 'S = S^T', 'Electromagnetic Reciprocity', 'One-Way Isolator Myth']
---

## Lead Definition

The **Lorentz Reciprocity Theorem** states that for any **linear, time-invariant (LTI)** electromagnetic medium possessing symmetric permittivity, permeability, and magnetoelectric constitutive tensors ($\bar{\bar{\varepsilon}} = \bar{\bar{\varepsilon}}^T$, $\bar{\bar{\mu}} = \bar{\bar{\mu}}^T$, $\bar{\bar{\xi}} = -\bar{\bar{\zeta}}^T$), interchanging excitation sources and observation detectors leaves their measured reaction identical—forcing the network **scattering matrix to be symmetric: $\mathbf{S} = \mathbf{S}^T$** [@caloz2018; @jalas2013]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

In metasurface and 6G RIS engineering, reciprocity prevents designers from pursuing impossible "passive geometric one-way isolators": chirality, loss, asymmetric multilayer stacks, or [[C40|asymmetric circular transmission]] can *never* build a true isolator or break symmetric uplink/downlink wireless channel reciprocity unless one hypothesis of Lorentz's theorem is broken **explicitly** (magnetic bias, spatiotemporal modulation, or nonlinearity) [@jalas2013; @caloz2018].

## Physical Intuition & Mechanism

- **Geometric asymmetry ≠ Nonreciprocity:** Placing a copper patch on one side of a glass slab makes reflection unequal ($R^+ \neq R^-$), and twisting a bilayer breaks mirror symmetry ($|t_{RL}| \neq |t_{LR}|$, [@fedotov2006]). Yet for *every* reciprocal port pair $(m, n)$, the forward transfer coefficient equals the backward coefficient ($S_{mn} = S_{nm}$)—including identical TX→RX and RX→TX path gain through any passive static RIS!
- **The 3 physical routes to break reciprocity ([[L09]], [[C42]]):**
  1. **Magneto-optic / ferrite bias ($\bar{\bar{\varepsilon}} \neq \bar{\bar{\varepsilon}}^T$ or $\bar{\bar{\mu}} \neq \bar{\bar{\mu}}^T$):** Static magnetic field $\mathbf{B}_0$ breaks time-reversal symmetry microscopically (Faraday rotators, YIG circulators), though constrained at GHz frequencies by [[L11|Snoek's limit]].
  2. **Spatiotemporal modulation ($\partial\varepsilon/\partial t \neq 0$, [[C68]]):** Switching PIN diodes/varactors cyclically in space and time (STC metasurfaces [@zhang2018; @sounas2017]) achieves **magnet-free, linear, PCB-compatible nonreciprocity**!
  3. **Nonlinearity ($\varepsilon(|\mathbf{E}|^2)$):** Strong forward fields detune a cavity while weak backward fields do not—**caveat**: fails as a practical isolator under *simultaneous* forward+backward waves due to **dynamic reciprocity** [@shi2015]!

![Two-panel schematic of the Lorentz Reciprocity Theorem (C41). Left: passive LTI symmetric two-port (S₂₁ = S₁₂ even for chiral/lossy/asymmetric stacks) contrasted with a true one-way isolator (|S₂₁| ≠ |S₁₂|). Right: summary comparison of the 3 rigorous mechanisms that violate Lorentz reciprocity (magneto-optic/ferrite bias, spatiotemporal STC modulation, and nonlinearity with dynamic-reciprocity warning).](diagrams/c41-lorentz-reciprocity-theorem.svg)

## Mathematical Formulation

### 1. Integral Reaction Form & Tensor Symmetry Conditions
Let two monochromatic source distributions $(\mathbf{J}_1, \mathbf{M}_1)$ and $(\mathbf{J}_2, \mathbf{M}_2)$ generate fields $(\mathbf{E}_1, \mathbf{H}_1)$ and $(\mathbf{E}_2, \mathbf{H}_2)$ inside a volume $V$ bounded by $S$ under $e^{+j\omega t}$. Taking $\nabla\cdot(\mathbf{E}_1\times\mathbf{H}_2 - \mathbf{E}_2\times\mathbf{H}_1)$ yields Lorentz's lemma [@caloz2018]:

$$
\oint_S (\mathbf{E}_1\times\mathbf{H}_2 - \mathbf{E}_2\times\mathbf{H}_1)\cdot d\mathbf{S}
= \int_V \bigl(\mathbf{E}_2\cdot\mathbf{J}_1 - \mathbf{H}_2\cdot\mathbf{M}_1 - \mathbf{E}_1\cdot\mathbf{J}_2 + \mathbf{H}_1\cdot\mathbf{M}_2\bigr)\,dV
$$

provided the medium is LTI and satisfies **$\bar{\bar{\varepsilon}} = \bar{\bar{\varepsilon}}^T$, $\bar{\bar{\mu}} = \bar{\bar{\mu}}^T$, $\bar{\bar{\chi}}_{em} = -\bar{\bar{\chi}}_{me}^T$** ([[C05]]). Note that **loss** ($\operatorname{Im}\varepsilon < 0$ or $\sigma > 0$) preserves symmetry and **never breaks reciprocity**! Evaluating on waveguide/Floquet ports enforces $\mathbf{S} = \mathbf{S}^T$ (and with passivity, $\mathbf{S}^\dagger\mathbf{S} \preceq \mathbf{I}$, [[L09]]).

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{S}$ | Multi-port scattering matrix | — | Obeys $\mathbf{S} = \mathbf{S}^T$ (reciprocal) and $\mathbf{S}^\dagger\mathbf{S} \preceq \mathbf{I}$ (passive) |
| $\bar{\bar{\varepsilon}}, \bar{\bar{\mu}}$ | Permittivity / permeability tensors | $\text{F/m}, \text{H/m}$ | Symmetric for reciprocal media (loss allowed!) |
| $\bar{\bar{\chi}}_{em}, \bar{\bar{\chi}}_{me}$ | Magnetoelectric surface tensors | $\text{m}$ | Reciprocity forces $\bar{\bar{\chi}}_{em} = -\bar{\bar{\chi}}_{me}^T$ |

## Regime of Validity & Physical Limits

- **Static wireless RIS channel symmetry ([[L09]]):** For a static passive RIS between BS and UE, $h_{\text{BS}\to\text{UE}} = h_{\text{UE}\to\text{BS}}$ identically (TDD reciprocity holds!). Only active amplifiers or STC modulation ([[C68]]) break link symmetry.
- **No optical isolator loophole:** Passing Jalas *et al.*'s strict test [@jalas2013] requires showing $\mathbf{S} \neq \mathbf{S}^T$ across *all* polarization/spatial modes—blocking only one input polarization while converting and transmitting the orthogonal polarization is **asymmetric transmission**, *not* optical isolation!

## Design Guidelines & Engineering Trade-offs

| Goal | Reciprocal? | Recommended Solution |
| :--- | :---: | :--- |
| **Asymmetric $R^+ \neq R^-$ or AR match** | Yes | $\Omega$-bianisotropic 3-layer stack ([[C29]]) |
| **Polarization diode ($|t_{RL}| \neq |t_{LR}|$)** | Yes | Planar chiral $C_1/C_2$ bilayer ([[C40]]) |
| **Magnet-free RF/6G isolator or duplexer** | **No** | Space-time-coding PIN array ([[C68]], [@zhang2018]) |
| **High-power CW optical isolator** | **No** | Magneto-optic garnet bias (Faraday) |

## Worked Example: Auditing a Claimed "Passive Chiral One-Way Isolator"

Suppose a paper claims a static, passive, non-magnetic bilayer achieves forward transmission $t_{yx} = 0.90$ ($81\%$) and backward $t_{yx} = 0.05$ ($0.25\%$) for $\hat{x}$-input, labeling it a "one-way isolator." Checking Lorentz reciprocity ($\mathbf{T}_{\text{bwd}} = \begin{pmatrix} t_{xx} & -t_{yx} \\ -t_{xy} & t_{yy} \end{pmatrix}$ in fixed lab coordinates, [[C34]]):
- Backward $\hat{x}\to\hat{y}$ is $-t_{xy}^{\text{fwd}} = -0.05$ (small!).
- **HOWEVER**, backward $\hat{y}\to\hat{x}$ is **$-t_{yx}^{\text{fwd}} = -0.90$ ($81\%$!)** — meaning an unpolarized or $\hat{y}$-polarized backward wave blasts straight back through the "isolator" with only $0.9\;\text{dB}$ loss! Conclusion: **Reciprocal asymmetric polarization converter ([[C40]]), NOT an isolator!**

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with Lorentz reaction integral ($e^{+j\omega t}$), tensor conditions, Jalas isolator test, 3 reciprocity-breaking pathways, custom two-panel SVG schematic, verified citations (`caloz2018`, `jalas2013`, `shi2015`, `sounas2017`, `zhang2018`), and isolator-claim audit example. |
