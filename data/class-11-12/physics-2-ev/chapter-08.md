# Class 11-12 Physics Second Paper (English Version) — Chapter 8: Introduction to Modern Physics

## Editorial Note

আসসালামু আলাইকুম। This is original writing for Megamind learners, not copied or translated from any textbook. English is the main medium, with Bangla support for difficult ideas. All numerical scenarios are **fictional practice** unless a standard constant or well-known value is stated.

**Safety:** Never look directly at a laser beam or its reflection; point lasers only at screens. X-rays and radioactive sources belong only in properly shielded, authorised laboratories — learners must never handle or improvise them. High-voltage apparatus is for teacher demonstration only.

## Introduction

By 1900, classical physics seemed nearly complete — yet it could not explain the photoelectric effect, atomic spectra, or measurements of light speed. Modern physics answered with two revolutions: Einstein's relativity (space and time are relative; mass and energy are equivalent) and quantum ideas (light and matter have both wave and particle behaviour). This chapter introduces relativity, photons, Compton scattering, de Broglie waves, X-rays and lasers.

## Learning Outcomes

After studying this chapter, learners will be able to:

1. State the postulates of special relativity and the meaning of inertial frames.
2. Calculate time dilation and length contraction using the Lorentz factor.
3. Apply relativistic momentum, total energy and $E=mc^2$.
4. Explain Planck's quantum idea and calculate photon energy.
5. Use Einstein's photoelectric equation and threshold frequency.
6. Describe Compton scattering and calculate wavelength shift.
7. Calculate de Broglie wavelength of particles.
8. Explain X-ray production, minimum wavelength, and basic laser action.

---

## Lesson 1: Special Relativity — Time Dilation and Length Contraction

### Objective
To state Einstein's postulates and calculate relativistic time and length effects.

### Key Words
| English | বাংলা |
|---|---|
| Inertial frame | জড় প্রসঙ্গ কাঠামো |
| Postulate | স্বীকার্য / মূল ধারণা |
| Time dilation | সময় প্রসারণ |
| Length contraction | দৈর্ঘ্য সংকোচন |
| Proper time | নিজস্ব সময় (স্থির ঘড়ির সময়) |

### Explanation
An **inertial frame** moves at constant velocity (no acceleration). Einstein's two postulates of special relativity:

1. Laws of physics are the same in all inertial frames.
2. Speed of light in vacuum, $c=3.00\times10^8\ \text{m s}^{-1}$, is the same for all inertial observers, independent of source motion.

Consequences: simultaneity is relative; a moving clock runs slow (**time dilation**); a moving object is shortened along motion (**length contraction**). With $\beta=v/c$ and Lorentz factor $\gamma=1/\sqrt{1-\beta^2}\ge1$:

| Quantity | Formula | Meaning |
|---|---|---|
| Dilated time | $\Delta t=\gamma\Delta t_0$ | $\Delta t_0$ = proper time (same place) |
| Contracted length | $L=L_0/\gamma$ | $L_0$ = proper length (rest frame) |
| Low speed $v\ll c$ | $\gamma\approx1$ | Classical results recovered |

No material object can reach $c$; as $v\to c$, $\gamma\to\infty$.

**Bangla Tips:** চলন্ত ঘড়ি ধীরে চলে, চলন্ত বস্তু গতির দিকে ছোট হয়। Proper time/length সবসময় বস্তুর নিজের কাঠামোতে মাপা হয়।

### Definition / Formula Box
> $\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}$; $\Delta t=\gamma\Delta t_0$; $L=L_0/\gamma$.

### Worked Examples (fictional practice)
1. $v=0.800c$: $\gamma=1/\sqrt{1-0.640}=1/0.600=1.67$. ✔ Dimensionless.
2. A spacecraft clock measures proper time $6.00$ years at $0.800c$; Earth time $\Delta t=\gamma\Delta t_0=1.67\times6.00=10.0$ years. ✔ Unit: year.
3. A rod of proper length $100\ \text{m}$ moves at $0.800c$ along its length: $L=100/1.67=60.0\ \text{m}$. ✔ Unit: m.

### Diagram (svg-spec)
```svg-spec
type: comparison-diagram
title: Time dilation and length contraction
elements: stationary clock and rod, moving clock with slower ticks, shortened moving rod, velocity arrow v
labels: proper time, dilated time, L0, L=L0/gamma
note: symbolic diagram only
```

### Safe Practical Task
Simulation task: vary $v/c$ in a relativity simulator, tabulate $\gamma$, and plot $\gamma$ against $v/c$. No physical apparatus needed.

### ⚠ Common Mistakes
- Saying time dilation is only a clock fault; it is a property of time itself.
- Contracting length perpendicular to motion — contraction is only along motion.
- Using $\gamma$ upside down: $\Delta t$ grows, $L$ shrinks.

### Try Yourself
1. $v=0.600c$; $\gamma$? **Answer:** $1.25$.
2. Proper time $4.0\ \text{s}$ at $0.600c$; dilated time? **Answer:** $5.0\ \text{s}$.
3. Proper length $50\ \text{m}$ at $0.600c$; contracted length? **Answer:** $40\ \text{m}$.

---

## Lesson 2: Relativistic Momentum and Mass–Energy Equivalence

### Objective
To calculate relativistic momentum, total energy, kinetic energy and rest energy.

### Key Words
| English | বাংলা |
|---|---|
| Rest energy | স্থির অবস্থার শক্তি |
| Total energy | মোট শক্তি |
| Kinetic energy | গতিশক্তি |
| Momentum | ভরবেগ |
| Equivalence | সমতুল্যতা |

### Explanation
At speeds near $c$, momentum is $p=\gamma m_0v$, where $m_0$ is rest (invariant) mass. Total energy is $E=\gamma m_0c^2$; rest energy $E_0=m_0c^2$; kinetic energy $K=E-E_0=(\gamma-1)m_0c^2$. At low speed this reduces to $\tfrac12m_0v^2$.

| Quantity | Formula |
|---|---|
| Momentum | $p=\gamma m_0v$ |
| Total energy | $E=\gamma m_0c^2$ |
| Rest energy | $E_0=m_0c^2$ |
| Kinetic energy | $K=(\gamma-1)m_0c^2$ |
| Energy–momentum | $E^2=(pc)^2+(m_0c^2)^2$ |

$E_0=m_0c^2$ means mass is a form of energy: in nuclear reactions a small mass decrease releases large energy. For an electron, $m_0c^2=0.511\ \text{MeV}$; for a proton, $938\ \text{MeV}$.

**Bangla Tips:** $E=mc^2$-তে $c^2$ বিশাল, তাই অল্প ভর থেকেও প্রচুর শক্তি। গতিশক্তি = মোট শক্তি − স্থির শক্তি।

### Definition / Formula Box
> $p=\gamma m_0v$; $E=\gamma m_0c^2$; $K=(\gamma-1)m_0c^2$; $1\ \text{eV}=1.602\times10^{-19}\ \text{J}$.

### Worked Examples (fictional practice)
1. Electron rest energy: $E_0=m_ec^2=(9.11\times10^{-31})(3.00\times10^8)^2=8.20\times10^{-14}\ \text{J}=0.512\ \text{MeV}$. ✔ Unit: J, converted to MeV.
2. Energy equivalent of $1.00\ \text{g}$ mass: $E=mc^2=(1.00\times10^{-3})(9.00\times10^{16})=9.00\times10^{13}\ \text{J}$. ✔ Unit: J.
3. Electron at $0.800c$ ($\gamma=1.67$): total energy $E=1.67\times0.511=0.852\ \text{MeV}$; $K=0.852-0.511=0.341\ \text{MeV}$. ✔ Unit: MeV.

### Diagram (svg-spec)
```svg-spec
type: bar-diagram
title: Rest, kinetic and total energy
elements: stacked bar with rest energy block and kinetic energy block summing to total energy, gamma label
labels: E0=m0c^2, K=(gamma-1)m0c^2, E=gamma m0c^2
note: symbolic diagram only
```

### Safe Practical Task
Spreadsheet task: compute $\gamma$, $p$ and $K$ for an electron at $0.1c,0.5c,0.9c,0.99c$ and compare $K$ with $\tfrac12m_0v^2$.

### ⚠ Common Mistakes
- Using $K=\tfrac12m_0v^2$ at speeds near $c$.
- Forgetting mass must be in kg when energy is in joules.
- Treating $E=mc^2$ as only about bombs; it applies to all mass–energy conversion.

### Try Yourself
1. Proton rest energy in joules ($m_p=1.67\times10^{-27}\ \text{kg}$)? **Answer:** $1.50\times10^{-10}\ \text{J}$ ($938\ \text{MeV}$).
2. $\gamma=2$ electron: kinetic energy? **Answer:** $(2-1)(0.511)=0.511\ \text{MeV}$.
3. Mass equivalent of $9.00\times10^{13}\ \text{J}$? **Answer:** $1.00\times10^{-3}\ \text{kg}=1.00\ \text{g}$.

---

## Lesson 3: Photons and the Photoelectric Effect

### Objective
To calculate photon energy and apply Einstein's photoelectric equation.

### Key Words
| English | বাংলা |
|---|---|
| Photon | ফোটন (আলোর কণা) |
| Planck's constant | প্লাংকের ধ্রুবক |
| Work function | কার্য অপেক্ষক |
| Threshold frequency | সূচনা কম্পাঙ্ক |
| Stopping potential | নিবৃত্তি বিভব |

### Explanation
Planck proposed energy is exchanged in quanta $E=hf$. Einstein treated light itself as photons of energy $E=hf=hc/\lambda$, with $h=6.626\times10^{-34}\ \text{J s}$.

In the **photoelectric effect**, light ejects electrons from a metal only if frequency exceeds a threshold $f_0$, however bright the light. Einstein's equation:

$$hf=\phi+K_{\max}$$

where $\phi=hf_0$ is the work function (minimum escape energy) and $K_{\max}$ is maximum kinetic energy of emitted electrons. Increasing intensity increases number of electrons (current), not $K_{\max}$; increasing frequency increases $K_{\max}$. Stopping potential $V_s$ satisfies $eV_s=K_{\max}$.

| Change | Effect |
|---|---|
| Brighter light (same $f>f_0$) | More electrons, same $K_{\max}$ |
| Higher frequency | Larger $K_{\max}$ |
| $f<f_0$, any intensity | No emission |

Useful shortcut: $hc=1240\ \text{eV nm}$, so $E(\text{eV})=1240/\lambda(\text{nm})$.

**Bangla Tips:** উজ্জ্বলতা বাড়ালে ইলেকট্রনের সংখ্যা বাড়ে, শক্তি নয়; কম্পাঙ্ক বাড়ালে শক্তি বাড়ে। Threshold-এর নিচে যত আলোই দাও, ইলেকট্রন বের হবে না।

### Definition / Formula Box
> $E=hf=hc/\lambda$; $hf=\phi+K_{\max}$; $\phi=hf_0$; $eV_s=K_{\max}$; $h=6.626\times10^{-34}\ \text{J s}$.

### Worked Examples (fictional practice)
1. Photon $\lambda=400\ \text{nm}$: $E=1240/400=3.10\ \text{eV}=4.97\times10^{-19}\ \text{J}$. ✔ Units: eV and J.
2. Metal work function $\phi=2.30\ \text{eV}$, same light: $K_{\max}=3.10-2.30=0.80\ \text{eV}$; stopping potential $0.80\ \text{V}$. ✔ Unit: eV / V.
3. Threshold wavelength for $\phi=2.30\ \text{eV}$: $\lambda_0=1240/2.30=539\ \text{nm}$. ✔ Unit: nm.

### Diagram (svg-spec)
```svg-spec
type: apparatus-diagram
title: Photoelectric effect
elements: metal plate, incoming photon arrows labelled hf, emitted electron, work function barrier label, ammeter circuit sketch
labels: hf, phi, Kmax, electron
note: symbolic diagram only
```

### Safe Practical Task
Simulation task: vary frequency and intensity in a photoelectric simulator; record when emission starts and how current changes. Real UV sources only under teacher supervision with eye protection.

### ⚠ Common Mistakes
- Saying brighter light gives faster electrons.
- Using wavelength where frequency threshold is meant (longer $\lambda$ = lower $f$).
- Forgetting $K_{\max}$ is maximum; many electrons have less.

### Try Yourself
1. Photon $\lambda=620\ \text{nm}$; energy? **Answer:** $2.00\ \text{eV}$.
2. $\phi=4.0\ \text{eV}$, photon $5.0\ \text{eV}$; $K_{\max}$? **Answer:** $1.0\ \text{eV}$.
3. Threshold frequency for $\phi=3.31\times10^{-19}\ \text{J}$? **Answer:** $f_0=\phi/h=5.00\times10^{14}\ \text{Hz}$.

---

## Lesson 4: Compton Scattering and de Broglie Waves

### Objective
To explain particle behaviour of photons and wave behaviour of matter.

### Key Words
| English | বাংলা |
|---|---|
| Compton scattering | কম্পটন বিক্ষেপণ |
| Wavelength shift | তরঙ্গদৈর্ঘ্যের সরণ |
| de Broglie wavelength | দ্য ব্রগলি তরঙ্গদৈর্ঘ্য |
| Duality | দ্বৈত প্রকৃতি |
| Electron diffraction | ইলেকট্রন অপবর্তন |

### Explanation
**Compton scattering:** an X-ray photon collides with a loosely bound electron, loses energy, and emerges with longer wavelength. Treating the photon as a particle with momentum $p=h/\lambda$ and conserving energy and momentum gives

$$\Delta\lambda=\lambda'-\lambda=\frac{h}{m_ec}(1-\cos\theta)$$

where $\theta$ is photon scattering angle and $h/(m_ec)=2.43\times10^{-12}\ \text{m}=2.43\ \text{pm}$ (Compton wavelength of electron). Shift is independent of incident wavelength.

**de Broglie:** moving matter also has wavelength $\lambda=h/p=h/(mv)$ (non-relativistic). Electron diffraction confirms this; electron microscopes exploit short electron wavelengths for high resolution.

| Evidence | Shows |
|---|---|
| Photoelectric effect | Light as particles (photons) |
| Compton scattering | Photon momentum |
| Interference/diffraction | Light as waves |
| Electron diffraction | Matter as waves |

**Bangla Tips:** আলো কণা ও তরঙ্গ দুটোই; বস্তুও তরঙ্গের মতো আচরণ করে। ভরবেগ বেশি হলে de Broglie তরঙ্গদৈর্ঘ্য ছোট।

### Definition / Formula Box
> $\Delta\lambda=\dfrac{h}{m_ec}(1-\cos\theta)$; $p_{\text{photon}}=h/\lambda$; $\lambda_{\text{de Broglie}}=h/p$.

### Worked Examples (fictional practice)
1. Compton shift at $\theta=90^\circ$: $\Delta\lambda=2.43\ \text{pm}\times(1-0)=2.43\ \text{pm}$. ✔ Unit: pm.
2. Electron speed $1.00\times10^6\ \text{m s}^{-1}$: $\lambda=h/(m_ev)=6.626\times10^{-34}/[(9.11\times10^{-31})(1.00\times10^6)]=7.27\times10^{-10}\ \text{m}=0.727\ \text{nm}$. ✔ Unit: m.
3. Photon $\lambda=500\ \text{nm}$ momentum: $p=h/\lambda=6.626\times10^{-34}/(500\times10^{-9})=1.33\times10^{-27}\ \text{kg m s}^{-1}$. ✔ Unit: kg m s$^{-1}$.

### Diagram (svg-spec)
```svg-spec
type: collision-diagram
title: Compton scattering
elements: incoming photon arrow to electron, scattered photon at angle theta with longer wavelength, recoiling electron arrow
labels: lambda, lambda prime, theta, electron
note: symbolic diagram only
```

### Safe Practical Task
Calculation/simulation task only: plot $\Delta\lambda$ against $\theta$ from $0^\circ$ to $180^\circ$. No X-ray apparatus for learners.

### ⚠ Common Mistakes
- Thinking Compton shift depends on incident wavelength; it depends on angle.
- Using $\lambda=h/(mv)$ for photons (photons have no rest mass; use $p=h/\lambda$).
- Expecting visible de Broglie effects for everyday objects; $\lambda$ is far too small.

### Try Yourself
1. Compton shift at $\theta=180^\circ$? **Answer:** $4.86\ \text{pm}$.
2. Proton speed $1.00\times10^6\ \text{m s}^{-1}$; de Broglie $\lambda$? **Answer:** $h/(m_pv)\approx3.97\times10^{-13}\ \text{m}$.
3. Electron accelerated so $\lambda=0.100\ \text{nm}$; momentum? **Answer:** $p=h/\lambda=6.63\times10^{-24}\ \text{kg m s}^{-1}$.

---

## Lesson 5: X-Rays

### Objective
To explain X-ray production and calculate minimum wavelength and Bragg diffraction.

### Key Words
| English | বাংলা |
|---|---|
| X-ray | এক্স-রে / রঞ্জন রশ্মি |
| Bremsstrahlung | ব্রেমসস্ট্রালুং (মন্দন বিকিরণ) |
| Characteristic radiation | বৈশিষ্ট্যসূচক বিকিরণ |
| Cut-off wavelength | সর্বনিম্ন তরঙ্গদৈর্ঘ্য |
| Bragg's law | ব্র্যাগের সূত্র |

### Explanation
In an X-ray tube, electrons accelerated through voltage $V$ strike a metal target. Sudden deceleration gives continuous **bremsstrahlung** spectrum; knocking out inner-shell electrons gives sharp **characteristic** lines specific to the target element.

Maximum photon energy occurs when one electron gives all its kinetic energy to one photon: $eV=hc/\lambda_{\min}$, so

$$\lambda_{\min}=\frac{hc}{eV}$$

X-rays diffract from crystal planes (spacing $d$ similar to $\lambda$) obeying **Bragg's law**: $2d\sin\theta=m\lambda$, where $\theta$ is glancing angle to the planes. This reveals crystal structure.

| Feature | Meaning |
|---|---|
| Higher tube voltage $V$ | Shorter $\lambda_{\min}$, more penetrating |
| Higher tube current | More X-ray photons (intensity) |
| Characteristic lines | Fingerprint of target element |

**Bangla Tips:** ভোল্টেজ বাড়ালে X-ray-এর শক্তি ও ভেদনক্ষমতা বাড়ে, $\lambda_{\min}$ কমে। কারেন্ট বাড়ালে পরিমাণ বাড়ে।

### Definition / Formula Box
> $\lambda_{\min}=hc/(eV)$; Bragg: $2d\sin\theta=m\lambda$; $E_{\max}=eV$.

### Worked Examples (fictional practice)
1. Tube voltage $20.0\ \text{kV}$: $\lambda_{\min}=1240\ \text{eV nm}/20000\ \text{eV}=0.0620\ \text{nm}=62.0\ \text{pm}$. ✔ Unit: nm.
2. Photon energy $30.0\ \text{keV}$: frequency $f=E/h=(30.0\times10^3\times1.602\times10^{-19})/(6.626\times10^{-34})=7.25\times10^{18}\ \text{Hz}$. ✔ Unit: Hz.
3. Bragg: $d=0.200\ \text{nm}$, $\lambda=0.100\ \text{nm}$, $m=1$: $\sin\theta=\lambda/(2d)=0.250$, $\theta=14.5^\circ$. ✔ Unit: degree.

### Diagram (svg-spec)
```svg-spec
type: tube-diagram
title: X-ray tube and spectrum
elements: cathode, anode target, electron beam, X-ray cone; inset spectrum curve with cut-off and characteristic peaks
labels: V, target, lambda min, characteristic lines
note: symbolic diagram only
```

### Safe Practical Task
Data task only: given fictional tube voltages, calculate $\lambda_{\min}$ and rank penetrating power. Learners must not operate X-ray equipment; medical/industrial X-rays require shielding and trained operators.

### ⚠ Common Mistakes
- Confusing voltage (photon energy) with current (photon number).
- Using Bragg angle from the normal instead of glancing angle to planes.
- Thinking characteristic lines depend on voltage; their wavelengths depend on target element.

### Try Yourself
1. $V=40\ \text{kV}$; $\lambda_{\min}$? **Answer:** $0.0310\ \text{nm}$.
2. $d=0.300\ \text{nm}$, $\lambda=0.150\ \text{nm}$, $m=1$; $\theta$? **Answer:** $\sin\theta=0.250$, $\theta=14.5^\circ$.
3. Why are X-rays used for crystal structure? **Answer:** Their wavelength matches atomic plane spacing, so diffraction occurs.

---

## Lesson 6: Laser

### Objective
To explain stimulated emission, population inversion and laser properties/applications.

### Key Words
| English | বাংলা |
|---|---|
| Stimulated emission | উদ্দীপিত নিঃসরণ |
| Population inversion | জনসংখ্যা বিপরীতকরণ |
| Coherent light | সুসংগত আলো |
| Monochromatic | একবর্ণী |
| Optical resonator | আলোকীয় অনুনাদক |

### Explanation
LASER = Light Amplification by Stimulated Emission of Radiation. An excited atom hit by a photon of exactly the transition energy can be stimulated to emit a second photon identical in frequency, phase and direction.

Normally most atoms are in the lower state, so absorption wins. **Population inversion** (more atoms excited than in lower state, achieved by pumping, often via metastable states) makes stimulated emission dominate. Mirrors form an optical resonator, reflecting photons through the medium many times to build a beam.

| Laser property | Why it matters |
|---|---|
| Monochromatic | Precise measurement, spectroscopy |
| Coherent | Interference, holography |
| Highly directional / low divergence | Long-distance, cutting, surgery |
| High intensity (focusable) | Welding, eye surgery, printing |

Applications: barcode scanners, fibre-optic communication, surgery, holography, distance measurement, industrial cutting. Even low-power lasers can damage eyes because the eye focuses the beam to a tiny spot.

**Bangla Tips:** Laser-এর আলো একবর্ণী, সুসংগত ও একমুখী। Population inversion ছাড়া laser হবে না। চোখের জন্য laser সবসময় বিপজ্জনক।

### Definition / Formula Box
> Photon energy $E=hf=hc/\lambda$; photon rate $N=P/E$ for power $P$; pulse energy $E=Pt$.

### Worked Examples (fictional practice)
1. Helium–neon laser $\lambda=632.8\ \text{nm}$: photon energy $E=1240/632.8=1.96\ \text{eV}$. ✔ Unit: eV.
2. Laser power $5.00\ \text{mW}$ at $632.8\ \text{nm}$ ($E=3.14\times10^{-19}\ \text{J}$ per photon): photon rate $N=P/E=5.00\times10^{-3}/3.14\times10^{-19}=1.59\times10^{16}\ \text{s}^{-1}$. ✔ Unit: photons per second.
3. Pulse of power $10.0\ \text{W}$ lasting $0.0100\ \text{s}$: energy $E=Pt=0.100\ \text{J}$. ✔ Unit: J.

### Diagram (svg-spec)
```svg-spec
type: level-diagram
title: Stimulated emission and laser resonator
elements: energy levels, incoming photon, two identical outgoing photons; tube with mirrors and output beam inset
labels: excited state, ground state, stimulated emission, mirror, laser beam
note: symbolic diagram only
```

### Safe Practical Task
With a teacher-approved low-power laser pointer fixed in a clamp, measure spot size on a distant screen to estimate divergence. Beam must terminate on the screen; never aim at people, mirrors or windows; remove reflective jewellery.

### ⚠ Common Mistakes
- Calling laser light merely "bright torch light"; coherence and directionality are key.
- Forgetting population inversion is required.
- Assuming low power means eye-safe.

### Try Yourself
1. Laser $\lambda=532\ \text{nm}$; photon energy? **Answer:** $2.33\ \text{eV}$.
2. $1.00\ \text{mW}$ laser, photon energy $2.00\ \text{eV}$; photons per second? **Answer:** $P/(2.00\times1.602\times10^{-19})=3.12\times10^{15}\ \text{s}^{-1}$.
3. Name two laser applications. **Answer:** e.g. fibre-optic communication and eye surgery (any two valid).

---

## Chapter Summary
Special relativity rests on invariant $c$: moving clocks dilate, moving lengths contract, and $E_0=m_0c^2$ unites mass and energy. Quantum physics begins with photons $E=hf$: the photoelectric effect needs $hf>\phi$, Compton scattering shows photon momentum, and de Broglie $\lambda=h/p$ gives matter wave behaviour. X-rays from accelerated electrons have $\lambda_{\min}=hc/(eV)$ and diffract by Bragg's law. Lasers use stimulated emission with population inversion to produce coherent, monochromatic, directional light.

## Revision Points
- $\gamma=1/\sqrt{1-v^2/c^2}$; $\Delta t=\gamma\Delta t_0$; $L=L_0/\gamma$.
- $p=\gamma m_0v$; $E=\gamma m_0c^2$; $K=(\gamma-1)m_0c^2$; electron rest energy $0.511\ \text{MeV}$.
- $E=hf=hc/\lambda$; $hc=1240\ \text{eV nm}$; $hf=\phi+K_{\max}$.
- Compton: $\Delta\lambda=(h/m_ec)(1-\cos\theta)$, max $4.86\ \text{pm}$.
- de Broglie: $\lambda=h/p$.
- X-ray: $\lambda_{\min}=hc/(eV)$; Bragg $2d\sin\theta=m\lambda$.
- Laser: stimulated emission + population inversion + resonator.

## Key Terms
Inertial frame, proper time, Lorentz factor, rest energy, photon, work function, threshold frequency, Compton shift, de Broglie wavelength, bremsstrahlung, Bragg's law, population inversion, stimulated emission.

## Exam Tips
- Decide proper vs measured time/length before using $\gamma$.
- Use eV shortcuts ($1240/\lambda_{\text{nm}}$) but state units clearly.
- In photoelectric questions separate intensity effects from frequency effects.
- For Compton, shift depends only on angle; maximum at $180^\circ$.

## Practice / অনুশীলনী
1. $v=0.800c$; $\gamma$? **Answer:** $1.67$.
2. Proper time $3.00\ \text{s}$ at $0.800c$; dilated time? **Answer:** $5.00\ \text{s}$.
3. Rod $80\ \text{m}$ proper, moving at $0.600c$; length? **Answer:** $64\ \text{m}$.
4. Energy equivalent of $2.00\ \text{g}$? **Answer:** $1.80\times10^{14}\ \text{J}$.
5. Photon $\lambda=500\ \text{nm}$; energy in eV? **Answer:** $2.48\ \text{eV}$.
6. $\phi=2.00\ \text{eV}$, photon $3.10\ \text{eV}$; $K_{\max}$ and $V_s$? **Answer:** $1.10\ \text{eV}$; $1.10\ \text{V}$.
7. Compton shift at $60^\circ$? **Answer:** $2.43(1-0.500)=1.22\ \text{pm}$.
8. Electron $v=2.00\times10^6\ \text{m s}^{-1}$; de Broglie $\lambda$? **Answer:** $0.364\ \text{nm}$.
9. X-ray tube $50\ \text{kV}$; $\lambda_{\min}$? **Answer:** $0.0248\ \text{nm}$.
10. Laser $2.00\ \text{mW}$, $\lambda=632.8\ \text{nm}$; photons/s? **Answer:** $6.37\times10^{15}\ \text{s}^{-1}$.

## MCQ
1. Speed of light in vacuum is: a) same for all inertial observers b) faster if source moves toward observer c) slower in all frames d) infinite — **Answer: a.** This is Einstein's second postulate.
2. At $v=0.600c$, $\gamma$ equals: a) 0.800 b) 1.25 c) 1.67 d) 2.50 — **Answer: b.** $\gamma=1/\sqrt{1-0.36}=1.25$.
3. A moving clock, compared with a stationary one: a) runs faster b) is unaffected c) runs slower d) stops at any speed — **Answer: c.** Time dilation: $\Delta t=\gamma\Delta t_0$.
4. Length contraction occurs: a) in all directions b) perpendicular to motion c) only for light d) along direction of motion — **Answer: d.** Transverse lengths are unchanged.
5. Rest energy of an electron is about: a) $0.511\ \text{MeV}$ b) $938\ \text{MeV}$ c) $1.00\ \text{eV}$ d) $13.6\ \text{eV}$ — **Answer: a.** $m_ec^2=0.511\ \text{MeV}$.
6. Photon energy is: a) $E=h/\lambda$ b) $E=hf$ c) $E=mc$ d) $E=\tfrac12hf^2$ — **Answer: b.** Planck–Einstein relation $E=hf=hc/\lambda$.
7. In photoelectric effect, brighter light (same frequency above threshold) gives: a) faster electrons b) no electrons c) more electrons, same $K_{\max}$ d) lower threshold — **Answer: c.** Intensity controls electron number.
8. Work function is: a) maximum electron energy b) photon energy c) stopping potential d) minimum energy to eject an electron — **Answer: d.** $\phi=hf_0$.
9. Maximum Compton shift occurs at scattering angle: a) $180^\circ$ b) $0^\circ$ c) $45^\circ$ d) $90^\circ$ — **Answer: a.** $(1-\cos180^\circ)=2$, giving $4.86\ \text{pm}$.
10. de Broglie wavelength is: a) $\lambda=hp$ b) $\lambda=h/p$ c) $\lambda=p/h$ d) $\lambda=hc/p$ — **Answer: b.** $\lambda=h/(mv)$ non-relativistically.
11. X-ray $\lambda_{\min}$ decreases when tube: a) current increases b) target cools c) voltage increases d) filament dims — **Answer: c.** $\lambda_{\min}=hc/(eV)$.
12. Bragg's law is: a) $d\sin\theta=m\lambda$ b) $2d\cos\theta=m\lambda$ c) $d\tan\theta=m\lambda$ d) $2d\sin\theta=m\lambda$ — **Answer: d.** $\theta$ is glancing angle to crystal planes.
13. Laser action requires: a) population inversion b) thermal equilibrium c) incoherent light d) no mirrors ever — **Answer: a.** More atoms must be in the excited state.
14. Laser light is characteristically: a) white and diffuse b) monochromatic and coherent c) longitudinal d) slower than $c$ in vacuum — **Answer: b.** It is also highly directional.
15. Electron diffraction confirms: a) electrons have no momentum b) light is only a wave c) matter has wave behaviour d) relativity is wrong — **Answer: c.** It verifies de Broglie's hypothesis.

## Short Questions
1. State the two postulates of special relativity. **Answer:** Physics laws are same in all inertial frames; $c$ in vacuum is same for all inertial observers.
2. Why can a massive object not reach $c$? **Answer:** $\gamma\to\infty$, so required energy grows without limit.
3. What does $E_0=m_0c^2$ mean physically? **Answer:** Rest mass itself represents energy; mass decrease can release energy.
4. Why does classical wave theory fail for photoelectric effect? **Answer:** It predicts emission at any frequency given enough intensity/time and $K_{\max}$ rising with intensity — neither is observed.
5. What does Compton scattering prove about photons? **Answer:** Photons carry momentum $p=h/\lambda$ and collide like particles.
6. Why are de Broglie waves of a cricket ball unobservable? **Answer:** Its momentum is huge, so $\lambda=h/p$ is absurdly small.
7. Distinguish bremsstrahlung and characteristic X-rays. **Answer:** Bremsstrahlung is continuous from deceleration; characteristic lines come from inner-shell transitions of target atoms.
8. Why is population inversion necessary for a laser? **Answer:** So stimulated emission exceeds absorption and light is amplified.

## Creative Questions
1. **(Fictional practice)** A spacecraft travels at $0.800c$. Its clock records $6.00$ years for a journey; the ship's proper length is $100\ \text{m}$.
   a) Define proper time. **Answer:** Time between events measured by a clock present at both events (same place in its frame).
   b) Calculate $\gamma$. **Answer:** $\gamma=1/\sqrt{1-0.640}=1.67$.
   c) Find Earth-frame journey time and ship length measured from Earth. **Answer:** $\Delta t=1.67\times6.00=10.0$ years; $L=100/1.67=60.0\ \text{m}$.
   d) Explain why the crew does not feel time running slow. **Answer:** In their own inertial frame all processes, including biological ones, proceed normally; dilation is a comparison between frames, not a local sensation.
2. **(Fictional practice)** Light of wavelength $400\ \text{nm}$ falls on a metal of work function $2.30\ \text{eV}$.
   a) Define work function. **Answer:** Minimum energy needed to remove an electron from the metal surface.
   b) Calculate photon energy. **Answer:** $E=1240/400=3.10\ \text{eV}$.
   c) Find $K_{\max}$ and stopping potential. **Answer:** $K_{\max}=3.10-2.30=0.80\ \text{eV}$; $V_s=0.80\ \text{V}$.
   d) The light is made twice as bright but wavelength changed to $600\ \text{nm}$. Will electrons be emitted? Justify. **Answer:** Photon energy $=1240/600=2.07\ \text{eV}<2.30\ \text{eV}$, so no emission regardless of brightness.
3. **(Fictional practice)** An X-ray tube operates at $20.0\ \text{kV}$. Separately, a $5.00\ \text{mW}$ laser emits at $632.8\ \text{nm}$.
   a) What is bremsstrahlung? **Answer:** Continuous X-radiation from electrons decelerating in the target.
   b) Calculate $\lambda_{\min}$ of the X-rays. **Answer:** $\lambda_{\min}=1240/20000=0.0620\ \text{nm}$.
   c) Calculate laser photon energy and photons emitted per second. **Answer:** $E=1240/632.8=1.96\ \text{eV}=3.14\times10^{-19}\ \text{J}$; rate $=5.00\times10^{-3}/3.14\times10^{-19}=1.59\times10^{16}\ \text{s}^{-1}$.
   d) Compare safety precautions for the X-ray tube and the laser. **Answer:** X-rays need shielding, distance, limited exposure and trained operators because they ionise tissue invisibly; lasers need beam termination on screens, no eye exposure or reflections, because the eye focuses the beam onto the retina.
