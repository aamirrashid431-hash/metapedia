---
id: 'C15'
type: 'concept'
slug: 'temporal-coupled-mode-theory-tcmt'
title: 'Temporal Coupled-Mode Theory (TCMT)'
short_title: 'Temporal Coupled-Mode Theory (TCMT)'
domain: 'Domain 2: Resonant Physics, Multipoles, Floquet Modes & Equivalent Circuits'
priority: 'Recommended'
bloom_level: 'C4'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Analytical workhorse for predicting reflection/transmission/absorption spectra, critical coupling (\gamma_r = \gamma_a), and multi-mode interference.'
core_equation: '\frac{da}{dt} = (j\omega_0 - \gamma_r - \gamma_a)a + \kappa^T s_+'
prerequisites: ['C02', 'C04']
related_concepts: []
related_limits: ['L03', 'L04', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['fan2003']
aliases: []
---
## Lead Definition

Analytical workhorse for predicting reflection/transmission/absorption spectra, critical coupling (\gamma_r = \gamma_a), and multi-mode interference. [@fan2003]

## Core Formalism

$$
\frac{da}{dt} = (j\omega_0 - \gamma_r - \gamma_a)a + \kappa^T s_+
$$

## Why a Metasurface Designer Needs This

Analytical workhorse for predicting reflection/transmission/absorption spectra, critical coupling (\gamma_r = \gamma_a), and multi-mode interference.

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L03]], [[L04]], [[L13]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
