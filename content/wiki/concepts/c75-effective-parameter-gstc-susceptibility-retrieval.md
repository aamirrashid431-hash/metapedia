---
id: 'C75'
type: 'concept'
slug: 'effective-parameter-gstc-susceptibility-retrieval'
title: 'Effective Parameter & GSTC Susceptibility Retrieval'
short_title: 'Effective Parameter & GSTC…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Inverts simulated or measured S-parameters into physical bulk parameters (n_eff, z_eff via NRW) or thickness-free GSTC surface susceptibilities (χ_ee, χ_mm) while avoiding branch-ambiguity and passivity-sign artifacts.'
core_equation: '\chi_{ee} = \frac{-2j}{k_0}\frac{1 - T - R}{1 + T + R}, \qquad \chi_{mm} = \frac{-2j}{k_0}\frac{1 - T + R}{1 + T - R}'
prerequisites: ['C04', 'C07']
related_concepts: ['C10', 'C14', 'C74', 'C84']
related_limits: ['L05', 'L07', 'L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?tab=lab5']
blog_links: []
references: ['achouri2015', 'achouri2023', 'chen2004nrw', 'smith2005', 'holloway2005']
aliases: ['NRW Retrieval', 'GSTC Retrieval', 'Susceptibility Retrieval', 'S-Parameter Inversion', 'Effective Medium Retrieval']
---

## Lead Definition

**Effective parameter retrieval and GSTC susceptibility retrieval** map complex de-embedded two-port scattering parameters ($R = S_{11}, T = S_{21}$) into intrinsic physical descriptors of a metamaterial slab or zero-thickness metasurface [@chen2004nrw; @achouri2015]. Throughout MetaPedia, we strictly adopt the **$e^{+j\omega t}$** convention, where passive lossy media satisfy **$\operatorname{Im}(n) \le 0$**, **$\operatorname{Re}(z) \ge 0$**, **$\operatorname{Im}(\varepsilon_r) \le 0$**, and **$\operatorname{Im}(\chi_{ee}), \operatorname{Im}(\chi_{mm}) \le 0$**!

Choosing the right model eliminates fake artifacts: use **Nicolson–Ross–Weir (NRW)** bulk retrieval $(n_{\text{eff}}, z_{\text{eff}})$ only for finite-thickness 3D slabs ($d \sim 0.1\text{–}2\lambda_0$) with explicit branch unwrapping [@chen2004nrw; @smith2005], and prefer **GSTC surface susceptibility retrieval** $(\chi_{ee}, \chi_{mm}, \chi_{em}, \chi_{me})$ for thin metasurfaces ($d \ll \lambda_0$) where bulk thickness $d$ is ill-defined and rational inversion has **zero $2\pi m$ branch ambiguity** [@achouri2015; @achouri2023]!

## Physical Intuition & Mechanism

- **Why NRW breaks on thin metasurfaces:** NRW tries to pack a 2D sheet of patterned copper into an imaginary uniform 3D brick of thickness $d$, forcing you to guess $d$ (which linearly scales retrieved $\varepsilon_{\text{eff}}, \mu_{\text{eff}}$!). Worse, $\cos(k_0 n d)$ is periodic: every time slab thickness hits $m\lambda_d/2$, the principal-branch inverse $\arccos$ folds backward—turning a boring constant FR-4 slab into a wildly diving fake "metamaterial dispersion"!
- **Why GSTC is cleaner for 2D sheets:** Generalized Sheet Transition Conditions treat the metasurface strictly as a zero-thickness sheet supporting induced electric ($\mathbf{P}_s = \varepsilon_0 \chi_{ee} \mathbf{E}_{\text{av}}$) and magnetic ($\mathbf{M}_s = \chi_{mm} \mathbf{H}_{\text{av}}$) surface polarizations [@holloway2005; @achouri2015]. Because $R$ and $T$ depend *rationally* (no $\cos$ or $\ln$!) on $\chi_{ee}, \chi_{mm}$, inversion is unique across all frequencies with zero branch jumps!

![Two-panel schematic of Effective Parameter & GSTC Susceptibility Retrieval (C75). Left: side-by-side comparison of NRW bulk retrieval (n_eff, z_eff, 2πm branch ambiguity, Im(n) ≤ 0) vs. thickness-free rational GSTC sheet retrieval (χ_ee, χ_mm, Im(χ) ≤ 0 under e⁺ʲωᵗ). Right: exact NRW retrieval on a 6 mm FR-4 slab (εᵣ = 4.4, true n = 2.098) showing the naive m = 0 principal branch folding sharply downward past the half-wave resonance k₀nd = π at 11.91 GHz.](diagrams/c75-effective-parameter-gstc-susceptibility-retrieval.svg)

## Mathematical Formulation

### 1. Robust NRW Bulk Retrieval ($e^{+j\omega t}$ Convention [@chen2004nrw; @smith2005])
Given de-embedded reflection $R = S_{11}$ and transmission $T = S_{21}$ of a symmetric homogeneous slab of thickness $d$ at normal incidence:

$$
z_{\text{eff}} = \pm\sqrt{\frac{(1 + R)^2 - T^2}{(1 - R)^2 - T^2}}, \qquad
e^{-j k_0 n_{\text{eff}} d} = X \pm j\sqrt{1 - X^2}, \qquad X = \frac{1 - R^2 + T^2}{2T}
$$

Passivity uniquely selects the signs: choose $\operatorname{Re}(z_{\text{eff}}) \ge 0$ and $|e^{-j k_0 n_{\text{eff}} d}| \le 1$ (equivalently $\operatorname{Im}(n_{\text{eff}}) \le 0$). Then:

$$
n_{\text{eff}} = \frac{j}{k_0 d}\ln\!\left(e^{-j k_0 n_{\text{eff}} d}\right) + \frac{2\pi m}{k_0 d}, \qquad m \in \mathbb{Z}
$$

From $(n_{\text{eff}}, z_{\text{eff}})$, constitutive parameters follow directly as $\varepsilon_{\text{eff}} = n_{\text{eff}} / z_{\text{eff}}$ and $\mu_{\text{eff}} = n_{\text{eff}} z_{\text{eff}}$ (note: Kramers–Kronig consistency checks branch $m$ across frequency [@chen2004nrw]).

### 2. Unique GSTC Sheet Susceptibility Retrieval ($e^{+j\omega t}$ Convention [@achouri2015])
For a symmetric non-bianisotropic zero-thickness metasurface at normal incidence (with $R, T$ de-embedded to $z = 0^-$ and $z = 0^+$):

$$
\chi_{ee} = \frac{-2j}{k_0}\,\frac{1 - T - R}{1 + T + R}, \qquad
\chi_{mm} = \frac{-2j}{k_0}\,\frac{1 - T + R}{1 + T - R}
$$

Check passivity signs directly: for a pure resistive electric sheet $R_s = \eta_0/2$ ($R = -0.5, T = +0.5$), $1 - T - R = 1, 1 + T + R = 1 \implies \chi_{ee} = -2j/k_0$ ($\operatorname{Im}(\chi_{ee}) < 0$, passive lossy!) and $\chi_{mm} = 0$! For a lossless capacitive sheet $Y_s = +j\omega C$ ($T = 1 + R$), $\chi_{ee} = +C/\varepsilon_0$ (real positive!).

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $n_{\text{eff}}, z_{\text{eff}}$ | Effective index / wave impedance | — | Bulk slab descriptors; passive: $\operatorname{Im}(n)\le 0, \operatorname{Re}(z)\ge 0$ |
| $m$ | NRW integer branch index | — | Increments when $\operatorname{Re}(k_0 n d)$ crosses $\pi, 2\pi, \dots$ |
| $\chi_{ee}, \chi_{mm}$ | Surface susceptibilities | $\text{m}$ | Units of length (polarizability per unit area) |
| $d$ | Physical slab thickness | $\text{m}$ | Must be specified for NRW; *not needed* for GSTC |

## Regime of Validity & Physical Limits

- **Sign-convention trap:** Switching from $e^{+j\omega t}$ to $e^{-j\omega t}$ conjugates *everything* ($j \to -j$), flipping passive checks from $\operatorname{Im}(n), \operatorname{Im}(\chi) \le 0$ to $\ge 0$! Always verify against a known lossless capacitor or resistor before plotting retrieved curves.
- **Anti-resonant fake $\operatorname{Im}(\varepsilon) > 0$:** When unit-cell period $p$ approaches $\lambda_d/2$ (spatial dispersion, [[L05]]), local homogenization fails and NRW outputs physically meaningless "gain" spikes ($\operatorname{Im}(\varepsilon) > 0$ under $e^{+j\omega t}$) paired with $\operatorname{Im}(\mu) < 0$!
- **Half-wave NRW singularity:** At $k_0 n d = m\pi$, $|S_{11}| \to 0$ and the impedance ratio becomes numerically ill-conditioned ($0/0$)—prefer **Chen's branch-selection + K–K algorithm** [@chen2004nrw] or **GSTC retrieval** [@achouri2015].

## Design Guidelines & Engineering Trade-offs

| Target Structure | Retrieval Method | Branch Ambiguity? | Primary Pitfall |
| :--- | :--- | :---: | :--- |
| **Thick dielectric / foam slab** | NRW ([[C84]] free-space VNA) | Yes ($m \in \mathbb{Z}$) | Half-wave zeros at $d = m\lambda_d/2$ |
| **Single-layer FSS / metasurface** | **GSTC** ($\chi_{ee}, \chi_{mm}$) | **No (rational!)** | Must de-embed exactly to $z = 0$ ([[C74]]) |
| **Asymmetric / Huygens bilayer** | Bianisotropic GSTC (4-param) | **No** | Needs $S_{11}, S_{21}, S_{12}, S_{22}$ [@achouri2023] |
| **Quasi-periodic / near $f_g$** | **Neither** — use full-wave $S$ | N/A | Spatial dispersion violates homogenization |

## Worked Example: NRW Half-Wave Jump vs. Exact GSTC Check

1. **NRW branch jump on a $6.0\;\text{mm}$ FR-4 slab ($\varepsilon_r = 4.4$, true $n = \sqrt{4.4} = 2.098$):**
   - First half-wave resonance occurs at $f_{\text{hw}} = \frac{c_0}{2 d \sqrt{\varepsilon_r}} = \mathbf{11.91\;\text{GHz}}$ (second at $23.82\;\text{GHz}$).
   - Above $11.91\;\text{GHz}$, naive principal-branch retrieval ($m = 0$) folds $\operatorname{Re}(k_0 n d)$ downward from $\pi$ toward $0$, falsely reporting a falling effective index $n \approx 0.4$ at $20\;\text{GHz}$! Unwrapping $m = 0 \to 1$ at $11.91\;\text{GHz}$ restores flat $n = 2.098$.
2. **GSTC sign sanity test at $10\;\text{GHz}$ ($k_0 = 209.58\;\text{rad/m}$):**
   - Pure resistive sheet $R_s = 188.37\;\Omega/\text{sq}$ ($R = -0.5, T = +0.5$): $\chi_{ee} = \mathbf{-9.54j\;\text{mm}}$ ($\operatorname{Im} < 0$, passive lossy!), $\chi_{mm} = \mathbf{0}$.
   - Lossless capacitive sheet $C = 0.05\;\text{pF}$ ($Y_s = +j\omega C$): $\chi_{ee} = \mathbf{+5.647\;\text{mm}} = C/\varepsilon_0$ (pure real positive!).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with sign-verified $e^{+j\omega t}$ NRW and GSTC equations, passivity sanity proofs, custom two-panel SVG schematic, verified citations (`achouri2015`, `achouri2023`, `chen2004nrw`, `smith2005`, `holloway2005`), and 6 mm FR-4 branch-jump worked example. |
