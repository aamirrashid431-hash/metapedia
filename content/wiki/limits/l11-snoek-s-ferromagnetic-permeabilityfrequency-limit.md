---
id: 'L11'
type: 'limit'
slug: 'snoek-s-ferromagnetic-permeabilityfrequency-limit'
title: 'Snoek''s Ferromagnetic Permeability–Frequency Limit'
short_title: 'Snoek''s Ferromagnetic…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Limits how much magnetic loading (\mu_s > 1) can shrink a Rozanov-bound absorber at X/Ku/mmWave bands—above a few GHz, isotropic ferrite \mu_s rolls off rapidly!'
core_equation: '(\mu_s - 1)\, f_r = \frac{2}{3}\gamma M_s'
prerequisites: ['C01']
related_concepts: ['C45', 'C46', 'C49']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['snoek1948']
aliases: []
---
## Exact Bound / Law

$$
(\mu_s - 1)\, f_r = \frac{2}{3}\gamma M_s
$$

Canonical formulation established in [@snoek1948].

## Physical Origin

Gyromagnetic spin precession in isotropic polycrystalline ferrites

## Quantitative Audit Takeaway

Limits how much magnetic loading (\mu_s > 1) can shrink a Rozanov-bound absorber at X/Ku/mmWave bands—above a few GHz, isotropic ferrite \mu_s rolls off rapidly!

## Legitimate Workarounds

Planar hexagonal ferrites (higher in-plane anisotropy field) or accept non-magnetic thickness budgets at X/Ku/mmWave.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
