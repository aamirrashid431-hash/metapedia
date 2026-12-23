---
id: 'C44'
type: 'concept'
slug: 'salisbury-screen-quarter-wave-interference-theory'
title: 'Salisbury Screen & Quarter-Wave Interference Theory'
short_title: 'Salisbury Screen & Quarter-Wave…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'The canonical textbook baseline for all RF absorbers; cleanly demonstrates parallel admittance cancellation on the Smith Chart.'
core_equation: 'R_s = \eta_0, h = \lambda_d / 4'
prerequisites: ['C02', 'C10']
related_concepts: ['C43']
related_limits: ['L01', 'L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['wang2023']
aliases: []
---
## Lead Definition

The canonical textbook baseline for all RF absorbers; cleanly demonstrates parallel admittance cancellation on the Smith Chart. [@wang2023]

## Core Formalism

$$
R_s = \eta_0, h = \lambda_d / 4
$$

## Why a Metasurface Designer Needs This

The canonical textbook baseline for all RF absorbers; cleanly demonstrates parallel admittance cancellation on the Smith Chart.

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L01]], [[L02]], [[L06]], [[L11]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
