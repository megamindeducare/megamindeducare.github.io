# Chapter 7: Structural Properties of Matter

**Class 11–12 | Physics First Paper | English Version (Science)**

## Editorial Note

আসসালামু আলাইকুম। This chapter is written in original language for Megamind learners. It is not copied or translated from any textbook. All numerical examples are original; practice scenarios are fictional unless stated otherwise. English is the main medium, with Bangla support to make difficult ideas clear.

**Safety first:** Wires under tension can snap, springs can recoil, and glass apparatus can break. Wear eye protection during practical work, keep faces away from stretched wires and springs, clamp apparatus securely, and never exceed the teacher-approved load.

## Introduction

Why does a steel cable stretch only a little, while a rubber band stretches a lot? Why can some insects walk on water? Why does honey flow more slowly than water? The answers lie in how matter responds to forces and how its particles interact. This chapter studies three structural properties: **elasticity** (recovery after deformation), **surface tension** (the surface of a liquid behaving like a stretched skin), and **viscosity** (internal friction in a fluid).

## Learning Outcomes

After studying this chapter, learners will be able to:

1. Define stress, strain and elasticity, and distinguish elastic from plastic behaviour.
2. Apply Hooke's law and calculate Young's modulus, bulk modulus and shear modulus.
3. Calculate elastic potential energy stored in a stretched wire or spring.
4. Explain breaking stress, ultimate strength and factor of safety in design.
5. Explain surface tension and calculate capillary rise or depression.
6. Define viscosity and apply Stokes' law to terminal velocity.
7. Distinguish streamline from turbulent flow using Reynolds number qualitatively.
8. Select suitable materials and fluids for everyday and engineering applications.

---

## Lesson 1: Elasticity, Stress and Strain

### Objective
To describe deformation using stress and strain and to state Hooke's law with its limits.

### Key Words
| Word | Bangla meaning |
|---|---|
| Elasticity | স্থিতিস্থাপকতা |
| Stress | পীড়ন |
| Strain | বিকৃতি / টান-অনুপাত |
| Deformation | আকারের পরিবর্তন |
| Proportional limit | সমানুপাতিক সীমা |

### Explanation
When a force stretches a wire, the wire becomes longer. The internal restoring force per unit area is the **stress**:

$$\text{Stress} = \frac{F}{A}$$

where $F$ is force (N) and $A$ is cross-sectional area (m²). Stress is measured in pascal (Pa = N m⁻²).

**Strain** measures relative change in size. For a wire of original length $L$ stretched by $\Delta L$:

$$\text{Strain} = \frac{\Delta L}{L}$$

Strain has no unit because it is a ratio of two lengths.

| Behaviour | What happens when load is removed? | Example |
|---|---|---|
| Elastic | Returns to original size | Steel spring (small load) |
| Plastic | Permanent change remains | Bent paper clip |
| Brittle | Breaks with little deformation | Glass, chalk |
| Ductile | Stretches a lot before breaking | Copper wire |

**Hooke's law:** Within the proportional limit, extension is proportional to the applied force: $F = k\Delta L$, where $k$ is the force constant (N m⁻¹). Beyond the elastic limit, the material does not fully recover; beyond the yield point it stretches rapidly, and at the breaking point it fails.

### Bangla Tips
- Stress = প্রতি একক ক্ষেত্রফলে বল; Strain = আপেক্ষিক পরিবর্তন, এর একক নেই।
- “Elastic limit পার হলে” তার আর আগের আকারে পুরোপুরি ফিরে না — পরীক্ষায় এই পার্থক্য প্রায়ই আসে।

### Formula Box
> Stress $\sigma = F/A$ (Pa)  
> Strain $\varepsilon = \Delta L/L$ (no unit)  
> Hooke's law $F = k\Delta L$

### Worked Examples
**Example 1.** A force of 200 N stretches a wire of cross-section $2.0\times10^{-6}$ m². Find the stress.
$\sigma = F/A = 200/(2.0\times10^{-6}) = 1.0\times10^{8}$ Pa. ✔ Unit: N m⁻² = Pa.

**Example 2.** A 2.50 m wire extends by 1.25 mm. Find the strain.
$\varepsilon = 0.00125/2.50 = 5.0\times10^{-4}$. ✔ No unit.

**Example 3.** A spring extends 4.0 cm under 10 N. Find $k$ and extension under 25 N (within limit).
$k = 10/0.040 = 250$ N m⁻¹. $\Delta L = 25/250 = 0.10$ m = 10 cm. ✔

### Diagram (svg-spec)
```svg-spec
type: line-graph
title: Force-extension graph for a wire
axes: x = extension, y = force
elements: straight line from origin to proportional limit P, curve to yield Y, then to breaking point B; dashed unloading line showing permanent extension
labels: P, Y, B, elastic region, plastic region
note: symbolic diagram only, no human faces
```

### Safe Practical Task
Hang small known masses (teacher-approved) from a clamped spring, measure extension with a ruler, and plot force against extension. Wear eye protection, keep your face to the side, and stop before the spring is overstretched.

### ⚠ Common Mistakes
- Giving strain a unit — it is dimensionless.
- Using diameter instead of area in stress calculations.
- Applying Hooke's law beyond the proportional limit.

### Try Yourself
1. Force 500 N acts on area $5\times10^{-6}$ m². Stress? **Answer:** $1.0\times10^{8}$ Pa.
2. A 1.0 m rod extends 0.8 mm. Strain? **Answer:** $8\times10^{-4}$.
3. Spring $k=400$ N m⁻¹, force 20 N. Extension? **Answer:** 5.0 cm.

---

## Lesson 2: Elastic Moduli — Young, Bulk and Shear

### Objective
To compare materials using elastic moduli and calculate extension of wires.

### Key Words
| Word | Bangla meaning |
|---|---|
| Modulus | গুণাঙ্ক / মডুলাস |
| Young's modulus | ইয়ং-এর গুণাঙ্ক |
| Bulk modulus | আয়তন গুণাঙ্ক |
| Shear | কৃন্তন / পার্শ্বীয় বিকৃতি |
| Poisson's ratio | পয়সনের অনুপাত |

### Explanation
Within the elastic limit, stress is proportional to strain. The constant ratio is an **elastic modulus**: a large modulus means a stiff material.

| Modulus | Stress type | Strain type | Formula |
|---|---|---|---|
| Young's modulus $Y$ | Tensile | Longitudinal | $Y=\dfrac{F/A}{\Delta L/L}=\dfrac{FL}{A\Delta L}$ |
| Bulk modulus $B$ | Pressure | Volume | $B=-\dfrac{\Delta P}{\Delta V/V}$ |
| Shear modulus $G$ | Tangential | Shear angle $\theta$ | $G=\dfrac{F/A}{\theta}$ |

Typical values: steel $Y\approx2.0\times10^{11}$ Pa; copper $\approx1.2\times10^{11}$ Pa; rubber $\approx10^{7}$ Pa (order only). Liquids and gases have bulk modulus but no Young's or shear modulus in the solid sense, because they flow under shear.

When a wire is stretched lengthwise, it becomes slightly thinner sideways. **Poisson's ratio** $\nu = -(\text{lateral strain})/(\text{longitudinal strain})$, typically about 0.3 for metals.

### Bangla Tips
- $Y$ বড় মানে উপাদান শক্ত (stiff), সহজে লম্বা হয় না।
- ক্ষেত্রফল $A=\pi r^2$; ব্যাসার্ধ মিটারে নিতে ভুলো না।

### Formula Box
> $Y = FL/(A\Delta L)$  
> $\Delta L = FL/(AY)$  
> $B = -\Delta P/(\Delta V/V)$, $\quad G = (F/A)/\theta$

### Worked Examples
**Example 1.** Steel wire, $L=3.0$ m, $A=1.0\times10^{-6}$ m², $Y=2.0\times10^{11}$ Pa, load 100 N. Extension?
$\Delta L = (100\times3.0)/(1.0\times10^{-6}\times2.0\times10^{11}) = 300/(2.0\times10^{5}) = 1.5\times10^{-3}$ m = 1.5 mm. ✔

**Example 2.** A liquid's volume decreases by 0.05% when pressure rises by $1.0\times10^{6}$ Pa. Bulk modulus?
$\Delta V/V = 5\times10^{-4}$; $B = 1.0\times10^{6}/5\times10^{-4} = 2.0\times10^{9}$ Pa. ✔

**Example 3.** Shear stress $4.0\times10^{7}$ Pa produces shear strain 0.0010 rad. Shear modulus?
$G = 4.0\times10^{7}/0.0010 = 4.0\times10^{10}$ Pa. ✔

### Diagram (svg-spec)
```svg-spec
type: three-panel diagram
panels: (a) wire stretched lengthwise, (b) block compressed from all sides, (c) block sheared sideways
labels: F, L, ΔL, ΔP, θ
note: symbolic shapes only, no human faces
```

### Safe Practical Task
Using a teacher-set Searle-type arrangement or simulation, record load and extension for a wire and estimate $Y$ from the graph gradient. Eye protection is compulsory; a snapped wire can whip back.

### ⚠ Common Mistakes
- Mixing radius and diameter in $A=\pi r^2$.
- Forgetting that modulus unit is Pa, same as stress.
- Saying a liquid has Young's modulus like a solid.

### Try Yourself
1. $F=50$ N, $L=2$ m, $A=5\times10^{-7}$ m², $\Delta L=1$ mm. $Y$? **Answer:** $2.0\times10^{11}$ Pa.
2. Which is stiffer: $Y=10^{11}$ Pa or $10^{9}$ Pa? **Answer:** $10^{11}$ Pa.
3. Shear strain 0.002, $G=5\times10^{10}$ Pa. Shear stress? **Answer:** $1.0\times10^{8}$ Pa.

---

## Lesson 3: Elastic Energy, Breaking Stress and Safety

### Objective
To calculate stored elastic energy and use breaking stress with a factor of safety.

### Key Words
| Word | Bangla meaning |
|---|---|
| Elastic potential energy | স্থিতিস্থাপক বিভব শক্তি |
| Breaking stress | ছেদন পীড়ন |
| Ultimate strength | চূড়ান্ত শক্তি |
| Factor of safety | নিরাপত্তা গুণক |
| Fatigue | ধাতব ক্লান্তি |

### Explanation
Stretching a spring or wire stores energy. For a spring obeying Hooke's law, the work done is the area under the force–extension graph (a triangle):

$$U=\tfrac12 F\Delta L=\tfrac12 k(\Delta L)^2$$

Energy per unit volume of a stretched wire is $\tfrac12 \times \text{stress}\times\text{strain}$.

| Term | Meaning |
|---|---|
| Elastic limit | Maximum stress with full recovery |
| Yield strength | Stress where permanent deformation begins noticeably |
| Breaking stress | Stress at failure |
| Working stress | Stress allowed in service, well below breaking |
| Factor of safety | Breaking stress ÷ working stress |

Engineers never design at the breaking stress. A lift cable, for example, is designed with a large factor of safety because loads vary, materials age, and failure is dangerous. Repeated loading can also cause **fatigue** cracks even below the breaking stress.

### Bangla Tips
- শক্তির সূত্রে $\tfrac12$ ভুলে যাওয়া সবচেয়ে সাধারণ ভুল।
- Safety factor বড় মানে বেশি নিরাপদ, কিন্তু খরচ ও ওজনও বাড়ে।

### Formula Box
> $U=\tfrac12 k x^2=\tfrac12 Fx$  
> Energy/volume $=\tfrac12\sigma\varepsilon$  
> Factor of safety $=$ breaking stress / working stress

### Worked Examples
**Example 1.** Spring $k=300$ N m⁻¹ stretched 0.10 m. Stored energy?
$U=\tfrac12(300)(0.10)^2=1.5$ J. ✔

**Example 2.** A wire breaks at stress $6.0\times10^{8}$ Pa. Area $2.0\times10^{-6}$ m². Breaking force?
$F=\sigma A=6.0\times10^{8}\times2.0\times10^{-6}=1200$ N. ✔

**Example 3.** Breaking stress $8.0\times10^{8}$ Pa, working stress $2.0\times10^{8}$ Pa. Factor of safety?
$8.0/2.0=4$. ✔ (dimensionless)

### Diagram (svg-spec)
```svg-spec
type: graph with shaded area
title: Work done stretching a spring
axes: x = extension, y = force
elements: straight line from origin, triangle under line shaded and labelled U = ½Fx
note: symbolic only, no human faces
```

### Safe Practical Task
Stretch a spring by measured amounts and let it pull a small trolley on a smooth track; compare distance travelled with $x^2$. Keep the spring pointed away from eyes and use eye protection.

### ⚠ Common Mistakes
- Using $U=Fx$ instead of $\tfrac12Fx$ for gradual stretching.
- Confusing breaking force (depends on area) with breaking stress (material property).
- Ignoring fatigue and corrosion in real design.

### Try Yourself
1. $k=200$ N m⁻¹, $x=0.20$ m. $U$? **Answer:** 4.0 J.
2. Breaking stress $5\times10^{8}$ Pa, $A=4\times10^{-6}$ m². Breaking force? **Answer:** 2000 N.
3. Factor of safety 5, breaking stress $1.0\times10^{9}$ Pa. Working stress? **Answer:** $2.0\times10^{8}$ Pa.

---

## Lesson 4: Surface Tension and Capillarity

### Objective
To explain surface tension at molecular level and calculate capillary rise.

### Key Words
| Word | Bangla meaning |
|---|---|
| Surface tension | পৃষ্ঠটান |
| Cohesion | সংসক্তি (একই পদার্থের অণুর আকর্ষণ) |
| Adhesion | আসঞ্জন (ভিন্ন পদার্থের আকর্ষণ) |
| Meniscus | তরলের বাঁকা পৃষ্ঠ |
| Capillarity | কৈশিকতা |

### Explanation
Molecules inside a liquid are attracted equally in all directions. Molecules at the surface are pulled inward and sideways, so the surface behaves like a stretched elastic skin that tries to minimise its area. **Surface tension** $T$ is force per unit length along the surface:

$$T=\frac{F}{l}$$

Unit: N m⁻¹. For water at room temperature $T\approx0.072$ N m⁻¹. Soap or detergent lowers surface tension, helping water wet surfaces and clean clothes. Heating also lowers $T$.

In a narrow tube, adhesion and cohesion compete. Water wets glass (adhesion stronger), so it rises with a concave meniscus. Mercury does not wet glass (cohesion stronger), so its level falls with a convex meniscus. Capillary height:

$$h=\frac{2T\cos\theta}{r\rho g}$$

where $r$ is tube radius, $\rho$ liquid density, $\theta$ contact angle.

| Situation | Effect |
|---|---|
| Narrower tube | Greater rise |
| Detergent added | Lower $T$, less rise |
| Water in glass | Rise, concave meniscus |
| Mercury in glass | Depression, convex meniscus |

### Bangla Tips
- পৃষ্ঠটান ক্ষেত্রফল কমাতে চায় — তাই পানির ফোঁটা গোল হয়।
- Capillary সূত্রে $r$ হলো ব্যাসার্ধ, ব্যাস নয়।

### Formula Box
> $T=F/l$ (N m⁻¹)  
> $h=2T\cos\theta/(r\rho g)$  
> Excess pressure in a soap bubble: $\Delta P=4T/r$; in a liquid drop: $\Delta P=2T/r$

### Worked Examples
**Example 1.** Water ($T=0.072$ N m⁻¹, $\rho=1000$ kg m⁻³) in a glass tube of radius 0.50 mm, $\theta\approx0°$. Rise?
$h=2(0.072)/(5.0\times10^{-4}\times1000\times9.8)=0.144/4.9=0.029$ m ≈ 2.9 cm. ✔

**Example 2.** A soap film on a 10 cm wire frame is pulled with force 0.0060 N (two surfaces). Surface tension?
$F=2Tl \Rightarrow T=0.0060/(2\times0.10)=0.030$ N m⁻¹. ✔

**Example 3.** Excess pressure inside a soap bubble of radius 2.0 cm, $T=0.030$ N m⁻¹.
$\Delta P=4T/r=4(0.030)/0.020=6.0$ Pa. ✔

### Diagram (svg-spec)
```svg-spec
type: diagram
title: Capillary rise in a narrow tube
elements: beaker of liquid, vertical narrow tube, liquid column higher inside tube, concave meniscus, height h marked, contact angle θ
note: symbolic only, no human faces
```

### Safe Practical Task
Place capillary tubes of different bores in coloured water and measure rise heights. Handle glass tubes gently over a tray, wear eye protection, and report any breakage to the teacher at once.

### ⚠ Common Mistakes
- Forgetting the factor 2 for a soap film (two surfaces) or bubble.
- Using diameter instead of radius in capillary formula.
- Saying detergent increases surface tension — it decreases it.

### Try Yourself
1. $T=0.072$ N m⁻¹, $r=1.0$ mm, water. Rise? **Answer:** ≈1.5 cm.
2. Why is a raindrop nearly spherical? **Answer:** Surface tension minimises area for given volume.
3. Drop radius 1 mm, $T=0.072$. $\Delta P$? **Answer:** 144 Pa.

---

## Lesson 5: Viscosity and Stokes' Law

### Objective
To define viscosity, apply Stokes' law, and explain terminal velocity.

### Key Words
| Word | Bangla meaning |
|---|---|
| Viscosity | সান্দ্রতা |
| Coefficient of viscosity | সান্দ্রতা গুণাঙ্ক |
| Terminal velocity | প্রান্তিক বেগ |
| Drag | বাধা বল |
| Streamline flow | ধারারেখা প্রবাহ |

### Explanation
**Viscosity** is internal friction between layers of a fluid moving at different speeds. Honey has high viscosity; water has low viscosity. The coefficient of viscosity $\eta$ has unit Pa·s (N s m⁻²). For liquids, viscosity decreases when temperature rises; for gases it increases slightly with temperature.

A small sphere falling slowly through a viscous liquid experiences viscous drag given by **Stokes' law**:

$$F=6\pi\eta r v$$

At **terminal velocity**, weight = upthrust + drag, so acceleration becomes zero:

$$v_t=\frac{2r^2(\rho_s-\rho_l)g}{9\eta}$$

| Change | Effect on $v_t$ |
|---|---|
| Larger sphere radius | Much faster ($r^2$) |
| More viscous liquid | Slower |
| Denser sphere | Faster |
| Warmer oil (lower $\eta$) | Faster |

### Bangla Tips
- Terminal velocity মানে বেগ সর্বোচ্চ ও ধ্রুব, ত্বরণ শূন্য।
- $r^2$ আছে — ব্যাসার্ধ দ্বিগুণ হলে বেগ চারগুণ।

### Formula Box
> Stokes drag $F=6\pi\eta r v$  
> $v_t=2r^2(\rho_s-\rho_l)g/(9\eta)$  
> At terminal velocity: $mg = \text{upthrust} + 6\pi\eta r v_t$

### Worked Examples
**Example 1.** Sphere $r=2.0$ mm falls at 0.050 m s⁻¹ in oil $\eta=0.50$ Pa·s. Drag?
$F=6\pi(0.50)(0.0020)(0.050)=9.4\times10^{-4}$ N. ✔

**Example 2.** Steel ball $r=1.0$ mm, $\rho_s=7800$, oil $\rho_l=900$ kg m⁻³, $\eta=0.30$ Pa·s. Terminal velocity?
$v_t=2(0.0010)^2(6900)(9.8)/(9\times0.30)=0.135/2.7=0.050$ m s⁻¹. ✔

**Example 3.** If the same ball's radius doubles, new $v_t$?
$v_t\propto r^2$, so $v_t$ becomes 4 times: 0.20 m s⁻¹. ✔

### Diagram (svg-spec)
```svg-spec
type: free-body diagram
elements: sphere in liquid column, downward arrow mg, upward arrows upthrust and viscous drag 6πηrv, velocity arrow downward
labels: mg, upthrust, drag, v_t
note: symbolic only, no human faces
```

### Safe Practical Task
Drop small steel balls into a tall cylinder of oil or glycerine and time them between two marks. Use eye protection, wipe spills immediately (slippery floor), and handle glass cylinders with both hands.

### ⚠ Common Mistakes
- Forgetting upthrust in the terminal-velocity balance.
- Using diameter in Stokes' law instead of radius.
- Applying Stokes' law to fast, turbulent motion — it is for slow, streamline flow.

### Try Yourself
1. $\eta=0.10$ Pa·s, $r=3$ mm, $v=0.02$ m s⁻¹. Drag? **Answer:** $\approx1.1\times10^{-4}$ N.
2. Why do raindrops not keep accelerating? **Answer:** Drag grows with speed until it balances weight minus upthrust.
3. Viscosity doubles; $v_t$ becomes? **Answer:** Half.

---

## Lesson 6: Flow, Reynolds Number and Applications

### Objective
To distinguish streamline and turbulent flow and connect structural properties to real uses.

### Key Words
| Word | Bangla meaning |
|---|---|
| Turbulent flow | বিক্ষুব্ধ প্রবাহ |
| Reynolds number | রেনল্ডস সংখ্যা |
| Critical velocity | সংকট বেগ |
| Lubricant | পিচ্ছিলকারক |
| Composite | যৌগিক উপাদান |

### Explanation
In **streamline (laminar) flow**, fluid layers slide smoothly. At higher speeds flow becomes **turbulent**, with eddies and extra energy loss. The **Reynolds number** predicts the change:

$$Re=\frac{\rho v d}{\eta}$$

For flow in a pipe, $Re$ below about 2000 is usually streamline; above about 4000 it is turbulent (approximate guide values).

| Property | Application | Why it helps |
|---|---|---|
| High Young's modulus | Bridges, crane cables | Small stretching under load |
| Elasticity | Springs, shock absorbers | Store and release energy |
| Surface tension | Detergents, waterproofing | Wetting control |
| Capillarity | Plant water transport, blotting paper | Liquid rises in fine pores |
| Viscosity | Engine oil, dashpots | Lubrication, damping |
| Breaking stress + safety factor | Lift cables, pressure vessels | Safe design |

**Fictional practice scenario:** A workshop must choose a cable and an oil. The cable choice uses breaking stress and safety factor; the oil choice uses viscosity that stays suitable at working temperature. Good engineering matches the property to the job, not merely the strongest or thickest option.

### Bangla Tips
- $Re$ বড় মানে turbulent হওয়ার সম্ভাবনা বেশি।
- প্রয়োগের প্রশ্নে “কোন ধর্ম + কেন উপকারী” — দুটোই লিখবে।

### Formula Box
> $Re=\rho v d/\eta$ (dimensionless)  
> Streamline: low $Re$; Turbulent: high $Re$

### Worked Examples
**Example 1.** Water $\rho=1000$ kg m⁻³, $v=0.10$ m s⁻¹ in pipe $d=0.020$ m, $\eta=0.0010$ Pa·s. $Re$?
$Re=1000(0.10)(0.020)/0.0010=2000$. ✔ Borderline streamline.

**Example 2.** Same pipe, $v=1.0$ m s⁻¹. $Re$?
$Re=20000$ — turbulent. ✔

**Example 3.** Oil $\eta=0.20$ Pa·s, $\rho=900$, $v=0.50$ m s⁻¹, $d=0.050$ m. $Re$?
$Re=900(0.50)(0.050)/0.20=112.5$ — streamline. ✔

### Diagram (svg-spec)
```svg-spec
type: two-panel diagram
panels: (a) smooth parallel streamlines in a pipe, (b) swirling eddies labelled turbulent
labels: streamline, turbulent, Re small, Re large
note: symbolic only, no human faces
```

### Safe Practical Task
Let a thin stream of coloured water flow into clear water slowly, then faster, and observe smooth versus mixing flow. Use plastic containers where possible; eye protection if glass is used.

### ⚠ Common Mistakes
- Giving Reynolds number a unit — it is dimensionless.
- Assuming thicker oil is always better; too viscous oil wastes energy and flows poorly when cold.
- Choosing materials by strength alone, ignoring stiffness, fatigue and cost.

### Try Yourself
1. $Re=500$ in a pipe: flow type? **Answer:** Streamline.
2. Name one use of capillarity. **Answer:** Ink/blotting paper, plant xylem, lamp wick (any one).
3. Why do detergents clean better? **Answer:** They lower surface tension and help water wet and lift dirt.

---

## Summary

- Stress $=F/A$; strain $=\Delta L/L$ (dimensionless); Hooke's law holds within the proportional limit.
- Young's, bulk and shear moduli measure stiffness against tensile, volume and shear deformation.
- Stored elastic energy $=\tfrac12Fx$; design uses working stress far below breaking stress.
- Surface tension makes liquid surfaces contract; capillarity raises wetting liquids in narrow tubes.
- Viscosity is internal fluid friction; Stokes' law gives drag and terminal velocity for small spheres.
- Reynolds number indicates streamline versus turbulent flow; each structural property has matched applications.

## Revision Points
1. Recalculate one $Y$, one capillary and one terminal-velocity problem without looking.
2. Sketch and label the force–extension graph from memory.
3. State units: stress/modulus Pa, surface tension N m⁻¹, viscosity Pa·s.

## Key Terms
Elasticity, stress, strain, Hooke's law, Young's modulus, bulk modulus, shear modulus, Poisson's ratio, breaking stress, factor of safety, surface tension, capillarity, viscosity, Stokes' law, terminal velocity, Reynolds number.

## Exam Tips
- Convert mm and cm to metres before substituting; write units at every step.
- In graph questions, gradient gives $k$ or $Y$ depending on axes — check axes first.
- For “explain” questions, link molecular behaviour to the observed effect.
- Creative questions: identify which property the stimulus uses before calculating.

---

## Practice Problems (10)
1. A 400 N force acts on $4\times10^{-6}$ m². Find stress. **Ans:** $1.0\times10^{8}$ Pa.
2. A 5 m wire extends 2 mm. Strain? **Ans:** $4\times10^{-4}$.
3. Spring $k=500$ N m⁻¹ stretched 6 cm. Force and energy? **Ans:** 30 N; 0.90 J.
4. Steel wire $L=2$ m, $A=2\times10^{-6}$ m², $Y=2\times10^{11}$ Pa, load 200 N. Extension? **Ans:** 1.0 mm.
5. Breaking stress $7\times10^{8}$ Pa, area $3\times10^{-6}$ m². Breaking force? **Ans:** 2100 N.
6. Water capillary radius 0.25 mm. Rise ($T=0.072$)? **Ans:** ≈5.9 cm.
7. Soap bubble radius 5 cm, $T=0.025$ N m⁻¹. Excess pressure? **Ans:** 2.0 Pa.
8. Sphere $r=1.5$ mm, $\eta=0.4$ Pa·s, $v=0.03$ m s⁻¹. Stokes drag? **Ans:** $\approx3.4\times10^{-4}$ N.
9. Water in pipe $d=1$ cm, $v=0.05$ m s⁻¹, $\eta=0.001$. $Re$? **Ans:** 500.
10. Factor of safety 6, working stress $1.5\times10^{8}$ Pa. Breaking stress? **Ans:** $9.0\times10^{8}$ Pa.

## MCQ (15) — Answers with Explanation
1. Unit of stress is: (a) Pa (b) N (c) J (d) N m⁻¹. **Ans: (a)** — stress is force per area.
2. Strain is: (a) in metres (b) dimensionless (c) in Pa (d) in newtons. **Ans: (b)** — ratio of lengths.
3. Hooke's law holds up to: (a) breaking point (b) yield point (c) proportional limit (d) any load. **Ans: (c)** — linearity ends there.
4. Young's modulus unit: (a) N m⁻¹ (b) J (c) Pa·s (d) Pa. **Ans: (d)** — stress/strain.
5. Stiffest material has: (a) largest $Y$ (b) smallest $Y$ (c) largest strain (d) no modulus. **Ans: (a)** — more stress needed per strain.
6. Energy in stretched spring: (a) $kx$ (b) $	frac12kx^2$ (c) $kx^2$ (d) $	frac12kx$. **Ans: (b)** — area of triangle.
7. Breaking stress depends mainly on: (a) length (b) colour (c) material (d) load speed only. **Ans: (c)** — material property.
8. Factor of safety is: (a) working/breaking (b) force/area (c) stress×strain (d) breaking/working. **Ans: (d)** — by definition.
9. Surface tension unit: (a) N m⁻¹ (b) Pa (c) J m⁻³ (d) N. **Ans: (a)** — force per length.
10. Detergent effect on surface tension: (a) increases (b) decreases (c) no change (d) makes it zero always. **Ans: (b)** — improves wetting.
11. Water in glass capillary: (a) falls (b) unchanged (c) rises (d) evaporates. **Ans: (c)** — adhesion dominates.
12. Mercury meniscus in glass is: (a) concave (b) flat (c) absent (d) convex. **Ans: (d)** — cohesion dominates.
13. Viscosity unit: (a) Pa·s (b) N m⁻¹ (c) Pa (d) m s⁻¹. **Ans: (a)** — SI unit.
14. At terminal velocity, acceleration is: (a) $g$ (b) zero (c) maximum (d) negative. **Ans: (b)** — forces balance.
15. Large Reynolds number indicates: (a) streamline (b) no flow (c) turbulent (d) solid. **Ans: (c)** — inertia dominates viscosity.

*Answer distribution: a=4, b=4, c=4, d=3.*

## Short Questions (8) — with Answers
1. **Why is strain dimensionless?** It is a ratio of two lengths with the same unit.
2. **Distinguish elastic and plastic deformation.** Elastic deformation recovers on unloading; plastic deformation remains.
3. **Why are crane cables made of many steel wires?** Flexibility plus high strength; if one strand fails, others still carry load.
4. **Why does a soap bubble tend to shrink?** Surface tension minimises surface area.
5. **Why does oil viscosity matter in engines?** It must lubricate moving parts without excessive drag across temperatures.
6. **State Stokes' law conditions.** Small sphere, slow streamline motion, viscous fluid, no nearby walls ideally.
7. **Why is a factor of safety used?** To allow for overloads, defects, fatigue and uncertainty.
8. **Why do plants benefit from capillarity?** Fine xylem vessels help water rise from roots to leaves.

## Creative Questions (3)

### Creative 1 (fictional practice)
A fictional workshop tests a steel wire of length 2.0 m and area $1.0\times10^{-6}$ m² ($Y=2.0\times10^{11}$ Pa). A 150 N load is applied. The breaking stress is $9.0\times10^{8}$ Pa.
a) What is stress? **Ans:** Force per unit area.
b) Explain why extension is small. **Ans:** Steel has large $Y$; from $\Delta L=FL/(AY)$, large $Y$ gives small $\Delta L$.
c) Calculate extension and stress. **Ans:** Stress $=150/10^{-6}=1.5\times10^{8}$ Pa. $\Delta L=(150\times2)/(10^{-6}\times2\times10^{11})=1.5$ mm.
d) Is the wire safe with factor of safety 4? **Ans:** Allowed working stress $=9.0\times10^{8}/4=2.25\times10^{8}$ Pa, greater than $1.5\times10^{8}$ Pa, so yes, with margin. Eye protection and secure clamping remain essential because failure would release stored energy.

### Creative 2 (fictional practice)
Two identical glass tubes of radius 0.40 mm are dipped in water ($T=0.072$ N m⁻¹) and in soapy water ($T=0.030$ N m⁻¹).
a) What is capillarity? **Ans:** Rise or fall of liquid in a narrow tube due to surface tension and adhesion/cohesion.
b) Why is the meniscus concave for water in glass? **Ans:** Adhesion to glass exceeds cohesion, pulling edges up.
c) Calculate rise in pure water. **Ans:** $h=2(0.072)/(4.0\times10^{-4}\times1000\times9.8)=0.037$ m ≈ 3.7 cm.
d) Compare with soapy water and explain cleaning. **Ans:** $h$ is proportional to $T$, so soapy rise $\approx3.7\times0.030/0.072\approx1.5$ cm. Lower surface tension lets water wet fabric and lift dirt more easily, even though capillary rise is smaller.

### Creative 3 (fictional practice)
A small sphere ($r=2.0$ mm, density 2500 kg m⁻³) falls in oil (density 900 kg m⁻³, $\eta=0.40$ Pa·s).
a) What is terminal velocity? **Ans:** Constant maximum velocity when net force is zero.
b) Why does acceleration decrease during fall? **Ans:** Drag $6\pi\eta rv$ grows with speed until it balances weight minus upthrust.
c) Calculate terminal velocity. **Ans:** $v_t=2(0.002)^2(1600)(9.8)/(9\times0.40)=0.125/3.6\approx0.035$ m s⁻¹.
d) If oil is warmed, predict and justify the change. **Ans:** Warming lowers liquid viscosity, so denominator falls and $v_t$ rises; the sphere reaches a higher terminal velocity sooner. Practical work must still control spills and protect eyes from glass apparatus.
