---
id: 'C66'
type: 'concept'
slug: 'ris-cascaded-channel-product-distance-path-loss'
title: 'RIS Cascaded Channel & Product-Distance Path Loss'
short_title: 'RIS Cascaded Channel & Product-Distance…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Governs passive 6G Reconfigurable Intelligent Surface link budgets: far-field received power obeys product-distance loss P_r ∝ N² / (d₁² d₂²), creating a severe midpoint trough that favors large panels or deployment close to Tx or Rx.'
core_equation: '\frac{P_r}{P_t} = \frac{G_t G_r (N d_x d_y)^2 \lambda_0^2 |\Gamma_{\text{eff}}|^2 \cos\theta_i \cos\theta_r}{(4\pi)^3 d_1^2 d_2^2}'
prerequisites: ['C02', 'C22']
related_concepts: ['C61', 'C62', 'C63', 'C83']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?tab=lab4']
blog_links: []
references: ['direnzo2020', 'tang2021', 'liu2021', 'abeywickrama2020']
aliases: ['Cascaded RIS Path Loss', 'Product-Distance Law', 'Double Path Loss', 'RIS Link Budget', 'Smart Radio Environment']
---

## Lead Definition

The **RIS cascaded channel and product-distance path loss law** specifies how much RF power a passive **Reconfigurable Intelligent Surface (RIS)** delivers from a transmitter (Tx, distance $d_1$) to a receiver (Rx, distance $d_2$) in the far field [@direnzo2020; @tang2021]. Unlike a large flat specular mirror whose path loss scales with the *sum distance* $(d_1 + d_2)^{-2}$, a phase-steered passive RIS behaves as a **bistatic radar scatterer** obeying **$P_r / P_t \propto N^2 / (d_1^2 d_2^2)$** [@direnzo2020; @liu2021]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Consequently, placing a passive RIS halfway between Tx and Rx **maximizes** path loss, forcing real 6G deployments to place the panel **close to the base station or user cluster**—or scale up element count $N$ to recover the link budget.

## Physical Intuition & Mechanism

- **Two sequential inverse-square hops:** First, power density reaching each unit cell falls as $1/(4\pi d_1^2)$, so the panel intercepts $P_{\text{RIS}} \propto A_{\text{eff}} / d_1^2$. Second, the coherently phased panel re-radiates with array gain $G_{\text{RIS}} \propto 4\pi A_{\text{eff}} / \lambda_0^2$, spreading over a second sphere $1/(4\pi d_2^2)$. Multiplying both hops yields **$(A_{\text{eff}})^2 / (d_1^2 d_2^2) \propto N^2 / (d_1^2 d_2^2)$**!
- **Why passive RIS loses to midpoint placement:** On a fixed corridor $d_1 + d_2 = L$, the product $d_1 d_2$ is *maximized* at $d_1 = d_2 = L/2$ and *minimized* near either endpoint ($d_1 \ll L$ or $d_2 \ll L$). Moving a passive RIS from midpoint to $5\;\text{m}$ from the user along a $100\;\text{m}$ link boosts SNR by **$+14.4\;\text{dB}$ ($27.7\times$)** with zero hardware changes!
- **Near-field transition rescues big panels:** Once $d_1$ or $d_2$ drops below the **Rayleigh distance** $d_R = 2D^2/\lambda_0$ ([[L14]]), wavefront curvature invalidates the far-field product law and received power saturates smoothly toward the free-space $(d_1 + d_2)^{-2}$ mirror scaling [@tang2021; @direnzo2020].

![Two-panel schematic of RIS Cascaded Channel & Product-Distance Path Loss (C66). Left: two-hop Tx-to-RIS-to-Rx geometry with blocked direct LoS, 28 GHz 32×32 efficiency budget (−2.32 dB), and Rayleigh near-field distances d_R = 2D²/λ₀ for 16×16, 32×32, and 64×64 panels. Right: exact relative received power gain along a 100 m Tx–Rx corridor vs. midpoint worst case, showing +14.4 dB gain at d₁ = 5 m or 95 m.](diagrams/c66-ris-cascaded-channel-product-distance-path-loss.svg)

## Mathematical Formulation

### 1. Far-Field Coherent Passive RIS Link Budget
For an $N$-element planar RIS of unit-cell pitch $(d_x, d_y)$ illuminated at angle $\theta_i$ and coherently re-radiating toward $\theta_r$ with effective reflection magnitude $|\Gamma_{\text{eff}}|$ (combining ohmic/PIN loss and [[L10|phase-quantization efficiency]] $\sqrt{\eta_q(b)}$) [@tang2021; @direnzo2020]:

$$
\frac{P_r}{P_t} = \frac{G_t G_r (N d_x d_y)^2 \lambda_0^2 |\Gamma_{\text{eff}}|^2 \cos\theta_i \cos\theta_r}{(4\pi)^3 d_1^2 d_2^2}
$$

Here $|\Gamma_{\text{eff}}|^2 = |\Gamma_{\text{cell}}|^2\,\eta_q(b)$, where $\eta_q(b) = \operatorname{sinc}^2(1/2^b)$ ([[C62]], [[L10]]). Doubling panel side length ($2\times$ side $\implies 4\times N$) raises received power by **$10\log_{10}(4^2) = +12.0\;\text{dB}$**—half from collecting $4\times$ more area, half from $4\times$ sharper re-radiated beamwidth!

### 2. Cascaded Baseband Channel Model
Including direct LoS channel $h_d$, Tx-to-RIS matrix $\mathbf{G} \in \mathbb{C}^{N \times M_t}$, diagonal phase-shift matrix $\boldsymbol{\Theta} = \operatorname{diag}(\Gamma_1, \dots, \Gamma_N)$ with $|\Gamma_n| \le 1$, and RIS-to-Rx vector $\mathbf{h}_r^H$:

$$
y = \bigl(h_d + \mathbf{h}_r^H \boldsymbol{\Theta} \mathbf{G}\bigr)\mathbf{x} + w, \qquad \Gamma_n = A_n(\phi_n)\,e^{+j\phi_n}
$$

Real hardware exhibits coupled phase–amplitude loss $A_n(\phi_n)$ (e.g., steepest varactor dip near resonance, [[C63]]) [@abeywickrama2020].

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $d_1, d_2$ | Tx–RIS and RIS–Rx ranges | $\text{m}$ | Valid in far field: $\min(d_1, d_2) \ge 2D^2/\lambda_0$ |
| $N$ | Number of RIS unit cells | — | Aperture area $A = N d_x d_y$; far-field gain $\propto N^2$ |
| $G_t, G_r$ | Tx / Rx antenna gains | — | Linear power ratios along RIS pointing angles |
| $|\Gamma_{\text{eff}}|$ | Effective reflection amplitude | — | Includes cell loss ([[C63]]) and quantization $\sqrt{\eta_q}$ ([[L10]]) |
| $\theta_i, \theta_r$ | Incidence / reflection angles | $\text{rad}$ | Projected aperture factors $\cos\theta_i \cos\theta_r$ |

## Regime of Validity & Physical Limits

- **Rayleigh distance & EIT spatial DoF ([[L14]]):** Far-field $1/(d_1^2 d_2^2)$ applies only when both hops exceed $d_R = 2D^2/\lambda_0$. Inside $d_R$, spherical-wavefront focusing yields higher near-field rank and gentler distance roll-off [@tang2021].
- **Phase-quantization efficiency ([[L10]], [[C62]]):** Discrete 1-bit coding drops $3.92\;\text{dB}$ (plus creates a twin mirror beam under plane-wave illumination); 2-bit coding cuts quantization loss to just $0.91\;\text{dB}$.
- **Passive reciprocity & unitarity ([[L09]]):** Static passive RIS satisfies $\mathbf{S} = \mathbf{S}^T$ and $|\Gamma_n| \le 1$—it cannot inject net RF power unless replaced by an *active* amplifying RIS or relay.
- **Foreshortening at steep angles ([[C83]]):** Off-broadside links suffer $\cos\theta_i \cos\theta_r$ loss (e.g., $-6.0\;\text{dB}$ when $\theta_i = \theta_r = 60^\circ$).

## Design Guidelines & Engineering Trade-offs

| Placement / Architecture ($100\;\text{m}$ Link) | Typical SNR Impact | Hardware Power | Best Use Case |
| :--- | :---: | :---: | :--- |
| **Midpoint ($d_1 = d_2 = 50\;\text{m}$)** | Baseline ($0\;\text{dB}$, worst) | Passive (W) | Avoid unless $N \gtrsim 10^4$ |
| **Asymmetric ($d_1 = 95\;\text{m}, d_2 = 5\;\text{m}$)** | **$+14.4\;\text{dB}$** | Passive (W) | Street-corner / indoor coverage dead zones |
| **Panel area $2\times$ side ($4\times N$)** | **$+12.0\;\text{dB}$** | $4\times$ PIN power | Compensating severe NLoS blockage [@liu2021] |
| **Active RIS (integrated amplifiers)** | $+10\text{–}20\;\text{dB}$ | Higher + noise | Overcoming double path loss at midpoint |

## Worked Example: $28\;\text{GHz}$ $32\times 32$ 2-Bit RIS Along a $100\;\text{m}$ Corridor

Consider a $28\;\text{GHz}$ ($\lambda_0 = 10.71\;\text{mm}$) passive RIS with $32\times 32 = 1{,}024$ half-wavelength cells ($d_x = d_y = 5.35\;\text{mm}$, panel side $17.13\;\text{cm}$, diagonal $24.23\;\text{cm}$), $G_t = 20\;\text{dBi}$, $G_r = 0\;\text{dBi}$, $\theta_i = \theta_r = 0^\circ$, 2-bit PIN coding ($\eta_q = -0.91\;\text{dB}$), and $|\Gamma_{\text{cell}}| = 0.85$ ($-1.41\;\text{dB}$):

1. **Effective efficiency:** $|\Gamma_{\text{eff}}|^2 \rightarrow -0.91 - 1.41 = \mathbf{-2.32\;\text{dB}}$ ($58.6\%$).
2. **Rayleigh distance check ([[L14]]):** $d_R = 2 D^2/\lambda_0 = \mathbf{5.48\;\text{m}}$ (using side $D = 17.13\;\text{cm}$; $10.96\;\text{m}$ using diagonal). At $d_1 = 50\;\text{m}$ and $d_1 = 95\;\text{m}, d_2 = 5\;\text{m}$, the link sits at or just outside the side-based far-field edge.
3. **Midpoint vs. near-Rx link budget:**
   - **Midpoint ($d_1 = d_2 = 50\;\text{m}$):** $d_1 d_2 = 2{,}500\;\text{m}^2 \implies P_r / P_t = \mathbf{-153.31\;\text{dB}}$ (compared with $-81.39\;\text{dB}$ for unblocked $100\;\text{m}$ direct LoS!).
   - **Near-Rx ($d_1 = 95\;\text{m}, d_2 = 5\;\text{m}$):** $d_1 d_2 = 475\;\text{m}^2 \implies P_r / P_t = \mathbf{-138.89\;\text{dB}}$, delivering **$+14.42\;\text{dB}$ ($27.7\times$ power gain)** over midpoint placement!
*(Verify live in MetaLab's Lab 4 6G Cascaded Link Budget explorer!)*

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with far-field cascaded radar-range equation, baseband model, Rayleigh boundary scaling, custom two-panel SVG schematic, verified citations (`direnzo2020`, `tang2021`, `liu2021`, `abeywickrama2020`), and exact 28 GHz 32×32 100 m corridor worked example. |
