---
id: 'C48'
type: 'concept'
slug: 'oblique-incidence-te-tm-splitting-dielectric-refraction-stabilization'
title: 'Oblique-Incidence TE/TM Splitting & Dielectric Refraction Stabilization'
short_title: 'Oblique-Incidence TE/TM Splitting &…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Core'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'complete'
last_updated: '2026-12-28'
summary: 'Explains why oblique incidence attacks normal-incidence designs via 2:1 (45°) and 4:1 (60°) TE/TM wave-impedance splitting—and proves how high-εᵣ thin substrates stabilize cavity phase via Snell refraction ρ_φ(θ).'
core_equation: '\eta_{\text{TE}} = \frac{\eta_0}{\cos\theta}, \quad \eta_{\text{TM}} = \eta_0\cos\theta, \quad \rho_\phi(\theta) = \frac{\sqrt{\varepsilon_r - \sin^2\theta}}{\sqrt{\varepsilon_r}}'
prerequisites: ['C02', 'C10', 'C19']
related_concepts: ['C08', 'C17', 'C18', 'C43', 'C44', 'C46']
related_limits: ['L01', 'L02', 'L04', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/?preset=xband-fr4&theta=0']
blog_links: ['https://aamirrashid431-hash.github.io/blog/oblique-incidence-angular-stability-metasurfaces/']
references: ['wang2023', 'luukkonen2008', 'fante1988', 'rashid2022', 'rashid2023']
aliases: ['Oblique Incidence', 'TE TM Splitting', 'Angular Stability', 'Snell Phase Retention', 'Wide-Angle Metasurface']
---

## Lead Definition

**Oblique-incidence TE/TM splitting and dielectric refraction stabilization** describe the two fundamental electromagnetic mechanisms governing whether a metasurface designed at normal incidence ($\theta = 0^\circ$) continues working across wide angular cones ($\theta = 45^\circ\text{–}60^\circ$) [@wang2023; @luukkonen2008; @fante1988]. Throughout MetaPedia, we adopt the time-harmonic convention $e^{+j\omega t}$.

When incidence angle $\theta$ increases away from normal, **free-space tangential wave impedances diverge sharply** ($\eta_{\text{TE}}/\eta_{\text{TM}} = 1/\cos^2\theta$: **$2:1$ at $45^\circ$, $4:1$ at $60^\circ$, $14.9:1$ at $75^\circ$!**), while the **round-trip electrical phase** inside a dielectric spacer shrinks as $\phi_{\text{rt}}(\theta) = 2k_0 h\sqrt{\varepsilon_r - \sin^2\theta}$. High-permittivity thin substrates (FR-4, RO3010) exploit **Snell's law refraction** to bend incoming rays steeply toward the normal—locking cavity phase within $<6\text{–}9\%$ up to $60^\circ$!

## Physical Intuition & Mechanism

- **Impedance-mismatch floor (cannot be removed by $\varepsilon_r$!):** Even if a cavity's resonant *frequency* stays completely frozen at $f_0$, a fixed input resistance $R_{\text{in}} = \eta_0 = 376.7\;\Omega$ inevitably mismatches free space at oblique angles: at $\theta = 60^\circ$ ($\eta_{\text{TE}} = 753.5\;\Omega$, $\eta_{\text{TM}} = 188.4\;\Omega$), pure impedance mismatch caps **both TE and TM absorption at $A = \frac{4(2)}{(1+2)^2} = \mathbf{88.9\%}$** (and $97.1\%$ at $45^\circ$)!
- **Snell refraction phase lock:** Inside an air/foam spacer ($\varepsilon_r = 1.05$), rays remain oblique, losing **$27.6\%$** of round-trip phase at $45^\circ$ and **$46.5\%$** at $60^\circ$—blue-shifting Salisbury peaks violently upward ([[C44]]). Inside FR-4 ($\varepsilon_r = 4.4$), Snell's law refracts a $60^\circ$ grazing ray down to just $\theta_t = 24.4^\circ$, retaining **$\rho_\phi(60^\circ) = \mathbf{91.1\%}$** of its normal-incidence phase!

![Two-panel schematic of Oblique-Incidence TE/TM Splitting & Dielectric Refraction Stabilization (C48). Left: divergence of free-space tangential impedances η_TE = η₀/cos θ and η_TM = η₀ cos θ from 0° to 75° (4:1 split at 60°). Right: Snell refraction phase retention ρ_φ(θ) = √(εᵣ − sin²θ)/√εᵣ comparing Foam (εᵣ = 1.05, collapses to 0.535 at 60°), FR-4 (εᵣ = 4.4, 0.911), and RO3010 (εᵣ = 10.2, 0.963).](diagrams/c48-oblique-incidence-te-tm-splitting-dielectric-refraction-stabilization.svg)

## Mathematical Formulation

Under oblique illumination at polar angle $\theta$ from free space into a non-magnetic dielectric slab $\varepsilon_{r,c} = \varepsilon_r(1 - j\tan\delta)$:

$$
\eta_{\text{TE}}(\theta) = \frac{\eta_0}{\cos\theta}, \qquad
\eta_{\text{TM}}(\theta) = \eta_0\cos\theta, \qquad
\frac{\eta_{\text{TE}}}{\eta_{\text{TM}}} = \frac{1}{\cos^2\theta}
$$

Inside the dielectric spacer, Snell's law sets $k_{z,d} = k_0\sqrt{\varepsilon_{r,c} - \sin^2\theta}$, defining the round-trip electrical phase and dimensionless **phase-retention factor $\rho_\phi(\theta)$**:

$$
\phi_{\text{rt}}(\theta) = 2k_0 h\sqrt{\varepsilon_r - \sin^2\theta}, \qquad
\rho_\phi(\theta) = \frac{\phi_{\text{rt}}(\theta)}{\phi_{\text{rt}}(0)} = \frac{\sqrt{\varepsilon_r - \sin^2\theta}}{\sqrt{\varepsilon_r}}
$$

Note the **matched-load ceiling** for any isotropic normal-incidence absorber ($Z_{\text{in}} = \eta_0$ independent of $\theta$):

$$
A_{\text{fixed}}(\theta) = 1 - \left|\frac{1 - \cos\theta}{1 + \cos\theta}\right|^2 = \frac{4\cos\theta}{(1 + \cos\theta)^2}
$$

(Notice $A_{\text{fixed}}(\theta)$ is **mathematically identical** to the [[L05]] local power-conservation bound at $\theta_i = 0^\circ$!)

### SI Symbol & Parameter Table

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\eta_{\text{TE}}, \eta_{\text{TM}}$ | Oblique free-space wave impedances | $\Omega$ | Diverge as $1/\cos\theta$ and $\cos\theta$ |
| $\phi_{\text{rt}}(\theta)$ | Round-trip dielectric phase | $\text{rad}$ | Determines grounded-slab resonance position |
| $\rho_\phi(\theta)$ | Snell phase-retention factor | — | Approaches $1$ as $\varepsilon_r \to \infty$ |

## Regime of Validity & Physical Limits

- **No free lunch on bandwidth ([[L01]]):** Raising $\varepsilon_r$ stabilizes $\rho_\phi(\theta)$ *without* lowering Rozanov's minimum thickness floor—it shrinks fractional bandwidth by $1/\sqrt{\varepsilon_r}$ while reducing $h$ by the exact same factor!
- **Floquet / Wood–Rayleigh cliff ([[L04]], [[C18]]):** Angular stability tests up to $60^\circ$ fail instantly if $p \ge \lambda_{\min}/(1 + \sin 60^\circ) = 0.536\,\lambda_{\min}$; keep $p \le \lambda_{\min}/4$!
- **Grid-admittance angular dispersion ([[C08]], [[C10]]):** Luukkonen's capacitive patch grid softens under TE ($1 - \sin^2\theta/2\varepsilon_{\text{eff}}$), partially counteracting the slab impedance rise while TM remains unaffected [@luukkonen2008].

## Design Guidelines & Engineering Trade-offs

- **Four rules for $\pm 60^\circ$ angularly stable hardware:** (1) Enforce **$C_{4v}$ unit-cell symmetry** ([[C37]]); (2) Choose **compact sub-wavelength pitch** $p \le \lambda_{\min}/4$; (3) Prefer **thin high-$\varepsilon_r$ substrates** ($\varepsilon_r \ge 3.5\text{–}10$); (4) Add **vertical mushroom vias** ([[C10]]) if eliminating TM surface-wave splitting is mandatory [@rashid2022; @rashid2023].

## Worked Example: Complete $0^\circ \to 75^\circ$ TE/TM Audit Table

| Angle $\theta$ | $\eta_{\text{TE}}$ ($\Omega$) | $\eta_{\text{TM}}$ ($\Omega$) | Split $\eta_{\text{TE}}/\eta_{\text{TM}}$ | Foam $\rho_\phi$ ($\varepsilon_r=1.05$) | FR-4 $\rho_\phi$ ($4.4$) | RO3010 $\rho_\phi$ ($10.2$) | Fixed-$R_s$ $A_{\max}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$0^\circ$** | $376.7$ | $376.7$ | $1.00:1$ | $1.000$ | $1.000$ | $1.000$ | $100.0\%$ |
| **$30^\circ$** | $435.0$ | $326.3$ | $1.33:1$ | $0.873$ | $0.971$ | $0.988$ | $99.5\%$ |
| **$45^\circ$** | $532.8$ | $266.4$ | **$2.00:1$** | $0.724$ | **$0.941$** | $0.975$ | $97.1\%$ |
| **$60^\circ$** | $753.5$ | $188.4$ | **$4.00:1$** | **$0.535$** | **$0.911$** | $0.963$ | **$88.9\%$** |
| **$75^\circ$** | $1455.6$ | $97.5$ | $14.93:1$ | $0.334$ | $0.888$ | $0.953$ | $65.4\%$ |

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-28 | Expanded to complete flagship article with oblique TE/TM wave-impedance divergence, Snell phase-retention derivation, fixed-$R_s$ mismatch ceiling, custom two-panel SVG schematic, verified citations (`wang2023`, `luukkonen2008`, `fante1988`, `rashid2022`, `rashid2023`), and complete $0^\circ\text{–}75^\circ$ audit table. |
