---
id: 'L08'
type: 'limit'
slug: 'overlapping-channels-minimum-thickness-limit-why-optics-needs'
title: 'Overlapping-Channels Minimum Thickness Limit ("Why Optics Needs Thickness")'
short_title: 'Overlapping-Channels Minimum Thickness…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Any linear space-variant wave processor (imaging, wide-angle steering, analog computing) requires a strict minimum physical thickness to cross-couple transverse channels—a zero-thickness sheet cannot do arbitrary non-local transformations.'
core_equation: 't_{\min} \propto C \cdot \lambda'
prerequisites: ['C01']
related_concepts: ['C08', 'C56', 'C57']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['miller2023']
aliases: []
---
## Exact Bound / Law

$$
t_{\min} \propto C \cdot \lambda
$$

Canonical formulation established in [@miller2023].

## Physical Origin

Linear-operator singular-value & lateral diffraction spreading bounds

## Quantitative Audit Takeaway

Any linear space-variant wave processor (imaging, wide-angle steering, analog computing) requires a strict minimum physical thickness to cross-couple transverse channels—a zero-thickness sheet cannot do arbitrary non-local transformations.

## Legitimate Workarounds

Cascaded multi-layer metasurfaces / Stacked Intelligent Metasurfaces (SIM) or waveguide-integrated photonic slabs.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
