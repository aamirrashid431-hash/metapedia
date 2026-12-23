---
id: 'L06'
type: 'limit'
slug: 'free-standing-electric-sheet-50-absorption-limit'
title: 'Free-Standing Electric Sheet 50% Absorption Limit'
short_title: 'Free-Standing Electric Sheet 50%…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'An ultrathin, purely electric metasurface suspended in air can never absorb more than 50% of an incident plane wave!'
core_equation: 'A_{\max} = \frac{4(R_s/\eta_0)}{(1 + 2 R_s/\eta_0)^2} \le 0.50'
prerequisites: ['C01']
related_concepts: ['C01', 'C02', 'C43']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['radi2015']
aliases: []
---
## Exact Bound / Law

$$
A_{\max} = \frac{4(R_s/\eta_0)}{(1 + 2 R_s/\eta_0)^2} \le 0.50
$$

Canonical formulation established in [@radi2015].

## Physical Origin

Symmetric radiation of an electric current sheet into both half-spaces

## Quantitative Audit Takeaway

An ultrathin, purely electric metasurface suspended in air can never absorb more than 50% of an incident plane wave!

## Legitimate Workarounds

Add a PEC backing reflector (Salisbury/grounded PCB) or collocate balanced magnetic dipoles (Huygens/bianisotropic absorber) to reach 100\%.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
