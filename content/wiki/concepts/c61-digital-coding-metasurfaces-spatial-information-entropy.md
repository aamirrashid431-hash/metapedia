---
id: 'C61'
type: 'concept'
slug: 'digital-coding-metasurfaces-spatial-information-entropy'
title: 'Digital Coding Metasurfaces & Spatial Information Entropy'
short_title: 'Digital Coding Metasurfaces & Spatial…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Replaces continuous analog meta-atoms with discrete b-bit digital coding words (''0''/''1'', ''00''–''11'') driven by FPGA shift registers, linking Shannon spatial entropy directly to far-field beam steering vs. diffuse scattering.'
core_equation: 'H_1 = -\sum_{i=1}^{2^b} p_i\log_2 p_i, \qquad \phi_k = \frac{2\pi k}{2^b}\;\;(k = 0,\dots,2^b - 1)'
prerequisites: ['C02', 'C22', 'C50']
related_concepts: ['C62', 'C63', 'C66', 'C68']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?tab=lab4']
blog_links: []
references: ['cui2014', 'cui2016entropy', 'liu2021', 'zhang2018', 'li2022em']
aliases: ['Coding Metasurface', 'Digital Metasurface', 'Programmable Metasurface', 'Information Entropy Metasurface', '1-bit Metasurface']
---

## Lead Definition

**Digital coding metasurfaces** (pioneered by Cui *et al.* [@cui2014]) discretize the continuous $0\text{–}2\pi$ reflection or transmission phase of every unit cell into **$2^b$ binary-indexed phase states** ($b$-bit alphabet: `"0"/"1"` for 1-bit $0^\circ/180^\circ$, `"00"–"11"` for 2-bit $0^\circ/90^\circ/180^\circ/270^\circ$), allowing **FPGAs and microcontrollers** to dynamically reprogram beams, holograms, orbital angular momentum (OAM), and radar diffusion in real time [@cui2014; @li2022em]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

Pairing coding alphabets with **Shannon spatial information entropy** [@cui2016entropy] establishes a rigorous duality between *information disorder* on the aperture ($H_1, H_2$) and *electromagnetic scattering diversity* in the far field!

## Physical Intuition & Mechanism

- **Hardware simplification:** Instead of routing analog DAC bias voltages to 1,024 varactors individually, digital coding encodes each cell with simple 1-bit or 2-bit ON/OFF voltages driving PIN diodes via daisy-chained shift registers ([[C63]])!
- **Fourier-transform duality:** The far-field radiation pattern $f(\theta, \phi)$ of an $N\times M$ coding matrix is simply its **2D Discrete Spatial Fourier Transform (FFT)**:
  - **All `"0"` (`0000…`):** Minimum entropy ($H = 0$) $\implies$ sharp single specular beam (maximum peak RCS).
  - **Periodic `"0101…"` or chessboard:** Equal 0/1 populations ($H_1 = 1\;\text{bit}$), yet **zero conditional transition entropy ($H_{2|1} = H_2 - H_1 = 0$, joint $H_2 = 1\;\text{bit}$)** $\implies$ splits into 2 symmetric beams ($\pm\theta_0$, [[C62]]) or 4 diagonal lobes ([[C50]]).
  - **2-bit gradient `"00, 01, 10, 11…"`:** Breaks mirror symmetry $\implies$ single steered beam at $+\theta_0$ (only $-0.91\;\text{dB}$ quantization loss, [[L10]]!).
  - **Randomized high-entropy matrix ($H_2 \to 2b\;\text{bits}$):** Spreads scattered power uniformly across the hemisphere, minimizing peak bistatic + monostatic RCS [@cui2016entropy]!

![Two-panel schematic of Digital Coding Metasurfaces & Spatial Information Entropy (C61). Left: 8×8 digital maps comparing 1-bit periodic stripe (0101…), 2-bit gradient (00→01→10→11), and pseudo-random high-entropy 1-bit diffusion, plus the b-bit phase alphabet. Right: exact link between Shannon entropy (H = 0 uniform mirror, H₁ = 1 / H₂ = 1 / H₂|₁ = 0 periodic, and max-entropy H₂ → 2b diffusion) and far-field scattering.](diagrams/c61-digital-coding-metasurfaces-spatial-information-entropy.svg)

## Mathematical Formulation

### 1. Discrete $b$-Bit Alphabet & Far-Field Coding Pattern
For an $M\times N$ array of pitch $(d_x, d_y)$ carrying discrete states $k_{mn} \in \{0, 1, \dots, 2^b - 1\}$ with complex element response $\Gamma_{mn} = A_{mn}\exp\!\left(j\frac{2\pi k_{mn}}{2^b}\right)$:

$$
f(\theta, \phi) = f_e(\theta, \phi)\sum_{m=0}^{M-1}\sum_{n=0}^{N-1} \Gamma_{mn}\,\exp\!\left[jk_0\bigl(m d_x\sin\theta\cos\phi + n d_y\sin\theta\sin\phi\bigr)\right]
$$

### 2. First-Order ($H_1$) & Second-Order Conditional ($H_2$) Spatial Entropy
Let $p_i$ denote the occurrence probability of symbol $i$ across the aperture, and $p_{ij}$ the joint probability of adjacent symbol pair $(i, j)$ (horizontal, vertical, or diagonal neighbors) [@cui2016entropy]:

$$
H_1 = -\sum_{i=1}^{2^b} p_i\log_2 p_i \in [0, b], \qquad
H_2 = -\sum_{i=1}^{2^b}\sum_{j=1}^{2^b} p_{ij}\log_2 p_{ij} \in [0, 2b]
$$

Because $H_2$ measures *spatial disorder* (not just global histogram balance!), optimizing **coding-matrix $H_2$** (or genetic/simulated-annealing minimization of peak far-field sidelobe level) produces true omnidirectional diffusion surfaces!

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $b$ | Quantization bit depth | bits | $2^b$ discrete phase states ($\Delta\phi = 2\pi/2^b$) |
| $H_1, H_2$ | 1D / 2D spatial entropy | bits | Quantifies coding randomness / scattering diffusion |
| $f(\theta, \phi)$ | Far-field coding pattern | — | Spatial 2D DFT of $\Gamma_{mn}$ times element pattern $f_e$ |

## Regime of Validity & Physical Limits

- **Digital quantization loss ([[L10]], [[C62]]):** Discrete $b$-bit alphabets lose aperture gain $\eta_q(b) = \operatorname{sinc}^2(1/2^b)$ ($-3.92\;\text{dB}$ for 1-bit, $-0.91\;\text{dB}$ for 2-bit, $-0.22\;\text{dB}$ for 3-bit).
- **Spatial DoF & Rayleigh distance ([[L14]]):** Maximum independent orthogonal beams supported by an $N$-element panel cannot exceed the electromagnetic spatial degrees of freedom; large 6G RIS apertures operate inside the radiative near field ($d_{\text{Rayleigh}} = 2D^2/\lambda_0$).
- **Reciprocity ([[L09]]):** Static digital coding matrices remain strictly reciprocal—breaking reciprocity requires cyclic **temporal** switching (**space-time coding**, [[C68]], [@zhang2018])!

## Design Guidelines & Engineering Trade-offs

| Coding Depth | States | Bias Pins / Cell | Quant. Loss ([[L10]]) | Primary Application |
| :---: | :---: | :---: | :---: | :--- |
| **1-bit** | $2$ ($0/\pi$) | 1 PIN / bit | $-3.92\;\text{dB}$ | Ultra-low-cost diffusion, focal-horn reflectarrays |
| **2-bit** | $4$ ($\pi/2$ step) | 2 PINs / cell | **$-0.91\;\text{dB}$** | **6G RIS sweet spot** — single-beam steering [@liu2021] |
| **3-bit** | $8$ ($\pi/4$ step) | 3 PINs / cell | $-0.22\;\text{dB}$ | High-gain satcom & low-sidelobe phased arrays |

## Worked Example: Comparing $H_1$ and $H_2$ on Three 1-Bit $8\times 8$ Patterns

1. **Uniform mirror (`0000…`):** $p_0 = 1, p_1 = 0 \implies H_1 = \mathbf{0.00\;\text{bit}}$, $H_2 = \mathbf{0.00\;\text{bit}}$. All reflected energy concentrates into $1$ boresight beam.
2. **Periodic stripe (`0101…`):** $p_0 = p_1 = 0.5 \implies H_1 = \mathbf{1.00\;\text{bit}}$, *yet* every horizontal pair is strictly `(0,1)` or `(1,0)` ($p_{01} = p_{10} = 0.5$, $p_{00} = p_{11} = 0$) $\implies H_{2,\text{horiz}} = \mathbf{1.00\;\text{bit}}$ (far below max $2.0$!). Result: only **two** symmetric grating beams at $\pm\theta_0$!
3. **Max-entropy i.i.d. random 1-bit diffusion:** $p_{00} = p_{01} = p_{10} = p_{11} = 0.25 \implies H_1 = \mathbf{1.00\;\text{bit}}$, $H_2 = -4(0.25\log_2 0.25) = \mathbf{2.00\;\text{bits}}$ (maximum possible for 1-bit!). Result: isotropic low-RCS diffuse scattering!

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article covering $b$-bit coding alphabets, 2D spatial FFT duality, $H_1$/$H_2$ Shannon entropy definitions, custom two-panel SVG schematic, verified citations (`cui2014`, `cui2016entropy`, `liu2021`, `zhang2018`, `li2022em`), and 1-bit entropy audit example. |
