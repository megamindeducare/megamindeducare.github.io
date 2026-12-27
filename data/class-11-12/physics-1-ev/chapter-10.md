# Class 11-12 Physics First Paper (English Version, Science)
## Chapter 10: Ideal Gas and Kinetic Theory of Gases

### Editorial Note
আসসালামু আলাইকুম। This Megamind chapter is written in original English with Bangla support for English Version learners. It is not a copy or translation of any textbook. All numerical examples are original fictional practice, checked for units, and temperatures are converted to kelvin wherever gas laws are used. Uncertain edition-dependent values are marked **unverified**. **Safety:** gas-pressure experiments must be done only under adult/teacher supervision; never heat a sealed container, never use a damaged cylinder, and never inhale unknown gases.

### Introduction
A gas fills its container, can be compressed easily, and exerts pressure on the walls. The ideal gas model simplifies real gases so that pressure $P$, volume $V$, temperature $T$ and amount $n$ can be linked by simple laws. Kinetic theory then explains those laws by picturing molecules in constant random motion. বাংলা সহায়তা: গ্যাসের অণুগুলো সবসময় এলোমেলোভাবে ছুটছে; দেয়ালে ধাক্কা দেওয়ার ফলেই চাপ তৈরি হয়। তাপমাত্রা সবসময় Kelvin-এ নিতে হবে।

### Learning Outcomes
After studying this chapter, you will be able to:
1. State and apply Boyle's, Charles's and Gay-Lussac's laws.
2. Convert Celsius to kelvin correctly in every gas calculation.
3. Use the ideal gas equation $PV=nRT$.
4. State the assumptions of kinetic theory.
5. Relate pressure to molecular motion: $P=\tfrac13\rho \overline{c^2}$.
6. Calculate r.m.s. speed and average molecular kinetic energy.
7. Explain internal energy, $C_P$, $C_V$ and $\gamma$ for ideal gases.
8. Distinguish ideal and real gases and revise the whole book for HSC.

---

## Lesson 1: Gas Laws — Boyle, Charles and Gay-Lussac

### Objective
To relate $P$, $V$ and $T$ when one quantity is kept constant.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Pressure | চাপ |
| Volume | আয়তন |
| Absolute temperature | পরম তাপমাত্রা |
| Isothermal | সমতাপীয় |
| Proportional | সমানুপাতিক |

### Explanation
For a fixed mass of gas: at constant temperature, $PV=$ constant (Boyle's law). At constant pressure, $V\propto T$ (Charles's law). At constant volume, $P\propto T$ (Gay-Lussac's law / pressure law). In the last two, $T$ **must** be in kelvin: $T(\text{K}) = t(^\circ\text{C}) + 273.15$ (many school problems use 273; follow your teacher — the exact convention for your edition is **unverified** here).

| Law | Constant | Relation |
|---|---|---|
| Boyle | $T$, mass | $P_1V_1=P_2V_2$ |
| Charles | $P$, mass | $V_1/T_1=V_2/T_2$ |
| Gay-Lussac | $V$, mass | $P_1/T_1=P_2/T_2$ |
| Combined | mass | $P_1V_1/T_1=P_2V_2/T_2$ |

### Bangla Tips
সবচেয়ে বড় ভুল: Celsius দিয়ে ভাগ করা। আগে Kelvin করো: $27^\circ\text{C}=300$ K প্রায়।

### Formula Box
- $P_1V_1=P_2V_2$ (constant $T$)
- $V_1/T_1=V_2/T_2$ (constant $P$)
- $P_1/T_1=P_2/T_2$ (constant $V$)
- $T(\text{K})=t(^\circ\text{C})+273.15$

### Worked Examples (fictional practice)
**Example 1.** A gas at 100 kPa occupies 2.0 L at constant temperature. Pressure becomes 200 kPa. Find new volume.
*Solution:* $V_2=P_1V_1/P_2=100\times2.0/200=1.0$ L. Unit check: kPa cancels, volume in L. ✔

**Example 2.** At constant pressure, a gas of volume 3.0 L at $27^\circ$C is heated to $127^\circ$C. Find new volume.
*Solution:* $T_1=27+273=300$ K, $T_2=127+273=400$ K. $V_2=V_1T_2/T_1=3.0\times400/300=4.0$ L. ✔ (Using 273.15 gives practically the same.)

**Example 3.** A sealed rigid vessel (fictional data) has gas at 100 kPa and 300 K. It is heated to 450 K. Find pressure.
*Solution:* $P_2=P_1T_2/T_1=100\times450/300=150$ kPa. ✔ Never heat a real sealed vessel yourself — adult supervision only.

### Diagram (svg-spec)
```svg-spec
type: gas-law-graphs
elements: [P-V hyperbola for Boyle, V-T straight line through origin in kelvin for Charles, P-T straight line for Gay-Lussac]
labels: [P, V, T (K), constant T, constant P, constant V]
note: symbolic graphs only, no human faces
```

### Safe Practical Task
With an adult, place a deflated balloon over the mouth of an empty plastic bottle and stand the bottle in warm (not boiling) water. Observe the balloon slowly inflate. Never use glass under pressure and never seal-heat any container.

### ⚠ Common Mistakes
- Using Celsius instead of kelvin in Charles/Gay-Lussac laws.
- Applying Boyle's law when temperature also changes.
- Forgetting that mass must stay fixed.

### Try Yourself
1. Convert $0^\circ$C and $100^\circ$C to kelvin. **Answer:** 273.15 K and 373.15 K.
2. $P_1=50$ kPa, $V_1=4$ L, $P_2=100$ kPa (constant $T$): $V_2$? **Answer:** 2 L.

---

## Lesson 2: Ideal Gas Equation and Amount of Gas

### Objective
To use $PV=nRT$ and connect moles, molecules and molar mass.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Mole | মোল |
| Molar mass | মোলার ভর |
| Universal gas constant | সার্বজনীন গ্যাস ধ্রুবক |
| Avogadro number | অ্যাভোগাড্রো সংখ্যা |
| Ideal gas | আদর্শ গ্যাস |

### Explanation
Combining the gas laws gives $PV=nRT$, where $n$ is amount in moles and $R=8.31\ \text{J mol}^{-1}\text{K}^{-1}$ approximately. One mole contains $N_A\approx6.02\times10^{23}$ molecules. Also $n=m/M$, where $m$ is mass and $M$ molar mass. Use SI units: $P$ in pascal, $V$ in m³, $T$ in kelvin.

| Quantity | Symbol | SI unit |
|---|---|---|
| Pressure | $P$ | Pa = N m⁻² |
| Volume | $V$ | m³ |
| Amount | $n$ | mol |
| Temperature | $T$ | K |
| Gas constant | $R$ | J mol⁻¹ K⁻¹ |

### Bangla Tips
লিটারকে m³ করতে 1000 দিয়ে ভাগ: $1\ \text{L}=10^{-3}\ \text{m}^3$। kPa-কে Pa করতে 1000 দিয়ে গুণ।

### Formula Box
- $PV=nRT$
- $n=m/M$, $N=nN_A$
- $R\approx8.31\ \text{J mol}^{-1}\text{K}^{-1}$, $N_A\approx6.02\times10^{23}\ \text{mol}^{-1}$

### Worked Examples (fictional practice)
**Example 1.** 2.0 mol of ideal gas at 300 K occupies 0.050 m³. Find pressure.
*Solution:* $P=nRT/V=2.0\times8.31\times300/0.050=4986/0.050=99\,720$ Pa $\approx99.7$ kPa. Unit check: $\text{mol}\times\text{J mol}^{-1}\text{K}^{-1}\times\text{K}/\text{m}^3=\text{J m}^{-3}=\text{Pa}$. ✔

**Example 2.** 0.50 mol of gas at 273 K and pressure $1.013\times10^5$ Pa: find volume.
*Solution:* $V=nRT/P=0.50\times8.31\times273/(1.013\times10^5)=1134.3/101300\approx0.0112\ \text{m}^3=11.2$ L. ✔

**Example 3.** How many molecules are in 2.0 mol of gas?
*Solution:* $N=nN_A=2.0\times6.02\times10^{23}=1.20\times10^{24}$ molecules. ✔

### Diagram (svg-spec)
```svg-spec
type: piston-cylinder-diagram
elements: [cylinder with movable piston, gas dots inside, arrows showing P, V label, thermometer labelled T in kelvin]
labels: [P, V, n, T (K)]
note: symbolic diagram only, no human faces
```

### Safe Practical Task
Using a syringe (no needle) with the tip open, then gently capped by a teacher's approved method only, feel how pushing the plunger reduces volume. Do this only in class under teacher supervision; never pressurise glassware.

### ⚠ Common Mistakes
- Leaving $V$ in litres while $R$ is in SI units.
- Using $T$ in Celsius.
- Confusing $n$ (mol) with $N$ (number of molecules).

### Try Yourself
1. $n=1$ mol, $T=300$ K, $V=0.025$ m³: $P$? **Answer:** $8.31\times300/0.025=99\,720$ Pa $\approx99.7$ kPa.
2. Mass 64 g of oxygen ($M=32$ g mol⁻¹): $n$? **Answer:** 2.0 mol.

---

## Lesson 3: Kinetic Theory — Assumptions and Pressure

### Objective
To explain gas pressure from molecular collisions.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Kinetic theory | গতিতত্ত্ব |
| Molecule | অণু |
| Collision | সংঘর্ষ |
| Random motion | এলোমেলো গতি |
| Elastic | স্থিতিস্থাপক |

### Explanation
Kinetic theory assumes: molecules are tiny compared with their separation; they move randomly in straight lines; collisions with walls and each other are elastic; intermolecular forces are negligible except during collisions; and the average kinetic energy is proportional to absolute temperature.

Each wall collision changes molecular momentum and exerts a force. Summing over all molecules gives $PV=\tfrac13 Nm\overline{c^2}$, or $P=\tfrac13\rho\overline{c^2}$, where $\rho$ is density and $\overline{c^2}$ is mean square speed.

| Assumption | Meaning |
|---|---|
| Point-like molecules | Their own volume is negligible |
| Random motion | No preferred direction |
| Elastic collisions | No kinetic energy loss overall |
| No intermolecular forces | Except during collisions |
| $\overline{E_k}\propto T$ | Temperature measures molecular KE |

### Bangla Tips
চাপ মানে দেয়ালে অণুর ধাক্কার মোট ফল। তাপমাত্রা বাড়লে অণু দ্রুত ছোটে, ধাক্কা জোরালো হয়।

### Formula Box
- $PV=\dfrac13 Nm\overline{c^2}$
- $P=\dfrac13\rho\overline{c^2}$

### Worked Examples (fictional practice)
**Example 1.** Gas density is 1.2 kg m⁻³ and r.m.s. speed is 500 m s⁻¹. Find pressure.
*Solution:* $P=\tfrac13\times1.2\times500^2=0.4\times250\,000=100\,000$ Pa $=100$ kPa. Unit check: $\text{kg m}^{-3}\times\text{m}^2\text{s}^{-2}=\text{kg m}^{-1}\text{s}^{-2}=\text{Pa}$. ✔

**Example 2.** Total mass of gas is 0.030 kg, r.m.s. speed 500 m s⁻¹. Find $PV$.
*Solution:* $PV=\tfrac13 mc_{\text{rms}}^2=\tfrac13\times0.030\times250\,000=2500$ J. ✔

**Example 3.** If r.m.s. speed doubles at constant volume and mass, how does pressure change?
*Solution:* $P\propto \overline{c^2}$, so pressure becomes $2^2=4$ times. ✔

### Diagram (svg-spec)
```svg-spec
type: kinetic-theory-box
elements: [rectangular box, dots with random velocity arrows, one molecule bouncing off wall with momentum-change arrow]
labels: [molecule, wall, Δp, random motion]
note: symbolic diagram only, no human faces
```

### Safe Practical Task
Shake a transparent closed box containing a few soft foam balls gently (do not throw it). Observe random motion and wall collisions as a model of gas molecules. This is a model only — real molecules are invisible and far faster.

### ⚠ Common Mistakes
- Saying molecules stop moving at room temperature — they move very fast.
- Thinking pressure comes from molecules "pushing each other" continuously; in the ideal model it comes from wall collisions.
- Using mean speed where mean square speed is required.

### Try Yourself
1. $\rho=0.9$ kg m⁻³, $c_{\text{rms}}=400$ m s⁻¹: $P$? **Answer:** $\tfrac13\times0.9\times160\,000=48\,000$ Pa.
2. Name two kinetic-theory assumptions. **Answer:** Any two from the table above.

---

## Lesson 4: R.M.S. Speed and Molecular Kinetic Energy

### Objective
To calculate molecular speeds and energies from temperature.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Root mean square speed | বর্গমূল-গড়-বর্গ বেগ |
| Boltzmann constant | বোল্টজম্যান ধ্রুবক |
| Average kinetic energy | গড় গতিশক্তি |
| Molar mass | মোলার ভর |
| Absolute zero | পরম শূন্য |

### Explanation
Comparing $PV=\tfrac13 Nm\overline{c^2}$ with $PV=nRT$ gives $c_{\text{rms}}=\sqrt{3RT/M}$, where $M$ is molar mass in kg mol⁻¹. Average translational kinetic energy per molecule is $\tfrac32 kT$, and per mole $\tfrac32 RT$. At the same temperature, lighter molecules move faster; average kinetic energy depends only on $T$.

| Quantity | Formula |
|---|---|
| $c_{\text{rms}}$ | $\sqrt{3RT/M}$ |
| KE per molecule | $\tfrac32 kT$ |
| KE per mole | $\tfrac32 RT$ |
| $k=R/N_A$ | $\approx1.38\times10^{-23}$ J K⁻¹ |

### Bangla Tips
$M$ অবশ্যই kg mol⁻¹-এ নাও: অক্সিজেন $32\ \text{g mol}^{-1}=0.032\ \text{kg mol}^{-1}$।

### Formula Box
- $c_{\text{rms}}=\sqrt{\dfrac{3RT}{M}}$
- $\overline{E_k}=\dfrac32 kT$ per molecule

### Worked Examples (fictional practice)
**Example 1.** Find r.m.s. speed of oxygen ($M=0.032$ kg mol⁻¹) at 300 K.
*Solution:* $c_{\text{rms}}=\sqrt{3\times8.31\times300/0.032}=\sqrt{7479/0.032}=\sqrt{233\,719}\approx483$ m s⁻¹. ✔

**Example 2.** Find r.m.s. speed of hydrogen ($M=0.002$ kg mol⁻¹) at 300 K.
*Solution:* $c_{\text{rms}}=\sqrt{7479/0.002}=\sqrt{3\,739\,500}\approx1934$ m s⁻¹. Lighter gas, faster molecules at same $T$. ✔

**Example 3.** Average KE per molecule at 300 K ($k=1.38\times10^{-23}$ J K⁻¹).
*Solution:* $\tfrac32 kT=1.5\times1.38\times10^{-23}\times300=6.21\times10^{-21}$ J. Per mole: $\tfrac32 RT=1.5\times8.31\times300=3739.5$ J. ✔

### Diagram (svg-spec)
```svg-spec
type: speed-distribution-sketch
elements: [two bell-shaped speed distribution curves, lighter gas curve shifted right and lower, same temperature label]
labels: [speed, number of molecules, H2, O2, same T]
note: symbolic graph only, no human faces
```

### Safe Practical Task
On paper, compare fictional r.m.s. speeds of two gases at 300 K and 600 K using the formula. No apparatus needed — this is a calculation task; never attempt to measure molecular speed directly.

### ⚠ Common Mistakes
- Using $M$ in g mol⁻¹ inside $\sqrt{3RT/M}$ with SI $R$.
- Thinking heavier molecules have more KE at the same temperature — average KE is the same; speed differs.
- Using Celsius for $T$.

### Try Yourself
1. Temperature becomes 4 times: $c_{\text{rms}}$ becomes? **Answer:** 2 times ($\sqrt{4}$).
2. KE per mole at 400 K? **Answer:** $\tfrac32\times8.31\times400=4986$ J.

---

## Lesson 5: Internal Energy, $C_P$, $C_V$ and $\gamma$

### Objective
To link internal energy with temperature and distinguish molar heat capacities.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Internal energy | অভ্যন্তরীণ শক্তি |
| Molar heat capacity | মোলার তাপধারণ ক্ষমতা |
| Degrees of freedom | স্বাধীনতার মাত্রা |
| Monatomic | এক-পরমাণুক |
| Adiabatic | রুদ্ধতাপীয় |

### Explanation
For an ideal gas, internal energy $U$ depends only on temperature. For a monatomic ideal gas, $U=\tfrac32 nRT$. Heating at constant volume: all heat raises $U$, giving $C_V$. Heating at constant pressure: gas also expands and does work, so more heat is needed: $C_P=C_V+R$. The ratio $\gamma=C_P/C_V$ is about $5/3$ for monatomic and $7/5$ for diatomic gases (idealised values; exact syllabus treatment **unverified**).

| Gas type | $C_V$ | $C_P$ | $\gamma$ |
|---|---|---|---|
| Monatomic | $\tfrac32R$ | $\tfrac52R$ | $5/3\approx1.67$ |
| Diatomic (idealised) | $\tfrac52R$ | $\tfrac72R$ | $7/5=1.40$ |

### Bangla Tips
$C_P$ সবসময় $C_V$-এর চেয়ে বড়, কারণ ধ্রুব চাপে গ্যাস প্রসারিত হয়ে কাজও করে।

### Formula Box
- $U=\tfrac32 nRT$ (monatomic ideal gas)
- $C_P-C_V=R$
- $\gamma=C_P/C_V$

### Worked Examples (fictional practice)
**Example 1.** Internal energy of 2.0 mol monatomic ideal gas at 300 K.
*Solution:* $U=1.5\times2.0\times8.31\times300=7479$ J. ✔

**Example 2.** For a monatomic gas, find $C_V$, $C_P$ and $\gamma$ numerically ($R=8.31$).
*Solution:* $C_V=1.5\times8.31=12.47$ J mol⁻¹ K⁻¹; $C_P=2.5\times8.31=20.78$ J mol⁻¹ K⁻¹; $\gamma=20.78/12.47\approx1.67$. ✔

**Example 3.** Heat needed to raise 1.0 mol monatomic gas by 100 K at constant volume.
*Solution:* $Q=nC_V\Delta T=1.0\times12.47\times100=1247$ J. At constant pressure it would be $2078$ J. ✔

### Diagram (svg-spec)
```svg-spec
type: heating-comparison-diagram
elements: [two cylinders, one with locked piston labelled constant V, one with free piston rising labelled constant P and work done]
labels: [C_V, C_P, ΔU, work]
note: symbolic diagram only, no human faces
```

### Safe Practical Task
Calculation-only task: compare heat needed at constant $V$ and constant $P$ for a fictional 0.5 mol sample heated by 50 K. Do not heat real gas cylinders or sealed containers.

### ⚠ Common Mistakes
- Saying $U$ depends on volume for an ideal gas — it depends only on $T$.
- Writing $C_V-C_P=R$ (sign reversed).
- Forgetting $\Delta T$ in kelvin equals $\Delta t$ in °C for differences, but absolute $T$ must be kelvin.

### Try Yourself
1. $\gamma$ for diatomic idealised gas? **Answer:** 1.40.
2. $C_V=20.8$ J mol⁻¹ K⁻¹: $C_P$? **Answer:** $20.8+8.31\approx29.1$ J mol⁻¹ K⁻¹.

---

## Lesson 6: Real Gases, Mean Free Path and Whole-Book Revision for HSC

### Objective
To recognise limits of the ideal model and revise all ten chapters of Physics First Paper with an HSC plan.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Real gas | বাস্তব গ্যাস |
| Mean free path | গড় মুক্ত পথ |
| Deviation | বিচ্যুতি |
| Revision | পুনরালোচনা |
| Preparation | প্রস্তুতি |

### Explanation
Real gases behave nearly ideally at low pressure and high temperature. At high pressure or low temperature, molecular volume and intermolecular forces matter and $PV=nRT$ deviates. The mean free path is the average distance a molecule travels between collisions. Absolute zero (0 K $=-273.15^\circ$C) is the theoretical limit where ideal-gas volume/pressure extrapolate to zero; it cannot be reached in practice.

| Condition | Behaviour |
|---|---|
| Low $P$, high $T$ | Nearly ideal |
| High $P$, low $T$ | Noticeable deviation |
| Near liquefaction | Ideal model fails badly |

### Bangla Tips
বাস্তব গ্যাস আদর্শের মতো আচরণ করে কম চাপে ও বেশি তাপমাত্রায়। HSC-র আগে প্রতিদিন এক অধ্যায়ের সূত্র + সৃজনশীল প্রশ্ন অনুশীলন করো।

### Formula Box
- Combined law: $\dfrac{P_1V_1}{T_1}=\dfrac{P_2V_2}{T_2}$ (fixed mass)
- $T(\text{K})=t(^\circ\text{C})+273.15$

### Worked Examples (fictional practice)
**Example 1.** A gas at $27^\circ$C, 100 kPa, 3.0 L is changed to $127^\circ$C and 200 kPa. Find new volume.
*Solution:* $T_1=300$ K, $T_2=400$ K. $V_2=V_1(P_1/P_2)(T_2/T_1)=3.0\times(100/200)\times(400/300)=3.0\times0.5\times1.333=2.0$ L. ✔

**Example 2.** 1.0 mol ideal gas at $27^\circ$C in 0.025 m³: find pressure.
*Solution:* $T=300$ K. $P=nRT/V=8.31\times300/0.025=99\,720$ Pa $\approx99.7$ kPa. ✔

**Example 3.** R.m.s. speed at 300 K is 483 m s⁻¹ (oxygen, fictional rounded value). Estimate it at 1200 K.
*Solution:* $c_{\text{rms}}\propto\sqrt{T}$; $\sqrt{1200/300}=2$, so $\approx966$ m s⁻¹. ✔

### Diagram (svg-spec)
```svg-spec
type: deviation-graph
elements: [PV/nRT vs P curve staying near 1 at low pressure and deviating at high pressure, ideal line at 1]
labels: [P, PV/nRT, ideal = 1, real gas]
note: symbolic graph only, no human faces
```

### Safe Practical Task
Make a one-page formula sheet for Chapters 9–10 from memory, then check it against this chapter and correct errors in a different colour. No apparatus, no heating, no pressurised gas.

### ⚠ Common Mistakes
- Applying $PV=nRT$ near liquefaction without comment.
- Forgetting kelvin conversion in combined-law problems.
- Revising only theory and skipping timed creative-question practice.

### Try Yourself
1. When does a real gas behave most ideally? **Answer:** Low pressure, high temperature.
2. Convert $-73^\circ$C to kelvin. **Answer:** $\approx200$ K.

### Whole-Book Revision Table (Chapters 1–10) + HSC Preparation
| Ch. | Chapter | Core formulas / ideas to revise | Common HSC trap |
|---|---|---|---|
| 1 | Physical World and Measurement | SI units, dimensions, significant figures, error | Unit conversion; dimension of derived quantities |
| 2 | Vector | Components, dot/cross product, resultant | Sign of components; $\hat{i},\hat{j},\hat{k}$ algebra |
| 3 | Dynamics | Equations of motion, projectile motion | Resolving $u$ into $u_x,u_y$; time of flight |
| 4 | Newtonian Mechanics | $F=ma$, momentum, friction, circular motion | Free-body diagram; static vs kinetic friction |
| 5 | Work Energy and Power | $W=Fs\cos\theta$, KE, PE, conservation, power | Work by friction is negative |
| 6 | Gravitation and Gravity | $F=Gm_1m_2/r^2$, $g$ variation, satellite velocity | $g$ at height/depth; escape velocity |
| 7 | Structural Properties of Matter | Stress, strain, Young's modulus, surface tension, viscosity | Stress vs pressure units; strain has no unit |
| 8 | Periodic Motion | SHM: $T=2\pi\sqrt{m/k}$, $T=2\pi\sqrt{L/g}$, energy in SHM | Angular frequency $\omega=2\pi f$ |
| 9 | Waves | $v=f\lambda$, beats, harmonics, Doppler, decibel | Closed pipe odd harmonics; echo factor 2 |
| 10 | Ideal Gas and Kinetic Theory of Gases | $PV=nRT$, $c_{\text{rms}}=\sqrt{3RT/M}$, $C_P-C_V=R$ | Kelvin conversion; $M$ in kg mol⁻¹ |

**HSC preparation plan (suggested, adapt with your teacher):**
- **Round 1 (concept):** One chapter per day — read summary, derive key formulas once, list traps.
- **Round 2 (creative questions):** Solve stimulus-based questions with a timer; write formula → substitution with units → answer with unit.
- **Round 3 (MCQ):** Short daily sets; note every wrong answer's reason in a mistake notebook.
- **Final week:** Mixed model tests, formula-sheet recall from memory, sleep properly before the exam.
- Always convert to SI and kelvin first; draw a labelled diagram for mechanics/wave questions.

---

## Chapter Summary
- Boyle: $PV$ constant at constant $T$; Charles: $V/T$ constant at constant $P$; Gay-Lussac: $P/T$ constant at constant $V$ — $T$ in kelvin.
- Ideal gas: $PV=nRT$; $n=m/M$; $N=nN_A$.
- Kinetic theory: $P=\tfrac13\rho\overline{c^2}$; pressure from wall collisions.
- $c_{\text{rms}}=\sqrt{3RT/M}$; average KE per molecule $\tfrac32kT$.
- Monatomic $U=\tfrac32nRT$; $C_P-C_V=R$; $\gamma=5/3$ monatomic, $7/5$ diatomic (idealised).
- Real gases are most ideal at low pressure and high temperature.
- Revise all 10 chapters with the table in Lesson 6 before HSC.

## Revision Checklist
- [ ] I convert °C to K before every gas-law calculation.
- [ ] I use SI units in $PV=nRT$.
- [ ] I can state kinetic-theory assumptions.
- [ ] I can calculate $c_{\text{rms}}$ with $M$ in kg mol⁻¹.
- [ ] I know $C_P>C_V$ and why.
- [ ] I have a revision plan covering Chapters 1–10.

## Key Terms
Ideal gas আদর্শ গ্যাস · Pressure চাপ · Mole মোল · Kinetic theory গতিতত্ত্ব · R.m.s. speed বর্গমূল-গড়-বর্গ বেগ · Internal energy অভ্যন্তরীণ শক্তি · Mean free path গড় মুক্ত পথ · Absolute zero পরম শূন্য

## Exam Tips
- First line of every gas solution: convert temperature to kelvin and volume to m³.
- State which quantity is constant before choosing a gas law.
- In kinetic-theory derivations, define every symbol.
- Check the final unit: Pa, J, m s⁻¹ or K as appropriate.

---

## Practice Problems (fictional practice)
1. $P_1=80$ kPa, $V_1=5$ L, $P_2=200$ kPa (constant $T$): $V_2$? **Answer:** 2 L.
2. $V_1=2$ L at 200 K, constant $P$, heated to 300 K: $V_2$? **Answer:** 3 L.
3. $n=0.25$ mol, $T=400$ K, $V=0.010$ m³: $P$? **Answer:** $0.25\times8.31\times400/0.010=83\,100$ Pa.
4. Molecules in 0.5 mol? **Answer:** $3.01\times10^{23}$.
5. $\rho=1.0$ kg m⁻³, $c_{\text{rms}}=300$ m s⁻¹: $P$? **Answer:** $30\,000$ Pa.
6. KE per mole at 600 K? **Answer:** $\tfrac32\times8.31\times600=7479$ J.
7. $U$ of 3 mol monatomic gas at 300 K? **Answer:** $1.5\times3\times8.31\times300=11\,218.5$ J $\approx11.2$ kJ.
8. Convert $227^\circ$C to kelvin. **Answer:** $\approx500$ K.
9. Combined law: $P_1=100$ kPa, $V_1=4$ L, $T_1=400$ K → $P_2=200$ kPa, $T_2=400$ K: $V_2$? **Answer:** 2 L.
10. $C_V=\tfrac52R$: find $C_P$ and $\gamma$. **Answer:** $C_P=\tfrac72R$; $\gamma=7/5=1.40$.

## MCQ (15) — answers with explanation
1. Boyle's law holds at constant: (a) temperature (b) volume (c) pressure (d) density. **Answer: (a)** — $PV=$ constant when $T$ and mass are fixed.
2. $27^\circ$C in kelvin is about: (a) 27 K (b) 246 K (c) 300 K (d) 327 K. **Answer: (c)** — $27+273=300$ K.
3. SI unit of $R$ is: (a) J mol⁻¹ K⁻¹ (b) Pa m³ (c) J K⁻¹ (d) N m. **Answer: (a)** — from $R=PV/nT$.
4. In $PV=nRT$, $n$ is: (a) number of molecules (b) mass in kg (c) density (d) amount in moles. **Answer: (d)** — $N=nN_A$ gives molecule number.
5. At constant pressure, doubling $T$ (K) makes $V$: (a) half (b) four times (c) unchanged (d) double. **Answer: (d)** — Charles's law, $V\propto T$.
6. Kinetic theory pressure formula is: (a) $P=\rho c$ (b) $P=\tfrac12\rho\overline{c^2}$ (c) $P=\tfrac13\rho\overline{c^2}$ (d) $P=3\rho\overline{c^2}$. **Answer: (c)** — standard kinetic-theory result.
7. Average KE per molecule is: (a) $\tfrac32kT$ (b) $kT$ (c) $\tfrac12kT$ (d) $3kT$. **Answer: (a)** — three translational degrees of freedom.
8. At same $T$, faster molecules belong to: (a) heavier gas (b) denser gas always (c) both equal speed (d) lighter gas. **Answer: (d)** — $c_{\text{rms}}=\sqrt{3RT/M}$.
9. $C_P-C_V$ equals: (a) $2R$ (b) $R/2$ (c) $R$ (d) zero. **Answer: (c)** — Mayer's relation for ideal gas.
10. $\gamma$ for monatomic ideal gas is: (a) 1.40 (b) 1.67 (c) 1.20 (d) 2.00. **Answer: (b)** — $5/3\approx1.67$.
11. Real gas is most ideal at: (a) high $P$, low $T$ (b) low $P$, high $T$ (c) near liquefaction (d) absolute zero. **Answer: (b)** — molecular volume/forces negligible then.
12. Internal energy of ideal gas depends on: (a) volume only (b) pressure only (c) temperature only (d) shape of container. **Answer: (c)** — $U$ is a function of $T$ alone.
13. If $c_{\text{rms}}$ doubles at constant $V$, pressure becomes: (a) 2 times (b) 4 times (c) half (d) unchanged. **Answer: (b)** — $P\propto\overline{c^2}$.
14. One mole contains about: (a) $6.02\times10^{23}$ molecules (b) $1.38\times10^{-23}$ molecules (c) 1000 molecules (d) $8.31\times10^{23}$ molecules. **Answer: (a)** — Avogadro number.
15. Mean free path is: (a) container length (b) average distance between collisions (c) molecular diameter (d) wavelength. **Answer: (b)** — definition.

## Short Questions (8) — with answers
1. **Why must temperature be in kelvin in gas laws?** Proportionality $V\propto T$ and $P\propto T$ holds only from absolute zero.
2. **State Boyle's law.** For fixed mass at constant temperature, $PV=$ constant.
3. **What causes gas pressure in kinetic theory?** Momentum change of molecules colliding with container walls.
4. **Why is $C_P>C_V$?** At constant pressure, heat also supplies expansion work.
5. **Define r.m.s. speed.** Square root of the mean of squared molecular speeds.
6. **When does a real gas deviate from ideal behaviour?** High pressure and low temperature, near liquefaction.
7. **What is absolute zero?** 0 K ($-273.15^\circ$C), theoretical lower limit of temperature.
8. **Why do lighter gases diffuse faster?** At same $T$ their molecules have higher r.m.s. speed.

## Creative Questions (3)
### Creative 1
*Stimulus:* A fictional gas sample of 1.0 mol is at $27^\circ$C in a 0.025 m³ cylinder. It is compressed isothermally to half its volume under teacher supervision.
(a) What is an isothermal process? **Answer:** A process at constant temperature.
(b) Find the initial pressure. **Answer:** $T=300$ K; $P=nRT/V=8.31\times300/0.025=99\,720$ Pa $\approx99.7$ kPa.
(c) Find the pressure after compression to half volume. **Answer:** Boyle's law: $P_2=P_1V_1/V_2=2P_1\approx199.4$ kPa.
(d) Analyse what happens to average molecular KE and wall collisions. **Answer:** $T$ constant, so average KE unchanged; smaller volume means molecules hit walls more frequently, so pressure rises.

### Creative 2
*Stimulus:* Two fictional gases, X ($M=0.004$ kg mol⁻¹) and Y ($M=0.032$ kg mol⁻¹), are both at 300 K.
(a) Define r.m.s. speed. **Answer:** $\sqrt{\overline{c^2}}$, the square root of mean square molecular speed.
(b) Calculate $c_{\text{rms}}$ for Y. **Answer:** $\sqrt{3\times8.31\times300/0.032}\approx483$ m s⁻¹.
(c) Calculate $c_{\text{rms}}$ for X and compare. **Answer:** $\sqrt{7479/0.004}=\sqrt{1\,869\,750}\approx1367$ m s⁻¹; X is faster because it is lighter.
(d) "Both gases have the same average molecular KE." Evaluate. **Answer:** True — average KE $=\tfrac32kT$ depends only on $T$, which is equal; speeds differ because masses differ.

### Creative 3
*Stimulus:* A fictional monatomic ideal gas, 2.0 mol, is heated at constant volume from 300 K to 400 K. ($R=8.31$ J mol⁻¹ K⁻¹)
(a) What is internal energy? **Answer:** Total microscopic kinetic (and, in real gases, potential) energy of the molecules; for ideal gas it depends only on $T$.
(b) Find $C_V$ for this gas. **Answer:** $C_V=\tfrac32R=12.47$ J mol⁻¹ K⁻¹.
(c) Calculate heat supplied at constant volume. **Answer:** $Q=nC_V\Delta T=2.0\times12.47\times100=2494$ J.
(d) Compare with heating at constant pressure through the same $\Delta T$. **Answer:** $C_P=\tfrac52R=20.78$; $Q_P=2.0\times20.78\times100=4156$ J. More heat is needed because the gas expands and does work; $\Delta U$ is the same in both cases.
