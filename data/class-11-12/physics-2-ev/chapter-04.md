# Class 11-12 Physics Second Paper (English Version) — Chapter 4: Magnetic Effects of Current and Magnetism

## Editorial Note

আসসালামু আলাইকুম। This is an original English explanation with Bangla support, written for learning; it is not copied from any textbook. All numerical examples are **fictional practice** problems created for this chapter — the numbers are invented for calculation practice, not measured data.

**Safety (বিদ্যুৎ নিরাপত্তা):** Never touch or experiment with mains electricity. All practical tasks here use only low-voltage cells/batteries (for example 1.5–6 V) and must be done under a teacher's supervision (শিক্ষকের তত্ত্বাবধান). Keep strong magnets away from electronic cards and devices.

## Introduction

A current-carrying wire creates a magnetic field around it, and a magnetic field exerts force on moving charges and currents. This chapter covers the Biot–Savart law, fields of wires, loops and solenoids, the Lorentz force, the Hall effect, galvanometers and their conversion to ammeters and voltmeters, and basic magnetism of materials and the Earth.

## Learning Outcomes

After this chapter, you will be able to:

1. State the Biot–Savart law and find direction of field using the right-hand rule.
2. Calculate magnetic field of a long straight wire, circular loop, solenoid and toroid.
3. Apply Lorentz force to a moving charge and describe circular/helical motion.
4. Calculate force on a current-carrying conductor and torque on a coil.
5. Explain how a moving-coil galvanometer works and its sensitivity.
6. Explain the Hall effect and calculate Hall voltage.
7. Convert a galvanometer into an ammeter and a voltmeter.
8. Describe magnetic dipole, susceptibility, hysteresis and Earth's magnetic elements.

## Lesson 1: Magnetic Field and Biot–Savart Law

### Objective
Define magnetic field B and apply Biot–Savart law with correct direction.

### Key Words

| English | বাংলা |
|---|---|
| Magnetic field | চৌম্বক ক্ষেত্র |
| Magnetic flux density | চৌম্বক ফ্লাক্স ঘনত্ব |
| Right-hand rule | ডান হাতের নিয়ম |
| Tesla | টেসলা |
| Permeability of free space | শূন্যস্থানের ভেদ্যতা |

### Explanation

A moving charge or current produces a magnetic field, described by flux density $\vec B$ (unit tesla, T). The Biot–Savart law gives field from a small current element $I\,d\vec l$: $dB = \dfrac{\mu_0}{4\pi}\dfrac{I\,dl\sin\theta}{r^2}$, where $\theta$ is angle between element and line joining it to the point, and $\mu_0 = 4\pi\times10^{-7}$ H/m. Direction: right-hand rule — thumb along current, curled fingers show field lines (circles around wire). For a long straight wire, $B = \dfrac{\mu_0 I}{2\pi r}$.

| Source | Field magnitude |
|---|---|
| Current element | $dB = \frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^2}$ |
| Long straight wire | $B = \frac{\mu_0 I}{2\pi r}$ |

**Bangla Tips:** ডান হাতের বুড়ো আঙুল কারেন্টের দিকে রাখলে বাঁকানো আঙুলগুলো চৌম্বক ক্ষেত্রের দিক দেখায়। তার থেকে দূরে গেলে ক্ষেত্র কমে।

### Definition / Formula Box

> $dB = \dfrac{\mu_0}{4\pi}\dfrac{I\,dl\sin\theta}{r^2}$, $\quad B_{\text{wire}} = \dfrac{\mu_0 I}{2\pi r}$, $\quad \mu_0 = 4\pi\times10^{-7}\ \text{H/m}$

### Worked Examples (fictional practice)

1. Long wire carries 10 A. B at 5 cm? **Solution:** $B = (4\pi\times10^{-7}\times10)/(2\pi\times0.05) = 4\times10^{-5}$ T. Unit check: (H/m·A)/m = T ✓
2. Element $I\,dl$ with I = 2 A, dl = 0.01 m, r = 0.1 m, θ = 90°. dB? **Solution:** $dB = 10^{-7}\times2\times0.01/0.01 = 2\times10^{-7}$ T ✓
3. Same wire as (1), distance doubled to 10 cm. **Solution:** B halves: $2\times10^{-5}$ T ✓

### Diagram (svg-spec)

```svg-spec
canvas: 600x320
elements:
  - vertical wire with upward arrow labelled "I"
  - concentric circles around wire with arrowheads (anticlockwise viewed from above)
  - right hand sketch: thumb up, fingers curling
  - point P at distance r with B tangent arrow
labels: "B = μ0I/2πr", "right-hand rule"
```

### Safe Practical Task
Place a compass near a straight wire connected to a 1.5 V cell through a resistor (teacher-supervised, brief connection only) and observe needle deflection; reverse connections and observe reversal.

### ⚠ Common Mistakes
- Using left hand for field direction of current.
- Forgetting r in metres, or using diameter instead of distance from wire axis.

### Try Yourself
1. I = 5 A, r = 0.1 m: B? **Answer: 1×10⁻⁵ T.**
2. θ = 0° in Biot–Savart: dB? **Answer: zero.**

## Lesson 2: Field of Loop, Solenoid and Toroid

### Objective
Calculate B at loop centre, inside solenoid and toroid.

### Key Words

| English | বাংলা |
|---|---|
| Circular loop | বৃত্তাকার কুণ্ডলী |
| Solenoid | সলিনয়েড |
| Toroid | টরয়েড |
| Turns per unit length | একক দৈর্ঘ্যে পাক সংখ্যা |
| Uniform field | সুষম ক্ষেত্র |

### Explanation

At the centre of a circular loop of radius R with N turns: $B = \dfrac{\mu_0 N I}{2R}$, direction by right-hand rule (curl fingers with current, thumb gives B). Inside a long solenoid, field is nearly uniform and parallel to axis: $B = \mu_0 n I$, where n = turns per unit length. A toroid (solenoid bent into a ring) confines field inside its core: $B = \mu_0 n I$ within the ring, nearly zero outside.

| Geometry | B |
|---|---|
| Loop centre | $\mu_0 N I/(2R)$ |
| Solenoid (inside) | $\mu_0 n I$ |
| Toroid (inside core) | $\mu_0 n I$ |

**Bangla Tips:** সলিনয়েডের ভেতরে ক্ষেত্র প্রায় সুষম ও শক্তিশালী, বাইরে প্রায় শূন্য। পাক সংখ্যা বা কারেন্ট বাড়ালে ক্ষেত্র বাড়ে।

### Definition / Formula Box

> $B_{\text{loop}} = \dfrac{\mu_0 N I}{2R}$, $\quad B_{\text{solenoid}} = \mu_0 n I$, $\quad n = N/L$

### Worked Examples (fictional practice)

1. Loop N = 50, I = 2 A, R = 0.1 m. B at centre? **Solution:** $B = 4\pi\times10^{-7}\times50\times2/(0.2) = 6.28\times10^{-4}$ T ✓
2. Solenoid n = 1000 turns/m, I = 2 A. **Solution:** $B = 4\pi\times10^{-7}\times1000\times2 = 2.51\times10^{-3}$ T ✓
3. Solenoid N = 500, L = 0.25 m, I = 1 A. **Solution:** n = 2000/m; $B = 4\pi\times10^{-7}\times2000 = 2.51\times10^{-3}$ T ✓

### Diagram (svg-spec)

```svg-spec
canvas: 640x320
elements:
  - left: circular loop with current arrows, B arrow through centre
  - right: solenoid coil around horizontal axis, parallel field lines inside, sparse outside
  - north/south ends labelled N, S
labels: "B = μ0NI/2R", "B = μ0nI"
```

### Safe Practical Task
Wind insulated wire around an iron nail, connect briefly to a 1.5 V cell (teacher-supervised), and test how many paper clips it lifts; note heating and disconnect quickly.

### ⚠ Common Mistakes
- Using total turns N instead of n = N/L for solenoid.
- Giving B direction opposite to thumb rule for loop.

### Try Yourself
1. Loop N = 10, I = 1 A, R = 0.05 m: B? **Answer: 1.26×10⁻⁴ T.**
2. n doubled, I same: B? **Answer: doubled.**

## Lesson 3: Lorentz Force and Motion of Charged Particles

### Objective
Apply $\vec F = q\vec v \times \vec B$ and analyse circular motion in a magnetic field.

### Key Words

| English | বাংলা |
|---|---|
| Lorentz force | লরেঞ্জ বল |
| Cyclotron | সাইক্লোট্রন |
| Radius of path | পথের ব্যাসার্ধ |
| Helical motion | হেলিকাল / সর্পিল গতি |
| Fleming's left-hand rule | ফ্লেমিং-এর বাম হাতের নিয়ম |

### Explanation

A charge q moving with velocity v in field B experiences force $F = qvB\sin\theta$, perpendicular to both v and B. Direction: Fleming's left-hand rule (first finger Field, seCond finger Current/positive charge motion, thuMb Motion/force); for electrons, reverse. Since force is always perpendicular to velocity, speed and kinetic energy stay constant; perpendicular entry gives circular motion with radius $r = mv/(qB)$ and period $T = 2\pi m/(qB)$, independent of speed. Entry at an angle gives helical motion. This principle is used in cyclotrons and mass spectrometers.

| Entry direction | Path |
|---|---|
| Parallel to B (θ=0) | straight, no force |
| Perpendicular (θ=90°) | circle, r = mv/qB |
| At angle | helix |

**Bangla Tips:** চৌম্বক বল বেগের লম্ব দিকে কাজ করে, তাই বেগের মান বদলায় না, শুধু দিক বদলায়। ইলেকট্রনের জন্য বলের দিক উল্টো।

### Definition / Formula Box

> $F = qvB\sin\theta$, $\quad r = \dfrac{mv}{qB}$, $\quad T = \dfrac{2\pi m}{qB}$, $\quad f = \dfrac{qB}{2\pi m}$

### Worked Examples (fictional practice)

1. Electron q = 1.6×10⁻¹⁹ C, v = 10⁶ m/s, B = 0.5 T, θ = 90°. F? **Solution:** $F = 1.6\times10^{-19}\times10^6\times0.5 = 8\times10^{-14}$ N. Unit check: C·(m/s)·T = N ✓
2. Proton m = 1.67×10⁻²⁷ kg, v = 10⁶ m/s, B = 0.5 T. Radius? **Solution:** $r = 1.67\times10^{-27}\times10^6/(1.6\times10^{-19}\times0.5) \approx 0.021$ m ✓
3. Period of that proton? **Solution:** $T = 2\pi\times1.67\times10^{-27}/(1.6\times10^{-19}\times0.5) \approx 1.31\times10^{-7}$ s ✓

### Diagram (svg-spec)

```svg-spec
canvas: 600x340
elements:
  - uniform B symbols (crosses into page) in background
  - positive charge moving right, force arrow up, dashed circular path
  - labels v, F, r at centre of circle
  - note: electron force opposite
labels: "F = qvB", "r = mv/qB"
```

### Safe Practical Task
On paper, use Fleming's left-hand rule for three given v/B direction pairs (including one electron) and draw force directions; verify with a teacher. No apparatus needed.

### ⚠ Common Mistakes
- Saying magnetic force increases speed — it cannot do work.
- Forgetting to reverse force direction for negative charge.

### Try Yourself
1. q = 2×10⁻¹⁹ C, v = 10⁵ m/s, B = 1 T, θ = 90°: F? **Answer: 2×10⁻¹⁴ N.**
2. B doubled: radius? **Answer: halved.**

## Lesson 4: Force on a Conductor, Torque on a Coil and Galvanometer

### Objective
Calculate $F = BIL\sin\theta$, torque on coil, and explain moving-coil galvanometer.

### Key Words

| English | বাংলা |
|---|---|
| Current-carrying conductor | তড়িৎবাহী পরিবাহী |
| Torque | টর্ক / ঘূর্ণন বল |
| Galvanometer | গ্যালভানোমিটার |
| Radial field | রেডিয়াল ক্ষেত্র |
| Sensitivity | সংবেদনশীলতা |

### Explanation

A straight conductor of length L carrying current I in field B feels force $F = BIL\sin\theta$ (Fleming's left-hand rule). Two parallel wires attract if currents are in same direction, repel if opposite: force per unit length $F/L = \mu_0 I_1 I_2/(2\pi d)$.

A rectangular coil (N turns, area A) in field B experiences torque $\tau = NBIA\sin\phi$, where φ is angle between coil normal and B. In a moving-coil galvanometer, a radial field (concave pole pieces + soft iron core) keeps torque constant, so deflection θ ∝ I: $\theta = (NBA/k)I$, k being spring constant. Current sensitivity is deflection per unit current.

| Quantity | Formula |
|---|---|
| Force on wire | $F = BIL\sin\theta$ |
| Parallel wires | $F/L = \mu_0 I_1 I_2/(2\pi d)$ |
| Torque on coil | $\tau = NBIA\sin\phi$ |
| Galvanometer | $\theta \propto I$ |

**Bangla Tips:** একই দিকে কারেন্ট গেলে দুই তার পরস্পরকে টানে, বিপরীত দিকে গেলে ঠেলে। গ্যালভানোমিটারে বিক্ষেপ কারেন্টের সমানুপাতিক।

### Definition / Formula Box

> $F = BIL\sin\theta$, $\quad \tau = NBIA\sin\phi$, $\quad \theta = \dfrac{NBA}{k}I$

### Worked Examples (fictional practice)

1. B = 0.5 T, I = 2 A, L = 0.2 m, θ = 90°. F? **Solution:** $F = 0.5\times2\times0.2 = 0.2$ N ✓
2. Coil N = 100, B = 0.2 T, I = 0.5 A, A = 0.01 m², φ = 90°. Torque? **Solution:** $\tau = 100\times0.2\times0.5\times0.01 = 0.1$ N·m ✓
3. Parallel wires I₁ = I₂ = 10 A, d = 0.1 m. F/L? **Solution:** $F/L = 4\pi\times10^{-7}\times100/(2\pi\times0.1) = 2\times10^{-4}$ N/m, attractive ✓

### Diagram (svg-spec)

```svg-spec
canvas: 640x340
elements:
  - rectangular coil between concave N and S pole pieces, soft iron core centre
  - current arrows on coil sides, force arrows opposite forming couple
  - pointer and scale above
labels: "τ = NBIA", "deflection θ ∝ I"
```

### Safe Practical Task
Observe a school galvanometer deflect with a 1.5 V cell and large series resistor (teacher-supervised); reverse polarity and note deflection direction. Never connect directly across a cell.

### ⚠ Common Mistakes
- Using angle with coil plane instead of with normal in torque formula.
- Connecting galvanometer directly to a cell — it can burn out; always use series resistance.

### Try Yourself
1. B = 1 T, I = 3 A, L = 0.5 m, θ = 90°: F? **Answer: 1.5 N.**
2. N doubled in galvanometer: sensitivity? **Answer: doubled (ideally).**

## Lesson 5: Hall Effect and Conversion of Galvanometer

### Objective
Explain Hall voltage and convert galvanometer to ammeter/voltmeter.

### Key Words

| English | বাংলা |
|---|---|
| Hall effect | হল ক্রিয়া |
| Hall voltage | হল বিভব |
| Shunt | শান্ট |
| Ammeter | অ্যামিটার |
| Voltmeter | ভোল্টমিটার |

### Explanation

When a current-carrying strip is placed in a perpendicular magnetic field, charge carriers are pushed sideways, producing a transverse Hall voltage $V_H = \dfrac{IB}{net}$, where n is carrier density and t strip thickness. Its sign reveals whether carriers are positive or negative; it is used in sensors and measuring B.

To make an **ammeter** (range I) from galvanometer (full-scale $I_g$, resistance G), connect a low shunt S in parallel: $S = \dfrac{I_g G}{I - I_g}$. To make a **voltmeter** (range V), connect high resistance R in series: $R = \dfrac{V}{I_g} - G$. Ideal ammeter resistance is zero (connected in series); ideal voltmeter resistance is infinite (connected in parallel).

| Instrument | Connection | Extra resistance |
|---|---|---|
| Ammeter | shunt in parallel | $S = I_gG/(I-I_g)$, small |
| Voltmeter | resistor in series | $R = V/I_g - G$, large |

**Bangla Tips:** অ্যামিটারে শান্ট সমান্তরালে, ভোল্টমিটারে বড় রোধ শ্রেণিতে। অ্যামিটার সার্কিটে শ্রেণিতে, ভোল্টমিটার সমান্তরালে বসাতে হয়।

### Definition / Formula Box

> $V_H = \dfrac{IB}{net}$, $\quad S = \dfrac{I_g G}{I-I_g}$, $\quad R = \dfrac{V}{I_g} - G$

### Worked Examples (fictional practice)

1. Semiconductor strip: I = 0.1 A, B = 1 T, n = 10²² m⁻³, t = 10⁻³ m, e = 1.6×10⁻¹⁹ C. $V_H$? **Solution:** $V_H = 0.1/(10^{22}\times1.6\times10^{-19}\times10^{-3}) = 0.1/1.6 = 0.0625$ V ✓
2. Galvanometer $I_g$ = 1 mA, G = 100 Ω → ammeter range 1 A. Shunt? **Solution:** $S = 0.001\times100/(1-0.001) \approx 0.100$ Ω ✓
3. Same galvanometer → voltmeter range 10 V. Series R? **Solution:** $R = 10/0.001 - 100 = 9900$ Ω ✓

### Diagram (svg-spec)

```svg-spec
canvas: 640x340
elements:
  - left: flat strip, current along length, B downward (crosses), + and − charges on opposite edges, VH labelled
  - right top: galvanometer with shunt S in parallel labelled "ammeter"
  - right bottom: galvanometer with R in series labelled "voltmeter"
labels: "VH = IB/(net)"
```

### Safe Practical Task
On paper, design shunt and series values for a given fictional galvanometer for two ranges and verify with unit checks; discuss with teacher why ammeter must never be connected directly across a cell.

### ⚠ Common Mistakes
- Connecting ammeter in parallel (near short circuit) or voltmeter in series.
- Using $I$ instead of $(I - I_g)$ in shunt formula.

### Try Yourself
1. $I_g$ = 2 mA, G = 50 Ω, range 0.5 A: S? **Answer: ≈0.201 Ω.**
2. Hall voltage sign negative indicates carriers are? **Answer: electrons (negative).**

## Lesson 6: Magnetism — Dipole, Materials and Earth's Field

### Objective
Describe magnetic dipole moment, material types, hysteresis and Earth's magnetic elements.

### Key Words

| English | বাংলা |
|---|---|
| Magnetic dipole moment | চৌম্বক দ্বিমেরু ভ্রামক |
| Susceptibility | চৌম্বক গ্রাহিতা |
| Ferromagnetic | ফেরোচৌম্বক |
| Hysteresis | হিস্টেরেসিস |
| Angle of dip | বিনতি কোণ |

### Explanation

A current loop acts as a magnetic dipole with moment $m = NIA$ (unit A·m²), direction by right-hand rule. In field B it feels torque $\tau = mB\sin\phi$ and potential energy $U = -mB\cos\phi$.

Materials: **diamagnetic** (weakly repelled, susceptibility χ negative small), **paramagnetic** (weakly attracted, χ positive small), **ferromagnetic** (strongly attracted, domains align; iron, nickel, cobalt). Relation $B = \mu_0(1+\chi)H = \mu_0\mu_r H$. Ferromagnets show hysteresis: magnetisation lags the applied field; the loop area represents energy lost per cycle — soft iron (narrow loop) suits transformer cores, steel (wide loop) suits permanent magnets.

Earth's field at a place is described by declination (angle between geographic and magnetic meridian), dip/inclination (angle field makes with horizontal) and horizontal component.

| Type | χ | Behaviour |
|---|---|---|
| Diamagnetic | small negative | weakly repelled |
| Paramagnetic | small positive | weakly attracted |
| Ferromagnetic | large positive | strongly attracted, hysteresis |

**Bangla Tips:** লোহা ফেরোচৌম্বক — শক্তিশালীভাবে আকৃষ্ট হয়। ট্রান্সফরমার কোরে নরম লোহা, স্থায়ী চুম্বকে ইস্পাত ব্যবহার হয়।

### Definition / Formula Box

> $m = NIA$, $\quad \tau = mB\sin\phi$, $\quad U = -mB\cos\phi$, $\quad B = \mu_0\mu_r H$

### Worked Examples (fictional practice)

1. Coil N = 50, I = 2 A, A = 0.02 m². Dipole moment? **Solution:** $m = 50\times2\times0.02 = 2$ A·m² ✓
2. That dipole in B = 0.3 T, φ = 90°. Torque? **Solution:** $\tau = 2\times0.3\times1 = 0.6$ N·m ✓
3. Material $\mu_r$ = 500, H = 1000 A/m. B? **Solution:** $B = 4\pi\times10^{-7}\times500\times1000 \approx 0.628$ T ✓

### Diagram (svg-spec)

```svg-spec
canvas: 640x340
elements:
  - left: hysteresis loop B vs H with retentivity and coercivity marked
  - right: Earth circle, field lines, dip angle at surface point, compass needle tilted
labels: "loop area = energy loss/cycle", "dip δ", "declination"
```

### Safe Practical Task
Use a compass (away from iron objects) to find magnetic north in the classroom and compare with a map's north direction; discuss declination with teacher.

### ⚠ Common Mistakes
- Confusing dip with declination.
- Saying cutting a magnet separates north and south poles — each piece is a complete dipole.

### Try Yourself
1. m = 0.5 A·m², B = 0.4 T, φ = 90°: τ? **Answer: 0.2 N·m.**
2. Which material type has negative susceptibility? **Answer: diamagnetic.**

## Chapter Summary

Currents create magnetic fields described by Biot–Savart law; straight wire, loop, solenoid and toroid fields follow simple formulas with right-hand-rule directions. Moving charges feel Lorentz force perpendicular to velocity, giving circular or helical paths without speed change. Conductors feel $F=BIL\sin\theta$; coils feel torque $\tau=NBIA\sin\phi$, the basis of the galvanometer. Hall effect produces transverse voltage revealing carrier sign. Shunt and series resistances convert galvanometers to ammeters and voltmeters. Loops are magnetic dipoles; materials are dia-, para- or ferromagnetic with hysteresis; Earth's field is given by declination, dip and horizontal component.

## Revision Points

- Right-hand rule: thumb = current, fingers = B.
- $B_{\text{wire}}=\mu_0I/2\pi r$; $B_{\text{loop}}=\mu_0NI/2R$; $B_{\text{sol}}=\mu_0nI$.
- $F=qvB\sin\theta$; magnetic force does no work.
- $r=mv/qB$, $T=2\pi m/qB$ (independent of v).
- $F=BIL\sin\theta$; parallel currents attract if same direction.
- $\tau=NBIA\sin\phi$; galvanometer $\theta\propto I$.
- $V_H=IB/(net)$; shunt parallel, voltmeter resistor series.
- $m=NIA$; hysteresis loop area = energy loss per cycle.

## Key Terms

Magnetic flux density (চৌম্বক ফ্লাক্স ঘনত্ব), Biot–Savart law, Lorentz force (লরেঞ্জ বল), solenoid, toroid, galvanometer, Hall effect (হল ক্রিয়া), shunt (শান্ট), dipole moment, susceptibility, hysteresis, dip (বিনতি).

## Exam Tips

- Always state direction using a named rule (right-hand / Fleming's left-hand).
- Convert cm to m; distinguish N (total turns) from n (turns per metre).
- For electron, reverse force direction.
- In conversion problems, identify $I_g$ and G first.
- Draw field lines/crosses-dots clearly in diagrams.

## Practice / অনুশীলনী

1. I = 20 A, r = 0.04 m: B of wire? **Answer: 1×10⁻⁴ T.**
2. Loop N = 20, I = 3 A, R = 0.15 m: B centre? **Answer: 2.51×10⁻⁴ T.**
3. Solenoid n = 500/m, I = 4 A: B? **Answer: 2.51×10⁻³ T.**
4. q = 1.6×10⁻¹⁹ C, v = 2×10⁶ m/s, B = 0.25 T, θ = 90°: F? **Answer: 8×10⁻¹⁴ N.**
5. Electron radius: m = 9.1×10⁻³¹ kg, v = 10⁶ m/s, B = 0.01 T, q = 1.6×10⁻¹⁹ C. **Answer: r ≈ 5.7×10⁻⁴ m.**
6. B = 0.4 T, I = 5 A, L = 0.3 m, θ = 90°: F? **Answer: 0.6 N.**
7. Coil N = 200, B = 0.1 T, I = 0.2 A, A = 0.005 m², φ = 90°: τ? **Answer: 0.02 N·m.**
8. $I_g$ = 5 mA, G = 20 Ω, ammeter range 2 A: S? **Answer: ≈0.050 Ω.**
9. $I_g$ = 1 mA, G = 100 Ω, voltmeter range 5 V: R? **Answer: 4900 Ω.**
10. m = NIA with N = 10, I = 3 A, A = 0.01 m²: **Answer: 0.3 A·m².**

## MCQ

1. Unit of magnetic flux density is — a) tesla b) weber c) ampere d) henry **Answer: a.** B is measured in tesla.
2. Field around a straight current-carrying wire is — a) radial b) circular c) parallel to wire d) zero **Answer: b.** Field lines are concentric circles.
3. Biot–Savart law: dB is proportional to — a) r² b) 1/r c) sinθ/r² d) cosθ **Answer: c.** dB = (μ₀/4π) I dl sinθ/r².
4. B at centre of a loop increases if — a) radius increases b) current decreases c) turns decrease d) current increases **Answer: d.** B = μ₀NI/2R.
5. Inside a long solenoid, B is — a) nearly uniform b) zero c) radial d) inversely proportional to n **Answer: a.** B = μ₀nI throughout interior.
6. Lorentz force on a charge is maximum when θ between v and B is — a) 0° b) 90° c) 180° d) 45° **Answer: b.** F = qvB sinθ.
7. Magnetic force does no work because it is — a) very small b) along velocity c) perpendicular to velocity d) constant **Answer: c.** Perpendicular force changes direction only.
8. Radius of circular path r = mv/qB increases if — a) B increases b) q increases c) m decreases d) v increases **Answer: d.** r is proportional to v.
9. Period of revolution in magnetic field depends on — a) m/q and B b) speed c) radius d) kinetic energy **Answer: a.** T = 2πm/qB, independent of v.
10. Two parallel wires with currents in same direction — a) repel b) attract c) no force d) rotate **Answer: b.** Each lies in other's field giving attraction.
11. Torque on a coil is maximum when angle between normal and B is — a) 0° b) 180° c) 90° d) 45° **Answer: c.** τ = NBIA sinφ.
12. In a galvanometer, deflection is proportional to — a) voltage squared b) resistance c) power d) current **Answer: d.** Radial field makes θ ∝ I.
13. Hall voltage sign tells us — a) sign of charge carriers b) temperature c) resistance d) wire length **Answer: a.** Carriers accumulate on opposite sides by sign.
14. To convert galvanometer to ammeter, connect — a) high R in series b) low shunt in parallel c) capacitor in series d) nothing **Answer: b.** Shunt carries most current.
15. Hysteresis loop area represents — a) stored charge b) resistance c) energy lost per cycle d) inductance **Answer: c.** Area equals energy dissipated per unit volume per cycle.

## Short Questions

1. State right-hand rule for a straight wire. **Answer:** Thumb along current, curled fingers give direction of circular magnetic field lines.
2. Why is solenoid field uniform inside? **Answer:** Contributions from all turns add along axis inside and nearly cancel outside for a long solenoid.
3. Why does a charged particle's speed not change in magnetic field? **Answer:** Force is perpendicular to velocity, so it does no work and kinetic energy is constant.
4. Why is period independent of speed? **Answer:** Faster particle moves in larger circle; T = 2πr/v = 2πm/qB, v cancels.
5. Why does galvanometer use radial field? **Answer:** So torque stays NBIA regardless of deflection, making deflection proportional to current and scale uniform.
6. What does Hall effect measure? **Answer:** Carrier sign and density, and magnetic field strength in Hall sensors.
7. Why must ammeter have very low resistance? **Answer:** It is in series; high resistance would reduce the current it is meant to measure.
8. Distinguish dip and declination. **Answer:** Dip is angle of Earth's field below horizontal; declination is angle between geographic and magnetic meridian.

## Creative Questions

### Creative Question 1
A fictional long wire carries 20 A. A second parallel wire 0.05 m away carries 10 A in the same direction.
a) What is magnetic flux density? **Answer:** Force per unit current-length on a perpendicular conductor; unit tesla.
b) Find B due to first wire at second wire. **Answer:** B = μ₀I/2πr = 4π×10⁻⁷×20/(2π×0.05) = 8×10⁻⁵ T.
c) Find force per unit length on second wire and its direction. **Answer:** F/L = B I₂ = 8×10⁻⁵×10 = 8×10⁻⁴ N/m, towards first wire (attraction, same-direction currents).
d) If second current is reversed and doubled, analyse new force. **Answer:** Magnitude doubles to 1.6×10⁻³ N/m and direction reverses to repulsion, since F/L = μ₀I₁I₂/2πd with sign depending on relative direction.

### Creative Question 2
A fictional proton (m = 1.67×10⁻²⁷ kg, q = 1.6×10⁻¹⁹ C) enters B = 0.2 T perpendicularly at v = 4×10⁵ m/s.
a) State Lorentz force formula. **Answer:** F = qvB sinθ, perpendicular to v and B.
b) Find force magnitude. **Answer:** F = 1.6×10⁻¹⁹×4×10⁵×0.2 = 1.28×10⁻¹⁴ N.
c) Find radius and period. **Answer:** r = mv/qB = 1.67×10⁻²⁷×4×10⁵/(1.6×10⁻¹⁹×0.2) ≈ 0.021 m; T = 2πm/qB ≈ 3.28×10⁻⁷ s.
d) If speed is doubled, what happens to radius, period and kinetic energy? Explain. **Answer:** Radius doubles (≈0.042 m) since r ∝ v; period unchanged (independent of v); kinetic energy quadruples because KE = ½mv² — but this extra energy must come from an electric field, magnetic field alone cannot change KE.

### Creative Question 3
A fictional galvanometer has $I_g$ = 2 mA and G = 50 Ω. It is to be used as (i) 1 A ammeter, (ii) 10 V voltmeter.
a) What is current sensitivity? **Answer:** Deflection per unit current.
b) Find shunt for ammeter. **Answer:** S = I_gG/(I−I_g) = 0.002×50/(1−0.002) ≈ 0.100 Ω in parallel.
c) Find series resistance for voltmeter. **Answer:** R = V/I_g − G = 10/0.002 − 50 = 4950 Ω in series.
d) Analyse why the same galvanometer needs such different resistances in the two cases. **Answer:** As ammeter, most of 1 A must bypass the delicate coil, so a very low parallel shunt carries ~0.998 A at the coil's full-scale voltage 0.1 V. As voltmeter, total current must stay ≤2 mA at 10 V, requiring total 5000 Ω, so a large series resistor drops most voltage. The two designs protect the coil while extending range in opposite ways.
