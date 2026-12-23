---
id: 'C62'
type: 'concept'
slug: 'phase-quantization-theory-gain-loss-parasitic-lobes'
title: 'Phase-Quantization Theory (Gain Loss & Parasitic Lobes)'
short_title: 'Phase-Quantization Theory (Gain Loss &…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Quantifies exact hardware trade-offs: 1-bit loses 3.92\text{ dB} and spawns a mirror lobe under plane-wave feed; 2-bit loses only 0.91\text{ dB}!'
core_equation: '\eta_q(b) = \operatorname{sinc}^2(1/2^b)'
prerequisites: ['C02', 'C22']
related_concepts: ['C66']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['liu2021']
aliases: []
---
## Lead Definition

Quantifies exact hardware trade-offs: 1-bit loses 3.92\text{ dB} and spawns a mirror lobe under plane-wave feed; 2-bit loses only 0.91\text{ dB}! [@liu2021]

## Core Formalism

$$
\eta_q(b) = \operatorname{sinc}^2(1/2^b)
$$

## Why a Metasurface Designer Needs This

Quantifies exact hardware trade-offs: 1-bit loses 3.92\text{ dB} and spawns a mirror lobe under plane-wave feed; 2-bit loses only 0.91\text{ dB}!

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
