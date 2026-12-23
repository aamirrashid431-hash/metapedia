---
id: 'C72'
type: 'concept'
slug: 'frequency-diverse-dynamic-apertures-for-computational-microwave-imaging'
title: 'Frequency-Diverse & Dynamic Apertures for Computational Microwave Imaging'
short_title: 'Frequency-Diverse & Dynamic Apertures…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Replaces hundreds of costly phased-array T/R modules with leaky-wave metasurface antennas + compressed-sensing image reconstruction.'
core_equation: '\mathbf{g} = \mathbf{H}\mathbf{f} + \mathbf{n} (low-coherence sensing matrix \mathbf{H})'
prerequisites: ['C02', 'C22']
related_concepts: ['C66']
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['imani2020']
aliases: []
---
## Lead Definition

Replaces hundreds of costly phased-array T/R modules with leaky-wave metasurface antennas + compressed-sensing image reconstruction. [@imani2020]

## Core Formalism

$$
\mathbf{g} = \mathbf{H}\mathbf{f} + \mathbf{n} (low-coherence sensing matrix \mathbf{H})
$$

## Why a Metasurface Designer Needs This

Replaces hundreds of costly phased-array T/R modules with leaky-wave metasurface antennas + compressed-sensing image reconstruction.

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
