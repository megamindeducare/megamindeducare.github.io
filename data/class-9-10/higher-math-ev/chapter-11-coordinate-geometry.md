# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 11: Coordinate Geometry

### Editorial Note
আসসালামু আলাইকুম। This chapter is original writing prepared for Megamind Educare learners. It is not copied or translated from any textbook, guide, or website. The main explanation is in English, with Bangla support to help understanding. Status: qc (quality-checked draft), not verified against a printed edition; printed page numbers are unverified and are not claimed here. We respect all religions and all people with equal dignity. No bullying, mocking, or discrimination is acceptable in learning spaces; help classmates kindly and honestly.

### Chapter Introduction
Coordinate geometry joins algebra and geometry. A point becomes an ordered pair $(x,y)$, a line becomes an equation, and distance, midpoint, area, and angle can be calculated exactly instead of only measured with a ruler. In this chapter you will plot points in the Cartesian plane, find distances and division points, calculate the area of a triangle, describe a locus, and work with straight lines through gradient, equations in several forms, parallel and perpendicular conditions, the angle between lines, and the perpendicular distance from a point to a line. These ideas are used in maps, engineering drawing, computer graphics, and physics.
> Bangla support: স্থানাঙ্ক জ্যামিতিতে বিন্দুকে $(x,y)$ জোড়া দিয়ে এবং সরলরেখাকে সমীকরণ দিয়ে প্রকাশ করা হয়। ফলে দূরত্ব, মধ্যবিন্দু, ক্ষেত্রফল ও কোণ হিসাব করে নির্ভুলভাবে বের করা যায়।

### Learning Outcomes
After completing this chapter, learners will be able to:
1. Plot points and identify quadrants, axes, origin, abscissa, and ordinate.
2. Calculate the distance between two points and test geometric properties.
3. Apply the section formula and midpoint formula for internal and external division.
4. Find the area of a triangle from coordinates and use collinearity conditions.
5. Describe and derive the equation of a locus from a geometric condition.
6. Find the gradient of a line and write equations in gradient-intercept, point-gradient, two-point, intercept, and general forms.
7. Use conditions for parallel and perpendicular lines and find the angle between two lines.
8. Calculate the perpendicular distance from a point to a straight line.

### Lesson 1: Cartesian Coordinates and Distance Between Two Points
**Objective:** Plot points correctly and calculate distance using Pythagoras' theorem.
**Key Words**
- Cartesian plane — কার্তেসীয় সমতল — plane formed by two perpendicular axes.
- Origin — মূলবিন্দু — point $(0,0)$ where the axes meet.
- Abscissa — ভুজ — the $x$-coordinate of a point.
- Ordinate — কোটি — the $y$-coordinate of a point.
- Quadrant — চতুর্ভাগ — one of four regions formed by the axes.

**Explanation**
The $x$-axis is horizontal and the $y$-axis is vertical. A point $P(x,y)$ is located by moving $x$ units horizontally from the origin and $y$ units vertically. Signs decide the quadrant.

| Region | Sign of $x$ | Sign of $y$ | Example |
|---|---|---|---|
| Quadrant I | + | + | $(3,2)$ |
| Quadrant II | − | + | $(-3,2)$ |
| Quadrant III | − | − | $(-3,-2)$ |
| Quadrant IV | + | − | $(3,-2)$ |
| $x$-axis | any | $0$ | $(5,0)$ |
| $y$-axis | $0$ | any | $(0,-4)$ |

For $A(x_1,y_1)$ and $B(x_2,y_2)$, horizontal change is $x_2-x_1$ and vertical change is $y_2-y_1$. These are legs of a right triangle whose hypotenuse is $AB$, so Pythagoras gives the distance formula. Distance is never negative; take the positive square root.
> Bangla support: $x$ ধনাত্মক হলে ডানে, ঋণাত্মক হলে বামে; $y$ ধনাত্মক হলে উপরে, ঋণাত্মক হলে নিচে যেতে হয়। দূরত্বের সূত্র পিথাগোরাসের উপপাদ্য থেকে আসে।
> **Definition Box:** Distance $AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. The distance of $P(x,y)$ from the origin is $\sqrt{x^2+y^2}$.

**Worked Examples**
1. Fictional practice: Find the distance between $A(2,3)$ and $B(5,7)$.
Step 1: Differences: $5-2=3$, $7-3=4$.
Step 2: $AB=\sqrt{3^2+4^2}=\sqrt{25}=5$.
**Answer:** $5$ units.
2. Fictional practice: Show that $P(0,0)$, $Q(6,0)$, $R(0,8)$ form a right triangle.
Step 1: $PQ=6$, $PR=8$.
Step 2: $QR=\sqrt{(0-6)^2+(8-0)^2}=\sqrt{36+64}=10$.
Step 3: $6^2+8^2=100=10^2$, so the angle at $P$ is right.
**Answer:** Right-angled at $P$, hypotenuse $QR=10$ units.
3. Fictional practice: A point $P(k,3)$ is $5$ units from $A(1,-1)$. Find $k$ given $k>1$.
Step 1: $\sqrt{(k-1)^2+(3+1)^2}=5$.
Step 2: $(k-1)^2+16=25$, so $(k-1)^2=9$, $k-1=3$ (since $k>1$).
**Answer:** $k=4$.

**svg-spec:** Symbolic diagram only, no person: axes with origin, quadrants labelled I–IV, points A(2,3) and B(5,7), dashed horizontal and vertical legs 3 and 4, hypotenuse labelled 5.
**Safe Practical Activity:** On graph paper, plot five points in different quadrants and on axes, then measure one distance with a ruler and compare with the formula. Keep pencils and rulers on the desk; share materials respectfully.
**⚠ Common Mistakes**
- Writing $(y,x)$ instead of $(x,y)$.
- Forgetting to square a negative difference; $(-4)^2=16$, not $-16$.
- Giving a negative distance.
**Try Yourself:** Find the distance between $(-1,2)$ and $(2,6)$. **Answer:** $\sqrt{3^2+4^2}=5$ units.

### Lesson 2: Section Formula and Midpoint
**Objective:** Find a point dividing a segment in a given ratio, internally or externally.
**Key Words**
- Section formula — বিভাজন সূত্র — formula for a point dividing a segment in a ratio.
- Midpoint — মধ্যবিন্দু — point halfway between two points.
- Internal division — অন্তর্বিভাজন — dividing point lies between the endpoints.
- External division — বহির্বিভাজন — dividing point lies outside the segment.
- Ratio — অনুপাত — comparison such as $m:n$.

**Explanation**
If $P$ divides $AB$ internally with $AP:PB=m:n$, then $P$ is closer to the endpoint with the smaller part. The coordinate is a weighted average, but the weights are reversed: the weight at $A$ is $n$ and at $B$ is $m$.

| Case | $x$-coordinate | $y$-coordinate |
|---|---|---|
| Internal $m:n$ | $\dfrac{nx_1+mx_2}{m+n}$ | $\dfrac{ny_1+my_2}{m+n}$ |
| External $m:n$ | $\dfrac{-nx_1+mx_2}{m-n}$ | $\dfrac{-ny_1+my_2}{m-n}$ |
| Midpoint $1:1$ | $\dfrac{x_1+x_2}{2}$ | $\dfrac{y_1+y_2}{2}$ |

For external division with $m>n$, $P$ is on the side of $B$; if $m<n$, on the side of $A$. Always sketch roughly to check the position.
> Bangla support: অন্তর্বিভাজনে ওজন উল্টোভাবে বসে—$A$-এর স্থানাঙ্কের সঙ্গে $n$ এবং $B$-এর সঙ্গে $m$ গুণ হয়। মধ্যবিন্দু হলো $1:1$ অনুপাতের বিশেষ ক্ষেত্র।
> **Formula Box:** Internal: $P\left(\frac{nx_1+mx_2}{m+n},\frac{ny_1+my_2}{m+n}\right)$. External: replace $n$ by $-n$. Midpoint: average of coordinates.

**Worked Examples**
1. Fictional practice: $P$ divides $A(1,2)$ to $B(7,8)$ in ratio $2:1$ internally. Find $P$.
Step 1: $x=\frac{1(1)+2(7)}{3}=\frac{15}{3}=5$.
Step 2: $y=\frac{1(2)+2(8)}{3}=\frac{18}{3}=6$.
**Answer:** $P(5,6)$.
2. Fictional practice: Find the midpoint of $(-4,5)$ and $(6,-1)$.
Step 1: $x=\frac{-4+6}{2}=1$.
Step 2: $y=\frac{5-1}{2}=2$.
**Answer:** $(1,2)$.
3. Fictional practice: $P$ divides $A(0,0)$ to $B(4,2)$ externally in ratio $3:1$. Find $P$.
Step 1: $x=\frac{-1(0)+3(4)}{3-1}=\frac{12}{2}=6$.
Step 2: $y=\frac{-1(0)+3(2)}{2}=3$.
**Answer:** $P(6,3)$, beyond $B$ as expected.

**svg-spec:** Symbolic diagram only, no person: segment AB with internal point P splitting it 2:1, dashed midpoint M, and external point beyond B on the same line.
**Safe Practical Activity:** Mark two points on graph paper, find the midpoint by formula, then check with a ruler that both halves are equal. Work in pairs and listen to each other's method.
**⚠ Common Mistakes**
- Using weights $m$ at $A$ and $n$ at $B$ (not reversed).
- Using $m+n$ in the denominator for external division.
- Averaging incorrectly when coordinates are negative.
**Try Yourself:** Find the midpoint of $(3,-2)$ and $(-5,4)$. **Answer:** $(-1,1)$.

### Lesson 3: Area of a Triangle and Collinearity
**Objective:** Calculate triangle area from coordinates and test whether points are collinear.
**Key Words**
- Area — ক্ষেত্রফল — measure of surface enclosed.
- Collinear — সমরেখ — lying on the same straight line.
- Vertex — শীর্ষবিন্দু — corner point of a triangle.
- Determinant form — নির্ণায়ক রূপ — organised product-difference form.
- Absolute value — পরম মান — positive value of a number.

**Explanation**
For vertices $(x_1,y_1),(x_2,y_2),(x_3,y_3)$ written in order around the triangle, the signed area is $\frac12[x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)]$. The actual area is the absolute value. If the signed area is zero, the three points are collinear because no triangle is enclosed.

| Result | Meaning |
|---|---|
| Signed area $>0$ | Vertices listed anticlockwise |
| Signed area $<0$ | Vertices listed clockwise |
| Signed area $=0$ | Points are collinear |
| Area value | Always report as positive square units |

A useful check: for a right triangle with legs parallel to axes, area should equal half the product of the legs.
> Bangla support: ক্ষেত্রফলের চিহ্ন শুধু শীর্ষবিন্দু সাজানোর দিক বোঝায়; ক্ষেত্রফল সবসময় ধনাত্মক। মান শূন্য হলে বিন্দু তিনটি একই সরলরেখায় আছে।
> **Formula Box:** Area $=\frac12\left|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\right|$ square units.

**Worked Examples**
1. Fictional practice: Find the area of triangle $(0,0),(6,0),(0,8)$.
Step 1: Area $=\frac12|0(0-8)+6(8-0)+0(0-0)|$.
Step 2: $=\frac12|48|=24$.
**Answer:** $24$ square units.
2. Fictional practice: Find the area of $(1,1),(4,1),(2,5)$.
Step 1: $=\frac12|1(1-5)+4(5-1)+2(1-1)|$.
Step 2: $=\frac12|-4+16+0|=\frac12(12)=6$.
**Answer:** $6$ square units.
3. Fictional practice: Show $(1,2),(3,4),(5,6)$ are collinear.
Step 1: Signed area $=\frac12[1(4-6)+3(6-2)+5(2-4)]$.
Step 2: $=\frac12[-2+12-10]=0$.
**Answer:** Area zero, so the points are collinear.

**svg-spec:** Symbolic diagram only, no person: triangle with vertices labelled, base on x-axis, height dashed, and a separate three collinear points on one line.
**Safe Practical Activity:** Draw a triangle on squared paper, count whole and half squares to estimate area, then compare with the formula. Keep the activity tidy and return shared scissors safely if used.
**⚠ Common Mistakes**
- Forgetting the factor $\frac12$.
- Reporting a negative area.
- Mixing the order of $x$ and $y$ in one term.
**Try Yourself:** Find the area of $(0,0),(4,0),(0,3)$. **Answer:** $6$ square units.


### Lesson 4: Locus and Its Equation
**Objective:** Translate a geometric condition into an algebraic equation.
**Key Words**
- Locus — সঞ্চারপথ — path of a moving point satisfying a condition.
- Condition — শর্ত — rule the point must obey.
- Equidistant — সমদূরবর্তী — at equal distance from two objects.
- Variable point — চলমান বিন্দু — point denoted $P(x,y)$ that can move.
- Perpendicular bisector — লম্ব দ্বিখণ্ডক — line perpendicular to a segment at its midpoint.

**Explanation**
To find a locus equation: (1) let the moving point be $P(x,y)$; (2) write the condition using distances or other formulas; (3) simplify; (4) state the geometric meaning, such as a line or circle.

| Condition on $P(x,y)$ | Typical locus |
|---|---|
| Distance from origin is fixed $r$ | Circle $x^2+y^2=r^2$ |
| Equidistant from two fixed points | Perpendicular bisector (a line) |
| $y$-coordinate always $3$ | Horizontal line $y=3$ |
| $x$-coordinate always $-2$ | Vertical line $x=-2$ |
| Equidistant from both axes | Lines $y=x$ or $y=-x$ |

Squaring both sides is allowed when both sides are non-negative, as distances are. Simplify carefully and cancel squared terms when they appear on both sides.
> Bangla support: চলমান বিন্দুকে $P(x,y)$ ধরে শর্তটি সমীকরণে লিখলেই সঞ্চারপথের সমীকরণ পাওয়া যায়। দুই স্থির বিন্দু থেকে সমদূরবর্তী বিন্দুর সঞ্চারপথ একটি সরলরেখা।
> **Definition Box:** A locus is the set of all points satisfying a given condition, and only those points.

**Worked Examples**
1. Fictional practice: $P(x,y)$ is always $5$ units from the origin. Find its locus.
Step 1: $\sqrt{x^2+y^2}=5$.
Step 2: Square: $x^2+y^2=25$.
**Answer:** Circle centre origin, radius $5$.
2. Fictional practice: $P$ is equidistant from $A(0,0)$ and $B(6,0)$. Find the locus.
Step 1: $x^2+y^2=(x-6)^2+y^2$.
Step 2: $x^2=x^2-12x+36$, so $12x=36$.
**Answer:** Line $x=3$, the perpendicular bisector of $AB$.
3. Fictional practice: $P$ is equidistant from $A(1,2)$ and $B(5,2)$. Find the locus.
Step 1: $(x-1)^2+(y-2)^2=(x-5)^2+(y-2)^2$.
Step 2: Cancel $(y-2)^2$: $x^2-2x+1=x^2-10x+25$, so $8x=24$.
**Answer:** Line $x=3$.

**svg-spec:** Symbolic diagram only, no person: circle centred at origin radius 5, segment AB on x-axis, vertical dashed line x=3 as perpendicular bisector.
**Safe Practical Activity:** With a compass on paper, draw points at a fixed distance from a centre and observe the circle; keep the compass point guarded and pass it handle-first.
**⚠ Common Mistakes**
- Forgetting to square both sides fully, e.g. $(x-6)^2\neq x^2-36$.
- Giving only the equation without its geometric meaning.
- Including points that do not satisfy the original condition.
**Try Yourself:** $P$ is $3$ units from origin. Write the locus. **Answer:** $x^2+y^2=9$, a circle radius $3$.

### Lesson 5: Gradient and Equations of a Straight Line
**Objective:** Find gradients and write line equations in several standard forms.
**Key Words**
- Gradient — ঢাল / নতি — steepness, rise divided by run.
- Intercept — ছেদক — where a line crosses an axis.
- General form — সাধারণ রূপ — $ax+by+c=0$.
- Inclination — আনতি কোণ — angle a line makes with positive $x$-axis.
- Slope-intercept form — ঢাল-ছেদক রূপ — $y=mx+c$.

**Explanation**
Gradient $m=\frac{y_2-y_1}{x_2-x_1}=\tan\theta$, where $\theta$ is inclination to the positive $x$-axis. Rising lines have positive gradient, falling lines negative, horizontal lines zero, and vertical lines have undefined gradient (equation $x=k$).

| Form | Equation | Use when you know |
|---|---|---|
| Gradient-intercept | $y=mx+c$ | Gradient $m$, $y$-intercept $c$ |
| Point-gradient | $y-y_1=m(x-x_1)$ | One point and gradient |
| Two-point | $\frac{y-y_1}{y_2-y_1}=\frac{x-x_1}{x_2-x_1}$ | Two points |
| Intercept | $\frac{x}{a}+\frac{y}{b}=1$ | $x$-intercept $a$, $y$-intercept $b$ |
| General | $ax+by+c=0$ | Any line; gradient $-a/b$ if $b\neq0$ |

To read gradient from general form, rearrange to $y=mx+c$ or use $m=-a/b$. Intercepts: set $y=0$ for $x$-intercept; set $x=0$ for $y$-intercept.
> Bangla support: ঢাল হলো উল্লম্ব পরিবর্তন ভাগ অনুভূমিক পরিবর্তন। রেখা উপরের দিকে উঠলে ঢাল ধনাত্মক, নামলে ঋণাত্মক, অনুভূমিক হলে শূন্য।
> **Formula Box:** $m=\dfrac{y_2-y_1}{x_2-x_1}$; line through $(x_1,y_1)$: $y-y_1=m(x-x_1)$; general form gradient $m=-a/b$.

**Worked Examples**
1. Fictional practice: Find gradient and equation of line through $(1,2)$ and $(4,8)$.
Step 1: $m=\frac{8-2}{4-1}=2$.
Step 2: $y-2=2(x-1)$, so $y=2x$.
**Answer:** Gradient $2$; equation $y=2x$.
2. Fictional practice: For $3x+4y-12=0$, find gradient and intercepts.
Step 1: $m=-3/4$.
Step 2: $y=0\Rightarrow x=4$; $x=0\Rightarrow y=3$.
**Answer:** Gradient $-\frac34$; intercepts $(4,0)$ and $(0,3)$.
3. Fictional practice: A line has intercepts $a=2$, $b=-3$. Write its equation.
Step 1: $\frac{x}{2}+\frac{y}{-3}=1$.
Step 2: Multiply by $6$: $3x-2y=6$.
**Answer:** $3x-2y-6=0$.

**svg-spec:** Symbolic diagram only, no person: rising line y=2x, falling line through (4,0) and (0,3), rise/run triangle marked.
**Safe Practical Activity:** Plot two lines from their equations on graph paper and check intercepts by substitution. Compare results politely with a partner.
**⚠ Common Mistakes**
- Inverting gradient as run over rise.
- Sign error in $m=-a/b$.
- Calling the gradient of a vertical line zero.
**Try Yourself:** Find gradient of line through $(0,1)$ and $(2,5)$. **Answer:** $m=(5-1)/2=2$.

### Lesson 6: Parallel and Perpendicular Lines, Angle, and Point-to-Line Distance
**Objective:** Apply line conditions and distance formulas accurately.
**Key Words**
- Parallel — সমান্তরাল — lines that never meet, equal gradients.
- Perpendicular — লম্ব — lines meeting at $90^\circ$.
- Angle between lines — দুই রেখার মধ্যবর্তী কোণ — acute angle usually reported.
- Perpendicular distance — লম্ব দূরত্ব — shortest distance from point to line.
- Normal form — লম্ব রূপ — line described by perpendicular from origin.

**Explanation**
For non-vertical lines with gradients $m_1,m_2$: parallel means $m_1=m_2$; perpendicular means $m_1m_2=-1$. A horizontal line is perpendicular to a vertical line as a special case.

| Situation | Condition / formula |
|---|---|
| Parallel | $m_1=m_2$ |
| Perpendicular | $m_1m_2=-1$ |
| Angle $\theta$ between lines | $\tan\theta=\left\|\frac{m_1-m_2}{1+m_1m_2}\right\|$ |
| Distance from $(x_0,y_0)$ to $ax+by+c=0$ | $\dfrac{\|ax_0+by_0+c\|}{\sqrt{a^2+b^2}}$ |
| Distance between parallel lines $ax+by+c_1=0$, $ax+by+c_2=0$ | $\dfrac{\|c_1-c_2\|}{\sqrt{a^2+b^2}}$ |

The angle formula gives the acute angle when the absolute value is used. If $1+m_1m_2=0$, lines are perpendicular and $\theta=90^\circ$.
> Bangla support: সমান্তরাল রেখার ঢাল সমান; লম্ব রেখার ঢালদ্বয়ের গুণফল $-1$। বিন্দু থেকে রেখার সবচেয়ে ছোট দূরত্বই লম্ব দূরত্ব।
> **Formula Box:** Parallel: $m_1=m_2$. Perpendicular: $m_1m_2=-1$. Distance: $d=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.

**Worked Examples**
1. Fictional practice: Show $y=2x+1$ and $2x-y+5=0$ are parallel.
Step 1: First gradient $2$.
Step 2: Second: $y=2x+5$, gradient $2$.
**Answer:** Equal gradients, different intercepts, so parallel.
2. Fictional practice: Find angle between $y=x$ and $y=0$ (the $x$-axis).
Step 1: $m_1=1$, $m_2=0$.
Step 2: $\tan\theta=\left|\frac{1-0}{1+0}\right|=1$.
**Answer:** $\theta=45^\circ$.
3. Fictional practice: Distance from $(1,2)$ to line $3x+4y-12=0$.
Step 1: Numerator $|3+8-12|=1$.
Step 2: Denominator $\sqrt{9+16}=5$.
**Answer:** $\frac15$ unit.

**svg-spec:** Symbolic diagram only, no person: two parallel rising lines, one perpendicular falling line crossing them at right angle, point with dashed perpendicular to a line.
**Safe Practical Activity:** Draw lines $y=2x$ and $y=-\frac12x$ on graph paper and check the right angle with a set square. Handle set squares carefully and share fairly.
**⚠ Common Mistakes**
- Using $m_1m_2=1$ for perpendicular lines.
- Forgetting absolute value in distance, giving a negative length.
- Using $c$ with wrong sign when line is written as $ax+by=c$.
**Try Yourself:** A line has gradient $3$. Find gradient of a perpendicular line. **Answer:** $-\frac13$.

### Chapter Summary
Coordinates turn geometry into algebra. Distance uses Pythagoras; section and midpoint formulas locate division points; the area formula also tests collinearity; a locus equation records a moving-point condition; gradient describes steepness and leads to several line-equation forms; equal gradients mean parallel, product $-1$ means perpendicular; the tangent formula gives the angle between lines; and the point-to-line formula gives shortest distance. Always sketch, check signs, and report lengths and areas as positive.
> Bangla support: এই অধ্যায়ের মূল কথা—বিন্দু, দূরত্ব, ক্ষেত্রফল ও রেখা সবই স্থানাঙ্ক ও সমীকরণ দিয়ে হিসাব করা যায়। চিহ্ন ও একক যাচাই করা জরুরি।

### Revision Notes
- Distance: $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$; from origin $\sqrt{x^2+y^2}$.
- Internal division $m:n$: weights reversed; midpoint is the average.
- Area: half the absolute determinant sum; zero means collinear.
- Locus: set $P(x,y)$, write condition, simplify, interpret.
- Gradient: rise/run $=\tan\theta$; vertical line gradient undefined.
- Line forms: $y=mx+c$; $y-y_1=m(x-x_1)$; two-point; intercept; $ax+by+c=0$.
- Parallel $m_1=m_2$; perpendicular $m_1m_2=-1$.
- Angle: $\tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|$.
- Point-line distance: $|ax_0+by_0+c|/\sqrt{a^2+b^2}$.

- Check quadrant signs before plotting: $(-,+)$ is II, $(-,-)$ is III, $(+,-)$ is IV.
- Distance from $(x,y)$ to the $x$-axis is $|y|$; to the $y$-axis is $|x|$.
- For a point on the $x$-axis, ordinate is $0$; on the $y$-axis, abscissa is $0$.
- Equal distances from origin mean points lie on the same circle centred at origin.
- In section formula, test with midpoint: ratio $1:1$ must give the average.
- If a dividing point is nearer $A$, its coordinates must be nearer $A$'s coordinates.
- External division point must lie outside the segment; sketch to confirm the side.
- Area answers always carry square units; length answers carry units.
- Collinearity can also be checked by equal gradients between pairs of points.
- For locus, both directions matter: every point on the locus obeys the condition.
- Equidistant from two points gives a perpendicular bisector, never a circle.
- Fixed distance from a fixed point gives a circle with that point as centre.
- Gradient sign tells direction: positive rises, negative falls, zero is horizontal.
- Steeper lines have larger absolute gradient value.
- Parallel lines may be the same line only if intercepts also match.
- Perpendicular gradients are negative reciprocals of each other.
- Angle between lines is normally reported as the acute angle, $0^\circ$ to $90^\circ$.
- Point-to-line distance is zero exactly when the point lies on the line.
- Substitute the point into $ax+by+c$; zero numerator confirms it is on the line.
- Convert $ax+by=c$ to $ax+by-c=0$ before using distance formula.
- Intercept form fails if the line passes through the origin.
- Two-point form needs care when $x_1=x_2$ (vertical line) or $y_1=y_2$ (horizontal).
- Vertical line: $x=k$; horizontal line: $y=k$; memorise both.
- Inclination $\theta$ satisfies $m=\tan\theta$ for non-vertical lines.
- For $y=mx+c$, increasing $c$ shifts the line upward without changing gradient.
- For $y=mx+c$, increasing $m$ makes the line steeper anticlockwise.
- Median, altitude, and perpendicular bisector problems combine midpoint and gradient.
- Altitude gradient is negative reciprocal of the opposite side gradient.
- Perpendicular bisector passes through midpoint with perpendicular gradient.
- Centroid coordinates are averages of the three vertex coordinates.
- Keep exact fractions and surds; decimal approximations only when asked.
- Always re-read whether ratio is $AP:PB$ or $PB:AP$ before substituting.
- Label points clearly in sketches so coordinates are not swapped.
- A quick magnitude estimate catches arithmetic slips in distance questions.
- Square both sides only when both sides are known non-negative, as with lengths.
- Reject extraneous values that contradict a stated condition such as $k>1$.
- In area formula, cycle vertices in order; do not jump across the triangle.
- Signed area sign depends on vertex order; absolute value removes the sign.
- Distance between parallel lines needs identical $a,b$ coefficients first.
- If coefficients differ by a factor, divide through to make them identical.
- Final answer sentence should name the point, line, length, or area found.
- Units and square units distinguish length, area, and pure coordinates.
- Show formula, substitution, simplification, and answer as separate lines.
- Method marks reward correct formula even if final arithmetic slips.
- Check final line equation by substituting a known point; it must satisfy it.
- Check final midpoint by averaging; check section point by ratio of distances.
- Check locus equation by testing one easy point that should lie on it.
- Practise mixed questions combining distance, midpoint, and gradient together.
- Time management: sketch quickly, calculate carefully, verify briefly.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Coordinate | স্থানাঙ্ক | Ordered pair locating a point |
| Gradient | ঢাল | Rise divided by run |
| Locus | সঞ্চারপথ | Set of points obeying a condition |
| Midpoint | মধ্যবিন্দু | Halfway point of a segment |
| Collinear | সমরেখ | On the same line |
| Intercept | ছেদক | Axis-crossing value |
| Parallel | সমান্তরাল | Equal gradients, never meet |
| Perpendicular | লম্ব | Meeting at $90^\circ$ |

### Exam Tips
- Draw a quick sketch before calculating; position checks catch ratio and sign errors.
- Write the formula first, then substitute; examiners award method marks.
- Keep fractions exact until the final step; state units for length and square units for area.
- For locus questions, finish with the geometric description, not only the equation.
- Convert general form to $y=mx+c$ when gradient or intercept is asked.
- Check perpendicular answers by multiplying gradients; the product must be $-1$.


### Practice Exercises
1. Find the distance between $(1,1)$ and $(4,5)$. **Answer:** $\sqrt{3^2+4^2}=5$ units.
2. Find the midpoint of $(2,-3)$ and $(8,5)$. **Answer:** $(5,1)$.
3. $P$ divides $A(0,0)$ to $B(9,6)$ internally in ratio $2:1$. Find $P$. **Answer:** $x=\frac{0+18}{3}=6$, $y=\frac{0+12}{3}=4$, so $P(6,4)$.
4. Find the area of triangle $(0,0),(5,0),(0,4)$. **Answer:** $\frac12(5)(4)=10$ square units.
5. Are $(2,3),(4,5),(6,7)$ collinear? **Answer:** Signed area $\frac12[2(5-7)+4(7-3)+6(3-5)]=\frac12[-4+16-12]=0$; yes.
6. $P(x,y)$ is equidistant from $(0,0)$ and $(0,8)$. Find the locus. **Answer:** $x^2+y^2=x^2+(y-8)^2\Rightarrow16y=64\Rightarrow y=4$.
7. Find gradient of line through $(2,3)$ and $(6,11)$ and its equation. **Answer:** $m=8/4=2$; $y-3=2(x-2)$, so $y=2x-1$.
8. Find intercepts of $2x+3y=6$. **Answer:** $x$-intercept $3$ at $(3,0)$; $y$-intercept $2$ at $(0,2)$.
9. A line has gradient $-2$. State gradients of a parallel and a perpendicular line. **Answer:** Parallel $-2$; perpendicular $\frac12$.
10. Find distance from $(0,0)$ to $3x+4y-10=0$. **Answer:** $|-10|/5=2$ units.

### MCQ
1. Point $(-3,4)$ lies in which quadrant? a) I b) II c) III d) IV
**Answer: b** — $x$ negative, $y$ positive gives Quadrant II.
2. Distance of $(3,4)$ from origin is: a) $5$ b) $7$ c) $12$ d) $25$
**Answer: a** — $\sqrt{9+16}=5$.
3. Midpoint of $(2,6)$ and $(8,10)$ is: a) $(4,8)$ b) $(10,16)$ c) $(5,8)$ d) $(6,4)$
**Answer: c** — averages are $5$ and $8$.
4. $P$ divides $A(0,0)$ to $B(6,3)$ internally $1:2$. $P$ is: a) $(4,2)$ b) $(3,1.5)$ c) $(6,3)$ d) $(2,1)$
**Answer: d** — $x=(0+6)/3=2$, $y=(0+3)/3=1$.
5. Area of $(0,0),(4,0),(0,6)$ is: a) $24$ b) $12$ c) $10$ d) $6$
**Answer: b** — $\frac12\times4\times6=12$.
6. Points are collinear when signed area equals: a) $0$ b) $1$ c) $-1$ d) $2$
**Answer: a** — zero area means no triangle is enclosed.
7. Locus of points $4$ units from origin is: a) $x+y=4$ b) $x^2-y^2=16$ c) $x^2+y^2=16$ d) $y=4x$
**Answer: c** — square $\sqrt{x^2+y^2}=4$.
8. Gradient of line through $(1,1)$ and $(3,7)$ is: a) $\frac13$ b) $3$ c) $6$ d) $2$
**Answer: b** — $(7-1)/(3-1)=3$.
9. $y$-intercept of $y=-2x+5$ is: a) $-2$ b) $2$ c) $0$ d) $5$
**Answer: d** — in $y=mx+c$, $c=5$.
10. Gradient of $2x+3y-6=0$ is: a) $-\frac23$ b) $\frac23$ c) $-\frac32$ d) $3$
**Answer: a** — $m=-a/b=-2/3$.
11. Which line is parallel to $y=3x+1$? a) $y=-3x$ b) $y=\frac13x$ c) $y=3x-4$ d) $x=3$
**Answer: c** — parallel lines have equal gradient $3$.
12. Gradient perpendicular to gradient $4$ is: a) $4$ b) $-\frac14$ c) $\frac14$ d) $-4$
**Answer: b** — product $4\times(-\frac14)=-1$.
13. Angle between $y=x$ and the $x$-axis is: a) $45^\circ$ b) $30^\circ$ c) $60^\circ$ d) $90^\circ$
**Answer: a** — $\tan\theta=1$.
14. Distance from $(0,0)$ to $x+y-2=0$ is: a) $2$ b) $1$ c) $2\sqrt2$ d) $\sqrt2$
**Answer: d** — $|-2|/\sqrt{1+1}=2/\sqrt2=\sqrt2$ units.
15. Equation of vertical line through $(-2,5)$ is: a) $y=5$ b) $y=-2$ c) $x=-2$ d) $x=5$
**Answer: c** — vertical lines have constant $x$-coordinate.

### Short Questions
1. Define abscissa and ordinate. **Answer:** In $P(x,y)$, $x$ is the abscissa and $y$ is the ordinate.
2. Why is distance always non-negative? **Answer:** It is a length, given by the positive square root.
3. State the midpoint formula. **Answer:** $\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)$.
4. What does zero signed area indicate? **Answer:** The three points are collinear.
5. Define a locus. **Answer:** The set of all points satisfying a given condition, and only those points.
6. What is the gradient of a horizontal line and of a vertical line? **Answer:** Horizontal gradient is $0$; vertical gradient is undefined.
7. State parallel and perpendicular conditions. **Answer:** Parallel: $m_1=m_2$. Perpendicular: $m_1m_2=-1$.
8. Why is perpendicular distance the shortest distance to a line? **Answer:** Any other segment from the point to the line is the hypotenuse of a right triangle with the perpendicular as one leg, so it is longer.

### Creative Questions
**Creative Question 1**
Stimulus: Fictional practice — a school garden has corners $A(1,2)$, $B(7,2)$, $C(7,6)$, $D(1,6)$ on a coordinate grid in metres.
a) Find the length $AB$. **Answer:** $AB=7-1=6$ m.
b) Find the midpoint of diagonal $AC$. **Answer:** $\left(\frac{1+7}{2},\frac{2+6}{2}\right)=(4,4)$.
c) Find the area of triangle $ABC$. **Answer:** Base $AB=6$, height $BC=4$, area $=\frac12(6)(4)=12$ m². Check by formula: $\frac12|1(2-6)+7(6-2)+7(2-2)|=\frac12|-4+28|=12$ m².
d) Show $ABCD$ is a rectangle and find its perimeter. **Answer:** $AB$ and $CD$ are horizontal with length $6$; $BC$ and $DA$ are vertical with length $4$; adjacent sides are perpendicular, so it is a rectangle. Perimeter $=2(6+4)=20$ m.

**Creative Question 2**
Stimulus: Fictional practice — two straight paths are $L_1: y=2x+1$ and $L_2: x+2y-8=0$.
a) State the gradient of $L_1$. **Answer:** $m_1=2$.
b) Find the gradient of $L_2$. **Answer:** $2y=-x+8$, so $y=-\frac12x+4$ and $m_2=-\frac12$.
c) Prove the paths are perpendicular. **Answer:** $m_1m_2=2\times(-\frac12)=-1$, so they are perpendicular.
d) Find the distance from point $P(1,2)$ to $L_2$ and the equation of the line through $P$ parallel to $L_1$. **Answer:** Distance $=\frac{|1+4-8|}{\sqrt{1+4}}=\frac{3}{\sqrt5}$ units. Parallel line has gradient $2$: $y-2=2(x-1)$, so $y=2x$.

**Creative Question 3**
Stimulus: Fictional practice — a moving point $P(x,y)$ stays equidistant from $A(-2,0)$ and $B(4,0)$, and also lies on line $y=x-1$.
a) Write $PA^2$ and $PB^2$. **Answer:** $PA^2=(x+2)^2+y^2$; $PB^2=(x-4)^2+y^2$.
b) Find the locus equation from $PA=PB$. **Answer:** $(x+2)^2=(x-4)^2\Rightarrow x^2+4x+4=x^2-8x+16\Rightarrow12x=12\Rightarrow x=1$.
c) Describe this locus geometrically. **Answer:** Vertical line $x=1$, the perpendicular bisector of $AB$ (midpoint of $AB$ is $(1,0)$).
d) Find the exact position of $P$ using $y=x-1$, and verify equidistance. **Answer:** $x=1$ gives $y=0$, so $P(1,0)$. $PA=3$ and $PB=3$, so equidistant, as required.
