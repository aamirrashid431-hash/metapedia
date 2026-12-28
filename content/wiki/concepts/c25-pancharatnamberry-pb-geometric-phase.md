---
id: 'C25'
type: 'concept'
slug: 'pancharatnamberry-pb-geometric-phase'
title: 'Pancharatnam–Berry (PB) Geometric Phase'
short_title: 'Pancharatnam–Berry (PB) Geometric Phase'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Imparts a strictly dispersionless 0–2π geometric phase Φ_PB = ±2α(x, y) to circularly polarized waves simply by rotating identical anisotropic half-wave meta-atoms by angle α—producing opposite spin–orbit deflection for RCP vs. LCP.'
core_equation: '\mathbf{E}_{\text{out}} = r_{\text{co}}\mathbf{E}_{\text{in}} + r_{\text{cross}}\,e^{\pm j2\alpha}\mathbf{E}_{\text{in}}^*, \qquad \Phi_{\text{PB}}(x,y) = \pm 2\alpha(x,y)'
prerequisites: ['C04', 'C05', 'C34']
related_concepts: ['C23', 'C24', 'C32', 'C36', 'C37']
related_limits: ['L04', 'L05', 'L07', 'L08', 'L09']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['bomzon2002', 'berry1984', 'huang2012', 'khorasaninejad2016', 'chen2020natrev']
aliases: ['PB Phase', 'Geometric Phase', 'Berry Phase', 'Spin-Orbit Metasurface', 'Rotated Half-Wave Plate']
---

## Lead Definition

**Pancharatnam–Berry (PB) geometric phase** is a purely topological, frequency-independent phase shift imparted to circularly polarized (CP) electromagnetic waves when transmitted through or reflected from a spatially rotated array of **identical anisotropic meta-atoms** [@bomzon2002; @berry1984; @huang2012]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Rotating a local anisotropic unit cell (ideally a half-wave plate with retardance $\delta = 180^\circ$) by an in-plane angle $\alpha(x, y)$ converts right-circular polarization (RCP) into left-circular polarization (LCP)—and vice versa—while attaching an **exact geometric phase $\Phi_{\text{PB}}(x, y) = \pm 2\alpha(x, y)$** spanning the full $0\text{–}2\pi$ range as $\alpha$ varies over $[0^\circ, 180^\circ]$!

## Physical Intuition & Mechanism

- **Geometric trajectory on the Poincaré sphere:** Unlike resonant or propagating phase ([[C24]]), which relies on dynamic optical path length ($k_0 n H$), PB phase equals half the **solid angle $\Omega$** enclosed on the Poincaré sphere when a wave traverses rotated polarization eigenstates from the North Pole (RCP) to the South Pole (LCP) and back along two meridians separated by angle $2\alpha$ ($\Omega = 4\alpha \implies \Phi_{\text{PB}} = \pm\Omega/2 = \pm 2\alpha$) [@berry1984; @bomzon2002].
- **Single-geometry fabrication bonus:** Every unit cell on a PB metalens or reflectarray is **geometrically identical**—just rotated! That eliminates lookup-table dimension tuning, guarantees uniform thermal/etch loading across the entire wafer or PCB, and removes abrupt impedance-size jumps between adjacent cells (reducing [[C28|LPA]] error!).
- **Spin–orbit duality (and limitation):** Because $\pm 2\alpha$ flips sign between RCP and LCP, a PB convex metalens **focuses** RCP ($\Phi = +2\alpha$) while **defocusing** LCP ($\Phi = -2\alpha$)! Moreover, although the *phase* $\pm 2\alpha$ is completely dispersionless, the *conversion efficiency* $\eta_{\text{PB}} = \sin^2(\delta(\omega)/2)$ still depends on the cell's frequency-dependent retardance $\delta(\omega)$—and achromatic lensing still obeys [[L07]]!

![Two-panel schematic of Pancharatnam–Berry (PB) Geometric Phase (C25). Left: seven identical anisotropic meta-atoms rotated from α = 0° to 180° imparting a dispersionless 0° → +360° phase ramp (RCP → LCP), plus the spin–orbit beam-splitting law (RCP deflects to +θ, LCP to −θ). Right: exact conversion efficiency η_PB = sin²(δ/2) vs. co-pol leakage cos²(δ/2) as a function of unit-cell retardance δ = φ_u − φ_v, highlighting HWP (180°, 100%) and QWP (90°, 50/50).](diagrams/c25-pancharatnamberry-pb-geometric-phase.svg)

## Mathematical Formulation

### 1. Exact Jones-Matrix Derivation ($e^{+j\omega t}$)
Let an anisotropic unit cell aligned with principal axes $(u, v)$ possess diagonal Jones transmission matrix $\mathbf{T}_0 = \begin{pmatrix} t_u & 0 \\ 0 & t_v \end{pmatrix}$ (identical algebra applies to reflection $\mathbf{R}_0$). Rotating the element counter-clockwise by angle $\alpha$ yields $\mathbf{T}(\alpha) = \mathbf{R}(-\alpha)\mathbf{T}_0\mathbf{R}(\alpha)$ ([[C34]]). Under circularly polarized incidence $\mathbf{E}_{\text{in}} = \mathbf{e}_{\pm} = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ \mp j \end{pmatrix}$ (with $e^{+j\omega t}$):

$$
\mathbf{T}(\alpha)\,\mathbf{e}_{\pm} = \underbrace{\frac{t_u + t_v}{2}}_{t_{\text{co}}}\,\mathbf{e}_{\pm} + \underbrace{\frac{t_u - t_v}{2}}_{t_{\text{cross}}}\,e^{\pm j 2\alpha}\,\mathbf{e}_{\mp}
$$

*(Note: verify sign by checking $\mathbf{R}(-\alpha)\mathbf{e}_\pm = e^{\pm j\alpha}\mathbf{e}_\pm$! Thus the flipped helicity $\mathbf{e}_\mp$ picks up $e^{\pm j 2\alpha}$, while the unconverted co-polarized leakage picks up zero geometric phase.)*

For a lossless birefringent unit cell ($|t_u| = |t_v| = 1$, retardance $\delta = \angle t_u - \angle t_v$):

$$
\eta_{\text{PB}}(\omega) = |t_{\text{cross}}|^2 = \sin^2\!\left(\frac{\delta(\omega)}{2}\right), \qquad
\eta_{\text{leak}}(\omega) = |t_{\text{co}}|^2 = \cos^2\!\left(\frac{\delta(\omega)}{2}\right)
$$

Setting $\delta = \pi$ (**ideal half-wave plate**) forces $t_{\text{co}} = 0$ and $\eta_{\text{PB}} = 100\%$—sending every photon into the converted spin state carrying pure phase $\Phi_{\text{PB}} = \pm 2\alpha$!

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\alpha(x, y)$ | Meta-atom in-plane rotation angle | $\text{rad}$ or $\text{deg}$ | Spans $[0^\circ, 180^\circ]$ for full $2\pi$ phase |
| $\Phi_{\text{PB}}$ | Geometric phase shift | $\text{rad}$ | $\pm 2\alpha$ (sign set by input helicity RCP/LCP) |
| $\delta = \phi_u - \phi_v$ | Eigen-axis phase retardance | $\text{rad}$ or $\text{deg}$ | Optimal HWP: $\delta = 180^\circ$ |
| $\eta_{\text{PB}}, \eta_{\text{leak}}$ | Cross-pol eff. / co-pol leakage | — | $\sin^2(\delta/2)$ and $\cos^2(\delta/2)$ for lossless cells |

## Regime of Validity & Physical Limits

- **Single-layer electric cap ([[C24]], [[L06]]):** An unbacked ultrathin metallic dipole array uses PB rotation effortlessly—but its cross-pol power efficiency is capped at **$25\%$** ($\eta_{\text{PB}} \le 0.25$)! Exceeding $25\%$ requires a **PEC ground plane** (reflective PB, up to $100\%$), **3-layer PCB**, or **tall dielectric nanofins** ($\eta \sim 86\%$ demonstrated at visible wavelengths in [@khorasaninejad2016]).
- **Retardance tolerance & ghost zero-order beam:** Any deviation $\Delta\delta = \delta - 180^\circ$ leaks fraction $\sin^2(\Delta\delta/2)$ straight into an **undeflected zero-order co-polarized ghost beam**!
- **Achromaticity myth ([[L07]]):** PB phase is dispersionless in *angle*, **not** in *group delay* ($d\Phi_{\text{PB}}/d\omega = 0$, whereas achromatic focusing requires non-zero group delay $\propto r^2/2Fc_0$!). Combining PB phase with resonant/waveguide dispersion overcomes this within [[L07]] [@chen2020natrev].
- **Symmetry restriction ([[C37]]):** Rotated $C_4$/$C_3$ unit cells cannot host PB phase at normal incidence because $t_u = t_v \implies t_{\text{cross}} = 0$! PB strictly requires **$C_2$ or $C_1$ anisotropy**.

## Design Guidelines & Engineering Trade-offs

| PB Platform | Band | Efficiency $\eta_{\text{PB}}$ | Typical Use |
| :--- | :--- | :---: | :--- |
| **Single-layer Au nanorod** | Visible / NIR | $\le 25\%$ (often $5\text{–}15\%$) | Historic demos [@huang2012], holograms |
| **Grounded PCB dipole / dogbone** | X / Ku / Ka-band | $85\text{–}96\%$ | Broadband CP reflectarrays & folded antennas |
| **$\text{TiO}_2$ / Si rotated nanofins** | Visible / Telecom | $80\text{–}95\%$ | High-NA metalenses [@khorasaninejad2016] |

## Worked Example: 45° Spin-Dependent Beam Splitter & Retardance Error Budget

1. **Rotation step for a $45^\circ$ CP beam splitter at $10\;\text{GHz}$ ($\lambda_0 = 29.98\;\text{mm}$):**
   Supercell period $\Lambda = \lambda_0/\sin 45^\circ = 42.40\;\text{mm}$. Using $N = 6$ identical rotated half-wave elements ($p = 7.07\;\text{mm}$), the PB phase step is $\Delta\Phi = 360^\circ / 6 = 60^\circ$, requiring a physical rotation increment of just **$\Delta\alpha = \Delta\Phi / 2 = \mathbf{30^\circ}$** per cell ($\alpha = 0^\circ, 30^\circ, 60^\circ, 90^\circ, 120^\circ, 150^\circ$). Illuminating with RCP steers $+45^\circ$ (exiting LCP); switching to LCP steers $-45^\circ$ (exiting RCP)!
2. **Band-edge retardance tolerance check:**
   Suppose at the edges of a wideband PCB, $\delta(\omega)$ drifts from $180^\circ$ down to $140^\circ$ ($\pm 40^\circ$ error):
   - Desired PB beam: $\eta_{\text{PB}} = \sin^2(70^\circ) = \mathbf{88.3\%}$ ($-0.54\;\text{dB}$!).
   - Unconverted specular zero-order leak: $\eta_{\text{leak}} = \cos^2(70^\circ) = \mathbf{11.7\%}$ ($-9.3\;\text{dB}$).
   Even a large $\pm 40^\circ$ retardance error keeps PB efficiency near **$88\%$** (vs. $75.0\%$ at $\delta = 120^\circ$ and $50.0\%$ at QWP $\delta = 90^\circ$)!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with Poincaré-sphere solid-angle intuition, exact $e^{+j\omega t}$ circular-basis Jones derivation, retardance error curve, spin–orbit splitting, custom two-panel SVG schematic, verified citations (`bomzon2002`, `berry1984`, `huang2012`, `khorasaninejad2016`), and 10 GHz CP beam-splitter worked example. |
