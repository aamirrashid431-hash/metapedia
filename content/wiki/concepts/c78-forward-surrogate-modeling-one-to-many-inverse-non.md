---
id: 'C78'
type: 'concept'
slug: 'forward-surrogate-modeling-one-to-many-inverse-non'
title: 'Forward Surrogate Modeling & One-to-Many Inverse Non-Uniqueness'
short_title: 'Forward Surrogate Modeling & One-to-Many…'
domain: 'Domain 8: Computational Modeling, Inverse Design & Experimental Validation Theory'
priority: 'Core'
bloom_level: 'C4'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Explains why naive direct inverse MLPs collapse to averaged, non-working geometries—and why forward surrogates are the right building block.'
core_equation: 'f: \mathbf{x} \mapsto \mathbf{S}(\omega) is many-to-one \implies f^{-1} is ill-posed'
prerequisites: ['C04', 'C07']
related_concepts: []
related_limits: ['L14', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['li2022inv', 'ji2023']
aliases: []
---
## Lead Definition

Explains why naive direct inverse MLPs collapse to averaged, non-working geometries—and why forward surrogates are the right building block. [@li2022inv]

## Core Formalism

$$
f: \mathbf{x} \mapsto \mathbf{S}(\omega) is many-to-one \implies f^{-1} is ill-posed
$$

## Why a Metasurface Designer Needs This

Explains why naive direct inverse MLPs collapse to averaged, non-working geometries—and why forward surrogates are the right building block.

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
