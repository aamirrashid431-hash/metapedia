---
id: 'C21'
type: 'concept'
slug: 'characteristic-mode-analysis-cma'
title: 'Characteristic Mode Analysis (CMA)'
short_title: 'Characteristic Mode Analysis (CMA)'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Reveals natural resonant current modes of a metasurface antenna before adding a feed, turning wideband/CP antenna design into modal engineering.'
core_equation: 'X \mathbf{J}_n = \lambda_n R \mathbf{J}_n,\quad \text{MS}_n = |1 + j\lambda_n|^{-1}'
prerequisites: ['C02', 'C04']
related_concepts: []
related_limits: ['L03', 'L04', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['harrington1971']
aliases: []
---
## Lead Definition

Reveals natural resonant current modes of a metasurface antenna *before* adding a feed, turning wideband/CP antenna design into modal engineering. [@harrington1971]

## Core Formalism

$$
X \mathbf{J}_n = \lambda_n R \mathbf{J}_n,\quad \text{MS}_n = |1 + j\lambda_n|^{-1}
$$

## Why a Metasurface Designer Needs This

Reveals natural resonant current modes of a metasurface antenna *before* adding a feed, turning wideband/CP antenna design into modal engineering.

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
