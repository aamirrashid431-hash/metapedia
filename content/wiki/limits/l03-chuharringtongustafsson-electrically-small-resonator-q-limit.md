---
id: 'L03'
type: 'limit'
slug: 'chuharringtongustafsson-electrically-small-resonator-q-limit'
title: 'Chu–Harrington–Gustafsson Electrically Small Resonator Q Limit'
short_title: 'Chu–Gustafsson Q Limit'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 1: EM Foundations, GSTCs & Resonators'
status: 'complete'
last_updated: '2026-12-23'
summary: 'Fundamental lower bound on radiation quality factor Q as a function of electrical bounding size ka and shape polarizability dyadics, forcing narrow bandwidth or heavy ohmic loss on deeply sub-wavelength meta-atoms.'
core_equation: 'Q_{\min} = \frac{1}{(ka)^3} + \frac{1}{ka} \quad [\text{single TE}_1/\text{TM}_1], \qquad Q_{\min,\text{dual}} = \frac{1}{2(ka)^3} + \frac{1}{ka} \quad [\text{TE}_1+\text{TM}_1]'
prerequisites: ['C01', 'C12']
related_concepts: ['C07', 'C09', 'C10', 'C12', 'C14', 'C15', 'C19', 'C20', 'C21', 'C22']
related_limits: ['L01', 'L02', 'L11', 'L13']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['chu1948', 'wheeler1947', 'mclean1996', 'yaghjian2005', 'gustafsson2007', 'gustafsson2015', 'fano1950', 'shlivinski2018', 'glybovski2016']
aliases: ['Chu Limit', 'Chu-Wheeler Limit', 'Chu-Harrington Bound', 'Gustafsson Shape Bound', 'McLean Q Limit']
---

## Exact Bound / Law

Using the $e^{+j\omega t}$ time-harmonic convention, any passive, lossless, linear, time-invariant radiating resonator or unit-cell meta-atom completely enclosed within a bounding sphere of radius $a$ (electrical size $ka = k_0 a = 2\pi a / \lambda_0$) obeys the exact **Chu–McLean lower bound** on its radiation quality factor $Q_{\text{rad}}$ [@wheeler1947; @chu1948; @mclean1996]:

$$
Q_{\min,\text{single}}(ka) = \frac{1}{(ka)^3} + \frac{1}{ka} \qquad [\text{single }\text{TE}_1\text{ or }\text{TM}_1\text{ dipole mode}]
$$

When **both** electric ($\text{TM}_1$) and magnetic ($\text{TE}_1$) fundamental dipole modes are excited simultaneously with **equal radiated power** (as in circularly polarized radiators or balanced Huygens' meta-atoms, [[C14]]), reactive electric and magnetic near-field energies balance and the exact McLean lower bound becomes [@mclean1996]:

$$
Q_{\min,\text{dual}}(ka) = \frac{1}{2(ka)^3} + \frac{1}{ka} \;\approx\; \frac{1}{2}\,Q_{\min,\text{single}}(ka) \quad (\text{for } ka \ll 1)
$$

Notice that in the deeply sub-wavelength limit $ka \ll 1$, dual-mode excitation halves $Q_{\min}$ relative to single-mode excitation—whereas at $ka = 0.5$ the exact dual bound is $6.00$ rather than $5.00$, and at $ka = 1.0$ it is $1.50$ rather than $1.00$.

For **non-spherical** geometries—such as flat planar copper patches, split-ring resonators, or thin rods that waste most of the enclosing Chu sphere—Gustafsson, Sohl, and Kristensson derived strictly tighter **shape-dependent bounds** using the static electric and magnetic **polarizability dyadics** $\boldsymbol{\gamma}_e$ and $\boldsymbol{\gamma}_m$ (normalized to the enclosing geometry) [@gustafsson2007]:

$$
\frac{D}{Q} \le \frac{k_0^3}{2\pi}\left(\eta_e\,\hat{\mathbf{p}}^*\!\cdot\!\boldsymbol{\gamma}_e\!\cdot\!\hat{\mathbf{p}} + \eta_m\,\hat{\mathbf{m}}^*\!\cdot\!\boldsymbol{\gamma}_m\!\cdot\!\hat{\mathbf{m}}\right) \quad \text{(single-mode bound proportional to } \gamma_e \text{ or } \gamma_m\text{)}
$$

For a vanishingly thin planar PEC circular disk of radius $a$ driven as a single electric dipole ($\text{TM}_1$, $D = 1.5$), its static in-plane electric polarizability is $\gamma_{e,\text{disk}} = (16/3)a^3$ compared to $\gamma_{e,\text{sphere}} = 4\pi a^3$ for a solid sphere—tightening the lower bound by a factor of $3\pi/4 \approx \mathbf{2.356\times}$ [@gustafsson2007].

![Log-linear plot of minimum radiation quality factor Q_min versus electrical size ka for Chu-McLean single-mode, McLean dual TE+TM, and Gustafsson planar PEC disk bounds against the FR-4 dielectric loss ceiling Q_abs = 50, paired with a Chu bounding sphere and reactive near-field schematic.](diagrams/l03-chu-harrington-q-limit.svg)

## Physical Origin & Proof Sketch

Shrinking a resonator far below a free-space wavelength forces its evanescent reactive near field to explode relative to the weak propagating wave that escapes to infinity [@wheeler1947; @chu1948; @glybovski2016]:

1. **Spherical wave expansion outside radius $a$:** Outside the smallest enclosing sphere $r = a$, any electromagnetic field in free space expands rigorously in orthogonal transverse-electric ($\text{TE}_n$) and transverse-magnetic ($\text{TM}_n$) vector spherical harmonics governed by spherical Hankel functions $h_n^{(2)}(k_0 r)$ (for outgoing waves under $e^{+j\omega t}$). For the lowest dipole mode ($n = 1$), the radial wave impedance is identical to a high-pass ladder network:
   $$
   Z_{\text{TM}_1}(k_0 a) = \eta_0\left[\frac{1}{j k_0 a} + \frac{1}{\frac{1}{j k_0 a} + 1}\right]^{-1}
   $$
   Here the series capacitance $C_1 = a/\eta_0 c_0$ and shunt inductance $L_1 = \mu_0 a$ represent **minimum unavoidable reactive energy stored strictly outside the sphere $r > a$**.
2. **Exact stored-energy ratio (McLean correction):** Defining the radiation quality factor as $Q = 2\omega \max(W_e, W_m)/P_{\text{rad}}$ at resonance (where internal reactive energy inside $r < a$ is optimistically assumed to be zero or minimally tuned) and subtracting the infinite outward-propagating far-field power energy yields [@mclean1996]:
   - Single $\text{TM}_1$ (or $\text{TE}_1$) mode: $W_{\text{reactive}}$ grows as $(ka)^{-3} + (ka)^{-1}$, producing $Q_{\min} = (ka)^{-3} + (ka)^{-1}$ exactly without Chu's circuit approximation.
   - Equal-power $\text{TM}_1 + \text{TE}_1$: The dominant electric near field of $\text{TM}_1$ complements the dominant magnetic near field of $\text{TE}_1$, doubling $P_{\text{rad}}$ while keeping each individual energy term dominated by its own mode—yielding $Q_{\min,\text{dual}} = \frac{1}{2}(ka)^{-3} + (ka)^{-1}$.
   - Higher multipoles ($n \ge 2$, e.g., quadrupole or toroidal modes in [[C13|anapole resonators]]) suffer catastrophically steeper scaling $\propto (ka)^{-(2n+1)}$, explaining why deep-subwavelength high-order resonances exhibit ultra-high $Q$.
3. **Impedance-derivative link to fractional bandwidth:** Yaghjian and Best [@yaghjian2005] proved that for a single-resonance tuned passive structure, the measurable VSWR fractional bandwidth tracks $Q$ inversely via $\text{FBW}_{\text{VSWR}} \approx \frac{S - 1}{Q\sqrt{S}}$ (yielding $\text{FBW}_{-10\text{dB}} \approx 0.667/Q$ for critical coupling, or $0.703/Q$ for optimal $n = 1$ matching via [[L02]]). Modern convex-optimization formulations [@gustafsson2015] generalize this directly to arbitrary PCB metal shapes via current-matrix stored-energy operators.

> [!IMPORTANT] Internal Energy Only Makes $Q$ Higher
> Chu's formula assumes **zero stored energy inside the bounding sphere** ($r < a$)—an idealization only approached when currents fill the entire spherical shell. Flat planar metasurface unit cells ([[C07]], [[C09]]) concentrate strong fields inside thin dielectric gaps, storing substantial *internal* reactive energy and pushing measured $Q_{\text{rad}}$ well above both the Chu curve and the Gustafsson planar bound.

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical Metasurface Value |
| :--- | :--- | :--- | :--- |
| $a$ | Radius of minimum sphere enclosing one resonator/cell | $\text{m}$ | $1.5\text{–}6\text{ mm}$ ($p/\sqrt{2}$ for square cell) |
| $k_0 = 2\pi/\lambda_0$ | Free-space wavenumber | $\text{rad/m}$ | $209.6\text{ rad/m}$ ($10\text{ GHz}$) |
| $ka$ | Dimensionless electrical size | $\text{rad}$ | $0.2\text{–}0.9$ (sub-wavelength regime) |
| $W_e,\; W_m$ | Cycle-averaged stored electric / magnetic near-field energy | $\text{J}$ | Evanescent part $\propto (ka)^{-3}$ |
| $P_{\text{rad}}$ | Time-averaged radiated power | $\text{W}$ | Balanced against $P_{\text{loss}}$ in [[L13]] |
| $Q_{\text{rad}}$ | Radiation quality factor | dimensionless | $2.5$ ($ka=0.89$) to $130$ ($ka=0.2$) |
| $D$ | Maximum directivity of the radiating mode | dimensionless | $1.5$ (dipole), $3.0$ (Huygens $\text{TE}_1+\text{TM}_1$) |
| $\boldsymbol{\gamma}_e,\; \boldsymbol{\gamma}_m$ | Static electric / magnetic polarizability dyadics | $\text{m}^3$ | $4\pi a^3$ (sphere), $(16/3)a^3$ (PEC disk) |

## Regime of Validity & Related Bounds

The bound applies strictly to **passive, lossless, linear, time-invariant** single-port scatterers/radiators radiating into unbounded free space (an adjacent PEC ground plane doubles image volume along the normal when evaluating symmetric pairs, or requires image-theory adjustment).

- **Bandwidth ceiling ([[L02]]):** Combining $Q_{\min}(ka)$ with [[L02|Bode–Fano]] yields the exact upper bound on passive impedance-matched bandwidth for any matching order $n$ [@fano1950; @yaghjian2005].
- **Substrate loss ceiling ([[L13]]):** Real metals and dielectrics add absorption channel $Q_{\text{abs}} \approx 1/\tan\delta$, giving $1/Q_{\text{tot}} = 1/Q_{\text{rad}} + 1/Q_{\text{abs}}$ and radiation efficiency $\eta_{\text{rad}} = Q_{\text{tot}}/Q_{\text{rad}}$. On FR-4 ($\tan\delta \approx 0.02$, $Q_{\text{abs}} \approx 50$), shrinking a resonator until $Q_{\text{rad}} > 50$ ($ka < 0.28$) causes **more than half its energy to turn into heat** rather than radiate!
- **Mutual coupling in periodic arrays:** Placing electrically small meta-atoms inside an infinite periodic array ([[C09|Lattice Interaction Constant]]) alters radiation resistance and reactance via Floquet coupling—an array of closely packed sub-wavelength cells behaves collectively as a continuous aperture governed by [[L01|Rozanov]] rather than isolated spheres.
- **Magnetic loading ([[L11]]):** Filling an electrically small inductor core with permeability $\mu_s > 1$ reduces physical size without electric-field energy explosion, yet hits [[L11|Snoek's ferromagnetic limit]] above a few GHz.

## Quantitative Engineering Audit

The table below quantifies $Q_{\min}$, maximum $-10\text{ dB}$ fractional bandwidth (single-tuned critical match $0.667/Q$ vs. infinite-order [[L02|Bode–Fano]] ceiling $2.729/Q$), and achievable efficiency on standard FR-4 ($Q_{\text{abs}} = 50$, $\tan\delta = 0.02$):

| Electrical Size $ka$ | Cell Size $2a/\lambda_0$ | $Q_{\min,\text{single}}$ (Chu–McLean) | $Q_{\min,\text{dual}}$ (Exact $\text{TE}_1+\text{TM}_1$) | $\text{FBW}_{-10\text{dB}}$ ($n=1$, crit.) | $\text{FBW}_{-10\text{dB}}$ (Bode–Fano $n=\infty$) | $Q_{\text{tot}}$ on FR-4 ($Q_{\text{abs}}=50$) | $\eta_{\text{rad}}$ on FR-4 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **$0.10$** | $\lambda_0/31.4$ | **$1010.0$** | $510.0$ | $0.066\%$ | $0.270\%$ | $47.6$ | **$4.7\%$** |
| **$0.15$** | $\lambda_0/20.9$ | **$303.0$** | $153.0$ | $0.220\%$ | $0.901\%$ | $42.9$ | **$14.2\%$** |
| **$0.20$** | $\lambda_0/15.7$ | **$130.0$** | $67.5$ | $0.513\%$ | $2.099\%$ | $36.1$ | **$27.8\%$** |
| **$0.25$** | $\lambda_0/12.6$ | **$68.0$** | $36.0$ | $0.981\%$ | $4.013\%$ | $28.8$ | **$42.4\%$** |
| **$0.30$** | $\lambda_0/10.5$ | **$40.4$** | $21.9$ | $1.652\%$ | $6.759\%$ | $22.3$ | **$55.3\%$** |
| **$0.40$** | $\lambda_0/7.85$ | **$18.1$** | $10.3$ | $3.680\%$ | $15.05\%$ | $13.3$ | **$73.4\%$** |
| **$0.50$** | $\lambda_0/6.28$ | **$10.0$** | $6.00$ | $6.670\%$ | $27.29\%$ | $8.33$ | **$83.3\%$** |
| **$0.70$** | $\lambda_0/4.49$ | **$4.34$** | $2.89$ | $15.35\%$ | $62.82\%$ | $4.00$ | **$92.0\%$** |
| **$1.00$** | $\lambda_0/3.14$ | **$2.00$** | $1.50$ | $33.35\%$ | $>100\%$ (non-small) | $1.92$ | **$96.2\%$** |

*Note:* For a single-mode **planar PEC disk** ($\text{TM}_1$ only), multiply $Q_{\min,\text{single}}$ by $3\pi/4 \approx 2.36$ for $ka \ll 1$ (e.g., $Q_{\text{disk}} \ge 95$ at $ka = 0.30$).

## Worked Numerical Example

**Problem:** An X-band RF engineer designs a square metasurface unit cell ([[C10|AMC]] / resonant patch element) at $f_0 = 10.0\text{ GHz}$ ($\lambda_0 = 29.98\text{ mm}$, $k_0 = 209.6\text{ rad/m}$) on either FR-4 ($\tan\delta = 0.02$) or Rogers RT/duroid 5880 ($\tan\delta = 0.0009$). Compare a conventional cell period $p = 6.0\text{ mm}$ against a heavily miniaturized cell $p = 2.5\text{ mm}$ (bounding sphere radius $a = p/\sqrt{2}$).

**Solution:**
1. **Conventional cell ($p = 6.0\text{ mm} \approx \lambda_0/5$):**
   - Bounding radius $a = 6.0/\sqrt{2} = 4.24\text{ mm}$, giving electrical size $ka = 0.2096 \times 4.24 = \mathbf{0.889}$.
   - Single-mode Chu–McLean bound: $Q_{\min,\text{single}} = (0.889)^{-3} + (0.889)^{-1} = 1.423 + 1.125 = \mathbf{2.55}$ (dual-mode exact: $1.84$).
   - Easily supports wideband operation: even a single-tuned match ($n = 1$) allows $\text{FBW}_{-10\text{dB}} \approx 0.703 / 2.55 = 27.6\%$, and FR-4 dielectric loss only reduces $Q_{\text{tot}}$ from $2.55$ to $2.42$ ($\eta_{\text{rad}} = \mathbf{95.2\%}$).
2. **Miniaturized cell ($p = 2.5\text{ mm} \approx \lambda_0/12$):**
   - Bounding radius $a = 2.5/\sqrt{2} = 1.77\text{ mm}$, giving $ka = \mathbf{0.370}$.
   - Single-mode Chu–McLean bound jumps nearly $9\times$ to $Q_{\min,\text{single}} = (0.370)^{-3} + (0.370)^{-1} = 19.66 + 2.70 = \mathbf{22.36}$ (dual-mode exact: $12.53$).
   - Passive $-10\text{ dB}$ single-tuned bandwidth collapses to $\text{FBW} \le 0.703 / 22.36 = \mathbf{3.14\%}$ (and even infinite-order Bode–Fano caps at $12.20\%$).
   - On FR-4 ($Q_{\text{abs}} = 50$), dielectric dissipation drags $Q_{\text{tot}}$ down to $15.45$ and destroys efficiency: $\eta_{\text{rad}} = 15.45/22.36 = \mathbf{69.1\%}$ (roughly $31\%$ of incident power becomes heat). Switching to Rogers 5880 ($Q_{\text{abs}} = 1111$) recovers $\eta_{\text{rad}} = \mathbf{98.0\%}$, though the narrow $3.14\%$ bandwidth ceiling remains strictly unchanged.

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Relaxes the $Q$ Limit | Secondary Limit / Trade-Off |
| :--- | :--- | :--- |
| **Dual-mode $\text{TE}_1 + \text{TM}_1$ excitation** ([[C14]]) | Exciting balanced electric and magnetic dipoles cuts $Q_{\min}$ nearly in half ($0.5/ka^3 + 1/ka$) | Doubles structural complexity (3D folded helix or bi-layer Huygens' cell) |
| **3D spherical / volumetric space-filling** | Approaches the spherical Chu bound instead of suffering the $2.36\times$ planar Gustafsson penalty | Incompatible with ultra-thin single-layer planar PCB fabrication |
| **Low-loss substrates (Rogers, quartz)** | Raises $Q_{\text{abs}}$ from $50$ (FR-4) to $>1000$ so $\eta_{\text{rad}}$ stays high even at small $ka$ ([[L13]]) | Higher material cost; does **not** widen radiation bandwidth |
| **Intentional resistive loading** | Widens $|S_{11}|$ impedance bandwidth by suppressing $Q_{\text{tot}}$ via heat dissipation | Directly destroys efficiency $\eta_{\text{rad}}$; suitable for absorbers ([[C46]]), not antennas |
| **Multi-resonance merging / [[C15|TCMT]] coupling** | Uses staggered modes ($n = 2\text{–}3$) to approach the [[L02|Bode–Fano]] bound ($2\text{–}3\times$ wider than $n=1$) | Still strictly capped by $\pi / (Q_{\min}\ln(1/\Gamma_m))$ |
| **Active non-Foster / time modulation** ([[C20]]) | Cancels reactive near-field slope or switches energy dynamically [@shlivinski2018] | Stability margins, DC power consumption, noise figure, and pulse-only modulation limits |

## Paper-Review Red Flags

1. **Deeply sub-wavelength meta-atom claiming wide bandwidth AND high efficiency:** A passive single-mode element with $ka = 0.25$ ($\sim \lambda_0/13$) claiming $15\%$ fractional bandwidth at $-10\text{ dB}$ and $>90\%$ efficiency violates Chu–Bode–Fano ($Q_{\min} = 68 \implies \text{FBW}_{\max,\infty} = 4.0\%$, $\text{FBW}_{n=1} \approx 1.0\%$). Look for hidden ground-plane radiation!
2. **Omitting the ground plane / feed cable from bounding radius $a$:** Many papers compute $ka$ using only the tiny copper patch while the electrically large PCB ground plane, coax sheath, or periodic array lattice actually does the radiating. Always enclose **all** radiating currents in the sphere of radius $a$.
3. **Confusing FR-4 dielectric damping with "ultra-wideband miniaturization":** A $ka = 0.20$ resonator on FR-4 shows a broad $|S_{11}|$ dip ($\text{BW} \propto 1/Q_{\text{tot}}$ with $Q_{\text{tot}} \approx 36$ instead of $130$) solely because **$>72\%$ of its power is lost as dielectric heat** ($\eta_{\text{rad}} = 27.8\%$).
4. **Claiming "below the Chu limit" using passive metamaterial loading:** Passive negative-$\varepsilon$/$\mu$ shells do *not* break Chu–McLean; they act purely as reactive matching stubs (counted inside $a$), often raising internal stored energy and degrading efficiency.

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-23 | Expanded to complete flagship limit article with exact Chu–McLean single/dual formulas, Gustafsson polarizability tightening, spherical-wave proof sketch (`e^{+jωt}`), custom SVG log-linear curve & sphere schematic, quantitative `ka` audit table with FR-4 ceiling, 10 GHz worked example, workarounds table, and paper-review red flags. |
