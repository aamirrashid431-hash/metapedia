---
id: 'C36'
type: 'concept'
slug: 'polarization-conversion-ratio-pcr-axial-ratio-ar'
title: 'Polarization Conversion Ratio (PCR) & Axial Ratio (AR)'
short_title: 'Polarization Conversion Ratio (PCR) &…'
domain: 'Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Standard quantitative metrics measuring cross-polarization conversion efficiency (linear) and circular-polarization purity across bandwidth and incidence angle.'
core_equation: '\text{PCR} = \frac{|r_{yx}|^2}{|r_{yx}|^2 + |r_{xx}|^2}'
prerequisites: ['C05']
related_concepts: []
related_limits: ['L09']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['rashid2023']
aliases: []
---
## Lead Definition

Standard quantitative metrics measuring cross-polarization conversion efficiency (linear) and circular-polarization purity across bandwidth and incidence angle. [@rashid2023]

## Core Formalism

$$
\text{PCR} = \frac{|r_{yx}|^2}{|r_{yx}|^2 + |r_{xx}|^2}
$$

## Why a Metasurface Designer Needs This

Standard quantitative metrics measuring cross-polarization conversion efficiency (linear) and circular-polarization purity across bandwidth and incidence angle.

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L09]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
