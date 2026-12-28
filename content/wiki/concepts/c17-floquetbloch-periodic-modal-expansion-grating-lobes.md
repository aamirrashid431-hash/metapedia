---
id: 'C17'
type: 'concept'
slug: 'floquetbloch-periodic-modal-expansion-grating-lobes'
title: 'Floquet–Bloch Periodic Modal Expansion & Grating Lobes'
short_title: 'Floquet–Bloch Periodic Modal Expansion &…'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Decomposes plane-wave scattering from any 2D periodic metasurface into discrete propagating and evanescent Floquet space harmonics, establishing the exact unit-cell periodicity threshold preventing parasitic grating lobes.'
core_equation: '\mathbf{k}_{t,mn} = \mathbf{k}_{t,0} + \frac{2\pi m}{p_x}\hat{x} + \frac{2\pi n}{p_y}\hat{y}, \qquad p < \frac{\lambda_{\min}}{1 + \sin\theta_{\max}}'
prerequisites: ['C02', 'C04']
related_concepts: ['C07', 'C08', 'C18', 'C23', 'C28', 'C31', 'C75']
related_limits: ['L03', 'L04', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?preset=oversized-cell&theta=0']
blog_links: []
references: ['holloway2012', 'mittra1988', 'hessel1965', 'radi2017', 'sun2019']
aliases: ['Floquet Modes', 'Bloch Harmonics', 'Grating Lobes', 'Floquet Ports', 'Periodic Modal Expansion', 'Visibility Circle']
---

## Lead Definition

**Floquet–Bloch periodic modal expansion** applies Floquet's theorem to Maxwell's equations on an infinite two-dimensional periodic metasurface of periods $(p_x, p_y)$, proving that the scattered electromagnetic field decomposes exactly into a countably infinite sum of discrete plane-wave **space harmonics** indexed by integers $(m, n) \in \mathbb{Z}^2$ [@mittra1988; @holloway2012]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Each harmonic $(m, n)$ carries a shifted tangential wavevector $\mathbf{k}_{t,mn} = \mathbf{k}_{t,0} + \frac{2\pi m}{p_x}\hat{x} + \frac{2\pi n}{p_y}\hat{y}$. When $|\mathbf{k}_{t,mn}| < k_0$, the harmonic becomes **propagating**—forming a **parasitic grating lobe** that redirects power away from the specular $(0, 0)$ beam (and creates false "absorption" drops in two-mode CST/HFSS simulations!). When $|\mathbf{k}_{t,mn}| > k_0$, the harmonic is **evanescent**, storing reactive near-field energy that decays exponentially away from the sheet over distance $\sim p/(2\pi)$.

## Physical Intuition & Mechanism

Think of a periodic metasurface as a **2D diffraction grating** sampled at spatial spacing $(p_x, p_y)$:

- **Momentum quantization (reciprocal lattice):** Periodic boundaries enforce phase-shift symmetry $\mathbf{E}(x + p_x, y + p_y, z) = \mathbf{E}(x, y, z) e^{-j\mathbf{k}_{t,0}\cdot(p_x\hat{x} + p_y\hat{y})}$. Only discrete tangential momentum kicks $m\frac{2\pi}{p_x}\hat{x} + n\frac{2\pi}{p_y}\hat{y}$ are allowed.
- **The Ewald visibility circle ($|\mathbf{k}_t| = k_0$):** Plot every reciprocal-lattice point $\mathbf{k}_{t,mn}$ on the $(k_x, k_y)$ plane and draw the free-space light cone of radius $k_0 = 2\pi/\lambda_0$. Every lattice point **inside** the circle propagates into the far field at polar angle $\theta_{mn} = \arcsin(|\mathbf{k}_{t,mn}|/k_0)$; every point **outside** decays exponentially as an evanescent near-field fringe.
- **Why oblique incidence ruins oversized cells:** Increasing incidence angle $\theta_i$ shifts the entire reciprocal lattice rightward by $k_0\sin\theta_i$, pushing the **$(-1, 0)$ order** *directly inside* the visibility circle! That explains why a large $15\;\text{mm}$ unit cell can look perfectly clean at normal incidence up to $20\;\text{GHz}$, yet suddenly spawn a propagating backward grating lobe once tilted to $\theta_i = 45^\circ$ above $11.71\;\text{GHz}$ ([[L04]]).
- **Evicting grating lobes vs. embracing them:** Homogenized metasurfaces ([[C07]]) keep *only* $(0, 0)$ inside the circle. By contrast, **metagratings** ([[C31]]) intentionally size one macro-period $\Lambda$ so 2–3 orders propagate, then suppress $(0,0)$ and $(-1,0)$ to channel $\sim 99\%$ of power into $(+1, 0)$ [@radi2017].

![Two-panel schematic of Floquet–Bloch Periodic Modal Expansion & Grating Lobes (C17). Left: reciprocal k-space visibility circle |k_t| = k₀ for an oversized pₓ = p_y = 15 mm lattice at f = 15 GHz, θᵢ = 45°, φᵢ = 0°, showing two propagating orders inside the light cone—specular (0,0) at +45.0° and parasitic grating lobe (−1,0) at −38.7°—while higher orders stay evanescent outside. Right: exact free-space onset frequency f_grating(θ) = c₀/(p(1 + sin θ)) for p = 6, 8, 10, and 15 mm (Limit L04), marking the 15 GHz @ 45° failure zone for p = 15 mm and the p ≤ 8.03 mm ceiling for 20 GHz @ 60°.](diagrams/c17-floquetbloch-periodic-modal-expansion-grating-lobes.svg)

## Mathematical Formulation

### 1. Floquet–Bloch Space-Harmonic Expansion ($e^{+j\omega t}$)
Let an infinite planar periodic metasurface lie in the $z = 0$ plane with rectangular lattice periods $p_x, p_y$ (generalizable to skewed lattices via reciprocal basis vectors $\mathbf{b}_1, \mathbf{b}_2$). Under oblique plane-wave illumination at polar angle $\theta_i$ and azimuth $\phi_i$, the incident tangential wavevector is $\mathbf{k}_{t,0} = k_0\sin\theta_i(\cos\phi_i\,\hat{x} + \sin\phi_i\,\hat{y})$. By Floquet's theorem, the reflected field in free space ($z > 0$) reads [@mittra1988; @holloway2012]:

$$
\mathbf{E}_{\text{ref}}(\mathbf{r}) = \sum_{m=-\infty}^{\infty}\sum_{n=-\infty}^{\infty} \mathbf{E}_{mn}^{\text{ref}}\, e^{-j\mathbf{k}_{t,mn}\cdot\mathbf{r}_t}\, e^{-jk_{z,mn} z}
$$

with tangential and normal wavevector components:

$$
\mathbf{k}_{t,mn} = \mathbf{k}_{t,0} + \frac{2\pi m}{p_x}\hat{x} + \frac{2\pi n}{p_y}\hat{y}, \qquad
k_{z,mn} = \begin{cases}
+\sqrt{k_0^2 - |\mathbf{k}_{t,mn}|^2}, & |\mathbf{k}_{t,mn}| \le k_0 \quad (\text{propagating}) \\[4pt]
-j\sqrt{|\mathbf{k}_{t,mn}|^2 - k_0^2}, & |\mathbf{k}_{t,mn}| > k_0 \quad (\text{evanescent, } e^{-\alpha_{mn} z})
\end{cases}
$$

*(Note the branch choice $k_{z,mn} = -j\alpha_{mn}$ for $e^{-jk_{z,mn}z} = e^{-\alpha_{mn}z}$ decay under $e^{+j\omega t}$! Flipping the sign produces unphysical exponential growth toward $z \to +\infty$.)*

Each $(m, n)$ harmonic splits into orthogonal **$\text{TE}_{mn}$** and **$\text{TM}_{mn}$** Floquet port modes with modal wave impedances:

$$
Z_{mn}^{\text{TE}} = \frac{\omega\mu_0}{k_{z,mn}}, \qquad Z_{mn}^{\text{TM}} = \frac{k_{z,mn}}{\omega\varepsilon_0}
$$

Notice that at the grazing cutoff $k_{z,mn} \to 0$ ([[C18|Wood–Rayleigh anomaly]]), $Z_{mn}^{\text{TE}} \to \infty$ (inductive below cutoff: $j\omega\mu_0/\alpha_{mn}$) while $Z_{mn}^{\text{TM}} \to 0$ (capacitive below cutoff: $-j\alpha_{mn}/(\omega\varepsilon_0)$), explaining why reactive near-field energy peaks sharply right near cutoff!

### 2. Grating-Lobe Onset & Total Power Conservation
For a rectangular lattice along principal plane $\phi_i = 0$ ($\mathbf{k}_{t,0} = k_0\sin\theta_i\,\hat{x}$), the first higher-order mode to cross $|\mathbf{k}_{t,mn}| = k_0$ is **$(m, n) = (-1, 0)$**, yielding the exact **single-channel grating-lobe-free condition** ([[L04]]):

$$
\left|k_0\sin\theta_i - \frac{2\pi}{p_x}\right| > k_0 \;\Longleftrightarrow\; p_x < \frac{\lambda_0}{1 + \sin\theta_i} \;\Longleftrightarrow\; f_{\text{grating}}(\theta_i) = \frac{c_0}{p_x(1 + \sin\theta_i)}
$$

In a substrate of refractive index $n_s = \sqrt{\varepsilon_r}$ (transmission side), $k_0 \to n_s k_0$, tightening the grating cutoff to $p_x < \frac{\lambda_0}{n_s + \sin\theta_i}$! When multiple orders propagate, true **energy conservation** (power absorption $A$ or total reflectance $R$) **must sum normal Poynting flux across all propagating modes** ($P_{\text{prop}}$):

$$
R_{\text{tot}} = \sum_{(m,n)\in P_{\text{prop}}} \frac{\operatorname{Re}(k_{z,mn})}{k_{z,00}}\left(|r_{mn}^{\text{TE}}|^2 + |r_{mn}^{\text{TM}}|^2\right), \qquad A = 1 - R_{\text{tot}} - T_{\text{tot}}
$$

(Here $r_{mn}^{\text{TE/TM}}$ are power-normalized Floquet S-parameters $|S_{11}^{(mn),(00)}|^2$ in CST/HFSS, which already include the $\sqrt{\operatorname{Re}(k_{z,mn})/k_{z,00}}$ impedance factor.)

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $p_x, p_y$ | Lattice periods along $x, y$ | $\text{m}$ | Spatial sampling interval of the periodic array |
| $\mathbf{k}_{t,mn}$ | Tangential wavevector of order $(m, n)$ | $\text{rad/m}$ | Incident $\mathbf{k}_{t,0}$ shifted by reciprocal lattice vector |
| $k_{z,mn}$ | Normal propagation constant | $\text{rad/m}$ | Real (propagating) or $-j\alpha_{mn}$ (evanescent) |
| $\theta_{mn}$ | Diffraction angle of order $(m, n)$ | $\text{rad}$ or $\text{deg}$ | $\arcsin(|\mathbf{k}_{t,mn}|/k_0)$ |
| $f_{\text{grating}}(\theta)$ | First-order grating-lobe onset frequency | $\text{Hz}$ | $c_0 / [p(1 + \sin\theta)]$ in free space |
| $Z_{mn}^{\text{TE/TM}}$ | Floquet modal wave impedance | $\Omega$ | Purely real above cutoff; purely imaginary below cutoff |

## Regime of Validity & Physical Limits

- **Spatial Nyquist / grating-lobe bound ([[L04]]):** Always size unit-cell pitch at the **highest** operating frequency $f_{\max}$ ($\lambda_{\min}$) and **steepest** scan/incidence angle $\theta_{\max}$: $p < \lambda_{\min}/(1 + \sin\theta_{\max})$. For full-hemisphere scanning ($\theta_{\max} \to 90^\circ$), this collapses to **$p < \lambda_{\min}/2$**.
- **Homogenization & pre-cutoff anomalies ([[C07]], [[C18]]):** Staying barely below $f_{\text{grating}}$ does **not** guarantee clean response—evanescent modes inside dielectric substrates turn into guided $\text{TM}_0$ surface waves $2\%\text{–}15\%$ **below** $f_{\text{grating}}$ ([[C18|Wood–Rayleigh anomalies]]). Practical RF design enforces $p \le \lambda_{\min}/3$ (ideally $\lambda_{\min}/4$).
- **Miniaturization vs. bandwidth ([[L03]], [[L13]]):** Pushing $p$ aggressively tiny ($p \le \lambda_0/15$) clears grating lobes up to optical angles, but compresses electrical size $ka$—driving Chu–Harrington $Q_{\min} \propto (ka)^{-3}$ upward ([[L03]]) and magnifying dielectric/ohmic loss ([[L13]]).
- **Local periodic approximation ([[C28]]):** Exact Floquet expansion holds strictly for **infinite, identical** unit cells. Truncation at finite panel edges ($L_{\text{panel}} \ge 8\lambda_{\max}/\cos\theta_{\max}$, [[L15]]) or steep phase gradients introduces continuous spectral broadening and inter-cell coupling.
- **Triangular / hexagonal lattice bonus:** Replacing a square lattice with a $60^\circ$ triangular lattice increases the shortest reciprocal-lattice vector length by $2/\sqrt{3} \approx 1.155\times$, raising the grating-lobe-free cell spacing by $15.5\%$ at identical area efficiency!

> [!WARNING] Classic CST / HFSS Reviewer Trap — Fake Absorption from 2-Mode Truncation
> Setting Floquet port mode count to `2` (only specular $\text{TE}_{00}$ and $\text{TM}_{00}$) when $f > f_{\text{grating}}(\theta)$ hides power exiting via propagating $(\pm 1, 0)$ lobes—making `1 − |S11|² − |S21|²` spike spuriously to $80\text{–}100\%$ "absorption"! Always enable **all propagating modes** (plus extra evanescent modes for port de-embedding) whenever sweeping above $f_{\text{grating}}(\theta)$.

## Design Guidelines & Engineering Trade-offs

| Target Application | Recommended Periodicity Rule | Lattice Topology | Notes & Risks |
| :--- | :--- | :--- | :--- |
| **Broadband absorber (2–18 GHz, $\theta \le 60^\circ$)** | $p \le \lambda_{\min}/3 \approx 5.5\;\text{mm}$ | Square ($C_4$) | Check substrate $\text{TM}_0$ Wood notch ([[C18]]) |
| **X-band single/multi-band absorber ($\le 15\;\text{GHz}$)** | $p \le 6.0\text{–}8.0\;\text{mm}$ | Square ($C_4$) | Avoid $p \ge 12\;\text{mm}$ (triggers oblique grating lobes!) |
| **Phased-array / RIS ($\pm 60^\circ$ scan)** | $p \le 0.50\text{–}0.53\,\lambda_{\min}$ | Hexagonal / Square | $15.5\%$ larger pitch allowed with triangular grid |
| **All-dielectric metalens / Huygens' array** | $p < \lambda_0 / n_{\text{sub}}$ (in glass!) | Square / Hex | Glass ($n_{\text{sub}} \approx 1.5$) cuts max $p$ by $1.5\times$! |
| **Sparse metagrating ([[C31]])** | $\Lambda = \lambda_0 / |\sin\theta_r - \sin\theta_i|$ | 1D/2D supercell | *Intentionally* opens 2–3 orders; cancels undesired lobes |

## Worked Example: Diagnosing an Oversized $15\;\text{mm}$ Meta-Atom at $15\;\text{GHz}$

Replicating the Track B Module 2 Hands-On Lab ([MetaLab Oversized Cell preset](https://aamirrashid431-hash.github.io/metalab/?preset=oversized-cell&theta=0)), consider a square periodic metasurface with **$p_x = p_y = 15.0\;\text{mm}$** operating up to **$f_{\max} = 20.0\;\text{GHz}$** ($\lambda_{\min} = 14.99\;\text{mm}$):

1. **Grating-lobe onset vs. incidence angle ($\phi_i = 0^\circ$):**
   - $\theta_i = 0^\circ$: $f_{\text{grating}} = c_0 / p = \mathbf{19.99\;\text{GHz}}$ (clean across $6\text{–}19.9\;\text{GHz}$!).
   - $\theta_i = 30^\circ$: $f_{\text{grating}} = 19.99 / 1.500 = \mathbf{13.32\;\text{GHz}}$.
   - $\theta_i = 45^\circ$: $f_{\text{grating}} = 19.99 / 1.707 = \mathbf{11.71\;\text{GHz}}$.
   - $\theta_i = 60^\circ$: $f_{\text{grating}} = 19.99 / 1.866 = \mathbf{10.71\;\text{GHz}}$.
   - Full hemisphere ($\theta_i \to 90^\circ$): **$9.99\;\text{GHz}$** ($p = \lambda/2$).

2. **Exact Floquet mode table at $f = 15.0\;\text{GHz}$ ($\lambda_0 = 19.99\;\text{mm}$, $k_0 = 314.4\;\text{rad/m}$), $\theta_i = 45^\circ$:**
   Here $k_{x,0} = k_0\sin 45^\circ = +222.3\;\text{rad/m}$ and $2\pi/p = 418.9\;\text{rad/m}$. Testing adjacent orders:
   - **$(0, 0)$:** $k_x = +222.3\;\text{rad/m}$, $k_z/k_0 = 0.7071 \implies$ **Propagating** specular beam at **$\theta_{00} = +45.0^\circ$**.
   - **$(-1, 0)$:** $k_x = 222.3 - 418.9 = -196.6\;\text{rad/m}$, $k_z/k_0 = 0.7804 \implies$ **Propagating** backward grating lobe at **$\theta_{-1,0} = -38.7^\circ$**!
   - **$(+1, 0)$:** $k_x = +641.2\;\text{rad/m} > k_0 \implies$ **Evanescent** ($\alpha = 559\;\text{m}^{-1}$, $1/e$ decay $= 1.79\;\text{mm}$).
   - **$(0, \pm 1)$:** $k_t = 474.2\;\text{rad/m} > k_0 \implies$ **Evanescent**.
   *(Notice a 2-mode simulation omits $(-1, 0)$ entirely, mistaking the entire $-38.7^\circ$ scattered beam for absorption!)*

3. **Periodicity fix for $6\text{–}20\;\text{GHz}$ up to $\theta_{\max} = 60^\circ$:**
   Require $p < \frac{14.99\;\text{mm}}{1 + \sin 60^\circ} = \mathbf{8.03\;\text{mm}}$ (hard Nyquist ceiling). Applying the engineering safety margin against substrate Wood–Rayleigh glitches ([[C18]]) selects **$p \le \lambda_{\min}/3 = 5.0\;\text{mm}$** (or $\lambda_{\min}/4 = 3.75\;\text{mm}$).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship concept article with full 2D Floquet–Bloch modal expansion under $e^{+j\omega t}$, modal impedances ($Z_{mn}^{\text{TE/TM}}$), visibility-circle cutoff analysis, multi-mode power-conservation equation, custom two-panel SVG schematic (Ewald circle + $f_{\text{grating}}(\theta)$ curves), verified citations (`holloway2012`, `mittra1988`, `hessel1965`, `radi2017`), and worked $15\;\text{mm}$ / $15\;\text{GHz}$ MetaLab example. |
