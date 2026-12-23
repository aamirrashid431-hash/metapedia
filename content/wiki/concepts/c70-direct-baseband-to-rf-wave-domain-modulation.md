---
id: 'C70'
type: 'concept'
slug: 'direct-baseband-to-rf-wave-domain-modulation'
title: 'Direct Baseband-to-RF Wave-Domain Modulation'
short_title: 'Direct Baseband-to-RF Wave-Domain Modulation'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Advanced'
bloom_level: 'C5'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Eliminates RF mixers, DACs, and phase-shifter networks for simplified metasurface-based wireless transmitters.'
core_equation: ''
prerequisites: ['C02', 'C22']
related_concepts: ['C66']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['zhang2021']
aliases: []
---
## Lead Definition

Eliminates RF mixers, DACs, and phase-shifter networks for simplified metasurface-based wireless transmitters. [@zhang2021]

## Core Formalism

Constellation mapping (BPSK/QPSK/16-QAM) directly onto harmonic reflection coefficients

## Why a Metasurface Designer Needs This

Eliminates RF mixers, DACs, and phase-shifter networks for simplified metasurface-based wireless transmitters.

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
