# Class 11-12 Physics First Paper (English Version, Science)
## Chapter 6: Gravitation and Gravity

> **Editorial Note:** আসসালামু আলাইকুম। This chapter is original Megamind learning material written in English with Bangla support for English Version students. It is not a copy or translation of any textbook. Numerical examples are original practice examples; imaginary situations are marked as *fictional practice*. Standard constants used: $G = 6.674\times10^{-11}\ \text{N m}^2\text{kg}^{-2}$, $g = 9.8\ \text{m s}^{-2}$ at Earth's surface, mass of Earth $M_E \approx 5.97\times10^{24}\ \text{kg}$, radius of Earth $R_E \approx 6.37\times10^6\ \text{m}$.

## Introduction

Why does a mango fall down, why does the Moon circle Earth, and why do satellites not fall straight to the ground? One universal attraction — **gravitation** — explains all of these. **Gravity** is the special case of gravitation near a planet, giving objects weight and acceleration $g$. In this chapter we study Newton's law of gravitation, variation of $g$, gravitational field and potential, Kepler's laws, artificial satellites, escape velocity, and weightlessness.

## Learning Outcomes

After studying this chapter, you will be able to:

1. State Newton's law of universal gravitation and use $G$ correctly.
2. Distinguish mass from weight and calculate $g$ from $GM/R^2$.
3. Explain how $g$ varies with altitude, depth, and latitude (qualitatively/quantitatively as appropriate).
4. Define gravitational field strength, potential, and potential energy.
5. State Kepler's three laws and apply the third law.
6. Calculate orbital velocity and period of a satellite, including geostationary satellites.
7. Calculate escape velocity and explain weightlessness.
8. Solve exam-style numerical and creative questions with correct units.

---

## Lesson 6.1: Newton's Law of Universal Gravitation

### Objective
To state and apply the inverse-square law of gravitation between two masses.

### Key Words
| Word | Bangla meaning |
|---|---|
| Gravitation | মহাকর্ষ |
| Universal constant | সার্বজনীন ধ্রুবক |
| Inverse square | ব্যস্ত বর্গ |
| Attractive force | আকর্ষণ বল |
| Centre to centre | কেন্দ্র থেকে কেন্দ্রে দূরত্ব |

### Explanation

Every mass attracts every other mass. For two point masses $m_1$ and $m_2$ separated by distance $r$ (centre to centre):

$$F = G\frac{m_1 m_2}{r^2}$$

$G = 6.674\times10^{-11}\ \text{N m}^2\text{kg}^{-2}$ is the universal gravitational constant — the same everywhere in the universe. The force is always attractive, acts along the line joining the masses, and forms an action–reaction pair. Because $G$ is tiny, attraction between everyday objects is unnoticeably small; it becomes important when at least one mass is huge, like Earth.

If distance doubles, force becomes one-fourth; if distance halves, force becomes four times.

| Change | Effect on $F$ |
|---|---|
| $r \rightarrow 2r$ | $F \rightarrow F/4$ |
| $r \rightarrow r/2$ | $F \rightarrow 4F$ |
| $m_1 \rightarrow 2m_1$ | $F \rightarrow 2F$ |
| Both masses doubled | $F \rightarrow 4F$ |

**Bangla Tips:** দূরত্বের বর্গ হরে থাকে — দূরত্ব দ্বিগুণ হলে বল চার ভাগের এক ভাগ। $r$ সবসময় কেন্দ্র থেকে কেন্দ্রে মাপো।

### Formula Box
> $F=G\dfrac{m_1m_2}{r^2}$,  $G=6.674\times10^{-11}\ \text{N m}^2\text{kg}^{-2}$

### Worked Examples
1. Find the attraction between two $1.0\ \text{kg}$ masses $1.0\ \text{m}$ apart.
   **Solution:** $F = 6.674\times10^{-11}\times1\times1/1 = 6.67\times10^{-11}\ \text{N}$ — extremely small. ✔
2. *(Fictional practice)* Masses $10\ \text{kg}$ and $20\ \text{kg}$ are $2.0\ \text{m}$ apart. Find $F$.
   **Solution:** $F = 6.674\times10^{-11}\times(10\times20)/4 = 6.674\times10^{-11}\times50 \approx 3.34\times10^{-9}\ \text{N}$. ✔
3. The distance between two masses is tripled. By what factor does $F$ change?
   **Solution:** $F\propto1/r^2$, so $F$ becomes $1/9$ of its original value. ✔

### Diagram (svg-spec)
```svg-spec
Canvas 640x300, white background. Two circles labelled m1 (left) and m2 (right). Double-headed dashed line between centres labelled "r". Arrow from m1 toward m2 labelled "F", arrow from m2 toward m1 labelled "F". Caption inside: "Equal and opposite attraction". No human figures or faces.
```

### Safe Practical Task
Observe (do not drop from height) a light ball rolling off a low table edge onto a soft surface in a clear area, and note it curves downward. Keep heights low, keep people clear, and never drop heavy objects.

### ⚠ Common Mistakes
- Using surface-to-surface distance instead of centre-to-centre.
- Forgetting to square $r$.
- Confusing $G$ (universal constant) with $g$ (local acceleration).

### Try Yourself
Two masses attract with force $F$. If both masses are doubled at same distance, new force?
**Answer:** $4F$.

---

## Lesson 6.2: Acceleration Due to Gravity, Mass and Weight

### Objective
To relate $g$ to $G$, $M$, $R$ and distinguish mass from weight, including variation of $g$.

### Key Words
| Word | Bangla meaning |
|---|---|
| Acceleration due to gravity | অভিকর্ষজ ত্বরণ |
| Mass | ভর |
| Weight | ওজন |
| Altitude | উচ্চতা (পৃষ্ঠ থেকে) |
| Latitude | অক্ষাংশ |

### Explanation

Near a planet, gravitation produces acceleration $g$ toward its centre. For Earth, comparing $mg = GM_Em/R_E^2$:

$$g = \frac{GM_E}{R_E^2} \approx 9.8\ \text{m s}^{-2}$$

**Mass** (kg) is amount of matter, same everywhere. **Weight** $W=mg$ (newton) depends on local $g$ — smaller on the Moon ($g\approx1.62\ \text{m s}^{-2}$).

At altitude $h$ above the surface: $g_h = \dfrac{GM}{(R+h)^2} = g\left(\dfrac{R}{R+h}\right)^2$. At depth $d$ inside a uniform Earth (model), $g$ decreases approximately linearly: $g_d \approx g\left(1-\dfrac{d}{R}\right)$, reaching zero at the centre in this model. Also, $g$ is slightly larger at the poles than at the equator because Earth is slightly flattened and rotation reduces effective $g$ at the equator.

| Place | Approx. $g$ (m s$^{-2}$) |
|---|---|
| Earth surface | 9.8 |
| Moon surface | 1.62 |
| Altitude $h=R_E$ | $9.8/4 = 2.45$ |
| Earth's centre (model) | 0 |

**Bangla Tips:** ভর সব জায়গায় এক, ওজন $g$-এর ওপর নির্ভর করে। চাঁদে ওজন কম, ভর একই।

### Formula Box
> $g=\dfrac{GM}{R^2}$  |  $W=mg$  |  $g_h=g\left(\dfrac{R}{R+h}\right)^2$

### Worked Examples
1. Estimate $g$ from $G$, $M_E$, $R_E$.
   **Solution:** $g = (6.674\times10^{-11})(5.97\times10^{24})/(6.37\times10^6)^2 \approx 9.8\ \text{m s}^{-2}$. ✔
2. Weight of a $50\ \text{kg}$ person on Earth and on the Moon ($g_{\text{Moon}}=1.62$).
   **Solution:** Earth: $50\times9.8=490\ \text{N}$. Moon: $50\times1.62=81\ \text{N}$. Mass stays $50\ \text{kg}$. ✔
3. *(Fictional practice)* Find $g$ at altitude $h=R_E$.
   **Solution:** $g_h = 9.8\times(1/2)^2 = 2.45\ \text{m s}^{-2}$. ✔

### Diagram (svg-spec)
```svg-spec
Canvas 640x380. Large circle labelled "Earth, radius R". Point on surface with arrow toward centre labelled "g". Point above surface at distance h with smaller arrow labelled "g_h < g". Dashed line from centre to surface point labelled "R", extension labelled "h". No human figures or faces.
```

### Safe Practical Task
Use a bathroom scale (if available) to find your mass and calculate your weight in newtons. Do this on a flat, dry floor; do not jump on the scale or lift heavy objects to test it.

### ⚠ Common Mistakes
- Giving weight in kilograms instead of newtons.
- Using $h$ instead of $(R+h)$ in the denominator.
- Saying mass changes on the Moon.

### Try Yourself
Weight of a $60\ \text{kg}$ mass on Earth?
**Answer:** $W=60\times9.8=588\ \text{N}$.

---

## Lesson 6.3: Gravitational Field, Potential and Potential Energy

### Objective
To define field strength, gravitational potential, and potential energy with sign conventions.

### Key Words
| Word | Bangla meaning |
|---|---|
| Field strength | ক্ষেত্র প্রাবল্য |
| Gravitational potential | মহাকর্ষীয় বিভব |
| Potential energy | বিভব শক্তি |
| Infinity | অসীম |
| Per unit mass | একক ভর প্রতি |

### Explanation

A mass creates a **gravitational field** around it. Field strength at a point is force per unit mass placed there:

$$E_g = \frac{F}{m} = \frac{GM}{r^2}$$

Near Earth's surface, $E_g = g \approx 9.8\ \text{N kg}^{-1}$ (same numerical value as acceleration, different unit meaning).

**Gravitational potential** $V$ is potential energy per unit mass, with zero chosen at infinity:

$$V = -\frac{GM}{r}, \qquad U = mV = -\frac{GMm}{r}$$

The negative sign means work must be done by an external agent to move a mass from $r$ to infinity. Near the surface, changes in $U$ for small height changes reduce to the familiar $\Delta U = mgh$ from Chapter 5.

| Quantity | Formula | Unit |
|---|---|---|
| Field strength $E_g$ | $GM/r^2$ | N kg$^{-1}$ |
| Potential $V$ | $-GM/r$ | J kg$^{-1}$ |
| Potential energy $U$ | $-GMm/r$ | J |

**Bangla Tips:** বিভব ঋণাত্মক কারণ শূন্য ধরা হয় অসীমে। পৃষ্ঠের কাছে ছোট উচ্চতায় $\Delta U = mgh$ ব্যবহার করা যায়।

### Formula Box
> $E_g=\dfrac{GM}{r^2}$  |  $V=-\dfrac{GM}{r}$  |  $U=-\dfrac{GMm}{r}$

### Worked Examples
1. Gravitational field strength at Earth's surface.
   **Solution:** $E_g = GM_E/R_E^2 \approx 9.8\ \text{N kg}^{-1}$, directed toward Earth's centre. ✔
2. Gravitational potential at Earth's surface.
   **Solution:** $V=-GM_E/R_E = -(6.674\times10^{-11})(5.97\times10^{24})/(6.37\times10^6) \approx -6.25\times10^7\ \text{J kg}^{-1}$. ✔
3. *(Fictional practice)* Potential energy of a $1.0\ \text{kg}$ mass at Earth's surface (zero at infinity).
   **Solution:** $U=mV\approx-6.25\times10^7\ \text{J}$. ✔ Unit: kg × J/kg = J.

### Diagram (svg-spec)
```svg-spec
Canvas 640x360. Central circle labelled "M". Concentric dashed circles around it labelled "field lines point inward" with small inward arrows. Point at distance r labelled "test mass m", arrow toward M labelled "F = mE_g". No human figures or faces.
```

### Safe Practical Task
Stretch a rubber band gently and release it onto a table (not toward anyone) to feel stored energy converting to motion — an analogy for potential energy. Keep it light and safe; do not aim at eyes.

### ⚠ Common Mistakes
- Dropping the negative sign in $V$ and $U$ (with zero at infinity).
- Confusing $V$ (J/kg) with $U$ (J).
- Using $mgh$ for large distances where $g$ changes significantly.

### Try Yourself
If $V=-4.0\times10^7\ \text{J kg}^{-1}$ at a point, what is $U$ for $2.0\ \text{kg}$ there?
**Answer:** $U=mV=-8.0\times10^7\ \text{J}$.

---

## Lesson 6.4: Kepler's Laws of Planetary Motion

### Objective
To state Kepler's three laws and apply the period–radius relation.

### Key Words
| Word | Bangla meaning |
|---|---|
| Orbit | কক্ষপথ |
| Ellipse | উপবৃত্ত |
| Focus | ফোকাস |
| Period | পর্যায়কাল |
| Semi-major axis | অর্ধ-মুখ্য অক্ষ |

### Explanation

Kepler described planetary motion with three laws:

1. **First law (orbits):** Each planet moves in an ellipse with the Sun at one focus.
2. **Second law (areas):** The line joining planet to Sun sweeps equal areas in equal times — so a planet moves faster when nearer the Sun.
3. **Third law (periods):** $T^2 \propto a^3$, where $T$ is orbital period and $a$ is semi-major axis. For circular orbits around mass $M$: $T^2 = \dfrac{4\pi^2}{GM}r^3$.

Newton later showed these laws follow from the inverse-square law of gravitation.

| Law | Statement in brief | Consequence |
|---|---|---|
| 1st | Elliptical orbit, Sun at focus | Distance from Sun varies |
| 2nd | Equal areas in equal times | Speed varies along orbit |
| 3rd | $T^2\propto a^3$ | Farther planets take longer |

**Bangla Tips:** তৃতীয় সূত্রে $T^2$ আর $a^3$ — বর্গ আর ঘন উল্টে ফেলো না।

### Formula Box
> $T^2=\dfrac{4\pi^2}{GM}r^3$ (circular orbit)  |  $\dfrac{T_1^2}{T_2^2}=\dfrac{a_1^3}{a_2^3}$

### Worked Examples
1. *(Fictional practice)* A planet's orbital radius is 4 times Earth's. Compare periods.
   **Solution:** $T\propto a^{3/2}$, so $T/T_E = 4^{3/2}=8$. Period is 8 Earth years. ✔
2. Two satellites orbit Earth with radii $r$ and $9r$ (fictional practice). Ratio of periods?
   **Solution:** $T_2/T_1 = 9^{3/2}=27$. ✔
3. If a satellite's period is 8 times another's (same central mass), compare radii.
   **Solution:** $a\propto T^{2/3}$; ratio $=8^{2/3}=4$. Radius is 4 times larger. ✔

### Diagram (svg-spec)
```svg-spec
Canvas 640x360. Ellipse centred, small circle at one focus labelled "Sun". Planet dot on ellipse near Sun and another far, with two shaded triangular sectors of equal area labelled "equal areas in equal times". No human figures or faces.
```

### Safe Practical Task
Draw an ellipse using two pins and a loop of string on paper (adult supervision for pins; keep pins away from skin and store safely after). Mark one focus as the "Sun". Alternatively, draw the ellipse freehand and label foci — safer and sufficient.

### ⚠ Common Mistakes
- Writing $T^3\propto a^2$ (reversed powers).
- Placing the Sun at the centre of the ellipse instead of a focus.
- Thinking orbital speed is constant in an elliptical orbit.

### Try Yourself
Orbital radius doubles; period multiplies by?
**Answer:** $2^{3/2}=2\sqrt2\approx2.83$ times.

---

## Lesson 6.5: Artificial Satellites and Geostationary Orbit

### Objective
To calculate orbital velocity and period, and explain geostationary satellites.

### Key Words
| Word | Bangla meaning |
|---|---|
| Satellite | উপগ্রহ |
| Orbital velocity | কক্ষীয় বেগ |
| Centripetal force | কেন্দ্রমুখী বল |
| Geostationary | ভূস্থির |
| Equatorial plane | বিষুবীয় তল |

### Explanation

A satellite in circular orbit is in continuous free fall: gravity provides the centripetal force.

$$\frac{GMm}{r^2}=\frac{mv^2}{r}\ \Rightarrow\ v=\sqrt{\frac{GM}{r}}, \qquad T=\frac{2\pi r}{v}=2\pi\sqrt{\frac{r^3}{GM}}$$

Here $r=R+h$ is distance from Earth's centre. Just above the surface, $v\approx\sqrt{gR}\approx7.9\ \text{km s}^{-1}$ and $T\approx84$ minutes (idealised, ignoring atmosphere — real low satellites orbit higher).

A **geostationary satellite** orbits above the equator, in the same direction as Earth's rotation, with period equal to Earth's rotation period (about 24 h; precisely one sidereal day, $\approx$23 h 56 min). Its orbital radius is about $42\,164\ \text{km}$ from Earth's centre, i.e. altitude about $35\,786\ \text{km}$ above the equator, so it appears fixed over one point — ideal for communication and weather watching.

| Orbit | Altitude (approx.) | Period (approx.) | Use |
|---|---|---|---|
| Low Earth orbit | a few hundred km | ~90 min | Imaging, space station |
| Geostationary | 35,786 km | ~24 h | Communication, weather |

**Bangla Tips:** উপগ্রহ আসলে ক্রমাগত মুক্ত পতনে আছে — অভিকর্ষই কেন্দ্রমুখী বল জোগায়। $r = R+h$ মনে রাখো।

### Formula Box
> $v=\sqrt{\dfrac{GM}{r}}$  |  $T=2\pi\sqrt{\dfrac{r^3}{GM}}$  |  $r=R+h$

### Worked Examples
1. Orbital speed just above Earth's surface (idealised).
   **Solution:** $v=\sqrt{gR}=\sqrt{9.8\times6.37\times10^6}\approx7.9\times10^3\ \text{m s}^{-1}=7.9\ \text{km s}^{-1}$. ✔
2. Period of that idealised orbit.
   **Solution:** $T=2\pi R/v = 2\pi(6.37\times10^6)/(7.9\times10^3)\approx5.07\times10^3\ \text{s}\approx84\ \text{min}$. ✔
3. *(Fictional practice)* A satellite orbits at $r=4R_E$. Compare its speed with surface-orbit speed.
   **Solution:** $v\propto1/\sqrt r$, so $v = 7.9/\sqrt4 \approx 3.95\ \text{km s}^{-1}$. ✔

### Diagram (svg-spec)
```svg-spec
Canvas 640x380. Earth circle centre labelled "Earth". Circular orbit around it with small satellite square, tangential arrow labelled "v", inward arrow labelled "gravity = centripetal force". Dashed radius line labelled "r = R + h". No human figures or faces.
```

### Safe Practical Task
Swing a soft ball on a string in a horizontal circle in an open, clear area (light ball only, keep distance from people and objects, stop if the string slips). Feel the inward pull — an analogy for centripetal force. Never use hard or heavy objects.

### ⚠ Common Mistakes
- Using altitude $h$ instead of orbital radius $r=R+h$.
- Thinking geostationary satellites are stationary in space — they move with Earth.
- Forgetting geostationary orbit must be equatorial and same direction as rotation.

### Try Yourself
Why does a satellite not need fuel to keep orbiting (ideal case)?
**Answer:** Gravity acts perpendicular to velocity, changing direction not speed; no friction in vacuum, so no work is needed to maintain speed.

---

## Lesson 6.6: Escape Velocity and Weightlessness

### Objective
To calculate escape velocity and explain apparent weightlessness.

### Key Words
| Word | Bangla meaning |
|---|---|
| Escape velocity | মুক্তি বেগ |
| Weightlessness | ভারহীনতা |
| Apparent weight | আপাত ওজন |
| Free fall | মুক্ত পতন |
| Lift (elevator) | লিফট |

### Explanation

**Escape velocity** is the minimum speed at which an object, projected from a planet's surface, can escape its gravity forever (reaching infinity with zero speed), ignoring air resistance. From energy conservation, $\tfrac12 mv_e^2 - GMm/R = 0$:

$$v_e=\sqrt{\frac{2GM}{R}}=\sqrt{2gR}\approx11.2\ \text{km s}^{-1}\ \text{for Earth}$$

It is $\sqrt2$ times the surface orbital speed and independent of the object's mass (and, ideally, of projection direction).

**Weightlessness** is apparent, not real: gravity still acts. In a freely falling lift or an orbiting satellite, the normal reaction becomes zero, so apparent weight $=0$. In a lift accelerating downward with acceleration $a$, apparent weight $=m(g-a)$; if $a=g$, it is zero. Astronauts float because they and their spacecraft fall together around Earth.

| Situation | Apparent weight |
|---|---|
| Lift at rest / constant velocity | $mg$ |
| Lift accelerating up ($a$) | $m(g+a)$ |
| Lift accelerating down ($a<g$) | $m(g-a)$ |
| Free fall / orbit | $0$ |

**Bangla Tips:** ভারহীনতা মানে অভিকর্ষ নেই নয় — স্বাভাবিক প্রতিক্রিয়া শূন্য। মুক্তি বেগ ভরের ওপর নির্ভর করে না।

### Formula Box
> $v_e=\sqrt{\dfrac{2GM}{R}}=\sqrt{2gR}$  |  Apparent weight $=m(g\pm a)$

### Worked Examples
1. Escape velocity from Earth.
   **Solution:** $v_e=\sqrt{2\times9.8\times6.37\times10^6}\approx1.12\times10^4\ \text{m s}^{-1}=11.2\ \text{km s}^{-1}$. ✔
2. Apparent weight of a $60\ \text{kg}$ person in a lift accelerating downward at $2.0\ \text{m s}^{-2}$.
   **Solution:** $W_{\text{app}}=60(9.8-2.0)=60\times7.8=468\ \text{N}$ (less than $588\ \text{N}$). ✔
3. *(Fictional practice)* A planet has $g$ and $R$ both double Earth's. Compare escape velocities.
   **Solution:** $v_e\propto\sqrt{gR}$; ratio $=\sqrt{2\times2}=2$. Escape velocity doubles. ✔

### Diagram (svg-spec)
```svg-spec
Canvas 640x360. Earth circle at bottom-left. Three curved trajectories from surface: one falling back labelled "v < v_e", one circular orbit labelled "orbital", one leaving outward labelled "v ≥ v_e escape". No human figures or faces.
```

### Safe Practical Task
In a lift (only with permission and normal use), notice the brief feeling of heaviness/lightness when it starts/stops. Do not jump in the lift, do not overload it, and follow building rules. Alternatively, discuss the feeling from memory.

### ⚠ Common Mistakes
- Saying gravity is zero in an orbiting satellite.
- Making escape velocity depend on the object's mass.
- Confusing escape velocity ($11.2\ \text{km s}^{-1}$) with orbital velocity ($7.9\ \text{km s}^{-1}$).

### Try Yourself
Apparent weight of $50\ \text{kg}$ person in free fall?
**Answer:** $0\ \text{N}$ (normal reaction zero), though gravity $mg=490\ \text{N}$ still acts.

---

## Chapter Summary
- $F=Gm_1m_2/r^2$; $G=6.674\times10^{-11}\ \text{N m}^2\text{kg}^{-2}$; always attractive, inverse-square.
- $g=GM/R^2\approx9.8\ \text{m s}^{-2}$; weight $=mg$; mass is constant.
- $g$ decreases with altitude and depth; slightly larger at poles than equator.
- Field $E_g=GM/r^2$; potential $V=-GM/r$; $U=-GMm/r$ (zero at infinity).
- Kepler: ellipse with Sun at focus; equal areas; $T^2\propto a^3$.
- Satellite: $v=\sqrt{GM/r}$, $T=2\pi\sqrt{r^3/GM}$; geostationary altitude $\approx35\,786\ \text{km}$.
- Escape velocity $\sqrt{2gR}\approx11.2\ \text{km s}^{-1}$; weightlessness = zero apparent weight in free fall/orbit.

## Revision Checklist
- [ ] Can I distinguish $G$ from $g$ with units?
- [ ] Can I compute $g_h$ using $(R+h)$?
- [ ] Can I explain negative potential with zero at infinity?
- [ ] Can I apply $T^2\propto a^3$ in ratio form?
- [ ] Can I calculate $v$ and $T$ for a satellite using $r=R+h$?
- [ ] Can I explain weightlessness without saying gravity vanishes?

## Key Terms
Gravitation, gravity, $G$, $g$, weight, field strength, gravitational potential, Kepler's laws, orbital velocity, geostationary satellite, escape velocity, weightlessness.

## Exam Tips
- Always write $r=R+h$ first in satellite/altitude problems.
- Keep powers of ten careful: $R_E=6.37\times10^6\ \text{m}$, not km, in SI formulas.
- Ratio methods (Kepler, $1/r^2$) save time and reduce arithmetic errors.
- State assumptions: circular orbit, no air resistance, zero potential at infinity.

---

## Practice Problems
*(Original fictional practice problems unless standard constants are used.)*
1. Force between $2.0\ \text{kg}$ and $3.0\ \text{kg}$ masses $1.0\ \text{m}$ apart. **Ans:** $G\times6\approx4.0\times10^{-10}\ \text{N}$.
2. Weight of $70\ \text{kg}$ on Earth. **Ans:** $686\ \text{N}$.
3. $g$ at altitude $h=3R_E$. **Ans:** $9.8/16\approx0.61\ \text{m s}^{-2}$.
4. Field strength where a $2.0\ \text{kg}$ mass experiences $10\ \text{N}$ gravitational force. **Ans:** $5.0\ \text{N kg}^{-1}$.
5. $U$ for $3.0\ \text{kg}$ where $V=-2.0\times10^7\ \text{J kg}^{-1}$. **Ans:** $-6.0\times10^7\ \text{J}$.
6. Orbital radius $9\times$ another's (same planet): period ratio? **Ans:** $27$.
7. Satellite speed at $r=9R_E$ vs surface orbit ($7.9\ \text{km s}^{-1}$). **Ans:** $7.9/3\approx2.6\ \text{km s}^{-1}$.
8. Escape velocity if $gR$ product is $4\times$ Earth's. **Ans:** $2\times11.2=22.4\ \text{km s}^{-1}$.
9. Apparent weight: $50\ \text{kg}$, lift accelerating up at $1.0\ \text{m s}^{-2}$. **Ans:** $50(10.8)=540\ \text{N}$.
10. Distance triples: gravitational force becomes? **Ans:** $1/9$ of original.

## MCQ (15)
Choose the correct answer. *(Fictional practice set.)*

1. Value of $G$ is — (a) $6.674\times10^{-11}\ \text{N m}^2\text{kg}^{-2}$ (b) $9.8\ \text{m s}^{-2}$ (c) $6.37\times10^6\ \text{m}$ (d) $11.2\ \text{km s}^{-1}$
2. Gravitational force is always — (a) repulsive (b) attractive (c) zero (d) frictional
3. If distance doubles, gravitational force becomes — (a) double (b) half (c) one-fourth (d) four times
4. Weight of $10\ \text{kg}$ on Earth ($g=9.8$) is — (a) $10\ \text{N}$ (b) $0.98\ \text{N}$ (c) $980\ \text{N}$ (d) $98\ \text{N}$
5. $g$ at Earth's centre (uniform model) is — (a) zero (b) $9.8$ (c) infinite (d) $19.6\ \text{m s}^{-2}$
6. Gravitational potential (zero at infinity) is — (a) always positive (b) negative (c) always zero (d) in newtons
7. Kepler's third law: — (a) $T\propto a$ (b) $T^2\propto a^2$ (c) $T^2\propto a^3$ (d) $T^3\propto a^2$
8. Geostationary satellite period is about — (a) 84 min (b) 12 h (c) 1 h (d) 24 h
9. Orbital velocity $v$ equals — (a) $\sqrt{GM/r}$ (b) $\sqrt{2GM/r}$ (c) $GM/r$ (d) $\sqrt{GMr}$
10. Escape velocity from Earth is about — (a) $7.9\ \text{km s}^{-1}$ (b) $11.2\ \text{km s}^{-1}$ (c) $3.0\ \text{km s}^{-1}$ (d) $1.62\ \text{km s}^{-1}$
11. In an orbiting satellite, apparent weight is — (a) $mg$ (b) $2mg$ (c) zero (d) infinite
12. Mass of a body on the Moon compared with Earth is — (a) less (b) more (c) zero (d) same
13. Field strength unit is — (a) N kg$^{-1}$ (b) J (c) kg (d) W
14. Geostationary orbit must lie in — (a) polar plane (b) equatorial plane (c) any plane (d) vertical plane
15. $v_e$ compared with surface orbital speed $v_o$: — (a) $v_e=v_o$ (b) $v_e=v_o/2$ (c) $v_e=\sqrt2\,v_o$ (d) $v_e=2v_o$

### MCQ Answers with Explanation
1. **(a)** Standard value of $G$. 2. **(b)** Gravitation only attracts. 3. **(c)** Inverse-square law. 4. **(d)** $W=mg=98\ \text{N}$. 5. **(a)** Symmetry/model result. 6. **(b)** $V=-GM/r$. 7. **(c)** Kepler's third law. 8. **(d)** Matches Earth's rotation. 9. **(a)** From gravity = centripetal force. 10. **(b)** $\sqrt{2gR}\approx11.2\ \text{km s}^{-1}$. 11. **(c)** Free fall; normal reaction zero. 12. **(d)** Mass is invariant. 13. **(a)** Force per unit mass. 14. **(b)** Must stay over one equatorial point. 15. **(c)** $\sqrt{2GM/R}$ vs $\sqrt{GM/R}$.

## Short Questions (8) with Answers
1. **Distinguish $G$ and $g$.** $G$ is a universal constant; $g$ is local gravitational acceleration/field strength.
2. **Why don't we feel attraction between two people?** $G$ is tiny and masses are small, so force is negligible.
3. **Why is weight less on the Moon?** Moon's $g\approx1.62\ \text{m s}^{-2}$ is smaller; mass unchanged.
4. **Why is gravitational potential negative?** Zero is at infinity; bound masses have less energy than at infinity.
5. **State Kepler's second law.** Radius vector sweeps equal areas in equal times.
6. **What provides centripetal force for a satellite?** Earth's gravity.
7. **Conditions for geostationary orbit?** Equatorial, same direction as Earth, period $\approx24$ h, altitude $\approx35\,786\ \text{km}$.
8. **Why do astronauts float?** They are in continuous free fall with their spacecraft; apparent weight zero.

## Creative Questions (3)

### Creative 1
*(Fictional practice)* Two laboratory masses of $5.0\ \text{kg}$ each are placed $0.50\ \text{m}$ apart (centre to centre). $G=6.674\times10^{-11}\ \text{N m}^2\text{kg}^{-2}$.
a) What is gravitation? **Ans:** Universal attraction between masses.
b) Why is this force not felt in daily life? **Ans:** $G$ is extremely small; ordinary masses produce negligible force.
c) Calculate the attractive force. **Ans:** $F=G(5.0\times5.0)/(0.50)^2 = G\times100 \approx 6.67\times10^{-9}\ \text{N}$.
d) If the separation is halved, analyse the change and comment on measurability. **Ans:** $F\propto1/r^2$, so force becomes $4\times$, $\approx2.67\times10^{-8}\ \text{N}$ — still far too small to feel; sensitive instruments (like a torsion balance) are needed.

### Creative 2
*(Fictional practice)* A satellite orbits Earth in a circular orbit at altitude $h=R_E$ ($R_E=6.37\times10^6\ \text{m}$, surface $g=9.8\ \text{m s}^{-2}$).
a) What is orbital velocity? **Ans:** Speed needed for a stable circular orbit, $v=\sqrt{GM/r}$.
b) Why must $r=R+h$ be used? **Ans:** Gravitation depends on distance from Earth's centre, not from the surface.
c) Calculate $g$ at that altitude and the orbital speed. **Ans:** $g_h=9.8/4=2.45\ \text{m s}^{-2}$; $r=2R_E$, $v=\sqrt{GM/(2R_E)}=7.9/\sqrt2\approx5.6\ \text{km s}^{-1}$.
d) Compare its period with a surface-grazing orbit ($\approx84$ min) and explain. **Ans:** $T\propto r^{3/2}$; ratio $=2^{3/2}\approx2.83$, so $T\approx238\ \text{min}\approx4.0\ \text{h}$. Larger orbit means longer path and slower speed, so period grows faster than radius.

### Creative 3
*(Fictional practice)* An astronaut of mass $70\ \text{kg}$ is in a space station orbiting Earth. On Earth $g=9.8\ \text{m s}^{-2}$. Escape velocity from Earth is $11.2\ \text{km s}^{-1}$.
a) What is escape velocity? **Ans:** Minimum surface projection speed to escape Earth's gravity forever (ideal, no air resistance).
b) Why does the astronaut feel weightless though gravity acts? **Ans:** Astronaut and station fall together; normal reaction/apparent weight is zero.
c) Calculate the astronaut's weight on Earth. **Ans:** $W=mg=70\times9.8=686\ \text{N}$.
d) A student says, "To escape Earth, a heavier rocket needs higher escape velocity." Evaluate. **Ans:** Incorrect in ideal physics: $v_e=\sqrt{2GM/R}$ is independent of object mass because both kinetic and potential energy scale with $m$. In practice a heavier rocket needs more fuel/energy and thrust, but the required speed is the same (ignoring air resistance and Earth's rotation).

---
*End of Chapter 6. Safety reminder: keep all practical activities low, light, and in clear spaces; never drop heavy objects or climb to high places for experiments.*
