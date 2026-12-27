# Class 11-12 Physics Second Paper (English Version) — Chapter 1: Thermodynamics

## Editorial Note

আসসালামু আলাইকুম। This chapter is original teaching material written in English with Bangla support for Class 11-12 Physics Second Paper (English Version), Science. It is not copied from any textbook. All numerical examples are fictional practice problems created for learning; they are not measurements, statistics, or claims about any real engine, laboratory, or person. Formulas and laws are standard physics, but this note is unverified against any board syllabus edition — learners should cross-check topic order and notation with their teacher and current syllabus.

**Safety note — heat safety:** Never heat a sealed container, never touch hot metal or steam with bare hands, keep flammable materials away from flames, and do practical work only with teacher supervision, heat-resistant gloves, and eye protection. Do not try to build a heat engine or pressure vessel at home.

**Sign convention used throughout this chapter:** Heat supplied *to* the system is positive (+Q). Work done *by* the system (expansion) is positive (+W). Work done *on* the system (compression) is negative. The first law is written as **ΔU = Q − W**. Some books write ΔU = Q + W with W meaning work done on the system; the physics is the same, only the sign definition of W differs. Always state your convention in an exam answer.

## Introduction

Thermodynamics is the study of heat, temperature, work, and energy conversion. A gas in a cylinder, steam in a turbine, a refrigerator in a kitchen, and even a living cell all exchange heat and work with their surroundings. This chapter builds four big ideas in order: what temperature means and how we measure it (zeroth law), how energy is conserved when heat and work flow (first law), why heat cannot be converted completely into work and why processes have a preferred direction (second law), and how entropy measures that direction. The Carnot cycle gives the highest possible efficiency for any heat engine working between two temperatures, so it is the benchmark against which every real engine is judged.

## Learning Outcomes

After studying this chapter, learners will be able to:

1. Distinguish heat, temperature, and internal energy, and convert between Celsius and kelvin scales correctly.
2. State and apply the zeroth law of thermodynamics to explain thermal equilibrium and thermometers.
3. Apply the first law ΔU = Q − W with a clearly stated sign convention to gases and other systems.
4. Describe isothermal, adiabatic, isobaric, and isochoric processes and calculate work from a pressure–volume (P–V) diagram.
5. Explain how a heat engine works and calculate its efficiency from heat input and heat rejected.
6. Calculate Carnot efficiency and refrigerator / heat-pump coefficient of performance (COP) using absolute temperatures.
7. State the second law in Kelvin–Planck and Clausius forms and explain why a 100% efficient engine is impossible.
8. Define entropy change for reversible processes and explain why the entropy of an isolated system never decreases.

## Lesson 1: Temperature, Heat and the Zeroth Law

### Objective
To define temperature and heat separately, use absolute temperature correctly, and explain thermal equilibrium through the zeroth law.

### Key Words

| English | বাংলা অর্থ |
|---|---|
| Temperature | তাপমাত্রা |
| Heat | তাপ |
| Thermal equilibrium | তাপীয় সাম্য |
| Absolute zero | পরম শূন্য তাপমাত্রা |
| Kelvin scale | কেলভিন স্কেল |

### Explanation

Temperature tells us how hot or cold a body is; heat is energy transferred because of a temperature difference. A cup of boiling water and a large tank of warm water may hold very different amounts of thermal energy even though the cup is at a higher temperature. Temperature is an intensive property (it does not depend on mass); internal energy is extensive (it grows with mass).

The SI unit of temperature is the kelvin (K). Conversion: **T(K) = t(°C) + 273.15**. In HSC-level problems 273 is often used instead of 273.15; either is acceptable if stated. A temperature *difference* of 1 K equals a difference of 1 °C, so ΔT has the same numerical value on both scales. Absolute zero, 0 K = −273.15 °C, is the lowest possible temperature; it cannot be reached by any finite process.

The **zeroth law** states: if body A is in thermal equilibrium with body C, and body B is also in thermal equilibrium with C, then A and B are in thermal equilibrium with each other. This sounds obvious, but it is what makes thermometers possible: the thermometer (C) reaches equilibrium with each body in turn, and equal thermometer readings guarantee equal temperatures.

| Quantity | Symbol | SI unit | Depends on mass? |
|---|---|---|---|
| Temperature | T | kelvin (K) | No |
| Heat transferred | Q | joule (J) | Yes, generally |
| Specific heat capacity | c | J kg⁻¹ K⁻¹ | No (material property) |
| Heat capacity | C = mc | J K⁻¹ | Yes |

Heat needed to raise mass m by ΔT without phase change: **Q = mcΔT**. During a phase change at constant temperature, **Q = mL**, where L is the specific latent heat (J kg⁻¹).

**Bangla Tips:** তাপমাত্রা আর তাপ এক জিনিস নয় — তাপমাত্রা হলো "কতটা গরম", তাপ হলো স্থানান্তরিত শক্তি। সব thermodynamic হিসাবের আগে °C কে K-তে বদলে নাও, বিশেষ করে Carnot ও entropy-র ক্ষেত্রে।

### Definition / Formula Box

> **Zeroth law:** Two bodies each in thermal equilibrium with a third body are in thermal equilibrium with each other.
> **T(K) = t(°C) + 273.15**; **Q = mcΔT**; **Q = mL** (phase change).
> Unit check: kg × J kg⁻¹ K⁻¹ × K = J. ✓

### Worked Examples (fictional practice)

**Example 1.** Convert 27 °C and −23 °C to kelvin. *Solution:* T = 27 + 273 = 300 K. T = −23 + 273 = 250 K. (Using 273; with 273.15 the values are 300.15 K and 250.15 K.) Unit: kelvin, written without a degree sign. ✓

**Example 2.** Fictional practice: how much heat raises 0.50 kg of water (c = 4200 J kg⁻¹ K⁻¹) by 20 K? *Solution:* Q = mcΔT = 0.50 × 4200 × 20 = 42,000 J = 42 kJ. Unit check: kg × J kg⁻¹ K⁻¹ × K = J. ✓

**Example 3.** Fictional practice: a metal block of mass 2.0 kg absorbs 9,200 J and warms by 10 K. Find its specific heat capacity. *Solution:* c = Q/(mΔT) = 9200/(2.0 × 10) = 460 J kg⁻¹ K⁻¹. Unit check: J/(kg·K) = J kg⁻¹ K⁻¹. ✓

### Diagram (svg-spec)

```svg-spec
Canvas 640x360, white background. Left: two rounded rectangles labelled "Body A" and "Body B" with a thermometer icon between them labelled "C (thermometer)".
Arrows from A to C and B to C labelled "thermal equilibrium". Below, a horizontal temperature scale from 0 K (-273.15 °C) to 373 K (100 °C) with marks at 273 K (0 °C) and 300 K (27 °C).
Title: "Zeroth law and absolute temperature". Symbolic shapes only, no human faces.
```

### Safe Practical Task
With teacher supervision, measure the temperature of warm (not boiling) water with two different thermometers and confirm they agree after waiting for equilibrium. Record readings every 30 seconds until stable. Do not use boiling water or steam.

### ⚠ Common Mistakes
- Writing "300 °K" — kelvin takes no degree sign.
- Using Celsius in Carnot or gas-law formulas that need absolute temperature.
- Saying a body "contains heat" — a body contains internal energy; heat is energy in transfer.

### Try Yourself
1. Convert 100 °C to kelvin. **Answer: 373 K (373.15 K exactly).**
2. Fictional practice: heat needed to warm 1.0 kg of water by 5 K (c = 4200 J kg⁻¹ K⁻¹)? **Answer: Q = 1.0 × 4200 × 5 = 21,000 J = 21 kJ.**

## Lesson 2: Internal Energy and the First Law

### Objective
To define internal energy and apply the first law ΔU = Q − W with correct signs.

### Key Words

| English | বাংলা অর্থ |
|---|---|
| Internal energy | অভ্যন্তরীণ শক্তি |
| System | ব্যবস্থা / সিস্টেম |
| Surroundings | পরিবেশ / পারিপার্শ্বিক |
| Work done by gas | গ্যাস দ্বারা কৃতকার্য |
| State function | অবস্থা অপেক্ষক |

### Explanation

The **internal energy** U of a system is the total microscopic kinetic and potential energy of its molecules. For an ideal gas, molecules have no intermolecular potential energy, so U depends only on temperature: heating an ideal gas at constant volume raises U in direct proportion to ΔT, **ΔU = nCᵥΔT**, where n is amount in moles and Cᵥ is molar heat capacity at constant volume.

The **first law** is conservation of energy applied to heat and work:

**ΔU = Q − W**

where Q is heat supplied to the system and W is work done by the system. U is a state function: ΔU depends only on initial and final states. Q and W are not state functions; they depend on the path taken.

| Situation | Sign of Q | Sign of W | Effect on ΔU |
|---|---|---|---|
| Gas heated, expands | + | + | ΔU = Q − W |
| Gas compressed, no heat flow | 0 | − (work on gas) | ΔU = +\|W\|, gas warms |
| Gas expands, no heat flow | 0 | + | ΔU = −W, gas cools |
| Rigid container heated | + | 0 | ΔU = Q |

For an ideal gas, **Cₚ − Cᵥ = R** (molar heat capacities, R = 8.314 J mol⁻¹ K⁻¹), and γ = Cₚ/Cᵥ. For a monatomic ideal gas Cᵥ = (3/2)R, Cₚ = (5/2)R, γ = 5/3 ≈ 1.67. For a diatomic gas at room temperature Cᵥ ≈ (5/2)R, γ ≈ 1.40.

**Bangla Tips:** Sign convention প্রথম লাইনে লিখে দাও: "W = গ্যাস দ্বারা কৃতকার্য, তাই ΔU = Q − W"। পরীক্ষক তাহলে sign নিয়ে বিভ্রান্ত হবেন না।

### Definition / Formula Box

> **First law:** ΔU = Q − W (Q into system +, W by system +).
> Ideal gas: ΔU = nCᵥΔT; Cₚ − Cᵥ = R; γ = Cₚ/Cᵥ.
> Unit check: all terms in joules. ✓

### Worked Examples (fictional practice)

**Example 1.** Fictional practice: a gas absorbs 500 J of heat and does 200 J of work expanding. Find ΔU. *Solution:* ΔU = Q − W = 500 − 200 = +300 J. Internal energy increases by 300 J. ✓

**Example 2.** Fictional practice: 150 J of work is done *on* a gas while it loses 50 J of heat. Find ΔU. *Solution:* W (by gas) = −150 J, Q = −50 J. ΔU = Q − W = −50 − (−150) = +100 J. ✓

**Example 3.** Fictional practice: 2.0 mol of monatomic ideal gas warms by 30 K at constant volume. Find ΔU and Q. *Solution:* Cᵥ = (3/2)R = 12.47 J mol⁻¹ K⁻¹. ΔU = nCᵥΔT = 2.0 × 12.47 × 30 ≈ 748 J. At constant volume W = 0, so Q = ΔU ≈ 748 J. Unit: mol × J mol⁻¹ K⁻¹ × K = J. ✓

### Diagram (svg-spec)

```svg-spec
Canvas 640x360, white background. Centre: cylinder with movable piston labelled "gas system (U)".
Arrow into cylinder labelled "Q in (+)", arrow from piston outward labelled "W by gas (+)".
Equation box below: "ΔU = Q − W". Symbolic shapes only, no human faces.
```

### Safe Practical Task
Rub your palms together briskly for 20 seconds and note the warming. Explain in two lines where the extra internal energy came from (work done against friction). No equipment or heating needed.

### ⚠ Common Mistakes
- Mixing the two sign conventions in one problem.
- Thinking ΔU depends on path — it depends only on end states (for ideal gas, only on ΔT).
- Forgetting that work done *on* the gas is negative W in this convention.

### Try Yourself
1. Fictional practice: Q = +400 J, W = +400 J. Find ΔU. **Answer: ΔU = 0; temperature of an ideal gas is unchanged.**
2. Fictional practice: a gas loses 120 J heat at constant volume. Find ΔU. **Answer: W = 0, ΔU = Q = −120 J.**

## Lesson 3: Thermodynamic Processes and P–V Diagrams

### Objective
To describe the four standard processes, compute work as area under a P–V curve, and use adiabatic relations.

### Key Words

| English | বাংলা অর্থ |
|---|---|
| Isothermal | সমতাপীয় |
| Adiabatic | রুদ্ধতাপীয় |
| Isobaric | সমচাপীয় |
| Isochoric | সমআয়তনিক |
| Reversible process | প্রত্যাবর্তনযোগ্য প্রক্রিয়া |

### Explanation

Work done by a gas changing volume is **W = ∫P dV**, the area under the P–V curve. Expansion (dV > 0) gives positive W; compression gives negative W. In a cycle, net work equals the area enclosed by the loop: clockwise loop → net work done by the system; anticlockwise → net work done on it.

| Process | Constant | Work W (by gas) | First-law result |
|---|---|---|---|
| Isochoric | V | 0 | ΔU = Q |
| Isobaric | P | PΔV | Q = ΔU + PΔV = nCₚΔT |
| Isothermal (ideal gas) | T | nRT ln(V₂/V₁) | ΔU = 0, so Q = W |
| Adiabatic | Q = 0 | −ΔU = nCᵥ(T₁ − T₂) | ΔU = −W |

For a reversible adiabatic change of an ideal gas: **PV^γ = constant**, **TV^(γ−1) = constant**, **TP^((1−γ)/γ) = constant**.

**Bangla Tips:** P–V graph-এ বক্ররেখার নিচের ক্ষেত্রফলই কাজ। ঘড়ির কাঁটার দিকে (clockwise) চক্র হলে গ্যাস কাজ করে; উল্টো দিকে হলে গ্যাসের ওপর কাজ হয়।

### Definition / Formula Box

> W = ∫P dV (area under P–V curve). Isothermal: W = nRT ln(V₂/V₁). Adiabatic: PV^γ = const, TV^(γ−1) = const.
> Unit check: Pa × m³ = (N m⁻²)(m³) = N m = J. ✓

### Worked Examples (fictional practice)

**Example 1.** Fictional practice: gas at constant pressure 2.0 × 10⁵ Pa expands from 0.002 m³ to 0.005 m³. Find W. *Solution:* ΔV = 0.003 m³. W = PΔV = 2.0 × 10⁵ × 0.003 = 600 J. ✓

**Example 2.** Fictional practice: 1.0 mol ideal gas expands isothermally at 300 K to double its volume. Find W and Q. *Solution:* W = nRT ln 2 = 1.0 × 8.314 × 300 × 0.693 ≈ 1729 J. ΔU = 0, so Q = W ≈ 1729 J absorbed. ✓

**Example 3.** Fictional practice: a diatomic gas (γ = 1.40) at 300 K expands adiabatically to twice its volume. Find final temperature. *Solution:* T₂ = T₁(V₁/V₂)^(γ−1) = 300 × (1/2)^0.40 ≈ 300 × 0.758 ≈ 227 K. The gas cools because it does work from its own internal energy. ✓

### Diagram (svg-spec)

```svg-spec
Canvas 640x420, white background. Axes: P vertical, V horizontal.
Four curves from one start point: horizontal line (isobaric), vertical line (isochoric), hyperbola (isothermal), steeper curve (adiabatic), each labelled.
Shade area under isothermal curve labelled "W = area". Symbolic graph only, no human faces.
```

### Safe Practical Task
Slowly compress air in a sealed plastic syringe (no needle) and then compress it quickly; compare the slight warming felt. Explain using adiabatic vs near-isothermal ideas. Never use glass syringes or heat the syringe.

### ⚠ Common Mistakes
- Using log₁₀ instead of natural log ln in isothermal work.
- Thinking adiabatic means constant temperature — it means no heat transfer; temperature usually changes.
- Forgetting that isothermal ΔU = 0 applies to an ideal gas.

### Try Yourself
1. Fictional practice: isobaric compression at 1.0 × 10⁵ Pa, volume falls by 0.001 m³. Find W. **Answer: W = PΔV = 1.0 × 10⁵ × (−0.001) = −100 J (100 J done on gas).**
2. In an adiabatic expansion, does temperature rise or fall? **Answer: Falls, because ΔU = −W < 0.**


## Lesson 4: Heat Engines and the Carnot Cycle

### Objective
To calculate heat-engine efficiency and apply the Carnot limit with absolute temperatures.

### Key Words

| English | বাংলা অর্থ |
|---|---|
| Heat engine | তাপ ইঞ্জিন |
| Efficiency | দক্ষতা |
| Hot reservoir | উষ্ণ আধার |
| Cold reservoir | শীতল আধার |
| Carnot cycle | কার্নো চক্র |

### Explanation

A heat engine works in a cycle: it absorbs heat Q₁ from a hot reservoir, does work W, and rejects heat Q₂ to a cold reservoir. Over a full cycle ΔU = 0, so by the first law **W = Q₁ − Q₂**. Efficiency is the fraction of input heat converted to work:

**η = W/Q₁ = 1 − Q₂/Q₁**

The **Carnot cycle** — two isothermal and two adiabatic reversible steps — is the most efficient possible cycle between two reservoirs. Its efficiency depends only on absolute temperatures:

**η_Carnot = 1 − T₂/T₁**

No engine between the same reservoirs can beat this; real engines fall short because of friction, turbulence, and irreversible heat flow across finite temperature differences.

| Engine (fictional practice values) | T₁ (K) | T₂ (K) | η_Carnot |
|---|---|---|---|
| A | 600 | 300 | 1 − 300/600 = 0.50 (50%) |
| B | 400 | 300 | 1 − 300/400 = 0.25 (25%) |
| C | 900 | 300 | 1 − 300/900 ≈ 0.67 (67%) |

**Bangla Tips:** Carnot দক্ষতায় সবসময় Kelvin ব্যবহার করো। T₂ যত কম আর T₁ যত বেশি, দক্ষতা তত বেশি — কিন্তু 100% কখনোই নয়, কারণ T₂ = 0 K অসম্ভব।

### Definition / Formula Box

> η = W/Q₁ = 1 − Q₂/Q₁; η_Carnot = 1 − T₂/T₁ (T in kelvin). W = Q₁ − Q₂ per cycle.
> Unit check: η is dimensionless; express as fraction or %. ✓

### Worked Examples (fictional practice)

**Example 1.** Fictional practice: an engine absorbs 1000 J per cycle and rejects 600 J. Find W and η. *Solution:* W = 1000 − 600 = 400 J. η = 400/1000 = 0.40 = 40%. ✓

**Example 2.** Fictional practice: Carnot engine between 600 K and 300 K absorbs 1000 J. Find η, W, Q₂. *Solution:* η = 1 − 300/600 = 0.50. W = 0.50 × 1000 = 500 J. Q₂ = Q₁ − W = 500 J. ✓

**Example 3.** Fictional practice: a Carnot engine has η = 40% with cold reservoir at 300 K. Find T₁. *Solution:* 0.40 = 1 − 300/T₁ → 300/T₁ = 0.60 → T₁ = 500 K (= 227 °C). ✓

### Diagram (svg-spec)

```svg-spec
Canvas 640x420, white background. Top box "Hot reservoir T1", bottom box "Cold reservoir T2", centre circle "Engine".
Arrow T1->engine labelled Q1, arrow engine->T2 labelled Q2, arrow engine->right labelled W.
Side panel: P-V loop with two isotherms and two adiabats labelled "Carnot cycle". Symbolic shapes only, no human faces.
```

### Safe Practical Task
Observe (do not dismantle) a teacher-demonstrated model steam engine or a video of one, and list where energy is wasted (exhaust heat, friction, sound). Never build or pressurise a boiler yourself.

### ⚠ Common Mistakes
- Putting Celsius temperatures into η = 1 − T₂/T₁.
- Claiming efficiency above the Carnot value — impossible; recheck arithmetic.
- Confusing Q₂/Q₁ with T₂/T₁ for a non-Carnot (irreversible) engine; equality holds only for Carnot.

### Try Yourself
1. Fictional practice: Carnot engine between 500 K and 250 K. Efficiency? **Answer: η = 1 − 250/500 = 0.50 = 50%.**
2. Fictional practice: engine η = 30%, Q₁ = 2000 J. Find W. **Answer: W = 0.30 × 2000 = 600 J.**

## Lesson 5: The Second Law, Refrigerators and Heat Pumps

### Objective
To state the second law in two forms and calculate COP for refrigerators and heat pumps.

### Key Words

| English | বাংলা অর্থ |
|---|---|
| Second law | দ্বিতীয় সূত্র |
| Refrigerator | হিমায়ক / ফ্রিজ |
| Heat pump | তাপ পাম্প |
| Coefficient of performance | কর্মদক্ষতা সহগ (COP) |
| Irreversible | অপ্রত্যাবর্তনযোগ্য |

### Explanation

The first law allows energy conversion but does not say which direction is possible. The **second law** does:

- **Kelvin–Planck statement:** No cyclic engine can convert heat from a single reservoir completely into work; some heat must be rejected to a colder reservoir.
- **Clausius statement:** Heat cannot flow by itself from a cold body to a hot body; external work is required.

A refrigerator runs the engine cycle backwards: work W is supplied, heat Q₂ is removed from the cold space, and Q₁ = Q₂ + W is rejected to the warm room. Its performance is measured by

**COP_refrigerator = Q₂/W**, and for a heat pump delivering heat to a room, **COP_heat pump = Q₁/W = COP_refrigerator + 1**.

For a reversible (Carnot) refrigerator, COP = T₂/(T₁ − T₂). COP can exceed 1 — it is not an efficiency; it compares heat moved with work supplied.

| Device | Desired effect | COP definition | Can exceed 1? |
|---|---|---|---|
| Heat engine | Work out | η = W/Q₁ | No (η < 1) |
| Refrigerator | Heat removed Q₂ | Q₂/W | Yes |
| Heat pump | Heat delivered Q₁ | Q₁/W | Yes |

**Bangla Tips:** ফ্রিজের COP 1-এর বেশি হতে পারে, এতে ভয় পাওয়ার কিছু নেই — COP দক্ষতা নয়, "কাজের তুলনায় কত তাপ সরানো হলো" তার হিসাব।

### Definition / Formula Box

> Q₁ = Q₂ + W. COP_ref = Q₂/W; COP_hp = Q₁/W. Reversible: COP_ref = T₂/(T₁ − T₂) (kelvin).
> Unit check: COP dimensionless. ✓

### Worked Examples (fictional practice)

**Example 1.** Fictional practice: a refrigerator removes 900 J from its cold space using 300 J of work. Find COP and heat rejected. *Solution:* COP = 900/300 = 3.0. Q₁ = 900 + 300 = 1200 J rejected to the room. ✓

**Example 2.** Fictional practice: reversible refrigerator between 270 K (inside) and 300 K (room). Find COP. *Solution:* COP = T₂/(T₁ − T₂) = 270/(300 − 270) = 270/30 = 9.0. This is the theoretical maximum; a real fridge achieves less. ✓

**Example 3.** Fictional practice: a heat pump with COP 4.0 uses 500 J of work. How much heat is delivered indoors, and how much is extracted from outside air? *Solution:* Q₁ = COP × W = 4.0 × 500 = 2000 J delivered. Q₂ = Q₁ − W = 1500 J extracted from outside. ✓

### Diagram (svg-spec)

```svg-spec
Canvas 640x420, white background. Bottom box "Cold space T2", top box "Warm room T1", centre circle "Refrigerator".
Arrow cold->device labelled Q2, arrow device->warm labelled Q1 = Q2 + W, arrow into device labelled "Work W in".
Note box: "Heat does not flow cold to hot by itself". Symbolic shapes only, no human faces.
```

### Safe Practical Task
Feel the warm coils or back panel of a running refrigerator (touch only the outer casing, briefly) and explain why the kitchen receives more heat than the fridge interior loses. Do not open panels or touch wiring.

### ⚠ Common Mistakes
- Saying COP > 1 violates energy conservation — it does not; Q₁ = Q₂ + W still holds.
- Using Celsius in COP = T₂/(T₁ − T₂): the numerator must be kelvin (the difference is the same in K or °C).
- Forgetting that a fridge left open in a sealed room warms the room overall.

### Try Yourself
1. Fictional practice: COP_ref = 2.5, W = 200 J. Find Q₂. **Answer: Q₂ = 2.5 × 200 = 500 J.**
2. State the Clausius statement in one line. **Answer: Heat cannot flow spontaneously from a cold body to a hot body without external work.**

## Lesson 6: Entropy and Irreversibility

### Objective
To define entropy change, calculate it for simple reversible processes, and explain the entropy principle.

### Key Words

| English | বাংলা অর্থ |
|---|---|
| Entropy | এনট্রপি |
| Disorder | বিশৃঙ্খলা |
| Spontaneous process | স্বতঃস্ফূর্ত প্রক্রিয়া |
| Isolated system | বিচ্ছিন্ন ব্যবস্থা |
| Reversible heat | প্রত্যাবর্তনযোগ্য তাপ |

### Explanation

**Entropy** S is a state function measuring the dispersal of energy / number of microscopic arrangements. For a reversible change, the entropy change is

**ΔS = ∫(dQ_rev / T)**

For heat Q transferred reversibly at constant temperature, **ΔS = Q_rev/T**. For an ideal gas, ΔS = nCᵥ ln(T₂/T₁) + nR ln(V₂/V₁).

The **entropy principle** (second law in entropy form): the total entropy of an isolated system never decreases. ΔS_total = 0 for a reversible process and ΔS_total > 0 for any irreversible (real) process. This is why heat flows hot → cold, gases expand into vacuum, and friction always wastes work as heat: each increases total entropy.

| Process | ΔS of system | ΔS of surroundings | ΔS total |
|---|---|---|---|
| Reversible cycle | 0 (returns to start) | 0 | 0 |
| Heat Q: hot T₁ → cold T₂ | −Q/T₁ (hot body) | +Q/T₂ (cold body) | Q(1/T₂ − 1/T₁) > 0 |
| Free expansion of ideal gas | nR ln(V₂/V₁) > 0 | 0 | > 0 |
| Melting ice at 273 K | +mL/T | −mL/T (if reversible) | ≈ 0 reversible; > 0 in practice |

Note: the entropy of a *non-isolated* system can decrease (e.g., water freezing, a fridge interior) provided surroundings gain at least as much.

**Bangla Tips:** Entropy মানে শুধু "বিশৃঙ্খলা" মুখস্থ করো না — হিসাবের সূত্র ΔS = Q_rev/T মনে রাখো, আর মনে রাখো বিচ্ছিন্ন ব্যবস্থায় মোট entropy কখনো কমে না।

### Definition / Formula Box

> ΔS = Q_rev/T (constant T). Ideal gas: ΔS = nCᵥ ln(T₂/T₁) + nR ln(V₂/V₁). Isolated system: ΔS_total ≥ 0.
> Unit check: J/K. ✓

### Worked Examples (fictional practice)

**Example 1.** Fictional practice: 600 J of heat is absorbed reversibly at 300 K. Find ΔS. *Solution:* ΔS = Q/T = 600/300 = 2.0 J K⁻¹. ✓

**Example 2.** Fictional practice: 1.0 mol ideal gas expands isothermally and reversibly to double volume at 300 K. Find ΔS of gas. *Solution:* ΔS = nR ln(V₂/V₁) = 1.0 × 8.314 × ln 2 ≈ 5.76 J K⁻¹. The surroundings lose Q = W ≈ 1729 J at 300 K, ΔS_surr = −1729/300 ≈ −5.76 J K⁻¹, so total ΔS = 0 as expected for reversible. ✓

**Example 3.** Fictional practice: 1.0 kg of ice melts reversibly at 273 K; specific latent heat of fusion L = 3.34 × 10⁵ J kg⁻¹. Find ΔS of the ice/water. *Solution:* Q = mL = 3.34 × 10⁵ J. ΔS = Q/T = 334000/273 ≈ 1223 J K⁻¹ ≈ 1.22 kJ K⁻¹. ✓

### Diagram (svg-spec)

```svg-spec
Canvas 640x360, white background. Left box "Hot body T1" arrow labelled Q to right box "Cold body T2".
Below: "ΔS_total = Q(1/T2 − 1/T1) > 0". Small panel: gas molecules spreading from half a box to full box labelled "free expansion, ΔS > 0" (dots only).
Symbolic shapes only, no human faces.
```

### Safe Practical Task
Drop a few ice cubes into warm water in a cup and observe melting and temperature equalisation. Explain in terms of entropy why the reverse (water spontaneously separating into ice + hotter water) never happens. Use warm, not boiling, water.

### ⚠ Common Mistakes
- Using Celsius temperature in ΔS = Q/T.
- Saying entropy of any system can never decrease — only the total for an isolated system (system + surroundings).
- Using actual irreversible heat in ΔS = Q/T; the formula needs the reversible path between the same states.

### Try Yourself
1. Fictional practice: 900 J rejected reversibly at 300 K. Find ΔS of the system. **Answer: ΔS = −900/300 = −3.0 J K⁻¹.**
2. Why is free expansion irreversible? **Answer: Total entropy increases (ΔS = nR ln(V₂/V₁) > 0) with no work or heat to reverse it spontaneously.**

## Chapter Summary

Thermodynamics links heat, work, and internal energy. The zeroth law defines temperature and thermal equilibrium. The first law, ΔU = Q − W (W = work done by system), is energy conservation; work is the area under a P–V curve, with standard results for isochoric, isobaric, isothermal, and adiabatic processes. Heat engines convert part of Q₁ into work and must reject Q₂; the Carnot efficiency η = 1 − T₂/T₁ is the absolute limit. The second law (Kelvin–Planck and Clausius forms) forbids 100% conversion and spontaneous cold-to-hot heat flow; refrigerators and heat pumps are judged by COP. Entropy change ΔS = Q_rev/T quantifies irreversibility: total entropy of an isolated system never decreases.

## Revision Points

- T(K) = t(°C) + 273.15; ΔT same in K and °C; kelvin has no degree sign.
- Sign convention: Q into system +, W by system +, ΔU = Q − W. State it in every answer.
- Ideal gas: ΔU = nCᵥΔT, Cₚ − Cᵥ = R, γ = Cₚ/Cᵥ.
- W = ∫P dV = area under P–V curve; cycle net W = enclosed area (clockwise positive).
- Isothermal: W = nRT ln(V₂/V₁), ΔU = 0. Adiabatic: PV^γ = const, TV^(γ−1) = const, Q = 0.
- Engine: η = W/Q₁ = 1 − Q₂/Q₁; Carnot η = 1 − T₂/T₁ (kelvin only).
- Fridge COP = Q₂/W; heat pump COP = Q₁/W = COP_ref + 1; reversible COP_ref = T₂/(T₁ − T₂).
- Entropy: ΔS = Q_rev/T; isolated system ΔS_total ≥ 0.

## Key Terms

- **Thermal equilibrium:** State where no net heat flows between bodies in contact; equal temperatures.
- **Internal energy (U):** Total microscopic kinetic + potential energy of molecules; state function.
- **Adiabatic process:** Change with no heat transfer (Q = 0); temperature generally changes.
- **Carnot cycle:** Reversible cycle of two isotherms and two adiabats; maximum possible efficiency.
- **COP:** Coefficient of performance; desired heat effect divided by work input for fridge/heat pump.
- **Entropy (S):** State function, ΔS = ∫dQ_rev/T, unit J K⁻¹; total entropy of isolated system never decreases.
- **Reservoir:** Body so large its temperature stays constant while exchanging heat.

## Exam Tips

- Write the sign convention and convert temperatures to kelvin in the first line of every numerical answer.
- For P–V questions, sketch the diagram and shade the work area before calculating.
- Check any efficiency against the Carnot limit; an answer above it is certainly wrong.
- Distinguish η (≤ 1) from COP (can exceed 1) and say why.
- In entropy questions, compute system, surroundings, and total separately and comment on the sign of the total.
- Keep units in every line; final answers need J, K, or J K⁻¹ as appropriate.

## Practice / অনুশীলনী (10)

All values below are fictional practice.

1. Convert 37 °C to kelvin. **Answer: 310 K (310.15 K exactly).**
2. Heat to warm 2.0 kg water by 10 K (c = 4200 J kg⁻¹ K⁻¹)? **Answer: Q = 2.0 × 4200 × 10 = 84,000 J = 84 kJ.**
3. Gas absorbs 800 J heat, does 300 J work. ΔU? **Answer: ΔU = 800 − 300 = 500 J.**
4. Work done on gas 250 J, heat lost 100 J. ΔU? **Answer: W = −250 J, Q = −100 J, ΔU = −100 − (−250) = 150 J.**
5. Isobaric expansion at 3.0 × 10⁵ Pa, ΔV = 0.002 m³. W? **Answer: W = 3.0 × 10⁵ × 0.002 = 600 J.**
6. Carnot engine T₁ = 800 K, T₂ = 400 K. η? **Answer: η = 1 − 400/800 = 0.50 = 50%.**
7. Engine Q₁ = 5000 J, η = 25%. W and Q₂? **Answer: W = 1250 J, Q₂ = 3750 J.**
8. Fridge COP = 4.0 removes Q₂ = 800 J. W needed? **Answer: W = Q₂/COP = 800/4.0 = 200 J.**
9. ΔS when 1200 J absorbed reversibly at 400 K? **Answer: ΔS = 1200/400 = 3.0 J K⁻¹.**
10. Diatomic gas (γ = 1.40) at 400 K expands adiabatically to double volume. T₂? **Answer: T₂ = 400 × (1/2)^0.40 ≈ 400 × 0.758 ≈ 303 K.**

## MCQ (15) — with answers and explanations

1. Which quantity is a state function? a) Heat Q b) Work W c) Internal energy U d) Path-dependent heat **Answer: c.** U depends only on state; Q and W depend on path.
2. 0 °C equals approximately a) 273 K b) 0 K c) 100 K d) 373 K **Answer: a.** T = 0 + 273 = 273 K.
3. In ΔU = Q − W, positive W means work done a) on the system b) by the system c) by friction only d) at constant volume **Answer: b.** This is the sign convention stated in this chapter.
4. In an isothermal expansion of an ideal gas, a) ΔU > 0 b) Q = 0 c) temperature rises d) ΔU = 0 and Q = W **Answer: d.** U depends only on T for ideal gas, so Q = W.
5. Work done by a gas equals a) area under P–V curve b) slope of P–V curve c) P/V d) V/P **Answer: a.** W = ∫P dV.
6. In an adiabatic expansion, the gas a) warms up b) cools down c) keeps same T always d) absorbs heat **Answer: b.** ΔU = −W < 0, so temperature falls.
7. Carnot efficiency depends only on a) working substance b) engine size c) reservoir temperatures d) friction **Answer: c.** η = 1 − T₂/T₁.
8. Carnot engine between 600 K and 200 K has η = a) 33% b) 50% c) 100% d) 67% **Answer: d.** η = 1 − 200/600 = 0.67.
9. A refrigerator COP can be a) greater than 1 b) always below 1 c) exactly 1 always d) negative **Answer: a.** COP = Q₂/W compares heat moved with work input.
10. The Clausius statement forbids a) heat flowing hot to cold b) spontaneous heat flow cold to hot c) work turning into heat d) gas expansion **Answer: b.** Cold-to-hot flow needs external work.
11. Unit of entropy is a) J b) K J⁻¹ c) J K⁻¹ d) dimensionless **Answer: c.** ΔS = Q_rev/T.
12. For a reversible cycle, total entropy change is a) positive b) negative c) infinite d) zero **Answer: d.** System returns to start and surroundings exchange reversibly.
13. For monatomic ideal gas, γ = Cₚ/Cᵥ equals a) 5/3 ≈ 1.67 b) 1.40 c) 1.00 d) 2.00 **Answer: a.** Cᵥ = 3R/2, Cₚ = 5R/2.
14. In isochoric heating, a) W = PΔV > 0 b) W = 0 and ΔU = Q c) ΔU = 0 d) Q = 0 **Answer: b.** Volume constant means no boundary work.
15. Heat pump COP compared with refrigerator COP (same machine) is a) equal b) one less c) one more d) half **Answer: c.** COP_hp = Q₁/W = (Q₂ + W)/W = COP_ref + 1.

## Short Questions (8) — with answers

1. **State the zeroth law and its importance.** If A and B are each in thermal equilibrium with C, A and B are in equilibrium with each other. It justifies thermometers and the concept of temperature.
2. **Distinguish heat and internal energy.** Internal energy is energy stored microscopically in a body; heat is energy transferred due to temperature difference. A body does not "contain heat".
3. **Write the first law with sign convention.** ΔU = Q − W, Q into system positive, W done by system positive.
4. **Why is isothermal work W = nRT ln(V₂/V₁)?** W = ∫P dV with P = nRT/V at constant T gives nRT ∫dV/V = nRT ln(V₂/V₁).
5. **Why can no engine be 100% efficient?** By Kelvin–Planck statement / Carnot limit η = 1 − T₂/T₁ < 1 since T₂ > 0 K; some heat must be rejected.
6. **Define COP of a refrigerator.** COP = heat removed from cold space / work input = Q₂/W; reversible value T₂/(T₁ − T₂).
7. **State the entropy principle.** Total entropy of an isolated system never decreases: zero for reversible, positive for irreversible processes.
8. **Why does a gas cool in adiabatic expansion?** Q = 0, so ΔU = −W; work is paid from internal energy, temperature falls.

## Creative Questions (3) — উদ্দীপকসহ a/b/c/d পূর্ণ উত্তর

### Creative Question 1
**উদ্দীপক (fictional practice):** A gas in a cylinder absorbs 900 J of heat and expands, doing 350 J of work. Later it is compressed back to its original state in a cycle, rejecting heat to the surroundings.
a) What is internal energy? **Answer:** Total microscopic kinetic and potential energy of the molecules of the system; a state function.
b) Explain why ΔU over the full cycle is zero. **Answer:** U is a state function; final state equals initial state, so ΔU = 0 regardless of path.
c) Calculate ΔU during the expansion step. **Answer:** ΔU = Q − W = 900 − 350 = 550 J increase.
d) If net work per cycle is 200 J, find total heat absorbed and rejected relationship and comment on efficiency if heat absorbed is 900 J. **Answer:** Over cycle W_net = Q₁ − Q₂ = 200 J. With Q₁ = 900 J, Q₂ = 700 J. η = W/Q₁ = 200/900 ≈ 0.22 = 22%. This is below any Carnot limit only if reservoir temperatures allow; efficiency must also satisfy η ≤ 1 − T₂/T₁.

### Creative Question 2
**উদ্দীপক (fictional practice):** An inventor claims an engine working between reservoirs at 500 K and 300 K converts 1000 J of heat into 600 J of work per cycle.
a) What is a heat reservoir? **Answer:** A body large enough that its temperature remains effectively constant while exchanging heat.
b) Why must temperatures be in kelvin for Carnot efficiency? **Answer:** The formula uses absolute temperature ratios; Celsius zero is arbitrary, so ratios in °C are meaningless.
c) Calculate the Carnot efficiency between 500 K and 300 K. **Answer:** η_Carnot = 1 − 300/500 = 0.40 = 40%, so maximum work from 1000 J is 400 J.
d) Evaluate the inventor's claim. **Answer:** Claimed η = 600/1000 = 60% > Carnot limit 40%. By the second law no engine between these reservoirs can exceed Carnot efficiency, so the claim is impossible; either measurements are wrong or another energy input exists.

### Creative Question 3
**উদ্দীপক (fictional practice):** A reversible refrigerator keeps its interior at 260 K in a room at 300 K. It removes 520 J of heat from the interior in one cycle.
a) State the Clausius form of the second law. **Answer:** Heat cannot flow spontaneously from a cold body to a hot body without external work.
b) Why can COP exceed 1 without violating energy conservation? **Answer:** COP compares heat moved Q₂ with work W; energy balance Q₁ = Q₂ + W still holds, so no energy is created.
c) Calculate the reversible COP. **Answer:** COP = T₂/(T₁ − T₂) = 260/(300 − 260) = 260/40 = 6.5.
d) Find minimum work needed and heat rejected to the room, and explain why a real fridge needs more work. **Answer:** W_min = Q₂/COP = 520/6.5 = 80 J. Q₁ = Q₂ + W = 600 J rejected. A real fridge is irreversible (friction, finite temperature differences, motor losses), so its COP is below 6.5 and it needs more than 80 J work for the same cooling.
