---
id: 'C83'
type: 'concept'
slug: 'finite-array-truncation-edge-diffraction-cos-foreshortening'
title: 'Finite-Array Truncation, Edge Diffraction & cos θ Foreshortening'
short_title: 'Finite-Array Truncation, Edge…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Explains why infinite-Floquet simulations diverge from real anechoic-chamber prototypes at oblique angles (θ = 45°–60°): projected width shrinks as L cos θ, requiring panels ≥ 8 λ_max / cos θ_max.'
core_equation: 'L_{\text{eff}} = L\cos\theta, \qquad L_{\text{panel}} \ge \frac{8\,\lambda_{\max}}{\cos\theta_{\max}}, \qquad d_R = \frac{2D^2}{\lambda_0}'
prerequisites: ['C04', 'C07']
related_concepts: ['C48', 'C66', 'C74', 'C84']
related_limits: ['L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?tab=lab5']
blog_links: []
references: ['brongersma2025', 'miller2019', 'gustafsson2020', 'tang2021']
aliases: ['Finite Array Truncation', 'Edge Diffraction', 'Cosine Foreshortening', 'Panel Sizing Rule', 'Rayleigh Distance']
---

## Lead Definition

**Finite-array truncation, edge diffraction, and $\cos\theta$ foreshortening** quantify the gap between an *infinite* periodic Floquet simulation ([[C74]]) and a *finite* fabricated panel measured inside an anechoic chamber ([[C84]]) [@brongersma2025; @gustafsson2020]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

As incidence angle $\theta$ climbs toward $60^\circ$, the projected aperture seen by the incoming plane wave shrinks to **$L_{\text{eff}} = L\cos\theta$**—halving the electrical size of the panel! Below **$L_{\text{eff}} \approx 8\text{–}10\,\lambda_0$**, truncated edge currents and horn beam spillover scatter energy across all angles, producing noisy ripples and fake absorption dips that never existed in Floquet simulation ([[L15]])!

## Physical Intuition & Mechanism

- **Three finite-size failure modes:**
  1. **Edge diffraction:** Edge unit cells see *missing neighbors* on one side, disrupting surface-wave mutual coupling and radiating spurious cylindrical edge waves that interfere with the specular reflection!
  2. **$\cos\theta$ foreshortening:** A $30\;\text{cm} \times 30\;\text{cm}$ X-band panel ($10\,\lambda_0$ at $10\;\text{GHz}$) looks only **$15\;\text{cm}$ ($5\,\lambda_0$) wide at $60^\circ$**—letting oblique horn illumination spill *past* the edges onto the mounting foam or chamber walls!
  3. **Wavefront curvature inside $d_R$:** Placing horns too close ($R \ll 2D^2/\lambda_0$) illuminates center cells at $0^\circ$ and outer cells at $15^\circ\text{–}25^\circ$ simultaneously, smearing out sharp angular or resonant features ([[L14]]) [@tang2021; @miller2019]!

![Two-panel schematic of Finite-Array Truncation, Edge Diffraction & cos θ Foreshortening (C83). Left: true-to-scale comparison of θ = 0° (L_eff = 1.00 L) vs. θ = 60° (L_eff = 0.50 L) projected panel width plus the three L15 finite-aperture rules. Right: exact minimum panel width L_min(θ) = 8 λ₀ / cos θ (log scale, cm) from 0° to 75° for 3 GHz (S-band), 10 GHz (X-band), and 28 GHz (mmWave).](diagrams/c83-finite-array-truncation-edge-diffraction-cos-foreshortening.svg)

## Mathematical Formulation

### 1. Oblique Projected-Aperture Sizing & Edge-Error Scaling
To keep edge-diffracted amplitude subordinate to the specular aperture response up to maximum test angle $\theta_{\max}$ at the *lowest* operating frequency ($\lambda_{\max} = c_0 / f_{\min}$):

$$
L_{\text{eff}}(\theta) = L\cos\theta \ge 8\,\lambda_{\max} \implies L_{\text{panel}} \ge \frac{8\,\lambda_{\max}}{\cos\theta_{\max}} \qquad \text{(10}\,\lambda_{\max}\text{ preferred)}
$$

In the far-field specular direction, the main-lobe half-power beamwidth scales inversely with effective electrical width: $\theta_{3\,\text{dB}} \approx 0.886\,\lambda_0 / (L\cos\theta)$—so foreshortening *doubles* the specular beamwidth at $60^\circ$ and drops specular RCS of a flat reference plate by $20\log_{10}(\cos\theta)$ ($-6.02\;\text{dB}$ at $60^\circ$)!

### 2. Far-Field Rayleigh Distance vs. Horn Footprint ([[L14]])
For a panel of maximum dimension $D$ (side $L$ or diagonal $L\sqrt{2}$), the Fraunhofer far-field boundary is:

$$
d_R = \frac{2 D^2}{\lambda_0}, \qquad w_{\text{beam}}(R) \approx 2 R \tan\!\left(\frac{\theta_{3\,\text{dB, horn}}}{2}\right) \le 0.70\,L\cos\theta_{\max}
$$

Satisfying *both* simultaneously inside a compact university lab often demands **spot-focusing Gaussian dielectric lens horns** (to shrink $w_{\text{beam}}$ without hitting $R > 8\;\text{m}$!) [@brongersma2025].

### 3. SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $L_{\text{eff}}$ | Projected aperture width | $\text{m}$ | $L\cos\theta$ seen by oblique incident wave |
| $\lambda_{\max}$ | Longest test wavelength | $\text{m}$ | Worst-case diffraction occurs at $f_{\min}$ |
| $d_R$ | Fraunhofer Rayleigh distance | $\text{m}$ | $2D^2/\lambda_0$ — separates near field from plane wave |
| $w_{\text{beam}}$ | Horn $-3\;\text{dB}$ spot width | $\text{m}$ | Keep inside $\sim 70\%$ of $L\cos\theta_{\max}$ to stop spillover |

## Regime of Validity & Physical Limits

- **Low-frequency fabrication shock ([[L15]]):** Testing an S-band ($3\;\text{GHz}$) metasurface at $60^\circ$ requires a **$1.60\;\text{m}$ wide** panel—far larger than standard FR-4 PCB prototyping beds ($30\text{–}50\;\text{cm}$)!
- **Finite-array surface waves:** Strongly resonant EBG/surface-wave or $q$-BIC metasurfaces suffer much larger edge truncation errors than damped absorbers ([[C46]]), often requiring **guard rings** or absorptive perimeter tapers.
- **Direct spatial-DoF ceiling ([[L14]]):** Finite apertures cannot support arbitrary angular resolution beyond $\Delta k_x \sim 2\pi / L_{\text{eff}}$ [@miller2019].

## Design Guidelines & Engineering Trade-offs

| Frequency ($f_{\min}$) | $\theta_{\max} = 0^\circ$ | $\theta_{\max} = 30^\circ$ | $\theta_{\max} = 45^\circ$ | $\theta_{\max} = 60^\circ$ | $\theta_{\max} = 75^\circ$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **$3.0\;\text{GHz}$ ($\lambda_0 = 99.9\;\text{mm}$)** | $79.9\;\text{cm}$ | $92.3\;\text{cm}$ | $113.1\;\text{cm}$ | **$159.9\;\text{cm}$** | $308.9\;\text{cm}$ |
| **$10.0\;\text{GHz}$ ($\lambda_0 = 30.0\;\text{mm}$)** | $24.0\;\text{cm}$ | $27.7\;\text{cm}$ | **$33.9\;\text{cm}$** | $48.0\;\text{cm}$ | $92.7\;\text{cm}$ |
| **$28.0\;\text{GHz}$ ($\lambda_0 = 10.7\;\text{mm}$)** | $8.6\;\text{cm}$ | $9.9\;\text{cm}$ | $12.1\;\text{cm}$ | **$17.1\;\text{cm}$** | $33.1\;\text{cm}$ |

*(All values use $L_{\min} = 8\lambda_0/\cos\theta_{\max}$. Always tile multiple modular PCBs if a single panel exceeds fab size!)*

## Worked Example: Diagnosing a $3\;\text{GHz}$ Ripple & Sizing a $10\;\text{GHz}$ Panel

1. **Sizing a $10\;\text{GHz}$ absorber for $0^\circ\text{–}45^\circ$ testing:**
   - $L_{\min} = 8\times 29.98\;\text{mm} / \cos 45^\circ = \mathbf{33.9\;\text{cm}}$ (fabricate **$35\;\text{cm} \times 35\;\text{cm}$**, i.e., $\sim 44\times 44$ cells at $p = 8\;\text{mm}$).
   - **Rayleigh distance:** $d_R = 2(0.35)^2 / 0.02998 = \mathbf{8.17\;\text{m}}$ using side length ($16.34\;\text{m}$ using diagonal!). Because standard labs are $3\text{–}5\;\text{m}$, engineers either place standard-gain horns at $R = 1.2\text{–}2.0\;\text{m}$ with VNA time-domain gating ([[C84]]) or use collimating lens antennas!
2. **Failure diagnosis:** A researcher measures a $15\;\text{cm} \times 15\;\text{cm}$ absorber at $3\;\text{GHz}$ ($\lambda_0 = 10\;\text{cm}$) at $\theta = 45^\circ$ and observes wild $\pm 4\;\text{dB}$ ripples. Effective width is only **$L_{\text{eff}} = 15\cos 45^\circ = 10.6\;\text{cm} = \mathbf{1.06\,\lambda_0}$**—nearly $8\times$ smaller than required ($113.1\;\text{cm}$)! Edge diffraction completely swamps the unit-cell response.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with projected-aperture sizing law, Rayleigh/beamwidth relations, 3/10/28 GHz table, custom two-panel SVG schematic, verified citations (`brongersma2025`, `miller2019`, `gustafsson2020`, `tang2021`), and diagnostic worked example. |
