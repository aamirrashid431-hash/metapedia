---
id: 'C05'
type: 'concept'
slug: 'surface-susceptibility-tensors'
title: 'Surface Susceptibility Tensors'
short_title: 'Surface Susceptibility Tensors'
domain: 'Domain 1: Electromagnetic Foundations, Homogenization & Boundary Formalisms'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Encodes electric, magnetic, and magnetoelectric responses in 36 tensor components—the modern universal language of metasurface synthesis.'
core_equation: '\mathbf{P} = \varepsilon_0 \bar{\bar{\chi}}_{ee}\mathbf{E}_{\text{av}} + \frac{1}{c_0}\bar{\bar{\chi}}_{em}\mathbf{H}_{\text{av}} (and \mathbf{M})'
prerequisites: ['C01']
related_concepts: ['C04']
related_limits: ['L03', 'L06', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['achouri2015']
aliases: []
---
## Lead Definition

Encodes electric, magnetic, and magnetoelectric responses in 36 tensor components—the modern universal language of metasurface synthesis. [@achouri2015]

## Core Formalism

$$
\mathbf{P} = \varepsilon_0 \bar{\bar{\chi}}_{ee}\mathbf{E}_{\text{av}} + \frac{1}{c_0}\bar{\bar{\chi}}_{em}\mathbf{H}_{\text{av}} (and \mathbf{M})
$$

## Why a Metasurface Designer Needs This

Encodes electric, magnetic, and magnetoelectric responses in 36 tensor components—the modern universal language of metasurface synthesis.

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L03]], [[L06]], [[L13]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
