# Class 11-12 Higher Mathematics First Paper (English Version) — Chapter 4: Circles

## Editorial Note

আসসালামু আলাইকুম। This chapter is original writing prepared for Megamind learners. It is not copied from any textbook. All numerical examples are invented for learning and are marked as *fictional practice* where they appear as practice material. English is the main language of explanation, with বাংলা সহায়তা (Bangla support) in every lesson so that English Version students can connect each term with its Bangla meaning. Every learner is treated with equal dignity, and all religions and communities are respected in examples and language. HSC Higher Mathematics books in Bangladesh follow the NCTB syllabus and are written by approved authors; however, the specific author, edition and page numbers of any printed book are **unverified** for this chapter, so no author, edition or page reference is claimed here.

## Introduction

A circle is the set of all points in a plane at a fixed distance from a fixed point. In coordinate geometry this simple definition becomes an equation, and from that equation we can read the centre and radius, test whether a point lies inside, on or outside the circle, draw tangents and normals, measure chords, decide how a line meets a circle, and compare two circles through their common chord and radical axis. These ideas appear throughout HSC analytical geometry and later in calculus and physics.

## Learning Outcomes

1. State the definition of a circle and write its standard equation from centre and radius.
2. Convert between standard and general forms of a circle's equation.
3. Find the centre and radius from the general equation $x^2+y^2+2gx+2fy+c=0$.
4. Find the equation of a circle through given points and in diameter form.
5. Determine the position of a point relative to a circle.
6. Find equations of tangent and normal at a point on a circle, and the length of a tangent from an external point.
7. Find chord length and the equation of a chord with a given midpoint.
8. Decide line–circle intersection, apply the tangent condition, and find the radical axis and common chord of two circles.

## Lesson 1: Definition and Standard Equation of a Circle

**Objective:** To write a circle's equation from its centre and radius, and read them back.

### Key Words

- Circle (বৃত্ত) — set of points at a fixed distance from a centre.
- Centre (কেন্দ্র) — the fixed point $(h,k)$.
- Radius (ব্যাসার্ধ) — the fixed distance $r$.
- Diameter (ব্যাস) — chord through the centre, length $2r$.
- Circumference (পরিধি) — the boundary curve of the circle.

### Explanation

If $P(x,y)$ lies on the circle with centre $C(h,k)$ and radius $r$, then $CP=r$, so $\sqrt{(x-h)^2+(y-k)^2}=r$. Squaring gives the standard equation $(x-h)^2+(y-k)^2=r^2$. When the centre is the origin, this becomes $x^2+y^2=r^2$.

| Centre | Radius | Equation |
|---|---|---|
| $(0,0)$ | $r$ | $x^2+y^2=r^2$ |
| $(h,k)$ | $r$ | $(x-h)^2+(y-k)^2=r^2$ |
| $(h,k)$ | $r$ (expanded) | $x^2+y^2-2hx-2ky+h^2+k^2-r^2=0$ |

> বাংলা টিপস: সমীকরণে $(x-h)$ থাকলে কেন্দ্রের $x$-স্থানাঙ্ক $h$ — চিহ্ন উল্টো দেখায়, সাবধানে পড়ো।

### Definition / Formula Box

> **Standard equation:** centre $(h,k)$, radius $r$: $(x-h)^2+(y-k)^2=r^2$.

### Worked Examples

1. *fictional practice* — Circle with centre $(2,3)$ and radius $5$.
   **Answer:** $(x-2)^2+(y-3)^2=25$.
2. *fictional practice* — Find centre and radius of $(x+1)^2+(y-4)^2=9$.
   **Answer:** Centre $(-1,4)$; radius $\sqrt9=3$.
3. *fictional practice* — Circle centre origin passing through $(3,4)$.
   **Answer:** Radius $=\sqrt{3^2+4^2}=5$; equation $x^2+y^2=25$.

### Diagram

```svg-spec
Canvas 400x300, axes. Circle centred at (2,3) scaled, centre dot labelled C(h,k), radius segment from centre to a point P(x,y) on circumference labelled r, dashed horizontal/vertical projections showing (x-h) and (y-k).
```

*চিত্র: কেন্দ্র C ও ব্যাসার্ধ r সহ বৃত্তের প্রমিত সমীকরণ।*

### Safe Practical Task

Draw a circle with a compass on graph paper, mark its centre, and verify with a ruler that three points on the circumference are all the same distance from the centre.

### ⚠ Common Mistakes

- Writing $r$ instead of $r^2$ on the right-hand side.
- Reading the centre of $(x+1)^2+(y-4)^2=9$ as $(1,4)$ instead of $(-1,4)$.

### Try Yourself

*fictional practice* — Centre $(0,-2)$, radius $4$: write the equation. **Answer:** $x^2+(y+2)^2=16$.

## Lesson 2: General Equation — Centre and Radius

**Objective:** To extract centre and radius from the expanded general form by completing the square.

### Key Words

- General form (সাধারণ আকার) — $x^2+y^2+2gx+2fy+c=0$.
- Completing the square (পূর্ণবর্গ করা) — rewriting a quadratic as a perfect square plus constant.
- Constant term (ধ্রুব পদ) — the term $c$ without variables.
- Real circle (বাস্তব বৃত্ত) — one with positive radius squared.
- Point circle (বিন্দু বৃত্ত) — radius zero.

### Explanation

Expanding $(x+g)^2+(y+f)^2=g^2+f^2-c$ gives $x^2+y^2+2gx+2fy+c=0$. So for the general form, centre is $(-g,-f)$ and radius is $\sqrt{g^2+f^2-c}$. A real circle needs $g^2+f^2-c>0$; equality gives a point circle, and a negative value gives no real circle. Note the coefficients of $x^2$ and $y^2$ must be equal (both $1$ after dividing) and there is no $xy$ term.

| Given | Centre | Radius |
|---|---|---|
| $x^2+y^2+2gx+2fy+c=0$ | $(-g,-f)$ | $\sqrt{g^2+f^2-c}$ |
| $x^2+y^2-6x+4y-12=0$ | $(3,-2)$ | $\sqrt{9+4+12}=5$ |

> বাংলা টিপস: $2g$ হলো $x$-এর সহগ, তাই $g$ বের করতে সহগকে $2$ দিয়ে ভাগ করো; কেন্দ্র $(-g,-f)$।

### Definition / Formula Box

> **General form:** $x^2+y^2+2gx+2fy+c=0$ has centre $(-g,-f)$ and radius $\sqrt{g^2+f^2-c}$.

### Worked Examples

1. *fictional practice* — Centre and radius of $x^2+y^2-6x+4y-12=0$.
   **Answer:** $2g=-6\Rightarrow g=-3$; $2f=4\Rightarrow f=2$; centre $(3,-2)$; radius $\sqrt{9+4-(-12)}=\sqrt{25}=5$.
2. *fictional practice* — Expand $(x-1)^2+(y+2)^2=16$ to general form.
   **Answer:** $x^2-2x+1+y^2+4y+4=16\Rightarrow x^2+y^2-2x+4y-11=0$.
3. *fictional practice* — Does $x^2+y^2+2x+2y+5=0$ represent a real circle?
   **Answer:** $g=1,f=1,c=5$; $g^2+f^2-c=1+1-5=-3<0$, so no real circle.

### Diagram

```svg-spec
Canvas 400x300, axes. Circle with centre (3,-2) scaled and radius 5, centre dot, horizontal radius line to circumference labelled 5, dashed lines from centre to both axes.
```

*চিত্র: সাধারণ আকার থেকে কেন্দ্র (3,-2) ও ব্যাসার্ধ 5।*

### Safe Practical Task

Take $x^2+y^2-6x+4y-12=0$, complete the square by hand on paper, and confirm you reach $(x-3)^2+(y+2)^2=25$.

### ⚠ Common Mistakes

- Forgetting to divide coefficients by $2$ before reading $g$ and $f$.
- Using radius $\sqrt{g^2+f^2+c}$ with the wrong sign on $c$.

### Try Yourself

*fictional practice* — Centre and radius of $x^2+y^2+4x-2y+1=0$. **Answer:** $g=2,f=-1$; centre $(-2,1)$; radius $\sqrt{4+1-1}=2$.

## Lesson 3: Circle Through Points and Diameter Form

**Objective:** To determine a circle from points on it, especially when a diameter's endpoints are known.

### Key Words

- Diameter form (ব্যাস আকার) — equation using diameter endpoints.
- Endpoint (প্রান্তবিন্দু) — end of a diameter segment.
- Circumcircle (পরিবৃত্ত) — circle through all vertices of a triangle.
- Simultaneous equations (সহসমীকরণ) — equations solved together.
- Right angle (সমকোণ) — angle in a semicircle.

### Explanation

A general circle has three unknowns $g,f,c$, so three points on it give three equations to solve. If $A(x_1,y_1)$ and $B(x_2,y_2)$ are endpoints of a diameter, then for any point $P(x,y)$ on the circle the angle $APB$ is a right angle, giving $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$. The centre is then the midpoint of $AB$ and the radius half of $AB$.

| Given data | Method |
|---|---|
| Centre and radius | Standard form directly |
| Diameter endpoints | $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$ |
| Three points | Substitute into general form, solve for $g,f,c$ |

> বাংলা টিপস: ব্যাসের প্রান্তবিন্দু দেওয়া থাকলে diameter form সবচেয়ে দ্রুত — কেন্দ্র আলাদা করে বের করতে হয় না।

### Definition / Formula Box

> **Diameter form:** endpoints $(x_1,y_1),(x_2,y_2)$: $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$.

### Worked Examples

1. *fictional practice* — Circle with diameter endpoints $(0,0)$ and $(6,0)$.
   **Answer:** $(x-0)(x-6)+(y-0)(y-0)=0\Rightarrow x^2+y^2-6x=0$; centre $(3,0)$, radius $3$.
2. *fictional practice* — Circle through $(0,0),(4,0),(0,4)$.
   **Answer:** Let $x^2+y^2+2gx+2fy+c=0$. Through $(0,0)$: $c=0$. Through $(4,0)$: $16+8g=0\Rightarrow g=-2$. Through $(0,4)$: $16+8f=0\Rightarrow f=-2$. Equation $x^2+y^2-4x-4y=0$; centre $(2,2)$, radius $\sqrt{4+4}=2\sqrt2$.
3. *fictional practice* — Centre and radius for diameter endpoints $(2,1)$ and $(8,1)$.
   **Answer:** Centre $=\left(\frac{2+8}{2},1\right)=(5,1)$; diameter length $6$, radius $3$.

### Diagram

```svg-spec
Canvas 400x300, axes. Circle with horizontal diameter from (0,0) to (6,0) scaled, centre marked at midpoint, point P on upper circumference joined to both endpoints forming a right angle mark at P.
```

*চিত্র: ব্যাসের উপর অর্ধবৃত্তস্থ কোণ সমকোণ।*

### Safe Practical Task

Draw a circle, draw a diameter, pick a point on the circumference, and check the angle in the semicircle with a set square.

### ⚠ Common Mistakes

- Using diameter length as radius.
- In three-point problems, forgetting that a point on the circle must satisfy the equation exactly.

### Try Yourself

*fictional practice* — Diameter endpoints $(0,0)$ and $(0,8)$: write the equation. **Answer:** $x(x-0)+(y-0)(y-8)=0\Rightarrow x^2+y^2-8y=0$.

## Lesson 4: Position of a Point; Tangent and Normal

**Objective:** To locate a point relative to a circle and write tangent and normal equations.

### Key Words

- Tangent (স্পর্শক) — line touching the circle at exactly one point.
- Normal (অভিলম্ব) — line through the point of contact and the centre.
- Point of contact (স্পর্শবিন্দু) — where tangent touches.
- Inside / outside (ভিতরে / বাইরে) — distance from centre less / greater than radius.
- Length of tangent (স্পর্শকের দৈর্ঘ্য) — distance from external point to contact point.

### Explanation

For circle $S\equiv x^2+y^2+2gx+2fy+c=0$ and point $(x_1,y_1)$, the sign of $S_1=x_1^2+y_1^2+2gx_1+2fy_1+c$ tells the position: positive outside, zero on, negative inside. The tangent at $(x_1,y_1)$ on the circle is $xx_1+yy_1+g(x+x_1)+f(y+y_1)+c=0$ (replace $x^2\to xx_1$, $2gx\to g(x+x_1)$, etc.). The normal at that point passes through the centre and the point. From an external point, tangent length is $\sqrt{S_1}$.

| Sign of $S_1$ | Position | Tangents from point |
|---|---|---|
| $S_1>0$ | Outside | Two real tangents, length $\sqrt{S_1}$ |
| $S_1=0$ | On circle | One tangent |
| $S_1<0$ | Inside | No real tangent |

> বাংলা টিপস: স্পর্শকের সমীকরণে $x^2$ বদলে $xx_1$, $y^2$ বদলে $yy_1$ বসে — এই প্রতিস্থাপন মনে রাখলেই হবে।

### Definition / Formula Box

> **Tangent at $(x_1,y_1)$:** $xx_1+yy_1+g(x+x_1)+f(y+y_1)+c=0$. **Tangent length from $(x_1,y_1)$:** $\sqrt{x_1^2+y_1^2+2gx_1+2fy_1+c}$.

### Worked Examples

1. *fictional practice* — Position of $(1,1)$ relative to $x^2+y^2=25$.
   **Answer:** $S_1=1+1-25=-23<0$, so the point is inside.
2. *fictional practice* — Tangent to $x^2+y^2=25$ at $(3,4)$.
   **Answer:** $3x+4y=25$. (Check: $9+16=25$, point is on the circle.)
3. *fictional practice* — Length of tangent from $(13,0)$ to $x^2+y^2=25$.
   **Answer:** $\sqrt{169-25}=\sqrt{144}=12$ units.

### Diagram

```svg-spec
Canvas 400x300, axes. Circle centre origin radius 5 scaled, point (3,4) on circumference, tangent line drawn touching there, radius segment to (3,4) with right-angle mark between radius and tangent.
```

*চিত্র: স্পর্শবিন্দুতে ব্যাসার্ধ স্পর্শকের উপর লম্ব।*

### Safe Practical Task

Draw a circle and a tangent touching at one point; measure the angle between radius and tangent with a protractor to confirm $90^\circ$.

### ⚠ Common Mistakes

- Applying the tangent-at-a-point formula to a point not on the circle (it then gives the chord of contact, a different line).
- Forgetting that the normal always passes through the centre.

### Try Yourself

*fictional practice* — Tangent to $x^2+y^2=10$ at $(1,3)$. **Answer:** $x+3y=10$ (since $1+9=10$).

## Lesson 5: Chords and Line–Circle Intersection

**Objective:** To measure chords and decide how a line meets a circle, including the tangent condition.

### Key Words

- Chord (জ্যা) — segment joining two points on the circle.
- Secant (ছেদক রেখা) — line cutting the circle at two points.
- Discriminant (নিরূপক) — $b^2-4ac$, deciding number of roots.
- Midpoint of chord (জ্যার মধ্যবিন্দু) — point where perpendicular from centre meets chord.
- Intersection (ছেদ) — common points of line and circle.

### Explanation

Substituting a line into a circle gives a quadratic. Its discriminant decides: two distinct intersections (secant), one repeated point (tangent), or none. A line $y=mx+c$ is tangent to $x^2+y^2=r^2$ exactly when $c^2=r^2(1+m^2)$. If a chord's midpoint is $(x_1,y_1)$, its equation is $T=S_1$, i.e. $xx_1+yy_1+g(x+x_1)+f(y+y_1)+c=x_1^2+y_1^2+2gx_1+2fy_1+c$. Chord length at perpendicular distance $d$ from centre is $2\sqrt{r^2-d^2}$.

| Discriminant | Line meets circle |
|---|---|
| $>0$ | Two points (secant) |
| $=0$ | One point (tangent) |
| $<0$ | No real point |

> বাংলা টিপস: রেখা স্পর্শক কিনা যাচাইয়ে কেন্দ্র থেকে রেখার লম্ব দূরত্ব ব্যাসার্ধের সমান কিনা দেখলেই যথেষ্ট।

### Definition / Formula Box

> **Tangent condition:** $y=mx+c$ touches $x^2+y^2=r^2$ iff $c^2=r^2(1+m^2)$. **Chord length:** $2\sqrt{r^2-d^2}$ where $d$ is distance from centre to chord.

### Worked Examples

1. *fictional practice* — Chord of $x^2+y^2=25$ at distance $3$ from centre: length?
   **Answer:** $2\sqrt{25-9}=2\cdot4=8$ units.
2. *fictional practice* — Is $y=x+5\sqrt2$ tangent to $x^2+y^2=25$?
   **Answer:** $c^2=(5\sqrt2)^2=50$; $r^2(1+m^2)=25(1+1)=50$. Equal, so yes, tangent.
3. *fictional practice* — Intersections of $y=0$ with $x^2+y^2=25$.
   **Answer:** $x^2=25\Rightarrow x=\pm5$; points $(5,0)$ and $(-5,0)$.

### Diagram

```svg-spec
Canvas 400x300, axes. Circle centre origin, horizontal chord above centre, dashed perpendicular from centre to chord midpoint labelled d, half-chord labelled, right-angle mark.
```

*চিত্র: কেন্দ্র থেকে জ্যার লম্ব দূরত্ব d ও জ্যার দৈর্ঘ্য।*

### Safe Practical Task

On graph paper draw $x^2+y^2=25$ approximately and the line $y=3$; read off the chord endpoints and compare its length with $2\sqrt{25-9}=8$.

### ⚠ Common Mistakes

- Using the tangent condition $c^2=r^2(1+m^2)$ for a circle not centred at the origin without shifting first.
- Confusing chord length with half-chord length.

### Try Yourself

*fictional practice* — Chord length for $r=13$, $d=5$. **Answer:** $2\sqrt{169-25}=2\cdot12=24$ units.

## Lesson 6: Two Circles — Radical Axis, Common Chord and Common Tangents

**Objective:** To compare two circles and find their common chord, radical axis and tangent ideas.

### Key Words

- Radical axis (মূল অক্ষ) — locus of points with equal tangent lengths to two circles.
- Common chord (সাধারণ জ্যা) — chord joining the two intersection points.
- Concentric (সমকেন্দ্রিক) — same centre, different radii.
- Externally / internally tangent (বহিঃস্পর্শ / অন্তঃস্পর্শ) — circles touching from outside / inside.
- Common tangent (সাধারণ স্পর্শক) — line tangent to both circles.

### Explanation

For circles $S_1=0$ and $S_2=0$, subtracting gives $S_1-S_2=0$, a straight line: the radical axis. When the circles intersect at two points, this line is the common chord. Two circles with centres distance $d$ apart and radii $r_1,r_2$ touch externally when $d=r_1+r_2$, internally when $d=|r_1-r_2|$, intersect at two points when $|r_1-r_2|<d<r_1+r_2$, and are separate when $d>r_1+r_2$. Common tangents are lines at perpendicular distance $r_1$ from one centre and $r_2$ from the other.

| Condition on $d$ | Relation of circles |
|---|---|
| $d>r_1+r_2$ | Separate |
| $d=r_1+r_2$ | Externally tangent |
| $|r_1-r_2|<d<r_1+r_2$ | Intersect at two points |
| $d=|r_1-r_2|$ | Internally tangent |
| $d<|r_1-r_2|$ | One inside another without touching |

> বাংলা টিপস: দুটি বৃত্তের সমীকরণ বিয়োগ করলেই $x^2,y^2$ কেটে গিয়ে সরলরেখা (radical axis) পাওয়া যায়।

### Definition / Formula Box

> **Radical axis:** for $S_1=0$ and $S_2=0$, the radical axis is $S_1-S_2=0$; if the circles intersect, it is their common chord.

### Worked Examples

1. *fictional practice* — Radical axis of $x^2+y^2=25$ and $x^2+y^2-6x=0$.
   **Answer:** Subtract: $(x^2+y^2-25)-(x^2+y^2-6x)=6x-25=0$, i.e. $x=\frac{25}{6}$.
2. *fictional practice* — Circles centre $(0,0)$ radius $3$ and centre $(8,0)$ radius $5$: relation?
   **Answer:** $d=8=3+5$, so externally tangent.
3. *fictional practice* — Find the common chord of circles $x^2+y^2=25$ and $(x-6)^2+y^2=25$.
   **Answer:** Second: $x^2+y^2-12x+36-25=0$. Subtract from first ($x^2+y^2-25=0$): $12x-36=0\Rightarrow x=3$. Common chord is the line $x=3$ (within both circles).

### Diagram

```svg-spec
Canvas 400x300, axes. Two equal overlapping circles side by side, centres marked, vertical common chord joining the two intersection points, dashed line between centres crossing chord at right angle.
```

*চিত্র: দুটি ছেদকারী বৃত্ত ও তাদের সাধারণ জ্যা।*

### Safe Practical Task

Draw two overlapping circles with a compass, join the intersection points, and check that the common chord is perpendicular to the line of centres.

### ⚠ Common Mistakes

- Subtracting circle equations before making coefficients of $x^2$ and $y^2$ equal (both $1$).
- Calling the radical axis a common chord when the circles do not intersect.

### Try Yourself

*fictional practice* — Radical axis of $x^2+y^2=9$ and $x^2+y^2-4y=0$. **Answer:** $(x^2+y^2-9)-(x^2+y^2-4y)=4y-9=0$, i.e. $y=\frac94$.

## Summary

A circle is defined by centre and radius, written in standard form $(x-h)^2+(y-k)^2=r^2$ or general form $x^2+y^2+2gx+2fy+c=0$ with centre $(-g,-f)$ and radius $\sqrt{g^2+f^2-c}$. Diameter form and three-point substitution build circles from points. The sign of $S_1$ locates a point; tangent, normal and tangent-length formulae follow. Line–circle intersection is governed by a discriminant, with tangent condition $c^2=r^2(1+m^2)$ for $y=mx+c$ and $x^2+y^2=r^2$. Subtracting two circle equations gives the radical axis, which is the common chord when the circles intersect.

## Revision

- Standard: $(x-h)^2+(y-k)^2=r^2$. General: centre $(-g,-f)$, radius $\sqrt{g^2+f^2-c}$.
- Diameter endpoints: $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$.
- $S_1>0$ outside, $=0$ on, $<0$ inside; tangent length $\sqrt{S_1}$.
- Tangent at $(x_1,y_1)$: $xx_1+yy_1+g(x+x_1)+f(y+y_1)+c=0$; normal through centre.
- Chord length $2\sqrt{r^2-d^2}$; tangent condition $c^2=r^2(1+m^2)$.
- Radical axis $S_1-S_2=0$; external tangency $d=r_1+r_2$, internal $d=|r_1-r_2|$.

## Key Terms

- Circle (বৃত্ত), Centre (কেন্দ্র), Radius (ব্যাসার্ধ), Diameter (ব্যাস), Chord (জ্যা), Tangent (স্পর্শক), Normal (অভিলম্ব), Secant (ছেদক), Radical axis (মূল অক্ষ), Common chord (সাধারণ জ্যা), Concentric (সমকেন্দ্রিক).

## Exam Tips

- First make coefficients of $x^2$ and $y^2$ equal to $1$ before reading centre and radius.
- Verify a point lies on the circle before using the tangent-at-a-point formula.
- For line–circle problems, comparing centre-to-line distance with radius is often faster than the discriminant.
- In two-circle problems, subtract equations early to get the radical axis.
- Keep $\sqrt{\ }$ exact; check $g^2+f^2-c>0$ for a real circle.

## Practice

All items below are *fictional practice*.

1. Equation: centre $(1,-1)$, radius $2$. **Answer:** $(x-1)^2+(y+1)^2=4$.
2. Centre and radius of $x^2+y^2=49$. **Answer:** Centre $(0,0)$, radius $7$.
3. Centre of $x^2+y^2-2x+6y=0$. **Answer:** $g=-1,f=3$; centre $(1,-3)$.
4. Radius of $x^2+y^2-2x+6y=0$. **Answer:** $\sqrt{1+9-0}=\sqrt{10}$.
5. Position of $(5,0)$ w.r.t. $x^2+y^2=25$. **Answer:** $25-25=0$; on the circle.
6. Tangent to $x^2+y^2=25$ at $(-3,4)$. **Answer:** $-3x+4y=25$.
7. Tangent length from $(5,12)$ to $x^2+y^2=25$. **Answer:** $\sqrt{25+144-25}=12$ units.
8. Chord length, $r=10$, $d=6$. **Answer:** $2\sqrt{100-36}=16$ units.
9. Diameter endpoints $(0,0),(10,0)$: centre. **Answer:** $(5,0)$.
10. Radical axis of $x^2+y^2=16$ and $x^2+y^2-2x=0$. **Answer:** $2x-16=0$, i.e. $x=8$.

## MCQ

All items below are *fictional practice*.

1. Radius of $x^2+y^2=36$ is —
   a) $36$
   b) $6$
   c) $18$
   d) $3$
   **Answer: b)** $r^2=36\Rightarrow r=6$.
2. Centre of $(x-2)^2+(y+3)^2=16$ is —
   a) $(2,-3)$
   b) $(-2,3)$
   c) $(2,3)$
   d) $(-2,-3)$
   **Answer: a)** Compare with $(x-h)^2+(y-k)^2=r^2$: $h=2,k=-3$.
3. Centre of $x^2+y^2+6x-4y+4=0$ is —
   a) $(3,-2)$
   b) $(-3,-2)$
   c) $(-3,2)$
   d) $(3,2)$
   **Answer: c)** $g=3,f=-2$; centre $(-g,-f)=(-3,2)$.
4. A point with $S_1<0$ lies —
   a) on the circle
   b) outside the circle
   c) at the centre always
   d) inside the circle
   **Answer: d)** Negative $S_1$ means inside.
5. Tangent to $x^2+y^2=25$ at $(5,0)$ is —
   a) $x=5$
   b) $y=5$
   c) $x=0$
   d) $y=0$
   **Answer: a)** $5x+0y=25\Rightarrow x=5$.
6. Length of tangent from $(10,0)$ to $x^2+y^2=36$ is —
   a) $10$
   b) $8$
   c) $6$
   d) $4$
   **Answer: b)** $\sqrt{100-36}=8$.
7. Chord length for $r=5$, $d=4$ is —
   a) $3$
   b) $10$
   c) $6$
   d) $8$
   **Answer: c)** $2\sqrt{25-16}=6$.
8. Diameter form uses the fact that angle in a semicircle is —
   a) $45^\circ$
   b) $60^\circ$
   c) $180^\circ$
   d) $90^\circ$
   **Answer: d)** Angle in a semicircle is a right angle.
9. Radius of $x^2+y^2-4x-6y+4=0$ is —
   a) $3$
   b) $2$
   c) $13$
   d) $\sqrt{17}$
   **Answer: a)** $g=-2,f=-3,c=4$; $\sqrt{4+9-4}=3$.
10. $y=mx+c$ is tangent to $x^2+y^2=r^2$ when —
    a) $c=r$
    b) $c^2=r^2(1+m^2)$
    c) $c^2=r^2m^2$
    d) $m=c$
    **Answer: b)** This is the tangent condition.
11. Radical axis of two circles is obtained by —
    a) adding equations
    b) multiplying equations
    c) subtracting equations
    d) differentiating
    **Answer: c)** $S_1-S_2=0$ gives the radical axis.
12. Circles touch externally when distance between centres equals —
    a) $|r_1-r_2|$
    b) $r_1r_2$
    c) $0$
    d) $r_1+r_2$
    **Answer: d)** External tangency: $d=r_1+r_2$.
13. Normal at a point on a circle passes through —
    a) the centre
    b) the origin always
    c) the point $(1,0)$
    d) no fixed point
    **Answer: a)** Normal is the line through contact point and centre.
14. Equation of circle centre origin radius $1$ is —
    a) $x+y=1$
    b) $x^2+y^2=1$
    c) $x^2-y^2=1$
    d) $xy=1$
    **Answer: b)** Standard form with $h=k=0$, $r=1$.
15. Common chord of two intersecting circles lies along —
    a) line of centres
    b) a diameter of each
    c) the radical axis
    d) a common tangent
    **Answer: c)** For intersecting circles, radical axis is the common chord.

## Short Questions

All items below are *fictional practice*.

1. Write the circle centre $(-1,2)$, radius $3$. **Answer:** $(x+1)^2+(y-2)^2=9$.
2. Find radius of $x^2+y^2+2x-2y-7=0$. **Answer:** $g=1,f=-1,c=-7$; $\sqrt{1+1+7}=3$.
3. Is $(2,2)$ inside $x^2+y^2=9$? **Answer:** $4+4-9=-1<0$; inside.
4. Tangent to $x^2+y^2=13$ at $(2,3)$. **Answer:** $2x+3y=13$ (since $4+9=13$).
5. Normal to $x^2+y^2=25$ at $(3,4)$: equation. **Answer:** Line through $(0,0)$ and $(3,4)$: $y=\frac43x$, i.e. $4x-3y=0$.
6. Chord midpoint form: state $T=S_1$ meaning. **Answer:** For chord with midpoint $(x_1,y_1)$, equation is $xx_1+yy_1+g(x+x_1)+f(y+y_1)+c=x_1^2+y_1^2+2gx_1+2fy_1+c$.
7. When do two circles intersect at two points? **Answer:** When $|r_1-r_2|<d<r_1+r_2$, where $d$ is distance between centres.
8. Radical axis of $x^2+y^2=4$ and $x^2+y^2-6y=0$. **Answer:** $6y-4=0$, i.e. $y=\frac23$.

## Creative Questions

All items below are *fictional practice*.

### Creative Question 1

**Stimulus (উদ্দীপক):** A circle has equation $x^2+y^2-6x+4y-12=0$.

ক) Find its centre. **Answer:** $g=-3,f=2$; centre $(3,-2)$.
খ) Find its radius. **Answer:** $\sqrt{9+4+12}=5$.
গ) Show that $(6,2)$ lies on the circle and find the tangent there. **Answer:** $36+4-36+8-12=0$, so on the circle. Tangent: $6x+2y-3(x+6)+2(y+2)-12=0\Rightarrow3x+4y-26=0$. Check at $(6,2)$: $18+8-26=0$. ✓
ঘ) Find the length of tangent from $(3,8)$ to the circle. **Answer:** $S_1=9+64-18+32-12=75$; tangent length $\sqrt{75}=5\sqrt3$ units.

### Creative Question 2

**Stimulus (উদ্দীপক):** Points $A(0,0)$ and $B(8,6)$ are endpoints of a diameter of a circle.

ক) Find the centre. **Answer:** Midpoint $(4,3)$.
খ) Find the radius. **Answer:** $AB=\sqrt{64+36}=10$; radius $5$.
গ) Write the equation in diameter form and expand it. **Answer:** $(x-0)(x-8)+(y-0)(y-6)=0\Rightarrow x^2+y^2-8x-6y=0$.
ঘ) Find the tangent at $A$ and show it is perpendicular to $AB$. **Answer:** Tangent at $(0,0)$: $0+0-4(x+0)-3(y+0)+0=0\Rightarrow4x+3y=0$, slope $-\frac43$. Slope of $AB$ is $\frac68=\frac34$. Product $\frac34\cdot(-\frac43)=-1$, so perpendicular.

### Creative Question 3

**Stimulus (উদ্দীপক):** Two circles are $S_1:x^2+y^2=25$ and $S_2:(x-6)^2+y^2=25$.

ক) State centres and radii. **Answer:** $S_1$: centre $(0,0)$, radius $5$. $S_2$: centre $(6,0)$, radius $5$.
খ) Show the circles intersect at two points. **Answer:** $d=6$; $|5-5|=0<6<10=5+5$, so two intersection points.
গ) Find the common chord equation and its length. **Answer:** $S_2$ expanded: $x^2+y^2-12x+11=0$. $S_1-S_2$: $12x-36=0\Rightarrow x=3$. On $S_1$: $9+y^2=25\Rightarrow y=\pm4$. Chord from $(3,4)$ to $(3,-4)$, length $8$.
ঘ) Find a common external tangent parallel to the $x$-axis and justify. **Answer:** Both centres have $y=0$ and radii $5$, so $y=5$ is at distance $5$ from each centre; it touches $S_1$ at $(0,5)$ and $S_2$ at $(6,5)$. (Similarly $y=-5$.)
