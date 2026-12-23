---
id: 'L03'
type: 'limit'
slug: 'chuharringtongustafsson-electrically-small-resonator-q-limit'
title: 'Chu–Harrington–Gustafsson Electrically Small Resonator Q Limit'
short_title: 'Chu–Harrington–Gustafsson Electrically…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Shrinking a unit-cell meta-atom to ka = 0.3 forces Q_{\min} \ge 40.4 (and Q_{\min} \ge 130 at ka = 0.2), severely capping passive fractional bandwidth (\text{FBW} \propto 1/Q).'
core_equation: 'Q_{\min} \approx \frac{1}{(ka)^3} + \frac{1}{ka} ,\quad Shape-generalized via polarizability dyadics \gamma_e, \gamma_m'
prerequisites: ['C01']
related_concepts: ['C07', 'C12', 'C15', 'C21']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['chu1948', 'gustafsson2007']
aliases: []
---
## Exact Bound / Law

$$
Q_{\min} \approx \frac{1}{(ka)^3} + \frac{1}{ka} ,\quad Shape-generalized via polarizability dyadics \gamma_e, \gamma_m
$$

Canonical formulation established in [@chu1948][@gustafsson2007].

## Physical Origin

Stored reactive near-field energy vs. radiated power

## Quantitative Audit Takeaway

Shrinking a unit-cell meta-atom to ka = 0.3 forces Q_{\min} \ge 40.4 (and Q_{\min} \ge 130 at ka = 0.2), severely capping passive fractional bandwidth (\text{FBW} \propto 1/Q).

## Legitimate Workarounds

Exciting simultaneous TE + TM (electric + magnetic) modes halves Q_{\min}; utilizing full planar area (Gustafsson planar bound); multi-resonance merging.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
