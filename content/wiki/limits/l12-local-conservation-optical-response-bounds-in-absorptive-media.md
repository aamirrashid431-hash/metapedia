---
id: 'L12'
type: 'limit'
slug: 'local-conservation-optical-response-bounds-in-absorptive-media'
title: 'Local Conservation & Optical-Response Bounds in Absorptive Media'
short_title: 'Local Conservation & Optical-Response…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Deferred (Track C)'
module: '—'
status: 'complete'
last_updated: '2026-12-26'
summary: 'Domain-oblivious Poynting & optical-theorem bounds cap per-volume absorption/extinction at k₀ |χ|²/|Im χ|, scattering at (k₀/4)|χ|²/|Im χ|, and Purcell/LDOS enhancement near lossy bodies—tightened systematically by local QCQP/SDP conservation constraints.'
core_equation: '\frac{\sigma_{\text{abs,ext}}}{V} \le k_0 \frac{|\chi(\omega)|^2}{|\operatorname{Im}\chi(\omega)|} \;;\qquad \frac{\sigma_{\text{sca}}}{V} \le \frac{k_0}{4} \frac{|\chi(\omega)|^2}{|\operatorname{Im}\chi(\omega)|}'
prerequisites: ['C01', 'C12']
related_concepts: ['C12', 'C13', 'C15', 'C54', 'C55', 'C79', 'C80']
related_limits: ['L01', 'L03', 'L06', 'L07', 'L13', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['miller2016', 'miller2014prl', 'shim2019', 'gustafsson2020', 'kuang2020optica', 'kuang2020prl', 'molesky2020prr', 'chao2022', 'li2022inv']
aliases: ['Miller Optical Bounds', 'Material Figure of Merit Bound', 'Local Conservation QCQP Bounds', 'T-Operator Scattering Limits']
---

## Exact Bound / Law

For **any** passive, linear, non-magnetic, isotropic scatterer or metasurface inclusion with homogeneous scalar electric susceptibility $\chi(\omega) = \varepsilon_r(\omega) - 1$ confined within a prescribed bounding volume $V$ (regardless of shape, topology, periodicity, or inverse-design optimization!), energy conservation and the optical theorem impose **shape-independent upper bounds** on plane-wave absorption, extinction, and scattering cross-sections per unit volume [@miller2016; @chao2022]:

$$
\frac{\sigma_{\text{abs}}}{V} \;\le\; k_0\,\frac{|\chi(\omega)|^2}{-\operatorname{Im}\chi(\omega)}, \qquad
\frac{\sigma_{\text{ext}}}{V} \;\le\; k_0\,\frac{|\chi(\omega)|^2}{-\operatorname{Im}\chi(\omega)}, \qquad
\frac{\sigma_{\text{sca}}}{V} \;\le\; \frac{k_0}{4}\,\frac{|\chi(\omega)|^2}{-\operatorname{Im}\chi(\omega)}
$$

> [!NOTE] Time-Harmonic Sign Convention (`e^{+jωt}` vs. `e^{−iωt}`)
> MetaPedia uses the IEEE/RF **$e^{+j\omega t}$** convention, where passive loss gives $\chi = \chi' - j\chi''$ with **$\chi'' = -\operatorname{Im}\chi = |\operatorname{Im}\chi| > 0$**. In optics papers using $e^{-i\omega t}$ (such as [@miller2016]), $\operatorname{Im}\chi > 0$, so the universal **material figure of merit** reads $\mathrm{FOM}_{\text{mat}}(\omega) \equiv |\chi(\omega)|^2 / |\operatorname{Im}\chi(\omega)| > 0$ in both conventions identically!

For a dipolar emitter placed at minimum separation $d$ from **any** passive lossy body occupying a half-space ($z \le -d$, $kd \ll 1$), the orientation-averaged total and radiative local density of states (LDOS / Purcell) enhancements obey [@miller2016]:

$$
\frac{\rho_{\text{tot}} - \rho_0}{\rho_0} \;\le\; \frac{1}{8\,(k_0 d)^3}\,\frac{|\chi(\omega)|^2}{|\operatorname{Im}\chi(\omega)|}, \qquad
\frac{\rho_{\text{rad}}}{\rho_0} \;\le\; \frac{1}{32\,(k_0 d)^3}\,\frac{|\chi(\omega)|^2}{|\operatorname{Im}\chi(\omega)|}
$$

*(For an emitter surrounded in all $4\pi$ steradians by a spherical cavity shell $r \ge d$, the half-space factors $1/8$ and $1/32$ become $1$ and $1/4$, respectively; for a single fixed dipole orientation normal to a planar half-space, the bound is $3/[16(k_0 d)^3]\,\mathrm{FOM}_{\text{mat}}$.)*

When extended from a single global Poynting constraint to **radiative reaction** [@kuang2020optica; @gustafsson2020] and an infinite hierarchy of **local subdomain conservation laws** [@kuang2020prl; @molesky2020prr], these bounds remain valid for *every* dielectric, metallic, or anisotropic design inside $V$—and tighten monotonically toward the true global optimum of Maxwell's equations!

![Two-panel figure illustrating Local Conservation & Optical-Response Bounds (L12). Left: schematic comparing a single global Poynting constraint over bounding volume V against subdomain projections V_k forming a domain-oblivious QCQP/SDP hierarchy that tightens monotonically from Miller (2016) to radiative-loss-aware KZM (2020) and local SDP bounds toward the true Maxwell optimum. Right: exact normalized cross-section per unit volume (σ/V)/k₀ vs. material loss χ″ = −Im χ for Re χ = −6.1 (Ag near 450 nm) comparing the universal Miller bound |χ|²/χ″ (solid crimson), the scattering bound |χ|²/(4χ″) (dashed blue), and a Rayleigh sphere (gold), highlighting the 696× gap between a sphere (0.22×) and an optimal spheroid at L* = 0.164 (155×).](diagrams/l12-local-conservation-optical-response-bounds-in-absorptive-media.svg)

## Physical Origin & Proof Sketch

### 1. Linear Extinction vs. Quadratic Dissipation (Miller et al. 2016)
In the volume-integral formulation of Maxwell's equations, a scatterer occupying region $V$ with susceptibility $\chi(\omega)$ responds to an incident field $\mathbf{E}_{\text{inc}}$ by developing polarization density $\mathbf{P}(\mathbf{r}) = \varepsilon_0 \chi \mathbf{E}(\mathbf{r})$. Define the normalized polarization vector $\mathbf{p} \equiv \mathbf{P}/\varepsilon_0$. Under **$e^{+j\omega t}$** ($\chi = \chi' - j\chi''$, $\chi'' > 0$), two exact integral identities govern power flow [@miller2016]:

1. **Absorbed power (quadratic in $\mathbf{p}$):**
   $$
   P_{\text{abs}} = \frac{\omega \varepsilon_0}{2}\int_V \chi'' |\mathbf{E}|^2\,dV = \frac{\omega \varepsilon_0}{2}\,\frac{\chi''}{|\chi|^2}\int_V |\mathbf{p}|^2\,dV \;\equiv\; \frac{\omega \varepsilon_0}{2}\,a\,\|\mathbf{p}\|^2
   $$
2. **Extinguished power via the optical theorem (linear in $\mathbf{p}$):**
   $$
   P_{\text{ext}} = P_{\text{abs}} + P_{\text{sca}} = -\frac{\omega \varepsilon_0}{2}\,\operatorname{Im}\!\left\langle \mathbf{E}_{\text{inc}},\, \mathbf{p} \right\rangle_V
   $$
   *(Sign check: for a weak positive dielectric $\mathbf{p} \approx (\chi' - j\chi'')\mathbf{E}_{\text{inc}}$, $-\operatorname{Im}(\mathbf{E}_{\text{inc}}^* \cdot \mathbf{p}) = +\chi'' |\mathbf{E}_{\text{inc}}|^2 > 0$.)*

Because scattered power is strictly nonnegative ($P_{\text{sca}} = P_{\text{ext}} - P_{\text{abs}} \ge 0$), every physical solution satisfies the quadratic inequality $a\|\mathbf{p}\|^2 \le -\operatorname{Im}\langle\mathbf{E}_{\text{inc}}, \mathbf{p}\rangle \le \|\mathbf{E}_{\text{inc}}\|\,\|\mathbf{p}\|$ (by Cauchy–Schwarz):

- **Maximizing $P_{\text{ext}}$ and $P_{\text{abs}}$:** The constraint implies $\|\mathbf{p}\| \le \|\mathbf{E}_{\text{inc}}\|/a = (|\chi|^2/\chi'')\|\mathbf{E}_{\text{inc}}\|$. Hence both $P_{\text{ext}}$ and $P_{\text{abs}}$ peak at $P_{\max} = \frac{\omega\varepsilon_0}{2}\frac{|\chi|^2}{\chi''}\|\mathbf{E}_{\text{inc}}\|^2$ (attained asymptotically in the deeply subwavelength limit where $P_{\text{sca}} \ll P_{\text{abs}}$). Dividing by plane-wave intensity $I_0 = \frac{1}{2}c\varepsilon_0 |E_0|^2$ (with $\|\mathbf{E}_{\text{inc}}\|^2 = |E_0|^2 V$) yields **$\sigma_{\text{abs,ext}}/V \le (\omega/c)|\chi|^2/\chi''$**!
- **Maximizing $P_{\text{sca}} = P_{\text{ext}} - P_{\text{abs}}$:** Setting $x = \|\mathbf{p}\|$ and maximizing $b x - a x^2$ (with $b = \|\mathbf{E}_{\text{inc}}\|$) yields $x^* = b/(2a)$—exact **critical coupling** where $P_{\text{sca}} = P_{\text{abs}} = P_{\text{ext}}/2$—giving **$\sigma_{\text{sca}}/V \le \frac{k_0}{4}|\chi|^2/\chi''$**!

### 2. Why the Bound Is Exact for Resonant Plasmonic Spheroids
In the quasistatic limit, a homogeneous ellipsoid with depolarization factor $L \in (0, 1)$ along the incident polarization has $\mathbf{p} = \frac{\chi}{1 + L\chi}\mathbf{E}_{\text{inc}}$, so $\sigma_{\text{abs}}/(k_0 V) = \chi'' / |1 + L\chi|^2$. Setting $L^* = -\chi' / |\chi|^2$ (physically achievable **only when $\chi' < 0$**, i.e., metals and Reststrahlen polar dielectrics!) collapses $|1 + L^*\chi|^2 = (\chi''/|\chi|)^2$, yielding $\sigma_{\text{abs}}/(k_0 V) = |\chi|^2/\chi''$ **identically** [@miller2014prl; @miller2016]! This proves the bound is *not* loose algebra—shape-tuned nanostructures truly approach it!

### 3. Hierarchy of Local Conservation Laws (QCQP / SDP Tightening)
Notice a major weakness of the material-only bound: as material loss vanishes ($\chi'' \to 0$, e.g., lossless silicon at $1.55\;\mu\text{m}$), $|\chi|^2/\chi'' \to \infty$! Real scatterers cannot blow up because **radiative reaction** ($\operatorname{Im}\mathbb{G}_0$, negative under $e^{+j\omega t}$) also caps the induced polarization! Modern computational bounds resolve this in two systematic steps [@kuang2020optica; @kuang2020prl; @molesky2020prr; @gustafsson2020; @chao2022]:

1. **Global radiative + material optical theorem:** Enforcing exact equality $\operatorname{Im}\langle\mathbf{E}_{\text{inc}}, \mathbf{p}\rangle = \langle\mathbf{p}, [\operatorname{Im}(\chi^{-1})\mathbb{I} + \operatorname{Im}\mathbb{G}_0]\mathbf{p}\rangle$ (where $\mathbb{G}_0$ is the vacuum dyadic Green's function, written with sign matched to $e^{+j\omega t}$) simultaneously incorporates material *and* radiation losses—unifying material bounds with spherical-harmonic channel bounds ([[L03]]) [@kuang2020optica]!
2. **Domain-oblivious local conservation constraints:** Projecting Maxwell's scattering operator onto any spatial subdomain $V_k \subseteq V$ yields $2K$ real and reactive quadratic constraints (a **QCQP**):
   $$
   \langle \mathbf{E}_{\text{inc}},\, \mathbb{I}_k\,\mathbf{p} \rangle \;=\; \langle \mathbf{p},\, \mathbb{I}_k\bigl(\chi^{-1*}\mathbb{I} - \mathbb{G}_0^*\bigr)\mathbf{p} \rangle \qquad (\forall\, V_k \subseteq V)
   $$
   Because $\mathbb{I}_k$ commutes with scalar material multiplication, these constraints hold for **any binary material pattern inside $V$** without assuming a shape! Relaxing the QCQP into a convex **semidefinite program (SDP)** (or taking its Lagrangian dual [@molesky2020prr]) yields certified global bounds for minimum analog-computing metasurface size, finite-bandwidth response (via complex-frequency analytic continuation [@shim2019; @kuang2020prl]), and maximal Purcell enhancement [@molesky2020prr].

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical Value / Note |
| :--- | :--- | :--- | :--- |
| $\chi(\omega)$ | Complex electric susceptibility $\varepsilon_r(\omega) - 1$ | dimensionless | $\chi' - j\chi''$ under $e^{+j\omega t}$ ($\chi'' > 0$) |
| $\mathrm{FOM}_{\text{mat}}$ | Material optical-response metric $\lvert\chi\rvert^2 / \lvert\operatorname{Im}\chi\rvert$ | dimensionless | $\sim 90\text{–}360$ (Ag/Au visible); $\sim 180$ (SiC IR) |
| $V$ | Bounding volume of the scatterer / design region | $\text{m}^3$ | e.g., $1.41\times 10^{-23}\;\text{m}^3$ ($r = 15\;\text{nm}$) |
| $k_0 = \omega/c_0$ | Free-space wavenumber | $\text{rad/m}$ | $2\pi/\lambda_0$ |
| $\sigma_{\text{abs}}, \sigma_{\text{sca}}, \sigma_{\text{ext}}$ | Absorption, scattering, extinction cross-sections | $\text{m}^2$ | $\sigma_{\text{ext}} = \sigma_{\text{abs}} + \sigma_{\text{sca}}$ |
| $d$ | Minimum emitter-to-material separation distance | $\text{m}$ | $10\text{–}100\;\text{nm}$ (valid $k_0 d \ll 1$) |
| $\rho_{\text{tot}}/\rho_0,\;\rho_{\text{rad}}/\rho_0$ | Total and radiative Purcell / LDOS enhancement | dimensionless | Bounded by $\mathrm{FOM}_{\text{mat}} / (k_0 d)^3$ |
| $L$ | Quasistatic ellipsoid depolarization factor | dimensionless | $1/3$ (sphere); $L^* = -\chi'/\lvert\chi\rvert^2$ (optimal) |
| $\mathbb{I}_k$ | Spatial projection mask onto subdomain $V_k \subseteq V$ | dimensionless | Enforces local real & reactive power laws |

## Regime of Validity & Related Bounds

- **Low-loss dielectric regime ([[L13]], [[C55]]):** For transparent dielectrics ($\chi'' \to 0$, e.g., silicon at $\lambda = 1.55\;\mu\text{m}$), the simple material bound $|\chi|^2/\chi''$ exceeds $10^6$ and becomes practically loose because **radiative leakage** ([[L03]], [[L13]]) and **finite bandwidth** [@shim2019] take over as the active bottleneck. Use dual-constraint radiative + local SDP bounds [@kuang2020optica; @kuang2020prl] in this regime!
- **Electrically small resonator $Q$ & channel limits ([[L03]]):** Whereas [[L03|Chu–Harrington]] bounds $Q$ purely from bounding-sphere size $ka$ without referencing material loss, L12 bounds cross-sections from material $\chi(\omega)$ and volume $V$—and [@kuang2020optica] proves both emerge as special loosenings of the single combined optical-theorem ellipsoid.
- **Absorber thickness limits ([[L01]], [[L06]]):** Applying L12 to periodic planar metasurfaces yields single-frequency **minimum-thickness** limits for perfect absorbers (50–100 nm in visible metals; $\mu\text{m}$-scale for IR polar dielectrics) [@kuang2020optica], complementing the *broadband* causal thickness limit of [[L01|Rozanov]] and the *zero-thickness electric-sheet* $50\%$ cap of [[L06]].
- **Inverse-design benchmarking ([[C79]], [[C80]], [[L15]]):** Before launching expensive topology optimization or [[C79|deep-learning tandem inverse design]] [@li2022inv], compute the local-conservation bound inside the target footprint $V$ to verify whether the target scattering matrix or efficiency is physically reachable (avoiding wasted GPU hours chasing impossible objectives!).
- **Nonlocal & quantum cutoff:** At emitter–metal gaps $d \lesssim 1\text{–}5\;\text{nm}$ or nanoparticles $< 5\;\text{nm}$, the classical local-response assumption $\mathbf{P}(\mathbf{r}) = \varepsilon_0 \chi \mathbf{E}(\mathbf{r})$ breaks down due to spatial dispersion (Landau damping, electron spill-out), regularizing the $1/(k_0 d)^3$ LDOS divergence.

## Quantitative Engineering Audit Table

| Material & Wavelength / Band | Susceptibility $\chi = \chi' - j\chi''$ ($e^{+j\omega t}$) | $\mathrm{FOM}_{\text{mat}} = \lvert\chi\rvert^2 / \chi''$ | Rayleigh Sphere $\sigma_{\text{abs}}/(k_0 V)$ | Optimal $L^* = -\chi'/\lvert\chi\rvert^2$ | Active Bottleneck |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Ag @ $450\;\text{nm}$ (visible)** | $-6.1 - j\,0.24$ | **$155.3$** | $0.223$ ($696\times$ gap!) | $+0.164$ *(prolate)* | Material loss ($\chi''$) |
| **Ag @ $532\;\text{nm}$ (visible)** | $-10.7 - j\,0.32$ | **$358.1$** | $0.048$ | $+0.093$ *(needle)* | Material loss + radiation |
| **Au @ $633\;\text{nm}$ (visible)** | $-10.8 - j\,1.30$ | **$91.0$** | $0.187$ | $+0.091$ *(needle)* | Interband/Drude loss |
| **SiC @ $11.3\;\mu\text{m}$ (Reststrahlen)** | $-12.0 - j\,0.80$ | **$180.8$** | $0.088$ | $+0.083$ *(needle)* | Phonon-polariton damping |
| **FR-4 @ $10\;\text{GHz}$ (microwave)** | $+3.4 - j\,0.088$ | **$131.5$** | $0.019$ | *No real $L^* > 0$!* | Needs $\lambda$-scale cavity |
| **High-res. Si @ $1.55\;\mu\text{m}$ (NIR)** | $+11.1 - j\,10^{-4}$ | **$1.23\times 10^6$** | $<10^{-4}$ | *No real $L^* > 0$!* | **Radiation / BW** (not $\chi''$) |

*Note: Only materials with $\chi' < 0$ (metals below $\omega_p$, polar dielectrics in the Reststrahlen band) support a quasistatic Fröhlich resonance $L^* \in (0, 1)$ that saturates the single-frequency Miller bound directly; positive dielectrics ($\chi' > 0$) require finite electrical size $k_0 a \sim \pi / n$ (Mie/[[C12]] resonances) and are tightly bounded by local QCQP/SDP constraints [@kuang2020prl].*

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Improves Response Within L12 | Secondary Limit / Trade-Off |
| :--- | :--- | :--- |
| **Shape-optimize to Fröhlich $L^*$** [@miller2014prl] | Moves from suboptimal spheres ($L = 1/3$) toward elongated spheroids/platelets, closing $100\text{–}700\times$ gaps | Extreme aspect ratios ($L^* < 0.1$) suffer narrow bandwidth and fabrication fragility |
| **Switch to higher-$\mathrm{FOM}_{\text{mat}}$ platforms** | Replaces Au with Ag in visible, or shifts to SiC/hBN phonon polaritons in mid-IR, or low-loss Si Mie resonators | Material dispersion fixes $\mathrm{FOM}_{\text{mat}}(\omega)$ globally; bandwidth trade-offs remain [@shim2019] |
| **Expand bounding volume $V$ or reduce gap $d$** | Increases maximum cross-section $\propto V$ and near-field LDOS $\propto 1/d^3$ | Larger footprint breaks subwavelength compactness; $d < 5\;\text{nm}$ hits nonlocal/quantum quenching |
| **Add magnetic response ($\mu_r \ne 1$)** | Unlocks magnetic-current polarization channels, doubling the general tensor bound [@miller2016] | Optical natural magnetism vanishes; RF ferrites face [[L11|Snoek's limit]] |
| **Move from single frequency to broadband spec** | Prevents narrow-resonance overfitting and tracks achievable Pareto fronts [@shim2019] | Integrated response obeys causal power–bandwidth limits ([[L01]], [[L07]]) |

## Worked Numerical Example

**Problem:** An optical metasurface designer uses silver ($\chi = -10.7 - j\,0.32$ under $e^{+j\omega t}$) at $\lambda_0 = 532\;\text{nm}$ inside a fixed nanoparticle volume equal to a **$15\;\text{nm}$-radius sphere**.
- **(a)** Compute the Miller (2016) upper bounds on $\sigma_{\text{abs,ext}}$ and $\sigma_{\text{sca}}$, and compare against the geometric cross-section $\pi r^2$.
- **(b)** Compare against an actual $15\;\text{nm}$ Ag nanosphere vs. an optimally shaped prolate Ag spheroid oriented along $\mathbf{E}_{\text{inc}}$.
- **(c)** Estimate the maximum orientation-averaged *radiative* Purcell enhancement for a dipole emitter held $d = 50\;\text{nm}$ above a patterned Ag half-space at $\lambda_0 = 532\;\text{nm}$.

**Solution:**
1. **Material FOM and Miller cross-section bounds:**
   $$
   k_0 = \frac{2\pi}{532\;\text{nm}} = 0.01181\;\text{nm}^{-1}, \qquad V = \frac{4}{3}\pi (15\;\text{nm})^3 = 14{,}137\;\text{nm}^3
   $$
   $$
   \mathrm{FOM}_{\text{mat}} = \frac{(-10.7)^2 + 0.32^2}{0.32} = \mathbf{358.1}
   $$
   - $\sigma_{\text{abs,ext}}^{\max} = k_0 V\,\mathrm{FOM}_{\text{mat}} = 0.01181 \times 14{,}137 \times 358.1 = \mathbf{59{,}791\;\text{nm}^2}$ — **$84.6\times$** its geometric cross-section ($\pi r^2 = 706.9\;\text{nm}^2$)!
   - $\sigma_{\text{sca}}^{\max} = \frac{1}{4}\sigma_{\text{abs,ext}}^{\max} = \mathbf{14{,}948\;\text{nm}^2}$ ($21.1\times$ geometric cross-section).
2. **Sphere vs. optimal spheroid:**
   - **Sphere ($L = 1/3$):** Far off the Fröhlich resonance ($\chi' = -10.7 \ne -3$), giving $\sigma_{\text{abs}} = k_0 V \cdot 9(0.32)/[(-7.7)^2 + 0.32^2] = \mathbf{8.10\;\text{nm}^2}$—more than **$7{,}380\times$ below** the bound!
   - **Optimal prolate spheroid ($L^* = -\chi'/|\chi|^2 = 0.093$):** Resonates directly at $1 + L^*\chi' \approx 0$ and reaches $\sigma_{\text{abs}} \approx \mathbf{59{,}791\;\text{nm}^2}$ in the quasistatic limit (slightly reduced once radiative reaction is added via [@kuang2020optica]).
3. **Near-field radiative Purcell ceiling ($d = 50\;\text{nm}$):**
   Here $k_0 d = 0.01181 \times 50 = 0.5905 \implies (k_0 d)^3 = 0.2059$. Applying the half-space radiative bound gives:
   $$
   \frac{\rho_{\text{rad}}}{\rho_0} \;\le\; \frac{1}{32\,(0.2059)}\,(358.1) \;\approx\; \mathbf{54.3}
   $$
   *(Total LDOS including nonradiative metal quenching is bounded $4\times$ higher at $217.4$! Notice how sensitive this is to $d$: shrinking $d$ to $10\;\text{nm}$ boosts the ceiling by $5^3 = 125\times$.)*

## Paper-Review Red Flags

1. **Claiming "arbitrary inverse-design improvement" with no bound comparison:** High-profile nanophotonics and metasurface papers should benchmark against global conservation bounds [@miller2016; @kuang2020prl; @chao2022]—if a design achieves $0.05\%$ of the bound, geometry isn't maxed out; if a simulation claims $150\%$ of the bound, it has a mesh, PML, or normalization bug!
2. **Sign-convention errors in $|\chi|^2 / \operatorname{Im}\chi$:** Mixing $e^{+j\omega t}$ ($\operatorname{Im}\chi < 0$) and $e^{-i\omega t}$ ($\operatorname{Im}\chi > 0$) produces nonsensical negative bounds! Always take $|\operatorname{Im}\chi| > 0$ (passive media).
3. **Applying the single-frequency $|\chi|^2/\chi''$ bound to lossless dielectrics ($\chi'' \to 0$) and calling the device "near-optimal":** Low-loss dielectrics are capped by *radiative coupling* and *bandwidth* ([[L03]], [@shim2019; @kuang2020optica]), not material absorption!
4. **Neglecting radiative damping inside $\mathbf{G}_0$ for large scatterers ($k_0 a \gtrsim 0.5$):** Quasistatic Miller bounds remain valid upper limits, but overestimate achievable $\sigma_{\text{abs,ext}}/V$ by orders of magnitude on wavelength-scale apertures.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-26 | Expanded to complete flagship limit article with sign-convention bridge (`e^{+jωt}` vs. `e^{−iωt}`), full linear-vs-quadratic optical-theorem proof sketch (exact 1/4 scattering factor & half-space 1/8, 1/32 LDOS bounds), quasistatic ellipsoid tightness proof, local QCQP/SDP constraint hierarchy, custom two-panel SVG (global/local schematic + Ag σ/V vs χ″), multi-material audit table, 532 nm Ag worked example, and paper-review red flags. |
