---
id: 'C35'
type: 'concept'
slug: 'stokes-vectors-poincare-sphere-mueller-matrices'
title: 'Stokes Vectors, Poincaré Sphere & Mueller Matrices'
short_title: 'Stokes Vectors, Poincaré Sphere &…'
domain: 'Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity'
priority: 'Recommended'
bloom_level: 'C3'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Extends 2×2 Jones calculus to real, intensity-measurable 4-element Stokes vectors and 4×4 Mueller matrices—visualizing arbitrary pure or depolarized waves cleanly on the Poincaré sphere.'
core_equation: '\mathbf{S}_{\text{out}} = \mathbf{M}\mathbf{S}_{\text{in}}, \qquad \mathrm{DoP} = \frac{\sqrt{S_1^2 + S_2^2 + S_3^2}}{S_0} \le 1'
prerequisites: ['C05']
related_concepts: ['C34', 'C36', 'C37', 'C38']
related_limits: ['L09']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['khaliq2023', 'grady2013', 'menzel2010']
aliases: ['Stokes Vector', 'Poincaré Sphere', 'Mueller Matrix', 'Degree of Polarization', 'Polarimetry']
---

## Lead Definition

**Stokes vectors ($\mathbf{S} \in \mathbb{R}^4$), the Poincaré sphere, and Mueller matrices ($\mathbf{M} \in \mathbb{R}^{4\times 4}$)** form the complete, intensity-measurable polarization algebra for both *coherent pure* waves and *partially polarized / depolarized* waves [@khaliq2023; @menzel2010]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Unlike $2\times 2$ complex Jones vectors ([[C34]]), which assume $100\%$ coherent polarization and require phase measurements, every Stokes parameter is determined directly from **four scalar power readings**, mapping all pure polarization states onto the surface of the **unit Poincaré sphere** ($S_1^2 + S_2^2 + S_3^2 = S_0^2$) and depolarized waves strictly inside it!

## Physical Intuition & Mechanism

- **Geometric visualization on the Poincaré sphere:** Linear polarizations ($\text{H, V, }+45^\circ, -45^\circ$) circle the equator; circular states ($\text{RCP, LCP}$) sit at the North and South poles; every elliptical state lives in between! Waveplates act simply as **3D rigid rotations** of the sphere: a half-wave plate (HWP, [[C36]]) flips latitude ($S_3 \to -S_3$); a quarter-wave plate (QWP, [[C36]]) rotates equator points ($+45^\circ$) straight up to the pole (circular polarization)!
- **Metrology & depolarization:** Real rough-surface clutter, broadband incoherent light, and diffuse coding surfaces ([[C50]]) lower the **Degree of Polarization ($\mathrm{DoP} < 1$)**—shrinking the Stokes vector inward toward the origin ($[1, 0, 0, 0]^T$, unpolarized).

![Two-panel schematic of Stokes Vectors, Poincaré Sphere & Mueller Matrices (C35). Left: 3D Poincaré sphere mapping H/V (±S₁), +45° (±S₂), RCP/LCP (±S₃), elliptical state, and Degree of Polarization DoP from 0 to 1. Right: four power-only Stokes definitions, cardinal state table, and Jones-to-Mueller mapping M = A(J ⊗ J*)A⁻¹.](diagrams/c35-stokes-vectors-poincare-sphere-mueller-matrices.svg)

## Mathematical Formulation

### 1. Stokes Vector Definition (Power Readings)
For transverse plane-wave components $(E_x, E_y)$ with time-averaged coherency:

$$
\mathbf{S} = \begin{bmatrix} S_0 \\ S_1 \\ S_2 \\ S_3 \end{bmatrix} =
\begin{bmatrix}
\langle |E_x|^2 \rangle + \langle |E_y|^2 \rangle \\
\langle |E_x|^2 \rangle - \langle |E_y|^2 \rangle \\
2\operatorname{Re}\langle E_x E_y^* \rangle \\
+2\operatorname{Im}\langle E_x E_y^* \rangle
\end{bmatrix}
=
\begin{bmatrix} I_H + I_V \\ I_H - I_V \\ I_{+45} - I_{-45} \\ I_{\text{RCP}} - I_{\text{LCP}} \end{bmatrix}
$$

*(Sign check under $e^{+j\omega t}$: IEEE RCP has $E_y = -j E_x$, so $E_x E_y^* = +j|E_x|^2 \implies S_3 = +2\operatorname{Im}(+j|E_x|^2) = +S_0$ at the North Pole!)*

### 2. Mueller Matrix & Jones–Mueller Bridge
A linear metasurface maps $\mathbf{S}_{\text{out}} = \mathbf{M}\mathbf{S}_{\text{in}}$. For any *non-depolarizing* metasurface described by Jones matrix $\mathbf{J}$ ([[C34]]):

$$
\mathbf{M} = \mathbf{A}\,(\mathbf{J} \otimes \mathbf{J}^*)\,\mathbf{A}^{-1}, \qquad
\mathbf{A} = \begin{bmatrix} 1 & 0 & 0 & 1 \\ 1 & 0 & 0 & -1 \\ 0 & 1 & 1 & 0 \\ 0 & -j & j & 0 \end{bmatrix}
$$

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $S_0$ | Total intensity | $\text{W/m}^2$ | $I_H + I_V$ (unpolarized + polarized power) |
| $S_1, S_2, S_3$ | Polarization state coordinates | $\text{W/m}^2$ | Cartesian coordinates on Poincaré sphere |
| $\mathbf{M}$ | $4\times 4$ real Mueller matrix | — | Full intensity + depolarization transfer operator |
| $\mathrm{DoP}$ | Degree of polarization | — | $1$: pure; $0 < \mathrm{DoP} < 1$: partial; $0$: unpolarized |

## Regime of Validity & Physical Limits

- **Physical realizability (passive, [[L09]]):** Any valid passive Mueller matrix satisfies $M_{00} \le 1$ and never increases output power ($S_{0,\text{out}} \le S_{0,\text{in}}$) or converts unpolarized light into more power than the Cloude coherency eigenvalues permit.
- **No absolute phase:** Stokes/Mueller drop the global carrier phase $e^{j\phi_0}$—use Jones vectors ([[C34]]) whenever coherent multi-beam interference or holography is evaluated!

## Design Guidelines & Engineering Trade-offs

| Polarization State | Normalized $\mathbf{S}$ | Poincaré Location | Typical Metasurface Generator |
| :--- | :---: | :--- | :--- |
| **Horizontal ($E_x$)** | $[1, +1, 0, 0]^T$ | Equator ($+S_1$) | Wire-grid polarizer |
| **Diagonal ($+45^\circ$)** | $[1, 0, +1, 0]^T$ | Equator ($+S_2$) | Rotated dipole / HWP ([[C36]]) |
| **RCP ($E_y = -j E_x$)** | $[1, 0, 0, +1]^T$ | North Pole ($+S_3$) | QWP on $+45^\circ$ wave ([[C36]]) |
| **Unpolarized** | $[1, 0, 0, 0]^T$ | Origin ($\mathrm{DoP}=0$) | Random diffusion panel ([[C50]]) |

## Worked Example: Converting $+45^\circ$ Linear to RCP with a QWP Mueller Matrix

An ideal quarter-wave plate (QWP) with fast axis horizontal introduces $90^\circ$ delay between $E_x$ and $E_y$ ($\mathbf{M}_{\text{QWP}} = \operatorname{diag}(1, 1, 0, 0)$ plus off-diagonal $M_{23} = -1, M_{32} = +1$):
1. Input $+45^\circ$ linear state: $\mathbf{S}_{\text{in}} = [1, 0, +1, 0]^T$ ($\mathrm{DoP} = 1$).
2. Output state: $\mathbf{S}_{\text{out}} = \mathbf{M}_{\text{QWP}}\mathbf{S}_{\text{in}} = [1, 0, 0, +1]^T$ — pure **North-Pole RCP** ($\mathrm{DoP} = 1$, $S_3/S_0 = +1$)!
3. If an imperfect QWP adds $30\%$ unpolarized depolarization noise, the vector shrinks to $[1, 0, 0, +0.7]^T$ ($\mathrm{DoP} = \mathbf{0.70}$) — directly visible *inside* the Poincaré sphere (impossible to represent in Jones calculus!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with Stokes/Poincaré geometry, Jones–Mueller bridge, custom two-panel SVG schematic, verified citations (`khaliq2023`, `grady2013`, `menzel2010`), and QWP depolarization worked example. |
