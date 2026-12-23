---
id: 'L10'
type: 'limit'
slug: 'digital-phase-quantization-efficiency-sidelobe-bound'
title: 'Digital Phase-Quantization Efficiency & Sidelobe Bound'
short_title: 'Digital Phase-Quantization Efficiency &…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'baseline'
last_updated: '2026-12-23'
summary: '1-bit: 40.5\% (−3.92 dB) + equal parasitic mirror lobe under plane-wave feed; 2-bit: 81.1\% (−0.91 dB); 3-bit: 95.0\% (−0.22 dB).'
core_equation: '\eta_q(b) = \operatorname{sinc}^2\!\left(\frac{1}{2^b}\right) = \left[\frac{\sin(\pi/2^b)}{\pi/2^b}\right]^2'
prerequisites: ['C01']
related_concepts: ['C66', 'C67']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['liu2021', 'cui2014']
aliases: []
---
## Exact Bound / Law

$$
\eta_q(b) = \operatorname{sinc}^2\!\left(\frac{1}{2^b}\right) = \left[\frac{\sin(\pi/2^b)}{\pi/2^b}\right]^2
$$

Canonical formulation established in [@liu2021][@cui2014].

## Physical Origin

Fourier harmonics of staircase phase approximation

## Quantitative Audit Takeaway

1-bit: 40.5\% (−3.92 dB) + equal parasitic mirror lobe under plane-wave feed; 2-bit: 81.1\% (−0.91 dB); 3-bit: 95.0\% (−0.22 dB).

## Legitimate Workarounds

Use 2-bit coding for best gain/bias trade-off, or illuminate a 1-bit panel with a spherical horn / random phase offset to break mirror-lobe symmetry.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
