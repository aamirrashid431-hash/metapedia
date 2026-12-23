---
id: 'C41'
type: 'concept'
slug: 'lorentz-reciprocity-theorem'
title: 'Lorentz Reciprocity Theorem'
short_title: 'Lorentz Reciprocity Theorem'
domain: 'Domain 4: Polarization Algebra, Symmetry Groups & Reciprocity'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Prevents designers from falling for "passive linear one-way isolator" myths—reciprocity guarantees forward/backward channel symmetry unless broken explicitly.'
core_equation: '\mathbf{S} = \mathbf{S}^T for LTI symmetric \bar{\bar{\varepsilon}}, \bar{\bar{\mu}}'
prerequisites: ['C05']
related_concepts: []
related_limits: ['L09']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['caloz2018']
aliases: []
---
## Lead Definition

Prevents designers from falling for "passive linear one-way isolator" myths—reciprocity guarantees forward/backward channel symmetry unless broken explicitly. [@caloz2018]

## Core Formalism

$$
\mathbf{S} = \mathbf{S}^T for LTI symmetric \bar{\bar{\varepsilon}}, \bar{\bar{\mu}}
$$

## Why a Metasurface Designer Needs This

Prevents designers from falling for "passive linear one-way isolator" myths—reciprocity guarantees forward/backward channel symmetry unless broken explicitly.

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
