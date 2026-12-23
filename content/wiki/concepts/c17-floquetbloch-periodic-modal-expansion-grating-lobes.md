---
id: 'C17'
type: 'concept'
slug: 'floquetbloch-periodic-modal-expansion-grating-lobes'
title: 'Floquet–Bloch Periodic Modal Expansion & Grating Lobes'
short_title: 'Floquet–Bloch Periodic Modal Expansion &…'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Essential for periodic unit-cell simulation, oblique-angle stability, and preventing unwanted higher-order diffraction channels.'
core_equation: '\mathbf{k}_{t,mn} = \mathbf{k}_{t,0} + \frac{2\pi m}{p_x}\hat{x} + \frac{2\pi n}{p_y}\hat{y}'
prerequisites: ['C02', 'C04']
related_concepts: []
related_limits: ['L03', 'L04', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['holloway2012']
aliases: []
---
## Lead Definition

Essential for periodic unit-cell simulation, oblique-angle stability, and preventing unwanted higher-order diffraction channels. [@holloway2012]

## Core Formalism

$$
\mathbf{k}_{t,mn} = \mathbf{k}_{t,0} + \frac{2\pi m}{p_x}\hat{x} + \frac{2\pi n}{p_y}\hat{y}
$$

## Why a Metasurface Designer Needs This

Essential for periodic unit-cell simulation, oblique-angle stability, and preventing unwanted higher-order diffraction channels.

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
