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
references: ['chu1948', 'wheeler1947', 'harrington1960', 'mclean1996', 'yaghjian2005', 'gustafsson2007', 'gustafsson2015', 'fano1950', 'shlivinski2018', 'glybovski2016']
aliases: ['Chu Limit', 'Chu-Wheeler Limit', 'Chu-Harrington Bound', 'Gustafsson Shape Bound', 'McLean Q Limit']
---

## Exact Bound / Law

Using the $e^{+j\omega t}$ time-harmonic convention, any passive, lossless, linear, time-invariant radiating resonator or standalone meta-atom completely enclosed within a bounding sphere of radius $a$ (electrical size $ka = k_0 a = 2\pi a / \lambda_0$) obeys the exact **Chu–McLean lower bound** on its radiation quality factor $Q_{\text{rad}}$ [@wheeler1947; @chu1948; @mclean1996]:

$$
Q_{\min,\text{single}}(ka) = \frac{1}{(ka)^3} + \frac{1}{ka} \qquad [\text{single }\text{TE}_1\text{ or }\text{TM}_1\text{ dipole mode}]
$$

Building on Chu's spherical-mode expansion, Roger Harrington [@harrington1960] generalized the theory to **circularly polarized / combined $\text{TE}_1 + \text{TM}_1$ excitation** and established the **normal gain limit** $G_{\text{normal}} = N^2 + 2N \approx (ka)^2 + 2ka$ (with $G = 3$ for a balanced $N = 1$ Huygens source; exceeding this enters superdirectivity where $Q$ grows exponentially). When equal-power electric ($\text{TM}_1$) and magnetic ($\text{TE}_1$) fundamental dipole modes are excited simultaneously (as in balanced Huygens' meta-atoms, [[C14]]), the exact McLean lower bound is [@harrington1960; @mclean1996]:

$$
Q_{\min,\text{dual}}(ka) = \frac{1}{2(ka)^3} + \frac{1}{ka} \;\approx\; \frac{1}{2}\,Q_{\min,\text{single}}(ka) \quad (\text{for } ka \ll 1)
$$

Notice that in the deeply sub-wavelength limit $ka \ll 1$, dual-mode excitation halves $Q_{\min}$ relative to single-mode excitation—whereas at $ka = 0.5$ the exact dual bound is $6.00$ (not $5.00$), and at $ka = 1.0$ it is $1.50$ (not $1.00$).

For **non-spherical** geometries—such as flat planar copper patches, split-ring resonators, or thin rods that leave most of the enclosing Chu sphere empty—Gustafsson, Sohl, and Kristensson derived strictly tighter **shape-dependent bounds** directly from the static electric and magnetic **polarizability dyadics** $\boldsymbol{\gamma}_e$ and $\boldsymbol{\gamma}_m$ [@gustafsson2007]:

$$
\frac{D}{Q} \le \frac{\tilde{\eta}\,k_0^3}{2\pi}\left(\hat{\mathbf{p}}_e^*\!\cdot\!\boldsymbol{\gamma}_e\!\cdot\!\hat{\mathbf{p}}_e + \hat{\mathbf{p}}_m^*\!\cdot\!\boldsymbol{\gamma}_m\!\cdot\!\hat{\mathbf{p}}_m\right)
$$

Here $\hat{\mathbf{p}}_e$ and $\hat{\mathbf{p}}_m = \hat{\mathbf{k}} \times \hat{\mathbf{p}}_e$ are the orthogonal electric and magnetic polarization unit vectors, and $\tilde{\eta} \in (0, 1]$ is the broadband absorption efficiency ($\tilde{\eta} = 1$ gives the universal causal bound, while $\tilde{\eta} = 1/2$ applies to minimum-scattering dipole antennas). For a vanishingly thin non-magnetic planar PEC circular disk of radius $a$ driven as an in-plane electric dipole ($\gamma_{e,\text{disk}} = \frac{16}{3}a^3$, $\gamma_{m,\parallel} = 0$, $D = 1.5$), this gives [@gustafsson2007]:

- **Universal causal disk bound ($\tilde{\eta} = 1$):** $Q_{\text{disk}} \ge \frac{9\pi}{16}(ka)^{-3} \approx 1.77\,(ka)^{-3}$.
- **Minimum-scattering electric-dipole disk ($\tilde{\eta} = 1/2$):** $Q_{\text{disk,MSA}} \ge \frac{9\pi}{8}(ka)^{-3} \approx \mathbf{3.53\,(ka)^{-3}}$—strictly $3\pi/4 \approx \mathbf{2.36\times}$ tighter than the corresponding PEC spherical-shell electric-dipole bound ($1.5/(ka)^3$, since $\gamma_{e,\text{sphere}} = 4\pi a^3$).

![Log-linear plot of minimum radiation quality factor Q_min versus electrical size ka for Chu-McLean single-mode, McLean dual TE+TM, and Gustafsson planar PEC disk bounds against the FR-4 dielectric loss ceiling Q_abs = 50, paired with a Chu bounding sphere and Gustafsson planar disk schematic.](diagrams/l03-chu-harrington-q-limit.svg)

## Physical Origin & Proof Sketch

Shrinking a resonator far below a free-space wavelength forces its evanescent reactive near field to explode relative to the weak propagating wave that escapes to infinity [@wheeler1947; @chu1948; @glybovski2016]:

1. **Spherical wave expansion outside radius $a$:** Outside the smallest enclosing sphere $r = a$, any free-space electromagnetic field expands rigorously in orthogonal transverse-electric ($\text{TE}_n$) and transverse-magnetic ($\text{TM}_n$) vector spherical harmonics governed by outgoing spherical Hankel functions $h_n^{(2)}(k_0 r)$ (under $e^{+j\omega t}$). For the lowest electric-dipole mode ($\text{TM}_1$), evaluating $E_\theta / H_\phi$ at $r = a$ yields an exact radial wave impedance identical to a high-pass Cauer ladder network:
   $$
   Z_{\text{TM}_1}(k_0 a) = \eta_0\left[\frac{1}{j k_0 a} + \frac{1}{\frac{1}{j k_0 a} + 1}\right] = \eta_0\,\frac{1 + j k_0 a - (k_0 a)^2}{j k_0 a\,(1 + j k_0 a)}
   $$
   (For the dual magnetic-dipole mode $\text{TE}_1$, the normalized radial *admittance* $Y_{\text{TE}_1}/\eta_0^{-1}$ takes the identical form.) Here the series capacitance $C_1 = a/(\eta_0 c_0) = \varepsilon_0 a$ and shunt inductance $L_1 = \mu_0 a$ quantify the **minimum unavoidable reactive energy stored strictly outside the sphere $r > a$**.
2. **Exact stored-energy ratio (McLean correction):** Defining radiation quality factor as $Q = 2\omega \max(W_e, W_m)/P_{\text{rad}}$ at resonance (optimistically assuming zero reactive energy stored *inside* $r < a$) and subtracting the divergent outward-propagating far-field power energy yields [@mclean1996]:
   - Single $\text{TM}_1$ (or $\text{TE}_1$) mode: $W_{\text{reactive}}$ scales as $(ka)^{-3} + (ka)^{-1}$, producing $Q_{\min} = (ka)^{-3} + (ka)^{-1}$ exactly without Chu's circuit approximation.
   - Equal-power $\text{TM}_1 + \text{TE}_1$: The dominant electric near field of $\text{TM}_1$ complements the dominant magnetic near field of $\text{TE}_1$, doubling $P_{\text{rad}}$ while keeping $\max(W_e, W_m)$ governed by one mode's $(ka)^{-3}$ term plus both modes' $(ka)^{-1}$ terms—yielding $Q_{\min,\text{dual}} = \frac{1}{2}(ka)^{-3} + (ka)^{-1}$.
   - Higher multipoles ($n \ge 2$, e.g., quadrupoles or toroidal modes in [[C13|anapole resonators]]) suffer steeper near-field scaling $\propto (ka)^{-(2n+1)}$, which is why Harrington [@harrington1960] showed that forcing directivity above $G_{\text{normal}} \approx (ka)^2 + 2ka$ causes $Q$ to explode.
3. **Optical theorem & static polarizability (Gustafsson generalization):** Applying Cauchy's integral theorem and the optical theorem to the forward-scattering dyadic ties the frequency-integrated extinction cross-section strictly to the static polarizability dyadics $\boldsymbol{\gamma}_e, \boldsymbol{\gamma}_m$ [@gustafsson2007]. Modern current-matrix convex optimization [@gustafsson2015] extends this directly to arbitrary PCB metal shapes.
4. **Impedance-derivative link to fractional bandwidth:** Yaghjian and Best [@yaghjian2005] proved that for an isolated single resonance ($Q \gg 1$), the matched VSWR fractional bandwidth tracks $Q$ inversely via $\text{FBW}_{\text{VSWR}} \approx \frac{S - 1}{Q\sqrt{S}}$ (yielding $\text{FBW}_{-10\text{dB}} \approx 0.667/Q$ for critical coupling, or $0.703/Q$ for optimal $n = 1$ matching via [[L02]]).

> [!IMPORTANT] Internal Energy Only Makes $Q$ Higher
> Chu's formula assumes **zero stored energy inside the bounding sphere** ($r < a$)—an idealization only approached when currents fill the entire spherical shell. Even on a hollow PEC sphere, interior electric fields raise the single-mode $\text{TM}_1$ lower bound from $1/(ka)^3$ to $1.5/(ka)^3$. Flat planar metasurface unit cells ([[C07]], [[C09]]) concentrate strong fields inside thin dielectric gaps, storing substantial *internal* reactive energy and pushing measured $Q_{\text{rad}}$ well above Chu's sphere curve toward or above the Gustafsson planar disk bound.

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical Metasurface Value |
| :--- | :--- | :--- | :--- |
| $a$ | Radius of minimum sphere enclosing one resonator/cell | $\text{m}$ | $1.5\text{–}6\text{ mm}$ ($p/\sqrt{2}$ for square cell) |
| $k_0 = 2\pi/\lambda_0$ | Free-space wavenumber | $\text{rad/m}$ | $209.6\text{ rad/m}$ ($10\text{ GHz}$) |
| $ka$ | Dimensionless electrical size | $\text{rad}$ | $0.2\text{–}0.9$ (sub-wavelength regime) |
| $W_e,\; W_m$ | Cycle-averaged stored electric / magnetic near-field energy | $\text{J}$ | Evanescent part $\propto (ka)^{-3}$ |
| $P_{\text{rad}}$ | Time-averaged radiated power | $\text{W}$ | Balanced against $P_{\text{loss}}$ in [[L13]] |
| $Q_{\text{rad}}$ | Radiation quality factor | dimensionless | $2.5$ ($ka=0.89$) to $130$ ($ka=0.2$) |
| $D,\; G_{\text{normal}}$ | Directivity / Harrington normal gain $(ka)^2 + 2ka$ | dimensionless | $1.5$ (dipole), $3.0$ (Huygens $\text{TE}_1+\text{TM}_1$) |
| $\boldsymbol{\gamma}_e,\; \boldsymbol{\gamma}_m$ | Static electric / magnetic polarizability dyadics | $\text{m}^3$ | $4\pi a^3$ (sphere), $(16/3)a^3$ (PEC disk) |
| $\tilde{\eta}$ | Broadband absorption efficiency ($\sigma_a / \sigma_{\text{ext}}$) | dimensionless | $1/2$ (minimum-scattering dipole), $\le 1$ |

## Regime of Validity & Related Bounds

The bound applies strictly to **passive, lossless, linear, time-invariant** single-port scatterers/radiators radiating into unbounded free space (an infinite PEC ground plane introduces an image source that must be included inside the mirrored bounding sphere of the combined element + image).

- **Bandwidth ceiling ([[L02]]):** Combining $Q_{\min}(ka)$ with [[L02|Bode–Fano]] yields the exact upper bound on passive impedance-matched bandwidth for any matching order $n$ [@fano1950; @yaghjian2005].
- **Substrate loss ceiling ([[L13]]):** Real metals and dielectrics add absorption channel $Q_{\text{abs}} \approx 1/\tan\delta$, giving $1/Q_{\text{tot}} = 1/Q_{\text{rad}} + 1/Q_{\text{abs}}$ and radiation efficiency $\eta_{\text{rad}} = Q_{\text{tot}}/Q_{\text{rad}}$. On FR-4 ($\tan\delta \approx 0.02$, $Q_{\text{abs}} \approx 50$), shrinking an isolated resonator until $Q_{\text{rad}} > 50$ ($ka < 0.28$) causes **more than half its energy to turn into heat** rather than radiate!
- **Isolated meta-atoms vs. infinite periodic arrays:** Placing electrically small meta-atoms inside an infinite periodic array ([[C09|Lattice Interaction Constant]]) modifies radiation resistance via mutual Floquet coupling—an array of tightly packed cells radiates collectively as an extended planar sheet governed by [[L01|Rozanov]] rather than independent spheres. Nevertheless, the isolated-cell Chu/Gustafsson bound remains an essential diagnostic for resonant-cell miniaturization, localized defects, and finite small-aperture meta-antennas.
- **Magnetic loading ([[L11]]):** Filling an electrically small inductor core with permeability $\mu_s > 1$ increases $\boldsymbol{\gamma}_m$ without expanding $a$, yet hits [[L11|Snoek's ferromagnetic limit]] above a few GHz.

## Quantitative Engineering Audit

The table below quantifies $Q_{\min}$ (Chu–McLean sphere and Gustafsson MSA planar PEC disk), maximum $-10\text{ dB}$ fractional bandwidth (single-tuned critical match $0.667/Q$ vs. infinite-order [[L02|Bode–Fano]] ceiling $2.729/Q$ applied to $Q_{\min,\text{single}}$), and achievable efficiency on standard FR-4 ($Q_{\text{abs}} = 50$, $\tan\delta = 0.02$):

| Electrical Size $ka$ | Cell Size $2a/\lambda_0$ | $Q_{\min,\text{single}}$ (Chu–McLean) | $Q_{\min,\text{dual}}$ (Exact $\text{TE}_1+\text{TM}_1$) | $Q_{\text{disk,MSA}}$ ($\frac{9\pi}{8}(ka)^{-3}$) | $\text{FBW}_{-10\text{dB}}$ ($n=1$, crit.) | $\text{FBW}_{-10\text{dB}}$ (Bode–Fano $n=\infty$) | $Q_{\text{tot}}$ on FR-4 ($Q_{\text{abs}}=50$) | $\eta_{\text{rad}}$ on FR-4 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **$0.10$** | $\lambda_0/31.4$ | **$1010.0$** | $510.0$ | $3534$ | $0.066\%$ | $0.270\%$ | $47.6$ | **$4.7\%$** |
| **$0.15$** | $\lambda_0/20.9$ | **$303.0$** | $153.0$ | $1047$ | $0.220\%$ | $0.901\%$ | $42.9$ | **$14.2\%$** |
| **$0.20$** | $\lambda_0/15.7$ | **$130.0$** | $67.5$ | $441.8$ | $0.513\%$ | $2.099\%$ | $36.1$ | **$27.8\%$** |
| **$0.25$** | $\lambda_0/12.6$ | **$68.0$** | $36.0$ | $226.2$ | $0.981\%$ | $4.013\%$ | $28.8$ | **$42.4\%$** |
| **$0.30$** | $\lambda_0/10.5$ | **$40.4$** | $21.9$ | $130.9$ | $1.652\%$ | $6.759\%$ | $22.3$ | **$55.3\%$** |
| **$0.40$** | $\lambda_0/7.85$ | **$18.1$** | $10.3$ | $55.2$ | $3.680\%$ | $15.05\%$ | $13.3$ | **$73.4\%$** |
| **$0.50$** | $\lambda_0/6.28$ | **$10.0$** | $6.00$ | $28.3$ | $6.670\%$ | $27.29\%$ | $8.33$ | **$83.3\%$** |
| **$0.70$** | $\lambda_0/4.49$ | **$4.34$** | $2.89$ | — | $15.35\%^*$ | $62.82\%^*$ | $4.00$ | **$92.0\%$** |
| **$1.00$** | $\lambda_0/3.14$ | **$2.00$** | $1.50$ | — | $33.35\%^*$ | $>100\%^*$ | $1.92$ | **$96.2\%$** |

*\*Note:* The inverse relation $\text{FBW} \propto 1/Q$ is a narrowband approximation accurate for $Q \gtrsim 5$ ($ka \lesssim 0.6$); at $ka \ge 0.7$, multi-mode dispersion and non-small aperture effects dominate. The Gustafsson leading-order $(ka)^{-3}$ disk bound is likewise strictly small-antenna asymptotic ($ka \lesssim 0.5$).

## Worked Numerical Example

**Problem:** An X-band RF engineer designs a standalone resonant meta-atom / compact patch radiator (or evaluates the intrinsic single-element $Q$ of a unit cell prior to array coupling) at $f_0 = 10.0\text{ GHz}$ ($\lambda_0 = 29.98\text{ mm}$, $k_0 = 209.6\text{ rad/m}$) on either FR-4 ($\tan\delta = 0.02$) or Rogers RT/duroid 5880 ($\tan\delta = 0.0009$). Compare a conventional $6.0\text{ mm} \times 6.0\text{ mm}$ footprint against a heavily miniaturized $2.5\text{ mm} \times 2.5\text{ mm}$ element (circumscribing sphere radius $a = p/\sqrt{2}$).

**Solution:**
1. **Conventional footprint ($p = 6.0\text{ mm} \approx \lambda_0/5$):**
   - Bounding radius $a = 6.0/\sqrt{2} = 4.24\text{ mm}$, giving electrical size $ka = 0.2096 \times 4.24 = \mathbf{0.889}$.
   - Single-mode Chu–McLean bound: $Q_{\min,\text{single}} = (0.889)^{-3} + (0.889)^{-1} = 1.423 + 1.125 = \mathbf{2.55}$ (dual-mode exact: $1.84$).
   - Easily supports wideband operation: even a single-tuned optimal match ($n = 1$) allows $\text{FBW}_{-10\text{dB}} \approx 0.703 / 2.55 = 27.6\%$, and FR-4 dielectric loss only reduces $Q_{\text{tot}}$ from $2.55$ to $2.42$ ($\eta_{\text{rad}} = \mathbf{95.2\%}$).
2. **Miniaturized footprint ($p = 2.5\text{ mm} \approx \lambda_0/12$):**
   - Bounding radius $a = 2.5/\sqrt{2} = 1.77\text{ mm}$, giving $ka = \mathbf{0.370}$.
   - Single-mode Chu–McLean bound jumps nearly $9\times$ to $Q_{\min,\text{single}} = (0.370)^{-3} + (0.370)^{-1} = 19.66 + 2.70 = \mathbf{22.36}$ (dual-mode exact: $12.53$; planar PEC disk MSA bound $\frac{9\pi}{8}(0.370)^{-3} \approx \mathbf{69.7}$).
   - Even at the optimistic spherical Chu bound, passive $-10\text{ dB}$ single-tuned bandwidth collapses to $\text{FBW} \le 0.703 / 22.36 = \mathbf{3.14\%}$ (and infinite-order Bode–Fano caps at $12.20\%$).
   - On FR-4 ($Q_{\text{abs}} = 50$), dielectric dissipation drags $Q_{\text{tot}}$ down to $15.45$ and destroys efficiency: $\eta_{\text{rad}} = 15.45/22.36 = \mathbf{69.1\%}$ (roughly $31\%$ of incident power becomes heat—and even worse for a realistic planar patch closer to $Q_{\text{disk,MSA}} \approx 70$, where $\eta_{\text{rad}}$ drops below $42\%$). Switching to Rogers 5880 ($Q_{\text{abs}} = 1111$) recovers $\eta_{\text{rad}} = \mathbf{98.0\%}$ at the Chu floor, though the narrow bandwidth ceiling remains strictly unchanged.

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Relaxes the $Q$ Limit | Secondary Limit / Trade-Off |
| :--- | :--- | :--- |
| **Dual-mode $\text{TE}_1 + \text{TM}_1$ excitation** ([[C14]]) | Exciting balanced electric and magnetic dipoles cuts $Q_{\min}$ nearly in half ($0.5/ka^3 + 1/ka$) and raises normal gain to $G = 3$ | Doubles structural complexity (3D folded helix or bi-layer Huygens' cell) |
| **3D spherical / volumetric space-filling** | Approaches the spherical shell bound instead of suffering the $2.36\times$ planar Gustafsson disk penalty | Incompatible with ultra-thin single-layer planar PCB fabrication |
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
| 2026-12-23 | Technical & visual audit correction: removed spurious `^{-1}` exponent in `Z_{TM1}` radial impedance, corrected Gustafsson `D/Q` equation to exact broadband absorption efficiency `\tilde{\eta}` form and exact PEC disk bound `9\pi/8 (ka)^{-3}`, added missing Harrington (1960) normal-gain bound and citation, clarified isolated-atom vs. periodic-array framing, and rebuilt SVG diagram without overlaps. |
