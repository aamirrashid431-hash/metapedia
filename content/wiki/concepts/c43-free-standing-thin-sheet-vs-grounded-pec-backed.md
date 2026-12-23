---
id: 'C43'
type: 'concept'
slug: 'free-standing-thin-sheet-vs-grounded-pec-backed'
title: 'Free-Standing Thin-Sheet vs. Grounded (PEC-Backed) Absorbers'
short_title: 'Free-Standing Thin-Sheet vs. Grounded…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Establishes the absorption energy balance with and without a ground plane—directly explaining why a purely electric sheet suspended in air tops out at 50% absorption (L06).'
core_equation: 'A = 1 - |S_{11}|^2 - |S_{21}|^2 \quad (\text{PEC: } T = 0)'
prerequisites: ['C02', 'C10']
related_concepts: []
related_limits: ['L01', 'L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['radi2015']
aliases: []
---
## Lead Definition

Establishes the absorption energy balance with and without a ground plane—directly explaining why a purely electric sheet suspended in air tops out at 50% absorption (L06). [@radi2015]

## Core Formalism

$$
A = 1 - |S_{11}|^2 - |S_{21}|^2 \quad (\text{PEC: } T = 0)
$$

## Why a Metasurface Designer Needs This

Establishes the absorption energy balance with and without a ground plane—directly explaining why a purely electric sheet suspended in air tops out at 50% absorption (L06).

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
