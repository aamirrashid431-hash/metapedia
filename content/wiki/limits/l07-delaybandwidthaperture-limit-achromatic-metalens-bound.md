---
id: 'L07'
type: 'limit'
slug: 'delaybandwidthaperture-limit-achromatic-metalens-bound'
title: 'Delay–Bandwidth–Aperture Limit (Achromatic Metalens Bound)'
short_title: 'Delay–Bandwidth–Aperture Limit…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Wideband achromatic flat lenses face a rigid three-way trade-off among diameter D, numerical aperture \text{NA}, fractional bandwidth, and pillar height H.'
core_equation: '\Delta\omega \cdot \Delta T \le \kappa \implies \text{FBW} \cdot D \cdot \text{NA} \lesssim \mathcal{O}(n_{\max} H)'
prerequisites: ['C01']
related_concepts: ['C32', 'C52', 'C53']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['presutti2020']
aliases: []
---
## Exact Bound / Law

$$
\Delta\omega \cdot \Delta T \le \kappa \implies \text{FBW} \cdot D \cdot \text{NA} \lesssim \mathcal{O}(n_{\max} H)
$$

Canonical formulation established in [@presutti2020].

## Physical Origin

Causality + finite stored electromagnetic delay in thickness H

## Quantitative Audit Takeaway

Wideband achromatic flat lenses face a rigid three-way trade-off among diameter D, numerical aperture \text{NA}, fractional bandwidth, and pillar height H.

## Legitimate Workarounds

Discrete multi-wavelength focusing instead of continuous achromaticity, refractive-meta hybrids, or computational deblurring co-design.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
