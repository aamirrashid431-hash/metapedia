---
id: 'C57'
type: 'concept'
slug: 'modulated-surface-impedance-holographic-leaky-wave-antennas'
title: 'Modulated Surface-Impedance & Holographic Leaky-Wave Antennas'
short_title: 'Modulated Surface-Impedance &…'
domain: 'Domain 6: Dispersion Engineering, Nonlocal Physics & Guided-Wave Metasurfaces'
priority: 'Recommended'
bloom_level: 'C5'
track: 'Deferred (Track C)'
module: '—'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Converts a single planar surface-wave feed into a high-gain, pencil-beam or shaped-beam satellite/5G antenna without a bulky feed horn!'
core_equation: 'X_s(\rho) = X_0 [1 + M \cos(\beta_{\text{sw}}\rho - k_0\rho\sin\theta_0)]'
prerequisites: ['C04', 'C08']
related_concepts: []
related_limits: ['L07', 'L08', 'L12', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['minatti2015']
aliases: []
---
## Lead Definition

Converts a single planar surface-wave feed into a high-gain, pencil-beam or shaped-beam satellite/5G antenna without a bulky feed horn! [@minatti2015]

## Core Formalism

$$
X_s(\rho) = X_0 [1 + M \cos(\beta_{\text{sw}}\rho - k_0\rho\sin\theta_0)]
$$

## Why a Metasurface Designer Needs This

Converts a single planar surface-wave feed into a high-gain, pencil-beam or shaped-beam satellite/5G antenna without a bulky feed horn!

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L07]], [[L08]], [[L12]], [[L13]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
