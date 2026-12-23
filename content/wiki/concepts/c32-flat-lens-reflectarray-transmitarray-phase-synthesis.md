---
id: 'C32'
type: 'concept'
slug: 'flat-lens-reflectarray-transmitarray-phase-synthesis'
title: 'Flat Lens / Reflectarray / Transmitarray Phase Synthesis'
short_title: 'Flat Lens / Reflectarray / Transmitarray…'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Core'
bloom_level: 'C5'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Distinguishes diffraction-limited on-axis focusing (hyperbolic profile) from coma-free wide field-of-view imaging (quadratic/doublet profiles).'
core_equation: '\Phi(r) = -k_0(\sqrt{r^2 + F^2} - F)'
prerequisites: ['C04', 'C05']
related_concepts: []
related_limits: ['L04', 'L05', 'L07', 'L08']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['chen2020natrev']
aliases: []
---
## Lead Definition

Distinguishes diffraction-limited on-axis focusing (hyperbolic profile) from coma-free wide field-of-view imaging (quadratic/doublet profiles). [@chen2020natrev]

## Core Formalism

$$
\Phi(r) = -k_0(\sqrt{r^2 + F^2} - F)
$$

## Why a Metasurface Designer Needs This

Distinguishes diffraction-limited on-axis focusing (hyperbolic profile) from coma-free wide field-of-view imaging (quadratic/doublet profiles).

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L04]], [[L05]], [[L07]], [[L08]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
