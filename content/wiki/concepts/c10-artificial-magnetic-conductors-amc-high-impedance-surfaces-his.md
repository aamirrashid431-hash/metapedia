---
id: 'C10'
type: 'concept'
slug: 'artificial-magnetic-conductors-amc-high-impedance-surfaces-his'
title: 'Artificial Magnetic Conductors (AMC) & High-Impedance Surfaces (HIS)'
short_title: 'Artificial Magnetic Conductors (AMC) &…'
domain: 'Domain 1: Electromagnetic Foundations, Homogenization & Boundary Formalisms'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Enables ultra-low-profile antennas (h \ll \lambda/4) mounted directly above a ground plane without destructive image-current cancellation.'
core_equation: '\Gamma = +1 (0^\circ reflection phase), Z_s \to \infty'
prerequisites: ['C01']
related_concepts: ['C04']
related_limits: ['L03', 'L06', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['sievenpiper1999']
aliases: []
---
## Lead Definition

Enables ultra-low-profile antennas (h \ll \lambda/4) mounted directly above a ground plane without destructive image-current cancellation. [@sievenpiper1999]

## Core Formalism

$$
\Gamma = +1 (0^\circ reflection phase), Z_s \to \infty
$$

## Why a Metasurface Designer Needs This

Enables ultra-low-profile antennas (h \ll \lambda/4) mounted directly above a ground plane without destructive image-current cancellation.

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
