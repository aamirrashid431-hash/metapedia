---
id: 'C52'
type: 'concept'
slug: 'phase-vs-group-delay-group-delay-dispersion-gdd'
title: 'Phase vs. Group Delay & Group-Delay Dispersion (GDD)'
short_title: 'Phase vs. Group Delay & Group-Delay…'
domain: 'Domain 6: Dispersion Engineering, Nonlocal Physics & Guided-Wave Metasurfaces'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Essential for broadband achromatic lenses and wideband beamformers—eliminating beam squint and chromatic focal shift.'
core_equation: '\tau_g = -\frac{\partial\Phi}{\partial\omega}, \text{GDD} = -\frac{\partial^2\Phi}{\partial\omega^2}'
prerequisites: ['C04', 'C08']
related_concepts: []
related_limits: ['L07', 'L08', 'L12', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['chen2020natrev']
aliases: []
---
## Lead Definition

Essential for broadband achromatic lenses and wideband beamformers—eliminating beam squint and chromatic focal shift. [@chen2020natrev]

## Core Formalism

$$
\tau_g = -\frac{\partial\Phi}{\partial\omega}, \text{GDD} = -\frac{\partial^2\Phi}{\partial\omega^2}
$$

## Why a Metasurface Designer Needs This

Essential for broadband achromatic lenses and wideband beamformers—eliminating beam squint and chromatic focal shift.

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L07]], [[L08]], [[L12]], [[L13]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
