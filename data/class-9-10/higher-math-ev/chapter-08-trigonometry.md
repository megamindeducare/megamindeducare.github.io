# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 8: Trigonometry

### Editorial Note
আসসালামু আলাইকুম। This chapter is original writing prepared for learning support; it is not copied or translated from any textbook. Explanations are in English with Bangla support so that English Version students can connect new terms with familiar language. Status: **qc** — content checked for calculation and clarity, but **not verified** against a printed edition; printed page numbers are unverified. We respect all religions and all people with equal dignity. No bullying, mocking, or discrimination is acceptable in class, group work, or online discussion; help classmates kindly and ask questions respectfully.

### Chapter Introduction
Trigonometry connects angles with lengths. In this chapter angles are measured in radians as well as degrees, which makes arc length and sector area formulas simple. We extend sine, cosine, and tangent beyond acute angles using quadrants, learn associated-angle and compound-angle formulas, solve trigonometric equations, apply trigonometry to heights and distances, and sketch the graphs of $\sin x$, $\cos x$, and $\tan x$. Exact values for $30^\circ$, $45^\circ$, and $60^\circ$ should be known by heart.
> Bangla support: ত্রিকোণমিতি কোণ ও বাহুর দৈর্ঘ্যের সম্পর্ক শেখায়। রেডিয়ান, চতুর্ভাগ অনুযায়ী চিহ্ন, যৌগিক কোণের সূত্র ও লেখচিত্র এই অধ্যায়ের মূল বিষয়।

### Learning Outcomes
By the end of this chapter, students will be able to:
1. Convert between degrees and radians and use arc length and sector area formulas.
2. Determine signs of trigonometric ratios in each quadrant.
3. Use associated angles to reduce ratios to acute angles.
4. Prove and use basic identities including $\sin^2\theta+\cos^2\theta=1$.
5. Use compound-angle formulas for $\sin(A\pm B)$, $\cos(A\pm B)$, $\tan(A\pm B)$.
6. Use double-angle and related multiple-angle formulas.
7. Solve simple trigonometric equations in a given interval.
8. Apply trigonometry to heights and distances and sketch $\sin$, $\cos$, $\tan$ graphs.

### Lesson 1: Radian Measure, Arc Length and Sector Area
**Objective:** Convert angle units and calculate arc length and sector area.
**Key Words**
- Radian — রেডিয়ান — angle subtending arc equal to radius.
- Arc — চাপ — part of a circle's circumference.
- Sector — বৃত্তকলা — region bounded by two radii and an arc.
- Subtend — সম্মুখে থাকা — form an angle at the centre.
- Convert — রূপান্তর করা — change units.

**Explanation**
One radian is the angle at the centre when arc length equals radius. A full turn is $2\pi$ radians $=360^\circ$, so $\pi$ rad $=180^\circ$. To convert degrees to radians multiply by $\pi/180$; reverse multiply by $180/\pi$. For radius $r$ and angle $\theta$ in radians, arc length $s=r\theta$ and sector area $A=\tfrac12 r^2\theta$. These formulas require radians.

| Degrees | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $180^\circ$ |
|---|---|---|---|---|---|
| Radians | $\pi/6$ | $\pi/4$ | $\pi/3$ | $\pi/2$ | $\pi$ |

> Bangla support: $\pi$ রেডিয়ান $=180^\circ$। চাপের দৈর্ঘ্য $s=r\theta$ — এখানে $\theta$ অবশ্যই রেডিয়ানে হতে হবে।
> **Formula Box:** $s=r\theta$, $A=\tfrac12r^2\theta$ ($\theta$ in radians); $180^\circ=\pi$ rad.

**Worked Examples**
1. Fictional practice: Convert $150^\circ$ to radians.
   Step 1: $150\times\pi/180=5\pi/6$. **Answer: $5\pi/6$ rad**
2. Fictional practice: Radius 7 cm, angle $60^\circ$. Find arc length (use $\pi=22/7$).
   Step 1: $\theta=\pi/3$. Step 2: $s=7\times\pi/3=22/3\approx7.33$ cm. **Answer: $\approx7.33$ cm**
3. Fictional practice: Radius 6 cm, $\theta=2$ rad. Sector area?
   Step 1: $A=\tfrac12\times36\times2=36$ cm$^2$. **Answer: $36\text{ cm}^2$**

**Deeper Understanding — Why Radians?**
- Radians measure angle by arc length divided by radius.
- This makes $s=r\theta$ exact and simple.
- In degrees, $s=(\theta/360)\times2\pi r$ needs extra factors.
- Sector area is the fraction $\theta/(2\pi)$ of $\pi r^2$.
- Simplifying gives $A=\tfrac12r^2\theta$.
- One radian is about $57.3^\circ$.
- Angles in calculus are almost always in radians.
- Always label radian answers, e.g. $1.2$ rad.
- Keep $\pi$ symbolic for exact answers.
- Use $\pi=22/7$ only when the question instructs it.
- **Checkpoint:** $r=5$, $\theta=1.2$ rad gives $s=6$ units.

**svg-spec:** Circle with centre, two radii enclosing angle θ, highlighted arc labelled s and shaded sector; symbolic, no person.
**Safe Practical Activity:** Wrap string around a circular lid, measure radius and a marked arc, and estimate the angle in radians as $s/r$.
**⚠ Common Mistakes**
- Using degrees directly in $s=r\theta$.
- Confusing sector area with triangle area.
**Try Yourself:** Convert $270^\circ$ to radians. **Answer: $3\pi/2$ rad.**

### Lesson 2: Trigonometric Ratios and Signs by Quadrant
**Objective:** Define ratios for any angle and determine their signs.
**Key Words**
- Quadrant — চতুর্ভাগ — one of four regions of coordinate plane.
- Sine — সাইন — $y/r$ for point on terminal arm.
- Cosine — কোসাইন — $x/r$.
- Tangent — ট্যানজেন্ট — $y/x=\sin\theta/\cos\theta$.
- Terminal arm — প্রান্তিক বাহু — ray after rotation.

**Explanation**
Place angle $\theta$ at origin, initial arm on positive $x$-axis, rotate anticlockwise. For point $(x,y)$ on terminal arm at distance $r=\sqrt{x^2+y^2}$, $\sin\theta=y/r$, $\cos\theta=x/r$, $\tan\theta=y/x$. Signs follow signs of $x$ and $y$. Remember ASTC: All positive in Q1, Sine in Q2, Tangent in Q3, Cosine in Q4.

| Quadrant | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|
| I ($0$–$90^\circ$) | + | + | + |
| II ($90$–$180^\circ$) | + | − | − |
| III ($180$–$270^\circ$) | − | − | + |
| IV ($270$–$360^\circ$) | − | + | − |

> Bangla support: ASTC মনে রাখো — কোন চতুর্ভাগে কোন অনুপাত ধনাত্মক তা সহজে বোঝা যায়।
> **Definition Box:** $\sin\theta=y/r$, $\cos\theta=x/r$, $\tan\theta=y/x$; ASTC sign rule.

**Worked Examples**
1. Fictional practice: Point $(-3,4)$ on terminal arm. Find $\sin\theta,\cos\theta,\tan\theta$.
   Step 1: $r=5$. Step 2: $\sin\theta=4/5$, $\cos\theta=-3/5$, $\tan\theta=-4/3$. **Answer: $4/5,\ -3/5,\ -4/3$**
2. Fictional practice: $\theta$ in Q3 and $\sin\theta=-5/13$. Find $\cos\theta$.
   Step 1: $\cos^2\theta=1-25/169=144/169$. Q3 cosine negative. **Answer: $\cos\theta=-12/13$**
3. Fictional practice: Sign of $\tan 200^\circ$?
   Step 1: $200^\circ$ in Q3, tangent positive. **Answer: Positive**

**Deeper Understanding — Unit Circle Thinking**
- On the unit circle $r=1$, so $\sin\theta=y$ and $\cos\theta=x$.
- Thus $-1\le\sin\theta\le1$ and $-1\le\cos\theta\le1$.
- Tangent $y/x$ can be any real number.
- Tangent is undefined when $x=0$, i.e. $\theta=90^\circ,270^\circ$.
- Reference angle is the acute angle with the $x$-axis.
- Magnitude comes from the reference angle.
- Sign comes from the quadrant (ASTC).
- This two-step method prevents most sign errors.
- Sketch the terminal arm before calculating.
- **Checkpoint:** $\cos150^\circ$ is negative; magnitude $\cos30^\circ=\sqrt3/2$, so $-\sqrt3/2$.

**svg-spec:** Coordinate axes with four quadrants labelled ASTC and a terminal arm in Q2 with point (x,y); symbolic, no person.
**Safe Practical Activity:** Draw angles on graph paper with a protractor and predict signs before checking with a calculator in degree mode.
**⚠ Common Mistakes**
- Taking $r$ negative; $r$ is a length, always positive.
- Forgetting quadrant sign after using identity.
**Try Yourself:** Sign of $\cos 300^\circ$? **Answer: Positive (Q4).**

### Lesson 3: Associated Angles and Identities
**Objective:** Reduce ratios of associated angles and use fundamental identities.
**Key Words**
- Associated angle — সংশ্লিষ্ট কোণ — angle related to $\theta$ like $180^\circ-\theta$.
- Identity — অভেদ — equality true for all allowed values.
- Complementary — পূরক — summing to $90^\circ$.
- Supplementary — সম্পূরক — summing to $180^\circ$.
- Reciprocal — বিপরীত/অন্যোন্যক — e.g. $\sec\theta=1/\cos\theta$.

**Explanation**
Associated angles: $\sin(180^\circ-\theta)=\sin\theta$, $\cos(180^\circ-\theta)=-\cos\theta$, $\sin(90^\circ-\theta)=\cos\theta$, $\cos(90^\circ-\theta)=\sin\theta$, $\sin(-\theta)=-\sin\theta$, $\cos(-\theta)=\cos\theta$. Fundamental identities: $\sin^2\theta+\cos^2\theta=1$, $1+\tan^2\theta=\sec^2\theta$, $1+\cot^2\theta=\csc^2\theta$. Divide the first by $\cos^2\theta$ or $\sin^2\theta$ to get the others.

| Angle | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|
| $90^\circ-\theta$ | $\cos\theta$ | $\sin\theta$ | $\cot\theta$ |
| $180^\circ-\theta$ | $\sin\theta$ | $-\cos\theta$ | $-\tan\theta$ |
| $180^\circ+\theta$ | $-\sin\theta$ | $-\cos\theta$ | $\tan\theta$ |
| $360^\circ-\theta$ | $-\sin\theta$ | $\cos\theta$ | $-\tan\theta$ |

> Bangla support: বড় কোণকে ছোট সূক্ষ্ম কোণে নামিয়ে আনাই সংশ্লিষ্ট কোণের কাজ; চিহ্ন চতুর্ভাগ দেখে ঠিক করো।
> **Formula Box:** $\sin^2\theta+\cos^2\theta=1$; $1+\tan^2\theta=\sec^2\theta$.

**Worked Examples**
1. Fictional practice: Find $\sin150^\circ$ exactly.
   Step 1: $\sin(180^\circ-30^\circ)=\sin30^\circ=1/2$. **Answer: $1/2$**
2. Fictional practice: Find $\cos240^\circ$.
   Step 1: $\cos(180^\circ+60^\circ)=-\cos60^\circ=-1/2$. **Answer: $-1/2$**
3. Fictional practice: If $\tan\theta=3/4$ (acute), find $\sec\theta$.
   Step 1: $\sec^2\theta=1+9/16=25/16$, acute so positive. **Answer: $5/4$**

**Deeper Understanding — Identities**
- Identities hold for all angles where both sides are defined.
- $\sin^2\theta+\cos^2\theta=1$ comes from Pythagoras on unit circle.
- Dividing by $\cos^2\theta$ gives $\tan^2\theta+1=\sec^2\theta$.
- Dividing by $\sin^2\theta$ gives $1+\cot^2\theta=\csc^2\theta$.
- To prove an identity, transform one side into the other.
- Do not assume what you are trying to prove.
- Convert everything to sine and cosine if stuck.
- Associated angles are reflections/rotations on unit circle.
- $180^\circ-\theta$ reflects across the $y$-axis: $y$ same, $x$ negated.
- Hence sine unchanged, cosine changes sign.
- **Checkpoint:** $\sin(180^\circ-\theta)=\sin\theta$; $\cos(180^\circ-\theta)=-\cos\theta$.

**svg-spec:** Unit circle with angles θ and 180−θ marked, symmetric points joined by dashed horizontal line; symbolic, no person.
**Safe Practical Activity:** Make a table of $\sin\theta$ and $\sin(180^\circ-\theta)$ for several values using a calculator and observe equality.
**⚠ Common Mistakes**
- Writing $\sin(180^\circ-\theta)=-\sin\theta$ (sign error).
- Using $\sin^2\theta+\cos^2\theta=1$ as $\sin\theta+\cos\theta=1$.
**Try Yourself:** $\tan135^\circ=$? **Answer: $-1$.**

### Lesson 4: Compound Angles
**Objective:** Use $\sin(A\pm B)$, $\cos(A\pm B)$, $\tan(A\pm B)$ formulas.
**Key Words**
- Compound angle — যৌগিক কোণ — sum or difference of two angles.
- Expand — বিস্তার করা — write using formula.
- Exact value — সঠিক মান — value in surds/fractions.
- Surd — করণী — irrational root such as $\sqrt3$.
- Simplify — সরল করা — reduce to simplest form.

**Explanation**
$\sin(A+B)=\sin A\cos B+\cos A\sin B$; $\sin(A-B)=\sin A\cos B-\cos A\sin B$. $\cos(A+B)=\cos A\cos B-\sin A\sin B$; $\cos(A-B)=\cos A\cos B+\sin A\sin B$. $\tan(A+B)=\dfrac{\tan A+\tan B}{1-\tan A\tan B}$; $\tan(A-B)=\dfrac{\tan A-\tan B}{1+\tan A\tan B}$. These give exact values like $\sin75^\circ=\sin(45^\circ+30^\circ)$.

| Formula | Pattern to remember |
|---|---|
| $\sin(A\pm B)$ | sin cos ± cos sin |
| $\cos(A\pm B)$ | cos cos ∓ sin sin |
| $\tan(A\pm B)$ | (tan ± tan)/(1 ∓ tan tan) |

> Bangla support: সাইনে চিহ্ন একই থাকে, কোসাইনে উল্টে যায় — এই ছন্দ মনে রাখলেই সূত্র ভুল হবে না।
> **Formula Box:** $\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B$; $\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$.

**Worked Examples**
1. Fictional practice: Find $\sin75^\circ$ exactly.
   Step 1: $\sin45\cos30+\cos45\sin30=(\sqrt2/2)(\sqrt3/2)+(\sqrt2/2)(1/2)=(\sqrt6+\sqrt2)/4$. **Answer: $(\sqrt6+\sqrt2)/4$**
2. Fictional practice: Find $\cos15^\circ$.
   Step 1: $\cos(45^\circ-30^\circ)=\cos45\cos30+\sin45\sin30=(\sqrt6+\sqrt2)/4$. **Answer: $(\sqrt6+\sqrt2)/4$**
3. Fictional practice: If $\tan A=1/2,\tan B=1/3$, find $\tan(A+B)$.
   Step 1: $(1/2+1/3)/(1-1/6)=(5/6)/(5/6)=1$. **Answer: $1$**

**Deeper Understanding — Compound Angles**
- Compound formulas work for any angles, not only acute ones.
- They explain why $\sin(A+B)\ne\sin A+\sin B$ in general.
- Exact values for $15^\circ$ and $75^\circ$ come from $45^\circ\pm30^\circ$.
- Similarly $\sin105^\circ=\sin(60^\circ+45^\circ)$.
- Keep surds exact; do not round early.
- Rationalise denominators when presenting final answers.
- Tangent formula needs denominator $1-\tan A\tan B\ne0$.
- If denominator is zero, $A+B=90^\circ$ (tangent undefined).
- **Checkpoint:** $\tan15^\circ=2-\sqrt3\approx0.268$.

**svg-spec:** Two adjacent angles A and B at origin with combined arc labelled A+B; symbolic, no person.
**Safe Practical Activity:** Verify $\sin75^\circ$ exact value against calculator decimal (about $0.9659$) and discuss rounding.
**⚠ Common Mistakes**
- Writing $\sin(A+B)=\sin A+\sin B$.
- Sign error in $\cos(A+B)$.
**Try Yourself:** $\sin15^\circ$ exactly? **Answer: $(\sqrt6-\sqrt2)/4$.**

### Lesson 5: Multiple Angles
**Objective:** Use double-angle formulas derived from compound angles.
**Key Words**
- Multiple angle — গুণিতক কোণ — $2\theta$, $3\theta$, etc.
- Double angle — দ্বিগুণ কোণ — $2\theta$.
- Half angle — অর্ধ কোণ — $\theta/2$.
- Derive — প্রতিপাদন করা — obtain from known formula.
- Substitute — প্রতিস্থাপন করা — replace a variable.

**Explanation**
Set $B=A=\theta$ in compound formulas: $\sin2\theta=2\sin\theta\cos\theta$; $\cos2\theta=\cos^2\theta-\sin^2\theta=2\cos^2\theta-1=1-2\sin^2\theta$; $\tan2\theta=\dfrac{2\tan\theta}{1-\tan^2\theta}$. Choose the form of $\cos2\theta$ that matches given information. These also give half-angle relations, e.g. $\sin^2(\theta/2)=(1-\cos\theta)/2$.

| Formula | Useful when |
|---|---|
| $\cos2\theta=2\cos^2\theta-1$ | $\cos\theta$ known |
| $\cos2\theta=1-2\sin^2\theta$ | $\sin\theta$ known |
| $\sin2\theta=2\sin\theta\cos\theta$ | both known |

> Bangla support: যৌগিক কোণের সূত্রে $A=B=\theta$ বসালেই দ্বিগুণ কোণের সূত্র পাওয়া যায়।
> **Formula Box:** $\sin2\theta=2\sin\theta\cos\theta$; $\cos2\theta=\cos^2\theta-\sin^2\theta$.

**Worked Examples**
1. Fictional practice: $\sin\theta=3/5$, $\theta$ acute. Find $\sin2\theta$.
   Step 1: $\cos\theta=4/5$. Step 2: $\sin2\theta=2(3/5)(4/5)=24/25$. **Answer: $24/25$**
2. Fictional practice: Same $\theta$, find $\cos2\theta$.
   Step 1: $\cos^2\theta-\sin^2\theta=16/25-9/25=7/25$. **Answer: $7/25$**
3. Fictional practice: $\tan\theta=1/3$. Find $\tan2\theta$.
   Step 1: $(2/3)/(1-1/9)=(2/3)/(8/9)=3/4$. **Answer: $3/4$**

**Deeper Understanding — Multiple Angles**
- Double-angle formulas are compound formulas with $A=B$.
- Triple-angle formulas exist but are beyond core requirement here.
- Choose $\cos2\theta$ form matching the given ratio.
- If only $\tan\theta$ is given, use tangent double-angle form.
- Watch quadrant: $2\theta$ may lie in a different quadrant.
- Example: $\theta=100^\circ$ gives $2\theta=200^\circ$ (Q3).
- Half-angle signs depend on quadrant of $\theta/2$.
- Squaring can introduce sign ambiguity; resolve with quadrant.
- **Checkpoint:** $\sin2\theta$ when $\theta=30^\circ$: $2(1/2)(\sqrt3/2)=\sqrt3/2=\sin60^\circ$. ✓

**svg-spec:** Angle θ and doubled angle 2θ arcs at origin on unit circle; symbolic, no person.
**Safe Practical Activity:** Check $\sin60^\circ=2\sin30^\circ\cos30^\circ$ numerically with known exact values.
**⚠ Common Mistakes**
- Writing $\sin2\theta=2\sin\theta$.
- Choosing wrong sign for $\cos\theta$ from quadrant.
**Try Yourself:** $\cos\theta=5/13$ acute; $\cos2\theta=$? **Answer: $2(25/169)-1=-119/169$.**

### Lesson 6: Trigonometric Equations, Heights and Distances, Graphs
**Objective:** Solve equations, apply to elevation problems, and sketch basic graphs.
**Key Words**
- Equation — সমীকরণ — equality to solve.
- Angle of elevation — উন্নতি কোণ — angle looking upward.
- Angle of depression — অবনতি কোণ — angle looking downward.
- Period — পর্যায় — length of one full cycle.
- Amplitude — বিস্তার — maximum displacement from axis.

**Explanation**
To solve $\sin\theta=k$ in $0^\circ\le\theta<360^\circ$, find acute reference angle, then place solutions in quadrants where sine has correct sign. Heights: $\tan(\text{elevation})=\text{height}/\text{distance}$. Graphs: $y=\sin x$ and $y=\cos x$ have period $360^\circ$ ($2\pi$), amplitude 1; $y=\tan x$ has period $180^\circ$ ($\pi$) and asymptotes at $90^\circ,270^\circ,\dots$ where $\cos x=0$.

| Function | Period | Range | Key points |
|---|---|---|---|
| $\sin x$ | $360^\circ$ | $[-1,1]$ | max at $90^\circ$ |
| $\cos x$ | $360^\circ$ | $[-1,1]$ | max at $0^\circ$ |
| $\tan x$ | $180^\circ$ | all reals | asymptote $90^\circ$ |

> Bangla support: সমীকরণ সমাধানে প্রথমে সূক্ষ্ম কোণ বের করে চতুর্ভাগ অনুযায়ী সব সমাধান লেখো; উচ্চতার অঙ্কে $\tan$ সবচেয়ে কাজে লাগে।
> **Formula Box:** $\tan(\text{elevation})=\dfrac{\text{opposite height}}{\text{horizontal distance}}$; periods: sin/cos $2\pi$, tan $\pi$.

**Worked Examples**
1. Fictional practice: Solve $\sin\theta=1/2$, $0^\circ\le\theta<360^\circ$.
   Step 1: Reference $30^\circ$; sine positive in Q1, Q2. **Answer: $\theta=30^\circ,150^\circ$**
2. Fictional practice: Fictional tower: from 30 m away, elevation $45^\circ$. Height?
   Step 1: $h=30\tan45^\circ=30$ m. **Answer: 30 m**
3. Fictional practice: Solve $\cos\theta=-1/2$, $0^\circ\le\theta<360^\circ$.
   Step 1: Reference $60^\circ$; cosine negative in Q2, Q3: $180-60=120$, $180+60=240$. **Answer: $\theta=120^\circ,240^\circ$**

**Deeper Understanding — Equations and Graphs**
- Sine/cosine equations usually have two solutions per $360^\circ$.
- Tangent equations have two solutions per $360^\circ$ as period is $180^\circ$.
- Always read the interval given in the question.
- Include endpoints only if the interval includes them.
- Graphs help count solutions before solving.
- $y=\sin x$ crosses zero at $0^\circ,180^\circ,360^\circ$.
- $y=\cos x$ crosses zero at $90^\circ,270^\circ$.
- Elevation and depression angles are measured from horizontal.
- Depression from top equals elevation from bottom (alternate angles).
- **Checkpoint:** $\sin\theta=0$ in $[0^\circ,360^\circ)$ gives $0^\circ,180^\circ$.

**svg-spec:** Right triangle tower diagram with distance, height, elevation angle, plus small sine wave sketch; symbolic, no person.
**Safe Practical Activity:** Measure shadow length of a stick and sun elevation estimate on the ground; never look directly at the sun. Compute stick height and compare.
**⚠ Common Mistakes**
- Giving only one solution in $0^\circ$–$360^\circ$.
- Drawing $\tan x$ crossing its asymptotes.
**Try Yourself:** Solve $\tan\theta=1$, $0^\circ\le\theta<360^\circ$. **Answer: $45^\circ,225^\circ$.**

### Chapter Summary
Radians simplify arc and sector formulas: $s=r\theta$, $A=\tfrac12r^2\theta$. Signs follow ASTC. Associated angles reduce any ratio to an acute angle. Identities $\sin^2\theta+\cos^2\theta=1$ etc. link ratios. Compound-angle formulas give exact values and lead to double-angle formulas. Equations need all solutions in the interval using quadrant signs. Heights and distances use tangent of elevation/depression. Sine and cosine graphs repeat every $2\pi$ with amplitude 1; tangent repeats every $\pi$ with asymptotes.

### Revision Notes
- $\pi$ rad $=180^\circ$; $s=r\theta$; $A=\tfrac12r^2\theta$.
- ASTC: All, Sine, Tangent, Cosine positive by quadrant.
- $\sin^2\theta+\cos^2\theta=1$; $1+\tan^2\theta=\sec^2\theta$.
- $\sin(A\pm B)$, $\cos(A\pm B)$ sign patterns.
- $\sin2\theta=2\sin\theta\cos\theta$; $\cos2\theta$ three forms.
- Periods: sin/cos $360^\circ$, tan $180^\circ$.

- Worked pattern: draw diagram, mark angle, choose ratio, then calculate.
- Degrees to radians: multiply by $\pi/180$.
- Radians to degrees: multiply by $180/\pi$.
- Arc and sector formulas need radians.
- ASTC decides signs; reference angle decides magnitude.
- Associated angles reduce to acute angles.
- Identities: $\sin^2\theta+\cos^2\theta=1$ is the master identity.
- Compound angles: sine keeps sign, cosine flips sign.
- Double angles: set $A=B=\theta$ in compound formulas.
- Equations: list all solutions in the given interval.
- Graphs: sin/cos period $360^\circ$, tan period $180^\circ$.
- Tangent undefined at $90^\circ$ and $270^\circ$.
- Elevation is measured upward from horizontal.
- Depression is measured downward from horizontal.
- Exact values: $\sin30^\circ=1/2$, $\cos30^\circ=\sqrt3/2$, $\tan45^\circ=1$.
- Self-test: $\sin120^\circ=\sqrt3/2$.
- Self-test: $\cos225^\circ=-\sqrt2/2$.
- Self-test: sector $r=3$, $\theta=2$ rad has area $9$ square units.
- Keep surd form exact unless decimal requested.
- Check calculator mode before numeric work.

- Graph sketch checklist: axes, scale, intercepts, turning points.
- $y=\sin x$: starts at origin, rises to 1 at $90^\circ$.
- $y=\sin x$: back to 0 at $180^\circ$, minimum $-1$ at $270^\circ$.
- $y=\cos x$: starts at 1, zero at $90^\circ$, minimum $-1$ at $180^\circ$.
- $y=\cos x$: zero at $270^\circ$, back to 1 at $360^\circ$.
- $y=\tan x$: zero at $0^\circ$ and $180^\circ$, asymptote at $90^\circ$.
- $y=\tan x$: asymptote also at $270^\circ$ in $[0^\circ,360^\circ]$.
- Amplitude applies to sine and cosine, not tangent.
- Period can be read from repeating pattern of graph.
- In radians, period of sin/cos is $2\pi$, tan is $\pi$.
- Heights: opposite side is usually the unknown height.
- Distances: adjacent side is usually horizontal distance.
- Hypotenuse is line of sight distance.
- Use Pythagoras to check triangle side lengths.
- Round final applied answers sensibly, e.g. to 1 decimal place.
- State units: metres for height, degrees for angle.
- Fictional practice values in this chapter are for learning only.
- Respectful group work: explain reasoning, do not mock mistakes.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Radian | রেডিয়ান | angle unit, $\pi$ rad $=180^\circ$ |
| Sector | বৃত্তকলা | pie-slice region |
| Quadrant | চতুর্ভাগ | quarter of plane |
| Identity | অভেদ | always-true equality |
| Elevation | উন্নতি কোণ | upward angle |
| Period | পর্যায় | cycle length |

### Exam Tips
- Check calculator mode: degrees or radians as question demands.
- Draw a diagram for heights/distances and label known/unknown.
- For equations, state interval and list every solution.
- Keep exact surd form unless decimal is requested.
- In graphs, mark intercepts, maxima, asymptotes.

### Practice Exercises
1. Convert $120^\circ$ to radians. **Answer: $2\pi/3$ rad.**
2. Convert $3\pi/4$ rad to degrees. **Answer: $135^\circ$.**
3. Arc length: $r=10$ cm, $\theta=0.6$ rad. **Answer: $6$ cm.**
4. Sector area: $r=4$ cm, $\theta=\pi/2$. **Answer: $\tfrac12(16)(\pi/2)=4\pi$ cm$^2$.**
5. $\sin210^\circ=$? **Answer: $-1/2$.**
6. $\cos330^\circ=$? **Answer: $\sqrt3/2$.**
7. If $\cos\theta=12/13$ acute, $\sin\theta=$? **Answer: $5/13$.**
8. $\tan75^\circ$ exact? **Answer: $2+\sqrt3$.**
9. Solve $\sin\theta=\sqrt3/2$, $0^\circ\le\theta<360^\circ$. **Answer: $60^\circ,120^\circ$.**
10. From 20 m, elevation $60^\circ$; height? **Answer: $20\sqrt3\approx34.6$ m.**

### MCQ
1. $\pi$ radians equals: a) $90^\circ$ b) $180^\circ$ c) $360^\circ$ d) $270^\circ$
   **Answer: b** — half a full turn.
2. $\sin90^\circ$ equals: a) 0 b) $-1$ c) 1 d) undefined
   **Answer: c** — point $(0,r)$ gives $y/r=1$.
3. $\cos180^\circ$ equals: a) $-1$ b) 0 c) 1 d) $1/2$
   **Answer: a** — point $(-r,0)$.
4. $\tan45^\circ$ equals: a) 0 b) $\sqrt3$ c) $1/\sqrt3$ d) 1
   **Answer: d** — sine equals cosine at $45^\circ$.
5. In quadrant II, the positive ratio is: a) cosine b) sine c) tangent d) none
   **Answer: b** — ASTC: S in Q2.
6. In $s=r\theta$, $\theta$ must be in: a) radians b) degrees c) percent d) revolutions
   **Answer: a** — formula derived for radians.
7. $\sin^2\theta+\cos^2\theta$ equals: a) 0 b) 2 c) 1 d) $\tan\theta$
   **Answer: c** — fundamental identity.
8. $\sin2\theta$ equals: a) $2\sin\theta$ b) $\sin\theta\cos\theta$ c) $2\cos\theta$ d) $2\sin\theta\cos\theta$
   **Answer: d** — double-angle formula.
9. Period of $\tan x$ is: a) $180^\circ$ b) $360^\circ$ c) $90^\circ$ d) $270^\circ$
   **Answer: a** — repeats every $\pi$.
10. $\cos60^\circ$ equals: a) 1 b) $1/2$ c) $\sqrt3/2$ d) 0
    **Answer: b** — standard exact value.
11. $\sin150^\circ$ equals: a) $-1/2$ b) $-\sqrt3/2$ c) $1/2$ d) $\sqrt3/2$
    **Answer: c** — $\sin(180^\circ-30^\circ)=\sin30^\circ$.
12. $y=\tan x$ has an asymptote at: a) $0^\circ$ b) $45^\circ$ c) $180^\circ$ d) $90^\circ$
    **Answer: d** — $\cos90^\circ=0$.
13. $\cos(A+B)$ equals: a) $\cos A\cos B-\sin A\sin B$ b) $\cos A\cos B+\sin A\sin B$ c) $\sin A\cos B+\cos A\sin B$ d) $\cos A+\cos B$
    **Answer: a** — cosine compound formula.
14. $\tan(\text{elevation})$ equals: a) distance/height b) height/distance c) height $\times$ distance d) height $+$ distance
    **Answer: b** — opposite over adjacent.
15. Amplitude of $y=\sin x$ is: a) 2 b) $\pi$ c) 1 d) $360^\circ$
    **Answer: c** — maximum value is 1.

### Short Questions
1. Convert $45^\circ$ to radians. **Answer: $\pi/4$ rad.**
2. State ASTC rule. **Answer: Q1 All, Q2 Sine, Q3 Tangent, Q4 Cosine positive.**
3. Find $\tan240^\circ$. **Answer: $\tan(180^\circ+60^\circ)=\sqrt3$.**
4. If $\sin\theta=12/13$ acute, find $\cos\theta$. **Answer: $5/13$.**
5. Write $\cos2\theta$ in three forms. **Answer: $\cos^2\theta-\sin^2\theta=2\cos^2\theta-1=1-2\sin^2\theta$.**
6. Solve $\cos\theta=0$, $0^\circ\le\theta<360^\circ$. **Answer: $90^\circ,270^\circ$.**
7. Sector area formula and unit condition? **Answer: $A=\tfrac12r^2\theta$, $\theta$ in radians.**
8. Period and range of $\cos x$? **Answer: Period $360^\circ$, range $[-1,1]$.**

### Creative Questions
**Creative Question 1**
Stimulus: A fictional circular garden has radius 14 m. A sector with central angle $90^\circ$ is planted with flowers. Use $\pi=22/7$.
a) Angle in radians? **Answer: $\pi/2$ rad.**
b) Arc length of sector? **Answer: $s=14\times\pi/2=7\pi=22$ m.**
c) Area of sector? **Answer: $A=\tfrac12(14^2)(\pi/2)=49\pi=154$ m$^2$.**
d) Perimeter of sector and cost of fencing at Tk 100 per metre? **Answer: Perimeter $=14+14+22=50$ m; cost $=50\times100=$ Tk 5000.**

**Creative Question 2**
Stimulus: $\theta$ is acute with $\sin\theta=5/13$. A student needs $\sin2\theta$ and $\cos2\theta$.
a) Find $\cos\theta$. **Answer: $\sqrt{1-25/169}=12/13$.**
b) Find $\sin2\theta$. **Answer: $2(5/13)(12/13)=120/169$.**
c) Find $\cos2\theta$. **Answer: $144/169-25/169=119/169$.**
d) Verify $\sin^22\theta+\cos^22\theta=1$. **Answer: $(120^2+119^2)/169^2=(14400+14161)/28561=28561/28561=1$.**

**Creative Question 3**
Stimulus: From a point 40 m from the foot of a fictional building, angle of elevation of the top is $30^\circ$. Eye height is neglected.
a) Draw/describe the right triangle. **Answer: Horizontal distance 40 m adjacent, building height opposite, angle at observer $30^\circ$.**
b) Height of building? **Answer: $h=40\tan30^\circ=40/\sqrt3\approx23.1$ m.**
c) Distance from observer to top? **Answer: $40/\cos30^\circ=80/\sqrt3\approx46.2$ m.**
d) If observer moves to 20 m from foot, new elevation angle? **Answer: $\tan^{-1}(23.1/20)\approx49.1^\circ$; exactly $\tan^{-1}(2/\sqrt3)$.**
