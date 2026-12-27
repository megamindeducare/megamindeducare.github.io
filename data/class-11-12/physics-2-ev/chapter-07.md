# Class 11-12 Physics Second Paper (English Version) — Chapter 7: Physical Optics

## Editorial Note

আসসালামু আলাইকুম। This is original writing for Megamind learners, not copied or translated from any textbook. English is the main medium, with Bangla support for difficult ideas. All numerical scenarios are **fictional practice** unless a standard constant or well-known value is stated.

**Safety:** Never look directly at the Sun, a laser beam, or a bright lamp through lenses or slits. Use only low-power, teacher-approved light sources; point lasers at a screen, never at eyes or reflective surfaces, and switch them off when not measuring.

## Introduction

Geometrical optics treats light as rays. Physical optics asks what happens because light is a wave: waves overlap, bend around edges, and vibrate in selected directions. These effects explain soap-film colours, the rainbow pattern from a compact disc, limits of microscopes and telescopes, and polarised sunglasses.

## Learning Outcomes

After studying this chapter, learners will be able to:

1. Explain wavefronts, rays and Huygens' principle.
2. State the conditions for sustained interference.
3. Calculate path difference, phase difference and fringe width in Young's experiment.
4. Explain thin-film colours and Newton's rings qualitatively and quantitatively.
5. Describe single-slit diffraction and calculate minima positions.
6. Use the grating equation and estimate maximum order.
7. Explain polarisation, Malus's law and Brewster's angle.
8. Distinguish interference, diffraction and polarisation in applications.

---

## Lesson 1: Wavefronts, Huygens' Principle and Superposition

### Objective
To describe light propagation with wavefronts and combine waves by superposition.

### Key Words
| English | বাংলা |
|---|---|
| Wavefront | তরঙ্গমুখ |
| Huygens' principle | হাইগেনসের নীতি |
| Coherent sources | সুসংগত উৎস |
| Superposition | উপরিপাতন |
| Phase difference | দশা পার্থক্য |

### Explanation
A **wavefront** joins points vibrating in the same phase. Rays are perpendicular to wavefronts. A point source gives spherical wavefronts; far away, a small part is nearly plane.

**Huygens' principle:** every point on a wavefront acts as a source of secondary wavelets; their envelope after a short time is the new wavefront. This explains reflection, refraction and spreading through openings.

When waves overlap, displacements add (**superposition**). For sustained interference, sources must be coherent: same frequency and constant phase difference. Two independent lamps are not coherent; one source split into two paths is.

| Path difference Δ | Result for two equal waves |
|---|---|
| $m\lambda$ ($m=0,1,2,\dots$) | Constructive, maximum |
| $(m+\tfrac12)\lambda$ | Destructive, minimum |
| Other values | Partial reinforcement |

Phase difference $\phi = 2\pi\Delta/\lambda$.

**Bangla Tips:** একই উৎসকে দুই পথে ভাগ করলেই সুসংগত উৎস পাওয়া যায়। পথ পার্থক্য পূর্ণ তরঙ্গদৈর্ঘ্য হলে উজ্জ্বল, অর্ধেকের বিজোড় গুণিতক হলে অন্ধকার।

### Definition / Formula Box
> $c=f\lambda$; $\phi=2\pi\Delta/\lambda$; constructive: $\Delta=m\lambda$; destructive: $\Delta=(m+\tfrac12)\lambda$. Here $c=3.00\times10^8\ \text{m s}^{-1}$ in vacuum.

### Worked Examples (fictional practice)
1. Light of wavelength $600\ \text{nm}$: find frequency. $f=c/\lambda=3.00\times10^8/(600\times10^{-9})=5.00\times10^{14}\ \text{Hz}$. ✔ Unit: s$^{-1}$ = Hz.
2. Path difference is $1.8\ \mu\text{m}$ for $\lambda=600\ \text{nm}$. $\Delta/\lambda=3$, so constructive interference. ✔ Ratio is dimensionless.
3. Path difference $150\ \text{nm}$, $\lambda=600\ \text{nm}$: $\phi=2\pi(150/600)=\pi/2\ \text{rad}$. ✔ Unit: radian.

### Diagram (svg-spec)
```svg-spec
type: wavefront-diagram
title: Spherical wavefronts and Huygens wavelets
elements: point source, concentric circles, small secondary circles on one wavefront, envelope arc, radial rays
labels: source, wavefront, wavelet, ray
note: symbolic diagram only
```

### Safe Practical Task
Ripple-tank or simulation work: observe circular waves and waves passing a gap. Keep water away from electrical supplies; do not use bright lamps near eyes.

### ⚠ Common Mistakes
- Calling two separate bulbs coherent.
- Confusing path difference (metres) with phase difference (radians).
- Forgetting to convert nm to m ($1\ \text{nm}=10^{-9}\ \text{m}$).

### Try Yourself
1. $\lambda=500\ \text{nm}$; frequency? **Answer:** $6.00\times10^{14}\ \text{Hz}$.
2. $\Delta=2.5\lambda$; bright or dark? **Answer:** dark (destructive).
3. $\Delta=\lambda/4$; phase difference? **Answer:** $\pi/2\ \text{rad}$.

---

## Lesson 2: Young's Double-Slit Interference

### Objective
To calculate fringe positions and fringe width and measure wavelength.

### Key Words
| English | বাংলা |
|---|---|
| Double slit | দ্বি-চির |
| Fringe width | ডোরা-প্রস্থ / ঝালর প্রস্থ |
| Bright fringe | উজ্জ্বল ডোরা |
| Slit separation | চিরদ্বয়ের ব্যবধান |
| Screen distance | পর্দার দূরত্ব |

### Explanation
Monochromatic light through two narrow slits separated by $d$ forms alternating bright and dark fringes on a screen at distance $D$ ($D\gg d$). At angle $\theta$, path difference is $d\sin\theta\approx dy/D$, where $y$ is measured from the central maximum.

| Fringe | Condition | Position |
|---|---|---|
| Bright, order $m$ | $d\sin\theta=m\lambda$ | $y_m=m\lambda D/d$ |
| Dark | $d\sin\theta=(m+\tfrac12)\lambda$ | $y=(m+\tfrac12)\lambda D/d$ |
| Fringe width | spacing of neighbouring bright fringes | $\beta=\lambda D/d$ |

White light gives a white central fringe with coloured fringes beside it, because $\beta$ depends on $\lambda$; violet fringes lie closer to the centre than red ones.

**Bangla Tips:** $\beta$ বাড়ে $\lambda$ বা $D$ বাড়লে, কমে $d$ বাড়লে। কেন্দ্রীয় উজ্জ্বল ডোরা $m=0$ — এখানে সব রঙ মিলে সাদা হয়।

### Definition / Formula Box
> $\beta=\lambda D/d$; $y_m=m\beta$ for bright fringes ($m=0,1,2,\dots$).

### Worked Examples (fictional practice)
1. $\lambda=589\ \text{nm}$, $D=1.00\ \text{m}$, $d=0.500\ \text{mm}$: $\beta=(589\times10^{-9})(1.00)/(0.500\times10^{-3})=1.18\times10^{-3}\ \text{m}=1.18\ \text{mm}$. ✔ Unit: m.
2. If $\beta=1.20\ \text{mm}$, the third bright fringe ($m=3$) is at $y_3=3\beta=3.60\ \text{mm}$. ✔ Unit: mm.
3. $\beta=1.50\ \text{mm}$, $d=0.400\ \text{mm}$, $D=1.00\ \text{m}$: $\lambda=\beta d/D=(1.50\times10^{-3})(0.400\times10^{-3})/1.00=6.00\times10^{-7}\ \text{m}=600\ \text{nm}$. ✔ Unit: m, converted to nm.

### Diagram (svg-spec)
```svg-spec
type: ray-wave-diagram
title: Young double-slit arrangement
elements: single source slit, two slits separated by d, screen at distance D, central maximum and fringes, path lines to point P
labels: d, D, y, m=0, m=1, m=-1
note: symbolic diagram only
```

### Safe Practical Task
Use a teacher-approved low-power laser or filtered lamp, double slit and screen in a darkened room. Measure across many fringes and divide. Never view the beam directly or via mirrors.

### ⚠ Common Mistakes
- Using slit width instead of slit separation $d$.
- Counting the central fringe as $m=1$.
- Mixing mm and m in one calculation.

### Try Yourself
1. $\lambda=500\ \text{nm}$, $D=2.0\ \text{m}$, $d=0.25\ \text{mm}$; $\beta$? **Answer:** $4.0\ \text{mm}$.
2. Does red light give wider or narrower fringes than blue? **Answer:** wider.
3. If $d$ is doubled, $\beta$ becomes? **Answer:** half.

---

## Lesson 3: Thin Films and Newton's Rings

### Objective
To explain colours from thin films, including phase change on reflection.

### Key Words
| English | বাংলা |
|---|---|
| Thin film | পাতলা স্তর / ফিল্ম |
| Optical path | আলোকীয় পথ |
| Phase change | দশা পরিবর্তন |
| Newton's rings | নিউটনের বলয় |
| Refractive index | প্রতিসরাঙ্ক |

### Explanation
Light reflects from both surfaces of a thin film. The two reflected waves interfere. Optical path in the film is $nt$ for thickness $t$ and refractive index $n$; round trip is $2nt$ (near normal incidence).

Reflection from a medium of higher refractive index adds a phase change of $\pi$ (equivalent to $\lambda/2$). For a soap film in air, only the first reflection has this change, so reflected-light conditions swap:

| Soap film in air, reflected light | Condition |
|---|---|
| Bright | $2nt=(m+\tfrac12)\lambda$ |
| Dark | $2nt=m\lambda$ |
| Very thin film, $t\to0$ | Dark in reflection |

Different wavelengths satisfy bright conditions at different thicknesses, giving colours. In **Newton's rings**, an air film between a convex lens and flat glass has varying thickness; dark ring radius (reflected light) is $r_m=\sqrt{m\lambda R}$, where $R$ is lens radius of curvature and $m=0,1,2,\dots$ (centre dark).

**Bangla Tips:** ঘন মাধ্যম থেকে প্রতিফলনে $\pi$ দশা বদলায় — এটাই পাতলা ফিল্মের সবচেয়ে গুরুত্বপূর্ণ কৌশল। সাবানের ফিল্ম খুব পাতলা হলে প্রতিফলনে কালো দেখায়।

### Definition / Formula Box
> Optical path $=nt$; soap film bright (reflection): $2nt=(m+\tfrac12)\lambda$; Newton's dark rings: $r_m^2=m\lambda R$.

### Worked Examples (fictional practice)
1. Film $n=1.50$, $t=400\ \text{nm}$: optical path one way $nt=600\ \text{nm}$. ✔ Unit: nm.
2. Minimum soap-film thickness bright in reflection for $\lambda=550\ \text{nm}$, $n=1.38$ ($m=0$): $t=\lambda/(4n)=550/(4\times1.38)\approx100\ \text{nm}$. ✔ Unit: nm.
3. Newton's rings: $\lambda=600\ \text{nm}$, $R=1.00\ \text{m}$, $m=5$: $r_5=\sqrt{5(600\times10^{-9})(1.00)}=1.73\times10^{-3}\ \text{m}=1.73\ \text{mm}$. ✔ Unit: m.

### Diagram (svg-spec)
```svg-spec
type: cross-section
title: Thin-film reflection and Newton's rings
elements: film layer with two reflected rays, phase-change mark; lens on flat glass with concentric rings inset
labels: n, t, reflected ray 1, reflected ray 2, R
note: symbolic diagram only
```

### Safe Practical Task
Observe colours in a soap film on a wire frame under diffuse light. Do not stare at reflected sunlight; wash hands after handling soap solution.

### ⚠ Common Mistakes
- Forgetting the $\pi$ phase change on reflection from denser medium.
- Using $nt$ instead of round trip $2nt$.
- Expecting a bright centre in Newton's rings in reflected light.

### Try Yourself
1. Why is a very thin soap film dark in reflected light? **Answer:** only one $\pi$ phase change, so waves cancel as $t\to0$.
2. $n=1.33$, $t=300\ \text{nm}$; $2nt$? **Answer:** $798\ \text{nm}$.
3. In Newton's rings, if $R$ increases, ring radii? **Answer:** increase ($\propto\sqrt{R}$).

---

## Lesson 4: Diffraction at a Single Slit

### Objective
To describe diffraction and calculate single-slit minima and central-maximum width.

### Key Words
| English | বাংলা |
|---|---|
| Diffraction | অপবর্তন |
| Single slit | একক চির |
| Central maximum | কেন্দ্রীয় সর্বোচ্চ |
| Minimum | সর্বনিম্ন (অন্ধকার) |
| Aperture | ছিদ্র / উন্মুক্ত অংশ |

### Explanation
Waves spread after passing an opening, especially when the opening width is comparable to $\lambda$. For a slit of width $a$, waves from different parts interfere. Minima occur when

$$a\sin\theta=m\lambda,\qquad m=\pm1,\pm2,\dots$$

The central maximum is twice as wide as side maxima and much brighter.

| Feature | Interference (double slit) | Diffraction (single slit) |
|---|---|---|
| Source of pattern | Two coherent sources | Many points across one aperture |
| Fringes | Nearly equal width/intensity | Central maximum wide and bright |
| Minima | Between bright fringes | $a\sin\theta=m\lambda$ |

On a screen at distance $D$, first minima are at $y=\pm\lambda D/a$, so central width $=2\lambda D/a$.

**Bangla Tips:** চির সরু হলে অপবর্তন বেশি ছড়ায়। কেন্দ্রীয় উজ্জ্বল অংশ পাশের ডোরার দ্বিগুণ চওড়া।

### Definition / Formula Box
> Minima: $a\sin\theta=m\lambda$ ($m\neq0$); central-maximum width on screen $=2\lambda D/a$.

### Worked Examples (fictional practice)
1. $a=0.100\ \text{mm}$, $\lambda=500\ \text{nm}$: first minimum $\sin\theta=\lambda/a=5.00\times10^{-3}$, $\theta\approx0.286^\circ$. ✔ Angle unit: degree.
2. Same slit, $D=1.00\ \text{m}$: central width $=2\lambda D/a=2(500\times10^{-9})(1.00)/(1.00\times10^{-4})=1.00\times10^{-2}\ \text{m}=10.0\ \text{mm}$. ✔ Unit: m.
3. First minimum at $\theta$ with $\sin\theta=0.0100$, $\lambda=600\ \text{nm}$: $a=\lambda/\sin\theta=6.00\times10^{-5}\ \text{m}=60.0\ \mu\text{m}$. ✔ Unit: m.

### Diagram (svg-spec)
```svg-spec
type: intensity-graph
title: Single-slit diffraction pattern
elements: slit, screen, intensity curve with tall central maximum and smaller side maxima, minima marked
labels: a, theta, central maximum, first minimum
note: symbolic diagram only
```

### Safe Practical Task
Shine a teacher-approved low-power laser through an adjustable slit onto a screen; sketch the pattern as slit width changes. Beam must end on the screen, never toward eyes.

### ⚠ Common Mistakes
- Including $m=0$ as a minimum; $m=0$ is the central maximum.
- Confusing slit width $a$ with double-slit separation $d$.
- Saying narrower slit gives narrower pattern — the opposite is true.

### Try Yourself
1. $a$ is halved; central width? **Answer:** doubles.
2. $\lambda=400\ \text{nm}$, $a=0.050\ \text{mm}$; $\sin\theta$ for first minimum? **Answer:** $8.0\times10^{-3}$.
3. Why is sound diffraction around doors easier to notice than light? **Answer:** sound wavelength is comparable to door size.

---

## Lesson 5: Diffraction Grating and Resolution

### Objective
To use the grating equation and explain resolving power in simple terms.

### Key Words
| English | বাংলা |
|---|---|
| Diffraction grating | অপবর্তন গ্রেটিং |
| Grating element | গ্রেটিং ধ্রুবক ($d$) |
| Order | ক্রম |
| Spectrum | বর্ণালি |
| Resolving power | বিভেদন ক্ষমতা |

### Explanation
A grating has many equally spaced slits. Principal maxima are sharp and bright where waves from all slits reinforce:

$$d\sin\theta=m\lambda,\qquad m=0,\pm1,\pm2,\dots$$

Here $d$ is slit spacing (grating element). If there are $N$ lines per metre, $d=1/N$. Maximum possible order satisfies $m_{\max}\le d/\lambda$ because $\sin\theta\le1$.

| Property | Effect |
|---|---|
| More lines illuminated | Sharper maxima, better resolution |
| Higher order $m$ | Greater angular separation of colours |
| Smaller $d$ | Larger diffraction angles |

Resolving power $R=\lambda/\Delta\lambda=mN_{\text{total}}$: a grating separates close wavelengths better in higher order with more lines. The same diffraction idea limits telescopes and microscopes: circular-aperture resolution $\theta_{\min}\approx1.22\lambda/D_{\text{aperture}}$ (Rayleigh criterion).

**Bangla Tips:** গ্রেটিংয়ে অনেক চির থাকায় উজ্জ্বল ডোরা তীক্ষ্ণ হয়। $m\lambda>d$ হলে সেই ক্রম সম্ভব নয়, কারণ $\sin\theta>1$ হতে পারে না।

### Definition / Formula Box
> $d\sin\theta=m\lambda$; $d=1/N$; $m_{\max}=\lfloor d/\lambda\rfloor$; $R=mN_{\text{total}}$.

### Worked Examples (fictional practice)
1. Grating $600$ lines/mm: $d=1/(600\times10^3)=1.67\times10^{-6}\ \text{m}$. For $\lambda=500\ \text{nm}$, first order $\sin\theta=\lambda/d=0.300$, $\theta=17.5^\circ$. ✔ Unit: degree.
2. Same grating and wavelength: $m_{\max}=\lfloor1.67\times10^{-6}/500\times10^{-9}\rfloor=\lfloor3.33\rfloor=3$. ✔ Dimensionless.
3. Grating with $N_{\text{total}}=5000$ lines used in $m=2$: $R=mN=10000$; at $\lambda=600\ \text{nm}$, $\Delta\lambda=\lambda/R=0.060\ \text{nm}$. ✔ Unit: nm.

### Diagram (svg-spec)
```svg-spec
type: grating-diagram
title: Diffraction grating orders
elements: grating with many slits, incident beam, outgoing beams labelled m=-2,-1,0,1,2 at increasing angles
labels: d, theta, m=0, m=1, m=2
note: symbolic diagram only
```

### Safe Practical Task
View a diffuse lamp (never the Sun or laser directly) through a grating slide and sketch colour order. Handle slides by edges to avoid scratches.

### ⚠ Common Mistakes
- Using lines per mm without converting to spacing in metres.
- Allowing orders with $\sin\theta>1$.
- Thinking $m=0$ separates colours — all wavelengths overlap there.

### Try Yourself
1. $300$ lines/mm; $d$? **Answer:** $3.33\ \mu\text{m}$.
2. $d=2.0\ \mu\text{m}$, $\lambda=600\ \text{nm}$; $m_{\max}$? **Answer:** $3$.
3. Which colour is diffracted most in a given order, red or violet? **Answer:** red (larger $\lambda$).

---

## Lesson 6: Polarisation

### Objective
To explain polarisation and apply Malus's law and Brewster's law.

### Key Words
| English | বাংলা |
|---|---|
| Polarisation | সমবর্তন |
| Polariser / analyser | সমবর্তক / বিশ্লেষক |
| Plane of vibration | কম্পন তল |
| Malus's law | মালুসের সূত্র |
| Brewster's angle | ব্রুস্টার কোণ |

### Explanation
Light is a transverse wave: electric field vibrates perpendicular to travel direction. Unpolarised light vibrates in all such planes. A polariser transmits one plane only, halving intensity of unpolarised light.

For polarised light of intensity $I_0$ meeting an analyser at angle $\theta$ between transmission axes, **Malus's law**: $I=I_0\cos^2\theta$. Crossed polarisers ($\theta=90^\circ$) transmit (ideally) nothing. Sound in air is longitudinal, so it cannot be polarised — evidence that light is transverse.

Reflection can polarise light. At **Brewster's angle** $\theta_B$, reflected light is fully polarised perpendicular to the plane of incidence, and $\tan\theta_B=n_2/n_1$; reflected and refracted rays are perpendicular.

| Situation | Result |
|---|---|
| Unpolarised $\to$ polariser | $I=I_{\text{in}}/2$ |
| Analyser angle $\theta$ | $I=I_0\cos^2\theta$ |
| Crossed polarisers | $I=0$ (ideal) |
| Brewster incidence | $\tan\theta_B=n_2/n_1$ |

**Bangla Tips:** সমবর্তন শুধু অনুপ্রস্থ তরঙ্গেই হয়। $\cos^2$ মনে রাখো — $60^\circ$-তে তীব্রতা এক-চতুর্থাংশ।

### Definition / Formula Box
> Malus: $I=I_0\cos^2\theta$; Brewster: $\tan\theta_B=n_2/n_1$ (from medium 1 to 2).

### Worked Examples (fictional practice)
1. Polarised intensity $I_0$ through analyser at $60^\circ$: $I=I_0\cos^2 60^\circ=0.250\,I_0$. ✔ Ratio dimensionless.
2. Unpolarised $80\ \text{W m}^{-2}$ through polariser, then analyser at $45^\circ$: after first $40$; after second $40\cos^2 45^\circ=20\ \text{W m}^{-2}$. ✔ Unit: W m$^{-2}$.
3. Brewster angle air to glass $n=1.50$: $\theta_B=\tan^{-1}(1.50)=56.3^\circ$. ✔ Unit: degree.

### Diagram (svg-spec)
```svg-spec
type: polarisation-diagram
title: Polariser and analyser
elements: unpolarised wave arrows in many planes, polariser sheet, single-plane wave, analyser at angle theta, reduced wave
labels: unpolarised, polariser, analyser, theta, I=I0 cos^2 theta
note: symbolic diagram only
```

### Safe Practical Task
Rotate two polarising filters in front of a diffuse lamp or LCD screen and record brightness change. Never use the Sun as the source.

### ⚠ Common Mistakes
- Forgetting the first polariser halves unpolarised intensity.
- Using $\cos\theta$ instead of $\cos^2\theta$ in Malus's law.
- Claiming sound in air can be polarised.

### Try Yourself
1. Analyser at $30^\circ$: $I/I_0$? **Answer:** $\cos^2 30^\circ=0.750$.
2. Crossed polarisers with a third at $45^\circ$ between them: light passes? **Answer:** yes, some light passes.
3. $n=1.33$ (water); Brewster angle from air? **Answer:** $\tan^{-1}1.33\approx53.1^\circ$.

---

## Chapter Summary
Physical optics treats light as a wave. Huygens' principle and superposition explain interference: path difference $m\lambda$ is bright, $(m+\tfrac12)\lambda$ dark. Young's fringes have width $\lambda D/d$. Thin films add a $\pi$ phase change on reflection from denser medium. Single-slit diffraction minima obey $a\sin\theta=m\lambda$; gratings give sharp maxima $d\sin\theta=m\lambda$ and high resolving power. Polarisation proves light is transverse; intensity follows Malus's law and reflection polarises fully at Brewster's angle.

## Revision Points
- Coherent sources: same frequency, constant phase difference.
- $\phi=2\pi\Delta/\lambda$; $\beta=\lambda D/d$.
- Soap film bright in reflection: $2nt=(m+\tfrac12)\lambda$; Newton's dark rings $r_m^2=m\lambda R$.
- Single slit minima $a\sin\theta=m\lambda$ ($m\neq0$); central width $2\lambda D/a$.
- Grating $d\sin\theta=m\lambda$, $m_{\max}\le d/\lambda$, $R=mN$.
- Malus $I=I_0\cos^2\theta$; Brewster $\tan\theta_B=n_2/n_1$.

## Key Terms
Wavefront, coherent, superposition, fringe width, optical path, phase change, diffraction, grating element, order, resolving power, polarisation, analyser, Brewster's angle.

## Exam Tips
- Write the condition first, then substitute with SI units; state $m$ clearly.
- In thin-film questions, explicitly mention the $\pi$ phase change.
- Check $\sin\theta\le1$ before accepting an order.
- For polarisation, note whether incoming light is unpolarised (halve first).

## Practice / অনুশীলনী
1. $\lambda=650\ \text{nm}$; find frequency. **Answer:** $4.62\times10^{14}\ \text{Hz}$.
2. Path difference $3.5\lambda$: bright or dark? **Answer:** dark.
3. Young: $\lambda=600\ \text{nm}$, $D=1.5\ \text{m}$, $d=0.30\ \text{mm}$; $\beta$? **Answer:** $3.0\ \text{mm}$.
4. In Q3, position of $m=4$ bright fringe? **Answer:** $12\ \text{mm}$ from centre.
5. Soap film $n=1.33$, minimum bright thickness for $532\ \text{nm}$? **Answer:** $t=\lambda/(4n)=100\ \text{nm}$.
6. Newton's rings $\lambda=589\ \text{nm}$, $R=0.80\ \text{m}$; $r_4$? **Answer:** $\sqrt{4(589\times10^{-9})(0.80)}=1.37\ \text{mm}$.
7. Single slit $a=0.20\ \text{mm}$, $\lambda=600\ \text{nm}$, $D=1.0\ \text{m}$; central width? **Answer:** $6.0\ \text{mm}$.
8. Grating $500$ lines/mm, $\lambda=600\ \text{nm}$; first-order angle? **Answer:** $d=2.00\ \mu\text{m}$, $\sin\theta=0.300$, $\theta=17.5^\circ$.
9. Analyser at $45^\circ$ to polarised $I_0$; transmitted? **Answer:** $0.500\,I_0$.
10. Brewster angle for $n=1.60$ from air? **Answer:** $58.0^\circ$.

## MCQ
1. A wavefront joins points of equal: a) phase b) amplitude c) intensity d) wavelength — **Answer: a.** All points on a wavefront vibrate in the same phase.
2. Coherent sources must have: a) equal amplitude only b) same frequency and constant phase difference c) different frequencies d) random phase — **Answer: b.** This gives a stable interference pattern.
3. Young's fringe width is: a) $\lambda d/D$ b) $D/(\lambda d)$ c) $\lambda D/d$ d) $dD/\lambda$ — **Answer: c.** Fringe spacing $\beta=\lambda D/d$.
4. If slit separation $d$ is doubled, fringe width: a) doubles b) stays same c) quadruples d) halves — **Answer: d.** $\beta\propto1/d$.
5. A very thin soap film looks dark in reflected light because: a) one reflection has a $\pi$ phase change b) soap absorbs all light c) thickness is one wavelength d) no reflection occurs — **Answer: a.** The two reflected waves cancel as $t\to0$.
6. Centre of Newton's rings in reflected light is: a) bright white b) dark c) red d) green — **Answer: b.** Zero air-film thickness with one phase change gives darkness.
7. Single-slit minima satisfy: a) $a\sin\theta=(m+\tfrac12)\lambda$ only b) $d\sin\theta=m\lambda$ c) $a\sin\theta=m\lambda\ (m\neq0)$ d) $a\cos\theta=m\lambda$ — **Answer: c.** This is the single-slit minimum condition.
8. Making a single slit narrower makes the central maximum: a) narrower b) unchanged c) disappear d) wider — **Answer: d.** Central width $2\lambda D/a$ increases as $a$ decreases.
9. In grating order $m=0$: a) all colours overlap b) red is deviated most c) violet is deviated most d) no light appears — **Answer: a.** $\theta=0$ for every wavelength.
10. Grating $d=1.8\ \mu\text{m}$, $\lambda=600\ \text{nm}$; maximum order is: a) 2 b) 3 c) 4 d) 6 — **Answer: b.** $m_{\max}=\lfloor d/\lambda\rfloor=\lfloor3\rfloor=3$.
11. Malus's law is: a) $I=I_0\cos\theta$ b) $I=I_0\sin^2\theta$ c) $I=I_0\cos^2\theta$ d) $I=I_0\tan\theta$ — **Answer: c.** Intensity varies as $\cos^2\theta$.
12. Ideal crossed polarisers transmit: a) half the light b) all the light c) one quarter d) no light — **Answer: d.** $\cos^2 90^\circ=0$.
13. Brewster's law (medium 1 to 2) is: a) $\tan\theta_B=n_2/n_1$ b) $\sin\theta_B=n_2/n_1$ c) $\tan\theta_B=n_1n_2$ d) $\cos\theta_B=n_2/n_1$ — **Answer: a.** At this angle reflected light is fully polarised.
14. Polarisation of light shows light is: a) longitudinal b) transverse c) a stream of particles only d) sound-like — **Answer: b.** Only transverse waves can be polarised.
15. In a grating spectrum, compared with violet, red light is diffracted: a) less b) equally c) more d) not at all — **Answer: c.** Larger $\lambda$ gives larger $\theta$ for fixed order.

## Short Questions
1. State Huygens' principle. **Answer:** Each point on a wavefront is a source of secondary wavelets; their envelope is the new wavefront.
2. Why are two independent lamps not coherent? **Answer:** Their phase difference changes randomly, so no stable fringes form.
3. Why is the central Young fringe white in white light? **Answer:** At $m=0$, path difference is zero for all wavelengths, so all colours reinforce together.
4. Why do soap films show colours? **Answer:** Different wavelengths satisfy the bright condition $2nt=(m+\tfrac12)\lambda$ at different thicknesses/angles.
5. Distinguish interference and diffraction. **Answer:** Interference is overlap from discrete coherent sources; diffraction is spreading/interference from many points across an aperture.
6. Why does a grating give sharper maxima than two slits? **Answer:** Many slits reinforce only very close to principal maxima, making them narrow and bright.
7. Why can sound in air not be polarised? **Answer:** It is longitudinal; vibration is along propagation, with no perpendicular plane to select.
8. What is special about reflected and refracted rays at Brewster's angle? **Answer:** They are perpendicular, and reflected light is fully polarised.

## Creative Questions
1. **(Fictional practice)** In a Young experiment, $\lambda=600\ \text{nm}$, $d=0.30\ \text{mm}$, $D=1.50\ \text{m}$.
   a) What is meant by coherent sources? **Answer:** Sources of same frequency with constant phase difference.
   b) Find fringe width. **Answer:** $\beta=\lambda D/d=(600\times10^{-9})(1.50)/(0.30\times10^{-3})=3.00\times10^{-3}\ \text{m}=3.00\ \text{mm}$.
   c) Find position of the 4th bright fringe. **Answer:** $y_4=4\beta=12.0\ \text{mm}$ from centre.
   d) If $d$ is halved, how does the pattern change? Explain. **Answer:** $\beta\propto1/d$, so fringe width doubles to $6.00\ \text{mm}$; fringes spread out and fewer fit on a fixed screen.
2. **(Fictional practice)** A grating has $600$ lines/mm and is illuminated by $500\ \text{nm}$ light.
   a) Define grating element. **Answer:** Spacing $d$ between adjacent slits.
   b) Calculate $d$. **Answer:** $d=1/(600\times10^3)=1.67\times10^{-6}\ \text{m}$.
   c) Find first-order diffraction angle. **Answer:** $\sin\theta=\lambda/d=0.300$, so $\theta=17.5^\circ$.
   d) Determine the highest observable order and justify. **Answer:** $m_{\max}=\lfloor d/\lambda\rfloor=\lfloor3.33\rfloor=3$; order 4 would need $\sin\theta>1$, impossible.
3. **(Fictional practice)** Unpolarised light of intensity $120\ \text{W m}^{-2}$ passes through a polariser, then an analyser at $60^\circ$ to it. The same light reflects from glass ($n=1.50$) in another arrangement.
   a) What is polarised light? **Answer:** Light whose electric field vibrates in one plane perpendicular to propagation.
   b) Intensity after the polariser? **Answer:** Half: $60\ \text{W m}^{-2}$.
   c) Intensity after the analyser? **Answer:** $I=60\cos^2 60^\circ=15\ \text{W m}^{-2}$.
   d) Find Brewster's angle for the glass and state the polarisation of reflected light there. **Answer:** $\theta_B=\tan^{-1}(1.50)=56.3^\circ$; reflected light is fully polarised perpendicular to the plane of incidence.
