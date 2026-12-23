---
id: 'C47'
type: 'concept'
slug: 'critical-coupling-coherent-perfect-absorption-cpa'
title: 'Critical Coupling & Coherent Perfect Absorption (CPA)'
short_title: 'Critical Coupling & Coherent Perfect…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Core'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Unifies impedance matching (Z_{\text{in}} = \eta_0) with resonator damping theory—showing why both under-damped and over-damped resonators reflect energy!'
core_equation: '\gamma_{\text{rad}} = \gamma_{\text{loss}}'
prerequisites: ['C02', 'C10']
related_concepts: ['C43']
related_limits: ['L01', 'L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['radi2015']
aliases: []
---
## Lead Definition

Unifies impedance matching (Z_{\text{in}} = \eta_0) with resonator damping theory—showing why *both* under-damped and over-damped resonators reflect energy! [@radi2015]

## Core Formalism

$$
\gamma_{\text{rad}} = \gamma_{\text{loss}}
$$

## Why a Metasurface Designer Needs This

Unifies impedance matching (Z_{\text{in}} = \eta_0) with resonator damping theory—showing why *both* under-damped and over-damped resonators reflect energy!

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
