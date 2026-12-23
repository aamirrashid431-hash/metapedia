---
id: 'L13'
type: 'limit'
slug: 'total-quality-factor-ohmic-dielectric-loss-ceiling'
title: 'Total Quality Factor & Ohmic/Dielectric Loss Ceiling'
short_title: 'Total Quality Factor & Ohmic/Dielectric…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Even when a q-BIC pushes Q_{\text{rad}} \to \infty, FR-4 (\tan\delta \approx 0.02 \implies Q_{\text{abs}} \lesssim 50) caps total measured Q_{\text{tot}}—making ultra-high-Q resonators impossible on lossy substrates!'
core_equation: '\frac{1}{Q_{\text{tot}}} = \frac{1}{Q_{\text{rad}}} + \frac{1}{Q_{\text{abs}}}'
prerequisites: ['C01']
related_concepts: ['C18', 'C54']
related_limits: []
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['koshelev2018']
aliases: []
---
## Exact Bound / Law

$$
\frac{1}{Q_{\text{tot}}} = \frac{1}{Q_{\text{rad}}} + \frac{1}{Q_{\text{abs}}}
$$

Canonical formulation established in [@koshelev2018].

## Physical Origin

Finite metal conductivity (\sigma) and substrate \tan\delta

## Quantitative Audit Takeaway

Even when a q-BIC pushes Q_{\text{rad}} \to \infty, FR-4 (\tan\delta \approx 0.02 \implies Q_{\text{abs}} \lesssim 50) caps total measured Q_{\text{tot}}—making ultra-high-Q resonators impossible on lossy substrates!

## Legitimate Workarounds

Switch to ultra-low-loss substrates (Rogers 5880 \tan\delta \approx 0.0009, quartz, sapphire, high-resistivity Si) for high-Q sensing/filtering.

## Planned Full Expansion

- Formal proof sketch / causal or Poynting-flux derivation.
- Multi-band quantitative audit table and custom SVG trade-off plot.
- Paper-review red flags checklist distinguishing legitimate trade-offs from impossible claims.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
