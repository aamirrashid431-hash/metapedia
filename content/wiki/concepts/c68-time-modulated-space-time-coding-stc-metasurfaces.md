---
id: 'C68'
type: 'concept'
slug: 'time-modulated-space-time-coding-stc-metasurfaces'
title: 'Time-Modulated & Space-Time-Coding (STC) Metasurfaces'
short_title: 'Time-Modulated & Space-Time-Coding (STC)…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Extends metasurfaces into the 4th dimension (time), unlocking independent spatial steering of harmonic sidebands f_0 + m f_m.'
core_equation: '\Gamma(x, y, t) = \sum_{m=-\infty}^{\infty} a_m(x,y) e^{j 2\pi m f_m t}'
prerequisites: ['C02', 'C22']
related_concepts: ['C66']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['zhang2018', 'zhang2021']
aliases: []
---
## Lead Definition

Extends metasurfaces into the 4th dimension (time), unlocking independent spatial steering of harmonic sidebands f_0 + m f_m. [@zhang2018]

## Core Formalism

$$
\Gamma(x, y, t) = \sum_{m=-\infty}^{\infty} a_m(x,y) e^{j 2\pi m f_m t}
$$

## Why a Metasurface Designer Needs This

Extends metasurfaces into the 4th dimension (time), unlocking independent spatial steering of harmonic sidebands f_0 + m f_m.

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L09]], [[L10]], [[L14]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
