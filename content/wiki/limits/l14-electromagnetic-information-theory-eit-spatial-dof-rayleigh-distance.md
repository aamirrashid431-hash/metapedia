---
id: 'L14'
type: 'limit'
slug: 'electromagnetic-information-theory-eit-spatial-dof-rayleigh-distance'
title: 'Electromagnetic Information Theory (EIT) Spatial DoF & Rayleigh Distance Bound'
short_title: 'Electromagnetic Information Theory (EIT)…'
domain: 'Fundamental Physical Limits'
priority: 'Limit'
track: 'Track B — Included'
module: 'Module 5: Solvers, AI/PINN Inverse Design & VNA Test'
status: 'complete'
last_updated: '2026-12-26'
summary: 'Diffraction caps the strongly coupled spatial degrees of freedom between finite apertures at N_DoF ≈ A_tx A_rx / (λ₀ R)² (per polarization, paraxial LoS), while d_Rayleigh = 2D²/λ₀ marks where plane-wave far-field models fail into spherical near-field beamfocusing.'
core_equation: 'd_{\text{Rayleigh}} = \frac{2D^2}{\lambda_0}, \qquad N_{\text{DoF}} \approx \frac{A_{\text{tx}}\,A_{\text{rx}}}{(\lambda_0 R)^2}'
prerequisites: ['C01']
related_concepts: ['C32', 'C33', 'C66', 'C67', 'C71', 'C72', 'C83']
related_limits: ['L04', 'L08', 'L09', 'L15']
metalab_links: ['https://aamirrashid431-hash.github.io/metalab/']
blog_links: []
references: ['miller2019', 'miller2000', 'piestun2000', 'slepian1961', 'poon2005', 'direnzo2020', 'decarli2021', 'zhu2024eit', 'tang2021', 'imani2020']
aliases: ['Fraunhofer Distance Bound', 'EIT Spatial Degrees of Freedom', 'Communication Modes Bound', 'Near-Field MIMO Rank Limit']
---

## Exact Bound / Law

Electromagnetic Information Theory (EIT) unites Maxwell's dyadic Green's-function operator with Shannon channel capacity to bound how many independent spatial communication or imaging channels ("communication modes") can ever connect a transmitting aperture of area $A_{\text{tx}}$ and maximum transverse extent $D$ to a receiving aperture of area $A_{\text{rx}}$ separated by range $R$ at free-space wavelength $\lambda_0$ [@miller2000; @miller2019; @zhu2024eit].

First, the **Rayleigh (Fraunhofer) distance** $d_{\text{Rayleigh}}$ defines the standard $\pi/8$ ($22.5^\circ$) spherical-wave phase-curvature boundary between the far-field (plane-wave) and radiative near-field (Fresnel spherical-wave) regimes [@direnzo2020; @decarli2021]:

$$
d_{\text{Rayleigh}} \;=\; \frac{2D^2}{\lambda_0} \qquad \Bigl(\text{Fresnel boundary: } d_{\text{Fresnel}} = 0.62\sqrt{D^3/\lambda_0}\Bigr)
$$

Second, in a **paraxial, line-of-sight (LoS), free-space link** between two planar facing apertures separated by $R$ ($D_{\text{tx}}, D_{\text{rx}} \ll R$ or moderately near-field), the number of **strongly coupled orthogonal spatial degrees of freedom** per polarization is bounded by the 2D Fresnel–Shannon number [@miller2000; @piestun2000; @miller2019]:

$$
N_{\text{DoF}}^{\text{(1-pol)}} \;\approx\; \frac{A_{\text{tx}}\,A_{\text{rx}}}{(\lambda_0 R)^2}, \qquad N_{\text{DoF}}^{\text{(2-pol)}} \;\approx\; 2\,\frac{A_{\text{tx}}\,A_{\text{rx}}}{(\lambda_0 R)^2}
$$

More generally, for arbitrary non-paraxial angles, finite scattering volumes, or rich multipath environments with subtended solid angles $\Omega_{\text{tx}}, \Omega_{\text{rx}}$ (in steradians), the spatial DoF obeys **Poon–Brodersen–Tse's signal-space ceiling** [@poon2005]:

$$
N_{\text{DoF}}^{\text{(gen)}} \;\le\; \min\!\left(\frac{A_{\text{tx}}\,\Omega_{\text{tx}}}{\lambda_0^2},\;\frac{A_{\text{rx}}\,\Omega_{\text{rx}}}{\lambda_0^2}\right) \;\le\; \frac{2\pi\,A_{\min}}{\lambda_0^2} \quad \text{(per polarization, half-space)}
$$

**The core audit rule:** Adding more sub-wavelength meta-atoms inside a fixed aperture area $A$ (oversampling past $\lambda_0/2$) **cannot** create extra far-field spatial DoF beyond $N_{\text{DoF}}$. In the far field ($R > d_{\text{Rayleigh}}$), an LoS link collapses to rank 1 per polarization ($N_{\text{DoF}} < 1$ means Friis path loss $P_r/P_t = A_{\text{tx}}A_{\text{rx}}/(\lambda_0 R)^2 < 1$), whereas in **6G mmWave/sub-THz large RIS links** ($28\;\text{GHz}$ $64\times 64$ RIS, $D = 34.3\;\text{cm} \Rightarrow d_{\text{Rayleigh}} = 21.9\;\text{m}$), practical users routinely sit *inside* the radiative near field where plane-wave steering vectors fail!

![Two-panel plot quantifying the EIT Spatial DoF and Rayleigh Distance Bound (L14). Left: log-log plot of Rayleigh distance d_Rayleigh = 2D²/λ₀ vs. square aperture side length D from 5 cm to 2 m across four frequencies—3.5 GHz (muted gold), 10 GHz (slate blue), 28 GHz (Oxford navy), and 100 GHz (emerald)—with the 28 GHz 64×64 RIS benchmark (D = 34.3 cm, d_R = 21.9 m) marked in crimson above the shaded R = 10 m small-cell near-field zone. Right: exact 2D Slepian prolate spheroidal wave function (PSWF) normalized coupling eigenvalues |σ_n|²/|σ₁|² vs. mode index n computed from the sinc-kernel operator for N_DoF = 12 (navy), N_DoF = 4 (slate), and far-field N_DoF ≈ 0.5 (crimson), illustrating the sharp step-off into the noise-limited exponential tunneling cliff.](diagrams/l14-electromagnetic-information-theory-eit-spatial-dof-rayleigh-distance.svg)

## Physical Origin & Proof Sketch

### 1. Spherical-Wave Phase Error & the Rayleigh Distance
Consider a planar aperture of maximum dimension $D$ centered at the origin and an observation point on boresight at distance $R$. Expanding the distance $r = \sqrt{R^2 + (D/2)^2}$ from the aperture edge under $D \ll R$ (with $e^{+j\omega t}$ spatial phase $e^{-jk_0 r}$) gives:

$$
\Delta r \;=\; \sqrt{R^2 + \frac{D^2}{4}} - R \;\approx\; \frac{D^2}{8R} \qquad \Longrightarrow \qquad \Delta\phi \;=\; k_0 \Delta r \;\approx\; \frac{2\pi}{\lambda_0}\cdot\frac{D^2}{8R} \;=\; \frac{\pi D^2}{4\lambda_0 R}
$$

Requiring the maximum center-to-edge phase curvature to stay below the standard Fraunhofer criterion **$\Delta\phi \le \pi/8$** ($22.5^\circ$, limiting quadratic phase gain loss to $<0.1\;\text{dB}$) yields directly:

$$
\frac{\pi D^2}{4\lambda_0 R} \;\le\; \frac{\pi}{8} \qquad \Longleftrightarrow \qquad R \;\ge\; \frac{2D^2}{\lambda_0} \;=\; d_{\text{Rayleigh}}
$$

*(Important convention check: if $D$ denotes the **side length** of a square $64\times 64$ RIS at $28\;\text{GHz}$, $D = 34.3\;\text{cm} \Rightarrow d_{\text{Rayleigh}} = 21.9\;\text{m}$; using the **diagonal** $D_{\text{diag}} = \sqrt{2}\,D = 48.5\;\text{cm}$ doubles the boundary to $43.9\;\text{m}$! For an RIS-assisted two-hop link with distances $d_1, d_2$, the far-field criterion demands both $d_1, d_2 \ge 2D^2/\lambda_0$, or equivalently the harmonic condition $\frac{1}{d_1} + \frac{1}{d_2} \le \frac{\lambda_0}{2D^2}$ [@tang2021].)*

### 2. Dyadic Green's Function SVD & Slepian's Step-Off Theorem
Under $e^{+j\omega t}$, electric currents $\mathbf{J}(\mathbf{r}')$ inside transmit volume/surface $V_{\text{tx}}$ generate electric fields $\mathbf{E}(\mathbf{r}) = -j\omega\mu_0 \int_{V_{\text{tx}}} \bar{\bar{\mathbf{G}}}(\mathbf{r}, \mathbf{r}')\,\mathbf{J}(\mathbf{r}')\,dV'$ on receive domain $V_{\text{rx}}$, where $\bar{\bar{\mathbf{G}}}$ is the free-space dyadic Green's function [@miller2000; @piestun2000]. Forming the compact Hilbert–Schmidt operator $\mathcal{G}^\dagger \mathcal{G}$ and performing singular-value decomposition (SVD) yields strictly orthogonal transmit/receive current modes ("communication modes") with real coupling powers $|\sigma_n|^2$.

For two parallel rectangular apertures ($L_{\text{tx},x}\times L_{\text{tx},y}$ and $L_{\text{rx},x}\times L_{\text{rx},y}$) at paraxial distance $R$, the Fresnel scalar kernel factors into separable 1D finite-Fourier-transform operators with space–bandwidth product $N_{1,x} = L_{\text{tx},x}L_{\text{rx},x}/(\lambda_0 R)$ and $N_{1,y} = L_{\text{tx},y}L_{\text{rx},y}/(\lambda_0 R)$. By **Slepian & Pollak's prolate spheroidal wave function (PSWF) theorem** [@slepian1961], the 1D eigenvalues cluster near unity up to $n \approx N_1$ and then plunge *super-exponentially* toward zero! Taking all pairwise products gives the exact 2D sum rule [@miller2000; @miller2019]:

$$
\sum_{n=1}^{\infty} |\sigma_n|^2 \;=\; \frac{1}{(\lambda_0 R)^2}\int_{A_{\text{tx}}}\int_{A_{\text{rx}}} dA_{\text{tx}}\,dA_{\text{rx}} \;=\; \frac{A_{\text{tx}}\,A_{\text{rx}}}{(\lambda_0 R)^2} \;=\; N_{\text{DoF}}^{\text{(1-pol)}}
$$

*(Note the physical duality! In the **far field** where $N_{\text{DoF}} \ll 1$, $|\sigma_1|^2 \approx N_{\text{DoF}}$ simply recovers the **Friis transmission equation** $P_r/P_t = G_t G_r (\lambda_0/4\pi R)^2 = A_{\text{tx}}A_{\text{rx}}/(\lambda_0 R)^2$, leaving only **1** weakly coupled LoS mode. Only when $R < D_{\text{tx}} D_{\text{rx}}/\lambda_0$—half of $d_{\text{Rayleigh}}$ for equal square panels!—does $N_{\text{DoF}}$ exceed $1$, unlocking genuine multi-stream LoS multiplexing with $|\sigma_n|^2 \approx 1$ [@decarli2021; @miller2019].)*

### 3. Evanescent Near-Field Modes & Noise Regularization
Why can we not invert the exponentially tiny eigenvalues $|\sigma_n|^2 \ll 1$ beyond $N_{\text{DoF}}$ to achieve infinite "super-oscillatory" capacity? Because Shannon capacity sums across modes with water-filling power allocation $P_n$:

$$
C \;=\; \sum_{n=1}^{\infty} \log_2\!\left(1 + \frac{P_n\,|\sigma_n|^2}{N_0 B}\right)
$$

In the tunneling tail ($n > N_{\text{DoF}}$), $|\sigma_n|^2$ decays faster than exponentially (and reactive evanescent waves decay as $e^{-\sqrt{k_\parallel^2 - k_0^2}\,R}$), so fighting the cliff demands *exponentially* higher transmit power—meaning the effective DoF grows only logarithmically with SNR while the radiative cutoff stays firmly pinned at $N_{\text{DoF}}$ [@piestun2000; @miller2019; @zhu2024eit].

## SI Symbol & Parameter Table

| Symbol | Physical Meaning | SI Unit | Typical Value / Range |
| :--- | :--- | :--- | :--- |
| $d_{\text{Rayleigh}}$ | Rayleigh / Fraunhofer far-field boundary ($2D^2/\lambda_0$) | $\text{m}$ | $8.2\;\text{m}$ ($35\;\text{cm}$ @ $10\;\text{GHz}$); $21.9\;\text{m}$ ($64\times 64$ @ $28\;\text{GHz}$) |
| $D$ | Largest transverse aperture dimension (side or diagonal) | $\text{m}$ | $0.1\text{–}1.0\;\text{m}$ (RIS / metalens / base-station array) |
| $A_{\text{tx}}, A_{\text{rx}}$ | Projected transmit / receive aperture areas | $\text{m}^2$ | $L_x L_y \cos\theta$ (oblique foreshortening) |
| $\lambda_0$ | Free-space operating wavelength ($c_0 / f_0$) | $\text{m}$ | $30.0\;\text{mm}$ ($10\;\text{GHz}$); $10.7\;\text{mm}$ ($28\;\text{GHz}$); $2.14\;\text{mm}$ ($140\;\text{GHz}$) |
| $R$ | Link distance between aperture centers | $\text{m}$ | $1\text{–}50\;\text{m}$ (indoor/small-cell 6G RIS) |
| $N_{\text{DoF}}$ | Strongly coupled spatial degrees of freedom (effective rank) | dimensionless | $1$ (far-field LoS); $4\text{–}100+$ (near-field / rich scatter) |
| $\sigma_n$ | $n$-th singular value of the Green's-function operator | dimensionless | Plateau $\approx 1$ for $n \le N_{\text{DoF}}$; exponential drop for $n > N_{\text{DoF}}$ |
| $\Omega_{\text{tx}}, \Omega_{\text{rx}}$ | Solid angle subtended by scattering clusters / horizon | $\text{sr}$ | $\le 2\pi\;\text{sr}$ (forward hemisphere) |

## Regime of Validity & Related Bounds

- **Basis-independence kills "OAM breaks the DoF limit" claims ([[C33]]):** [[C33|Orbital angular momentum (OAM) vortex beams]] are merely one orthogonal expansion basis (azimuthal Laguerre–Gaussian/Bessel modes) inside the finite-dimensional Hilbert space bounded by $N_{\text{DoF}}$ [@miller2019]. They cannot squeeze extra independent channels through a pair of apertures beyond the SVD communication-mode ceiling!
- **6G RIS cascaded path-loss scaling ([[C66]], [[C67]]):** Standard [[C66|RIS product-distance path loss]] ($P_r/P_t \propto d_1^{-2} d_2^{-2}$) assumes both hops are in the far field ($d_1, d_2 > d_{\text{Rayleigh}}$) [@tang2021]. Inside the near field ($d < d_{\text{Rayleigh}}$), spherical phase curvature alters path loss toward specular $1/(d_1 + d_2)^2$ scaling and breaks far-field DFT beam codebooks, requiring near-field polar/distance-aware [[C67|channel estimation]].
- **Computational imaging & space-time apertures ([[C72]], [[C71]]):** The number of independent scene voxels resolvable by a [[C72|frequency-diverse dynamic meta-imager]] equals its spatial DoF ($\sim A_{\text{ap}}\Omega_{\text{scene}}/\lambda_0^2$, multiplied by bandwidth diversity when targets scatter in 3D) [@imani2020]. Similarly, wave-domain matrix rank inside a [[C71|stacked intelligent metasurface (SIM)]] is bounded by $N_{\text{DoF}}$ between adjacent layers—linking directly to [[L08|Miller's overlapping-channel thickness bound]].
- **Finite-aperture foreshortening & sampling ([[L04]], [[L15]]):** At oblique angle $\theta$, effective aperture shrinks to $A_{\text{eff}} = A\cos\theta$, reducing $N_{\text{DoF}}$ and requiring sub-$\lambda_0/2$ cell pitch ([[L04]]) only to avoid grating lobes—not to multiply far-field DoF. For [[L15|VNA testing]], placing horns closer than $d_{\text{Rayleigh}}$ requires focused lens horns or spherical-wave calibration.
- **Unitarity & reciprocity ([[L09]]):** Any passive metasurface interposed between $A_{\text{tx}}$ and $A_{\text{rx}}$ acts as a contractive scattering matrix ($\mathbf{S}^\dagger\mathbf{S} \le \mathbf{I}$) and cannot amplify the singular-value energy sum $\sum |\sigma_n|^2$ beyond passive capture/redirection of incident flux.

## Quantitative Engineering Audit Table

| Metasurface / Array Scenario | $f_0$ ($\lambda_0$) | Aperture $D$ (Side) | $d_{\text{Fresnel}}$ | $d_{\text{Rayleigh}} = 2D^2/\lambda_0$ | $d_{\text{Rayleigh}}$ (Diag. $\sqrt{2}D$) | Typical Link $R$ | Regime & Active LoS DoF |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Sub-6 GHz $16\times 16$ RIS** | $3.5\;\text{GHz}$ ($85.7\;\text{mm}$) | $68.5\;\text{cm}$ | $1.20\;\text{m}$ | **$10.96\;\text{m}$** | $21.9\;\text{m}$ | $30\;\text{m}$ | Far field (plane wave, rank 1/pol) |
| **X-Band Lab Absorber Panel** | $10.0\;\text{GHz}$ ($30.0\;\text{mm}$) | $35.0\;\text{cm}$ | $0.74\;\text{m}$ | **$8.17\;\text{m}$** | $16.3\;\text{m}$ | $1.2\;\text{m}$ | Near field (spherical wave! Use gating / lens horn) |
| **mmWave $64\times 64$ RIS (Track B)** | $28.0\;\text{GHz}$ ($10.7\;\text{mm}$) | $34.3\;\text{cm}$ | $1.20\;\text{m}$ | **$21.93\;\text{m}$** | $43.9\;\text{m}$ | $10\;\text{m}$ | **Radiative near field** (beamfocusing essential) |
| **mmWave $128\times 128$ XL-RIS** | $28.0\;\text{GHz}$ ($10.7\;\text{mm}$) | $68.5\;\text{cm}$ | $3.40\;\text{m}$ | **$87.7\;\text{m}$** | $175.4\;\text{m}$ | $20\;\text{m}$ | Deep near field (spherical phase + amplitude taper) |
| **60 GHz Indoor Metasurface** | $60.0\;\text{GHz}$ ($5.00\;\text{mm}$) | $30.0\;\text{cm}$ | $1.29\;\text{m}$ | **$36.0\;\text{m}$** | $72.0\;\text{m}$ | $10\;\text{m}$ | Near field ($2\times 0.3\;\text{m} \Rightarrow N_{\text{DoF}} \approx 3.2$/pol) |
| **Sub-THz $10\;\text{cm}$ RIS** | $140\;\text{GHz}$ ($2.14\;\text{mm}$) | $10.0\;\text{cm}$ | $0.42\;\text{m}$ | **$9.34\;\text{m}$** | $18.7\;\text{m}$ | $5\;\text{m}$ | Near field ($d < d_{\text{Rayleigh}}$ even at $10\;\text{cm}$!) |

## Legitimate Workarounds & Their Own Limits

| Strategy | How It Expands Usable Spatial Channels | Secondary Limit / Trade-Off |
| :--- | :--- | :--- |
| **Enlarge physical aperture $D$ ($A$)** | Scales $N_{\text{DoF}} \propto A_{\text{tx}}A_{\text{rx}}$ quadratically with area | Enlarges $d_{\text{Rayleigh}} \propto D^2$; wind load, cost, and near-field beam-training overhead |
| **Raise carrier frequency $f_0$ ($\downarrow\lambda_0$)** | Scales $N_{\text{DoF}} \propto f_0^2$ for fixed physical area | Higher path loss, molecular absorption, tighter PCB/fab tolerances, phase-noise penalty |
| **Exploit near-field beamfocusing ($R < d_{\text{Rayleigh}}$)** | Unlocks distance-resolved LoS multiplexing ("location-division multiple access") [@decarli2021] | Only works for $R \lesssim D_{\text{tx}}D_{\text{rx}}/\lambda_0$; wideband "beam-split" squint across $B$ |
| **Rich multipath / wall-mounted RIS** | Raises effective subtended solid angle $\Omega$ toward $2\pi\;\text{sr}$ [@poon2005] | Requires full CSI estimation ([[C67]]) with pilot overhead scaling with $N$ |
| **Dual polarization (and tri-pol in rich scatter)** | Multiplies $N_{\text{DoF}}$ by $2\times$ (far-field transverse) or up to $3\times$ (isotropic 3D near field) | Doubles RF chains / varactor control lines; cross-pol isolation limits |
| **Frequency / time multiplexing** | Adds orthogonal time–frequency DoF ($2BT$) independent of aperture area | Consumes spectrum; still bounded per Hz by $N_{\text{DoF}}$ |

## Worked Numerical Example

**Problem:** A $28.0\;\text{GHz}$ ($\lambda_0 = 10.71\;\text{mm}$) 6G indoor link deploys a square **$64\times 64$ half-wavelength RIS** ($p = \lambda_0/2 = 5.35\;\text{mm}$, side $D_{\text{tx}} = 34.26\;\text{cm}$, area $A_{\text{tx}} = 0.1174\;\text{m}^2$).
- **(a)** Compute $d_{\text{Fresnel}}$ and $d_{\text{Rayleigh}}$ (using both side length $D$ and diagonal $\sqrt{2}D$). Confirm whether a user at $R = 10.0\;\text{m}$ sits in the far field or near field.
- **(b)** Suppose the RIS communicates directly in LoS with an **identical $64\times 64$ receive metasurface** ($D_{\text{rx}} = 34.26\;\text{cm}$). Compute the paraxial spatial DoF $N_{\text{DoF}}^{\text{(1-pol)}}$ and $N_{\text{DoF}}^{\text{(2-pol)}}$ at $R = 3.0\;\text{m}$, $R = 10.0\;\text{m}$, and $R = 21.93\;\text{m}$.
- **(c)** Now suppose the receiver shrinks to a handheld $16\times 16$ array ($D_{\text{rx}} = 8.57\;\text{cm}$, $A_{\text{rx}} = 7.34\times 10^{-3}\;\text{m}^2$) at $R = 5.0\;\text{m}$. Can it support 4 independent LoS streams?

**Solution:**
1. **Near-field boundaries ($28.0\;\text{GHz}$, $\lambda_0 = 10.707\;\text{mm}$):**
   $$
   d_{\text{Fresnel}} = 0.62\sqrt{\frac{(0.3426)^3}{0.010707}} = \mathbf{1.20\;\text{m}}, \qquad d_{\text{Rayleigh}} = \frac{2(0.3426)^2}{0.010707} = \mathbf{21.93\;\text{m}}
   $$
   *(Using the panel diagonal $D_{\text{diag}} = 48.45\;\text{cm}$ raises $d_{\text{Rayleigh}}$ to **$43.86\;\text{m}$**.)* Because $1.20\;\text{m} < R = 10.0\;\text{m} < 21.93\;\text{m}$, the user sits squarely in the **radiative near field**—far-field plane-wave steering suffers severe phase error ($\Delta\phi \approx 39.5^\circ > 22.5^\circ$)!
2. **Symmetric $64\times 64 \to 64\times 64$ LoS spatial DoF:**
   With $A_{\text{tx}} A_{\text{rx}} = (0.1174)^2 = 0.01378\;\text{m}^4$:
   - At **$R = 3.0\;\text{m}$:** $N_{\text{DoF}}^{\text{(1-pol)}} = 0.01378 / (0.010707 \times 3.0)^2 = \mathbf{13.4}$ ($\approx \mathbf{26.7}$ dual-pol!).
   - At **$R = 10.0\;\text{m}$:** $N_{\text{DoF}}^{\text{(1-pol)}} = \mathbf{1.20}$ ($\approx \mathbf{2.40}$ dual-pol—just barely entering LoS multiplexing!).
   - At **$R = 21.93\;\text{m} = d_{\text{Rayleigh}}$:** $N_{\text{DoF}}^{\text{(1-pol)}} = \mathbf{0.25} < 1$ (only **1** weakly coupled LoS plane-wave mode per polarization, carrying Friis power ratio $-6.0\;\text{dB}$!).
3. **Audit of $64\times 64 \to 16\times 16$ handheld at $R = 5.0\;\text{m}$:**
   $$
   N_{\text{DoF}}^{\text{(1-pol)}} = \frac{0.1174 \times 7.34\times 10^{-3}}{(0.010707 \times 5.0)^2} = \mathbf{0.30}, \qquad N_{\text{DoF}}^{\text{(2-pol)}} = \mathbf{0.60} < 4
   $$
   **Impossible in pure LoS!** Supporting 4 independent streams to that $8.6\;\text{cm}$ handheld requires rich multipath scattering (raising $\Omega_{\text{rx}}$) or shrinking $R$ below $1.37\;\text{m}$ ($N_{\text{DoF}}^{\text{(2-pol)}} \ge 4$).

## Paper-Review Red Flags

1. **"Ultra-dense $\lambda_0/20$ metasurface packs $100\times$ more spatial DoF into the same aperture":** Violates Slepian–Pollak and Poon–Brodersen–Tse [@slepian1961; @poon2005]! Packing extra sub-wavelength elements oversamples the *same* $A/\lambda_0^2$ wavevector disk—it improves beamforming efficiency/impedance control, not far-field spatial rank.
2. **"OAM vortex multiplexing achieves unbounded capacity between two fixed apertures in LoS":** OAM beams are a rotationally symmetric subspace of the finite communication-mode space bounded by $N_{\text{DoF}}$ [@miller2019]; higher topological charge $|\ell|$ simply diverges past the receive aperture edge.
3. **Using far-field $1/(d_1^2 d_2^2)$ Friis path-loss or DFT codebooks for a meter-scale mmWave/THz RIS inside $d_{\text{Rayleigh}}$:** Silently introduces $>22.5^\circ$ spherical phase error, overestimates link loss at short ranges, and misses near-field beamfocusing gain [@tang2021; @decarli2021].
4. **Claiming "infinite resolution" or sub-diffraction far-field imaging by inverting tiny Green's-function singular values without reporting SNR:** Inverting eigenvalues in the tunneling cliff ($n > N_{\text{DoF}}$) amplifies noise exponentially [@piestun2000].

## Revision History

| Date | Change Summary |
| :--- | :--- |
| 2026-12-23 | Bootstrapped baseline physical-limit entry from the *Master Concept & Limits Shortlister*. |
| 2026-12-26 | Expanded to complete flagship limit article with Fresnel/Rayleigh derivation (`e^{+jωt}`), dyadic Green's-function SVD & exact 2D Slepian PSWF sum rule, Poon–Brodersen–Tse solid-angle ceiling, custom two-panel SVG (log–log `d_Rayleigh` + exact 2D Slepian eigenvalue cliff), 6-scenario audit table, workarounds, 28 GHz 64×64 RIS worked example, and paper-review red flags. |
