# Class 11-12 Higher Mathematics Second Paper (English Version) — Chapter 8: Statics

## Editorial Note

আসসালামু আলাইকুম। This chapter is an original explanation written for learning support, with বাংলা সহায়তা. All examples, numbers and practice questions are fictional practice created for this material; they are not copied or translated from any textbook. The author, edition and page numbers of any source book are unverified here, so no such claim is made. Safety note: any hands-on check involving heavy objects, ropes under tension, or hanging loads must be done only under a teacher's supervision — never alone.

## Introduction

Statics studies forces acting on bodies at rest. We learn to combine forces into a resultant, split a force into components, and use equilibrium conditions — including Lami's theorem, parallel forces, moments, couples and the centre of gravity. বাংলা সহায়তা: স্থিতিবিদ্যায় স্থির বস্তুর উপর বলের ভারসাম্য আলোচনা করা হয়।

## Learning Outcomes

1. Represent a force by magnitude, direction and line of action.
2. Find the resultant of two forces by the parallelogram and triangle laws.
3. Resolve a force into perpendicular components.
4. Apply Lami's theorem to three forces in equilibrium.
5. State and use equilibrium conditions $\sum F_x=0$, $\sum F_y=0$.
6. Find the resultant of parallel forces and its line of action.
7. Calculate moments and understand couples.
8. Explain centre of gravity and locate it for simple uniform bodies.

## Lesson 1: Force and the Parallelogram Law

**Objective:** Combine two concurrent forces into one resultant.

### Key Words
- force — বল
- resultant — লব্ধি
- magnitude — মান / পরিমাণ
- direction — দিক
- concurrent forces — একই বিন্দুতে ক্রিয়াশীল বল

### Explanation

A force is a vector: magnitude (newtons, N), direction, and point of application. Two forces $P$ and $Q$ acting at a point with angle $\theta$ between them have resultant $R$ given by the diagonal of the parallelogram.

| Quantity | Formula |
|---|---|
| Resultant magnitude | $R=\sqrt{P^2+Q^2+2PQ\cos\theta}$ |
| Direction $\phi$ from $P$ | $\tan\phi=\dfrac{Q\sin\theta}{P+Q\cos\theta}$ |
| $\theta=0$ (same direction) | $R=P+Q$ |
| $\theta=180^\circ$ (opposite) | $R=|P-Q|$ |
| $\theta=90^\circ$ | $R=\sqrt{P^2+Q^2}$ |

> বাংলা টিপস: $\theta$ হলো দুটি বলের মধ্যবর্তী কোণ, যখন তারা একই বিন্দু থেকে শুরু হয়।

### Definition / Formula Box

Parallelogram law: $R=\sqrt{P^2+Q^2+2PQ\cos\theta}$, $\tan\phi=\dfrac{Q\sin\theta}{P+Q\cos\theta}$.

### Worked Examples

**Example 1.** $P=3$ N, $Q=4$ N at $90^\circ$. **Solution:** $R=\sqrt{9+16}=5$ N; $\tan\phi=4/3$, $\phi\approx53.1^\circ$ from $P$.

**Example 2.** $P=Q=10$ N at $60^\circ$. **Solution:** $R=\sqrt{100+100+2(100)(1/2)}=\sqrt{300}=10\sqrt3\approx17.3$ N, bisecting the angle.

**Example 3.** $P=5$ N, $Q=5$ N opposite directions. **Solution:** $R=|5-5|=0$; equilibrium.

### Diagram

```svg-spec
type: parallelogram-of-forces
elements: point O, arrows OP and OQ with angle theta between, dashed sides completing parallelogram, diagonal OR labelled R
labels: P, Q, R, theta, phi
```

বাংলা caption: সামান্তরিক সূত্রে দুটি বলের লব্ধি।

### Safe Practical Task
Draw force arrows to scale on graph paper (1 cm = 1 N) for Example 1 and measure the diagonal. Drawing only — no pulling of heavy objects.

### ⚠ Common Mistakes
- Adding magnitudes directly when forces are not collinear.
- Measuring $\theta$ from the extension instead of between the arrows.

### Try Yourself
$P=6$ N, $Q=8$ N at $90^\circ$: find $R$. **Answer:** $10$ N.

## Lesson 2: Triangle Law and Resolved Parts

**Objective:** Use the triangle law and resolve forces into components.

### Key Words
- component — উপাংশ
- resolve — উপাংশে বিশ্লেষণ করা
- perpendicular — লম্ব
- horizontal — অনুভূমিক
- vertical — উল্লম্ব

### Explanation

Triangle law: if two forces are represented by two sides of a triangle taken in order, the third side (reversed order) represents their resultant. Resolving: a force $F$ at angle $\theta$ to the horizontal has components $F\cos\theta$ (horizontal) and $F\sin\theta$ (vertical).

| Task | Method |
|---|---|
| Components of $F$ at $\theta$ | $F_x=F\cos\theta$, $F_y=F\sin\theta$ |
| Resultant of many forces | $R_x=\sum F_x$, $R_y=\sum F_y$ |
| Magnitude | $R=\sqrt{R_x^2+R_y^2}$ |
| Direction | $\tan\phi=R_y/R_x$ (check quadrant) |

> বাংলা টিপস: কোণের পাশের উপাংশে $\cos$, বিপরীত উপাংশে $\sin$ — কোন কোণ থেকে মাপছ তা আগে ঠিক করো।

### Definition / Formula Box

$F_x=F\cos\theta$, $F_y=F\sin\theta$; $R=\sqrt{(\sum F_x)^2+(\sum F_y)^2}$.

### Worked Examples

**Example 1.** Resolve $20$ N at $30^\circ$ above horizontal. **Solution:** $F_x=20\cos30^\circ=10\sqrt3\approx17.3$ N, $F_y=20\sin30^\circ=10$ N.

**Example 2.** Forces $3$ N east and $4$ N north. **Solution:** $R=5$ N at $\tan^{-1}(4/3)\approx53.1^\circ$ north of east.

**Example 3.** A fictional rope pulls with $50$ N at angle with $\cos\theta=3/5$, $\sin\theta=4/5$. **Solution:** $F_x=30$ N, $F_y=40$ N.

### Diagram

```svg-spec
type: resolved-parts
elements: arrow F at angle theta above horizontal dashed line, dashed vertical/horizontal projections labelled F cos theta and F sin theta
labels: F, theta, F cos theta, F sin theta
```

বাংলা caption: একটি বলের অনুভূমিক ও উল্লম্ব উপাংশ।

### Safe Practical Task
On paper, resolve a $10$ N force at $60^\circ$ and check $\sqrt{F_x^2+F_y^2}=10$ N.

### ⚠ Common Mistakes
- Swapping $\sin$ and $\cos$ by ignoring which axis the angle is measured from.
- Forgetting signs for components in negative directions.

### Try Yourself
Resolve $10$ N at $60^\circ$ above horizontal. **Answer:** $F_x=5$ N, $F_y=5\sqrt3\approx8.7$ N.

## Lesson 3: Equilibrium and Lami's Theorem

**Objective:** Analyse three forces keeping a point in equilibrium.

### Key Words
- equilibrium — ভারসাম্য / সাম্যাবস্থা
- tension — টান
- weight — ওজন
- smooth — মসৃণ
- reaction — প্রতিক্রিয়া

### Explanation

A point is in equilibrium when the resultant is zero: $\sum F_x=0$ and $\sum F_y=0$. For exactly three forces, Lami's theorem says each force is proportional to the sine of the angle opposite it.

| Statement | Form |
|---|---|
| Equilibrium (components) | $\sum F_x=0,\ \sum F_y=0$ |
| Lami's theorem | $\dfrac{P}{\sin\alpha}=\dfrac{Q}{\sin\beta}=\dfrac{R}{\sin\gamma}$ |
| Angles | $\alpha,\beta,\gamma$ opposite $P,Q,R$; $\alpha+\beta+\gamma=360^\circ$ |
| Weight | $W=mg$ (use $g$ as given in the problem) |

> বাংলা টিপস: Lami-র সূত্রে প্রতিটি বলের বিপরীতে থাকা কোণের $\sin$ নিতে হয়।

### Definition / Formula Box

Lami: $\dfrac{P}{\sin\alpha}=\dfrac{Q}{\sin\beta}=\dfrac{R}{\sin\gamma}$ for three concurrent forces in equilibrium.

### Worked Examples

**Example 1.** A fictional load of weight $100$ N hangs from two ropes at $90^\circ$ to each other, symmetric about vertical (each $45^\circ$ from vertical). **Solution:** By symmetry tensions equal $T$; vertical: $2T\cos45^\circ=100\Rightarrow T=100/\sqrt2=50\sqrt2\approx70.7$ N.

**Example 2.** Three forces in equilibrium with opposite angles $90^\circ,120^\circ,150^\circ$; force opposite $90^\circ$ is $20$ N. Find others. **Solution:** Ratio $20/\sin90^\circ=20$; others $20\sin120^\circ=10\sqrt3\approx17.3$ N and $20\sin150^\circ=10$ N.

**Example 3.** A point held by horizontal force $H$, vertical rope tension $T$, and weight $60$ N, with a diagonal rope at $30^\circ$ to horizontal replacing $H$... simpler: diagonal rope tension $T$ at $30^\circ$ balances weight $60$ N vertically. **Solution:** $T\sin30^\circ=60\Rightarrow T=120$ N; horizontal component $120\cos30^\circ=60\sqrt3\approx103.9$ N must be balanced by a horizontal force.

### Diagram

```svg-spec
type: lami-three-forces
elements: central point with three arrows P, Q, R separated by angles alpha, beta, gamma summing to 360 degrees
labels: P, Q, R, alpha, beta, gamma
```

বাংলা caption: তিনটি বলের ভারসাম্য ও বিপরীত কোণ।

### Safe Practical Task
Paper exercise only: draw three arrows at $120^\circ$ to each other with equal length and argue why they balance. Do not test with real hanging loads except under a teacher's supervision.

### ⚠ Common Mistakes
- Using the angle between forces instead of the opposite angle in Lami's theorem.
- Applying Lami to more or fewer than three forces.

### Try Yourself
Three equal forces in equilibrium: angle between each pair? **Answer:** $120^\circ$.

## Lesson 4: Parallel Forces

**Objective:** Find the resultant of like and unlike parallel forces.

### Key Words
- parallel forces — সমান্তরাল বল
- like forces — একই দিকের বল / সদৃশ বল
- unlike forces — বিপরীত দিকের বল / বিসদৃশ বল
- line of action — ক্রিয়ারেখা
- distance — দূরত্ব

### Explanation

| Case | Resultant | Position |
|---|---|---|
| Like parallel $P,Q$ | $R=P+Q$, same direction | divides join internally: $P\cdot d_P=Q\cdot d_Q$ |
| Unlike parallel $P>Q$ | $R=P-Q$, direction of larger | outside, on side of larger: $P\cdot d_P=Q\cdot d_Q$ |
| Equal unlike (couple) | $R=0$ | no single resultant; pure turning effect |

The resultant's line of action is closer to the larger force.

> বাংলা টিপস: বড় বলের কাছেই লব্ধি থাকে — দূরত্ব বলের ব্যস্তানুপাতে ভাগ হয়।

### Definition / Formula Box

Like: $R=P+Q$; unlike: $R=|P-Q|$; in both, $P\times(\text{its distance from }R)=Q\times(\text{its distance from }R)$.

### Worked Examples

**Example 1.** Like forces $30$ N and $10$ N, $40$ cm apart. **Solution:** $R=40$ N; distance from $30$ N force: $x$ with $30x=10(40-x)\Rightarrow40x=400\Rightarrow x=10$ cm.

**Example 2.** Unlike forces $50$ N up and $20$ N down, $30$ cm apart. **Solution:** $R=30$ N up; position $x$ from $50$ N force on its outer side: $50x=20(x+30)\Rightarrow30x=600\Rightarrow x=20$ cm.

**Example 3.** Two people carry a fictional uniform beam; loads share inversely with distance from centre — if one stands twice as far from centre as the other, they carry half as much. **Solution:** By $P d_P=Q d_Q$ with $d_P=2d_Q$, $P=Q/2$.

### Diagram

```svg-spec
type: parallel-forces
elements: horizontal bar, downward arrows P and Q at ends, single downward arrow R between them closer to P, distances marked
labels: P, Q, R, dP, dQ
```

বাংলা caption: সমান্তরাল বলের লব্ধির অবস্থান।

### Safe Practical Task
With a ruler balanced on a pencil (light objects only, on a desk), see how moving a coin shifts the balance point. No heavy loads; teacher supervision for any load test.

### ⚠ Common Mistakes
- Placing the resultant midway regardless of magnitudes.
- For unlike forces, placing $R$ between them.

### Try Yourself
Like forces $20$ N and $20$ N, $50$ cm apart: where is $R$? **Answer:** Midway, $25$ cm from each; $R=40$ N.

## Lesson 5: Moments and Couples

**Objective:** Calculate turning effects and equilibrium of a rigid body.

### Key Words
- moment — ভ্রামক / মোমেন্ট
- pivot — আলম্ব / ভরকেন্দ্রবিন্দু (ঘূর্ণনবিন্দু)
- couple — যুগ্ম বল / কাপল
- clockwise — ঘড়ির কাঁটার দিকে
- anticlockwise — ঘড়ির কাঁটার বিপরীত দিকে

### Explanation

Moment of a force about a point = force × perpendicular distance from the point to the line of action. Unit: N·m. A couple is two equal, opposite, parallel forces; its moment = force × distance between them, the same about any point.

| Concept | Formula / condition |
|---|---|
| Moment | $M=F\times d$ (perpendicular distance) |
| Rigid body equilibrium | $\sum F=0$ and $\sum M=0$ |
| Couple moment | $M=F\times a$ ($a$ = separation) |
| Principle of moments | Clockwise moments = anticlockwise moments in balance |

> বাংলা টিপস: দূরত্ব সবসময় লম্ব দূরত্ব — বলের রেখা থেকে বিন্দু পর্যন্ত সবচেয়ে ছোট দূরত্ব।

### Definition / Formula Box

$M=Fd$; equilibrium of a rigid body: $\sum F_x=0$, $\sum F_y=0$, $\sum M=0$.

### Worked Examples

**Example 1.** Fictional force $20$ N applied perpendicularly $0.5$ m from a pivot. **Solution:** $M=20\times0.5=10$ N·m.

**Example 2.** A seesaw: $30$ kg child $2$ m from pivot; where must a $20$ kg child sit? **Solution:** $30\times2=20\times x$ (weights proportional to mass) $\Rightarrow x=3$ m. (Paper calculation; real seesaw use needs adult supervision.)

**Example 3.** Couple: two $15$ N forces $0.4$ m apart. **Solution:** $M=15\times0.4=6$ N·m, resultant force zero.

### Diagram

```svg-spec
type: moment-pivot
elements: horizontal beam on triangular pivot, downward arrow F at distance d from pivot, curved arrow showing rotation
labels: F, d, pivot, M = Fd
```

বাংলা caption: আলম্বের সাপেক্ষে বলের ভ্রামক।

### Safe Practical Task
Calculate (on paper) moments for opening a door by pushing near the hinge vs near the handle; explain the difference. No forceful pushing experiments.

### ⚠ Common Mistakes
- Using slant distance instead of perpendicular distance.
- Thinking a couple has a resultant force.

### Try Yourself
Force $8$ N, perpendicular distance $1.5$ m: moment? **Answer:** $12$ N·m.

## Lesson 6: Centre of Gravity

**Objective:** Understand and locate the centre of gravity of simple bodies.

### Key Words
- centre of gravity — ভারকেন্দ্র
- uniform — সুষম
- lamina — পাত / পাতলা পাত
- stability — স্থায়িত্ব
- base — ভূমি / ভিত্তি

### Explanation

The centre of gravity (CG) is the point where the whole weight may be considered to act. For uniform bodies it is the geometric centre.

| Body (uniform) | Centre of gravity |
|---|---|
| Rod / wire | Midpoint |
| Rectangular lamina | Intersection of diagonals |
| Triangular lamina | Centroid: average of vertices; $1/3$ of median from base |
| Circular disc | Centre |
| Semicircular lamina | On axis of symmetry, $4r/(3\pi)$ from centre of diameter |
| Composite body | $\bar{x}=\dfrac{\sum m_i x_i}{\sum m_i}$ |

A body topples when the vertical line through CG falls outside its base; lower CG and wider base give more stability.

> বাংলা টিপস: ভারকেন্দ্র যত নিচে ও ভিত্তি যত চওড়া, বস্তু তত স্থিতিশীল।

### Definition / Formula Box

$\bar{x}=\dfrac{\sum m_i x_i}{\sum m_i}$, $\bar{y}=\dfrac{\sum m_i y_i}{\sum m_i}$ for composite bodies.

### Worked Examples

**Example 1.** Uniform rod $2$ m: CG position? **Solution:** Midpoint, $1$ m from each end.

**Example 2.** Two fictional masses $2$ kg at $x=0$ and $3$ kg at $x=5$ m on a light rod. **Solution:** $\bar{x}=(0+15)/5=3$ m.

**Example 3.** Triangular lamina, median $9$ cm. **Solution:** CG is $9/3=3$ cm from base along median ($6$ cm from vertex).

### Diagram

```svg-spec
type: centre-of-gravity
elements: rectangle lamina with both diagonals, intersection marked CG, vertical dashed line from CG to base inside base width
labels: CG, base
```

বাংলা caption: আয়তাকার পাতের ভারকেন্দ্র।

### Safe Practical Task
Find the balance point of a cardboard rectangle on a fingertip (light card only) and compare with the diagonal intersection. No heavy or sharp objects.

### ⚠ Common Mistakes
- Assuming CG is always inside the material (a ring's CG is at its centre, in empty space).
- Forgetting composite parts may need subtraction for cut-outs.

### Try Yourself
Masses $1$ kg at $x=0$, $1$ kg at $x=4$ m: $\bar{x}$? **Answer:** $2$ m.

## Summary

Forces combine by parallelogram/triangle laws or components; equilibrium means zero resultant force and zero resultant moment; Lami's theorem handles three forces; parallel forces and moments locate resultants; centre of gravity summarises where weight acts. বাংলা সারসংক্ষেপ: লব্ধি, উপাংশ, ভারসাম্য, ভ্রামক ও ভারকেন্দ্র — এই ধারণাগুলোই স্থিতিবিদ্যার ভিত্তি।

## Revision

- $R=\sqrt{P^2+Q^2+2PQ\cos\theta}$ and direction formula.
- Components $F\cos\theta$, $F\sin\theta$ with correct angle reference.
- Lami's theorem with opposite angles.
- Parallel forces: $Pd_P=Qd_Q$.
- Moment $M=Fd$; couple moment; CG formulas.

## Key Terms

Force (বল), resultant (লব্ধি), component (উপাংশ), equilibrium (ভারসাম্য), tension (টান), moment (ভ্রামক), couple (যুগ্ম বল), centre of gravity (ভারকেন্দ্র).

## Exam Tips

- Draw a clear force diagram first; label angles.
- State which angle you resolve from.
- For Lami, mark opposite angles explicitly.
- Moments: always use perpendicular distance; keep units N·m.
- Safety in practicals: heavy loads and tension tests only under teacher supervision.

## Practice

1. $P=5$ N, $Q=12$ N at $90^\circ$: $R$? **Answer:** $13$ N.
2. Resolve $40$ N at $60^\circ$ above horizontal. **Answer:** $F_x=20$ N, $F_y=20\sqrt3\approx34.6$ N.
3. Two equal forces $10$ N at $120^\circ$: $R$? **Answer:** $\sqrt{100+100+200(-1/2)}=\sqrt{100}=10$ N.
4. Three forces in equilibrium, opposite angles $90^\circ,135^\circ,135^\circ$, force opposite $90^\circ$ is $10$ N; find others. **Answer:** $10\sin135^\circ=5\sqrt2\approx7.1$ N each.
5. Like parallel $15$ N and $5$ N, $20$ cm apart: position of $R$ from $15$ N force. **Answer:** $15x=5(20-x)\Rightarrow x=5$ cm; $R=20$ N.
6. Unlike parallel $30$ N and $10$ N: $R$ magnitude/direction. **Answer:** $20$ N in direction of $30$ N force.
7. Moment of $25$ N at perpendicular distance $0.2$ m. **Answer:** $5$ N·m.
8. Couple of $10$ N forces $0.3$ m apart: moment. **Answer:** $3$ N·m.
9. Masses $4$ kg at $x=1$, $2$ kg at $x=4$: $\bar{x}$. **Answer:** $(4+8)/6=2$ m.
10. A weight $80$ N hangs from a rope; tension in equilibrium? **Answer:** $80$ N upward.

## MCQ

1. Unit of force is — (a) newton (b) joule (c) watt (d) pascal. **Answer: (a)**.
2. Resultant of $3$ N and $4$ N at $90^\circ$ is — (a) $7$ N (b) $5$ N (c) $1$ N (d) $12$ N. **Answer: (b)** — $\sqrt{9+16}$.
3. Horizontal component of $F$ at $\theta$ to horizontal is — (a) $F\sin\theta$ (b) $F\tan\theta$ (c) $F\cos\theta$ (d) $F/\cos\theta$. **Answer: (c)**.
4. Lami's theorem applies to — (a) two forces (b) any number (c) parallel forces only (d) three concurrent forces in equilibrium. **Answer: (d)**.
5. Moment unit is — (a) N·m (b) N/m (c) kg·m (d) N·s. **Answer: (a)**.
6. A couple has resultant force — (a) $2F$ (b) zero (c) $F$ (d) $F/2$. **Answer: (b)**.
7. CG of a uniform rod is at its — (a) end (b) quarter point (c) midpoint (d) third point. **Answer: (c)**.
8. Like parallel forces $10$ N and $6$ N give $R$ — (a) $4$ N (b) $60$ N (c) $8$ N (d) $16$ N. **Answer: (d)**.
9. Equilibrium of a point requires — (a) $\sum F_x=0$ and $\sum F_y=0$ (b) only $\sum F_x=0$ (c) only $\sum M=0$ (d) $R$ maximum. **Answer: (a)**.
10. $\theta=180^\circ$ between $P$ and $Q$ gives $R$ — (a) $P+Q$ (b) $|P-Q|$ (c) $\sqrt{P^2+Q^2}$ (d) $PQ$. **Answer: (b)**.
11. Moment of $10$ N at $0.5$ m perpendicular distance is — (a) $20$ N·m (b) $0.05$ N·m (c) $5$ N·m (d) $10.5$ N·m. **Answer: (c)**.
12. Stability increases when CG is — (a) higher (b) outside base (c) at top (d) lower with wider base. **Answer: (d)**.
13. Vertical component of $20$ N at $30^\circ$ to horizontal is — (a) $10$ N (b) $17.3$ N (c) $20$ N (d) $40$ N. **Answer: (a)** — $20\sin30^\circ$.
14. Three equal forces in equilibrium have angles between them — (a) $90^\circ$ (b) $120^\circ$ (c) $60^\circ$ (d) $180^\circ$. **Answer: (b)**.
15. Unlike parallel $50$ N and $30$ N: $R$ is — (a) $80$ N (b) $15$ N (c) $20$ N (d) $1500$ N. **Answer: (c)**.

## Short Questions

1. Define resultant. **Answer:** A single force with the same effect as the given forces combined.
2. State the triangle law. **Answer:** Two forces represented by two sides of a triangle in order have resultant represented by the third side in reverse order.
3. Why is force a vector? **Answer:** It has magnitude and direction and adds by vector rules.
4. State conditions for rigid-body equilibrium. **Answer:** $\sum F_x=0$, $\sum F_y=0$, $\sum M=0$.
5. What is a couple? **Answer:** Two equal, opposite, parallel forces with different lines of action.
6. Where is CG of a uniform triangular lamina? **Answer:** Centroid, one-third of each median from the base.
7. A force acts through the pivot: its moment? **Answer:** Zero, perpendicular distance is zero.
8. Why must load/tension tests be supervised? **Answer:** Heavy or tensioned setups can fall or snap and injure; teacher supervision keeps the practical safe.

## Creative Questions

**Creative 1.** Fictional forces $P=6$ N east and $Q=8$ N north act at a point.
(ক) Find $R$. **Answer:** $\sqrt{36+64}=10$ N.
(খ) Find its direction. **Answer:** $\tan\phi=8/6=4/3$, $\phi\approx53.1^\circ$ north of east.
(গ) What single force balances them? **Answer:** $10$ N at $53.1^\circ$ south of west.
(ঘ) If $Q$ reverses to south, find new $R$ and direction. **Answer:** Still $10$ N, now $53.1^\circ$ south of east.

**Creative 2.** A fictional sign of weight $120$ N hangs symmetrically from two ropes, each making $30^\circ$ with the vertical.
(ক) Draw/describe forces. **Answer:** Weight down, two tensions up-left and up-right at $30^\circ$ to vertical.
(খ) Find tension in each rope. **Answer:** $2T\cos30^\circ=120\Rightarrow T=120/\sqrt3=40\sqrt3\approx69.3$ N.
(গ) Verify with Lami's theorem. **Answer:** Angles opposite: weight opposite $60^\circ$ (between ropes), each tension opposite $150^\circ$; $120/\sin60^\circ=80\sqrt3$; $T=80\sqrt3\sin150^\circ=40\sqrt3$ ✓.
(ঘ) Explain why ropes must never be tested with real heavy loads without a teacher. **Answer:** A snapping rope or falling load can cause serious injury; supervised setup, rated equipment and safe distances are essential.

**Creative 3.** A fictional uniform beam $4$ m long, weight $40$ N, rests on supports at its ends; an extra $60$ N load sits $1$ m from the left support.
(ক) Where does beam weight act? **Answer:** Midpoint, $2$ m from each end.
(খ) Total downward force? **Answer:** $100$ N.
(গ) Find reactions at supports. **Answer:** Moments about left: $R_R\times4=40\times2+60\times1=140\Rightarrow R_R=35$ N; $R_L=100-35=65$ N.
(ঘ) If the $60$ N load moves to the midpoint, find reactions and comment. **Answer:** $R_R=(80+120)/4=50$ N, $R_L=50$ N; symmetric loading gives equal reactions.
