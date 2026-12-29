---
id: 'C27'
type: 'concept'
slug: 'detour-phase-amplitude-phase-multiplexing'
title: 'Detour Phase & Amplitude-Phase Multiplexing'
short_title: 'Detour Phase & Amplitude-Phase Multiplexing'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Advanced'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Encodes independent complex amplitude A and phase Φ simultaneously—classically via laterally shifted binary grating slits (detour phase ΔΦ = 2πmΔx/Λ) and in modern dielectric metasurfaces via form-birefringent retardance plus PB rotation—for speckle-free holography and structured light.'
core_equation: '\Delta\Phi_m = \frac{2\pi m\,\Delta x}{\Lambda}, \qquad c_m = \frac{w}{\Lambda}\operatorname{sinc}\!\left(\frac{m w}{\Lambda}\right)e^{+j 2\pi m \Delta x / \Lambda}'
prerequisites: ['C04', 'C05', 'C23', 'C25']
related_concepts: ['C17', 'C24', 'C26', 'C31', 'C33', 'C34']
related_limits: ['L04', 'L05', 'L07', 'L08']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['kuznetsov2024', 'brown1966', 'lee1979', 'huang2018holo', 'overvig2019', 'yu2011', 'bomzon2002', 'aieta2012', 'chen2020natrev']
aliases: ['Detour Phase', 'Brown-Lohmann Hologram', 'Complex-Amplitude Metasurface', 'Amplitude-Phase Multiplexing', 'Lee Binary Hologram']
---

## Lead Definition

**Detour phase and amplitude-phase multiplexing** are wavefront-encoding techniques that modulate both the **local field amplitude $A(x,y)$ and phase $\Phi(x,y)$ independently** across a planar aperture—replacing iterative phase-only Gerchberg–Saxton approximations with exact, speckle-free complex-field synthesis for computer-generated holography (CGH), mode conversion, and structured beams [@kuznetsov2024; @huang2018holo; @overvig2019]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

In classical **detour-phase encoding** (invented by Brown & Lohmann in 1966 [@brown1966] and generalized by Lee [@lee1979]), a strictly **binary** mask ($t \in \{0, 1\}$) encodes phase simply by **shifting each grating aperture laterally by $\Delta x$ within its period $\Lambda$** ($\Delta\Phi_m = 2\pi m\,\Delta x/\Lambda$) while independently controlling amplitude via the **open slit width $w$**. Modern dielectric metasurfaces preserve this exact two-parameter orthogonality while eliminating the $\sim 90\%$ energy loss of opaque masks—most prominently by combining **form-birefringent retardance $\delta$** (amplitude) with **[[C25|Pancharatnam–Berry (PB) rotation $\alpha$]]** (phase) [@overvig2019; @kuznetsov2024].

## Physical Intuition & Mechanism

Why does shifting a tiny hole sideways create a phase shift with **zero refractive-index delay**?

- **Geometric path detour:** Consider a periodic grating of macro-period $\Lambda$ illuminated at normal incidence and observed in the $m$-th diffracted order ($\sin\theta_m = m\lambda_0/\Lambda$, [[C17]]). Moving one slit forward by $+\Delta x$ along the diffraction direction shortens its optical path to the distant $+\theta_m$ observation plane by $\Delta s = \Delta x\sin\theta_m$. Because the phase advance is $k_0\Delta s = (2\pi/\lambda_0)\cdot \Delta x\,(m\lambda_0/\Lambda) = 2\pi m\,\Delta x/\Lambda$, the wavelength **$\lambda_0$ cancels identically**! Detour phase is therefore **strictly dispersionless at any fixed diffraction order $m$** (though the diffraction *angle* $\theta_m$ still disperses with $\lambda_0$ per [[L07]])!
- **Independent amplitude channel:** Widening or narrowing that same slit (without moving its center!) scales the diffracted Fourier coefficient monotonically via $\sin(\pi m w/\Lambda)$, leaving the phase center $\Delta x$ completely untouched. Thus complex amplitude $A e^{j\Phi}$ decouples into two orthogonal fabrication coordinates $(w, \Delta x)$ requiring **no gray-tone exposure and no resonant thickness tuning** [@brown1966; @lee1979].
- **Why metasurfaces upgrade from binary slits to dielectric birefringence:** An opaque binary mask blocks half the incident power (or more) and dumps most remaining energy into the unwanted zero-order DC beam ($m=0$) and twin conjugate order ($m=-1$), capping the $m=+1$ signal at **$1/\pi^2 = 10.13\%$**. Replacing opaque slits with **lossless dielectric nanofins** of tunable retardance $\delta$ and rotation $\alpha$ routes *all* signal photons straight into the $m=0$ cross-polarized beam with **$100\%$ peak efficiency** (where $A = 1$) and dumps only the excess $(1 - A^2)$ cleanly into the orthogonal polarization filter [@overvig2019; @huang2018holo].

![Two-panel schematic and exact diffraction efficiency chart for Detour Phase & Amplitude-Phase Multiplexing (C27). Left: four-period binary detour-phase grating showing opaque bars, transmitting apertures with varying widths w₁…w₄ and lateral shifts Δx₁…Δx₄ within macro-period Λ, diffracting normal-incidence light into signal order m = +1 (θ₊₁), unwanted DC order m = 0, and twin conjugate m = −1, with the exact complex Fourier law c_m = (w/Λ) sinc(m w/Λ) exp(+j 2π m Δx/Λ). Right: exact binary detour-phase Fourier power η_m = |c_m|² versus aperture duty cycle w/Λ showing m = ±1 peaking at 1/π² = 10.13% at w/Λ = 0.5, the worked pixel A = 0.707 at w/Λ = 0.25 (5.06%), m = 0 DC leakage (w/Λ)², and m = ±2 (2.53%), contrasted with binary phase (±1: 40.5%) and Overvig birefringent + PB encoding (up to 100%).](diagrams/c27-detour-phase-amplitude-phase-multiplexing.svg)

## Mathematical Formulation

### 1. Exact Fraunhofer Fourier Derivation of Detour Phase ($e^{+j\omega t}$)

Consider a 1D binary amplitude mask $t(x) \in \{0, 1\}$ partitioned into grating cells of pitch $\Lambda$ centered at $x_n = n\Lambda$. Cell $n$ contains a single rectangular opening of width $w_n \in [0, \Lambda]$ centered at $x_n + \Delta x_n$ ($\Delta x_n \in [-\Lambda/2, +\Lambda/2)$). Under normal-incidence illumination $e^{+j\omega t - j k_0 z}$, a wave diffracted into order $m$ at angle $\sin\theta_m = m\lambda_0/\Lambda$ carries a spatial phase kernel $e^{+j k_0 x \sin\theta_m} = e^{+j 2\pi m x/\Lambda}$ (under $e^{+j\omega t}$, positive $x$ arrives *earlier* along $+\theta_m$, advancing phase):

$$
c_m^{(n)} \;=\; \frac{1}{\Lambda}\int_{n\Lambda + \Delta x_n - w_n/2}^{n\Lambda + \Delta x_n + w_n/2} e^{+j 2\pi m x / \Lambda}\,dx
\;=\; \frac{\sin(\pi m w_n/\Lambda)}{\pi m}\,e^{+j 2\pi m \Delta x_n / \Lambda}
\;=\; \frac{w_n}{\Lambda}\operatorname{sinc}\!\left(\frac{m w_n}{\Lambda}\right)e^{+j 2\pi m \Delta x_n / \Lambda}
$$

where $\operatorname{sinc}(u) \equiv \sin(\pi u)/(\pi u)$ and $e^{+j 2\pi m n} = 1$. For the fundamental **$m = +1$ signal order** (target normalized complex value $\tilde{E}_n = A_n e^{j\Phi_n}$ with $A_n \in [0, 1]$ and $\Phi_n \in [-\pi, \pi)$), the exact closed-form inverse encoding map is:

$$
\frac{w_n}{\Lambda} \;=\; \frac{1}{\pi}\arcsin(A_n) \;\in\; \left[0,\;\tfrac{1}{2}\right], \qquad
\frac{\Delta x_n}{\Lambda} \;=\; \frac{\Phi_n}{2\pi} \;\in\; \left[-\tfrac{1}{2},\;+\tfrac{1}{2}\right)
$$

Check the efficiency bounds across classical encoding families:
- **Binary amplitude detour phase ($t \in \{0, 1\}$):** $|c_{+1}|_{\max} = 1/\pi \implies \eta_{+1,\max} = \mathbf{1/\pi^2 \approx 10.13\%}$ (achieved at $w = \Lambda/2$, where $m=0$ carries $25.0\%$, $m=-1$ carries $10.13\%$, $m=\pm 2$ vanish, and $50\%$ is absorbed/reflected!).
- **Binary phase detour hologram ($t \in \{-1, +1\}$, e.g., 1-bit PCB/metasurface):** Doubling the modulation contrast doubles $c_{+1} = \frac{2}{\pi}\sin(\pi w/\Lambda)\,e^{+j2\pi\Delta x/\Lambda}$, raising peak efficiency $4\times$ to **$\eta_{+1,\max} = 4/\pi^2 \approx 40.53\%$** (still symmetric with $m=-1$!).

### 2. Modern Metasurface Amplitude-Phase Multiplexing Architectures

Beyond binary detour-phase masks, metasurface holography implements complex modulation $A_n e^{j\Phi_n}$ through two high-efficiency sub-wavelength mechanisms (avoiding off-axis spatial-bandwidth penalties) [@kuznetsov2024; @huang2018holo]:

1. **Form-Birefringent + PB Geometric Phase (Overvig *et al.* [@overvig2019]):** From the Jones-matrix result in [[C25]] ([[C34]]), a lossless birefringent nanofin with eigen-axis retardance $\delta_n = \phi_u - \phi_v$ rotated by $\alpha_n$ transforms circularly polarized light as:
   $$
   \mathbf{T}(\alpha_n)\,\mathbf{e}_{\pm} \;=\; \cos\!\left(\frac{\delta_n}{2}\right)e^{j\bar{\phi}}\,\mathbf{e}_{\pm} \;+\; j\sin\!\left(\frac{\delta_n}{2}\right)e^{j(\bar{\phi} \pm 2\alpha_n)}\,\mathbf{e}_{\mp}
   $$
   Filtering the cross-polarized output $\mathbf{e}_\mp$ encodes **amplitude $A_n = |\sin(\delta_n/2)| \in [0, 1]$** via retardance $\delta_n$ and **phase $\Phi_n = \bar{\phi} \pm 2\alpha_n \in [0, 2\pi)$** via orientation $\alpha_n$ (compensating propagation phase $\bar{\phi} = (\phi_u+\phi_v)/2$ so $\Phi_n$ decouples cleanly from $\delta_n$!). Peak efficiency reaches **$100\%$** (practically $80\text{–}90\%$ in $\text{TiO}_2$/$\text{Si}$ [@overvig2019; @kuznetsov2024]).
2. **Interferometric Dual-Element Supercell (X-shaped / dimer PB superposition):** Placing two unit-amplitude phase shifters ($\phi_{1,n}, \phi_{2,n}$) inside one sub-wavelength pixel produces their phasor sum:
   $$
   E_n \;=\; \frac{1}{2}\!\left(e^{j\phi_{1,n}} + e^{j\phi_{2,n}}\right) \;=\; \cos\!\left(\frac{\phi_{1,n} - \phi_{2,n}}{2}\right) e^{j(\phi_{1,n} + \phi_{2,n})/2}
   $$
   mapping mean phase to $\Phi_n$ and half-difference to $A_n \in [0, 1]$!

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\Lambda$ | Grating macro-period | $\text{m}$ | Sets diffraction angle $\sin\theta_m = m\lambda_0/\Lambda$ |
| $\Delta x_n$ | Lateral aperture offset | $\text{m}$ | Encodes detour phase $\Delta\Phi_m = 2\pi m\,\Delta x_n/\Lambda$ |
| $w_n$ | Open slit / aperture width | $\text{m}$ | Controls amplitude $A_n = \sin(\pi m w_n/\Lambda)$ ($m=1$) |
| $c_m$ | Complex $m$-th Fourier amplitude | $1$ | Satisfies Parseval $\sum_m |c_m|^2 = w_n/\Lambda$ (binary mask) |
| $\delta_n, \alpha_n$ | Retardance & rotation angle | $\text{rad}$ | Overvig decoupling: $A_n = \sin(\delta_n/2)$, $\Phi_n = \pm 2\alpha_n$ |

## Regime of Validity & Physical Limits

- **Space-bandwidth & grating-lobe separation ([[L04]]):** Detour phase *requires* operating at an off-axis diffraction order $m \neq 0$ with $\Lambda > \lambda_0$ so that $m = +1$ separates cleanly from $m = 0$ (DC noise) and $m = -1$ (conjugate twin image). However, making $\Lambda \gg \lambda_0$ shrinks the angular field of view and packs unwanted $|m| \ge 2$ orders inside the visible cone ([[L04]]) [@huang2018holo; @brown1966].
- **Local-power-conservation & zero-loss ceiling ([[L05]]):** Modulating $|E(x,y)| < 1$ passively *must* redirect or dissipate the unused fraction $1 - A(x,y)^2$! Binary detour masks dump it into $m = 0$/blocked copper; Overvig cells dump it into the filtered co-polarized channel; passive amplitude-phase holograms therefore obey $\eta_{\text{tot}} \le \langle |A(x,y)|^2 \rangle \le 1$ unless power is spatially redistributed via nonlocal surface waves ([[C30]])!
- **Angular dispersion of the readout angle ([[L07]]):** Although $\Delta\Phi_m = 2\pi m \Delta x/\Lambda$ is wavelength-independent, $\theta_m(\lambda_0) = \arcsin(m\lambda_0/\Lambda)$ tilts linearly with wavelength—creating lateral chromatic smear in broadband illumination unless compensated per [[L07]] [@chen2020natrev].
- **Minimum thickness & polarization overhead ([[L08]]):** High-efficiency dielectric birefringent nanopillars require aspect-ratio height $H \sim \lambda_0/(2\Delta n)$ ([[C26]], [[L08]]) to sweep retardance $\delta$ from $0$ to $\pi$, plus a circular polarizer/analyzer to reject the co-polarized channel [@overvig2019].

## Design Guidelines & Engineering Trade-offs

| Complex-Amplitude Encoding | Fabrication Layers | Peak Eff. ($\eta_{+1}$ or $\eta_{\text{sig}}$) | Zero-Order / Twin Noise | Best Application |
| :--- | :---: | :---: | :---: | :--- |
| **Binary amp. detour (Brown–Lohmann)** [@brown1966] | 1 binary mask | **$10.13\%$** ($1/\pi^2$) | High ($m=0$: $25\%$, $m=-1$: $10.1\%$) | Low-cost litho, UV/EUV/X-ray amplitude masks |
| **Binary phase detour ($\pm 1$)** [@lee1979] | 1 etched/PCB layer | **$40.53\%$** ($4/\pi^2$) | Moderate ($m=-1$ twin $= 40.5\%$) | 1-bit RIS/microwave holograms, DUV optics |
| **Dual-atom interferometric (PB dimers)** | 1 metal / diel. layer | $25\text{–}60\%$ | Low (co-pol/diffracted) | Broadband plasmonic / mid-IR holograms |
| **Form-birefringence + PB (Overvig)** [@overvig2019] | 1 tall diel. pillar layer | **$80\text{–}95\%$** (peak $100\%$) | Very low (filtered by analyzer!) | High-fidelity visible/NIR 3D holography [@kuznetsov2024] |

## Worked Example: Encoding Complex Pixel $A e^{j\Phi} = 0.707\,e^{+j 120^\circ}$ at $\lambda_0 = 633\;\text{nm}$

Design a detour-phase grating pixel of macro-period $\Lambda = 1600\;\text{nm}$ operating at HeNe wavelength $\lambda_0 = 633\;\text{nm}$ to realize normalized complex amplitude $A_{\text{norm}} = 0.707 \approx 1/\sqrt{2}$ and phase $\Phi = +120^\circ$ in order $m = +1$:

1. **Diffraction angles ([[C17]], [[L04]]):**
   $$\theta_{+1} = \arcsin\!\left(\frac{633}{1600}\right) = \mathbf{23.30^\circ}, \qquad \theta_{+2} = \arcsin\!\left(\frac{1266}{1600}\right) = \mathbf{52.30^\circ}$$
   Orders $|m| \ge 3$ satisfy $3(633)/1600 = 1.187 > 1$ (evanescent!).
2. **Binary detour-phase slit geometry ($w, \Delta x$):**
   $$\frac{w}{\Lambda} = \frac{1}{\pi}\arcsin(0.707) = \mathbf{0.250} \;\implies\; w = \mathbf{400.0\;\text{nm}}$$
   $$\frac{\Delta x}{\Lambda} = \frac{120^\circ}{360^\circ} = \mathbf{0.3333} \;\implies\; \Delta x = \mathbf{+533.3\;\text{nm}}$$
3. **Complete Fourier power budget:**
   - Signal order $m = +1$: $|c_{+1}|^2 = \frac{0.5}{\pi^2} = \mathbf{5.06\%}$ (half of the $10.13\%$ ceiling, matching $A_{\text{norm}}^2 = 0.50$!)
   - Twin conjugate $m = -1$: $\mathbf{5.06\%}$
   - Zero-order DC $m = 0$: $(0.250)^2 = \mathbf{6.25\%}$
   - Higher propagating orders $m = \pm 2$: $\mathbf{2.53\%}$ each
   - Total transmitted power: $w/\Lambda = \mathbf{25.00\%}$ (**$75.00\%$** blocked by the opaque mask!).
4. **Comparison with Overvig dielectric birefringence + PB [@overvig2019]:** To encode the exact same $A = 0.707$, $\Phi = +120^\circ$ (with $\bar{\phi} = 0$), choose retardance $\delta = 2\arcsin(0.707) = \mathbf{90.0^\circ}$ (quarter-wave pillar!) and orientation $\alpha = 120^\circ/2 = \mathbf{60.0^\circ}$: cross-polarized signal power jumps nearly **$10\times$** to **$50.0\%$** ($A^2 = 0.50$), with the remaining $50.0\%$ directed cleanly into the orthogonal co-polarized channel—zero blocked heat, zero twin image!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article deriving exact binary detour-phase Fraunhofer coefficients under $e^{+j\omega t}$, comparing Overvig birefringence+PB and dual-atom interferometric multiplexing, adding custom two-panel SVG schematic, verified citations (`kuznetsov2024`, `brown1966`, `lee1979`, `huang2018holo`, `overvig2019`, `yu2011`, `bomzon2002`, `aieta2012`, `chen2020natrev`), and 633 nm worked numerical example. |
