---
id: 'C74'
type: 'concept'
slug: 'floquet-port-setup-de-embedding-master-slave-boundaries'
title: 'Floquet Port Setup, De-Embedding & Master/Slave Boundaries'
short_title: 'Floquet Port Setup, De-Embedding &…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Prevents the #1 student simulation mistake in CST/HFSS: wrong reference-plane de-embedding or missing higher-order Floquet modes at oblique angles!'
core_equation: 'Periodic phase shift \mathbf{E}(\mathbf{r}+\mathbf{p}) = \mathbf{E}(\mathbf{r})e^{-j\mathbf{k}_t\cdot\mathbf{p}}'
prerequisites: ['C04', 'C07']
related_concepts: []
related_limits: ['L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['holloway2012']
aliases: []
---
## Lead Definition

Prevents the #1 student simulation mistake in CST/HFSS: wrong reference-plane de-embedding or missing higher-order Floquet modes at oblique angles! [@holloway2012]

## Core Formalism

$$
Periodic phase shift \mathbf{E}(\mathbf{r}+\mathbf{p}) = \mathbf{E}(\mathbf{r})e^{-j\mathbf{k}_t\cdot\mathbf{p}}
$$

## Why a Metasurface Designer Needs This

Prevents the #1 student simulation mistake in CST/HFSS: wrong reference-plane de-embedding or missing higher-order Floquet modes at oblique angles!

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
