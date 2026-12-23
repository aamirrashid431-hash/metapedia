---
id: 'L09'
type: 'limit'
slug: 'lorentz-reciprocity-unitarity-constraints'
title: 'Lorentz Reciprocity & Unitarity Constraints'
short_title: 'Lorentz Reciprocity & Unitarity Constraints'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'No linear, passive, time-invariant, non-magnetic metasurface can act as a true isolator or violate symmetric TX/RX channel reciprocity, regardless of geometric asymmetry.'
core_equation: '\mathbf{S} = \mathbf{S}^T ; \mathbf{S}^\dagger\mathbf{S} \le \mathbf{I}'
prerequisites: ['C01']
related_concepts: ['C05', 'C40', 'C68']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['caloz2018']
aliases: []
---
## Exact Bound / Law

$$
\mathbf{S} = \mathbf{S}^T ; \mathbf{S}^\dagger\mathbf{S} \le \mathbf{I}
$$

Canonical formulation established in [@caloz2018].

## Physical Origin

Time-reversal symmetry of LTI symmetric Maxwell equations

## Quantitative Audit Takeaway

No linear, passive, time-invariant, non-magnetic metasurface can act as a true isolator or violate symmetric TX/RX channel reciprocity, regardless of geometric asymmetry.

## Legitimate Workarounds

Static magnetic bias (ferrites), intensity-dependent nonlinearity (limited dynamic range), or space-time modulation (PIN-diode STC).

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
