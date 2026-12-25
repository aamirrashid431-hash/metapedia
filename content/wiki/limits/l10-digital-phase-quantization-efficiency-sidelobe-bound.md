---
id: 'L10'
type: 'limit'
slug: 'digital-phase-quantization-efficiency-sidelobe-bound'
title: 'Digital Phase-Quantization Efficiency & Sidelobe Bound'
short_title: 'Digital Phase-Quantization Efficiency &…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'complete'
last_updated: '2026-12-25'
summary: 'Uniformly quantizing a continuous progressive phase ramp to b bits caps main-beam aperture efficiency at sinc²(1/2^b)—1-bit: 40.5% (−3.92 dB) with an equal 0 dB mirror lobe at −θ₀; 2-bit: 81.1% (−0.91 dB, −9.54 dB lobe); 3-bit: 95.0% (−0.22 dB).'
core_equation: '\eta_q(b) = \operatorname{sinc}^2\!\left(\frac{1}{2^b}\right) = \left[\frac{\sin(\pi/2^b)}{\pi/2^b}\right]^2 \;;\qquad \mathrm{PQL}_{\text{PW}}(b) = -20\log_{10}\!\left(2^b - 1\right)\;\text{dB}'
prerequisites: ['C01', 'C61']
related_concepts: ['C61', 'C62', 'C63', 'C65', 'C66', 'C67', 'C68']
related_limits: ['L04', 'L05', 'L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['cui2014', 'liu2021', 'direnzo2020', 'zhang2018', 'zhang2021', 'abeywickrama2020', 'zheng2022', 'li2022em', 'kamoda2011', 'yang2016', 'tang2021']
aliases: ['Phase Quantization Loss', 'RIS Quantization Bound', '1-Bit Mirror Lobe Limit', 'Digital Coding Efficiency']
---

## Exact Bound / Law

When a digital coding metasurface, [[C61|programmable RIS]], or electronically reconfigurable reflectarray approximates an ideal continuous phase profile $\Phi(\mathbf{r}) \in [0, 2\pi)$ using **$b$ control bits** ($L = 2^b$ uniformly spaced discrete phase states separated by step $\Delta\phi = 2\pi / 2^b$, with rounding error $e_\phi \in [-\pi/2^b,\, +\pi/2^b]$), the peak main-beam power gain relative to a continuous-phase aperture is strictly bounded by the **digital phase-quantization efficiency** $\eta_q(b)$ [@cui2014; @liu2021]:

$$
\eta_q(b) \;=\; \operatorname{sinc}^2\!\left(\frac{1}{2^b}\right) \;=\; \left[\frac{\sin(\pi / 2^b)}{\pi / 2^b}\right]^2
$$

(Here $\operatorname{sinc}(x) \equiv \sin(\pi x)/(\pi x)$.) For a **uniform plane-wave illumination** steering to angle $\theta_0$ via a linear phase ramp $\Phi(x) = -\Delta k_x x$ (under the $e^{+j\omega t}$ convention), the periodic staircase quantization error concentrates the lost fraction $1 - \eta_q(b)$ into **coherent parasitic quantization harmonics** at transverse wavenumbers $k_{x,m} = k_{x,i} + (1 + m\,2^b)\Delta k_x$ ($m \in \mathbb{Z}\setminus\{0\}$), with the **largest coherent parasitic quantization lobe (PQL)** occurring at $m = -1$:

$$
\frac{|c_m|^2}{|c_0|^2} \;=\; \frac{1}{\bigl(1 + m\,2^b\bigr)^2} \qquad \Longrightarrow \qquad \mathrm{PQL}_{\text{PW}}(b) \;=\; -20\log_{10}\!\left(2^b - 1\right)\;\text{dB}
$$

Evaluating the canonical bit depths gives the universal RF/6G RIS audit numbers:
- **1-bit ($L = 2$, $\{0^\circ, 180^\circ\}$):** $\eta_q = 4/\pi^2 = \mathbf{40.53\%}$ (**$-3.92\text{ dB}$**), accompanied by an **equal-amplitude $0.00\text{ dB}$ parasitic twin mirror lobe** at $m = -1 \implies -\theta_0$ (under normal plane-wave incidence!).
- **2-bit ($L = 4$, $\{0^\circ, 90^\circ, 180^\circ, 270^\circ\}$):** $\eta_q = 8/\pi^2 = \mathbf{81.06\%}$ (**$-0.91\text{ dB}$**), eliminating the $-\theta_0$ mirror lobe; the largest parasitic order is $m = -1$ (harmonic $-3$) at **$-9.54\text{ dB}$** relative to the main beam (**$-10.45\text{ dB}$** absolute).
- **3-bit ($L = 8$, $\Delta\phi = 45^\circ$):** $\eta_q = \mathbf{94.96\%}$ (**$-0.22\text{ dB}$**), largest parasitic order $m = -1$ (harmonic $-7$) at **$-16.90\text{ dB}$** relative to the main beam.

![Two-panel figure quantifying the Digital Phase-Quantization Efficiency and Sidelobe Bound (L10). Left: exact normalized array factor (dB) of a 16-element linear RIS (d = λ₀/2, θ_i = 0°, θ₀ = +35°) comparing continuous (0 dB), 2-bit (−0.91 dB asymptotic with aliased m = −1 lobe at +15.7°), and 1-bit (−3.92 dB with exact equal twin mirror lobe at −35°). Right: quantization gain loss bars (dB) and peak coherent m = −1 parasitic lobe curve PQL(b) = −20 log₁₀(2^b − 1) dB across b = 1 to 6 bits, highlighting the 2-bit RF sweet spot.](diagrams/l10-digital-phase-quantization-bound.svg)

## Physical Origin & Proof Sketch

### 1. Fourier Harmonic Expansion of Staircase Phase Quantization
Map the ideal continuous wrapped phase $\Phi \in [-\pi/2^b,\, 2\pi - \pi/2^b)$ onto the nearest discrete level $Q_b(\Phi) = \ell\,(2\pi/L)$ (with $L = 2^b$). Because the quantized phasor $g(\Phi) = e^{+j Q_b(\Phi)}$ differs from $e^{+j\Phi}$ by a strictly **$2\pi/L$-periodic** phase-error factor $e^{-j e_\phi(\Phi)}$, it admits the exact Fourier series:

$$
e^{j Q_b(\Phi)} = \sum_{m=-\infty}^{\infty} c_m\, e^{j(1 + m L)\Phi}
$$

Evaluating the Fourier integral over one quantization bin $\Phi \in [-\pi/L,\, +\pi/L]$ (where $Q_b(\Phi) = 0$) yields:

$$
c_m = \frac{L}{2\pi}\int_{-\pi/L}^{+\pi/L} e^{-j(1 + mL)\Phi}\,d\Phi = \left[\frac{e^{-j(1+mL)\Phi}}{-j(1+mL)}\right]_{-\pi/L}^{+\pi/L}\frac{L}{2\pi} = \frac{\sin\!\bigl(\pi(m + 1/L)\bigr)}{\pi(m + 1/L)} = \operatorname{sinc}\!\left(m + \frac{1}{2^b}\right)
$$

Setting $m = 0$ yields the exact main-beam amplitude factor $c_0 = \operatorname{sinc}(1/2^b)$, so the main-beam power efficiency is $\eta_q(b) = |c_0|^2 = \operatorname{sinc}^2(1/2^b)$. Because $|\sin[\pi(m + 1/L)]| = \sin(\pi/L)$ for every integer $m$, the power ratio of *every* harmonic $m$ to the desired beam $m = 0$ collapses immediately to:

$$
\frac{|c_m|^2}{|c_0|^2} = \frac{1}{(1 + m L)^2}
$$

Check Parseval's identity for $b = 1$ ($L = 2$): $c_0 = c_{-1} = 2/\pi$ ($40.53\%$ each, totaling **$81.06\%$** split equally between $+\theta_0$ and $-\theta_0$!), while $m = +1, -2$ (harmonics $\pm 3$) take $4/(9\pi^2) = 4.50\%$ each, and $\sum_{m=-\infty}^{\infty} |c_m|^2 = \frac{8}{\pi^2}\sum_{k=0}^\infty \frac{1}{(2k+1)^2} = 1$. Physically, the 1-bit twin mirror lobe is unavoidable under a plane-wave feed because $\{+1, -1\}$ is purely real, forcing $\cos(\Delta k_x x) = \frac{1}{2}(e^{+j\Delta k_x x} + e^{-j\Delta k_x x})$ to be symmetric in $\pm\Delta k_x$!

### 2. Finite-Aperture Randomization & Spherical Horn Feed
When a panel is illuminated by a **nearby spherical horn** (focal ratio $F/D \sim 0.8$) [@kamoda2011; @yang2016] or programmed with a static randomized phase offset $\phi_{\text{rand}}(x,y)$ across its cells, the feed's quadratic spatial phase $k_0\sqrt{x^2+y^2+F^2}$ breaks the periodicity of $e_\phi(x,y)$. The lost fraction $1 - \eta_q(b)$ no longer adds coherently into a single $m = -1$ beam; instead it scatters quasi-uniformly across the visible hemisphere, leaving $\eta_q(b)$ **unchanged** on average (still $-3.92\text{ dB}$ for 1-bit!) while suppressing the average background noise floor by $\sim 10\log_{10} N$:

$$
\mathrm{SLL}_{\text{avg,rand}}(b, N) \;\approx\; \frac{1 - \eta_q(b)}{\eta_q(b)\,N}
$$

### 3. Real Hardware State-Error & Amplitude–Phase Coupling Penalty
Real 1-bit/2-bit PIN-diode cells deviate from ideal $180^\circ$ spacing by phase error $\epsilon$ (i.e., states $\{0^\circ, 180^\circ + \epsilon\}$) and exhibit insertion loss $|\Gamma_{\text{eff}}| < 1$ [@abeywickrama2020; @tang2021]. A static 1-bit phase mismatch $\epsilon$ incurs an additional fundamental-beam loss of $\cos^2(\epsilon/2)$ and leaks a **specular DC lobe** at $\theta_r = \theta_i$ of fractional power:

$$
\eta_{\text{extra}}(\epsilon) = \cos^2\!\left(\frac{\epsilon}{2}\right), \qquad |c_{\text{DC}}|^2 = \left|\frac{1 + e^{j(\pi+\epsilon)}}{2}\right|^2 = \sin^2\!\left(\frac{\epsilon}{2}\right)
$$

(e.g., $\epsilon = 20^\circ$ costs only $-0.13\text{ dB}$ of extra main-beam gain, yet injects a **$-15.2\text{ dB}$ specular DC reflection spike** right at $\theta_r = \theta_i$!).

> [!IMPORTANT] Why 2-Bit Coding Is the Universal RF & 6G RIS Sweet Spot
> Jumping from 1-bit to 2-bit recovers **$+3.01\text{ dB}$** of main-beam gain (doubling effective EIRP!), kills the $0\text{ dB}$ twin mirror lobe at $-\theta_0$, and keeps hardware complexity to 2 PIN diodes per unit cell (4 states). Jumping from 2-bit to 3-bit doubles control lines and diode count again—yet recovers only **$+0.69\text{ dB}$** (often completely erased by extra RF-choke/diode series resistance!).

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical RIS / Reflectarray Value |
| :--- | :--- | :--- | :--- |
| $b$ | Digital quantization resolution (bits/cell) | bits | $1,\; 2$ (RF sweet spot), $3$ |
| $L = 2^b$ | Number of uniformly spaced discrete phase states | dimensionless | $2,\; 4,\; 8,\; 16$ |
| $\eta_q(b)$ | Phase-quantization aperture power efficiency | dimensionless (%) | $40.53\%$ (1b), $81.06\%$ (2b), $94.96\%$ (3b) |
| $c_m$ | $m$-th Fourier quantization harmonic amplitude | dimensionless | $c_m = \operatorname{sinc}(m + 2^{-b})$ |
| $\mathrm{PQL}_{\text{PW}}$ | Peak coherent $m = -1$ lobe rel. to main beam | $\text{dB}$ | $0.00\text{ dB}$ (1b), $-9.54\text{ dB}$ (2b), $-16.90\text{ dB}$ (3b) |
| $N$ | Total number of RIS / reflectarray unit cells | dimensionless | $100\text{–}4{,}096$ |
| $d$ | Unit-cell lattice pitch (typically $\lambda_0/2$) | $\text{m}$ | $5.36\text{ mm}$ (28 GHz) |
| $\epsilon$ | 1-bit inter-state phase error away from $180^\circ$ | $\text{rad}$ (deg) | $\pm 10^\circ\text{–}\pm 20^\circ$ |
| $\lvert\Gamma_{\text{eff}}\rvert$ | Per-element reflection magnitude (diode + substrate loss) | dimensionless | $0.75\text{–}0.90$ ($-1\text{ to }-2.5\text{ dB}$) |

## Regime of Validity & Related Bounds

- **Discrete sampling & Brillouin aliasing ([[L04]]):** The continuous Fourier formula predicts harmonic $m = -1$ at $\sin\theta_{-1} = \sin\theta_i + (1 - 2^b)(\sin\theta_0 - \sin\theta_i)$. For a discrete lattice of pitch $d = \lambda_0/2$, whenever $|u_{-1}| > 1$, the quantization harmonic **aliases back into the visible region** via $u_{\text{alias}} = u_{-1} + n(\lambda_0/d)$! For example, with $b = 2$, $\theta_i = 0^\circ$, $\theta_0 = +35^\circ$, $u_{-1} = -3\sin 35^\circ = -1.721$ aliases by $+2$ to $u_{\text{alias}} = +0.279 \implies \mathbf{+16.2^\circ}$ (observed at $+15.7^\circ$, $-8.07\text{ dB}$ in the 16-element array plot above!).
- **Far-field cascaded 6G RIS link budget ([[C66]], [@direnzo2020; @tang2021]):** Quantization efficiency enters multiplicatively as $\eta_q(b)$ in the received power:
  $$
  \frac{P_r}{P_t} = \frac{G_t G_r (N d_x d_y)^2 \lambda_0^2 |\Gamma_{\text{eff}}|^2 \eta_q(b) \cos\theta_i \cos\theta_r}{(4\pi)^3 d_1^2 d_2^2}
  $$
  Thus an $N$-element discrete RIS retains the exact asymptotic $\mathcal{O}(N^2)$ beamforming scaling of a continuous panel, offset by the constant factor $\eta_q(b)$ [@liu2021; @zheng2022].
- **Local power conservation at steep steering angles ([[L05]]):** $\eta_q(b)$ multiplies *on top of* the [[L05|cosine impedance-mismatch efficiency]] $\eta_{\text{local}}(\theta_i\to\theta_r)$ for local phase-gradient surfaces; total efficiency cannot exceed the product of both bounds.
- **Space-time harmonic coding ([[C68]], [[L09]]):** The identical staircase Fourier formula governs **time-domain** quantization of cyclic [[C68|STC]] phase modulation (`00→01→10→11` gives $+1, -3, +5, \dots$ harmonics with $a_{-1} \equiv 0$, enabling mirror-free nonreciprocal steering!).

## Quantitative Engineering Audit Table

| Resolution $b$ | States $L = 2^b$ (Step $\Delta\phi$) | $\eta_q(b)$ (%) | Gain Loss (dB) | Largest Harm. ($m=-1$) | $\mathrm{PQL}_{\text{PW}}$ rel. Main (dB) | Abs. $m=-1$ Power (dB) | Random Floor ($N=1024$) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1-bit** | $2$ ($180^\circ$) | **$40.53\%$** | **$-3.92\text{ dB}$** | $-1$ (mirror $-\theta_0$) | **$0.00\text{ dB}$** | $-3.92\text{ dB}$ | $-28.4\text{ dB}$ |
| **2-bit** | $4$ ($90^\circ$) | **$81.06\%$** | **$-0.91\text{ dB}$** | $-3$ | **$-9.54\text{ dB}$** | $-10.45\text{ dB}$ | $-36.4\text{ dB}$ |
| **3-bit** | $8$ ($45^\circ$) | **$94.96\%$** | **$-0.22\text{ dB}$** | $-7$ | **$-16.90\text{ dB}$** | $-17.13\text{ dB}$ | $-42.9\text{ dB}$ |
| **4-bit** | $16$ ($22.5^\circ$) | $98.72\%$ | $-0.06\text{ dB}$ | $-15$ | $-23.52\text{ dB}$ | $-23.58\text{ dB}$ | $-49.0\text{ dB}$ |
| **5-bit** | $32$ ($11.25^\circ$) | $99.68\%$ | $-0.01\text{ dB}$ | $-31$ | $-29.83\text{ dB}$ | $-29.84\text{ dB}$ | $-55.0\text{ dB}$ |
| **6-bit** | $64$ ($5.625^\circ$) | $99.92\%$ | $-0.00\text{ dB}$ | $-63$ | $-35.99\text{ dB}$ | $-35.99\text{ dB}$ | $-61.1\text{ dB}$ |

*Note: Compare directly in [MetaLab Lab 4](https://aamirrashid431-hash.github.io/metalab/?tab=lab4) under Plane Wave vs. Focal Horn Feed ($F/D = 0.80$).*

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Mitigates L10 | Secondary Trade-Off / Limit |
| :--- | :--- | :--- |
| **Upgrade from 1-bit to 2-bit coding** | Boosts $\eta_q$ from $40.5\%$ to $81.1\%$ ($+3.01\text{ dB}$) and removes the $-\theta_0$ twin mirror lobe | Doubles diodes/bias routing per cell; slightly higher insertion loss |
| **Spherical horn feed ($F/D \approx 0.8$)** [@kamoda2011; @yang2016] | Quadratic feed phase decorrelates 1-bit quantization error, crushing the $-\theta_0$ mirror lobe by $>25\text{ dB}$ (for $N \ge 32$) | Retains the $-3.92\text{ dB}$ average gain loss; requires feed-horn offset/standoff height |
| **Static random phase offset (quasi-bit)** | Adds fixed random cell-to-cell phase shifts (via geometry) before 1-bit digital quantization, spreading error isotropically | Raises diffuse sidelobe floor uniformly across the hemisphere; still incurs $-3.92\text{ dB}$ |
| **Sub-wavelength oversampling ($d < \lambda_0/2$)** | Delays Brillouin aliasing of higher quantization harmonics ($m=-1$ for $b\ge 2$) into invisible evanescent space | Does **not** fix 1-bit mirror lobe or improve $\eta_q(b)$! Increases element count & mutual coupling |
| **Dynamic dithering / [[C68|STC]] averaging** | Time-averages quantization error across subframes or spreads energy into unused frequency offsets | Introduces modulation overhead and out-of-band spurious emissions |

## Worked Numerical Example

**Problem:** A 28 GHz ($\lambda_0 = 10.71\text{ mm}$) 6G RIS panel comprises $32 \times 32 = 1{,}024$ half-wavelength elements ($d = 5.357\text{ mm}$, aperture $17.14\text{ cm} \times 17.14\text{ cm}$) steering a normally incident plane wave to $\theta_0 = +35^\circ$. Each PIN-diode cell has reflection magnitude $|\Gamma_{\text{eff}}| = 0.85$ ($-1.41\text{ dB}$ loss).
- **(a)** Compare the realized peak steered directivity/gain for ideal continuous, 2-bit, and 1-bit coding.
- **(b)** Predict the exact angle and relative power of the largest parasitic lobe for 1-bit and 2-bit coding under plane-wave illumination.
- **(c)** Check the effect of switching to a spherical horn feed ($F/D = 0.80$) on a 32-element 1-bit slice, and check a $\epsilon = 30^\circ$ manufacturing phase error on the 1-bit states.

**Solution:**
1. **Peak steered gain budget:**
   Aperture area is $A = 1024 \times (0.5\lambda_0)^2 = 256\,\lambda_0^2$. Projected broadside directivity is $D_0 = 4\pi A/\lambda_0^2 = 3217$ (**$35.07\text{ dBi}$**). At $\theta_0 = +35^\circ$, foreshortening ($\cos 35^\circ = 0.8192$) gives ideal continuous directivity $D_{\text{cont}}(35^\circ) = \mathbf{34.21\text{ dBi}}$:
   - **Continuous (ideal diode loss only):** $34.21 - 1.41 = \mathbf{32.80\text{ dBi}}$
   - **2-bit coding ($\eta_q = -0.91\text{ dB}$):** $34.21 - 0.91 - 1.41 = \mathbf{31.89\text{ dBi}}$
   - **1-bit coding ($\eta_q = -3.92\text{ dB}$):** $34.21 - 3.92 - 1.41 = \mathbf{28.88\text{ dBi}}$ ($3.01\text{ dB}$ lower—half the received power at the user!)
2. **Parasitic quantization lobe locations ($d = \lambda_0/2 \implies \lambda_0/d = 2$):**
   - **1-bit ($m = -1$, harmonic $-1$):** $u_{-1} = -\sin 35^\circ = -0.5736 \implies \theta_{-1} = \mathbf{-35.0^\circ}$ at **$0.00\text{ dB}$** relative to the $+35^\circ$ main beam ($28.88\text{ dBi}$—an identical twin beam radiating toward an unintended receiver!).
   - **2-bit ($m = -1$, harmonic $-3$):** $u_{-1} = -3\sin 35^\circ = -1.7207$, which aliases inside the $\lambda_0/2$ Brillouin zone to $u_{\text{alias}} = -1.7207 + 2 = +0.2793 \implies \theta_{\text{alias}} = \arcsin(0.2793) = \mathbf{+16.2^\circ}$ at **$-9.54\text{ dB}$** relative to the main beam ($22.35\text{ dBi}$).
3. **Horn feed & phase-error tolerance:**
   Switching a 32-element 1-bit linear slice from plane-wave illumination to a horn feed ($F/D = 0.80$) leaves the quantization gain loss near $\sim -3.35\text{ to }-3.92\text{ dB}$ (depending on illumination realization), while **crushing the $-35^\circ$ mirror lobe down to $-29.5\text{ dB}$** ($>26\text{ dB}$ suppression; max sidelobe $-11.3\text{ dB}$). Meanwhile, if the two 1-bit PIN states drift by $\epsilon = 30^\circ$ ($0^\circ, 210^\circ$ instead of $0^\circ, 180^\circ$), extra main-beam loss is $20\log_{10}(\cos 15^\circ) = \mathbf{-0.30\text{ dB}}$ (total $-4.22\text{ dB}$), while specular DC leakage at $\theta_r = 0^\circ$ climbs to $\sin^2(15^\circ) = \mathbf{-11.74\text{ dB}}$ of total incident power!

## Paper-Review Red Flags

1. **Plane-wave-fed 1-bit RIS pattern plotted only from $0^\circ$ to $+90^\circ$:** Always demand the full **$-90^\circ$ to $+90^\circ$ hemisphere**! Truncating negative angles hides the exact $0\text{ dB}$ twin mirror lobe at $-\theta_0$!
2. **Claiming "near-100% anomalous reflection efficiency" from a 1-bit digital metasurface:** Violates L10's $40.53\%$ single-beam ceiling under plane-wave illumination (unless explicitly specifying *total dual-beam power* at $\pm\theta_0$, which still tops out at $81.1\%$!).
3. **Reporting 1-bit "continuous phase-error-free" bandwidth using $\pm 37^\circ$ tolerance without checking DC specular leakage:** Even a $30^\circ$ deviation from $180^\circ$ leaks $-11.7\text{ dB}$ directly into the specular direction $\theta_r = \theta_i$, corrupting stealth/RCS and interference-nulling claims.
4. **Assuming $\eta_q(b)$ alone captures hardware loss in 6G system papers:** Real PIN/varactor diodes add $1\text{–}3\text{ dB}$ ohmic loss plus strong amplitude–phase coupling ([[C63]], [[C65]]) [@abeywickrama2020; @tang2021]. Always audit $|\Gamma_{\text{eff}}|^2 \cdot \eta_q(b)$ together.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-25 | Expanded to complete flagship limit article with exact Fourier staircase derivation (`e^{+jωt}`), coherent parasitic lobe formula `−20 log₁₀(2^b − 1) dB`, Brillouin aliasing, spherical horn & phase-error leakage formulas, custom two-panel SVG (16-el AF + loss/PQL vs bits), SI symbol table, 1–6 bit audit table, workarounds, 28 GHz 32×32 worked example, and paper-review red flags. |
