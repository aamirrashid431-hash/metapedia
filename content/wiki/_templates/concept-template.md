---
id: 'C85'
type: 'concept'
slug: 'your-concept-slug'
title: 'Your Concept Title'
short_title: 'Short Title'
domain: 'Domain 1: Electromagnetic Foundations, Homogenization & Boundary Formalisms'
priority: 'Core'
bloom_level: 'C3'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'complete'
last_updated: '2026-12-23'
summary: 'One concise sentence explaining what this concept is and why a metasurface designer needs it.'
core_equation: '\mathbf{E}_{\text{av},t} = \bar{\bar{Z}}_s \cdot \mathbf{J}_s'
prerequisites: ['C01']
related_concepts: ['C02']
related_limits: ['L05']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['holloway2012']
aliases: ['Acronym', 'Alternate Name']
---

## Lead Definition

Write 1–2 crisp, textbook-grade paragraphs defining the concept, stating the time-harmonic convention ($e^{+j\omega t}$), and explaining its engineering role [@holloway2012].

## Physical Intuition & Mechanism

Explain the underlying physics clearly. Embed custom SVG diagrams placed in `content/wiki/diagrams/` as:

![Descriptive diagram alt text](diagrams/c85-example.svg)

## Mathematical Formulation

Present the governing equations clearly in display math:

$$
\mathbf{E}_{\text{av},t} = \bar{\bar{Z}}_s \cdot \mathbf{J}_s
$$

| Symbol | Quantity | SI Unit | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $\mathbf{E}_{\text{av},t}$ | Average tangential electric field | V/m | $\frac{1}{2}(\mathbf{E}_t^+ + \mathbf{E}_t^-)$ across the sheet |

## Regime of Validity & Physical Limits

Explicitly tie this concept to its failure modes and governing bounds, e.g., [[L05|Local Power-Conservation Bound]].

> [!IMPORTANT]
> State the sharpest assumption or boundary condition designers violate in practice.

## Design Guidelines & Engineering Trade-offs

Provide actionable quantitative rules of thumb comparing microwave/RF vs. mmWave/optical realizations.

## Worked Example

Step through a concrete numerical calculation (with exact units and realistic parameters).

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Initial complete encyclopedia entry published. |
