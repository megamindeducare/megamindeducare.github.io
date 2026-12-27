# Class 11-12 Physics Second Paper (English Version) — Chapter 3: Current Electricity

## Editorial Note

আসসালামু আলাইকুম। This is an original English explanation with Bangla support, written for learning; it is not copied from any textbook. All numerical examples are **fictional practice** problems created for this chapter — the numbers are invented for calculation practice, not measured data.

**Safety (বিদ্যুৎ নিরাপত্তা):** Never touch or experiment with mains electricity. All practical tasks here use only low-voltage cells/batteries (for example 1.5–6 V) and must be done under a teacher's supervision (শিক্ষকের তত্ত্বাবধান). Do not open plugs, sockets or household wiring.

## Introduction

Current electricity (চল তড়িৎ) is the study of electric charges in motion through conductors. In this chapter we learn what current is, how resistance controls it, how to analyse complicated circuits with Kirchhoff's laws, how bridges and potentiometers measure resistance and emf accurately, and how electrical energy turns into heat.

## Learning Outcomes

After this chapter, you will be able to:

1. Define electric current and relate it to charge, time and drift velocity.
2. State and apply Ohm's law and draw V–I characteristics.
3. Explain resistivity and its dependence on length, area, material and temperature.
4. Combine resistors in series and parallel and find terminal voltage of a cell with internal resistance.
5. Apply Kirchhoff's current and voltage laws to multi-loop circuits.
6. Use the Wheatstone bridge and meter bridge to find an unknown resistance.
7. Use a potentiometer to compare emfs and measure internal resistance.
8. Calculate electrical power, Joule heating and energy in kilowatt-hours, with safety awareness.

## Lesson 1: Electric Current, Drift Velocity and Ohm's Law

### Objective
Define current, explain drift motion of electrons, and apply Ohm's law.

### Key Words

| English | বাংলা |
|---|---|
| Electric current | তড়িৎ প্রবাহ |
| Drift velocity | বিচলন বেগ / ড্রিফট বেগ |
| Potential difference | বিভব পার্থক্য |
| Resistance | রোধ |
| Ohmic conductor | ওহমীয় পরিবাহী |

### Explanation

Electric current is the rate of flow of charge: $I = Q/t$. Its unit is the ampere (A) = coulomb per second. By convention, current direction is the direction a positive charge would move; electrons in a metal drift in the opposite direction, very slowly (drift velocity $v_d$), because they collide repeatedly with atoms. The relation is $I = neAv_d$, where $n$ is the number of free electrons per unit volume, $e$ the electron charge and $A$ the cross-sectional area.

Ohm's law: at constant temperature, the current through a metallic conductor is proportional to the potential difference across it, $V = IR$. A straight V–I graph through the origin shows ohmic behaviour; devices like a diode or a hot filament lamp are non-ohmic.

| Quantity | Symbol | Unit | Meaning |
|---|---|---|---|
| Current | $I$ | ampere (A) | charge per second |
| Potential difference | $V$ | volt (V) | energy per coulomb |
| Resistance | $R$ | ohm (Ω) | opposition to current |
| Charge | $Q$ | coulomb (C) | $Q = It$ |

**Bangla Tips:** কারেন্ট মানে চার্জের প্রবাহের হার। ইলেকট্রন ধীরে চলে, কিন্তু তড়িৎ ক্ষেত্র প্রায় সঙ্গে সঙ্গে পুরো তারে ছড়িয়ে পড়ে — তাই সুইচ দিলেই বাতি জ্বলে।

### Definition / Formula Box

> $I = \dfrac{Q}{t}$, $\quad I = neAv_d$, $\quad V = IR$ (Ohm's law, constant temperature)

### Worked Examples (fictional practice)

1. A charge of 12 C passes a point in 4 s. Find the current. **Solution:** $I = 12/4 = 3$ A. Unit check: C/s = A ✓
2. A wire ($n = 10^{28}\,\text{m}^{-3}$, $A = 1\,\text{mm}^2 = 10^{-6}\,\text{m}^2$) carries 1.6 A. Find $v_d$ ($e = 1.6\times10^{-19}$ C). **Solution:** $v_d = I/(neA) = 1.6/(10^{28}\times1.6\times10^{-19}\times10^{-6}) = 10^{-3}$ m/s. Unit check: A/(m⁻³·C·m²) = m/s ✓
3. A 4 Ω resistor is connected across 12 V. Find the current. **Solution:** $I = V/R = 12/4 = 3$ A. Unit check: V/Ω = A ✓

### Diagram (svg-spec)

```svg-spec
canvas: 600x300
elements:
  - battery symbol at left (long/short parallel lines), labelled "cell"
  - rectangular wire loop, resistor zigzag on top labelled "R"
  - ammeter circle in series labelled "A"
  - arrows on wire showing conventional current direction (clockwise)
  - small dots inside wire moving opposite, labelled "electron drift"
labels: "I (conventional)", "e⁻ drift"
```

### Safe Practical Task
With a 1.5 V cell, a resistor and a multimeter (teacher-supervised, low voltage only), measure V and I for two different resistors and check $V/I$ is nearly constant for each.

### ⚠ Common Mistakes
- Thinking electrons travel at light speed — drift velocity is of order mm/s.
- Applying Ohm's law when temperature changes greatly (filament lamp).
- Mixing conventional current direction with electron flow direction.

### Try Yourself
1. 30 C flows in 10 s. Current? **Answer: 3 A.**
2. V = 9 V, I = 0.5 A. R? **Answer: 18 Ω.**

## Lesson 2: Resistance, Resistivity and Temperature

### Objective
Use $R = \rho L/A$ and explain how temperature changes resistance.

### Key Words

| English | বাংলা |
|---|---|
| Resistivity | আপেক্ষিক রোধ |
| Conductivity | পরিবাহিতা |
| Temperature coefficient | তাপমাত্রা সহগ |
| Superconductor | অতিপরিবাহী |
| Cross-sectional area | প্রস্থচ্ছেদের ক্ষেত্রফল |

### Explanation

Resistance depends on geometry and material: $R = \rho L/A$. Longer wire → more resistance; thicker wire → less. Resistivity $\rho$ (unit Ω·m) is a material property; conductivity $\sigma = 1/\rho$. For metals, resistance rises with temperature because atoms vibrate more and hinder electrons: $R_t = R_0(1 + \alpha \Delta t)$, where $\alpha$ is the temperature coefficient. For semiconductors, resistance falls with temperature. Some materials become superconductors (zero resistance) below a critical temperature.

| Change | Effect on R (metal) |
|---|---|
| Length doubled | R doubled |
| Area doubled | R halved |
| Temperature increased | R increased |
| Material with higher ρ | R increased |

**Bangla Tips:** তার লম্বা হলে রোধ বাড়ে, মোটা হলে কমে। ধাতু গরম হলে রোধ বাড়ে — এজন্যই বাল্বের ফিলামেন্ট গরম অবস্থায় বেশি রোধ দেখায়।

### Definition / Formula Box

> $R = \dfrac{\rho L}{A}$, $\quad \sigma = \dfrac{1}{\rho}$, $\quad R_t = R_0(1 + \alpha\Delta t)$

### Worked Examples (fictional practice)

1. A wire of $\rho = 1.7\times10^{-8}$ Ω·m, $L = 10$ m, $A = 10^{-6}$ m². Find R. **Solution:** $R = 1.7\times10^{-8}\times10/10^{-6} = 0.17$ Ω. Unit check: Ω·m × m/m² = Ω ✓
2. $R_0 = 10$ Ω at 20 °C, $\alpha = 0.004\,°\text{C}^{-1}$. Find R at 70 °C. **Solution:** $R = 10(1 + 0.004\times50) = 12$ Ω ✓
3. A wire of 5 Ω is stretched so length doubles and area halves. New R? **Solution:** factor $2/(1/2) = 4$, so $R = 20$ Ω ✓

### Diagram (svg-spec)

```svg-spec
canvas: 600x300
elements:
  - two cylinders: long thin wire labelled "long, thin: high R"
  - short thick wire labelled "short, thick: low R"
  - graph axes: R (y) vs temperature (x), rising straight line for metal
labels: "R = ρL/A", "metal: R rises with T"
```

### Safe Practical Task
Measure resistance of low-voltage circuit wires of two lengths with a multimeter (teacher-supervised) and compare the ratio with the length ratio.

### ⚠ Common Mistakes
- Using diameter instead of area, or forgetting mm² → m² conversion ($1\,\text{mm}^2 = 10^{-6}\,\text{m}^2$).
- Saying resistivity depends on length — it depends only on material and temperature.

### Try Yourself
1. ρ = 2×10⁻⁸ Ω·m, L = 5 m, A = 10⁻⁶ m². R? **Answer: 0.1 Ω.**
2. If area is tripled, R becomes? **Answer: one-third.**

## Lesson 3: Series–Parallel Circuits and Internal Resistance

### Objective
Combine resistors and analyse a real cell with internal resistance.

### Key Words

| English | বাংলা |
|---|---|
| Series connection | শ্রেণি সংযোগ |
| Parallel connection | সমান্তরাল সংযোগ |
| Electromotive force (emf) | তড়িচ্চালক বল |
| Internal resistance | অভ্যন্তরীণ রোধ |
| Terminal voltage | প্রান্তীয় বিভব |

### Explanation

In series, the same current flows through each resistor and voltages add: $R_s = R_1 + R_2 + \dots$ In parallel, voltage is the same across each branch and currents add: $1/R_p = 1/R_1 + 1/R_2 + \dots$; the equivalent resistance is always smaller than the smallest branch.

A real cell has emf $E$ and internal resistance $r$. With external resistance $R$, $I = E/(R+r)$ and terminal voltage $V = E - Ir = IR$. When no current flows, $V = E$.

| Connection | Same quantity | Equivalent R |
|---|---|---|
| Series | current | $R_1+R_2$ |
| Parallel | voltage | $R_1R_2/(R_1+R_2)$ (two resistors) |

**Bangla Tips:** শ্রেণিতে কারেন্ট একই, সমান্তরালে ভোল্টেজ একই। ব্যাটারির নিজের ভেতরের রোধের কারণে লোড দিলে প্রান্তীয় ভোল্টেজ emf-এর চেয়ে কম হয়।

### Definition / Formula Box

> $R_s = \sum R_i$, $\quad \dfrac{1}{R_p} = \sum \dfrac{1}{R_i}$, $\quad I = \dfrac{E}{R+r}$, $\quad V = E - Ir$

### Worked Examples (fictional practice)

1. 2 Ω, 3 Ω, 5 Ω in series across 20 V. Current? **Solution:** $R_s = 10$ Ω, $I = 20/10 = 2$ A ✓
2. 6 Ω and 3 Ω in parallel. Equivalent R? **Solution:** $R_p = (6\times3)/(6+3) = 2$ Ω ✓
3. Cell E = 6 V, r = 1 Ω, load R = 5 Ω. Find I and terminal voltage. **Solution:** $I = 6/(5+1) = 1$ A; $V = 6 - 1\times1 = 5$ V. Unit check: V/Ω = A ✓

### Diagram (svg-spec)

```svg-spec
canvas: 600x320
elements:
  - left: three resistors in a line labelled "series: same I"
  - right: two branch resistors between two rails labelled "parallel: same V"
  - cell symbol with dashed box labelled "E, r inside"
labels: "Rs = R1+R2+R3", "1/Rp = 1/R1+1/R2"
```

### Safe Practical Task
Using a 3 V battery pack and two resistors (teacher-supervised), measure voltage across each in series and verify the voltages add to the supply voltage.

### ⚠ Common Mistakes
- Adding parallel resistances directly.
- Using emf as terminal voltage when current is flowing.
- Forgetting that parallel equivalent is less than the smallest resistor.

### Try Yourself
1. 4 Ω and 4 Ω in parallel: **Answer: 2 Ω.**
2. E = 9 V, r = 1 Ω, R = 8 Ω: I = ? **Answer: 1 A; V = 8 V.**

## Lesson 4: Kirchhoff's Laws and the Wheatstone Bridge

### Objective
Apply Kirchhoff's laws and the bridge balance condition.

### Key Words

| English | বাংলা |
|---|---|
| Junction | সংযোগ বিন্দু / জাংশন |
| Loop | বদ্ধ পথ / লুপ |
| Kirchhoff's current law | কিরশফের কারেন্ট সূত্র |
| Kirchhoff's voltage law | কিরশফের ভোল্টেজ সূত্র |
| Wheatstone bridge | হুইটস্টোন ব্রিজ |

### Explanation

**Kirchhoff's current law (KCL):** at any junction, total current entering = total current leaving (charge conservation). **Kirchhoff's voltage law (KVL):** around any closed loop, the algebraic sum of potential changes is zero (energy conservation). Sign rule: going with the current through a resistor, potential drops ($-IR$); going from − to + through a cell, potential rises ($+E$).

The Wheatstone bridge has four arms P, Q, R, S with a galvanometer between the midpoints. At balance (no galvanometer current), $P/Q = R/S$. This gives an accurate way to find an unknown resistance without needing the supply voltage.

| Law | Statement | Conservation of |
|---|---|---|
| KCL | ΣI in = ΣI out at junction | charge |
| KVL | ΣΔV = 0 around loop | energy |
| Bridge balance | P/Q = R/S | — |

**Bangla Tips:** জাংশনে কারেন্ট হারায় না, লুপে ঘুরে এলে মোট বিভব পরিবর্তন শূন্য। ব্রিজ ব্যালান্স হলে গ্যালভানোমিটারে কারেন্ট শূন্য।

### Definition / Formula Box

> $\sum I_{\text{in}} = \sum I_{\text{out}}$, $\quad \sum \Delta V = 0$, $\quad \dfrac{P}{Q} = \dfrac{R}{S}$ (balance)

### Worked Examples (fictional practice)

1. Currents 3 A and 2 A enter a junction; one branch carries current out. Find it. **Solution:** $I = 3 + 2 = 5$ A (KCL) ✓
2. Loop: 12 V cell, 2 Ω and 4 Ω resistors in series. Find I using KVL. **Solution:** $12 - 2I - 4I = 0 \Rightarrow I = 2$ A ✓
3. Bridge: P = 10 Ω, Q = 20 Ω, R = 15 Ω. Find S at balance. **Solution:** $S = QR/P = 20\times15/10 = 30$ Ω. Unit check: Ω·Ω/Ω = Ω ✓

### Diagram (svg-spec)

```svg-spec
canvas: 600x340
elements:
  - diamond bridge: P top-left, Q top-right, R bottom-left, S bottom-right
  - galvanometer circle in middle horizontal branch labelled "G"
  - cell across vertical diagonal
  - junction dots labelled A, B, C, D
labels: "balance: P/Q = R/S", "Ig = 0"
```

### Safe Practical Task
On a low-voltage breadboard (teacher-supervised), build a junction of three branches and verify KCL with an ammeter moved between branches.

### ⚠ Common Mistakes
- Sign errors in KVL — fix a loop direction first and keep it.
- Writing bridge condition upside down; check which arms are ratio arms in your diagram.

### Try Yourself
1. 7 A enters a junction, 4 A leaves by one branch; other branch? **Answer: 3 A.**
2. P/Q = 1/2, R = 8 Ω; S at balance? **Answer: 16 Ω.**

## Lesson 5: Potentiometer and Meter Bridge

### Objective
Measure emf comparison and internal resistance with a potentiometer; find unknown resistance with a meter bridge.

### Key Words

| English | বাংলা |
|---|---|
| Potentiometer | পটেনশিওমিটার |
| Potential gradient | বিভব নতি |
| Balance point | নিস্পন্দ বিন্দু |
| Meter bridge | মিটার ব্রিজ |
| Null method | শূন্য-বিক্ষেপ পদ্ধতি |

### Explanation

A potentiometer is a long uniform wire carrying a steady current, so potential falls uniformly along it. The potential gradient $k$ is the fall of potential per unit length. A cell connected against the wire gives zero galvanometer deflection at balance length $l$, where $E = kl$. Comparing two cells: $E_1/E_2 = l_1/l_2$. Because no current is drawn from the cell at balance, the potentiometer measures true emf — better than a voltmeter.

Internal resistance: balance length $l_1$ with cell alone, $l_2$ with external resistance R across it; then $r = R(l_1-l_2)/l_2$.

A meter bridge is a practical Wheatstone bridge using a 1 m wire: $P/Q = l/(100-l)$ with lengths in cm.

| Measurement | Formula |
|---|---|
| emf | $E = kl$ |
| Compare emfs | $E_1/E_2 = l_1/l_2$ |
| Internal resistance | $r = R(l_1-l_2)/l_2$ |
| Meter bridge | $P/Q = l/(100-l)$ |

**Bangla Tips:** ব্যালান্স পয়েন্টে সেল থেকে কারেন্ট টানা হয় না, তাই আসল emf পাওয়া যায়। তার যত লম্বা, পরিমাপ তত নিখুঁত।

### Definition / Formula Box

> $k = \dfrac{V}{L}$, $\quad E = kl$, $\quad \dfrac{E_1}{E_2} = \dfrac{l_1}{l_2}$, $\quad r = R\,\dfrac{l_1-l_2}{l_2}$

### Worked Examples (fictional practice)

1. 2 V falls along a 4 m potentiometer wire. Balance length 1.2 m. Find E. **Solution:** $k = 2/4 = 0.5$ V/m; $E = 0.5\times1.2 = 0.6$ V ✓
2. $E_1 = 1.5$ V balances at 60 cm, another cell at 45 cm. Find $E_2$. **Solution:** $E_2 = 1.5\times45/60 = 1.125$ V ✓
3. $l_1 = 100$ cm, $l_2 = 80$ cm with R = 4 Ω. Find r. **Solution:** $r = 4(100-80)/80 = 1$ Ω ✓

### Diagram (svg-spec)

```svg-spec
canvas: 640x320
elements:
  - long horizontal wire AB with ruler marks, labelled "uniform wire"
  - driver cell and rheostat in series above
  - test cell E with galvanometer G to sliding jockey J on wire
  - mark balance length l from A to J
labels: "k = V/L", "E = kl at balance (Ig = 0)"
```

### Safe Practical Task
With a teacher-supervised low-voltage potentiometer setup, find the balance length for a 1.5 V cell twice and check repeatability; never use mains supply.

### ⚠ Common Mistakes
- Connecting the test cell with wrong polarity — then no balance point exists.
- Pressing and dragging the jockey, which damages the wire and changes its uniformity.

### Try Yourself
1. k = 0.02 V/cm, l = 75 cm. E? **Answer: 1.5 V.**
2. Meter bridge balance at 40 cm, known Q = 6 Ω in right gap, P in left: P/Q = 40/60, so P = ? **Answer: 4 Ω.**

## Lesson 6: Joule Heating, Electric Power and Energy

### Objective
Calculate heating effect, power and energy consumption safely.

### Key Words

| English | বাংলা |
|---|---|
| Joule heating | জুল তাপ / তাপীয় ক্রিয়া |
| Electric power | তড়িৎ ক্ষমতা |
| Kilowatt-hour | কিলোওয়াট-ঘণ্টা |
| Fuse | ফিউজ |
| Short circuit | শর্ট সার্কিট |

### Explanation

When current flows through a resistor, electrical energy becomes heat: $H = I^2Rt$ (Joule's law). Power $P = VI = I^2R = V^2/R$. Energy $W = Pt$; the commercial unit is the kilowatt-hour (kWh): $1\,\text{kWh} = 3.6\times10^6$ J. Heating is useful in heaters and filament lamps, but wasteful in transmission lines — hence high voltage, low current transmission. A fuse melts and breaks the circuit if current exceeds a safe value, protecting wiring. **Never** replace a fuse with thick wire, and never touch mains wiring.

| Formula | Use when |
|---|---|
| $P = VI$ | V and I known |
| $P = I^2R$ | I and R known |
| $P = V^2/R$ | V and R known |
| $H = I^2Rt$ | heat in time t |

**Bangla Tips:** কারেন্ট দ্বিগুণ হলে তাপ চারগুণ হয় ($I^2$ আছে বলে)। ফিউজ নিরাপত্তার জন্য — মোটা তার দিয়ে বদলানো বিপজ্জনক।

### Definition / Formula Box

> $H = I^2Rt$, $\quad P = VI = I^2R = \dfrac{V^2}{R}$, $\quad 1\ \text{kWh} = 3.6\times10^6\ \text{J}$

### Worked Examples (fictional practice)

1. I = 2 A through R = 5 Ω for 60 s. Heat? **Solution:** $H = 2^2\times5\times60 = 1200$ J. Unit check: A²·Ω·s = J ✓
2. A 12 V device draws 2 A. Power? **Solution:** $P = 12\times2 = 24$ W ✓
3. A 100 W lamp (fictional rating) runs 5 h. Energy? **Solution:** $W = 0.1\,\text{kW}\times5\,\text{h} = 0.5$ kWh $= 1.8\times10^6$ J ✓

### Diagram (svg-spec)

```svg-spec
canvas: 600x300
elements:
  - resistor coil glowing, wavy heat arrows upward labelled "heat H = I²Rt"
  - fuse symbol in series labelled "fuse melts if I too large"
  - bar showing energy: electrical in, heat out
labels: "P = VI", "1 kWh = 3.6×10⁶ J"
```

### Safe Practical Task
Calculate (on paper only) the energy used by three household appliances from their printed watt ratings for one hour. Do not open or touch any mains wiring.

### ⚠ Common Mistakes
- Using minutes instead of seconds in $H = I^2Rt$ for joules.
- Thinking heat is proportional to I instead of $I^2$.

### Try Yourself
1. I = 3 A, R = 2 Ω, t = 10 s: H? **Answer: 180 J.**
2. P = 60 W for 2 h: energy in kWh? **Answer: 0.12 kWh.**

## Chapter Summary

Current is charge flow per second; electrons drift slowly opposite to conventional current. Ohm's law $V=IR$ holds at constant temperature. Resistance $R=\rho L/A$ rises with temperature for metals. Series adds resistances, parallel adds reciprocals. Real cells have internal resistance, so terminal voltage is less than emf under load. Kirchhoff's laws express charge and energy conservation; the Wheatstone bridge balances when $P/Q=R/S$. The potentiometer measures true emf by a null method. Joule heating $H=I^2Rt$ and power $P=VI$ govern energy use, measured commercially in kWh, with fuses for safety.

## Revision Points

- $I=Q/t=neAv_d$; drift speed is tiny.
- $R=\rho L/A$; ρ depends on material and temperature only.
- Series: same I. Parallel: same V, $R_p$ smallest.
- $I=E/(R+r)$, $V=E-Ir$.
- KCL: charge conservation. KVL: energy conservation, mind signs.
- Bridge: $P/Q=R/S$ at balance, $I_g=0$.
- Potentiometer: $E=kl$, $E_1/E_2=l_1/l_2$, $r=R(l_1-l_2)/l_2$.
- $H=I^2Rt$, $P=VI$, $1\,\text{kWh}=3.6\times10^6$ J.

## Key Terms

Current (তড়িৎ প্রবাহ), drift velocity, resistivity (আপেক্ষিক রোধ), emf (তড়িচ্চালক বল), internal resistance (অভ্যন্তরীণ রোধ), junction, loop, potentiometer, potential gradient (বিভব নতি), Joule heating, fuse.

## Exam Tips

- Convert mm² to m² and cm to m before substituting.
- In KVL, draw current directions first; keep one loop direction.
- For bridge problems, redraw the diamond and label P, Q, R, S clearly.
- State unit checks in numerical answers; examiners reward clear steps.
- Remember: potentiometer measures emf, voltmeter measures terminal voltage (approximately).

## Practice / অনুশীলনী

1. 45 C in 15 s: current? **Answer: 3 A.**
2. V = 24 V, R = 8 Ω: I? **Answer: 3 A.**
3. ρ = 4×10⁻⁸ Ω·m, L = 2 m, A = 2×10⁻⁶ m²: R? **Answer: 0.04 Ω.**
4. 10 Ω and 15 Ω in parallel: **Answer: 6 Ω.**
5. E = 12 V, r = 2 Ω, R = 10 Ω: I and V? **Answer: 1 A, 10 V.**
6. Junction: 5 A and 1 A in, 2 A out one branch; other? **Answer: 4 A out.**
7. Bridge P = 5, Q = 10, R = 7 Ω: S? **Answer: 14 Ω.**
8. Potentiometer k = 0.01 V/cm, l = 120 cm: E? **Answer: 1.2 V.**
9. I = 0.5 A, R = 20 Ω, t = 100 s: H? **Answer: 500 J.**
10. 200 W for 3 h: kWh? **Answer: 0.6 kWh.**

## MCQ

1. Unit of electric current is — a) ampere b) volt c) ohm d) joule **Answer: a.** Current is charge per second, measured in ampere.
2. Drift velocity of electrons in a wire is typically of order — a) 3×10⁸ m/s b) mm/s c) km/s d) zero **Answer: b.** Electrons drift very slowly due to collisions.
3. Ohm's law holds when — a) temperature varies widely b) current is zero c) temperature is constant d) wire is superconducting **Answer: c.** V ∝ I only at constant temperature.
4. Resistance of a wire increases if — a) area increases b) length decreases c) it is made thicker d) length increases **Answer: d.** R = ρL/A.
5. Resistivity unit is — a) Ω·m b) Ω/m c) Ω·m² d) 1/Ω **Answer: a.** From ρ = RA/L.
6. 3 Ω and 6 Ω in parallel give — a) 9 Ω b) 2 Ω c) 4.5 Ω d) 18 Ω **Answer: b.** (3×6)/(3+6) = 2 Ω.
7. Terminal voltage of a cell under load is — a) greater than emf b) equal to emf always c) less than emf d) zero **Answer: c.** V = E − Ir.
8. KCL is based on conservation of — a) energy b) momentum c) mass d) charge **Answer: d.** Charge entering a junction equals charge leaving.
9. KVL is based on conservation of — a) energy b) charge c) momentum d) temperature **Answer: a.** Sum of potential changes around a loop is zero.
10. Wheatstone bridge balance condition is — a) P+Q = R+S b) P/Q = R/S c) PQ = RS d) P/R = S/Q **Answer: b.** At balance galvanometer current is zero.
11. A potentiometer measures emf accurately because at balance — a) current is maximum b) wire is short c) no current is drawn from the cell d) resistance is zero **Answer: c.** Null method, so no Ir drop.
12. Potential gradient unit is — a) V·m b) A/m c) Ω/m d) V/m **Answer: d.** Potential fall per unit length.
13. Joule heating is proportional to — a) I² b) I c) √I d) 1/I **Answer: a.** H = I²Rt.
14. 1 kWh equals — a) 1000 J b) 3.6×10⁶ J c) 3600 J d) 3.6×10³ J **Answer: b.** 1000 W × 3600 s.
15. A fuse protects a circuit by — a) increasing voltage b) storing charge c) melting when current is excessive d) reducing resistance **Answer: c.** It breaks the circuit on overcurrent.

## Short Questions

1. Why is conventional current opposite to electron flow? **Answer:** Convention was fixed before electrons were known; current is defined as flow of positive charge, electrons carry negative charge.
2. Why does a filament lamp not obey Ohm's law? **Answer:** Its temperature rises greatly with current, so resistance increases and V–I graph curves.
3. Why is parallel equivalent resistance smaller than each branch? **Answer:** Parallel branches give more paths for current, so total current for same voltage is larger.
4. Why does terminal voltage fall when a cell supplies current? **Answer:** Part of emf is dropped across internal resistance: V = E − Ir.
5. State the sign rule for KVL. **Answer:** With current through resistor: −IR; against: +IR; − to + through cell: +E; + to −: −E.
6. Why is potentiometer better than voltmeter for emf? **Answer:** At balance it draws no current from the cell, so it reads true emf.
7. Why is electricity transmitted at high voltage? **Answer:** For same power, current is smaller, so I²R heating loss in lines is much less.
8. What is the function of a fuse? **Answer:** It melts and disconnects the circuit if current exceeds a safe limit, preventing overheating and fire.

## Creative Questions

### Creative Question 1
A fictional lab circuit has a 12 V cell of internal resistance 1 Ω connected to 5 Ω and 6 Ω resistors in parallel.
a) What is emf? **Answer:** Energy supplied by cell per unit charge, here 12 V.
b) Find equivalent external resistance. **Answer:** (5×6)/(5+6) = 30/11 ≈ 2.73 Ω.
c) Find total current and terminal voltage. **Answer:** I = 12/(2.73+1) ≈ 3.22 A; V = IR ≈ 3.22×2.73 ≈ 8.78 V (check: E−Ir = 12−3.22 = 8.78 V ✓).
d) If the 6 Ω resistor is removed, how do current and brightness of a lamp in place of 5 Ω change? Explain. **Answer:** External R rises to 5 Ω, total current falls to 12/6 = 2 A, but all of it passes through the 5 Ω lamp (before: V/5 ≈ 1.76 A), so lamp current and power (I²R: 20 W vs ≈15.5 W) increase — lamp becomes brighter though total current decreases.

### Creative Question 2
In a fictional Wheatstone bridge, P = 20 Ω, Q = 40 Ω, R = 30 Ω, and S is unknown. Galvanometer shows zero at balance.
a) What is a null method? **Answer:** Measurement by adjusting until detector reads zero.
b) Find S. **Answer:** S = QR/P = 40×30/20 = 60 Ω.
c) If supply voltage is doubled, does balance change? Explain. **Answer:** No; balance condition P/Q = R/S is independent of supply voltage (currents double but midpoint potentials stay equal).
d) Analyse why bridge method is more accurate than using V/I with ordinary meters. **Answer:** It needs only resistance ratio and zero detection, not accurate V and I readings; meter calibration errors and internal resistances do not affect the balance point.

### Creative Question 3
A fictional potentiometer wire of length 10 m has 5 V across it. A cell balances at 3 m; with 2 Ω across the cell, balance shifts to 2.4 m.
a) Define potential gradient. **Answer:** Fall of potential per unit length of wire.
b) Find gradient and emf. **Answer:** k = 5/10 = 0.5 V/m; E = 0.5×3 = 1.5 V.
c) Find internal resistance. **Answer:** r = R(l₁−l₂)/l₂ = 2(3−2.4)/2.4 = 0.5 Ω.
d) Why does balance length decrease when external resistance is connected? Explain with calculation of terminal voltage. **Answer:** Cell now supplies current, terminal voltage V = E·R/(R+r) = 1.5×2/2.5 = 1.2 V < E, and potentiometer balances against V, so l = V/k = 1.2/0.5 = 2.4 m, shorter than 3 m.
