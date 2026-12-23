---
id: 'L04'
type: 'limit'
slug: 'floquet-grating-lobe-spatial-nyquist-limit'
title: 'Floquet Grating-Lobe & Spatial Nyquist Limit'
short_title: 'Floquet Grating-Lobe & Spatial Nyquist Limit'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'At \theta = 45^\circ, periodicity must stay below 0.586\lambda_{\min} (and ideally \le \lambda_{\min}/4 to suppress evanescent Wood–Rayleigh glitches).'
core_equation: 'p < \frac{\lambda_0}{1 + \sin\theta} ,\quad p < \frac{\lambda_0}{2}'
prerequisites: ['C01']
related_concepts: ['C07', 'C23', 'C25']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['holloway2012']
aliases: []
---
## Exact Bound / Law

$$
p < \frac{\lambda_0}{1 + \sin\theta} ,\quad p < \frac{\lambda_0}{2}
$$

Canonical formulation established in [@holloway2012].

## Physical Origin

Periodic spatial sampling of tangential wavevector k_t

## Quantitative Audit Takeaway

At \theta = 45^\circ, periodicity must stay below 0.586\lambda_{\min} (and ideally \le \lambda_{\min}/4 to suppress evanescent Wood–Rayleigh glitches).

## Legitimate Workarounds

Folded/meandered sub-wavelength resonators, high-\varepsilon_r miniaturization, or deliberate metagrating channel control.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
