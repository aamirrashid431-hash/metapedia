---
id: 'L05'
type: 'limit'
slug: 'local-power-conservation-bound-for-anomalous-reflection-refraction'
title: 'Local Power-Conservation Bound for Anomalous Reflection/Refraction'
short_title: 'Local Power-Conservation Bound for…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'A naive Generalized-Snell gradient reflector (0^\circ \to \theta_r) cannot exceed 88.9\% at 60^\circ, 76.0\% at 70^\circ, and collapses to 50.4\% at 80^\circ!'
core_equation: '\eta_{\max}(\theta_i \to \theta_r) = \frac{4\cos\theta_i\cos\theta_r}{(\cos\theta_i + \cos\theta_r)^2}'
prerequisites: ['C01']
related_concepts: ['C04', 'C06', 'C25', 'C26']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['asadchy2016', 'mohammadiestakhri2016']
aliases: []
---
## Exact Bound / Law

$$
\eta_{\max}(\theta_i \to \theta_r) = \frac{4\cos\theta_i\cos\theta_r}{(\cos\theta_i + \cos\theta_r)^2}
$$

Canonical formulation established in [@asadchy2016][@mohammadiestakhri2016].

## Physical Origin

Local normal Poynting flux mismatch on passive scalar sheets

## Quantitative Audit Takeaway

A naive Generalized-Snell gradient reflector (0^\circ \to \theta_r) cannot exceed 88.9\% at 60^\circ, 76.0\% at 70^\circ, and collapses to 50.4\% at 80^\circ!

## Legitimate Workarounds

Omega-bianisotropic meta-atoms (\chi_{em} \neq 0), auxiliary evanescent surface waves, or metagratings.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
