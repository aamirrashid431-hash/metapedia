---
id: 'C50'
type: 'concept'
slug: 'chessboard-180-phase-cancellation-coding-diffusion-surfaces'
title: 'Chessboard 180° Phase-Cancellation & Coding Diffusion Surfaces'
short_title: 'Chessboard 180° Phase-Cancellation &…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Reduces monostatic radar cross-section across ultra-wide bands in ultra-thin lossless PCBs by scattering energy away from boresight.'
core_equation: '\text{RCS}_{\text{red}} = 10\log_{10}\left|\frac{R_1 + R_2}{2}\right|^2'
prerequisites: ['C02', 'C10']
related_concepts: ['C43']
related_limits: ['L01', 'L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['cui2014', 'yang2025']
aliases: []
---
## Lead Definition

Reduces monostatic radar cross-section across ultra-wide bands in ultra-thin lossless PCBs by scattering energy away from boresight. [@cui2014]

## Core Formalism

$$
\text{RCS}_{\text{red}} = 10\log_{10}\left|\frac{R_1 + R_2}{2}\right|^2
$$

## Why a Metasurface Designer Needs This

Reduces monostatic radar cross-section across ultra-wide bands in ultra-thin lossless PCBs by scattering energy away from boresight.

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
