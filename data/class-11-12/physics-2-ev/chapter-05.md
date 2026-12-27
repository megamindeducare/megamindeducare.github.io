# Class 11-12 Physics Second Paper (English Version) — Chapter 5: Electromagnetic Induction and Alternating Current

## Editorial Note
আসসালামু আলাইকুম। This is original study material written for Megamind learners, with Bangla support. It is not copied from any textbook. All numerical examples are fictional practice. Safety: treat electricity with respect — never experiment with mains supply; use only low-voltage, teacher-supervised apparatus. For light, never look directly at the Sun or into a laser beam, and never point a laser at anyone's eyes.

## Introduction
Generators, transformers, chargers and the power grid all rest on one idea: a changing magnetic flux induces an emf. This chapter moves from Faraday's and Lenz's laws through inductance to AC circuits, resonance and transformers.

## Learning Outcomes
1. Define magnetic flux and apply Faraday's law.
2. Use Lenz's law to determine induced current direction.
3. Calculate motional emf and explain eddy currents.
4. Define self and mutual inductance and stored energy.
5. Convert between peak and rms AC values.
6. Calculate inductive and capacitive reactance.
7. Analyse series RLC impedance, phase, power and resonance.
8. Apply the transformer turns ratio and efficiency.

## Lesson 1: Magnetic Flux and Faraday's Law

### Objective
Define magnetic flux and calculate induced emf from the rate of change of flux.

### Key Words

| English | বাংলা |
|---|---|
| Magnetic flux | চৌম্বক ফ্লাক্স |
| Induced emf | আবিষ্ট তড়িচ্চালক বল |
| Coil | কুণ্ডলী |
| Weber | ওয়েবার (একক) |
| Rate of change | পরিবর্তনের হার |

### Explanation
A changing magnetic field through a coil induces an emf in it — this is electromagnetic induction, the principle behind generators and transformers. Magnetic flux measures how much magnetic field passes through an area. Faraday's law says the induced emf equals the rate of change of flux linkage (NΦ). Flux can change because B changes, the area changes, or the coil rotates (θ changes).

| Quantity / Idea | Meaning | Unit / Note |
|---|---|---|
| Φ = BA cosθ | flux through area A | weber (Wb) |
| ε = −N ΔΦ/Δt | Faraday's law (average) | volt (V) |
| NΦ | flux linkage | Wb-turn |

**Bangla Tips:** ফ্লাক্স মানে ক্ষেত্রের 'প্রবাহ' — ক্ষেত্র যত জোরে বদলায়, আবিষ্ট emf তত বেশি।

### Definition / Formula Box
> **Magnetic flux:** Φ = BA cosθ, where θ is the angle between B and the normal to the surface.
> **Faraday's law:** ε = −N dΦ/dt. The negative sign expresses Lenz's law.

### Worked Examples (fictional practice)

**Example 1.** B = 0.50 T passes perpendicularly through A = 0.040 m². Find Φ.

**Solution:** Φ = BA cos0° = 0.50 × 0.040 = **0.020 Wb**. Unit check: T·m² = Wb. ✓

**Example 2.** Flux through a 100-turn coil changes by 0.030 Wb in 0.10 s. Find |ε|.

**Solution:** |ε| = NΔΦ/Δt = 100 × 0.030/0.10 = **30 V**. Unit check: Wb/s = V. ✓

**Example 3.** A 50-turn coil of area 0.020 m² is perpendicular to B, which falls by 0.40 T in 0.20 s. Find |ε|.

**Solution:** ΔΦ = AΔB = 0.020 × 0.40 = 0.0080 Wb; |ε| = 50 × 0.0080/0.20 = **2.0 V**. ✓

### Diagram (svg-spec)

```svg-spec
canvas 640x360; draw rectangular coil (N turns) facing right; uniform B arrows passing through coil; label B, A, normal n, angle θ between B and n; caption 'Φ = BA cosθ'
```

### Safe Practical Task
With a teacher, move a bar magnet in and out of a coil connected to a centre-zero galvanometer (no mains). Observe deflection direction and speed effect; record observations in a table.

### ⚠ Common Mistakes
- Using θ from the surface instead of from the normal.
- Forgetting the number of turns N.
- Thinking a steady (unchanging) flux induces emf — it does not.

### Try Yourself
Flux through a 200-turn coil changes by 0.015 Wb in 0.050 s. Find |ε|. **Answer: 200 × 0.015/0.050 = 60 V.**

## Lesson 2: Lenz's Law and Motional EMF

### Objective
Use Lenz's law to find induced current direction and calculate motional emf.

### Key Words

| English | বাংলা |
|---|---|
| Lenz's law | লেঞ্জের সূত্র |
| Motional emf | গতিজনিত emf |
| Eddy current | ঘূর্ণি প্রবাহ |
| Oppose | বাধা দেওয়া |
| Conductor rod | পরিবাহী দণ্ড |

### Explanation
Lenz's law: the induced current flows so as to oppose the change that produces it — a direct consequence of energy conservation. A conductor of length l moving at speed v across a magnetic field B has emf ε = Blv between its ends (charges are pushed by the magnetic force). Eddy currents are circulating currents induced in bulk metal; they cause heating and braking, and are reduced by laminating cores.

| Quantity / Idea | Meaning | Unit / Note |
|---|---|---|
| ε = Blv | motional emf (B, l, v mutually perpendicular) | volt |
| Lenz direction | opposes change in flux | — |
| Eddy current | induced loop current in metal | ampere |

**Bangla Tips:** লেঞ্জের সূত্র মনে রাখো: 'পরিবর্তনকে বাধা দাও' — শক্তি সংরক্ষণেরই ফল।

### Definition / Formula Box
> **Lenz's law:** induced current opposes the change in flux producing it.
> **Motional emf:** ε = Blv (maximum when B, l, v are mutually perpendicular).

### Worked Examples (fictional practice)

**Example 1.** A rod l = 0.50 m moves at v = 3.0 m/s perpendicular to B = 0.40 T. Find ε.

**Solution:** ε = Blv = 0.40 × 0.50 × 3.0 = **0.60 V**. Unit check: T·m·m/s = V. ✓

**Example 2.** A rod l = 0.25 m moves at 4.0 m/s in B = 0.20 T, all perpendicular. Find ε.

**Solution:** ε = 0.20 × 0.25 × 4.0 = **0.20 V**. ✓

**Example 3.** North pole of a magnet approaches a coil. State the induced pole facing it and why.

**Solution:** The near face becomes a **north pole**, repelling the approaching magnet — opposing the increase in flux (Lenz's law). ✓

### Diagram (svg-spec)

```svg-spec
canvas 640x360; draw bar magnet moving right toward coil; arrow v; induced current arrow on coil; label induced N pole facing magnet; caption 'Lenz: oppose the change'
```

### Safe Practical Task
Drop (teacher-supervised) a small magnet through a copper tube and through a plastic tube of the same size; compare fall times qualitatively. Do not use strong magnets near electronics or cards.

### ⚠ Common Mistakes
- Saying induced current opposes the flux itself — it opposes the *change*.
- Using ε = Blv when motion is parallel to B (then ε = 0).
- Forgetting eddy-current heating in transformer cores.

### Try Yourself
l = 0.80 m, v = 2.5 m/s, B = 0.30 T, mutually perpendicular. Find ε. **Answer: 0.30 × 0.80 × 2.5 = 0.60 V.**

## Lesson 3: Self and Mutual Inductance

### Objective
Define inductance, calculate induced emf in inductors and energy stored in a magnetic field.

### Key Words

| English | বাংলা |
|---|---|
| Self-inductance | স্ব-আবেশ |
| Mutual inductance | পারস্পরিক আবেশ |
| Henry | হেনরি (একক) |
| Inductor | আবেশক |
| Stored energy | সঞ্চিত শক্তি |

### Explanation
A coil's own changing current changes its own flux, inducing a back emf — self-inductance L. Two nearby coils share flux: a changing current in one induces emf in the other — mutual inductance M, the basis of the transformer. An inductor stores energy in its magnetic field, U = ½LI², and resists changes in current.

| Quantity / Idea | Meaning | Unit / Note |
|---|---|---|
| L = NΦ/I | self-inductance | henry (H) |
| ε = −L dI/dt | self-induced emf | volt |
| U = ½LI² | stored energy | joule |
| ε₂ = −M dI₁/dt | mutual emf | volt |

**Bangla Tips:** আবেশক (inductor) তড়িৎপ্রবাহের হঠাৎ পরিবর্তনকে বাধা দেয় — যেন প্রবাহের 'জড়তা'।

### Definition / Formula Box
> **Self-inductance:** L = NΦ/I; ε = −L ΔI/Δt; U = ½LI².
> **Mutual inductance:** ε₂ = −M ΔI₁/Δt.

### Worked Examples (fictional practice)

**Example 1.** A coil of 500 turns carries I = 2.0 A with flux 0.0020 Wb per turn. Find L.

**Solution:** L = NΦ/I = 500 × 0.0020/2.0 = **0.50 H**. Unit check: Wb/A = H. ✓

**Example 2.** Current in L = 0.50 H changes by 2.0 A in 0.10 s. Find |ε|.

**Solution:** |ε| = LΔI/Δt = 0.50 × 2.0/0.10 = **10 V**. ✓

**Example 3.** Find energy stored in L = 0.20 H carrying I = 3.0 A.

**Solution:** U = ½LI² = 0.5 × 0.20 × 9.0 = **0.90 J**. Unit check: H·A² = J. ✓

### Diagram (svg-spec)

```svg-spec
canvas 640x360; draw two coils side by side on a common core outline; label coil 1 (I1 changing), coil 2 (ε2); flux lines through core; caption 'Mutual inductance'
```

### Safe Practical Task
Simulation or teacher demo only: observe a low-voltage DC circuit with a coil and lamp when switched off (brief glow). Never interrupt circuits carrying large currents yourself.

### ⚠ Common Mistakes
- Confusing L (henry) with length l.
- Dropping the square in U = ½LI².
- Thinking inductance depends on current — for an air-core coil it depends on geometry and turns.

### Try Yourself
M = 0.30 H and dI₁/dt = 5.0 A/s. Find |ε₂|. **Answer: 0.30 × 5.0 = 1.5 V.**

## Lesson 4: Alternating Current: RMS Values and Reactance

### Objective
Describe AC generation, rms values, and inductive/capacitive reactance.

### Key Words

| English | বাংলা |
|---|---|
| Alternating current | পর্যায়বৃত্ত তড়িৎপ্রবাহ |
| RMS value | বর্গমূল-গড়-বর্গ মান |
| Reactance | প্রতিঘাত |
| Frequency | কম্পাঙ্ক |
| Peak value | শীর্ষ মান |

### Explanation
A coil rotating in a magnetic field generates sinusoidal emf ε = ε₀ sin ωt. The rms value is the DC value giving the same heating: V_rms = V₀/√2. In AC circuits an inductor offers reactance X_L = ωL (voltage leads current by 90°) and a capacitor X_C = 1/(ωC) (current leads voltage by 90°). A pure resistor has voltage and current in phase.

| Quantity / Idea | Meaning | Unit / Note |
|---|---|---|
| V_rms = V₀/√2 | rms voltage | volt |
| X_L = ωL = 2πfL | inductive reactance | ohm |
| X_C = 1/(ωC) | capacitive reactance | ohm |
| ω = 2πf | angular frequency | rad/s |

**Bangla Tips:** বাসার 220 V হলো rms মান — শীর্ষ মান প্রায় 311 V!

### Definition / Formula Box
> **RMS:** V_rms = V₀/√2, I_rms = I₀/√2.
> **Reactance:** X_L = 2πfL; X_C = 1/(2πfC).

### Worked Examples (fictional practice)

**Example 1.** AC supply V_rms = 220 V. Find peak voltage V₀.

**Solution:** V₀ = √2 × 220 = **311 V** (approx.). ✓

**Example 2.** f = 50 Hz, L = 0.10 H. Find X_L.

**Solution:** X_L = 2πfL = 2π × 50 × 0.10 = **31 Ω** (31.4 Ω). Unit check: Hz·H = Ω. ✓

**Example 3.** f = 50 Hz, C = 100 μF. Find X_C.

**Solution:** X_C = 1/(2π × 50 × 100×10⁻⁶) = **32 Ω** (31.8 Ω). ✓

### Diagram (svg-spec)

```svg-spec
canvas 640x360; draw sine wave V vs t; mark V0 peak, Vrms level dashed; period T labelled; caption 'AC: V = V0 sin ωt'
```

### Safe Practical Task
Use an oscilloscope simulation to change f, L, C and observe reactance trends. Do not connect home-made circuits to mains.

### ⚠ Common Mistakes
- Treating 220 V as peak value.
- Using f instead of ω = 2πf in reactance.
- Forgetting μF → ×10⁻⁶ F conversion.

### Try Yourself
V₀ = 282 V. Find V_rms. **Answer: 282/√2 ≈ 200 V.**

## Lesson 5: AC Circuits: Impedance, Phase and Resonance

### Objective
Analyse series RLC circuits: impedance, phase, power and resonance.

### Key Words

| English | বাংলা |
|---|---|
| Impedance | প্রতিবন্ধকতা |
| Phase difference | দশা পার্থক্য |
| Resonance | অনুনাদ |
| Power factor | ক্ষমতা গুণক |
| Average power | গড় ক্ষমতা |

### Explanation
In a series RLC circuit, impedance Z = √[R² + (X_L − X_C)²] and tanφ = (X_L − X_C)/R. Average power P = V_rms I_rms cosφ, dissipated only in the resistor. At resonance X_L = X_C, Z is minimum (= R), current is maximum and in phase with voltage; f₀ = 1/(2π√(LC)). Resonance is used in radio tuning.

| Quantity / Idea | Meaning | Unit / Note |
|---|---|---|
| Z = √[R²+(X_L−X_C)²] | impedance | ohm |
| cosφ = R/Z | power factor | — |
| P = V_rms I_rms cosφ | average power | watt |
| f₀ = 1/(2π√LC) | resonant frequency | hertz |

**Bangla Tips:** অনুনাদে X_L = X_C, তাই Z সবচেয়ে কম আর প্রবাহ সবচেয়ে বেশি।

### Definition / Formula Box
> **Impedance:** Z = √[R² + (X_L − X_C)²]; I_rms = V_rms/Z.
> **Resonance:** X_L = X_C ⇒ f₀ = 1/(2π√(LC)).

### Worked Examples (fictional practice)

**Example 1.** R = 30 Ω, X_L = 40 Ω, X_C = 0. Find Z and cosφ.

**Solution:** Z = √(30²+40²) = **50 Ω**; cosφ = R/Z = 30/50 = **0.60**. ✓

**Example 2.** The circuit above has V_rms = 100 V. Find I_rms and average power.

**Solution:** I = 100/50 = **2.0 A**; P = VIcosφ = 100 × 2.0 × 0.60 = **120 W** (= I²R = 4 × 30 ✓).

**Example 3.** L = 0.10 H, C = 10 μF. Find resonant frequency.

**Solution:** f₀ = 1/(2π√(0.10 × 10×10⁻⁶)) = 1/(2π × 10⁻³) ≈ **159 Hz**. ✓

### Diagram (svg-spec)

```svg-spec
canvas 640x360; draw phasor diagram: VR horizontal, VL up, VC down, resultant V at angle φ; label R, XL−XC, Z triangle; caption 'Impedance triangle'
```

### Safe Practical Task
Use a circuit simulator: sweep frequency in a series RLC circuit and plot current; locate the resonance peak. Record f₀ and compare with theory.

### ⚠ Common Mistakes
- Adding R, X_L, X_C arithmetically instead of phasor (square-root) addition.
- Using P = VI without cosφ.
- Thinking resonance means infinite current — R limits it.

### Try Yourself
R = 60 Ω, X_L = 100 Ω, X_C = 20 Ω. Find Z. **Answer: √(60²+80²) = 100 Ω.**

## Lesson 6: Transformer and AC Power Transmission

### Objective
Explain transformer action, turns ratio, efficiency and why AC is used for transmission.

### Key Words

| English | বাংলা |
|---|---|
| Transformer | ট্রান্সফরমার |
| Primary coil | প্রাথমিক কুণ্ডলী |
| Secondary coil | গৌণ কুণ্ডলী |
| Step-up | ভোল্টেজ বৃদ্ধিকারী |
| Efficiency | দক্ষতা |

### Explanation
A transformer uses mutual induction: alternating flux in a laminated soft-iron core links primary and secondary coils, so V_s/V_p = N_s/N_p. It works only with AC. Step-up transformers raise voltage for long-distance transmission, reducing current and I²R losses; step-down transformers lower it for safe home use. Losses include copper (I²R), eddy currents, hysteresis and flux leakage.

| Quantity / Idea | Meaning | Unit / Note |
|---|---|---|
| V_s/V_p = N_s/N_p | turns ratio | — |
| η = P_out/P_in × 100% | efficiency | % |
| P_loss = I²R | line loss | watt |

**Bangla Tips:** ট্রান্সফরমার শুধু AC-তে কাজ করে — DC-তে ফ্লাক্স বদলায় না, তাই আবেশ হয় না।

### Definition / Formula Box
> **Transformer:** V_s/V_p = N_s/N_p = I_p/I_s (ideal).
> **Efficiency:** η = (P_out/P_in) × 100%.

### Worked Examples (fictional practice)

**Example 1.** N_p = 1000, N_s = 200, V_p = 220 V. Find V_s.

**Solution:** V_s = 220 × 200/1000 = **44 V** (step-down). ✓

**Example 2.** Ideal transformer: V_p = 220 V, I_p = 2.0 A, V_s = 44 V. Find I_s.

**Solution:** P = 220 × 2.0 = 440 W; I_s = 440/44 = **10 A**. ✓

**Example 3.** Input power 1000 W, output 900 W. Find efficiency.

**Solution:** η = 900/1000 × 100% = **90%**. ✓

### Diagram (svg-spec)

```svg-spec
canvas 640x360; draw laminated rectangular core; primary coil left labelled Np, Vp (AC); secondary right Ns, Vs; flux arrows in core; caption 'Vs/Vp = Ns/Np'
```

### Safe Practical Task
Observe (do not open) a phone charger / adapter label: note input and output ratings and discuss step-down action. Never open mains devices.

### ⚠ Common Mistakes
- Applying transformer ratio to DC supply.
- Inverting the turns ratio.
- Forgetting that stepping voltage up steps current down (ideal).

### Try Yourself
N_p = 500, N_s = 2000, V_p = 110 V. Find V_s. **Answer: 110 × 2000/500 = 440 V.**

## Chapter Summary
Changing flux induces emf (Faraday), opposing the change (Lenz). Inductance resists current change and stores ½LI². AC is described by rms values; X_L = ωL, X_C = 1/(ωC); series impedance combines phasorially, resonance occurs at X_L = X_C, and transformers change AC voltage by the turns ratio for efficient transmission.

## Revision Points
- Φ = BA cosθ; θ from the normal.
- ε = −N dΦ/dt; steady flux gives no emf.
- ε_motional = Blv.
- L = NΦ/I; U = ½LI².
- V_rms = V₀/√2.
- Z = √[R²+(X_L−X_C)²]; cosφ = R/Z.
- f₀ = 1/(2π√LC).
- V_s/V_p = N_s/N_p; AC only.

## Key Terms

| English | বাংলা |
|---|---|
| Electromagnetic induction | তড়িৎচুম্বকীয় আবেশ |
| Magnetic flux | চৌম্বক ফ্লাক্স |
| Lenz's law | লেঞ্জের সূত্র |
| Inductance | আবেশাঙ্ক |
| Reactance | প্রতিঘাত |
| Impedance | প্রতিবন্ধকতা |
| Resonance | অনুনাদ |
| Transformer | ট্রান্সফরমার |
| RMS value | rms মান |
| Eddy current | ঘূর্ণি প্রবাহ |

## Exam Tips
- Always state whether a voltage is peak or rms.
- Convert μF and mH before substituting.
- Draw the impedance triangle for phase questions.
- Check units: Wb/s = V, H·A² = J.

## Practice / অনুশীলনী
1. B = 0.30 T, A = 0.050 m², θ = 0°. Find Φ. **Answer: 0.015 Wb**
2. N = 100, ΔΦ = 0.020 Wb in 0.040 s. Find |ε|. **Answer: 50 V**
3. l = 0.40 m, v = 5.0 m/s, B = 0.50 T perpendicular. Find ε. **Answer: 1.0 V**
4. L = 0.40 H, ΔI = 3.0 A in 0.20 s. Find |ε|. **Answer: 6.0 V**
5. L = 0.50 H, I = 2.0 A. Stored energy? **Answer: 1.0 J**
6. V₀ = 141 V. Find V_rms. **Answer: ≈100 V**
7. f = 50 Hz, L = 0.20 H. Find X_L. **Answer: ≈63 Ω**
8. R = 40 Ω, X_L − X_C = 30 Ω. Find Z. **Answer: 50 Ω**
9. L = 0.25 H, C = 4.0 μF. Find f₀. **Answer: ≈159 Hz**
10. N_p = 2000, N_s = 100, V_p = 220 V. Find V_s. **Answer: 11 V**

## MCQ
1. Unit of magnetic flux is — a) weber b) tesla c) henry d) volt **Answer: a.** Φ = BA, unit weber.
2. Induced emf in a coil depends on — a) flux only b) rate of change of flux c) resistance only d) coil colour **Answer: b.** Faraday: ε = −N dΦ/dt.
3. Lenz's law is a consequence of conservation of — a) charge b) mass c) energy d) momentum **Answer: c.** Opposing change prevents energy creation.
4. Motional emf ε = Blv is maximum when B, l, v are — a) parallel b) at 45° c) in one plane d) mutually perpendicular **Answer: d.** Magnetic force on charges is then along the rod.
5. Unit of inductance is — a) henry b) weber c) tesla d) ohm **Answer: a.** L = NΦ/I, unit henry.
6. Energy stored in an inductor is — a) LI b) ½LI² c) LI² d) ½L²I **Answer: b.** U = ½LI².
7. For V_rms = 220 V, peak voltage is about — a) 220 V b) 156 V c) 311 V d) 440 V **Answer: c.** V₀ = √2 × 220 ≈ 311 V.
8. Inductive reactance X_L increases when — a) f decreases b) L decreases c) C increases d) f increases **Answer: d.** X_L = 2πfL.
9. In a pure capacitor, current — a) leads voltage by 90° b) lags by 90° c) is in phase d) is zero **Answer: a.** Capacitor current leads.
10. At series resonance, impedance is — a) maximum b) minimum (= R) c) zero always d) infinite **Answer: b.** X_L = X_C so Z = R.
11. Power factor cosφ equals — a) Z/R b) X/R c) R/Z d) V/I **Answer: c.** cosφ = R/Z.
12. A transformer works on the principle of — a) self-induction only b) electrostatics c) heating d) mutual induction **Answer: d.** Changing flux links both coils.
13. Transformer cannot work with steady DC because — a) flux does not change b) voltage is low c) core saturates always d) wires heat **Answer: a.** No dΦ/dt, no induced emf.
14. Step-up transformer increases — a) current b) voltage c) power (ideal) d) frequency **Answer: b.** V rises, I falls, P ideal constant.
15. Eddy current loss in cores is reduced by — a) thicker core b) copper core c) laminated core d) no core **Answer: c.** Laminations break eddy paths.

## Short Questions
1. **State Faraday's law.** Induced emf equals the rate of change of flux linkage: ε = −N dΦ/dt.
2. **Why does Lenz's law have a negative sign?** It shows induced emf opposes the change in flux, conserving energy.
3. **What is eddy current? How is it reduced?** Circulating induced current in bulk metal; reduced by laminated cores.
4. **Define rms value.** The DC value producing the same heating in a resistor; V_rms = V₀/√2.
5. **Why does a capacitor block steady DC but pass AC?** Once charged, DC stops; AC repeatedly charges/discharges it, X_C = 1/(ωC).
6. **What happens at series resonance?** X_L = X_C, Z = R minimum, current maximum and in phase with voltage.
7. **Why transmit power at high voltage?** For fixed power, higher V means lower I, so I²R line loss falls greatly.
8. **Name two transformer losses.** Copper (I²R) loss and eddy-current/hysteresis core losses (any two).

## Creative Questions

**Creative 1.** A 200-turn coil of area 0.010 m² is perpendicular to B. B falls from 0.60 T to 0.20 T in 0.10 s. The coil resistance is 4.0 Ω.
- **(a) What is magnetic flux?** Product of perpendicular B and area, Φ = BA cosθ, unit weber.
- **(b) Why is there no emf if B is steady?** Faraday's law needs changing flux; dΦ/dt = 0 gives ε = 0.
- **(c) Calculate induced emf.** ΔΦ = 0.010 × 0.40 = 0.0040 Wb; ε = 200 × 0.0040/0.10 = 8.0 V.
- **(d) Find induced current and discuss direction.** I = ε/R = 8.0/4.0 = 2.0 A. Direction opposes the decrease in flux, i.e. it tries to maintain the original flux (Lenz).

**Creative 2.** Series circuit: R = 30 Ω, X_L = 70 Ω, X_C = 30 Ω, V_rms = 100 V.
- **(a) Define impedance.** Total opposition to AC, Z = √[R²+(X_L−X_C)²], unit ohm.
- **(b) Why is average power dissipated only in R?** Ideal L and C store and return energy; only R converts it to heat.
- **(c) Calculate Z and I_rms.** Z = √(30²+40²) = 50 Ω; I = 100/50 = 2.0 A.
- **(d) Calculate average power and phase nature.** cosφ = 30/50 = 0.60; P = 100 × 2.0 × 0.60 = 120 W. X_L > X_C so circuit is inductive; voltage leads current, tanφ = 40/30, φ ≈ 53°.

**Creative 3.** An ideal transformer has N_p = 1000, N_s = 250, V_p = 220 V, I_p = 1.0 A.
- **(a) What is a step-down transformer?** One with N_s < N_p, giving V_s < V_p.
- **(b) Why must the input be AC?** Only changing flux induces emf in the secondary.
- **(c) Find V_s and I_s.** V_s = 220 × 250/1000 = 55 V; P = 220 W so I_s = 220/55 = 4.0 A.
- **(d) If efficiency is 90% with same input, find output power and one loss cause.** P_out = 0.90 × 220 = 198 W. Losses: copper I²R, eddy currents, hysteresis, flux leakage (any one explained).
