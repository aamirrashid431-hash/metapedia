---
id: 'C22'
type: 'concept'
slug: 'conductor-skin-depth-dielectric-loss-physics'
title: 'Conductor Skin Depth & Dielectric Loss Physics'
short_title: 'Conductor Skin Depth & Dielectric Loss…'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Core'
bloom_level: 'C3'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Distinguishes useful dissipation (absorbers) from parasitic insertion loss (reflectarrays/RIS/metalenses) across GHz, THz, and optical bands.'
core_equation: '\delta = \sqrt{2/(\omega\mu\sigma)}, \tilde{\varepsilon}_r = \varepsilon_r(1 - j\tan\delta)'
prerequisites: ['C02', 'C04']
related_concepts: []
related_limits: ['L03', 'L04', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['glybovski2016']
aliases: []
---
## Lead Definition

Distinguishes useful dissipation (absorbers) from parasitic insertion loss (reflectarrays/RIS/metalenses) across GHz, THz, and optical bands. [@glybovski2016]

## Core Formalism

$$
\delta = \sqrt{2/(\omega\mu\sigma)}, \tilde{\varepsilon}_r = \varepsilon_r(1 - j\tan\delta)
$$

## Why a Metasurface Designer Needs This

Distinguishes useful dissipation (absorbers) from parasitic insertion loss (reflectarrays/RIS/metalenses) across GHz, THz, and optical bands.

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L03]], [[L04]], [[L13]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
