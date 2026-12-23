---
id: 'C66'
type: 'concept'
slug: 'ris-cascaded-channel-product-distance-path-loss'
title: 'RIS Cascaded Channel & Product-Distance Path Loss'
short_title: 'RIS Cascaded Channel & Product-Distance…'
domain: 'Domain 7: Active, Programmable, Space-Time & 6G RIS Theory'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 4: 6G RIS, Coding, Space-Time & CMA Antennas'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Explains why passive RIS suffers severe double path loss at midpoint and must be electrically large or deployed close to Tx/Rx.'
core_equation: 'P_r \propto \frac{G_t G_r N^2}{(4\pi)^3 d_1^2 d_2^2}'
prerequisites: ['C02', 'C22']
related_concepts: []
related_limits: ['L09', 'L10', 'L14']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['direnzo2020']
aliases: []
---
## Lead Definition

Explains why passive RIS suffers severe double path loss at midpoint and must be electrically large or deployed close to Tx/Rx. [@direnzo2020]

## Core Formalism

$$
P_r \propto \frac{G_t G_r N^2}{(4\pi)^3 d_1^2 d_2^2}
$$

## Why a Metasurface Designer Needs This

Explains why passive RIS suffers severe double path loss at midpoint and must be electrically large or deployed close to Tx/Rx.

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
