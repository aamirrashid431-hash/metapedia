---
id: 'L15'
type: 'limit'
slug: 'finite-aperture-truncation-inverse-design-feasibility-robustness-pareto'
title: 'Finite-Aperture Truncation & Inverse-Design Feasibility/Robustness Pareto Front'
short_title: 'Finite-Aperture Truncation &…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Infinite-periodic Floquet performance degrades rapidly on undersized panels; chasing peak nominal performance in optimization increases fabrication-tolerance sensitivity (Pareto trade-off).'
core_equation: 'L \cos\theta \gtrsim 8\text{–}10\lambda_0'
prerequisites: ['C01']
related_concepts: ['C79', 'C80', 'C82', 'C83', 'C84']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['brongersma2025', 'li2022inv']
aliases: []
---
## Exact Bound / Law

$$
L \cos\theta \gtrsim 8\text{–}10\lambda_0
$$

Canonical formulation established in [@brongersma2025][@li2022inv].

## Physical Origin

Edge diffraction + non-convex many-to-one mapping + manufacturing noise

## Quantitative Audit Takeaway

Infinite-periodic Floquet performance degrades rapidly on undersized panels; chasing peak nominal performance in optimization increases fabrication-tolerance sensitivity (Pareto trade-off).

## Legitimate Workarounds

Time-domain VNA gating, 8\text{–}10\lambda_0 prototype panels, erosion/dilation-aware robust optimization, and physics-constrained AI priors.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
