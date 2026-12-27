# Chapter 8: Periodic Motion

**Class 11–12 | Physics First Paper | English Version (Science)**

## Editorial Note

আসসালামু আলাইকুম। This chapter is original Megamind material, written in English with Bangla support. It is not copied or translated from any textbook. Numerical examples are original and practice scenarios are fictional.

**Safety first:** Springs under stretch can recoil and pendulum bobs can swing into faces or glassware. Wear eye protection, clamp stands firmly, keep the swing path clear, and use only teacher-approved masses and amplitudes.

## Introduction

A swinging pendulum, a vibrating guitar string, a mass bouncing on a spring and the daily rotation of Earth all repeat their motion. **Periodic motion** repeats after a fixed time. The most important type, **simple harmonic motion (SHM)**, occurs when acceleration is proportional to displacement and directed back toward equilibrium. SHM is the foundation for waves, sound, alternating current and much of modern physics.

## Learning Outcomes

After studying this chapter, learners will be able to:

1. Define period, frequency, amplitude, phase and angular frequency.
2. State the condition for SHM and write displacement equations.
3. Derive and use velocity and acceleration in SHM.
4. Analyse energy changes in SHM.
5. Calculate period of a spring–mass system and a simple pendulum.
6. Interpret displacement–time, velocity–time and acceleration–time graphs.
7. Explain damped, forced oscillation and resonance with examples.
8. Apply periodic-motion ideas safely to clocks, instruments and structures.

---

## Lesson 1: Periodic Motion and Simple Harmonic Motion

### Objective
To define periodic terms and recognise SHM from its acceleration condition.

### Key Words
| Word | Bangla meaning |
|---|---|
| Periodic motion | পর্যায়বৃত্ত গতি |
| Period | পর্যায়কাল |
| Frequency | কম্পাঙ্ক |
| Amplitude | বিস্তার |
| Equilibrium position | সাম্য অবস্থান |

### Explanation
Motion that repeats identically after equal time intervals is **periodic**. The time for one complete oscillation is the **period** $T$ (s). The number of oscillations per second is **frequency** $f$ (Hz), with $f=1/T$. **Amplitude** $A$ is maximum displacement from equilibrium. **Angular frequency** $\omega=2\pi f=2\pi/T$ (rad s⁻¹).

**Simple harmonic motion** is periodic motion where acceleration is proportional to displacement from equilibrium and opposite in direction:

$$a=-\omega^2 x$$

The negative sign means acceleration always points back toward equilibrium — a restoring effect.

| Quantity | Symbol | Unit | Meaning |
|---|---|---|---|
| Period | $T$ | s | Time for one oscillation |
| Frequency | $f$ | Hz | Oscillations per second |
| Amplitude | $A$ | m | Maximum displacement |
| Angular frequency | $\omega$ | rad s⁻¹ | $2\pi f$ |
| Phase | $\omega t+\phi$ | rad | Stage of oscillation |

Displacement in SHM can be written $x=A\sin(\omega t+\phi)$ or $x=A\cos(\omega t+\phi)$, depending on starting conditions.

### Bangla Tips
- $T$ আর $f$ পরস্পরের বিপরীত: $f=1/T$।
- SHM-এর চেনার উপায়: $a\propto -x$ — ত্বরণ সবসময় সাম্য অবস্থানের দিকে।

### Formula Box
> $f=1/T$, $\quad \omega=2\pi f=2\pi/T$  
> SHM condition: $a=-\omega^2x$  
> $x=A\sin(\omega t+\phi)$

### Worked Examples
**Example 1.** A pendulum completes 30 oscillations in 60 s. Find $T$ and $f$.
$T=60/30=2.0$ s; $f=1/2.0=0.50$ Hz. ✔

**Example 2.** Frequency 5.0 Hz. Angular frequency?
$\omega=2\pi(5.0)=31$ rad s⁻¹. ✔

**Example 3.** SHM with $A=0.10$ m, $T=0.40$ s, starting at equilibrium moving positive. Displacement at $t=0.050$ s?
$\omega=2\pi/0.40=15.7$ rad s⁻¹; $x=0.10\sin(15.7\times0.050)=0.10\sin(0.785)=0.071$ m. ✔

### Diagram (svg-spec)
```svg-spec
type: sine graph
title: Displacement against time for SHM
axes: x = time, y = displacement
elements: sine curve, amplitude A marked at peak, period T marked between two identical points
note: symbolic only, no human faces
```

### Safe Practical Task
Time 20 complete swings of a pendulum with a stopwatch and calculate $T$. Keep the swing path clear, clamp the stand, and wear eye protection if glass or metal bobs are used.

### ⚠ Common Mistakes
- Counting a half-swing as one oscillation.
- Confusing frequency (Hz) with angular frequency (rad s⁻¹).
- Forgetting the negative sign in $a=-\omega^2x$.

### Try Yourself
1. $T=0.25$ s. $f$? **Answer:** 4.0 Hz.
2. $f=2$ Hz. $\omega$? **Answer:** 12.6 rad s⁻¹.
3. Is uniform circular motion SHM? **Answer:** No; its projection on a diameter is SHM.

---

## Lesson 2: Velocity and Acceleration in SHM

### Objective
To derive velocity and acceleration equations and their maximum values.

### Key Words
| Word | Bangla meaning |
|---|---|
| Displacement | সরণ |
| Restoring force | প্রত্যাবর্তন বল |
| Phase difference | দশা পার্থক্য |
| Maximum velocity | সর্বোচ্চ বেগ |
| Gradient | নতিমাত্রা / ঢাল |

### Explanation
Differentiating $x=A\sin\omega t$ gives:

$$v=A\omega\cos\omega t,\qquad a=-A\omega^2\sin\omega t=-\omega^2x$$

Velocity is maximum at equilibrium ($x=0$): $v_{\max}=A\omega$. Velocity is zero at extremes ($x=\pm A$). Acceleration is zero at equilibrium and maximum at extremes: $a_{\max}=A\omega^2$.

Useful relations independent of time:

$$v=\pm\omega\sqrt{A^2-x^2},\qquad a=-\omega^2x$$

| Position | Displacement | Velocity | Acceleration |
|---|---|---|---|
| Equilibrium | 0 | Maximum | 0 |
| Extreme | $\pm A$ | 0 | Maximum, toward equilibrium |
| Half amplitude | $A/2$ | $\frac{\sqrt3}{2}v_{\max}$ | $-\omega^2A/2$ |

Velocity leads displacement by phase $\pi/2$; acceleration is opposite in phase to displacement (difference $\pi$).

### Bangla Tips
- সাম্য অবস্থানে বেগ সবচেয়ে বেশি, প্রান্তে শূন্য — উল্টোটা লিখলেই নম্বর যাবে।
- $v=\omega\sqrt{A^2-x^2}$ সূত্রে সময় লাগে না, অবস্থান জানলেই বেগ পাওয়া যায়।

### Formula Box
> $v_{\max}=A\omega$, $\quad a_{\max}=A\omega^2$  
> $v=\pm\omega\sqrt{A^2-x^2}$, $\quad a=-\omega^2x$

### Worked Examples
**Example 1.** $A=0.050$ m, $f=10$ Hz. $v_{\max}$ and $a_{\max}$?
$\omega=62.8$ rad s⁻¹; $v_{\max}=0.050\times62.8=3.14$ m s⁻¹; $a_{\max}=0.050\times(62.8)^2=197$ m s⁻². ✔

**Example 2.** SHM $A=0.20$ m, $\omega=5.0$ rad s⁻¹. Speed at $x=0.12$ m?
$v=5.0\sqrt{0.20^2-0.12^2}=5.0(0.16)=0.80$ m s⁻¹. ✔

**Example 3.** At $x=0.030$ m, $\omega=20$ rad s⁻¹. Acceleration?
$a=-\omega^2x=-(400)(0.030)=-12$ m s⁻² (toward equilibrium). ✔

### Diagram (svg-spec)
```svg-spec
type: three stacked graphs sharing time axis
curves: displacement sine, velocity cosine shifted left, acceleration inverted sine
labels: x, v, a, phase differences π/2 and π
note: symbolic only, no human faces
```

### Safe Practical Task
Use a motion sensor or slow-motion phone video (teacher-approved) of a spring–mass oscillation and compare where speed looks greatest. Keep springs anchored and faces away from the recoil path; eye protection on.

### ⚠ Common Mistakes
- Saying acceleration is maximum at equilibrium.
- Dropping the square root in $v=\omega\sqrt{A^2-x^2}$.
- Mixing degrees and radians in phase calculations.

### Try Yourself
1. $A=0.10$ m, $\omega=10$ rad s⁻¹. $v_{\max}$? **Answer:** 1.0 m s⁻¹.
2. Same system, $a_{\max}$? **Answer:** 10 m s⁻².
3. Where is speed zero? **Answer:** At both extremes $x=\pm A$.

---

## Lesson 3: Energy in Simple Harmonic Motion

### Objective
To track kinetic and potential energy exchange in SHM.

### Key Words
| Word | Bangla meaning |
|---|---|
| Kinetic energy | গতিশক্তি |
| Potential energy | বিভব শক্তি |
| Total energy | মোট শক্তি |
| Conservation | সংরক্ষণ |
| Dissipation | শক্তি অপচয় |

### Explanation
In ideal SHM without friction, total mechanical energy stays constant while kinetic and potential energy exchange:

$$E=\tfrac12 m\omega^2A^2=\tfrac12 kA^2$$

At displacement $x$:
- Potential energy $U=\tfrac12 m\omega^2x^2$
- Kinetic energy $K=\tfrac12 m\omega^2(A^2-x^2)$

| Position | $K$ | $U$ |
|---|---|---|
| Equilibrium $x=0$ | Maximum $=E$ | 0 (reference) |
| $x=A/2$ | $\tfrac34E$ | $\tfrac14E$ |
| Extreme $x=A$ | 0 | Maximum $=E$ |

Energy depends on amplitude squared: doubling amplitude quadruples energy. In real systems friction and air resistance dissipate energy, so amplitude gradually falls — damping.

### Bangla Tips
- মোট শক্তি $\tfrac12m\omega^2A^2$ — বিস্তার দ্বিগুণ হলে শক্তি চারগুণ।
- $x=A/2$ হলে বিভব শক্তি মোটের এক-চতুর্থাংশ, কারণ বর্গের সম্পর্ক।

### Formula Box
> $E=\tfrac12m\omega^2A^2$  
> $U=\tfrac12m\omega^2x^2$, $\quad K=\tfrac12m\omega^2(A^2-x^2)$

### Worked Examples
**Example 1.** $m=0.50$ kg, $\omega=10$ rad s⁻¹, $A=0.10$ m. Total energy?
$E=\tfrac12(0.50)(100)(0.010)=0.25$ J. ✔

**Example 2.** Same system at $x=0.060$ m: $U$ and $K$?
$U=\tfrac12(0.50)(100)(0.0036)=0.090$ J; $K=0.25-0.090=0.16$ J. ✔

**Example 3.** Amplitude doubles, other quantities fixed. New energy?
$E\propto A^2$, so energy becomes 4 times. ✔

### Diagram (svg-spec)
```svg-spec
type: energy graph
axes: x = displacement from -A to A, y = energy
elements: U parabola opening upward, K inverted parabola, horizontal line total E
labels: U, K, E, -A, 0, A
note: symbolic only, no human faces
```

### Safe Practical Task
Observe a pendulum's speed at bottom versus ends using timing gates or video frames. Secure the support, clear the swing area, and never stand in line with a swinging heavy bob.

### ⚠ Common Mistakes
- Treating energy as proportional to $A$ instead of $A^2$.
- Saying kinetic energy is maximum at extremes.
- Forgetting energy loss when friction is present.

### Try Yourself
1. $m=1$ kg, $\omega=5$, $A=0.20$ m. $E$? **Answer:** 0.50 J.
2. At what $x$ is $K=U$? **Answer:** $x=\pm A/\sqrt2$.
3. Frequency doubles, $A$ fixed. Energy factor? **Answer:** 4 times ($\omega^2$).

---

## Lesson 4: Spring–Mass System

### Objective
To calculate period and frequency of a mass on a spring, including vertical springs.

### Key Words
| Word | Bangla meaning |
|---|---|
| Force constant | বল ধ্রুবক |
| Extension | প্রসারণ |
| Natural frequency | স্বাভাবিক কম্পাঙ্ক |
| Oscillation | দোলন |
| Stiffness | কাঠিন্য |

### Explanation
For a mass $m$ on a spring of force constant $k$, restoring force $F=-kx$, so $a=-(k/m)x$. Comparing with $a=-\omega^2x$:

$$\omega=\sqrt{\frac{k}{m}},\qquad T=2\pi\sqrt{\frac{m}{k}},\qquad f=\frac{1}{2\pi}\sqrt{\frac{k}{m}}$$

Period increases with mass and decreases with stiffness. It does **not** depend on amplitude (for ideal Hookean springs) or on $g$. For a vertical spring, gravity shifts the equilibrium position by $mg/k$ but does not change the period.

| Change | Effect on $T$ |
|---|---|
| Mass ×4 | $T$ ×2 |
| $k$ ×4 | $T$ ÷2 |
| Amplitude ×2 | No change (ideal) |
| On the Moon | No change (ideal spring) |

Springs in parallel: $k_{\text{eq}}=k_1+k_2$. Springs in series: $1/k_{\text{eq}}=1/k_1+1/k_2$.

### Bangla Tips
- বর্গমূল আছে: ভর চারগুণ হলে পর্যায়কাল দ্বিগুণ।
- খাড়া স্প্রিংয়ে $g$ সাম্য অবস্থান সরায়, কিন্তু $T$ বদলায় না।

### Formula Box
> $T=2\pi\sqrt{m/k}$, $\quad f=\dfrac{1}{2\pi}\sqrt{k/m}$  
> Vertical equilibrium extension $=mg/k$

### Worked Examples
**Example 1.** $m=0.40$ kg, $k=100$ N m⁻¹. Period?
$T=2\pi\sqrt{0.40/100}=2\pi(0.0632)=0.40$ s. ✔

**Example 2.** A spring stretches 5.0 cm under 2.0 N. Period with $m=0.50$ kg?
$k=2.0/0.050=40$ N m⁻¹; $T=2\pi\sqrt{0.50/40}=0.70$ s. ✔

**Example 3.** Vertical spring $k=200$ N m⁻¹, $m=1.0$ kg. Equilibrium extension?
$x=mg/k=9.8/200=0.049$ m ≈ 4.9 cm. ✔

### Diagram (svg-spec)
```svg-spec
type: diagram
elements: horizontal spring attached to wall and mass on smooth surface, equilibrium dashed line, displacements +A and -A marked, restoring force arrows toward equilibrium
note: symbolic only, no human faces
```

### Safe Practical Task
Measure period for different masses on a clamped spring, timing 20 oscillations each. Eye protection compulsory; never release a stretched spring toward anyone.

### ⚠ Common Mistakes
- Using weight instead of mass in $T=2\pi\sqrt{m/k}$.
- Claiming larger amplitude means longer period for ideal SHM.
- Forgetting to convert cm to m when finding $k$.

### Try Yourself
1. $m=1$ kg, $k=400$ N m⁻¹. $T$? **Answer:** 0.31 s.
2. Mass quadruples. $T$ factor? **Answer:** Doubles.
3. Two springs $k=100$ each in parallel. $k_{\text{eq}}$? **Answer:** 200 N m⁻¹.

---

## Lesson 5: Simple Pendulum and Other Oscillators

### Objective
To calculate pendulum period and compare with other periodic systems.

### Key Words
| Word | Bangla meaning |
|---|---|
| Simple pendulum | সরল দোলক |
| Bob | দোলক পিণ্ড |
| Small angle | ক্ষুদ্র কোণ |
| Torsional oscillation | মোচড় দোলন |
| Seconds pendulum | সেকেন্ড দোলক |

### Explanation
A simple pendulum is a small heavy bob on a light inextensible string. For small angles (about $<10°$), motion is approximately SHM with:

$$T=2\pi\sqrt{\frac{L}{g}}$$

Period depends on length and gravity, not on bob mass or (small) amplitude. A **seconds pendulum** has $T=2$ s, so $L=g/\pi^2\approx0.99$ m on Earth.

| Oscillator | Period depends on |
|---|---|
| Simple pendulum | $L$, $g$ |
| Spring–mass | $m$, $k$ |
| Torsional pendulum | Moment of inertia, torsion constant |
| Liquid in U-tube | Length of liquid column, $g$ |
| Floating body | Mass, density, cross-section |

Measuring $T$ for known $L$ lets us determine $g$ experimentally: $g=4\pi^2L/T^2$.

### Bangla Tips
- দোলকের $T$-তে ভর নেই — ভারী বব মানেই ধীর দোলন নয়।
- কোণ বড় হলে সরল সূত্র আর নির্ভুল থাকে না।

### Formula Box
> $T=2\pi\sqrt{L/g}$, $\quad g=4\pi^2L/T^2$  
> Seconds pendulum: $T=2$ s, $L\approx0.99$ m

### Worked Examples
**Example 1.** Pendulum $L=1.00$ m, $g=9.8$ m s⁻². Period?
$T=2\pi\sqrt{1.00/9.8}=2.01$ s. ✔

**Example 2.** Pendulum period 1.50 s. Length?
$L=gT^2/(4\pi^2)=9.8(2.25)/39.5=0.56$ m. ✔

**Example 3.** $L=0.80$ m, measured $T=1.80$ s. Estimate $g$.
$g=4\pi^2(0.80)/(1.80)^2=31.6/3.24=9.7$ m s⁻². ✔

### Diagram (svg-spec)
```svg-spec
type: pendulum diagram
elements: pivot, string length L, bob, small angle θ from vertical dashed line, arc showing swing, restoring component mg sinθ
note: symbolic only, no human faces
```

### Safe Practical Task
Vary pendulum length and plot $T^2$ against $L$; gradient gives $4\pi^2/g$. Clamp the stand, use small angles, keep heads out of the swing plane, eye protection if using metal bobs.

### ⚠ Common Mistakes
- Including bob mass in pendulum period.
- Measuring length to top of bob instead of its centre.
- Using large angles and still expecting exact SHM formula.

### Try Yourself
1. $L=0.25$ m. $T$? **Answer:** ≈1.0 s.
2. Length quadruples. $T$ factor? **Answer:** Doubles.
3. On Moon $g$ smaller; pendulum period? **Answer:** Longer.

---

## Lesson 6: Damping, Forced Oscillation and Resonance

### Objective
To explain damping and resonance and their benefits and dangers.

### Key Words
| Word | Bangla meaning |
|---|---|
| Damping | অবমন্দন |
| Forced oscillation | প্রণোদিত দোলন |
| Resonance | অনুনাদ |
| Driving frequency | চালক কম্পাঙ্ক |
| Amplitude response | বিস্তার প্রতিক্রিয়া |

### Explanation
Real oscillations lose energy to friction and air resistance: **damping**. Amplitude decays with time. Light damping lets a system oscillate many times; critical damping returns it to equilibrium fastest without oscillation (useful in meters and door closers); heavy damping makes return slow.

When an external periodic force drives a system, it oscillates at the **driving frequency** — forced oscillation. When driving frequency equals natural frequency, amplitude becomes very large: **resonance**. Damping limits the resonant amplitude.

| Example | Type | Comment |
|---|---|---|
| Guitar string plucked | Free, lightly damped | Long-lasting note |
| Car shock absorber | Near-critical damping | Stops bouncing quickly |
| Child on swing pushed in rhythm | Resonance | Small pushes, large amplitude |
| Bridge / building in wind or earthquake | Dangerous resonance | Must be designed against |
| Radio tuning | Electrical resonance | Selects one station frequency |

**Fictional practice scenario:** A fictional machine vibrates badly at one speed only. The likely cause is resonance when motor frequency matches the frame's natural frequency; solutions include changing stiffness/mass, adding damping, or avoiding that speed.

### Bangla Tips
- Resonance মানে চালক কম্পাঙ্ক = স্বাভাবিক কম্পাঙ্ক, বিস্তার হঠাৎ বড়।
- Damping বেশি হলে resonance-এর চূড়া ছোট ও চওড়া হয়।

### Formula Box
> Resonance condition: $f_{\text{driving}} = f_{\text{natural}}$  
> Light damping: slow amplitude decay; Critical damping: fastest return, no oscillation

### Worked Examples
**Example 1.** A swing has natural frequency 0.50 Hz. How often should pushes be given for resonance?
Every $T=1/0.50=2.0$ s, in phase with motion. ✔

**Example 2.** A spring system $m=2.0$ kg, $k=200$ N m⁻¹. Natural frequency?
$f=\frac{1}{2\pi}\sqrt{200/2.0}=\frac{10}{2\pi}=1.6$ Hz. ✔ Driving at 1.6 Hz risks resonance.

**Example 3.** Pendulum $L=0.40$ m driven by periodic pushes. Resonant driving period?
$T=2\pi\sqrt{0.40/9.8}=1.27$ s. Pushes every 1.27 s in phase. ✔

### Diagram (svg-spec)
```svg-spec
type: resonance curve graph
axes: x = driving frequency, y = amplitude
elements: tall narrow peak for light damping, low broad peak for heavy damping, vertical dashed line at natural frequency
labels: f0, light damping, heavy damping
note: symbolic only, no human faces
```

### Safe Practical Task
Drive a pendulum gently with small rhythmic air puffs or a moving support at different rates and note largest response. Small amplitudes only, secure apparatus, eye protection, clear swing path.

### ⚠ Common Mistakes
- Saying resonance creates energy from nothing — energy comes from the driver, transferred efficiently.
- Confusing damping (energy loss) with resonance (frequency matching).
- Assuming critical damping means maximum damping — heavier than critical is slower.

### Try Yourself
1. Natural frequency 3 Hz; resonant driving frequency? **Answer:** 3 Hz.
2. Name one useful and one harmful resonance. **Answer:** Radio tuning / swing; bridge vibration (any valid pair).
3. Effect of more damping on resonant peak? **Answer:** Lower and broader.

---

## Summary

- Periodic motion repeats every period $T$; $f=1/T$, $\omega=2\pi f$.
- SHM: $a=-\omega^2x$; displacement sinusoidal; velocity max at equilibrium, acceleration max at extremes.
- Energy $E=\tfrac12m\omega^2A^2$, exchanging between kinetic and potential.
- Spring–mass: $T=2\pi\sqrt{m/k}$. Simple pendulum: $T=2\pi\sqrt{L/g}$ (small angles).
- Damping removes energy; forced oscillation follows driver; resonance at natural frequency gives large amplitude.

## Revision Points
1. Derive $v_{\max}$, $a_{\max}$ and $E$ from $x=A\sin\omega t$.
2. Compare spring and pendulum: what changes $T$, what does not?
3. Sketch resonance curves for light and heavy damping.

## Key Terms
Period, frequency, amplitude, phase, angular frequency, SHM, restoring force, natural frequency, damping, forced oscillation, resonance, seconds pendulum.

## Exam Tips
- Time many oscillations and divide — never time just one in practicals.
- Check radian mode for phase calculations.
- In graph questions, gradient of $x$–$t$ is velocity; gradient of $v$–$t$ is acceleration.
- State direction/sign meaning in acceleration answers.

---

## Practice Problems (10)
1. 50 oscillations in 25 s. $T$, $f$? **Ans:** 0.50 s; 2.0 Hz.
2. $f=20$ Hz. $\omega$? **Ans:** 126 rad s⁻¹.
3. $A=0.15$ m, $\omega=8$ rad s⁻¹. $v_{\max}$, $a_{\max}$? **Ans:** 1.2 m s⁻¹; 9.6 m s⁻².
4. $A=0.30$ m, $\omega=4$, $x=0.18$ m. Speed? **Ans:** 0.96 m s⁻¹.
5. $m=0.20$ kg, $\omega=15$, $A=0.040$ m. Energy? **Ans:** 0.036 J.
6. $m=0.90$ kg, $k=90$ N m⁻¹. $T$? **Ans:** 0.63 s.
7. Pendulum $L=2.45$ m. $T$? **Ans:** ≈3.14 s.
8. Pendulum $T=2.4$ s. $L$? **Ans:** ≈1.43 m.
9. Spring $k=50$ N m⁻¹, $m=2$ kg. Natural frequency? **Ans:** 0.80 Hz.
10. SHM $x=0.05\sin(20t)$ (SI). $A$, $\omega$, $T$? **Ans:** 0.05 m; 20 rad s⁻¹; 0.31 s.

## MCQ (15) — Answers with Explanation
1. Period unit is: (a) second (b) hertz (c) metre (d) radian. **Ans: (a)** — time for one oscillation.
2. $f=4$ Hz gives $T$: (a) 4 s (b) 0.25 s (c) 2 s (d) 0.5 s. **Ans: (b)** — $T=1/f$.
3. SHM condition is: (a) $a=\omega x$ (b) $a=$ constant (c) $a=-\omega^2x$ (d) $v=-\omega x$. **Ans: (c)** — restoring proportionality.
4. Velocity in SHM is maximum at: (a) extreme (b) half amplitude (c) nowhere (d) equilibrium. **Ans: (d)** — all energy kinetic there.
5. Acceleration is maximum at: (a) extremes (b) equilibrium (c) $x=A/2$ only (d) never. **Ans: (a)** — displacement greatest.
6. $v_{\max}$ equals: (a) $A/\omega$ (b) $A\omega$ (c) $A\omega^2$ (d) $\omega/A$. **Ans: (b)** — derivative maximum.
7. Total SHM energy is proportional to: (a) $A$ (b) $\sqrt A$ (c) $A^2$ (d) $1/A$. **Ans: (c)** — $E=\tfrac12m\omega^2A^2$.
8. Spring period increases when: (a) $k$ increases (b) amplitude increases (c) $g$ increases (d) mass increases. **Ans: (d)** — $T\propto\sqrt m$.
9. Pendulum period depends on: (a) length and $g$ (b) bob mass (c) bob colour (d) string colour. **Ans: (a)** — $T=2\pi\sqrt{L/g}$.
10. Seconds pendulum period is: (a) 1 s (b) 2 s (c) 0.5 s (d) 4 s. **Ans: (b)** — one second each way.
11. Damping causes amplitude to: (a) grow (b) stay exact forever (c) decrease (d) change frequency to zero instantly. **Ans: (c)** — energy dissipated.
12. Resonance occurs when driving frequency: (a) is zero (b) is double natural (c) is half natural (d) equals natural. **Ans: (d)** — efficient energy transfer.
13. Critical damping gives: (a) fastest return without oscillation (b) largest amplitude (c) resonance (d) no return. **Ans: (a)** — used in meters.
14. Phase difference between $x$ and $a$ is: (a) 0 (b) $\pi$ (c) $\pi/2$ (d) $2\pi$. **Ans: (b)** — opposite directions.
15. Doubling pendulum length multiplies $T$ by: (a) 2 (b) 4 (c) $\sqrt2$ (d) 1/2. **Ans: (c)** — $T\propto\sqrt L$.

*Answer distribution: a=4, b=4, c=4, d=3.*

## Short Questions (8) — with Answers
1. **Define SHM.** Oscillation where acceleration is proportional to displacement and directed toward equilibrium.
2. **Why time 20 oscillations?** To reduce percentage timing error.
3. **Why does pendulum period not depend on mass?** Greater mass increases both inertia and restoring force proportionally.
4. **Distinguish free and forced oscillation.** Free: at natural frequency after initial displacement. Forced: driven at driver's frequency.
5. **Why are shock absorbers damped?** To stop continued bouncing after bumps.
6. **What is phase?** The stage of oscillation within a cycle, measured as an angle.
7. **Why small angle for pendulum formula?** Only then $\sin\theta\approx\theta$, giving SHM proportionality.
8. **Give one danger of resonance.** Bridges/buildings/machinery can vibrate destructively at natural frequency.

## Creative Questions (3)

### Creative 1 (fictional practice)
A fictional laboratory mass of 0.50 kg oscillates on a spring with $k=200$ N m⁻¹ and amplitude 0.060 m.
a) What is natural frequency? **Ans:** Frequency of free oscillation of the system.
b) Explain why period is independent of amplitude here. **Ans:** For Hookean spring $a=-(k/m)x$, $\omega=\sqrt{k/m}$ contains no amplitude.
c) Calculate period and maximum speed. **Ans:** $T=2\pi\sqrt{0.50/200}=0.31$ s. $\omega=\sqrt{200/0.50}=20$ rad s⁻¹; $v_{\max}=A\omega=0.060\times20=1.2$ m s⁻¹.
d) Analyse energy at $x=0.030$ m. **Ans:** $E=\tfrac12kA^2=\tfrac12(200)(0.0036)=0.36$ J. $U=\tfrac12kx^2=0.090$ J, so $K=0.27$ J. Most energy is kinetic because displacement is half amplitude, giving one-quarter potential energy. Practical work needs anchored spring and eye protection against recoil.

### Creative 2 (fictional practice)
A fictional student measures pendulum length 0.90 m and times 20 oscillations in 38.0 s.
a) What is period? **Ans:** Time for one complete oscillation.
b) Why time 20 oscillations? **Ans:** Reaction-time error is shared over many cycles, reducing error in $T$.
c) Calculate $T$ and estimate $g$. **Ans:** $T=38.0/20=1.90$ s. $g=4\pi^2L/T^2=4\pi^2(0.90)/3.61=9.8$ m s⁻².
d) Evaluate two improvements. **Ans:** Measure length to bob centre and use small angles for SHM validity; repeat timings and average, use a fiducial marker at equilibrium where speed is highest for sharper timing. Keep swing path clear and stand clamped for safety.

### Creative 3 (fictional practice)
A fictional footbridge has natural frequency 1.8 Hz. Groups walking in step can apply periodic force near 1.8 Hz.
a) What is resonance? **Ans:** Large amplitude response when driving frequency equals natural frequency.
b) Why can small repeated forces cause large motion? **Ans:** Each push adds energy in phase, building amplitude until damping losses balance input.
c) Calculate natural period and required step interval for resonance. **Ans:** $T=1/1.8=0.56$ s; steps/forces repeating every 0.56 s in phase are resonant.
d) Suggest design responses with justification. **Ans:** Add damping (tuned mass dampers) to limit peak amplitude; change stiffness/mass to shift natural frequency away from walking frequencies; avoid synchronised loading. Each targets either energy dissipation or frequency matching, the two controls of resonance.
