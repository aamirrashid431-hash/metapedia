---
id: 'C34'
type: 'concept'
slug: 'jones-matrix-calculus-linear-circular-bases'
title: 'Jones Matrix Calculus (Linear & Circular Bases)'
short_title: 'Jones Matrix Calculus (Linear & Circular…'
domain: 'Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Compact 2×2 complex matrix algebra mapping incident to reflected/transmitted coherent polarization states across linear (x, y) and circular (R, L) bases—underpinning waveplates, converters, chirality, and PB phase.'
core_equation: '\mathbf{E}_{\text{out}} = \mathbf{J}\mathbf{E}_{\text{in}}, \qquad \mathbf{J}_{\text{circ}} = \mathbf{\Lambda}^{-1}\mathbf{J}_{\text{lin}}\mathbf{\Lambda}'
prerequisites: ['C05']
related_concepts: ['C25', 'C35', 'C36', 'C37', 'C39', 'C40', 'C41']
related_limits: ['L09']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['glybovski2016', 'menzel2010', 'khaliq2023', 'fedotov2006', 'caloz2018']
aliases: ['Jones Matrix', 'Jones Calculus', 'Circular Jones Matrix', 'Polarization Matrix', 'T-Matrix', 'R-Matrix']
---

## Lead Definition

**Jones matrix calculus** represents the linear, coherent polarization transformation of a planar metasurface at a single frequency and incidence direction by a **$2\times 2$ complex matrix $\mathbf{J}$** (written $\mathbf{R}$ in reflection or $\mathbf{T}$ in transmission) mapping incident transverse electric field amplitudes directly to outgoing field amplitudes: $\mathbf{E}_{\text{out}} = \mathbf{J}\mathbf{E}_{\text{in}}$ [@menzel2010; @glybovski2016]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Because full-wave EM solvers (CST/HFSS) report linear-port $S$-parameters $(x, y)$ directly, converting to the **circular basis** $(\text{RCP}, \text{LCP})$ via similarity transformation $\mathbf{J}_{\text{circ}} = \mathbf{\Lambda}^{-1}\mathbf{J}_{\text{lin}}\mathbf{\Lambda}$ is indispensable for diagnosing **chirality**, **circular dichroism (CD)** ([[C39]]), **asymmetric transmission** ([[C40]]), and **[[C25|PB geometric phase]]**.

## Physical Intuition & Mechanism

- **Coherent vs. incoherent:** Jones calculus tracks *exact optical phase* between orthogonal field components (required for interference, waveplates, and phase arrays). Partially polarized or depolarized broadband waves require the $4\times 4$ real **Mueller matrix** and Stokes vectors ([[C35]]).
- **Physical meaning of matrix entries:** Diagonal entries ($t_{xx}, t_{yy}$ or $t_{RR}, t_{LL}$) preserve polarization (**co-polarized**); off-diagonal entries ($t_{xy}, t_{yx}$ or $t_{RL}, t_{LR}$) convert energy into the orthogonal state (**cross-polarized**).
- **Diagonalization & eigen-polarizations:** Every non-degenerate Jones matrix acts cleanly as independent complex scalars along its two **eigen-polarizations** $(u, v)$—turning any linear waveplate design into simply tuning the amplitude match ($|r_u| = |r_v|$) and phase difference ($\Delta\phi = \angle r_u - \angle r_v = 180^\circ$ for HWP, $90^\circ$ for QWP)!

![Two-panel schematic of Jones Matrix Calculus (C34). Left: unitary similarity transformation between linear (x, y) CST/HFSS basis and circular (R, L) basis via Λ = (1/√2)((1,1), (−j,+j)), exact component mappings t_RR and t_RL under e⁺ʲωᵗ, in-plane rotation law, and reciprocity transpose rule. Right: five canonical metasurface Jones archetypes (isotropic C₄ mirror, half-wave rotator, quarter-wave plate, chiral rotator, and reciprocal asymmetric-transmission diode).](diagrams/c34-jones-matrix-calculus-linear-circular-bases.svg)

## Mathematical Formulation

### 1. Linear & Circular Bases ($e^{+j\omega t}$, Source-View IEEE Convention)
In the linear basis $(\hat{x}, \hat{y})$:

$$
\begin{pmatrix} E_{\text{out},x} \\ E_{\text{out},y} \end{pmatrix} =
\begin{pmatrix} t_{xx} & t_{xy} \\ t_{yx} & t_{yy} \end{pmatrix}
\begin{pmatrix} E_{\text{in},x} \\ E_{\text{in},y} \end{pmatrix}
$$

Using the **unitary** basis matrix $\mathbf{\Lambda} = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ -j & +j \end{pmatrix}$ ($\mathbf{\Lambda}^{-1} = \mathbf{\Lambda}^\dagger$, columns equal RCP $\mathbf{e}_+$ and LCP $\mathbf{e}_-$ for a $+z$ wave under $e^{+j\omega t}$!), the circular transmission matrix $\mathbf{T}_{\text{circ}} = \mathbf{\Lambda}^{-1}\mathbf{T}_{\text{lin}}\mathbf{\Lambda}$ evaluates to [@menzel2010; @khaliq2023]:

$$
\begin{pmatrix} t_{RR} & t_{RL} \\ t_{LR} & t_{LL} \end{pmatrix} =
\frac{1}{2}\begin{pmatrix}
(t_{xx} + t_{yy}) + j(t_{xy} - t_{yx}) & (t_{xx} - t_{yy}) - j(t_{xy} + t_{yx}) \\
(t_{xx} - t_{yy}) + j(t_{xy} + t_{yx}) & (t_{xx} + t_{yy}) - j(t_{xy} - t_{yx})
\end{pmatrix}
$$

*(Sign-convention check: notice $t_{RR} \neq t_{LL}$ requires $t_{xy} \neq t_{yx}$—the hallmark of **chirality** / optical activity! Also, in **reflection**, the reversed propagation direction flips $\hat{z} \to -\hat{z}$, swapping handedness labels unless tracked explicitly in IEEE vs. fixed-lab coordinates.)*

### 2. Rotation, Lorentz Reciprocity & Passivity Constraints
- **In-plane counter-clockwise rotation by $\alpha$:** $\mathbf{J}(\alpha) = \mathbf{R}(-\alpha)\mathbf{J}(0)\mathbf{R}(\alpha)$, where $\mathbf{R}(\alpha) = \begin{pmatrix} \cos\alpha & \sin\alpha \\ -\sin\alpha & \cos\alpha \end{pmatrix}$.
- **Lorentz reciprocity ([[L09]], [[C41]]) [@menzel2010; @caloz2018]:** For backward ($-z$) vs. forward ($+z$) transmission in fixed $(x, y)$ coordinates:
  $$
  \mathbf{T}_{\text{bwd}} = \begin{pmatrix} t_{xx} & -t_{yx} \\ -t_{xy} & t_{yy} \end{pmatrix} \;\;(\text{with flipped }\hat{y}\text{-axis sign}), \qquad
  \mathbf{R}_{\text{lin}} = \mathbf{R}_{\text{lin}}^T \;\;(r_{xy} = r_{yx})
  $$
  And in the circular basis: $t_{RR}^{\text{bwd}} = t_{RR}^{\text{fwd}}$, $t_{LL}^{\text{bwd}} = t_{LL}^{\text{fwd}}$, while **$t_{RL}^{\text{bwd}} = t_{LR}^{\text{fwd}}$**! Consequently, a reciprocal chiral slab *cannot* isolate unpolarized waves—yet CAN exhibit **asymmetric circular transmission** ($|t_{RL}| \neq |t_{LR}|$, [[C40]]) whenever $t_{xx} \neq t_{yy}$ and $t_{xy} + t_{yx} \neq 0$ [@fedotov2006]!
- **Passivity:** Largest singular value $\sigma_{\max}(\mathbf{J}) \le 1$ (equivalently $\mathbf{J}^\dagger\mathbf{J} \preceq \mathbf{I}$); lossless unitarity requires $\mathbf{R}^\dagger\mathbf{R} + \mathbf{T}^\dagger\mathbf{T} = \mathbf{I}$.

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{J}_{\text{lin}}, \mathbf{J}_{\text{circ}}$ | Linear / circular Jones matrix | — | Complex $2\times 2$ scattering matrix ($\mathbf{R}$ or $\mathbf{T}$) |
| $\mathbf{\Lambda}$ | Linear-to-circular unitary matrix | — | Columns are $\mathbf{e}_{\text{RCP}}, \mathbf{e}_{\text{LCP}}$ under $e^{+j\omega t}$ |
| $t_{RR} - t_{LL}$ | Circular birefringence / CD indicator | — | Non-zero only if $t_{xy} \neq t_{yx}$ (chirality) |
| $t_{RL} - t_{LR}$ | Asymmetric conversion indicator | — | Non-zero for $C_1/C_2$ planar chirality ([[C40]]) |

## Regime of Validity & Physical Limits

- **Single-mode zero-order assumption ([[L04]], [[C17]]):** A $2\times 2$ Jones matrix assumes only the specular $(0,0)$ Floquet order propagates. Higher-order diffraction adds extra channels requiring an enlarged $2M\times 2M$ scattering matrix.
- **No nonreciprocal isolation ([[L09]]):** Reciprocity strictly binds forward and backward Jones matrices—claiming an LTI passive isotropic metasurface acts as a one-way optical diode violates Lorentz reciprocity [@caloz2018].
- **Symmetry pruning ([[C37]]):** Rotational symmetry ($C_3, C_4$) zeroes multiple entries automatically, as proven algebraically in [[C37]].

## Design Guidelines & Engineering Trade-offs

- **Always simulate two orthogonal ports in CST/HFSS:** Extract the full $2\times 2$ matrix (`SZmax(1),Zmax(1)` etc.) before judging polarization purity—omitting cross-pol ports hides mode conversion and exaggerates apparent absorption!
- **Separate diagonal eigen-axes $(u, v)$ from lab axes $(x, y)$:** Design anisotropic waveplates aligned to $(u, v)$ first (diagonal matrix!), then rotate by $45^\circ$ to maximize linear-to-linear conversion ($r_{yx} = (r_u - r_v)/2$).

## Worked Example: Converting a $45^\circ$-Rotated HWP & Planar Chiral Sheet

1. **Ideal $45^\circ$-rotated reflective half-wave plate:** Along eigen-axes $(u, v)$, $\mathbf{R}_0 = \operatorname{diag}(+1, -1)$. Rotating by $\alpha = 45^\circ$ gives:
   $$
   \mathbf{R}_{\text{lin}} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
   $$
   Mapping to circular basis: $r_{RR} = r_{LL} = 0$, $r_{RL} = -j$, $r_{LR} = +j$—confirming **100% linear cross-pol** ($x \leftrightarrow y$) *and* **100% circular spin conversion** ($\text{RCP} \leftrightarrow \text{LCP}$)!
2. **Reciprocal asymmetric-transmission test ([[C40]]):** Suppose a lossless-looking planar chiral sheet gives $\mathbf{T}_{\text{lin}} = \begin{pmatrix} 0.5 & 0.3j \\ 0.3j & 0.2 \end{pmatrix}$ (note $t_{xy} = t_{yx}$ so zero *3D optical activity*, yet $t_{xx} \neq t_{yy}$!). Computing circular entries:
   - $t_{RR} = t_{LL} = \frac{1}{2}(0.5 + 0.2) = \mathbf{0.35}$ (no CD!).
   - $t_{RL} = \frac{1}{2}[(0.5 - 0.2) - j(0.6j)] = \frac{1}{2}(0.3 + 0.6) = \mathbf{0.45}$ ($|t_{RL}|^2 = \mathbf{20.3\%}$).
   - $t_{LR} = \frac{1}{2}[(0.5 - 0.2) + j(0.6j)] = \frac{1}{2}(0.3 - 0.6) = \mathbf{-0.15}$ ($|t_{LR}|^2 = \mathbf{2.3\%}$!).
   Notice **$9\times$ asymmetric CP conversion** ($20.3\%$ vs. $2.3\%$)—fully **reciprocal** because backward illumination swaps $t_{RL} \leftrightarrow t_{LR}$!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with full linear-to-circular unitary transformation ($e^{+j\omega t}$), reciprocity transpose laws, passivity singular-value bound, custom two-panel SVG schematic, verified citations (`menzel2010`, `glybovski2016`, `khaliq2023`, `fedotov2006`, `caloz2018`), and HWP / asymmetric-transmission worked examples. |
