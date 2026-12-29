---
id: 'C67'
type: 'concept'
slug: 'passive-channel-estimation-sub-surface-grouping'
title: 'Passive Channel Estimation & Sub-Surface Grouping'
short_title: 'Passive Channel Estimation & Sub-Surface…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Advanced'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-29'
summary: 'Solves the core 6G passive-RIS bottleneck—where element-wise cascaded BS–RIS–UE channel training scales as T_pilot ≥ N + 1—using sub-surface tile grouping, DFT/Hadamard orthogonal pilots, angular sparsity, and semi-passive anchor sensors.'
core_equation: 'y_t = \left(h_d + \mathbf{v}_t^T \mathbf{q}\right) x_t + n_t, \qquad T_{\text{pilot}} = G + 1 \;\;(\text{grouped } G = N/M_g)'
prerequisites: ['C02', 'C22', 'C62', 'C66']
related_concepts: ['C61', 'C63', 'C65', 'C68']
related_limits: ['L04', 'L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['zheng2022', 'liu2021', 'direnzo2020', 'tang2021', 'abeywickrama2020']
aliases: ['RIS Channel Estimation', 'Cascaded Channel Estimation', 'Sub-Surface Grouping', 'RIS Tile Grouping', 'Semi-Passive RIS']
---

## Lead Definition

**Passive channel estimation and sub-surface grouping** address the primary system-level bottleneck of 6G Reconfigurable Intelligent Surfaces (RIS): because a purely passive metasurface carries **zero RF receiver chains, ADCs, or baseband processors**, neither the base station (BS) nor the user equipment (UE) can separately measure the BS–RIS channel $\mathbf{g}$ and the RIS–UE channel $\mathbf{h}_r$—only their **cascaded product $\mathbf{q} = \operatorname{diag}(\mathbf{h}_r)\mathbf{g} \in \mathbb{C}^N$** is observable [@zheng2022; @liu2021; @direnzo2020]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Estimating all $N$ cascaded element paths individually requires at least **$T_{\text{pilot}} = N + 1$** orthogonal pilot slots—consuming over half of the wireless coherence block $T_c$ once $N \ge 256$! **Sub-surface (tile) grouping** partitions adjacent meta-atoms into $G$ tiles of $M_g = N/G$ elements sharing a common phase shift, slashing training overhead by **$M_g\times$** to $T_{\text{pilot}} = G + 1$ while balancing pilot savings against intra-tile beamforming phase loss [@zheng2022].

## Physical Intuition & Mechanism

Why can't an engineer simply build a $1024$-element passive RIS and assume the textbook $N^2$ SNR gain ([[C66]]) for free?

- **The blind-mirror training tax:** To align all $N$ reflected paths coherently at a mobile user, the BS must know the relative phase of each element's cascaded path $q_n = h_{r,n} g_n$. Cycling $N$ elements ON one by one ("ON/OFF" training) fails twice: it takes $N+1$ symbols *and* suffers terrible SNR because only $1/N$ of the aperture reflects during each slot! Replacing ON/OFF switching with **all-ON orthogonal DFT or Hadamard reflection matrices** ($\mathbf{V}^H\mathbf{V} = (N+1)\mathbf{I}$) maximizes reflected pilot power by **$N\times$**, yet still requires $N + 1$ pilot symbols [@zheng2022].
- **Hardware–comms co-design via tile grouping:** Adjacent sub-wavelength meta-atoms ($p \le \lambda_0/2$) experience strongly correlated multipath channels. Tying $2\times 2$ or $4\times 4$ neighboring PIN-diode cells to a single FPGA bias line simultaneously **reduces hardware driver pins by $M_g\times$** and **cuts pilot training time by $M_g\times$**!
- **The over-grouping cliff:** Grouping too aggressively turns each tile into an electrically large subarray ($D_{\text{tile}} > \lambda_0$) whose fixed element pattern narrows dramatically—introducing steep off-broadside gain loss and grating-lobe nulls ([[L04]]) whenever the beam steers away from specular! Thus, **effective net spectral efficiency exhibits a sharp optimum at moderate tile sizes ($2\times 2$ to $4\times 4$)** [@zheng2022; @tang2021].

![Two-panel schematic and net spectral-efficiency trade-off chart for Passive Channel Estimation & Sub-Surface Grouping (C67). Left: 8×8 RIS partitioned into 2×2 common-phase tiles with frame-budget bars contrasting 1×1 element-wise training (51% pilots / 49% data) versus 2×2 tile grouping (87.0% data payload) and the cascaded observation model y_t = (h_d + v_tᵀ q) x_t + n_t alongside DFT/Hadamard training, mmWave CS sparsity, and semi-passive anchor sensors. Right: exact effective net spectral efficiency (bps/Hz) vs. square tile size (1×1, 2×2, 4×4, 8×8) for N = 256, T_c = 500 symbols, SNR₀ = 15 dB, and 15° beam steering—showing 2×2 grouping boosting throughput +70.5% (2.44 → 4.17 bps/Hz) while 8×8 tiles collapse to 0.05 bps/Hz at a −29.1 dB sub-array null.](diagrams/c67-passive-channel-estimation-sub-surface-grouping.svg)

## Mathematical Formulation

### 1. Cascaded Channel Model & Optimal Orthogonal Training

Consider a single-antenna BS–RIS–UE link over $T_p$ pilot slots ($t = 1, \dots, T_p$) transmitting known unit pilot $x_t = \sqrt{P_t}$ while the RIS applies reflection vector $\mathbf{v}_t = [\Gamma_{t,1}, \dots, \Gamma_{t,N}]^T$ (with $|\Gamma_{t,n}| \le 1$, including realistic amplitude–phase coupling from [[C65]] [@abeywickrama2020]). Stacking the received pilots yields [@zheng2022]:

$$
\mathbf{y} \;=\; \sqrt{P_t}\,\underbrace{\begin{bmatrix} 1 & \mathbf{v}_1^T \\ \vdots & \vdots \\ 1 & \mathbf{v}_{T_p}^T \end{bmatrix}}_{\mathbf{\Psi}\;\in\;\mathbb{C}^{T_p \times (N+1)}}
\begin{bmatrix} h_d \\ \mathbf{q} \end{bmatrix} + \mathbf{n}, \qquad
\mathbf{q} \equiv \operatorname{diag}(\mathbf{h}_r)\,\mathbf{g}
$$

The least-squares estimator $\hat{\boldsymbol{\theta}}_{\text{LS}} = \frac{1}{\sqrt{P_t}}(\mathbf{\Psi}^H\mathbf{\Psi})^{-1}\mathbf{\Psi}^H\mathbf{y}$ requires $T_p \ge N + 1$ for invertibility, and its estimation MSE $\operatorname{tr}[(\mathbf{\Psi}^H\mathbf{\Psi})^{-1}]\sigma_n^2/P_t$ is **strictly minimized** when $\mathbf{\Psi}$ is a **truncated DFT or Hadamard matrix** ($\mathbf{\Psi}^H\mathbf{\Psi} = T_p\mathbf{I}_{N+1}$)—delivering **$(N+1)\times$ higher pilot SNR** than ON/OFF switching!

### 2. Sub-Surface Tile Grouping & Effective Net Spectral Efficiency

Grouping $N$ meta-atoms into $G = N/M_g$ square tiles of $m \times m = M_g$ cells compresses the effective unknown vector to $\bar{\mathbf{q}} \in \mathbb{C}^G$, cutting minimum pilot duration to **$T_p = G + 1$**. For a half-wavelength lattice ($p = \lambda_0/2$) steering an azimuth beam by angle $\theta_s$, tying $m$ columns to a single phase applies a sub-array factor penalty:

$$
\eta_{\text{tile}}(m, \theta_s) \;=\; \left[\frac{\sin\!\left(\frac{m\pi}{2}\sin\theta_s\right)}{m\sin\!\left(\frac{\pi}{2}\sin\theta_s\right)}\right]^2, \qquad
R_{\text{eff}}(m) \;=\; \left(1 - \frac{G + 1}{T_c}\right)\log_2\!\Bigl(1 + \text{SNR}_0\,\eta_{\text{tile}}(m, \theta_s)\Bigr)
$$

In a multi-user ($K$ users) MIMO system with $M$ BS antennas, exploiting the shared BS–RIS channel $\mathbf{g}$ reduces total training from $K(N+1)$ down to $N + 1 + (K-1)\lceil N/M \rceil$ (and further via grouping to $G + 1 + (K-1)\lceil G/M \rceil$) [@zheng2022].

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{q} = \operatorname{diag}(\mathbf{h}_r)\mathbf{g}$ | Cascaded BS–RIS–UE channel | $1$ | Sole observable quantity on a fully passive RIS |
| $N, G, M_g$ | Total cells, groups, tile size | $1$ | $G = N/M_g$; cuts training overhead and driver I/O by $M_g\times$ |
| $T_p, T_c$ | Pilot slots / coherence block | symbols | Data duty cycle is $1 - T_p/T_c$ |
| $\eta_{\text{tile}}(m, \theta_s)$ | Intra-tile array-factor efficiency | $1$ | Quantifies beam squint / null loss from coarse tile grouping |

## Regime of Validity & Physical Limits

- **Spatial Nyquist & grating-lobe ceiling ([[L04]]):** Grouping $m \times m$ elements increases the effective steerable super-pixel pitch to $p_{\text{eff}} = m p$. Once $p_{\text{eff}} > \lambda_0/(1 + \sin\theta_{\max})$, grating lobes enter visible space and drop main-beam gain severely!
- **Phase quantization & coupled loss ([[L10]], [[C65]]):** 1-bit RIS panels can still execute exact **Hadamard** orthogonal training ($\Gamma \in \{-1, +1\}$), whereas DFT matrices require continuous or multi-bit phase shifters; amplitude–phase coupling ([[C65]]) slightly degrades orthogonality of $\mathbf{\Psi}$ [@abeywickrama2020].
- **Reciprocity & TDD assumption ([[L09]]):** Estimating downlink channels from uplink pilots relies strictly on **TDD Lorentz reciprocity**—requiring careful RF calibration and breaking down on nonreciprocal/STC panels ([[C68]], [[C69]])!
- **Spatial DOF & sparsity ([[L14]]):** At mmWave/THz where multipath rank $L_p \ll N$, compressed sensing (OMP/LASSO) recovers angular steering vectors in $T_p = O(L_p\log(N/L_p))$ slots without coarse grouping; in rich sub-6 GHz NLOS fading, tile grouping or **semi-passive anchor pixels** (embedding $N_a \ll N$ active RX sensors) is far more reliable [@zheng2022].

## Design Guidelines & Engineering Trade-offs

| Estimation Strategy | Pilot Overhead $T_p$ | Extra RIS Hardware | Best Channel Regime | Key Trade-off |
| :--- | :---: | :--- | :--- | :--- |
| **Element-wise DFT/Hadamard** | $N + 1$ | None (passive) | Slow-fading / static indoor | Exact full-aperture gain; fails for large $N$ / mobility |
| **Sub-surface tile grouping** [@zheng2022] | **$G + 1 = N/M_g + 1$** | **Fewer FPGA pins!** | Sub-6 GHz & moderate steering | Optimal $2\times 2$–$4\times 4$; large tiles hit grating nulls |
| **Compressed sensing (OMP/VAMP)** | $O(L_p \log(N/L_p))$ | None (passive) | Sparse mmWave / THz LoS | Sensitive to grid mismatch & near-field curvature ([[L14]]) |
| **Semi-passive anchor sensors** | $O(N_a)$ | $N_a$ RF RX chains + DC | High-mobility 6G links | Decouples $\mathbf{g}, \mathbf{h}_r$; raises cost & power |

## Worked Example: Optimal Tile Grouping for a $256$-Element RIS ($T_c = 500$ Symbols)

Consider a $16 \times 16$ ($N = 256$) half-wavelength passive RIS operating over a mobile wireless coherence block of $T_c = 500$ symbols (e.g., $0.5\;\text{ms}$ at $1\;\text{Msym/s}$) with full-aperture aligned $\text{SNR}_0 = 15.0\;\text{dB}$ ($\text{SNR}_0 = 31.62$) steering a beam $\theta_s = 15^\circ$ off broadside:

| Tile Configuration ($m \times m$) | Tile Size $M_g$ | Groups $G$ | Pilots $T_p = G+1$ | Data Duty Cycle | Tile Gain Loss $\eta_{\text{tile}}$ | Effective SNR | Net Spectral Efficiency $R_{\text{eff}}$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$1\times 1$ (element-wise)** | $1$ | $256$ | $257$ | $48.6\%$ | $0.00\;\text{dB}$ | $15.00\;\text{dB}$ | $2.444\;\text{bps/Hz}$ |
| **$2\times 2$ (optimal tile!)** | **$4$** | **$64$** | **$65$** | **$87.0\%$** | **$-0.74\;\text{dB}$** | **$14.26\;\text{dB}$** | **$4.168\;\text{bps/Hz}$ ($+70.5\%$!)** |
| **$4\times 4$ (coarse tile)** | $16$ | $16$ | $17$ | $96.6\%$ | $-4.00\;\text{dB}$ | $11.00\;\text{dB}$ | $3.638\;\text{bps/Hz}$ |
| **$8\times 8$ (over-grouped!)** | $64$ | $4$ | $5$ | $99.0\%$ | **$-29.13\;\text{dB}$** | $-14.13\;\text{dB}$ | **$0.054\;\text{bps/Hz}$ (null!)** |

**Engineering takeaway:** Grouping into **$2\times 2$ tiles** surrenders just $0.74\;\text{dB}$ of array factor while reclaiming $38.4\%$ of the coherence frame—boosting delivered throughput by **$+70.5\%$** and cutting FPGA control lines $4\times$! Pushing further to $8\times 8$ tiles places the $15^\circ$ beam right on a sub-array radiation null ($\frac{8\pi}{2}\sin 15^\circ = 1.035\pi \approx \pi$), collapsing the link completely!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-29 | Expanded to complete flagship article with cascaded LS/DFT/Hadamard estimation model, sub-surface tile grouping net-throughput optimization, custom two-panel SVG schematic, verified citations (`zheng2022`, `liu2021`, `direnzo2020`, `tang2021`, `abeywickrama2020`), and 256-element RIS optimal grouping worked example. |
