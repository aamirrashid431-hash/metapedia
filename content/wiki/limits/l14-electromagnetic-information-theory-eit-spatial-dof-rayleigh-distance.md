---
id: 'L14'
type: 'limit'
slug: 'electromagnetic-information-theory-eit-spatial-dof-rayleigh-distance'
title: 'Electromagnetic Information Theory (EIT) Spatial DoF & Rayleigh Distance Bound'
short_title: 'Electromagnetic Information Theory (EIT)…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Caps the maximum number of independent wireless/imaging spatial channels a finite metasurface aperture can ever support, and marks where plane-wave far-field models fail.'
core_equation: 'd_{\text{Rayleigh}} = \frac{2D^2}{\lambda}, \qquad N_{\text{DoF}} \approx \frac{A_{\text{tx}} A_{\text{rx}}}{(\lambda R)^2}'
prerequisites: ['C01']
related_concepts: ['C66', 'C72']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['miller2019', 'direnzo2020']
aliases: []
---
## Exact Bound / Law

$$
d_{\text{Rayleigh}} = \frac{2D^2}{\lambda}, \qquad N_{\text{DoF}} \approx \frac{A_{\text{tx}} A_{\text{rx}}}{(\lambda R)^2}
$$

Canonical formulation established in [@miller2019][@direnzo2020].

## Physical Origin

Diffraction-limited singular values of the Green's function operator

## Quantitative Audit Takeaway

Caps the maximum number of independent wireless/imaging spatial channels a finite metasurface aperture can ever support, and marks where plane-wave far-field models fail.

## Legitimate Workarounds

Larger apertures, higher carrier frequencies, near-field beamfocusing (R < d_{\text{Rayleigh}}), and polarization/frequency multiplexing.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
