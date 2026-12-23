---
id: 'C48'
type: 'concept'
slug: 'oblique-incidence-te-tm-splitting-dielectric-refraction-stabilization'
title: 'Oblique-Incidence TE/TM Splitting & Dielectric Refraction Stabilization'
short_title: 'Oblique-Incidence TE/TM Splitting &…'
domain: 'Domain 5: Absorption, Impedance Matching & RCS / Stealth Engineering'
priority: 'Core'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 3: Polarization, Absorbers, Oblique & Rozanov'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Core real-world design discipline: explains why high-\varepsilon_r thin substrates and sub-wavelength unit cells keep hardware stable past 45^\circ\text{–}60^\circ.'
core_equation: '\eta_{\text{TE}} = \eta_0/\cos\theta, \eta_{\text{TM}} = \eta_0\cos\theta, \phi_{\text{rt}} = 2k_0h\sqrt{\varepsilon_r - \sin^2\theta}'
prerequisites: ['C02', 'C10']
related_concepts: ['C43']
related_limits: ['L01', 'L02', 'L06', 'L11']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['wang2023']
aliases: []
---
## Lead Definition

Core real-world design discipline: explains why high-\varepsilon_r thin substrates and sub-wavelength unit cells keep hardware stable past 45^\circ\text{–}60^\circ. [@wang2023]

## Core Formalism

$$
\eta_{\text{TE}} = \eta_0/\cos\theta, \eta_{\text{TM}} = \eta_0\cos\theta, \phi_{\text{rt}} = 2k_0h\sqrt{\varepsilon_r - \sin^2\theta}
$$

## Why a Metasurface Designer Needs This

Core real-world design discipline: explains why high-\varepsilon_r thin substrates and sub-wavelength unit cells keep hardware stable past 45^\circ\text{–}60^\circ.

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
