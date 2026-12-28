---
id: 'C29'
type: 'concept'
slug: 'power-conserving-anomalous-reflection-refraction-bianisotropy'
title: 'Power-Conserving Anomalous Reflection/Refraction (Ω-Bianisotropy)'
short_title: 'Power-Conserving Anomalous…'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Core'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Resolves the fatal flaw of naive Generalized Snell''s Law: matching normal Poynting flux and oblique wave impedances at steep angles requires Ω-bianisotropy (refraction) or nonlocal auxiliary power channeling / metagratings (reflection).'
core_equation: 'S_{z,r} = S_{z,i} \implies \frac{|E_r|}{|E_i|} = \sqrt{\frac{\cos\theta_i}{\cos\theta_r}}, \qquad \eta_{\max} = \frac{4\cos\theta_i\cos\theta_r}{(\cos\theta_i + \cos\theta_r)^2}'
prerequisites: ['C04', 'C05', 'C23']
related_concepts: ['C06', 'C14', 'C28', 'C31']
related_limits: ['L04', 'L05', 'L07', 'L08', 'L09']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['asadchy2016', 'epstein2016tap', 'mohammadiestakhri2016', 'diazrubio2017', 'radi2017', 'asadchy2018']
aliases: ['Omega-Bianisotropy', 'Power-Conserving Metasurface', 'Perfect Anomalous Reflection', 'Perfect Anomalous Refraction', 'Impedance-Matched Metasurface']
---

## Lead Definition

**Power-conserving anomalous reflection and refraction** goes beyond the purely kinematic [[C23|Generalized Snell's Law]] to enforce **exact local Poynting-flux matching** ($S_{z,\text{in}} = S_{z,\text{out}}$) and **angle-dependent wave-impedance conversion** ($\eta(\theta_i) \leftrightarrow \eta(\theta_{r/t})$) across a passive, lossless metasurface [@asadchy2016; @epstein2016tap; @mohammadiestakhri2016]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

A landmark discovery in 2016–2017 proved a fundamental asymmetry between transmission and reflection:

- **Perfect anomalous *refraction* (transmission):** Because incident and transmitted beams occupy *opposite* half-spaces, normal Poynting flux $S_z^-(x) = S_z^+(x)$ can match uniformly everywhere—making **local, lossless, passive $\Omega$-bianisotropy** ($\chi_{em}^{xy} = -\chi_{me}^{yx}$, [[C05]], [[C06]]) sufficient for **$100\%$ zero-reflection steering** at *any* angle [@epstein2016tap; @asadchy2016]!
- **Perfect anomalous *reflection*:** Incident and reflected beams interfere inside the *same* half-space ($z > 0$), causing total normal Poynting flux $S_{\text{in}}(x)$ to **oscillate spatially between positive (loss) and negative (gain)**! Eliminating that gain/loss requires **strong nonlocality** (lateral power channeling via auxiliary surface waves [@diazrubio2017; @epstein2016prl]) or sparse **metagratings** ([[C31]]) [@radi2017]!

## Physical Intuition & Mechanism

Why does a naive linear phase-gradient reflector ($R(x) = e^{-jk_0 x\sin\theta_r}$, $|R| = 1$) lose nearly **$24\%$** of power at $70^\circ$ and **$49.6\%$** at $80^\circ$ ([[L05]])? Because a beam tilted to angle $\theta_r$ spreads over a broader wavefront cross-section ($\cos\theta_r < \cos\theta_i$), carrying less normal power per unit area unless its **electric-field amplitude grows** by $|E_r|/|E_i| = \sqrt{\cos\theta_i/\cos\theta_r}$!

- **At $0^\circ \to 70^\circ$ (TE):** The reflected wave impedance leaps from $\eta_0 = 376.7\;\Omega$ to $\eta_{\text{TE}}(70^\circ) = \eta_0/\cos 70^\circ = \mathbf{1101.5\;\Omega}$ ($2.924\times$!), while required field amplitude rises to **$1.710\,E_i$**!
- **Why local gain/loss appears in reflection:** Imposing the power-conserving field $E_y(x) = E_0(1 + 1.710\,e^{-j\phi(x)})$ makes $\operatorname{Re}[Z_s(x)]$ swing between **$-168.8\;\Omega$ (active gain on half of every period!)** and **$+2459\;\Omega$ (dissipation on the other half!)**—net power absorbed is zero, so a *nonlocal* reactive surface simply guides energy laterally along $x$ from the "absorbing" half-period to the "emitting" half-period!

![Two-panel schematic of Power-Conserving Anomalous Reflection & Refraction (C29). Left: exact normalized local normal Poynting flux S_in(x)/S_inc across one supercell period Λ for a 0° → 70° TE reflector, comparing naive equal-amplitude |r| = 1 (always ≥ 0, passive yet lossy) vs. power-conserving |r| = 1/√cos 70° (swings into S_in < 0, requiring local gain unless replaced by nonlocal channeling!). Right: exact L05 local scalar efficiency ceiling η_max(0° → θᵣ) vs. 100% ideal efficiency unlocked by Ω-bianisotropy (refraction) or nonlocal metagratings (reflection).](diagrams/c29-power-conserving-anomalous-reflection-refraction-bianisotropy.svg)

## Mathematical Formulation

### 1. Local Power-Conservation Ratio & L05 Impedance-Mismatch Bound
Under plane-wave illumination at $\theta_i$ and anomalous outgoing angle $\theta_o \in \{\theta_r, \theta_t\}$ in free space, normal Poynting power densities are $S_{z,i} = \frac{|E_i|^2}{2\eta_0}\cos\theta_i$ and $S_{z,o} = \frac{|E_o|^2}{2\eta_0}\cos\theta_o$. Setting $S_{z,o} = S_{z,i}$ enforces:

$$
\frac{|E_o|}{|E_i|} = \sqrt{\frac{\cos\theta_i}{\cos\theta_o}}, \qquad
\eta_{\max}(\theta_i \to \theta_o) = \frac{4\cos\theta_i\cos\theta_o}{(\cos\theta_i + \cos\theta_o)^2}
$$

(Note that $\eta_{\max}$ equals the exact Fresnel power transmission between wave impedances $\eta_{\text{TE}}(\theta_i) = \eta_0/\cos\theta_i$ and $\eta_{\text{TE}}(\theta_o) = \eta_0/\cos\theta_o$, proving [[L05]] is identically a wave-impedance mismatch loss!)

### 2. Local Reflection Surface Impedance (TE Anomalous Reflector)
For a TE plane wave incident at $\theta_i = 0^\circ$ ($\mathbf{E}_i = E_0 e^{+jk_0 z}\hat{y}$) reflecting into $\theta_r$ with amplitude ratio $r = |E_r|/|E_i|$ and phase $\phi(x) = k_0 x\sin\theta_r$ ($e^{+j\omega t}$), the total surface impedance $Z_s(x) = E_y(x)/H_x(x)$ at $z = 0$ is [@asadchy2016; @diazrubio2017]:

$$
Z_s(x) = \eta_0\,\frac{1 + r\,e^{-j\phi(x)}}{1 - r\cos\theta_r\,e^{-j\phi(x)}}
$$

- **If $r = 1$ (naive Generalized Snell):** $\operatorname{Re}(Z_s) \ge 0$ everywhere (passive, but *dissipative* or leaky into specular $m = 0$!).
- **If $r = 1/\sqrt{\cos\theta_r}$ (exact power balance):** $\operatorname{Re}(Z_s)$ alternates between negative (gain) and positive (loss) values—strictly unrealizable by any local passive sheet!

### 3. Local Lossless $\Omega$-Bianisotropic Refraction (GSTC Solution)
For **transmission** ($z < 0 \to z > 0$) with $R = 0$, $E^- = E_0$, $E^+ = E_0\sqrt{\cos\theta_i/\cos\theta_t}\,e^{-j\phi(x)}$, $H^- = E_0\cos\theta_i/\eta_0$, $H^+ = E_0\sqrt{\cos\theta_i\cos\theta_t}/\eta_0\,e^{-j\phi(x)}$, normal flux $S_z^-(x) = S_z^+(x)$ matches *pointwise* everywhere. Substituting directly into the [[C04|GSTCs]] ([[C05]]) yields a **purely real $\chi_{ee}^{yy}, \chi_{mm}^{xx}$ and purely imaginary $\chi_{em}^{yx} = -\chi_{me}^{xy}$** (exact, passive, lossless, reciprocal omega-bianisotropic sheet—physically realized via an **asymmetric 3-layer cascaded impedance PCB** [@epstein2016tap]!).

### 4. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $S_{z,i}, S_{z,o}$ | Normal Poynting power density | $\text{W/m}^2$ | Must match globally (refl.) or pointwise (trans.) |
| $r = \sqrt{\cos\theta_i/\cos\theta_o}$ | Field amplitude conversion ratio | — | $>1$ when steering away from normal |
| $\chi_{em}^{xy} = -\chi_{me}^{yx}$ | Omega-bianisotropy tensor entry | $\text{m}$ | Purely imaginary (lossless) under $e^{+j\omega t}$ |
| $Z_s(x)$ | Equivalent local surface impedance | $\Omega$ | Acquires $\operatorname{Re}(Z_s) < 0$ for power-conserving refl. |

## Regime of Validity & Physical Limits

- **L05 ceiling:** Bounds any passive local *non-bianisotropic* phase gradient sheet (e.g., $88.9\%$ at $60^\circ$, $76.0\%$ at $70^\circ$, $50.4\%$ at $80^\circ$).
- **Reciprocity ([[L09]]):** $\Omega$-bianisotropy is **fully reciprocal** ($\chi_{em} = -\chi_{me}^T$)—it breaks *front-back mirror symmetry* ($R^+ \neq R^-$), *not* time-reversal symmetry [@asadchy2018].
- **Minimum thickness & bandwidth ([[L08]], [[L03]]):** Realizing asymmetric 3-layer $\Omega$-bianisotropic cells requires finite stackup thickness ($\sim\lambda_0/10\text{–}\lambda_0/4$) and narrows operational bandwidth at extreme angles as wave-impedance transformation ratio $1/\cos\theta_r$ diverges.
- **LPA & Floquet constraints ([[C28]], [[L04]]):** Dense $\Omega$-bianisotropic synthesis still benefits from full-wave supercell tuning near steep angles; sparse **metagratings** ([[C31]]) often achieve higher efficiency with fewer layers in reflection!

## Design Guidelines & Engineering Trade-offs

| Target Function ($0^\circ \to 70^\circ$) | Mechanism | Theoretical Eff. | Typical Realized | Practical Structure |
| :--- | :--- | :---: | :---: | :--- |
| **Naive scalar phase gradient** | Local $Z_s(x)$ | $76.0\%$ ([[L05]]) | $55\text{–}70\%$ | Single-layer reflectarray/RIS |
| **Anomalous *Refraction*** | Local **$\Omega$-bianisotropy** | **$100\%$** | $88\text{–}95\%$ | Asymmetric 3-layer PCB [@epstein2016tap] |
| **Anomalous *Reflection*** | **Nonlocal** reactive / aux. waves | **$100\%$** | $90\text{–}96\%$ | Optimized supercell [@diazrubio2017] |
| **Anomalous *Reflection*** | **Metagrating** (sparse) | **$100\%$** | **$94\text{–}99\%$** | 1–2 scatterers per $\Lambda$ [@radi2017] |

## Worked Example: $0^\circ \to 70^\circ$ TE Steering Audit at $15\;\text{GHz}$

Comparing the three architectures for steering a $15.0\;\text{GHz}$ ($\lambda_0 = 19.99\;\text{mm}$, $\Lambda = 21.28\;\text{mm}$) TE wave from $\theta_i = 0^\circ$ to $\theta_r = 70^\circ$ ($\cos 70^\circ = 0.3420$):

1. **Wave-impedance jump & field ratio:** $\eta_{\text{TE}}(70^\circ) = 376.73 / 0.3420 = \mathbf{1101.5\;\Omega}$ ($2.924\times$!), requiring $|E_r|/|E_i| = 1/\sqrt{0.3420} = \mathbf{1.710}$.
2. **Naive scalar reflector ($|r| = 1$):** $\operatorname{Re}(Z_s) \in [0.0,\; +1145.1\;\Omega]$ (passive everywhere), capped by [[L05]] at **$\eta_{\max} = 76.0\%$** ($24.0\%$ lost to specular/parasitic leakage!).
3. **Power-conserving local reflection check ($|r| = 1.710$):** $\operatorname{Re}(Z_s(x))$ swings from **$-168.8\;\Omega$** (active gain on $50\%$ of $\Lambda$) to **$+2459.0\;\Omega$** (loss on $50\%$ of $\Lambda$)! Replacing this impossible active/lossy local sheet with a **nonlocal supercell** [@diazrubio2017] or **2-element metagrating** [@radi2017] eliminates gain/loss entirely and recovers $\sim 96\text{–}99\%$ efficiency.
4. **Power-conserving *refraction* ($0^\circ \to 70^\circ$):** Pointwise normal flux stays strictly constant ($S_z^- = S_z^+ = 0.500/\eta_0$) at every coordinate $x$, so an asymmetric **3-layer $\Omega$-bianisotropic sheet** converts $376.7\;\Omega \to 1101.5\;\Omega$ with **zero reflection** and **zero gain**!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article distinguishing local $\Omega$-bianisotropic refraction vs. nonlocal/metagrating reflection, exact $Z_s(x)$ active/passive proof under $e^{+j\omega t}$, custom two-panel SVG schematic, verified citations (`asadchy2016`, `epstein2016tap`, `mohammadiestakhri2016`, `diazrubio2017`, `radi2017`, `asadchy2018`), and 15 GHz $0^\circ \to 70^\circ$ worked audit. |
