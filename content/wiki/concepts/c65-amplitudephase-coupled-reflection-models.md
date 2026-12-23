---
id: 'C65'
type: 'concept'
slug: 'amplitudephase-coupled-reflection-models'
title: 'Amplitude–Phase Coupled Reflection Models'
short_title: 'Amplitude–Phase Coupled Reflection Models'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Replaces naive unit-modulus |Γ| = 1 assumptions with realistic resonant-varactor insertion-loss dip near resonance.'
core_equation: '\beta(\theta) = (1 - \beta_{\min})\left(\frac{\sin(\theta - \phi) + 1}{2}\right)^\alpha + \beta_{\min}'
prerequisites: ['C02', 'C22']
related_concepts: ['C66']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['abeywickrama2020']
aliases: []
---
## Lead Definition

Replaces naive unit-modulus |Γ| = 1 assumptions with realistic resonant-varactor insertion-loss dip near resonance. [@abeywickrama2020]

## Core Formalism

$$
\beta(\theta) = (1 - \beta_{\min})\left(\frac{\sin(\theta - \phi) + 1}{2}\right)^\alpha + \beta_{\min}
$$

## Why a Metasurface Designer Needs This

Replaces naive unit-modulus |Γ| = 1 assumptions with realistic resonant-varactor insertion-loss dip near resonance.

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L09]], [[L10]], [[L14]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
