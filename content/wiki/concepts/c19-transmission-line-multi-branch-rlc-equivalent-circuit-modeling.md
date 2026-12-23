---
id: 'C19'
type: 'concept'
slug: 'transmission-line-multi-branch-rlc-equivalent-circuit-modeling'
title: 'Transmission-Line & Multi-Branch RLC Equivalent Circuit Modeling (ECM)'
short_title: 'Transmission-Line & Multi-Branch RLC…'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Core'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Gives RF engineers instant physical intuition, Smith Chart matching trajectories, and sub-millisecond design screening (implemented in MetaLab!).'
core_equation: 'Y_{\text{in}} = \sum (R_m + j\omega L_m + \frac{1}{j\omega C_m})^{-1} + Y_d'
prerequisites: ['C02', 'C04']
related_concepts: []
related_limits: ['L03', 'L04', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['wang2023']
aliases: []
---
## Lead Definition

Gives RF engineers instant physical intuition, Smith Chart matching trajectories, and sub-millisecond design screening (implemented in MetaLab!). [@wang2023]

## Core Formalism

$$
Y_{\text{in}} = \sum (R_m + j\omega L_m + \frac{1}{j\omega C_m})^{-1} + Y_d
$$

## Why a Metasurface Designer Needs This

Gives RF engineers instant physical intuition, Smith Chart matching trajectories, and sub-millisecond design screening (implemented in MetaLab!).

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
