---
id: 'C31'
type: 'concept'
slug: 'supercells-metagratings-discrete-diffraction-engineering'
title: 'Supercells & Metagratings (Discrete Diffraction Engineering)'
short_title: 'Supercells & Metagratings (Discrete…'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Recommended'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Replaces dense phase-gradient supercells suffering local-periodicity mismatch with sparse metagratings containing just 1–2 optimized scatterers per macro-period Λ, cancelling unwanted Floquet orders to hit ~99% steep bending.'
core_equation: '\Lambda = \frac{\lambda_0}{|\sin\theta_r - \sin\theta_i|}, \qquad \sum_{m \neq +1} |S_{11,m}|^2 = 0'
prerequisites: ['C04', 'C05']
related_concepts: ['C17', 'C22', 'C25', 'C77']
related_limits: ['L04', 'L05', 'L07', 'L08']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?tab=lab2']
blog_links: []
references: ['radi2017', 'epstein2016prl', 'asadchy2016', 'diazrubio2017']
aliases: ['Metagrating', 'Supercell', 'Discrete Diffraction Engineering', 'Sparse Metasurface', 'Extreme Beam Steering']
---

## Lead Definition

**Supercells and metagratings** engineer wavefront redirection strictly in the **discrete Floquet diffraction domain** rather than via continuous local phase gradients [@radi2017; @diazrubio2017]. Whereas a conventional phase-gradient supercell ([[C22]]) discretizes a $2\pi$ ramp into $6\text{–}10$ tightly packed sub-wavelength cells (relying on the Local Periodicity Approximation, LPA), a **metagrating** (pioneered by Ra'di, Sounas, and Alù [@radi2017]) places just **one or two carefully positioned scatterers per macro-period $\Lambda = \lambda_0 / |\sin\theta_r - \sin\theta_i|$**, cancelling every unwanted propagating Floquet order directly! Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

This shift eliminates tiny fabrication gaps, accounts for full mutual coupling automatically, and pushes extreme steep reflection/refraction ($60^\circ\text{–}85^\circ$) from $\sim 60\%$ LPA efficiency all the way to **$\sim 99\%$ unitary efficiency** ([[L07]]) [@radi2017; @asadchy2016]!

## Physical Intuition & Mechanism

- **Count the propagating channels:** Above $\sin\theta_r = 0.5$ ($\theta_r > 30^\circ$ at normal incidence), choosing macro-period $\Lambda = \lambda_0/\sin\theta_r$ opens *only three* propagating diffraction orders: **$m = -1, 0, +1$** (all $|m| \ge 2$ sit beyond the light line and decay evanescently!).
- **Suppress two beams, keep one:** Zeroing the specular ($m = 0$) and symmetric ($m = -1$) orders requires just **two independent complex degrees of freedom**—for instance, two loaded copper strips, two vertical dipole orientations, or two dielectric ridges per period $\Lambda$. Because energy conservation leaves nowhere else for power to go, **nearly $100\%$ funnels cleanly into $m = +1$**!

![Two-panel schematic of Supercells & Metagratings (C31). Left: conventional 8-cell phase-gradient supercell (tiny gaps, LPA impedance mismatch at 70°) contrasted with a sparse 2-scatterer metagrating (mm-scale PCB features, ~99% efficiency). Right: 10 GHz 0° → 70° Floquet order diagram (Λ = 31.90 mm) showing suppressed m = 0 and m = −1 beams and unitary m = +1 steering.](diagrams/c31-supercells-metagratings-discrete-diffraction-engineering.svg)

## Mathematical Formulation

### 1. Floquet Grating Equation & Channel Cutoff ([[C17]])
For macro-period $\Lambda$ illuminated at $\theta_i$, diffraction order $m \in \mathbb{Z}$ radiates at angle $\theta_m$ obeying:

$$
\sin\theta_m = \sin\theta_i + \frac{m\lambda_0}{\Lambda}
$$

To steer $\theta_i = 0^\circ \to \theta_r$ into $m = +1$, set $\Lambda = \lambda_0 / \sin\theta_r$. Higher orders $|m| \ge 2$ stay strictly evanescent whenever **$|\sin\theta_r| > 0.5$ ($\theta_r > 30^\circ$)**—leaving *only* $m \in \{-1, 0, +1\}$.

### 2. Unitary Order-Cancellation Synthesis [@radi2017]
Let $\mathbf{I} = [I_1, I_2, \dots, I_K]^T$ denote currents on $K$ scatterers (wires, patches, or loaded pins) per period $\Lambda$ above a ground plane (or in free space). Exact suppression of all unwanted orders $m \neq +1$ requires:

$$
\sum_{k=1}^{K} G_m(\mathbf{r}_k)\,I_k = -R_{0,m}\quad \forall m \neq +1, \qquad
\operatorname{Re}\!\left(Z_{L,k} + Z_{\text{self},k}\right) \ge 0 \;\;(\text{passivity!})
$$

For a single scatterer with broken vertical/horizontal symmetry (e.g., an electric+magnetic Huygens element), $K = 1$ suffices to steer power with unitary efficiency [@radi2017; @asadchy2016]!

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\Lambda$ | Macro-period of supercell | $\text{m}$ | Sets steering angle $\sin\theta_m = \sin\theta_i + m\lambda_0/\Lambda$ |
| $K$ | Scatterers per period $\Lambda$ | — | Matches number of unwanted propagating orders |
| $G_m(\mathbf{r}_k)$ | Floquet radiation factor | — | Couples scatterer $k$ into diffraction order $m$ |

## Regime of Validity & Physical Limits

- **Discrete angle restriction:** Unlike arbitrary phased arrays, a static metagrating steers efficiently only to discrete Floquet angles defined by $\Lambda$ (though varactor/PIN-loaded metagratings can hop dynamically!).
- **Narrower bandwidth at extreme angles:** Because $\theta_m(\lambda)$ scans with frequency and exact destructive cancellation of $m = 0, -1$ holds near the design band, fractional bandwidth shrinks as $\theta_r \to 85^\circ$ ([[L07]]).
- **LPA failure zone solved ([[C25]]):** Where generalized Snell's law hits impedance mismatch ($>45^\circ$), metagratings excel *precisely because* mutual coupling is included explicitly inside the design equations [@diazrubio2017].

## Design Guidelines & Engineering Trade-offs

| Method | Elements per $\Lambda$ | $70^\circ$ Efficiency (Lossless) | Min Feature Size | Best Use Case |
| :--- | :---: | :---: | :---: | :--- |
| **Phase-gradient LPA ([[C22]])** | $6\text{–}10$ | $60\text{–}75\%$ | Tiny ($\lambda/20$ gap) | Gentle angles $\theta_r \le 35^\circ$ |
| **Omega-bianisotropic ([[C06]])** | $6\text{–}8$ (3-layer) | $90\text{–}98\%$ | Fine | Continuous arbitrary wavefronts |
| **Metagrating ([[C31]])** | **$1\text{–}2$** | **$96\text{–}99.5\%$** | **Coarse ($\lambda/10$)** | **Steep single-angle bending $45^\circ\text{–}85^\circ$** [@radi2017] |

## Worked Example: $10\;\text{GHz}$ $0^\circ \to 70^\circ$ Reflective Metagrating

At $f = 10\;\text{GHz}$ ($\lambda_0 = 29.98\;\text{mm}$), steering $\theta_i = 0^\circ$ to $\theta_r = +70^\circ$ ($\sin 70^\circ = 0.9397$):
1. Required macro-period: $\Lambda = 29.98 / 0.9397 = \mathbf{31.90\;\text{mm}}$.
2. Check higher diffraction orders: $|\sin\theta_{\pm 2}| = 2\lambda_0 / \Lambda = 2 \times 0.9397 = \mathbf{1.879 > 1}$ (purely evanescent!). Thus *only* $m = -1 (-70^\circ), 0 (0^\circ), +1 (+70^\circ)$ propagate.
3. Placing just **2 reactively loaded strips** per $31.90\;\text{mm}$ cell cancels $m = 0$ and $m = -1$ completely, routing **$\sim 99\%$** of power into $+70^\circ$ with wide, easy-to-etch PCB spacing!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article comparing dense LPA supercells vs. sparse metagratings, exact Floquet order-cancellation condition, custom two-panel SVG schematic, verified citations (`radi2017`, `epstein2016prl`, `asadchy2016`, `diazrubio2017`), and 10 GHz 70° worked example. |
