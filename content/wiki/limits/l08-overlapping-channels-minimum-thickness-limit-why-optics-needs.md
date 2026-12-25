---
id: 'L08'
type: 'limit'
slug: 'overlapping-channels-minimum-thickness-limit-why-optics-needs'
title: 'Overlapping-Channels Minimum Thickness Limit ("Why Optics Needs Thickness")'
short_title: 'Overlapping-Channels Minimum Thickness…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-25'
summary: 'Any linear, lossless wave processor whose output regions draw from overlapping input regions requires a strict minimum physical thickness proportional to its overlapping nonlocality number C—no zero-thickness sheet can execute arbitrary nonlocal transformations.'
core_equation: 't_{\min} \ge C_{\max}\,\frac{\lambda_0}{2\,n_{\max}(1 - \cos\theta)} \quad (\text{1D}); \qquad A_{\min} \ge C_{\max}\left[\frac{\lambda_0}{2\,n_{\max}(1 - \cos\theta)}\right]^2 \quad (\text{2D})'
prerequisites: ['C01', 'C08']
related_concepts: ['C08', 'C54', 'C56', 'C57', 'C58', 'C71']
related_limits: ['L07', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['miller2023', 'miller2019', 'shastri2023', 'shastri2022', 'reshef2021', 'guo2020', 'silva2014', 'overvig2022', 'presutti2020', 'an2023', 'kuznetsov2024']
aliases: ['Why Optics Needs Thickness', 'Miller Thickness Limit', 'Overlapping Nonlocality Bound', 'ONL Thickness Limit']
---

## Exact Bound / Law

Consider any linear, time-invariant, lossless, transparent wave processor—optical, terahertz, microwave, or acoustic—whose input-to-output mapping is encoded by a linear **device operator** $\mathbf{D}$ relating output field amplitudes on an output surface to input field amplitudes on an input surface [@miller2023; @miller2019]. Partition both surfaces along any dividing **transverse cut** $S$ separating a "left" region $L$ from a "right" region $R$. The **overlapping nonlocality (ONL)** number $C(S)$ across cut $S$ counts the number of independent orthogonal communication channels that must propagate *sideways* through $S$ to connect inputs on one side to outputs on the other (formally, the count of significant singular values of the cross-cut off-diagonal sub-blocks of $\mathbf{D}$).

Setting $C_{\max} = \max_S C(S)$ over all valid transverse cuts, wave diffraction inside a transparent medium of maximum refractive index $n_{\max}$ (effective wavelength $\lambda_{\text{eff}} = \lambda_0 / n_{\max}$) and maximum allowed internal ray angle $\theta$ measured from the surface normal imposes Miller's universal **minimum thickness bound** (for a single polarization) [@miller2023]:

$$
t_{\min} \;\ge\; \begin{cases}
C_{\max}\,\dfrac{\lambda_0}{2\,n_{\max}\,(1 - \cos\theta)} & \text{(1D system, thickness } t\text{)}, \\[12pt]
\dfrac{C_{\max}}{l_{\text{cut}}}\left[\dfrac{\lambda_0}{2\,n_{\max}\,(1 - \cos\theta)}\right]^2 & \text{(2D system, effective thickness } t \equiv A / l_{\text{cut}}\text{)}
\end{cases}
$$

where $A$ is the cross-sectional area of the dividing transverse aperture $S$ and $l_{\text{cut}}$ is the length of its projection onto the input/output plane. In the most optimistic physical extreme where waves are permitted to bounce up to grazing internal angles ($\theta \to 90^\circ$, so $1 - \cos\theta \to 1$), each sideways channel still demands at least **one half-wavelength** ($\lambda_{\text{eff}}/2$) in 1D, or **one square half-wavelength** ($(\lambda_{\text{eff}}/2)^2$) in 2D:

$$
t_{\min,\text{1D}} \;\ge\; \frac{C_{\max}\,\lambda_0}{2\,n_{\max}}, \qquad A_{\min,\text{2D}} \;\ge\; C_{\max}\left(\frac{\lambda_0}{2\,n_{\max}}\right)^2
$$

If both orthogonal polarizations are freely utilized to carry distinct channels across $S$, the minimum thickness (or area) relaxes by a factor of $2$ [@miller2023]. For the special case of an optical **spaceplate** replacing a free-space propagation gap $d_{\text{eff}}$ over external numerical aperture $\mathrm{NA} = \sin\theta_0$ in air [@guo2020; @reshef2021], the bound caps the **maximum space-compression ratio** $\mathcal{R} \equiv d_{\text{eff}}/t$:

$$
\mathcal{R}_{\max} \;=\; \frac{d_{\text{eff}}}{t_{\min}} \;\le\; \frac{n_{\max}\,(1 - \cos\theta)}{1 - \cos\theta_0} \;\xrightarrow{\theta \to 90^\circ}\; \frac{n_{\max}}{1 - \sqrt{1 - \mathrm{NA}^2}} \;\xrightarrow{\text{small NA}}\; \frac{2\,n_{\max}}{\mathrm{NA}^2}
$$

![Two-panel schematic illustrating the Overlapping-Channels Minimum Thickness Limit (L08). Left: contrast between a local or single-channel non-overlapping device (C_max ≤ 1, ultrathin sheet permitted) and an overlapping-nonlocality device (C_max = 4 communication cones crossing transverse cut S, forcing thickness t_min). Right: log-log curve of minimum normalized 1D thickness t_min/λ₀ versus C_max for Si (n = 3.48 at θ = 90° and θ ≤ 30°), TiO₂ (n = 2.55), and glass (n = 1.50), with the forbidden region below Si (θ = 90°) shaded and benchmark points plotted.](diagrams/l08-overlapping-channels-minimum-thickness.svg)

## Physical Origin & Proof Sketch

Diffraction theory has long explained why cameras, lenses, and phased arrays require transverse **width or area** to resolve $N$ angular spots. Miller proved that *thickness* follows from the exact same diffraction physics turned **sideways** through a virtual internal aperture [@miller2023; @miller2019]:

1. **Ordinary nonlocality vs. overlapping nonlocality (ONL):** Standard [[C08|spatial dispersion]] measures how far laterally an output at $x_i$ draws energy from inputs at $x_j$ (communication-cone shift $d_{\text{shift}}$ and width $w_{\text{cone}}$). Crucially, *ordinary* nonlocality alone does **not** mandate large thickness: a single-mode optical fiber with multiple taps can shift a signal laterally by kilometers while remaining only a few wavelengths thick, because only **one** mode passes through any cross-section ($C_{\max} = 1$). Thickness explodes **only** when the input regions for distinct outputs *overlap* so many independent signals must cross the same transverse plane $S$ simultaneously without interfering irreversibly [@miller2023].
2. **Rigorous SVD definition of $C$:** Given a linear operator $\mathbf{D}$ mapping input basis modes $\mathbf{a}$ to output basis modes $\mathbf{b} = \mathbf{D}\mathbf{a}$ (under the $e^{+j\omega t}$ convention), divide the input and output regions with a cut $S$ into left ($L$) and right ($R$) halves:
   $$
   \begin{bmatrix} \mathbf{b}_L \\ \mathbf{b}_R \end{bmatrix} = \begin{bmatrix} \mathbf{D}_{LL} & \mathbf{D}_{LR} \\ \mathbf{D}_{RL} & \mathbf{D}_{RR} \end{bmatrix} \begin{bmatrix} \mathbf{a}_L \\ \mathbf{a}_R \end{bmatrix}
   $$
   The exact number of independent channels required to travel from $R \to L$ is the effective numerical rank (number of singular values above the desired accuracy threshold) of $\mathbf{D}_{LR}$; likewise, $L \to R$ is set by $\operatorname{rank}(\mathbf{D}_{RL})$. For a lossless bidirectional transverse cut, $C(S)$ aggregates the required crossing channels across all valid dividing cuts [@miller2023].
3. **Mode-counting capacity of the transverse cut:** Inside a slab of thickness $t$ and maximum refractive index $n_{\max}$, waves propagating across a vertical cut $S$ (along $z \in [0, t]$) at internal angles up to $\theta$ from the $z$-axis (or $\pm\theta$ relative to the normal) span longitudinal wavenumbers $k_z \in [n_{\max} k_0 \cos\theta,\, n_{\max} k_0]$, giving $\Delta k_z = n_{\max} k_0 (1 - \cos\theta)$. Standing-wave quantization across $t$ ($k_{z,m} = m\pi/t$) admits at most:
   $$
   M_{\text{1D}}(t) = \frac{t\,\Delta k_z}{\pi} = \frac{2\,t\,n_{\max}\,(1 - \cos\theta)}{\lambda_0}
   $$
   orthogonal spatial modes per polarization crossing cut $S$ (and analogously $M_{\text{2D}} = A\,[2 n_{\max}(1-\cos\theta)/\lambda_0]^2$ for a 2D cut area $A$). Requiring $M \ge C_{\max}$ immediately yields Miller's bound above!
4. **Exact check for a free-space slab & spaceplate:** Consider a 1D slab replacing free-space propagation distance $d_{\text{eff}}$ over external angles $\pm\theta_0$ ($\mathrm{NA} = \sin\theta_0$). Each plane wave at angle $\theta'$ shifts transversely by $\Delta x(\theta') = d_{\text{eff}}\tan\theta'$. Integrating over the phase-space area crossing cut $x = 0$ gives the exact ONL count:
   $$
   C_+ = \frac{1}{2\pi}\int_{-k_0\sin\theta_0}^{+k_0\sin\theta_0} d_{\text{eff}}\tan|\theta'(k_x)|\,dk_x = \frac{2\,d_{\text{eff}}}{\lambda_0}\int_0^{\theta_0}\sin\theta'\,d\theta' = \frac{2\,d_{\text{eff}}\,(1 - \cos\theta_0)}{\lambda_0}
   $$
   Equating $M_{\text{1D}}(t) \ge C_+$ yields $t_{\min} = d_{\text{eff}}\frac{1-\cos\theta_0}{n_{\max}(1-\cos\theta)}$, which **reduces to exact equality $t_{\min} = d_{\text{eff}}$ in free space** ($n_{\max}=1, \theta=\theta_0$)! Thus no passive, linear, transparent structure can compress free space indefinitely at finite $\mathrm{NA}$ [@miller2023; @shastri2022].

> [!IMPORTANT] Why a Single Zero-Thickness Metasurface Cannot Replace a Camera Stack or Matrix Processor
> A strictly local metasurface ($t \ll \lambda_0$, $C_{\max} = 0$) performs point-by-point multiplication $\mathbf{b}(x) = t(x)\mathbf{a}(x)$, a **diagonal** matrix $\mathbf{D}$. It can bend a wavefront locally (phase gradient) or focus a single on-axis plane wave onto one spot via *subsequent* free-space propagation—the air gap supplies the required thickness! Trying to absorb the air gap, wide-FOV aberration correction, or a dense $N\times N$ analog matrix multiplier into a single $t < \lambda_0/2$ sheet violates L08 regardless of inverse-design power [@miller2023; @shastri2023].

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical Optical / RF Value |
| :--- | :--- | :--- | :--- |
| $t_{\min}$ | Minimum required device thickness (normal to planes) | $\text{m}$ | $5\text{–}100\text{ }\mu\text{m}$ (optical), $1\text{–}20\text{ cm}$ (RF) |
| $C_{\max}$ | Maximum overlapping nonlocality (ONL) channel count | dimensionless | $0$ (local), $1$ (fiber), $10\text{–}10^5$ (imager/ONN) |
| $\mathbf{D}$ | Linear input-to-output device operator matrix | problem-dep. | $\mathbf{b} = \mathbf{D}\mathbf{a}$ ($N\times N$ kernel) |
| $\lambda_0$ | Free-space operating wavelength ($c_0 / f_0$) | $\text{m}$ | $550\text{ nm}$ (vis), $1.55\text{ }\mu\text{m}$ (NIR), $10.7\text{ mm}$ (28 GHz) |
| $n_{\max}$ | Maximum refractive index of transparent medium inside device | dimensionless | $1.50$ (glass), $2.55$ ($\text{TiO}_2$), $3.48$ (Si) |
| $\theta$ | Maximum allowed internal ray angle from normal | $\text{rad}$ (deg) | $15^\circ\text{–}90^\circ$ ($90^\circ$ = absolute bound) |
| $l_{\text{cut}},\, A$ | Projected cut length & cross-sectional cut area (2D) | $\text{m},\; \text{m}^2$ | $l_{\text{cut}} \sim \text{mm}$ (optical), $\text{cm–m}$ (RF) |
| $\mathrm{NA} = \sin\theta_0$ | External numerical aperture in air ($n_b = 1$) | dimensionless | $0.10\text{–}0.86$ |
| $\mathcal{R} = d_{\text{eff}}/t$ | Spaceplate compression ratio relative to air gap | dimensionless | $1$ (air), $4.9$ (multilayer [@reshef2021]), $144$ (narrow-NA PhC [@guo2020]) |

## Regime of Validity & Related Bounds

- **Lossless, transparent, linear, single-frequency assumption:** L08 governs linear, time-invariant, non-absorbing, continuous-wave wave processors carrying independent modes through transparent dielectrics ($n_{\max} \in \mathbb{R}$). *Subwavelength plasmonic/evanescent coupling* can exceed $\lambda_{\text{eff}}/2$ mode density in principle, but suffers exponential decay and severe ohmic loss over lateral distances exceeding a few $\lambda_0$ (see [[C56|SSPPs]] and [[L13]]).
- **Complementarity with [[L07|Delay–Bandwidth–Aperture Limit]]:** L07 bounds *temporal dispersion* (how thick $H$ must be to store group delay $\Delta T_{\max}$ across bandwidth $\Delta\omega$ even for a *single* on-axis focusing channel). L08 bounds *spatial cross-coupling* even at a **single monochromatic frequency**! For broadband **spaceplates**, Shastri et al. [@shastri2022] prove a competing time-bandwidth-product ceiling that tightens far beyond L08 whenever high $\mathcal{R}$ and wide $\mathrm{FBW}$ are demanded simultaneously.
- **Connection to [[C54|Nonlocal Metasurfaces]] & [[C57|Leaky-Wave Antennas]]:** Guided-mode resonances, [[C55|quasi-BICs]], and [[C58|surface waves]] are precisely the physical mechanisms used to launch fields sideways inside a thin slab so that rays propagate near $\theta \approx 90^\circ$—approaching the horizontal asymptote of L08 [@overvig2022; @shastri2023; @silva2014]. However, high-$Q$ guided modes trade thickness directly for narrow bandwidth and angular tolerance.
- **Connection to [[L14|EIT Spatial DoF & Rayleigh Distance]]:** The total number of spatial degrees of freedom $N_{\text{DoF}}$ linking two apertures in free space bounds the maximum useful rank of $\mathbf{D}$ and therefore sets the upper ceiling on $C_{\max}$ for free-space MIMO and [[C71|SIM]] processors.
- **Sparse & structured kernels:** A sparse matrix $\mathbf{D}$ with *random* long-range connections still exhibits $C_{\max} = \mathcal{O}(N)$. Only **locally banded (short-range)** kernels reduce $C_{\max}$ scaling (to $\mathcal{O}(\sqrt{N})$ in 2D), enabling thinner optical neural networks at modest accuracy trade-off.

## Quantitative Engineering Audit Table

| Optical / RF Architecture | Key Parameters ($\lambda_0,\; n_{\max},\; \mathrm{NA}$ or $N$) | ONL Count $C_{\max}$ | L08 Floor $t_{\min}$ ($\theta=90^\circ$) | Practical Implication |
| :--- | :--- | :--- | :--- | :--- |
| **Pure phase mask / Fresnel lens** | Single surface, local $\mathbf{D}$ diagonal | $0$ | $0$ (set by phase depth / [[L07]]) | Air gap behind lens supplies all ONL |
| **Tapped single-mode waveguide** | 1 guided mode, arbitrary tap span | $1$ | $\lambda_0/(2n_{\max})$ | Large ordinary nonlocality, minimal thickness |
| **1D dense $N=16$ optical processor** | $1550\text{ nm}$, Si ($3.48$), $C_{\text{cut}} = N/2$ | $8$ | $1.78\text{ }\mu\text{m}$ ($1.15\lambda_0$) | $13.3\text{ }\mu\text{m}$ if capped at $\theta \le 30^\circ$ |
| **1D dense $N=64$ optical processor** | $1550\text{ nm}$, Si ($3.48$), $C_{\text{cut}} = N/2$ | $32$ | $7.13\text{ }\mu\text{m}$ ($4.60\lambda_0$) | $53.2\text{ }\mu\text{m}$ if $\theta \le 30^\circ$ ($7.46\times$ penalty!) |
| **1D dense $N=128$ optical processor** | $1550\text{ nm}$, Si ($3.48$), $C_{\text{cut}} = N/2$ | $64$ | $14.3\text{ }\mu\text{m}$ ($9.20\lambda_0$) | Requires thick waveguide slab or cascaded layers |
| **Multilayer spaceplate [@reshef2021]** | $1550\text{ nm}$, Si/SiO$_2$ ($3.48$), $d_{\text{eff}}=50\text{ }\mu\text{m}$, $\mathrm{NA}=0.26$ | $2.22$ | $0.49\text{ }\mu\text{m}$ ($\mathcal{R}_{\max}=101$) | Actual $d \approx 10\text{ }\mu\text{m}$ ($\mathcal{R}=4.9\text{–}5.2$, $30\text{ nm}$ BW) |
| **4 mm smartphone spaceplate (vis)** | $550\text{ nm}$, $\text{TiO}_2$ ($2.55$), $\mathrm{NA}=0.25$ | $462$ | **$49.8\text{ }\mu\text{m}$** ($\mathcal{R}_{\max}=80.3$) | Glass ($n=1.50$): $84.7\text{ }\mu\text{m}$; bandwidth further tightens [@shastri2022] |
| **High-NA camera spaceplate** | $550\text{ nm}$, Si ($3.48$, NIR), $\mathrm{NA}=0.60$ | $1.45\times 10^3$ ($d_{\text{eff}}=2\text{ mm}$) | $115\text{ }\mu\text{m}$ ($\mathcal{R}_{\max}=17.4$) | High NA crushes maximum compression sharply |
| **2D $64\times 64$ dense RF SIM (28 GHz)** | $10.71\text{ mm}$, air ($1.0$), $l_{\text{cut}}=34.3\text{ cm}$ | $2{,}048$ | **$171.2\text{ mm}$** ($16.0\lambda_0$) | Explains why [[C71|SIM]] requires multi-layer spaced stacks [@an2023] |

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Satisfies or Relaxes L08 | Secondary Trade-Off / Limit |
| :--- | :--- | :--- |
| **Cascaded multi-layer metasurfaces / [[C71|SIM]]** | Separates ultrathin local phase sheets by air/dielectric spacers so total stack height $t_{\text{tot}} \ge t_{\min}$ supplies the sideways propagation room [@an2023] | Interlayer alignment tolerance, cumulative dielectric/PIN losses, and multiple reflections |
| **Guided-mode / [[C55|q-BIC]] nonlocal slabs** | Forces light to travel laterally at $\theta \approx 90^\circ$ inside a slab (maximizing $1-\cos\theta \to 1$) to approach $t_{\min} \sim C_{\max}\lambda_{\text{eff}}/2$ [@guo2020; @shastri2023] | Narrow spectral bandwidth (TBP bound [@shastri2022]) and high fabrication sensitivity |
| **Higher refractive-index medium ($n_{\max}$)** | Shrinks $\lambda_{\text{eff}} = \lambda_0/n_{\max}$ linearly (1D) or quadratically (2D) | Limited transparent materials in visible/NIR; stronger Fresnel reflections ([[L02]]) |
| **Local-sparse operator approximations** | Replaces dense $\mathbf{D}$ with locally banded/convolutional kernels, lowering $C_{\max}$ scaling from $\mathcal{O}(N)$ to $\mathcal{O}(\sqrt{N})$ | Cannot execute exact global transforms (e.g., arbitrary DFT); slight ML accuracy drop |
| **Dual-polarization / multi-wavelength multiplexing** | Doubles channel density per cut with orthogonal polarizations (or multiplies by $N_\lambda$ colors) | Requires polarization-independent optics or WDM hardware overhead |
| **Digital post-processing (computational imaging)** | Offloads cross-channel mixing (e.g., deconvolution) to electronic silicon after the sensor | Adds latency, ADC/DSP power, and noise amplification at low-MTF spatial frequencies |

## Worked Numerical Example

**Problem:** (a) A smartphone optics startup proposes replacing the $d_{\text{eff}} = 4.0\text{ mm}$ air gap behind a visible ($\lambda_0 = 550\text{ nm}$, $\mathrm{NA} = 0.25$) lens with a single $1\text{ }\mu\text{m}$-thick $\text{TiO}_2$ ($n_{\max} = 2.55$) nonlocal spaceplate ($\mathcal{R} = 4000$). Audit this claim using L08. (b) An integrated-photonics team designs a lossless single-polarization 1D optical matrix processor with $N = 64$ densely coupled ports at $\lambda_0 = 1550\text{ nm}$ in silicon ($n_{\max} = 3.48$). Find $t_{\min}$ if internal ray angles reach $\theta = 90^\circ$ versus paraxial $\theta = 30^\circ$. (c) Verify the minimum longitudinal depth of a 28 GHz ($\lambda_0 = 10.71\text{ mm}$) air-spaced 2D **[[C71|Stacked Intelligent Metasurface (SIM)]]** ($l_{\text{cut}} = 34.3\text{ cm}$) implementing a dense $64\times 64$ cross-aperture linear operator ($C_{\max} = 2048$, single polarization).

**Solution:**
1. **Visible smartphone spaceplate audit ($d_{\text{eff}} = 4.0\text{ mm},\; \mathrm{NA} = 0.25,\; n_{\max} = 2.55$):**
   First compute the angular factor $1 - \cos\theta_0 = 1 - \sqrt{1 - 0.25^2} = 1 - 0.96825 = 0.03175$, yielding the required 1D ONL count:
   $$
   C_+ = \frac{2\,(4.0 \times 10^{-3}\text{ m})(0.03175)}{550 \times 10^{-9}\text{ m}} = \mathbf{461.9 \text{ channels}}
   $$
   Even at the ultimate grazing limit ($\theta = 90^\circ$, $1 - \cos\theta = 1$):
   $$
   t_{\min,\text{1D}} = \frac{461.9 \times 550\text{ nm}}{2 \times 2.55} = \mathbf{49.8\text{ }\mu\text{m}} \quad \Longrightarrow \quad \mathcal{R}_{\max} = \frac{4000\text{ }\mu\text{m}}{49.8\text{ }\mu\text{m}} = \mathbf{80.3}
   $$
   (In fused silica/glass, $n_{\max} = 1.50$, $t_{\min} = 84.7\text{ }\mu\text{m}$ and $\mathcal{R}_{\max} = 47.2$.) The claimed $1\text{ }\mu\text{m}$ ($\mathcal{R} = 4000$) broadband spaceplate violates L08 by **$50\times$** even before applying the tighter Shastri–Monticone bandwidth bound [@shastri2022]—it is physically impossible!
2. **1D $N = 64$ silicon optical processor ($\lambda_0 = 1550\text{ nm},\; n_{\max} = 3.48,\; C_{\max} = N/2 = 32$):**
   - Unrestricted angles ($\theta = 90^\circ$):
     $$
     t_{\min}(90^\circ) = 32 \times \frac{1.55\text{ }\mu\text{m}}{2 \times 3.48 \times 1.0} = \mathbf{7.13\text{ }\mu\text{m}} = 4.60\,\lambda_0
     $$
   - Paraxial ray constraint ($\theta = 30^\circ$, $1 - \cos 30^\circ = 0.13397$):
     $$
     t_{\min}(30^\circ) = \frac{7.13\text{ }\mu\text{m}}{0.13397} = \mathbf{53.2\text{ }\mu\text{m}} = 34.3\,\lambda_0
     $$
   Restricting internal propagation angles from $90^\circ$ to $30^\circ$ inflates the minimum required thickness by **$7.46\times$**.
3. **2D 28 GHz air-spaced SIM ($C_{\max} = 2048,\; l_{\text{cut}} = 0.343\text{ m},\; \lambda_0 = 0.01071\text{ m},\; n_{\max} = 1.0$):**
   $$
   t_{\min,\text{2D}} = \frac{2048}{0.343\text{ m}}\left(\frac{0.01071\text{ m}}{2 \times 1.0}\right)^2 = \mathbf{0.171\text{ m} = 17.1\text{ cm}} \approx 16.0\,\lambda_0
   $$
   Thus a wave-domain 6G beamformer performing a dense multi-user linear transform must be a **volumetric multi-layer stack** spanning $\gtrsim 17\text{ cm}$—consistent with cascaded [[C71|SIM]] architectures [@an2023]—never a single flat PCB!

## Paper-Review Red Flags

1. **"Ultra-thin $t < \lambda_0$ single-layer metasurface performing full-aperture image differentiation, space compression, or matrix multiplication":** Immediately evaluate $C_{\max}$ from the target operator $\mathbf{D}$. Remember that *total system thickness* must include any air gap, glass substrate, or waveguide spacer where lateral spreading actually takes place!
2. **Omitting $\mathrm{NA}$ or spectral bandwidth when reporting a spaceplate compression ratio $\mathcal{R}$:** A narrow-band PhC slab can legitimately hit $\mathcal{R} > 100$ at $\mathrm{NA} \lesssim 0.1$ [@guo2020], but claiming $\mathcal{R} > 100$ at smartphone $\mathrm{NA} = 0.25\text{–}0.50$ violates L08 (and $\mathcal{R} > 5$ across the visible band violates the TBP bound [@shastri2022]).
3. **Counting only the patterned film thickness while hiding a $500\text{ }\mu\text{m}$ glass substrate or $2\text{ mm}$ relay distance:** A $300\text{ nm}$ nonlocal layer sitting on a thick substrate uses the substrate's thickness as its propagation volume; reviewers must always audit the *full input-to-output* thickness $t_{\text{tot}}$.
4. **Confusing single-angle/single-point demonstrations with overlapping multi-channel imaging:** Demonstrating edge detection or equation solving on *one* Gaussian beam spot requires far smaller $C_{\max}$ than processing a megapixel full-FOV scene.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-25 | Expanded to complete flagship limit article with Miller (2023) 1D/2D overlapping nonlocality bounds, spaceplate compression ratio ceiling, SVD proof sketch, custom two-panel SVG schematic & log-log plot, SI symbol table, optical/RF quantitative audit table, workarounds, worked numerical examples (smartphone spaceplate, $N=64$ Si processor, 28 GHz SIM), and paper-review red flags. |
