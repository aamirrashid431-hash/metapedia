---
id: 'C82'
type: 'concept'
slug: 'fabrication-tolerance-erosion-dilation-robust-optimization'
title: 'Fabrication-Tolerance & Erosion/Dilation Robust Optimization'
short_title: 'Fabrication-Tolerance & Erosion/Dilation…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Core'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Prevents "brittle hero designs" that score 99% in CST and collapse in PCB etching or lithography.'
core_equation: ''
prerequisites: ['C04', 'C07']
related_concepts: []
related_limits: ['L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['brongersma2025', 'so2023']
aliases: []
---
## Lead Definition

Prevents "brittle hero designs" that score 99% in CST and collapse in PCB etching or lithography. [@brongersma2025]

## Core Formalism

Min-max optimization over \pm\Delta w etch & \pm\Delta\varepsilon_r substrate drift

## Why a Metasurface Designer Needs This

Prevents "brittle hero designs" that score 99% in CST and collapse in PCB etching or lithography.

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
