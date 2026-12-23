---
id: 'L04'
type: 'limit'
slug: 'floquet-grating-lobe-spatial-nyquist-limit'
title: 'Floquet Grating-Lobe & Spatial Nyquist Limit'
short_title: 'Floquet Grating-Lobe Limit'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'complete'
last_updated: '2026-12-23'
summary: 'Spatial sampling ceiling fixing the maximum periodic unit-cell pitch p that prevents higher-order propagating Floquet grating lobes and substrate-trapped Wood–Rayleigh diffraction glitches across frequency and incidence angle.'
core_equation: 'p < \frac{\lambda_0}{1 + \sin\theta} \quad (\text{free space}), \qquad p < \frac{\lambda_0}{2} \quad (\theta \to 90^\circ)'
prerequisites: ['C01', 'C17']
related_concepts: ['C04', 'C07', 'C08', 'C17', 'C18', 'C23', 'C25', 'C28', 'C29', 'C30', 'C31', 'C48', 'C73', 'C83', 'C84']
related_limits: ['L01', 'L05', 'L08', 'L10']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['holloway2012', 'hessel1965', 'mittra1988', 'radi2017', 'asadchy2016', 'diazrubio2017', 'yu2011', 'overvig2022']
aliases: ['Grating Lobe Limit', 'Spatial Nyquist Limit', 'Floquet Periodicity Bound', 'Wood-Rayleigh Cutoff']
---

## Exact Bound / Law

For any 2D periodic metasurface, frequency-selective surface (FSS), or absorber of square-lattice period $p$ illuminated by a plane wave of free-space wavelength $\lambda_0 = c_0 / f$ at polar incidence angle $\theta$ (valid across **all** azimuth angles $\phi$, with the tightest onset occurring in the principal planes $\phi = 0^\circ, 90^\circ$), **all higher-order Floquet diffraction channels ($(m, n) \neq (0, 0)$) remain strictly evanescent**—guaranteeing a single pure specular reflected/transmitted $(0,0)$ beam—if and only if [@mittra1988; @holloway2012]:

$$
p < \frac{\lambda_0}{1 + \sin\theta} \quad \Longleftrightarrow \quad f < f_{\text{grating}}(\theta) = \frac{c_0}{p\,(1 + \sin\theta)}
$$

Four critical specializations govern practical metasurface and array engineering:

1. **Full-hemisphere spatial Nyquist ceiling ($\theta \to 90^\circ$):** To suppress free-space grating lobes across *every* grazing incidence angle without exception, period must obey the spatial Nyquist bound $p < \lambda_{\min}/2$.
2. **Phased arrays & beam-steering reflectarrays ($\theta_r \neq \theta_i$):** When a progressive inter-cell phase shift steers the main beam to angle $\theta_r$, the phased-array Floquet orders sit at $k_{x,m} = k_0 \sin\theta_r + 2\pi m / p$. Suppressing parasitic grating lobes of both the steered beam and any unsteered specular leakage demands:
   $$
   p < \frac{\lambda_{\min}}{1 + \max(|\sin\theta_i|,\,|\sin\theta_r|)}
   $$
3. **Internal substrate grating-lobe & surface-wave bound:** When a metasurface rests on a thick dielectric half-space of relative permittivity $\varepsilon_r$ (refractive index $n_s = \sqrt{\varepsilon_r}$), diffracted orders propagate inside the dielectric once $|\mathbf{k}_{t,mn}| < n_s k_0$, tightening the onset frequency sharply [@hessel1965; @mittra1988]:
   $$
   p < \frac{\lambda_{\min}}{\sqrt{\varepsilon_r} + \sin\theta_{\max}} \quad \Longleftrightarrow \quad f_{\text{sub}}(\theta) = \frac{c_0}{p\,(\sqrt{\varepsilon_r} + \sin\theta)}
   $$
   On a **thin grounded dielectric slab** ($h \ll \lambda_d$), propagating slab radiation does not fill the entire $k_0 < |\mathbf{k}_{t,mn}| < n_s k_0$ annulus; instead, sharp **scan-blindness / resonant Wood anomalies** occur whenever $|\mathbf{k}_{t,mn}|$ matches a discrete grounded-slab surface-wave constant $\beta_{\text{SW}}$ ($k_0 < \beta_{\text{SW}} < n_s k_0$, starting with $\text{TM}_0$), at $f_{\text{SW}}(\theta) = c_0 / [p(\beta_{\text{SW}}/k_0 + \sin\theta)] \in (f_{\text{sub}}, f_{\text{grating}})$ [@hessel1965].
4. **Hexagonal (triangular) lattice relaxation:** Arranging identical unit cells on an equilateral triangular grid of center-to-center spacing $a$ expands the shortest reciprocal lattice vector by $2/\sqrt{3} \approx 1.155\times$, relaxing the worst-case bound to $a < \frac{2}{\sqrt{3}}\,\frac{\lambda_0}{1 + \sin\theta}$ (giving $13.4\%$ fewer elements per unit area than a square lattice at identical grating-lobe cutoff).

![First-order Floquet grating-lobe onset frequency versus incidence angle for square-lattice periods p = 6, 8, 10, and 15 mm in air plus p = 6 mm inside FR-4 substrate, paired with a reciprocal k-space visible-disk diagram illustrating the Wood-Rayleigh grazing cutoff.](diagrams/l04-floquet-grating-limit.svg)

## Physical Origin & Proof Sketch

This bound is the electromagnetic analogue of the **Nyquist–Shannon sampling theorem** in spatial frequency ($k$-space), arising strictly from translational invariance and Bloch–Floquet periodicity ([[C17|Floquet–Bloch Modal Expansion]]) [@mittra1988; @holloway2012]:

1. **Tangential momentum quantization:** Under the $e^{+j\omega t}$ convention, an incident wave with tangential wavevector $\mathbf{k}_{t,0} = k_0 \sin\theta\,(\cos\phi\,\hat{\mathbf{x}} + \sin\phi\,\hat{\mathbf{y}})$ excites discrete spatial harmonics indexed by integers $(m, n) \in \mathbb{Z}^2$ on a rectangular lattice $(p_x, p_y)$:
   $$
   k_{x,m} = k_0 \sin\theta\cos\phi + \frac{2\pi m}{p_x}, \qquad k_{y,n} = k_0 \sin\theta\sin\phi + \frac{2\pi n}{p_y}
   $$
2. **Propagation vs. evanescence (visible light disk):** In a homogeneous medium of index $n_s$ (with $n_s = 1$ in air), the normal wavenumber of order $(m, n)$ is fixed by the Helmholtz dispersion relation:
   $$
   k_{z,mn} = \sqrt{(n_s k_0)^2 - k_{x,m}^2 - k_{y,n}^2}
   $$
   If $k_{x,m}^2 + k_{y,n}^2 < (n_s k_0)^2$, then $k_{z,mn}$ is purely **real** and order $(m, n)$ radiates energy away to the far field (a propagating **grating lobe**). If it exceeds $(n_s k_0)^2$, $k_{z,mn} = -j\alpha_{mn}$ is purely **imaginary** and the harmonic decays exponentially away from the surface (evanescent near field).
3. **Global worst-case mode & Wood–Rayleigh cutoff:** For a square lattice $p_x = p_y = p$, the squared tangential wavenumber of the $(-1, 0)$ order is $|\mathbf{k}_{t,-1,0}|^2 = k_0^2\sin^2\theta - 2(2\pi/p)k_0\sin\theta\cos\phi + (2\pi/p)^2$, which is **strictly minimized over all azimuths $\phi$ when $\cos\phi = 1$ ($\phi = 0^\circ$)**. (Diagonal modes such as $(-1,-1)$ at $\phi = 45^\circ$ yield a strictly larger reciprocal vector $\sqrt{2}\cdot 2\pi/p$ and weaker cutoff $p < \sqrt{2}\lambda_0/(n_s+\sin\theta)$.) Setting $k_0\sin\theta - 2\pi/p = -n_s k_0$ gives the exact grazing **Rayleigh cutoff** [@hessel1965]:
   $$
   \frac{2\pi}{p} = k_0\,(n_s + \sin\theta) \quad \Longleftrightarrow \quad p = \frac{\lambda_0}{n_s + \sin\theta}
   $$
   Precisely at $k_{z,-1,0} = 0$, a grazing diffraction order emerges along the metasurface plane, triggering sharp **Wood–Rayleigh anomalies** ([[C18]]) that redistribute power abruptly across specular ports and couple into guided slab modes [@hessel1965; @overvig2022].

> [!IMPORTANT] Always Budget $p$ at $f_{\max}$ and $\theta_{\max}$—Not Center Frequency
> Designing a unit cell with $p = \lambda_0/3$ at center frequency $f_0 = 10\text{ GHz}$ ($p = 10\text{ mm}$) looks safe at normal incidence ($f_{\text{grating}} = 30.0\text{ GHz}$). Yet across a $2\text{–}18\text{ GHz}$ broadband sweep at $\theta = 60^\circ$, $f_{\text{grating}}$ plunges to **$16.1\text{ GHz}$**, opening an in-band grating lobe that corrupts both reflection and absorption measurements! Practical RF design targets **$p \le \lambda_{\min}/3$ (ideally $\lambda_{\min}/4$)** to suppress pre-onset Wood–Rayleigh glitches as well as propagating lobes.

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical Metasurface Value |
| :--- | :--- | :--- | :--- |
| $p$ ($p_x, p_y$) | Square/rectangular unit-cell lattice period | $\text{m}$ | $3\text{–}15\text{ mm}$ (X/Ku-band) |
| $a$ | Center-to-center spacing of hexagonal lattice | $\text{m}$ | $\le 1.155\lambda_0/(1+\sin\theta)$ |
| $\lambda_0,\; \lambda_{\min}$ | Free-space wavelength / shortest band-edge wavelength | $\text{m}$ | $16.7\text{ mm}$ at $18\text{ GHz}$ |
| $\theta,\; \phi$ | Polar incidence angle from normal / azimuth angle | $\text{rad}$ (or $^\circ$) | $0^\circ\text{–}60^\circ$ typical oblique range |
| $G_x = 2\pi/p_x$ | Fundamental reciprocal lattice vector | $\text{rad/m}$ | $1047\text{ rad/m}$ ($p = 6\text{ mm}$) |
| $k_{z,mn}$ | Normal wavenumber of Floquet order $(m, n)$ | $\text{rad/m}$ | Real (propagating) or $-j\alpha$ (evanescent) |
| $n_s = \sqrt{\varepsilon_r}$ | Substrate refractive index | dimensionless | $1.0$ (air), $1.48$ (RO5880), $2.10$ (FR-4) |
| $\beta_{\text{SW}}$ | Grounded-slab surface-wave wavenumber ($\text{TM}_0$) | $\text{rad/m}$ | $k_0 < \beta_{\text{SW}} < n_s k_0$ |
| $f_{\text{grating}}(\theta)$ | First-order free-space grating-lobe onset frequency | $\text{Hz}$ | $11.7\text{ GHz}$ ($p=15\text{ mm}, 45^\circ$) |

## Regime of Validity & Related Bounds

The grating-lobe onset inequality is an **exact kinematic theorem** of linear wave propagation on any infinite periodic lattice—independent of meta-atom shape, thickness, ohmic loss, or active gain.

- **Homogenization & GSTCs ([[C04]], [[C07]], [[C08]]):** Effective surface susceptibility descriptions ([[C04]]) require strictly sub-wavelength homogenization ($p \lesssim \lambda_0/4$ to $\lambda_0/5$) far *below* the L04 cutoff so higher-order evanescent Floquet modes die out before reaching adjacent surfaces and spatial dispersion stays mild [@holloway2012].
- **Phase-gradient apertures & [[L05]] ([[C23]], [[C28]], [[C29]]):** For beam-steering metasurfaces synthesized via [[C23|Generalized Snell's Law]] [@yu2011], the *macro-period* $\Lambda = \lambda_0 / |\sin\theta_r - \sin\theta_i|$ is intentionally super-wavelength to channel energy into order $m = +1$. Here L04 governs the **sub-cell sampling period** $p = \Lambda/N$ (requiring $p < \lambda_0/(1 + \max(|\sin\theta_i|, |\sin\theta_r|))$ to avoid alias lobes), while [[L05|local power conservation]] caps scalar reflection efficiency at $\eta_{\max} = 4\cos\theta_i\cos\theta_r / (\cos\theta_i + \cos\theta_r)^2$ [@asadchy2016; @diazrubio2017].
- **Deliberate diffraction engineering ([[C31|Metagratings]]):** Instead of dense $N \ge 6$ sub-cells, metagratings exploit L04 intentionally—setting $\Lambda$ so *only* $2\text{–}3$ Floquet orders propagate and placing $1\text{–}2$ optimized scatterers per period to cancel specular $(0,0)$ reflection completely [@radi2017].
- **Absorption audits ([[L01]]) & phase quantization ([[L10]]):** Above $f_{\text{grating}}$, energy escapes into off-specular beams and can be falsely counted as absorption ($1 - |S_{11}^{(0,0)}|^2$) in single-mode Floquet simulations ([[C73]]). Digital 1-bit coding arrays ([[L10]]) introduce an additional macro-periodic mirror lobe at $-\theta_0$.
- **Finite-array truncation ([[C83]]):** On a finite panel of width $L$, grating lobes broaden into finite-beamwidth sidelobes around the same Floquet angles, verified experimentally via free-space VNA gating ([[C84]]).

## Quantitative Engineering Audit

Maximum permissible square-lattice period $p_{\max}/\lambda_0$ and exact free-space first-order grating-lobe onset frequencies $f_{\text{grating}}(\theta)$ in air ($\varepsilon_r = 1$):

| Incidence / Scan Angle $\theta$ | Max Period $p_{\max}/\lambda_0$ (Square) | Max Spacing $a_{\max}/\lambda_0$ (Hex) | $f_{\text{grating}}$ ($p=15\text{ mm}$) | $f_{\text{grating}}$ ($p=10\text{ mm}$) | $f_{\text{grating}}$ ($p=8\text{ mm}$) | $f_{\text{grating}}$ ($p=6\text{ mm}$) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **$0^\circ$ (normal)** | $1.000$ | $1.155$ | $19.99\text{ GHz}$ | $29.98\text{ GHz}$ | $37.47\text{ GHz}$ | $49.97\text{ GHz}$ |
| **$15^\circ$** | $0.794$ | $0.917$ | $15.88\text{ GHz}$ | $23.82\text{ GHz}$ | $29.77\text{ GHz}$ | $39.69\text{ GHz}$ |
| **$30^\circ$** | $0.667$ | $0.770$ | $13.32\text{ GHz}$ | $19.99\text{ GHz}$ | $24.98\text{ GHz}$ | $33.31\text{ GHz}$ |
| **$45^\circ$** | $0.586$ | $0.676$ | **$11.71\text{ GHz}$** | $17.56\text{ GHz}$ | $21.95\text{ GHz}$ | $29.27\text{ GHz}$ |
| **$60^\circ$** | $0.536$ | $0.619$ | **$10.71\text{ GHz}$** | $16.07\text{ GHz}$ | $20.08\text{ GHz}$ | $26.78\text{ GHz}$ |
| **$70^\circ$** | $0.516$ | $0.595$ | $10.30\text{ GHz}$ | $15.46\text{ GHz}$ | $19.32\text{ GHz}$ | $25.76\text{ GHz}$ |
| **$75^\circ$** | $0.509$ | $0.587$ | $10.17\text{ GHz}$ | $15.25\text{ GHz}$ | $19.06\text{ GHz}$ | $25.42\text{ GHz}$ |
| **$90^\circ$ (Nyquist)** | **$0.500$** | **$0.577$** | $9.99\text{ GHz}$ | $14.99\text{ GHz}$ | $18.74\text{ GHz}$ | $24.98\text{ GHz}$ |

**Substrate-Internal Cutoff Check ($p = 6.0\text{ mm}$, $\theta = 45^\circ$):** While free-space grating lobes stay clear until **$29.27\text{ GHz}$**, the conservative half-space dielectric diffraction threshold $f_{\text{sub}}$ begins at **$22.81\text{ GHz}$** in Rogers 5880 ($\varepsilon_r = 2.2$), **$17.81\text{ GHz}$** in FR-4 ($\varepsilon_r = 4.4$), and **$12.81\text{ GHz}$** in Rogers RO3010 ($\varepsilon_r = 10.2$)—with thin-slab $\text{TM}_0$ scan blindness occurring between $f_{\text{sub}}$ and $29.27\text{ GHz}$.

## Worked Numerical Example

**Problem:** A radar engineer designs a planar reflective beam-steering metasurface at $f = 15.0\text{ GHz}$ ($\lambda_0 = 19.99\text{ mm}$) to steer a normally incident wave ($\theta_i = 0^\circ$) to $\theta_r = 70^\circ$. (a) Find the macro-period $\Lambda$ of the phase gradient and check sub-cell discretization ($N = 6$ elements) against L04 in both air and FR-4 ($\varepsilon_r = 4.4$). (b) Compute the upper frequency limit for a separate oversized $p = 15\text{ mm}$ FSS absorber unit cell at $\theta = 45^\circ$ and $60^\circ$. (c) Audit the steering efficiency against [[L05]].

**Solution:**
1. **Anomalous reflector macro-period and sub-cell sampling ($15\text{ GHz}$):**
   $$
   \Lambda = \frac{\lambda_0}{|\sin 70^\circ - \sin 0^\circ|} = \frac{19.99\text{ mm}}{0.9397} = 21.27\text{ mm}
   $$
   With $N = 6$ sub-cells per gradient period, $p = \Lambda / 6 = \mathbf{3.54\text{ mm}}$ ($0.177\lambda_0 < \lambda_0/4$). Checking the phased-array L04 ceiling at $\max(|\sin\theta_i|, |\sin\theta_r|) = \sin 70^\circ = 0.9397$:
   - Air ceiling: $p_{\max,\text{air}} = 19.99 / (1 + 0.9397) = \mathbf{10.30\text{ mm}}$ (large safety margin).
   - FR-4 conservative internal ceiling: $p_{\max,\text{FR4}} = 19.99 / (\sqrt{4.4} + 0.9397) = \mathbf{6.58\text{ mm}}$ (safely above $3.54\text{ mm}$, guaranteeing immunity to both half-space diffraction and thin-slab $\text{TM}_0$ scan blindness).
2. **Oversized $p = 15.0\text{ mm}$ absorber audit:**
   - At $\theta = 0^\circ$: $f_{\text{grating}} = 19.99\text{ GHz}$ (clear across X- and Ku-bands).
   - At $\theta = 45^\circ$: $f_{\text{grating}} = 11.71\text{ GHz}$ (**in-band X-band glitch**!).
   - At $\theta = 60^\circ$: $f_{\text{grating}} = 10.71\text{ GHz}$ (nearly the upper third of X-band leaks into the $(-1,0)$ grating lobe).
3. **Power-conservation audit ([[L05]]):** Even though $p = 3.54\text{ mm}$ satisfies L04 completely, a passive *local scalar* impedance sheet steering $0^\circ \to 70^\circ$ is capped by [[L05]] at $\eta_{\max} = 4\cos 0^\circ \cos 70^\circ / (\cos 0^\circ + \cos 70^\circ)^2 = \mathbf{76.0\%}$. Reaching $>95\%$ efficiency requires $\Omega$-bianisotropy ([[C29]]), auxiliary surface waves ([[C30]]), or a 2-element metagrating ([[C31]]) inside the $21.27\text{ mm}$ period.

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Addresses L04 | Secondary Limit / Engineering Trade-Off |
| :--- | :--- | :--- |
| **Miniaturized / meandered unit cells** ([[C46]]) | Reduces $p$ below $\lambda_{\min}/4$ using lumped capacitances or convoluted slots | Raises $Q_{\min}$ and narrows bandwidth via [[L03|Chu–Harrington]] (and loss via [[L13]]) |
| **High-$\varepsilon_r$ dielectric substrates** | Shrinks resonant element footprint so $p$ fits below free-space L04 | Lowers **internal** substrate cutoff $\lambda_0/(\sqrt{\varepsilon_r}+\sin\theta)$ and raises cavity $Q$ |
| **Hexagonal / triangular lattice packing** | Widens cutoff by $2/\sqrt{3}$ ($1.155\times$) and cuts element count by $13.4\%$ | Slightly complicates rectangular PCB tiling and orthogonal dual-pol feed routing |
| **Metagrating sparse supercells** ([[C31]]) | Embraces discrete Floquet orders deliberately with $1\text{–}2$ analytical scatterers per $\Lambda$ [@radi2017] | Narrower angular/frequency bandwidth than deeply sub-wavelength homogenized surfaces |
| **Aperiodic / disordered diffusion panels** | Breaks periodicity so power scatters diffusely instead of discrete grating spikes | Converts coherent grating lobes into uniform background scattering floor |

## Paper-Review Red Flags

1. **"Fake broadband absorption" above $f_{\text{grating}}(\theta)$:** If an absorber paper computes $A = 1 - |S_{11}^{(0,0)}|^2$ from only the specular Floquet port in CST/HFSS ([[C73]]) at frequencies above $c_0/[p(1+\sin\theta)]$, power radiated into the $(-1,0)$ or $(0,-1)$ grating lobes is **falsely reported as heat absorption**—often producing apparent [[L01|Rozanov]] violations! Demand summation over *all* propagating Floquet modes: $A = 1 - \sum_{m,n} (|r_{mn}|^2 + |t_{mn}|^2)$.
2. **Checking $p/\lambda$ only at $\theta = 0^\circ$ or center frequency $f_0$:** A cell listed as "$0.5\lambda_0$ at $10\text{ GHz}$" ($p = 15\text{ mm}$) fails grating-lobe purity at $11.8\text{ GHz}$ once tilted to $45^\circ$ and fails at $10\text{ GHz}$ at grazing. Always audit $(f_{\max}, \theta_{\max})$.
3. **Unexplained sharp dips near Wood–Rayleigh / surface-wave frequencies:** Narrow Fano-like spikes between $f_{\text{sub}} = c_0/[p(\sqrt{\varepsilon_r}+\sin\theta)]$ and $f_{\text{grating}}$ are often substrate-trapped Wood–Rayleigh surface waves ([[C18]]) rather than intended localized meta-atom resonances—they shift rapidly with incidence angle $\theta$ and degrade on a finite truncated panel ([[C83]]).
4. **Assuming LPA validity right up to $p = 0.5\lambda_0$:** Avoiding propagating grating lobes does not automatically validate the [[C28|Local Periodic Approximation]] or constant susceptibility tensors ([[C08]]); steep gradients still excite strong evanescent inter-cell coupling.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-23 | Expanded to complete flagship limit article including free-space, internal substrate, and hexagonal lattice bounds, reciprocal k-space proof sketch (`e^{+jωt}`), custom SVG onset-frequency & Ewald-disk diagram, quantitative angle/period audit table, 15 GHz anomalous-reflector worked example, workarounds table, and paper-review red flags. |
| 2026-12-23 | Technical & visual audit refinement: corrected `(m, n) ≠ (0, 0)` notation, added explicit phased-array steered-beam bound, distinguished thick-substrate half-space cutoff from thin-slab `TM₀` surface-wave scan blindness, proved global azimuth worst case, and rebuilt SVG diagram without label collisions. |
