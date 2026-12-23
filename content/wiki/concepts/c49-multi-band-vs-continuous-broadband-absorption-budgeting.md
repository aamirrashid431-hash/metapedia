---
id: 'C49'
type: 'concept'
slug: 'multi-band-vs-continuous-broadband-absorption-budgeting'
title: 'Multi-Band vs. Continuous Broadband Absorption Budgeting'
short_title: 'Multi-Band vs. Continuous Broadband…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Explains how compact single-layer FR-4 cells achieve 4–6 discrete bands across 2–19 GHz without violating Rozanov''s thickness bound (L01).'
core_equation: '\int_0^\infty \ln\left|\frac{1}{\Gamma(\lambda)}\right|\,d\lambda \le 2\pi^2 \sum_i \mu_{s,i} d_i'
prerequisites: ['C02', 'C10']
related_concepts: ['C43']
related_limits: ['L01', 'L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['rozanov2000', 'rashid2026']
aliases: []
---
## Lead Definition

Explains how compact single-layer FR-4 cells achieve 4–6 discrete bands across 2–19 GHz without violating Rozanov's thickness bound (L01). [@rozanov2000]

## Core Formalism

$$
\int_0^\infty \ln\left|\frac{1}{\Gamma(\lambda)}\right|\,d\lambda \le 2\pi^2 \sum_i \mu_{s,i} d_i
$$

## Why a Metasurface Designer Needs This

Explains how compact single-layer FR-4 cells achieve 4–6 discrete bands across 2–19 GHz without violating Rozanov's thickness bound (L01).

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
