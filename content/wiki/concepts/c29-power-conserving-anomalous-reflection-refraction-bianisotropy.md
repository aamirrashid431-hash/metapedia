---
id: 'C29'
type: 'concept'
slug: 'power-conserving-anomalous-reflection-refraction-bianisotropy'
title: 'Power-Conserving Anomalous Reflection/Refraction (Ω-Bianisotropy)'
short_title: 'Power-Conserving Anomalous…'
domain: 'Domain 3: Wavefront Shaping, Phase Mechanisms & Power-Conserving Synthesis'
priority: 'Core'
bloom_level: 'C5'
track: 'Track B — Included'
module: 'Module 2: Floquet, Wavefront Shaping & Power Bounds'
status: 'baseline'
last_updated: '2026-12-23'
summary: 'Fixes the fatal flaw of naive Generalized Snell''s Law: passive local impedance-matched sheets suffer severe parasitic scattering at steep angles unless \Omega-bianisotropic.'
core_equation: 'Normal Poynting match S_{z,i} = S_{z,t} requires impedance conversion'
prerequisites: ['C04', 'C05']
related_concepts: []
related_limits: ['L04', 'L05', 'L07', 'L08']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['asadchy2016', 'epstein2016tap']
aliases: []
---
## Lead Definition

Fixes the fatal flaw of naive Generalized Snell's Law: passive local impedance-matched sheets suffer severe parasitic scattering at steep angles unless \Omega-bianisotropic. [@asadchy2016]

## Core Formalism

$$
Normal Poynting match S_{z,i} = S_{z,t} requires impedance conversion
$$

## Why a Metasurface Designer Needs This

Fixes the fatal flaw of naive Generalized Snell's Law: passive local impedance-matched sheets suffer severe parasitic scattering at steep angles unless \Omega-bianisotropic.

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
