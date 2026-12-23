---
id: 'C77'
type: 'concept'
slug: 'adjoint-variable-method-topology-optimization'
title: 'Adjoint Variable Method & Topology Optimization'
short_title: 'Adjoint Variable Method & Topology…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Recommended'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Discovers freeform, non-intuitive unit cells and metagratings with thousands of degrees of freedom at constant simulation cost!'
core_equation: 'Exact gradient \partial\mathcal{F}/\partial\varepsilon(\mathbf{r}) = 2\operatorname{Re}[\mathbf{E}_{\text{fwd}}\cdot\mathbf{E}_{\text{adj}}] in 2 runs'
prerequisites: ['C04', 'C07']
related_concepts: []
related_limits: ['L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['li2022inv']
aliases: []
---
## Lead Definition

Discovers freeform, non-intuitive unit cells and metagratings with thousands of degrees of freedom at constant simulation cost! [@li2022inv]

## Core Formalism

$$
Exact gradient \partial\mathcal{F}/\partial\varepsilon(\mathbf{r}) = 2\operatorname{Re}[\mathbf{E}_{\text{fwd}}\cdot\mathbf{E}_{\text{adj}}] in 2 runs
$$

## Why a Metasurface Designer Needs This

Discovers freeform, non-intuitive unit cells and metagratings with thousands of degrees of freedom at constant simulation cost!

## Governing Physical Limits & Cross-Links

In practical metasurface synthesis, this concept operates inside the bounds of [[L14]], [[L15]].

## Planned Full Expansion

- Physical intuition and mechanism with a custom SVG schematic.
- Complete step-by-step mathematical derivation under the $e^{+j\omega t}$ convention and symbol table.
- Quantitative engineering trade-offs (RF/microwave PCB vs. mmWave vs. optical realizations).
- Worked numerical example and literature citations.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline reference entry from the *Master Concept & Limits Shortlister*. |
