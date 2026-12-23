---
id: 'C02'
type: 'concept'
slug: 'sheet-impedance-surface-admittance-boundary-conditions-ibc'
title: 'Sheet Impedance & Surface Admittance Boundary Conditions (IBC)'
short_title: 'Sheet Impedance & Surface Admittance…'
domain: 'Domain 1: Electromagnetic Foundations, Homogenization & Boundary Formalisms'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Simplest analytical abstraction for single-layer metallic patches, resistive sheets, and absorbers; directly bridges Maxwell to transmission lines.'
core_equation: '\mathbf{E}_{\text{av},t} = \bar{\bar{Z}}_s \cdot \mathbf{J}_s'
prerequisites: ['C01']
related_concepts: ['C04']
related_limits: ['L03', 'L06', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['holloway2012']
aliases: []
---
## Lead Definition

Simplest analytical abstraction for single-layer metallic patches, resistive sheets, and absorbers; directly bridges Maxwell to transmission lines. [@holloway2012]

## Core Formalism

$$
\mathbf{E}_{\text{av},t} = \bar{\bar{Z}}_s \cdot \mathbf{J}_s
$$

## Why a Metasurface Designer Needs This

Simplest analytical abstraction for single-layer metallic patches, resistive sheets, and absorbers; directly bridges Maxwell to transmission lines.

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
