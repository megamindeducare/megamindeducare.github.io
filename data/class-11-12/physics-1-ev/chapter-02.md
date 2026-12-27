# Class 11-12 Physics First Paper (English Version) — Chapter 2: Vector

## Editorial Note
আসসালামু আলাইকুম। Welcome to Megamind Educare. This chapter is original study material for English Version learners, with Bangla support where helpful. It is not a copy or translation of any textbook. Numerical examples are fictional practice values created for learning. Anything not verifiable from standard physics is marked unverified rather than stated as fact.

**Safety note:** Vector practicals here use paper, ruler, protractor, and (with teacher supervision) spring balances. Never pull spring balances beyond their marked limit, and keep pointed drawing tools away from eyes and skin.

## Introduction
"Walk 5 metres" is incomplete — 5 metres *which way*? Many physical quantities need direction as well as size: displacement, velocity, force. These are vectors, and they do not add like ordinary numbers. Walking 3 m east then 4 m north leaves you 5 m from the start, not 7 m. This chapter teaches how to draw, add, split, and multiply vectors — tools used in every later chapter of mechanics, and in electricity and magnetism too.

## Learning Outcomes
After studying this chapter, you will be able to:
1. Distinguish scalar and vector quantities with examples.
2. Represent vectors graphically and with unit vectors î, ĵ, k̂.
3. Add vectors by triangle, parallelogram, and polygon laws.
4. Resolve a vector into rectangular components.
5. Calculate resultant magnitude and direction analytically.
6. Use dot (scalar) product and find the angle between vectors.
7. Use cross (vector) product, its magnitude, and direction.
8. Apply vectors to relative velocity and simple motion problems.

---

## Lesson 1: Scalar and Vector Quantities

### Objective
Classify quantities as scalar or vector and represent a vector by magnitude, direction, and unit vector.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Scalar | স্কেলার / অদিক রাশি |
| Vector | ভেক্টর / সদিক রাশি |
| Magnitude | মান |
| Direction | দিক |
| Displacement | সরণ |

### Explanation
A **scalar** has magnitude only: mass, time, temperature, speed, energy. A **vector** has magnitude *and* direction and obeys vector addition: displacement, velocity, acceleration, force, momentum.

| Scalar | Vector |
|---|---|
| Distance (5 m) | Displacement (5 m east) |
| Speed (10 m s⁻¹) | Velocity (10 m s⁻¹ north) |
| Mass (2 kg) | Weight/force (20 N downward) |
| Energy (100 J) | Momentum (kg m s⁻¹, directed) |

A vector is drawn as an arrow: length ∝ magnitude, arrowhead = direction. A **unit vector** has magnitude 1 and shows direction only: â = **A**/|**A**|. Along axes: î (x), ĵ (y), k̂ (z). Any vector: **A** = Aₓî + A_yĵ + A_zk̂, with |**A**| = √(Aₓ²+A_y²+A_z²). Equal vectors have same magnitude and direction; a negative vector −**A** reverses direction.

**Bangla Tips:** দিক ছাড়া অর্থ সম্পূর্ণ না হলে ভেক্টর। Speed স্কেলার, velocity ভেক্টর — এই জোড়াটা পরীক্ষায় বারবার আসে।

### Definition / Formula Box
> **Vector:** Quantity with magnitude and direction, added by vector laws.
> Unit vector â = **A**/|**A**|; |**A**| = √(Aₓ² + A_y² + A_z²).

### Worked Examples (fictional practice)
**Example 1.** **A** = 3î + 4ĵ (units m). Magnitude and unit vector? *Answer:* |**A**| = √(9+16) = 5 m. â = (3î+4ĵ)/5 = 0.6î + 0.8ĵ. ✔ Check: 0.6²+0.8² = 1.0.
**Example 2.** Classify: pressure, force, work, velocity. *Answer:* Scalars: pressure, work. Vectors: force, velocity. ✔ (Pressure acts in all directions at a point; it is scalar.)
**Example 3.** **B** = 6î − 8ĵ N. Find |**B**| and direction angle below x-axis. *Answer:* |**B**| = √(36+64) = 10 N. tanθ = 8/6 → θ ≈ 53.1° below +x axis. ✔

### Diagram (svg-spec)
```svg-spec
type: vector-arrow
title: "Vector A = 3î + 4ĵ"
elements: ["x and y axes", "arrow from origin to (3,4)", "dashed components 3 and 4", "angle θ marked"]
style: grid, labelled arrow, no human figures
```

### Safe Practical Task
On graph paper, draw a 6 cm arrow at 30° using ruler and protractor; label magnitude using scale 1 cm = 1 m. Keep protractor flat; no sharp compass needed.

### ⚠ Common Mistakes
- Calling distance a vector (it is scalar; displacement is vector).
- Forgetting direction in a vector answer.
- Unit vector with magnitude not equal to 1.

### Try Yourself
1. |2î − 2ĵ + k̂|? *(Answer: √(4+4+1) = 3.)*
2. Is electric current scalar or vector? *(Answer: Scalar in this course treatment — it does not obey vector addition.)*

---

## Lesson 2: Addition of Vectors — Triangle, Parallelogram, Polygon

### Objective
Add vectors graphically and by the parallelogram law formula for resultant magnitude and direction.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Resultant | লব্ধি |
| Parallelogram | সামান্তরিক |
| Polygon | বহুভুজ |
| Resultant direction | লব্ধির দিক |
| Equilibrium | সাম্যাবস্থা |

### Explanation
**Triangle law:** Place tail of second vector at head of first; resultant goes from first tail to second head.
**Parallelogram law:** Two vectors from one point form adjacent sides; diagonal = resultant.
**Polygon law:** Many vectors head-to-tail; resultant closes the polygon. If the polygon closes by itself, resultant is zero — equilibrium.

| Angle between A and B | Resultant R |
|---|---|
| 0° (same direction) | A + B (maximum) |
| 90° | √(A²+B²) |
| 180° (opposite) | \|A − B\| (minimum) |
| General θ | √(A²+B²+2AB cosθ) |

Direction: tanφ = B sinθ / (A + B cosθ), φ measured from **A**.

**Bangla Tips:** ভেক্টর যোগে সাধারণ যোগ চলে না — কোণের উপর নির্ভর করে। 3 আর 4 লম্ব হলে লব্ধি 5, 7 নয়।

### Definition / Formula Box
> R = √(A² + B² + 2AB cosθ); tanφ = B sinθ/(A + B cosθ).
> Subtraction: **A** − **B** = **A** + (−**B**).

### Worked Examples (fictional practice)
**Example 1.** Forces 3 N east and 4 N north act together. Resultant? *Answer:* R = √(9+16) = 5 N; tanφ = 4/3 → φ ≈ 53.1° north of east. ✔
**Example 2.** A = 5, B = 5, θ = 60°. *Answer:* R = √(25+25+2·25·0.5) = √75 ≈ 8.66 (same unit). ✔ Between 0 and 10, sensible.
**Example 3.** Two equal forces F give resultant F. Find θ. *Answer:* F² = F²+F²+2F²cosθ → cosθ = −½ → θ = 120°. ✔

### Diagram (svg-spec)
```svg-spec
type: parallelogram-diagram
title: "Parallelogram Law of Vector Addition"
elements: ["vectors A and B from origin", "dashed parallel sides", "diagonal R", "angle θ and φ marked"]
style: clean geometry, no human figures
```

### Safe Practical Task
Draw two arrows (5 cm east, 12 cm north) head-to-tail on paper; measure closing side. Expected 13 cm (5-12-13 triangle).

### ⚠ Common Mistakes
- Adding magnitudes directly regardless of angle.
- Measuring φ from the wrong vector.
- Using cosθ with the supplement angle inconsistently — θ is angle between vectors placed tail-to-tail in the formula.

### Try Yourself
1. A=8, B=6, θ=90°: R? *(Answer: 10.)*
2. Maximum and minimum resultant of 7 and 3? *(Answer: 10 and 4.)*

---

## Lesson 3: Resolution of Vectors into Components

### Objective
Resolve vectors into rectangular components, add by components, and reconstruct magnitude/direction.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Component | উপাংশ |
| Resolve | বিভাজন করা |
| Rectangular | আয়ত / লম্ব |
| Axis | অক্ষ |
| Projection | অভিক্ষেপ |

### Explanation
Any vector splits into perpendicular components: Aₓ = A cosθ, A_y = A sinθ (θ from x-axis). Components along the same axis add like scalars — this is the most reliable method for many vectors.

| Step | Action |
|---|---|
| 1 | Choose x (east) and y (north) axes |
| 2 | Resolve each vector: Aₓ = A cosθ, A_y = A sinθ (watch signs) |
| 3 | Add: Rₓ = ΣAₓ, R_y = ΣA_y |
| 4 | R = √(Rₓ²+R_y²), tanφ = R_y/Rₓ |

Signs: east/north positive, west/south negative (by convention chosen). A vector in the third quadrant has both components negative.

**Bangla Tips:** Component পদ্ধতি সবচেয়ে নিরাপদ — চিহ্ন (+/−) ঠিক রাখলেই হিসাব মিলে যায়। cos সবসময় কোণ-সংলগ্ন অক্ষের সাথে।

### Definition / Formula Box
> Aₓ = A cosθ, A_y = A sinθ; R = √(Rₓ²+R_y²); φ = tan⁻¹(R_y/Rₓ) (check quadrant).

### Worked Examples (fictional practice)
**Example 1.** Force 20 N at 30° above horizontal. Components? *Answer:* Fₓ = 20cos30° = 17.3 N; F_y = 20sin30° = 10 N. ✔ Check: √(17.3²+10²) ≈ 20.0.
**Example 2.** **A** = 2î+3ĵ, **B** = −î+4ĵ. Sum? *Answer:* **A**+**B** = î+7ĵ; magnitude √50 ≈ 7.07. ✔
**Example 3.** Displacement 10 m east, then 10 m north, then 10 m west. Net? *Answer:* Rₓ = 10−10 = 0; R_y = 10; resultant 10 m north. ✔

### Diagram (svg-spec)
```svg-spec
type: component-diagram
title: "Resolving a Vector into Components"
elements: ["vector A at angle θ", "dashed drops to axes", "labels A cosθ and A sinθ"]
style: right-triangle geometry, no human figures
```

### Safe Practical Task
Walk (in an open safe area) 4 steps east, 3 steps north; mark start/end with chalk or paper. Measure straight-line distance in steps; compare with 5.

### ⚠ Common Mistakes
- Swapping sin and cos (cos goes with adjacent axis).
- Dropping negative signs for west/south components.
- tan⁻¹ giving angle in wrong quadrant.

### Try Yourself
1. 50 N at 60° from x-axis: components? *(Answer: 25 N, 43.3 N.)*
2. Rₓ = −3, R_y = 4: R and quadrant? *(Answer: 5, second quadrant.)*

---

## Lesson 4: Dot (Scalar) Product

### Objective
Compute dot product, use it for angle between vectors, work, and perpendicularity test.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Dot product | ডট গুণন / স্কেলার গুণন |
| Projection | অভিক্ষেপ |
| Perpendicular | লম্ব |
| Work | কাজ |
| Cosine | কোসাইন |

### Explanation
The dot product multiplies two vectors into a **scalar**: **A**·**B** = AB cosθ. In components: **A**·**B** = AₓBₓ + A_yB_y + A_zB_z. It measures how much one vector lies along another — the projection of **A** on **B** is A cosθ.

| θ | **A**·**B** | Meaning |
|---|---|---|
| 0° | AB | Fully aligned |
| 90° | 0 | Perpendicular |
| 180° | −AB | Opposite |
| Acute | Positive | Same general direction |
| Obtuse | Negative | Opposite general direction |

Physics use: Work W = **F**·**s** = Fs cosθ. Force perpendicular to displacement does no work.

**Bangla Tips:** Dot product-এর উত্তর স্কেলার (দিক নেই)। শূন্য হলে ভেক্টর দুটি লম্ব — পরীক্ষার প্রিয় প্রশ্ন।

### Definition / Formula Box
> **A**·**B** = AB cosθ = AₓBₓ+A_yB_y+A_zB_z; cosθ = (**A**·**B**)/(AB).
> î·î = ĵ·ĵ = k̂·k̂ = 1; î·ĵ = ĵ·k̂ = k̂·î = 0.

### Worked Examples (fictional practice)
**Example 1.** **A** = 2î+3ĵ, **B** = 4î−ĵ. Dot product? *Answer:* 8−3 = 5. ✔ Scalar, no unit vector.
**Example 2.** Force 10 N at 60° to displacement 5 m. Work? *Answer:* W = 10×5×cos60° = 25 J. ✔
**Example 3.** Angle between **A** = î+ĵ and **B** = î−ĵ. *Answer:* **A**·**B** = 1−1 = 0 → θ = 90°. ✔ Perpendicular.

### Diagram (svg-spec)
```svg-spec
type: projection-diagram
title: "Dot Product as Projection"
elements: ["vectors A and B from origin", "dashed perpendicular from A tip to B line", "label A cosθ"]
style: geometry with angle arc, no human figures
```

### Safe Practical Task
On graph paper draw **A**=(4,0), **B**=(2,3) as arrows; estimate projection of **B** on x-axis (2 units) and verify **A**·**B** = 8 by components.

### ⚠ Common Mistakes
- Giving dot product a direction/unit vector.
- Using sinθ instead of cosθ.
- Forgetting î·ĵ = 0 in expansion.

### Try Yourself
1. (3î)·(2î+5ĵ)? *(Answer: 6.)*
2. **A**·**B** negative means θ is? *(Answer: Obtuse, >90°.)*

---

## Lesson 5: Cross (Vector) Product

### Objective
Compute cross product magnitude/direction, use determinant form, and apply to area and torque-type situations.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Cross product | ক্রস গুণন / ভেক্টর গুণন |
| Right-hand rule | ডান হাতের নিয়ম |
| Torque | টর্ক / বলের ভ্রামক |
| Parallelogram area | সামান্তরিকের ক্ষেত্রফল |
| Determinant | নির্ণায়ক |

### Explanation
The cross product gives a **vector** perpendicular to both inputs: |**A**×**B**| = AB sinθ, direction by right-hand rule (fingers curl from **A** to **B**, thumb = direction). Order matters: **A**×**B** = −(**B**×**A**).

| θ | \|**A**×**B**\| |
|---|---|
| 0° or 180° | 0 (parallel vectors) |
| 90° | AB (maximum) |
| General | AB sinθ = area of parallelogram |

Component form (determinant):
**A**×**B** = î(A_yB_z−A_zB_y) − ĵ(AₓB_z−A_zBₓ) + k̂(AₓB_y−A_yBₓ).
Unit vectors: î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ (cyclic); reversed order gives negative. Physics uses: torque **τ** = **r**×**F**, angular momentum, magnetic force.

**Bangla Tips:** Cross-এর উত্তর ভেক্টর, দিক ডান হাতের নিয়মে। ক্রম উল্টালে চিহ্ন উল্টায় — **A**×**B** ≠ **B**×**A**।

### Definition / Formula Box
> |**A**×**B**| = AB sinθ; direction ⊥ to both, right-hand rule.
> Area of parallelogram = |**A**×**B**|; area of triangle = ½|**A**×**B**|.

### Worked Examples (fictional practice)
**Example 1.** **A** = 2î, **B** = 3ĵ. Cross product? *Answer:* 2×3(î×ĵ) = 6k̂. Magnitude 6. ✔
**Example 2.** A = 4, B = 5, θ = 30°. |**A**×**B**|? *Answer:* 4×5×sin30° = 10. ✔
**Example 3.** **A** = î+2ĵ, **B** = 3î−ĵ. Find **A**×**B**. *Answer:* k̂ component = (1)(−1)−(2)(3) = −7 → **A**×**B** = −7k̂. ✔ (2D vectors give only k̂ component.)

### Diagram (svg-spec)
```svg-spec
type: cross-product-diagram
title: "A × B Perpendicular to Both"
elements: ["parallelogram from A and B", "vertical arrow labelled A×B", "angle θ marked"]
style: pseudo-3D line drawing, no human figures or hands
```

### Safe Practical Task
Draw parallelogram with sides 6 cm and 4 cm at 90° on graph paper; count squares for area (24 cm²) and compare with |**A**×**B**| = 6×4×sin90° = 24.

### ⚠ Common Mistakes
- Using cosθ (that is dot product).
- Ignoring order/sign.
- Saying cross product of parallel vectors is maximum — it is zero.

### Try Yourself
1. ĵ×î = ? *(Answer: −k̂.)*
2. A=10, B=2, θ=90°: |**A**×**B**|? *(Answer: 20.)*

---

## Lesson 6: Relative Velocity and Vector Applications

### Objective
Apply vector subtraction to relative velocity and solve simple motion/force application problems.

### Key Words
| English | বাংলা অর্থ |
|---|---|
| Relative velocity | আপেক্ষিক বেগ |
| Observer | পর্যবেক্ষক |
| Upstream | স্রোতের বিপরীতে |
| Downstream | স্রোতের অনুকূলে |
| Resultant velocity | লব্ধি বেগ |

### Explanation
Velocity depends on the observer. Velocity of A relative to B: **v**_AB = **v**_A − **v**_B. If both move same direction, relative speed is the difference; opposite directions, the sum. A boat crossing a river combines its own velocity with current velocity by vector addition; to land straight opposite, it must head partly upstream.

| Situation | Formula |
|---|---|
| A relative to B | **v**_AB = **v**_A − **v**_B |
| Boat downstream | v_boat + v_current |
| Boat upstream | v_boat − v_current |
| Rain + moving observer | Apparent rain velocity = **v**_rain − **v**_observer |

**Bangla Tips:** আপেক্ষিক বেগ = নিজের বেগ − পর্যবেক্ষকের বেগ (ভেক্টর বিয়োগ)। দিক এক হলে বিয়োগ, বিপরীত হলে যোগ।

### Definition / Formula Box
> **v**_AB = **v**_A − **v**_B. Time to cross river width d heading straight across: t = d/v_boat(across component).

### Worked Examples (fictional practice)
**Example 1.** Two fictional trains move same direction at 20 m s⁻¹ and 12 m s⁻¹. Relative speed? *Answer:* 20−12 = 8 m s⁻¹. ✔ Opposite directions would give 32 m s⁻¹.
**Example 2.** Boat speed in still water 5 m s⁻¹, current 3 m s⁻¹. Downstream/upstream speeds? *Answer:* 8 m s⁻¹ and 2 m s⁻¹. ✔
**Example 3.** Boat heads straight across a 100 m wide river at 5 m s⁻¹; current 3 m s⁻¹. Crossing time and drift? *Answer:* t = 100/5 = 20 s; drift = 3×20 = 60 m downstream. Resultant speed = √(25+9) ≈ 5.83 m s⁻¹. ✔

### Diagram (svg-spec)
```svg-spec
type: river-crossing-diagram
title: "Boat Crossing a River"
elements: ["two parallel banks", "boat velocity arrow across", "current arrow downstream", "resultant dashed arrow"]
style: top-view schematic, no human figures
```

### Safe Practical Task
On paper, draw velocity arrows for Example 3 to scale (1 cm = 1 m s⁻¹), complete the parallelogram, measure resultant (≈5.8 cm).

### ⚠ Common Mistakes
- Adding speeds when directions differ.
- Forgetting drift while crossing a river.
- Mixing up **v**_AB with **v**_BA (they are negatives).

### Try Yourself
1. A at 15 m s⁻¹ east, B at 15 m s⁻¹ west: A's velocity relative to B? *(Answer: 30 m s⁻¹ east.)*
2. Boat 4 m s⁻¹, current 4 m s⁻¹ upstream: ground speed? *(Answer: 0 — it holds position.)*

---

## Chapter Summary
Scalars need magnitude only; vectors need magnitude, direction, and vector addition. Resultants come from triangle/parallelogram/polygon laws or, most reliably, components. Dot product gives a scalar (AB cosθ) linked to work and projections; cross product gives a perpendicular vector (AB sinθ) linked to area and torque. Relative velocity is vector subtraction.

## Revision Points
- R = √(A²+B²+2AB cosθ); max A+B, min |A−B|.
- Components: Aₓ = A cosθ, A_y = A sinθ; mind signs/quadrant.
- **A**·**B** = AB cosθ = Σ components; zero ⇒ perpendicular.
- |**A**×**B**| = AB sinθ; order flips sign; parallel ⇒ zero.
- **v**_AB = **v**_A − **v**_B.

## Key Terms
Scalar, vector, unit vector, resultant, component, dot product, cross product, right-hand rule, relative velocity, equilibrium.

## Exam Tips
- Draw the vector diagram first; half the solution is the picture.
- State direction with every vector answer (angle + reference).
- Component method for 3+ vectors; formula method for 2.
- Check special cases (θ=0°, 90°, 180°) to catch formula slips.

---

## Practice / অনুশীলনী (10)
1. Classify: momentum, kinetic energy, acceleration, temperature. *(Answer: Vectors: momentum, acceleration. Scalars: kinetic energy, temperature.)*
2. |6î − 8ĵ|? *(Answer: 10.)*
3. Resultant of 9 N and 12 N at 90°. *(Answer: 15 N.)*
4. Components of 40 N at 30° above horizontal. *(Answer: 34.6 N, 20 N.)*
5. **A**=î+2ĵ+2k̂ magnitude? *(Answer: 3.)*
6. (2î+ĵ)·(î−3ĵ)? *(Answer: 2−3 = −1.)*
7. Angle if **A**·**B**=0, neither zero. *(Answer: 90°.)*
8. |**A**×**B**| for A=3, B=4, θ=90°. *(Answer: 12.)*
9. î×k̂ = ? *(Answer: −ĵ.)*
10. Trains opposite directions 25 and 15 m s⁻¹: relative speed. *(Answer: 40 m s⁻¹.)*

## MCQ (15) — with answers and explanations
1. Which is a vector? a) Speed b) Mass c) Displacement d) Energy. **Answer: c.** Displacement has direction.
2. |3î+4ĵ| equals — a) 7 b) 5 c) 1 d) 12. **Answer: b.** √(9+16)=5.
3. Resultant of 3 and 4 at 90° — a) 5 b) 7 c) 1 d) 12. **Answer: a.** √(9+16)=5.
4. Maximum resultant of 6 and 4 — a) 2 b) 24 c) 5 d) 10. **Answer: d.** Same direction: 6+4.
5. **A**·**B** = 0 (non-zero vectors) means — a) parallel b) equal c) perpendicular d) opposite. **Answer: c.** cos90°=0.
6. Work W = Fs cosθ uses — a) cross product b) dot product c) division d) polygon law. **Answer: b.** **F**·**s**.
7. |**A**×**B**| is maximum when θ = — a) 90° b) 0° c) 180° d) 45°. **Answer: a.** sin90°=1.
8. î×ĵ equals — a) 0 b) 1 c) −k̂ d) k̂. **Answer: d.** Cyclic order.
9. Component Aₓ (θ from x-axis) — a) A sinθ b) A tanθ c) A cosθ d) A/θ. **Answer: c.** Adjacent component.
10. Unit vector magnitude — a) 0 b) 1 c) variable d) 10. **Answer: b.** By definition.
11. **A**×**B** equals — a) −(**B**×**A**) b) **B**×**A** c) AB cosθ d) 0 always. **Answer: a.** Order flips sign.
12. Boat upstream speed (boat 7, current 2) m s⁻¹ — a) 9 b) 14 c) 3.5 d) 5. **Answer: d.** 7−2=5.
13. Area of parallelogram from **A**, **B** — a) **A**·**B** b) AB cosθ c) |**A**×**B**| d) A+B. **Answer: c.** AB sinθ.
14. **v**_AB equals — a) **v**_A+**v**_B b) **v**_A−**v**_B c) **v**_B−**v**_A d) zero. **Answer: b.** Relative velocity definition.
15. Polygon of vectors closes itself ⇒ resultant — a) zero b) maximum c) equal to longest side d) undefined. **Answer: a.** Equilibrium condition.

*Answer distribution check: a=4 (Q3,7,11,15), b=4 (Q2,6,10,14), c=4 (Q1,5,9,13), d=3 (Q4,8,12).*

## Short Questions (8) — with answers
1. Why is electric current treated as scalar here? *(Answer: It does not obey vector addition laws; direction is along wire, addition is algebraic at a junction.)*
2. State triangle law. *(Answer: Two vectors head-to-tail; resultant from first tail to second head.)*
3. When is resultant minimum? *(Answer: Vectors opposite, θ=180°, R=|A−B|.)*
4. Difference between dot and cross product results. *(Answer: Dot → scalar AB cosθ; cross → vector AB sinθ perpendicular to both.)*
5. Why does perpendicular force do no work? *(Answer: W=Fs cos90°=0.)*
6. What does negative dot product indicate? *(Answer: Angle between vectors is obtuse.)*
7. Define unit vector. *(Answer: Vector of magnitude 1 indicating direction only.)*
8. Why head upstream to land opposite? *(Answer: Upstream component cancels current drift.)*

## Creative Questions (3)
### Creative 1
*Stem (fictional practice):* Two ropes pull a box: 30 N east and 40 N north.
a) Define resultant. *(Answer: Single vector equivalent to combined effect.)*
b) Why can't forces be added as 30+40=70 N? *(Answer: Directions differ; vector addition depends on angle.)*
c) Find resultant magnitude/direction. *(Answer: R=√(900+1600)=50 N; tanφ=40/30, φ≈53.1° north of east.)*
d) A third rope pulls 50 N at 53.1° south of west. Analyse motion. *(Answer: It exactly cancels resultant; net force zero, box in equilibrium — stays at rest or moves with constant velocity.)*

### Creative 2
*Stem (fictional practice):* **A** = 2î+3ĵ, **B** = 4î−2ĵ (units N).
a) What is a unit vector? *(Answer: Magnitude-1 direction vector.)*
b) Explain î·ĵ=0. *(Answer: î⊥ĵ, cos90°=0, so dot product zero.)*
c) Find **A**·**B** and angle between them. *(Answer: **A**·**B**=8−6=2. |A|=√13≈3.61, |B|=√20≈4.47. cosθ=2/(3.61×4.47)≈0.124, θ≈82.9°.)*
d) Find **A**×**B** and interpret. *(Answer: k̂ comp = (2)(−2)−(3)(4)=−16, so **A**×**B**=−16k̂; magnitude 16 = parallelogram area, direction into page (−z) by right-hand rule.)*

### Creative 3
*Stem (fictional practice):* A fictional boat (5 m s⁻¹ in still water) crosses a 60 m wide river, current 4 m s⁻¹.
a) Define relative velocity. *(Answer: Velocity of one object as measured by another observer.)*
b) Why does the boat drift if headed straight across? *(Answer: Current adds downstream component; resultant is diagonal.)*
c) Heading straight across: time and drift. *(Answer: t=60/5=12 s; drift=4×12=48 m.)*
d) To land directly opposite, find heading angle and crossing time. *(Answer: Upstream component must cancel current: 5 sinθ=4 (θ from straight-across line toward upstream) → sinθ=0.8, θ≈53.1°. Across component=5cos53.1°=3 m s⁻¹; t=60/3=20 s. Longer time, no drift — trade-off analysed.)*

---
*Unverified note: None. All formulas are standard vector algebra; numerical values are fictional practice.*
