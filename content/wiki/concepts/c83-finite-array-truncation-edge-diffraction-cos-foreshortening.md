---
id: 'C83'
type: 'concept'
slug: 'finite-array-truncation-edge-diffraction-cos-foreshortening'
title: 'Finite-Array Truncation, Edge Diffraction & cos θ Foreshortening'
short_title: 'Finite-Array Truncation, Edge…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Explains why infinite-Floquet simulations diverge from real anechoic-chamber prototypes at \theta = 45^\circ\text{–}60^\circ.'
core_equation: ''
prerequisites: ['C04', 'C07']
related_concepts: []
related_limits: ['L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['brongersma2025']
aliases: []
---
## Lead Definition

Explains why infinite-Floquet simulations diverge from real anechoic-chamber prototypes at \theta = 45^\circ\text{–}60^\circ. [@brongersma2025]

## Core Formalism

Projected aperture L_{\text{eff}} = L\cos\theta; minimum size \sim 8\text{–}10\lambda_0

## Why a Metasurface Designer Needs This

Explains why infinite-Floquet simulations diverge from real anechoic-chamber prototypes at \theta = 45^\circ\text{–}60^\circ.

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L14]], [[L15]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
