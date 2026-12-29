---
id: 'C71'
type: 'concept'
slug: 'stacked-intelligent-metasurfaces-sim-analog-wave-domain-computing'
title: 'Stacked Intelligent Metasurfaces (SIM) & Analog Wave-Domain Computing'
short_title: 'Stacked Intelligent Metasurfaces (SIM) &…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Advanced'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Cascades L programmable transmissive metasurface layers separated by free-space diffraction gaps to execute multi-user MIMO precoding, Fourier transforms, and diffractive neural-network inference directly in the EM wave domain at the speed of light.'
core_equation: '\mathbf{G}_{\text{SIM}} = \mathbf{\Phi}_L \mathbf{W}_{L-1} \mathbf{\Phi}_{L-1} \cdots \mathbf{W}_1 \mathbf{\Phi}_1, \qquad [\mathbf{W}_\ell]_{m,n} = \frac{A_e \cos\chi_{m,n}}{d_{m,n}}\!\left(\frac{1}{2\pi d_{m,n}} + \frac{j}{\lambda_0}\right)e^{-jk_0 d_{m,n}}'
prerequisites: ['C02', 'C22', 'C61', 'C66']
related_concepts: ['C54', 'C62', 'C65', 'C70', 'C81']
related_limits: ['L08', 'L09', 'L10', 'L13', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['an2023', 'li2022em', 'lin2018d2nn', 'silva2014', 'direnzo2020', 'liu2021']
aliases: ['Stacked Intelligent Metasurfaces', 'SIM', 'Diffractive Deep Neural Network', 'D2NN', 'Wave-Domain Computing', 'Analog MIMO Precoding']
---

## Lead Definition

**Stacked Intelligent Metasurfaces (SIM)**—the programmable RF/mmWave/THz counterpart to optical **Diffractive Deep Neural Networks ($D^2\text{NN}$)** [@lin2018d2nn]—cascade **$L$ closely spaced transmissive programmable metasurface layers** inside a compact enclosure so that electromagnetic waves propagating from layer to layer automatically execute **matrix–vector multiplication, multi-user MIMO SVD precoding, 2D Fourier transforms, and linear classification directly in the analog wave domain at the speed of light** [@an2023; @li2022em; @silva2014]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Whereas a single-layer RIS only multiplies an incident wavefront by a **diagonal** phase matrix $\mathbf{\Phi}_1$ (incapable of implementing arbitrary dense MIMO precoders or spatial-mode demultiplexers), interleaving $L \ge 3$ programmable phase layers with dense **Rayleigh–Sommerfeld inter-layer diffraction matrices $\mathbf{W}_\ell$** unlocks full universal linear-operator synthesis $\mathbf{G}_{\text{SIM}} = \mathbf{\Phi}_L\mathbf{W}_{L-1}\cdots\mathbf{W}_1\mathbf{\Phi}_1$ with sub-nanosecond latency and dramatically fewer baseband RF chains [@an2023; @lin2018d2nn]!

## Physical Intuition & Mechanism

Think of a SIM as an **all-electromagnetic neural network** whose "neurons" are sub-wavelength transmissive meta-atoms and whose "synaptic weights" are fixed free-space diffraction paths [@lin2018d2nn; @an2023]:

- **Layer-by-layer wave computation:** Each meta-atom $n$ on layer $\ell$ multiplies its local incident field by a programmable complex transmission coefficient $\phi_{\ell,n} = \tau_{\ell,n} e^{j\theta_{\ell,n}}$ (controlled via varactors or PIN diodes) and re-radiates a secondary Huygens spherical wave toward *every* meta-atom $m$ on layer $\ell + 1$.
- **Automatic wave-domain MIMO SVD precoding:** In a holographic MIMO base station [@an2023], feeding $S$ independent data streams directly into $S$ simple feed antennas behind a TX-SIM (and pairing with an RX-SIM at the receiver) trains the $L$ phase screens via gradient descent so that $\mathbf{G}_{\text{RX}}\,\mathbf{H}\,\mathbf{G}_{\text{TX}} \approx \mathbf{\Sigma}$ (diagonalizing the wireless channel $\mathbf{H} = \mathbf{U}\mathbf{\Sigma}\mathbf{V}^H$ *in mid-air* without digital baseband matrix multiplication!).
- **The inescapable depth vs. loss trade-off:** Every real transmissive metasurface layer suffers finite insertion loss ($0.8\text{–}2.5\;\text{dB}$ from substrate $\tan\delta$, diode $R_s$, and reflection mismatch). Stacking $L$ layers improves matrix-fitting accuracy monotonically—**but total transmitted power decays exponentially as $\eta_{\text{tot}} = \eta_{\text{layer}}^L$**, creating a sharp practical engineering sweet spot around **$L = 3\text{–}5$ layers**!

![Two-panel schematic and depth-vs-loss trade-off plot for Stacked Intelligent Metasurfaces (SIM) & Analog Wave-Domain Computing (C71). Left: four-layer cascaded transmissive SIM architecture (Φ₁…Φ₄ interleaved with Rayleigh–Sommerfeld diffraction matrices W₁…W₃ of spacing d_s) mapping feed streams s into precoded beams via G_SIM = Φ_L W_(L−1) … W₁ Φ₁ at speed c₀. Right: matrix expressivity (solid emerald) versus cumulative power efficiency η_layer^L at 1.5 dB/layer (solid crimson, hitting 25.1% / −6.0 dB at L = 4) and 0.8 dB/layer (dashed brass, 47.9% at L = 4) for a 28 GHz SIM (d_s = 1.5λ₀ = 16.1 mm, latency 0.161 ns at L = 4).](diagrams/c71-stacked-intelligent-metasurfaces-sim-analog-wave-domain-computing.svg)

## Mathematical Formulation

### 1. Cascaded Forward Operator & Rayleigh–Sommerfeld Inter-Layer Matrix ($e^{+j\omega t}$)

Let a SIM comprise $L$ parallel planar transmissive layers, each containing $M$ sub-wavelength meta-atoms of area $A_e$, separated by axial distance $d_s$. Denote the diagonal transmission matrix of layer $\ell \in \{1,\dots,L\}$ by $\mathbf{\Phi}_\ell = \operatorname{diag}(\tau_{\ell,1}e^{j\theta_{\ell,1}}, \dots, \tau_{\ell,M}e^{j\theta_{\ell,M}}) \in \mathbb{C}^{M\times M}$. Under $e^{+j\omega t}$ (retarded spherical wave $e^{-j k_0 d_{m,n}}/d_{m,n}$), the Rayleigh–Sommerfeld diffraction matrix $\mathbf{W}_\ell \in \mathbb{C}^{M\times M}$ propagating fields from meta-atom $n$ on layer $\ell$ to meta-atom $m$ on layer $\ell+1$ (distance $d_{m,n}$, obliquity angle $\chi_{m,n}$) is [@an2023; @lin2018d2nn]:

$$
[\mathbf{W}_\ell]_{m,n} \;=\; \frac{A_e \cos\chi_{m,n}}{d_{m,n}}\left(\frac{1}{2\pi d_{m,n}} + \frac{j}{\lambda_0}\right)e^{-j k_0 d_{m,n}}
$$

*(Note: verify sign! Taking $-\frac{1}{2\pi}\frac{\partial}{\partial z}\!\left(\frac{e^{-jk_0 r}}{r}\right) = \frac{\cos\chi}{2\pi r}\left(\frac{1}{r} + j k_0\right)e^{-jk_0 r}$ yields $+j/\lambda_0$ under $e^{+j\omega t}$, matching the $-i/\lambda_0$ sign in $e^{-i\omega t}$ optics papers!)*

Neglecting inter-layer multiple reflections, the end-to-end SIM transfer matrix, wave-domain latency $\tau_{\text{SIM}}$, and cumulative insertion-loss efficiency read:

$$
\mathbf{G}_{\text{SIM}} \;=\; \mathbf{\Phi}_L\,\mathbf{W}_{L-1}\,\mathbf{\Phi}_{L-1}\cdots\mathbf{W}_1\,\mathbf{\Phi}_1, \qquad
\tau_{\text{SIM}} \;=\; \frac{(L - 1)d_s}{c_0}, \qquad
\eta_{\text{tot}} \;=\; \prod_{\ell=1}^{L} \bar{\tau}_\ell^2 \;\approx\; 10^{-L\cdot\text{IL}_{\text{dB}}/10}
$$

To approximate an arbitrary target complex precoding or inference operator $\mathbf{H}_{\text{target}}$ (e.g., $\mathbf{V}$ from MIMO SVD), the layer phases $\{\theta_{\ell,m}\}$ are trained offline via backpropagation through the differentiable forward chain:

$$
\min_{\{\theta_{\ell,m}\},\,\beta}\;\left\|\beta\,\mathbf{G}_{\text{SIM}}(\boldsymbol{\theta}) - \mathbf{H}_{\text{target}}\right\|_F^2
$$

### 2. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $L, M$ | Number of layers & atoms/layer | $1$ | Total programmable phase weights $= L M$ |
| $d_s$ | Inter-layer air/dielectric spacing | $\text{m}$ | Sets diffraction fan-out cone & total stack depth $(L-1)d_s$ |
| $\mathbf{W}_\ell$ | Rayleigh–Sommerfeld matrix | $1$ | Fixed dense linear mixing operator between layers $\ell$ and $\ell+1$ |
| $\mathbf{\Phi}_\ell$ | Layer $\ell$ transmission matrix | $1$ | Diagonal programmable phase/amplitude meta-atom mask |
| $\tau_{\text{SIM}}$ | Wave-domain computing latency | $\text{s}$ | Propagation time $(L-1)d_s/c_0$ (sub-nanosecond!) |

## Regime of Validity & Physical Limits

- **Strict linearity (no in-wave ReLU!):** A passive linear SIM computes **only a single composite linear matrix $\mathbf{G}_{\text{SIM}}$**! Although stacking $L$ layers vastly expands the reachable subspace of linear matrices (overcoming the rank/diagonal limitation of a single layer), it cannot execute true *nonlinear* neural activations until photodetector/square-law intensity readout ($|\mathbf{y}|^2$) or active nonlinear elements (varactors/amplifiers/saturable absorbers) are added between layers [@lin2018d2nn; @li2022em].
- **Exponential insertion-loss & ohmic ceiling ([[L13]], [[C65]]):** Transmissive tunable microwave meta-atoms (typically 3-layer Huygens/patch stacks with PIN/varactor diodes) exhibit $1\text{–}2.5\;\text{dB}$ insertion loss per layer—capping useful passive RF SIM depth around $L \le 5$ unless low-loss inter-layer amplifiers are added!
- **Inter-layer multiple reflections & spatial coupling:** Standard SIM training assumes strictly forward-only Rayleigh–Sommerfeld propagation; whenever layer reflectivity $|R_\ell| > 0.2$ and spacing $d_s \lesssim \lambda_0$, Fabry–Pérot standing waves between layers perturb $\mathbf{G}_{\text{SIM}}$ and require full multi-scattering S-matrix modeling!
- **Overlapping-channel thickness & DOF limits ([[L08]], [[L14]]):** Realizing $K$ independent orthogonal spatial channels across a SIM aperture requires minimum physical volume and spacing obeying Miller's bound ([[L08]]) and electromagnetic spatial DOF ([[L14]]); finite phase quantization (1–2 bits, [[L10]]) adds a matrix-fitting error floor.

## Design Guidelines & Engineering Trade-offs

| Wave-Computing Platform | Spectral Band | Typical Depth $L$ | Layer Loss | Primary Application |
| :--- | :--- | :---: | :---: | :--- |
| **3D-printed passive $D^2\text{NN}$** [@lin2018d2nn] | THz ($0.4\;\text{THz}$) | $5\text{–}7$ | $1\text{–}2\;\text{dB}$ | Fixed all-optical MNIST / object classification |
| **Programmable RF/mmWave SIM** [@an2023] | $5.8\text{–}28\;\text{GHz}$ | **$3\text{–}5$** | $1.0\text{–}2.0\;\text{dB}$ | Wave-domain 6G MIMO precoding & DOA estimation |
| **Amplifier-integrated active SIM** | Sub-6 GHz / X-band | $3\text{–}5$ | **Net gain** | Loss-compensated programmable microwave DNNs [@li2022em] |
| **On-chip photonic / plasmonic mesh** | $1550\;\text{nm}$ | Cascaded MZIs | $0.2\text{–}0.5\;\text{dB}$ | Ultra-high-speed optical matrix accelerators |

## Worked Example: $28\;\text{GHz}$ 4-Layer SIM for Wave-Domain $4\times 4$ MIMO Precoding

Design a $28.0\;\text{GHz}$ ($\lambda_0 = 10.71\;\text{mm}$) transmissive SIM with inter-layer spacing $d_s = 1.5\,\lambda_0 = \mathbf{16.06\;\text{mm}}$ (wide diffraction fan-out cone across $8\times 8$ meta-atoms per layer, pitch $\lambda_0/2 = 5.35\;\text{mm}$, $M = 64$ atoms/layer) and realistic per-layer insertion loss $\text{IL} = 1.5\;\text{dB}$:

| Layers $L$ | Total Stack Depth $(L-1)d_s$ | Wave Latency $\tau_{\text{SIM}}$ | Cumulative Loss ($1.5\;\text{dB}$/layer) | End-to-End Power Eff. $\eta_{\text{tot}}$ | Engineering Verdict |
| :---: | :---: | :---: | :---: | :---: | :--- |
| $1$ | $0.0\;\text{mm}$ | $0.000\;\text{ns}$ | $1.5\;\text{dB}$ | $70.8\%$ | Diagonal only — cannot decouple $4\times 4$ MIMO! |
| $2$ | $16.1\;\text{mm}$ | $0.054\;\text{ns}$ | $3.0\;\text{dB}$ | $50.1\%$ | Partial mixing; noticeable inter-stream crosstalk |
| **$4$** | **$48.2\;\text{mm}$** | **$0.161\;\text{ns}$** | **$6.0\;\text{dB}$** | **$25.1\%$** | **Sweet spot: accurate SVD fit + sub-ns latency!** |
| $6$ | $80.3\;\text{mm}$ | $0.268\;\text{ns}$ | $9.0\;\text{dB}$ | $12.6\%$ | Severe $9\;\text{dB}$ loss erodes link-budget margin! |

At **$L = 4$**, the SIM executes a full $64$-element complex beamformer in **$0.161\;\text{ns}$** (over $1000\times$ faster than digital DSP clock latency!) inside a $4.8\;\text{cm}$ depth—while illustrating why reducing per-layer Huygens transmission loss from $1.5\;\text{dB}$ to $0.8\;\text{dB}$ (doubling efficiency from $25.1\%$ to **$47.9\%$**) is the single highest-leverage hardware priority for 6G SIM deployment!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article deriving the cascaded SIM operator and exact $e^{+j\omega t}$ Rayleigh–Sommerfeld inter-layer matrix, analyzing linearity and exponential insertion-loss ceilings, adding custom two-panel SVG schematic, verified citations (`an2023`, `li2022em`, `lin2018d2nn`, `silva2014`, `direnzo2020`, `liu2021`), and 28 GHz 4-layer MIMO SIM worked example. |
