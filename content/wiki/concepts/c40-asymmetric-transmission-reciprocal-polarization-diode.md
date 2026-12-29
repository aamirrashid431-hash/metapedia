---
id: 'C40'
type: 'concept'
slug: 'asymmetric-transmission-reciprocal-polarization-diode'
title: 'Asymmetric Transmission (Reciprocal Polarization Diode)'
short_title: 'Asymmetric Transmission (Reciprocal…'
domain: 'Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Demonstrates how passive reciprocal chiral/anisotropic sheets yield Δ_lin = |t_xy|² − |t_yx|² ≠ 0 (forward vs. backward asymmetry for a fixed polarization) while strictly obeying Lorentz reciprocity S = Sᵀ.'
core_equation: '\Delta_{\text{lin}}^x = |t_{yx}|^2 - |t_{xy}|^2 \neq 0, \qquad \mathbf{T}_{\text{bwd}} = \begin{bmatrix} t_{xx} & -t_{yx} \\ -t_{xy} & t_{yy} \end{bmatrix}'
prerequisites: ['C05']
related_concepts: ['C34', 'C38', 'C41', 'C68']
related_limits: ['L09']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['fedotov2006', 'caloz2018', 'menzel2010', 'khaliq2023']
aliases: ['Asymmetric Transmission', 'Reciprocal Polarization Diode', 'Cross-Polarization Asymmetry', 'AT Parameter']
---

## Lead Definition

**Asymmetric transmission (AT)** occurs when a *passive, linear, time-invariant, strictly reciprocal* metasurface exhibits strongly different total transmittance for forward ($+z$) versus backward ($-z$) incidence of the **same fixed polarization state** [@fedotov2006; @menzel2010]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Because Lorentz reciprocity ([[L09]], [[C41]]) swaps off-diagonal cross-polarization elements when propagation reverses (**$t_{xy}^{\text{bwd}} = -t_{yx}^{\text{fwd}}$**), any sheet with **$|t_{yx}| \neq |t_{xy}|$** yields **$\Delta_{\text{lin}} = |t_{yx}|^2 - |t_{xy}|^2 \neq 0$**—acting as a *polarization-converting* diode **without violating reciprocity or functioning as a true optical/RF isolator** [@caloz2018]!

## Physical Intuition & Mechanism

- **Why forward and backward differ for $E_x$:** Suppose a bilayer twisted converter turns forward $E_x \to E_y$ with $|t_{yx}| = 0.90$ ($81\%$ transmitted), while blocking forward $E_y \to E_x$ ($|t_{xy}| = 0.10$, $1\%$) and cancelling co-pol ($t_{xx} = t_{yy} = 0$). Reversing propagation swaps the off-diagonals: a backward **$E_x$** wave now sees $t_{xy} = 0.10$ ($1\%$ transmitted, **blocked!**).
- **Why it is NOT an isolator ([[L09]]):** The forward wave emerged as **$E_y$**—*not* $E_x$! If that emerging $E_y$ bounces off a mirror and comes *back* as backward $E_y$, it hits the backward $E_y \to E_x$ channel with **$|t_{yx}|^2 = 81\%$** and travels straight back into the source! Total multi-mode reciprocity ($\mathbf{S} = \mathbf{S}^T$) holds *identically* [@caloz2018]!

![Two-panel schematic of Asymmetric Transmission (C40). Left: forward x-polarized wave converting to y-out at 81% (t_yx = 0.9) vs. backward x-polarized wave blocked at 1% (t_xy = 0.1), clarifying that backward y → x still transmits 81%. Right: 4×4 reciprocal scattering matrix proof T_bwd = (t_xx, −t_yx; −t_xy, t_yy) and paper-review red flag against false "passive isolator" claims.](diagrams/c40-asymmetric-transmission-reciprocal-polarization-diode.svg)

## Mathematical Formulation

### 1. Reciprocal Backward Transmission Matrix ([[L09]], [[C34]])
For a reciprocal 2-port slab with forward linear Jones matrix $\mathbf{T}_{\text{fwd}} = \begin{bmatrix} t_{xx} & t_{xy} \\ t_{yx} & t_{yy} \end{bmatrix}$:

$$
\mathbf{T}_{\text{bwd}} = \begin{bmatrix} t_{xx} & -t_{yx} \\ -t_{xy} & t_{yy} \end{bmatrix}
$$

The linear AT parameter $\Delta_{\text{lin}}$ comparing total transmittance of $x$-polarized forward vs. backward incidence is:

$$
\Delta_{\text{lin}}^x = T_{\text{fwd}}^x - T_{\text{bwd}}^x = \bigl(|t_{xx}|^2 + |t_{yx}|^2\bigr) - \bigl(|t_{xx}|^2 + |t_{xy}|^2\bigr) = |t_{yx}|^2 - |t_{xy}|^2 = -\Delta_{\text{lin}}^y
$$

Identically, in the circular basis (2D-chiral planar sheets [@fedotov2006]), $\Delta_{\text{circ}}^+ = |t_{-+}|^2 - |t_{+-}|^2 = -\Delta_{\text{circ}}^-$.

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\Delta_{\text{lin}}^x, \Delta_{\text{lin}}^y$ | Linear AT parameter | — | Bounded in $[-1, +1]$; $\Delta^x + \Delta^y \equiv 0$ |
| $\mathbf{T}_{\text{fwd}}, \mathbf{T}_{\text{bwd}}$ | Forward / backward Jones matrix | — | Off-diagonals negate and transpose by $\mathbf{S} = \mathbf{S}^T$ |

## Regime of Validity & Physical Limits

- **Strict reciprocity check ([[L09]]):** The polarization-summed trace is *always* identical: $T_{\text{fwd}}^x + T_{\text{fwd}}^y \equiv T_{\text{bwd}}^x + T_{\text{bwd}}^y$.
- **True isolation requires breaking LTI symmetry:** Magnetic ferrites, nonlinear power dependence, or cyclic **space-time coding (STC, [[C68]])** are required for true $|S_{21}| \neq |S_{12}|$ isolation [@caloz2018].
- **Single-layer vs. bilayer:** A single planar 2D-chiral sheet produces *circular* AT ($\Delta_{\text{circ}} \neq 0$) [@fedotov2006]; broadband *linear* AT ($\Delta_{\text{lin}} \to 1$) requires breaking $z$-mirror symmetry via a substrate or 2–3 cascaded anisotropic layers [@menzel2010].

## Design Guidelines & Engineering Trade-offs

| Target | Required Symmetry | Max $|\Delta|$ | Typical Stack |
| :--- | :--- | :---: | :--- |
| **Linear AT ("pol. diode")** | Anisotropic + broken $z$-mirror | $\to 1.0$ | Twisted bilayer / 3-layer polarizer |
| **Circular AT** | 2D chiral ($C_1/C_2$, no mirror) | $\le 0.5\text{–}0.9$ | Single planar fish-scale / gammadion [@fedotov2006] |
| **True 1-way RF isolator** | Break [[L09]] (non-LTI / ferrite) | N/A | Ferrite junction or STC ([[C68]]) |

## Worked Example: Audit of a "90% Asymmetric Transmission Diode"

A bilayer metasurface has $t_{xx} = t_{yy} = 0$, $t_{yx} = 0.90$, and $t_{xy} = 0.10$:
1. **Forward $E_x$:** $T_{\text{fwd}}^x = 0^2 + 0.90^2 = \mathbf{81.0\%}$ (emerges as $E_y$).
2. **Backward $E_x$:** $T_{\text{bwd}}^x = 0^2 + (-0.10)^2 = \mathbf{1.0\%} \implies \Delta_{\text{lin}}^x = \mathbf{+0.80}$ ($+19.1\;\text{dB}$ contrast for $E_x$!).
3. **Reciprocity check on backward $E_y$:** $T_{\text{bwd}}^y = (-0.90)^2 + 0^2 = \mathbf{81.0\%}$, confirming $T_{\text{fwd}}^x + T_{\text{fwd}}^y = 82.0\% \equiv T_{\text{bwd}}^x + T_{\text{bwd}}^y$! Calling this device an "isolator" fails peer review under [[L09]]!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with reciprocal backward-matrix proof, paper-review red flag against false isolator claims, custom two-panel SVG schematic, verified citations (`fedotov2006`, `caloz2018`, `menzel2010`, `khaliq2023`), and worked matrix audit. |
