---
id: 'L12'
type: 'limit'
slug: 'local-conservation-optical-response-bounds-in-absorptive-media'
title: 'Local Conservation & Optical-Response Bounds in Absorptive Media'
short_title: 'Local Conservation & Optical-Response…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Establishes shape-independent upper bounds on scattering, absorption, Purcell enhancement, and near-field coupling given only material permittivity χ(ω) and bounding volume V.'
core_equation: '\sigma_{\text{abs/ext}} \le \frac{\omega}{c} V \frac{|\chi|^2}{\operatorname{Im}\chi}'
prerequisites: ['C01']
related_concepts: ['C12', 'C17', 'C54']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['miller2016']
aliases: []
---
## Exact Bound / Law

$$
\sigma_{\text{abs/ext}} \le \frac{\omega}{c} V \frac{|\chi|^2}{\operatorname{Im}\chi}
$$

Canonical formulation established in [@miller2016].

## Physical Origin

Poynting's theorem and quadratic local conservation laws (QCQP) over material susceptibility χ(ω).

## Quantitative Audit Takeaway

Establishes shape-independent upper bounds on scattering, absorption, Purcell enhancement, and near-field coupling given only material permittivity χ(ω) and bounding volume V.

## Legitimate Workarounds

Choose higher |χ|²/Im(χ) plasmonic/dielectric materials, expand bounding volume V, or operate near low-loss dielectric resonances.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
