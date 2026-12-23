---
id: 'L02'
type: 'limit'
slug: 'bodefano-broadband-matching-limit'
title: 'Bode–Fano Broadband Matching Limit'
short_title: 'Bode–Fano Broadband Matching Limit'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Sets a hard ceiling on the product of reflection depth and fractional bandwidth for any resonant meta-atom matched via a passive lossless network.'
core_equation: '\int_0^\infty \ln\left|\frac{1}{\Gamma(\omega)}\right|\,d\omega \le \frac{\pi}{RC}'
prerequisites: ['C01']
related_concepts: ['C19', 'C44', 'C46']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['fano1950', 'rozanov2000']
aliases: []
---
## Exact Bound / Law

$$
\int_0^\infty \ln\left|\frac{1}{\Gamma(\omega)}\right|\,d\omega \le \frac{\pi}{RC}
$$

Canonical formulation established in [@fano1950][@rozanov2000].

## Physical Origin

Analyticity & passivity of lossless reciprocal matching networks driving a parallel RC load.

## Quantitative Audit Takeaway

Sets a hard ceiling on the product of reflection depth and fractional bandwidth for any resonant meta-atom matched via a passive lossless network.

## Legitimate Workarounds

Accept higher in-band ripple (Chebyshev response), introduce controlled ohmic damping, or merge staggered coupled resonances.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
