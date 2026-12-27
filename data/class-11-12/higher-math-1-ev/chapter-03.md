# Class 11-12 Higher Mathematics First Paper (English Version) — Chapter 3: Straight Lines

## Editorial Note

আসসালামু আলাইকুম। This chapter is original writing prepared for Megamind learners. It is not copied from any textbook. All numerical examples are invented for learning and are marked as *fictional practice* where they appear as practice material. English is the main language of explanation, with বাংলা সহায়তা (Bangla support) in every lesson so that English Version students can connect each term with its Bangla meaning. Every learner is treated with equal dignity, and all religions and communities are respected in examples and language. HSC Higher Mathematics books in Bangladesh follow the NCTB syllabus and are written by approved authors; however, the specific author, edition and page numbers of any printed book are **unverified** for this chapter, so no author, edition or page reference is claimed here.

## Introduction

A straight line is the simplest curve in coordinate geometry, yet it carries a large part of HSC analytical geometry. In this chapter we learn to measure distance between points, divide a segment in a ratio, describe the steepness of a line by its slope, write the equation of a line in several forms, test whether two lines are parallel or perpendicular, find the angle between them, measure the perpendicular distance from a point to a line, compute the area of a triangle from coordinates, and use lines such as the perpendicular bisector, median and altitude. We also meet the image (reflection) of a point, families of lines through a fixed point, and the idea of a locus — the path traced by a moving point satisfying a condition.

## Learning Outcomes

1. Calculate the distance between two points and the midpoint of a segment.
2. Find the coordinates of a point dividing a segment internally or externally in a given ratio.
3. Determine the slope and angle of inclination of a line, including horizontal and vertical cases.
4. Write equations of a line in point-slope, two-point, intercept and general forms, and convert between them.
5. Test lines for being parallel or perpendicular and find the angle between two lines.
6. Find the perpendicular distance from a point to a line and the distance between parallel lines.
7. Compute the area of a triangle from vertex coordinates and test collinearity of three points.
8. Construct perpendicular bisectors, medians and altitudes, find reflection images, describe families of lines and state simple loci.

## Lesson 1: Distance, Midpoint and Section Formula

**Objective:** To measure distances and locate points that divide a segment in a given ratio.

### Key Words

- Distance (দূরত্ব) — the length between two points.
- Midpoint (মধ্যবিন্দু) — the point exactly halfway between two points.
- Section (বিভাজন) — division of a segment in a stated ratio.
- Coordinates (স্থানাঙ্ক) — the ordered pair $(x, y)$ locating a point.
- Collinear (সমরেখ) — lying on the same straight line.

### Explanation

For points $A(x_1,y_1)$ and $B(x_2,y_2)$, the horizontal change is $x_2-x_1$ and the vertical change is $y_2-y_1$. By Pythagoras, $AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. The midpoint averages the coordinates. A point dividing $AB$ internally in the ratio $m:n$ (from $A$ towards $B$) lies closer to the end with the larger weight on the opposite side, giving $P=\left(\frac{mx_2+nx_1}{m+n},\frac{my_2+ny_1}{m+n}\right)$. For external division the signs change: $P=\left(\frac{mx_2-nx_1}{m-n},\frac{my_2-ny_1}{m-n}\right)$.

| Quantity | Formula | Note |
|---|---|---|
| Distance $AB$ | $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$ | Always non-negative |
| Midpoint | $\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)$ | Ratio $1:1$ |
| Internal division $m:n$ | $\left(\frac{mx_2+nx_1}{m+n},\frac{my_2+ny_1}{m+n}\right)$ | Weights cross over |
| External division $m:n$ | $\left(\frac{mx_2-nx_1}{m-n},\frac{my_2-ny_1}{m-n}\right)$ | $m\ne n$ |

> বাংলা টিপস: অনুপাত $m:n$ হলে $B$-এর স্থানাঙ্কের সঙ্গে $m$ গুণ হয় — ওজন উল্টো দিকে বসে, এটাই সবচেয়ে বেশি ভুল হয়।

### Definition / Formula Box

> **Section formula (internal):** $P$ divides $A(x_1,y_1)B(x_2,y_2)$ in ratio $m:n$ internally $\Rightarrow P=\left(\dfrac{mx_2+nx_1}{m+n},\dfrac{my_2+ny_1}{m+n}\right)$.

### Worked Examples

1. *fictional practice* — Find the distance between $A(1,2)$ and $B(4,6)$.
   **Answer:** $AB=\sqrt{(4-1)^2+(6-2)^2}=\sqrt{9+16}=\sqrt{25}=5$ units.
2. *fictional practice* — Find the midpoint of $P(2,3)$ and $Q(8,7)$.
   **Answer:** Midpoint $=\left(\frac{2+8}{2},\frac{3+7}{2}\right)=(5,5)$.
3. *fictional practice* — $P$ divides $A(0,0)$ to $B(9,6)$ internally in ratio $2:1$. Find $P$.
   **Answer:** $P=\left(\frac{2\cdot9+1\cdot0}{2+1},\frac{2\cdot6+1\cdot0}{2+1}\right)=\left(\frac{18}{3},\frac{12}{3}\right)=(6,4)$.

### Diagram

```svg-spec
Canvas 400x300, axes with origin bottom-left. Points A(1,2) and B(4,6) as dots, segment AB drawn, dashed horizontal line from A and dashed vertical line from B meeting at (4,2), right-angle mark, labels 3, 4, 5 on the three sides.
```

*চিত্র: দুটি বিন্দুর দূরত্ব পিথাগোরাসের উপপাদ্য দিয়ে বের করা।*

### Safe Practical Task

On graph paper, plot two points of your choice, measure the segment with a ruler, then compare with the distance formula. This is a paper-only task; no equipment beyond a ruler is needed.

### ⚠ Common Mistakes

- Forgetting the square root, or subtracting coordinates in inconsistent order inside each square (the square makes order harmless, but mixing $x$ with $y$ is not).
- In the section formula, attaching $m$ to $A$ instead of to $B$.

### Try Yourself

*fictional practice* — Find the midpoint of $(-2,5)$ and $(6,-1)$. **Answer:** $\left(\frac{-2+6}{2},\frac{5-1}{2}\right)=(2,2)$.

## Lesson 2: Slope and Angle of Inclination

**Objective:** To describe the steepness and direction of a line numerically.

### Key Words

- Slope (ঢাল) — vertical change divided by horizontal change.
- Inclination (নতি কোণ) — angle a line makes with the positive $x$-axis, measured anticlockwise.
- Gradient (নতিমাত্রা) — another name for slope.
- Horizontal (অনুভূমিক) — parallel to the $x$-axis; slope $0$.
- Vertical (উল্লম্ব) — parallel to the $y$-axis; slope undefined.

### Explanation

The slope of the line through $(x_1,y_1)$ and $(x_2,y_2)$ is $m=\frac{y_2-y_1}{x_2-x_1}$. If $\theta$ is the inclination ($0^\circ\le\theta<180^\circ$), then $m=\tan\theta$. A rising line has positive slope, a falling line negative slope, a horizontal line slope $0$, and a vertical line has no defined slope because division by zero is impossible.

| Inclination $\theta$ | $0^\circ$ | $45^\circ$ | $90^\circ$ | $135^\circ$ |
|---|---|---|---|---|
| Slope $\tan\theta$ | $0$ | $1$ | undefined | $-1$ |
| Direction | horizontal | rising | vertical | falling |

> বাংলা টিপস: ঢাল ধনাত্মক মানে রেখা ডানদিকে উঠছে, ঋণাত্মক মানে নামছে — ছবি এঁকে যাচাই করো।

### Definition / Formula Box

> **Slope:** $m=\dfrac{y_2-y_1}{x_2-x_1}=\tan\theta$, where $\theta$ is the inclination with the positive $x$-axis.

### Worked Examples

1. *fictional practice* — Find the slope of the line through $(2,3)$ and $(5,9)$.
   **Answer:** $m=\frac{9-3}{5-2}=\frac{6}{3}=2$.
2. *fictional practice* — A line has slope $\sqrt3$. Find its inclination.
   **Answer:** $\tan\theta=\sqrt3\Rightarrow\theta=60^\circ$.
3. *fictional practice* — Find the slope of $4x-2y+6=0$.
   **Answer:** $2y=4x+6\Rightarrow y=2x+3$, so slope $m=2$.

### Diagram

```svg-spec
Canvas 400x300, axes through centre. A rising line crossing origin at 45 degrees, dashed horizontal reference line to the right, arc marking angle theta between positive x-axis and the line, rise/run triangle with sides labelled 1 and 1.
```

*চিত্র: নতি কোণ θ ও ঢাল m = tan θ-এর সম্পর্ক।*

### Safe Practical Task

Draw three lines on graph paper with slopes $1$, $-2$ and $0$, and check each by counting rise over run between two lattice points.

### ⚠ Common Mistakes

- Writing slope as $\frac{x_2-x_1}{y_2-y_1}$ (upside down).
- Saying a vertical line has slope $0$; its slope is undefined, while a horizontal line has slope $0$.

### Try Yourself

*fictional practice* — Find the slope through $(1,5)$ and $(4,-1)$. **Answer:** $m=\frac{-1-5}{4-1}=\frac{-6}{3}=-2$.

## Lesson 3: Equations of a Straight Line

**Objective:** To write a line's equation from different given information and convert between forms.

### Key Words

- Intercept (ছেদক) — where a line cuts an axis.
- General form (সাধারণ আকার) — $Ax+By+C=0$.
- Point-slope form (বিন্দু-ঢাল আকার) — $y-y_1=m(x-x_1)$.
- Two-point form (দুই-বিন্দু আকার) — equation from two known points.
- Constant term (ধ্রুব পদ) — the term without $x$ or $y$.

### Explanation

Every straight line can be written as $Ax+By+C=0$ with $A,B$ not both zero. Different data suggest different starting forms, but all can be rearranged into the general form. The slope of $Ax+By+C=0$ (with $B\ne0$) is $-\frac{A}{B}$, the $x$-intercept is $-\frac{C}{A}$ and the $y$-intercept is $-\frac{C}{B}$.

| Form | Equation | Given data |
|---|---|---|
| Slope-intercept | $y=mx+c$ | slope $m$, $y$-intercept $c$ |
| Point-slope | $y-y_1=m(x-x_1)$ | slope and one point |
| Two-point | $y-y_1=\frac{y_2-y_1}{x_2-x_1}(x-x_1)$ | two points |
| Intercept | $\frac{x}{a}+\frac{y}{b}=1$ | intercepts $a,b$ |
| General | $Ax+By+C=0$ | any line |

> বাংলা টিপস: কোন আকার ব্যবহার করবে তা নির্ভর করে প্রশ্নে কী দেওয়া আছে তার উপর — ঢাল+বিন্দু থাকলে point-slope সবচেয়ে দ্রুত।

### Definition / Formula Box

> **General form:** $Ax+By+C=0$; slope $=-\dfrac{A}{B}$ ($B\ne0$), $x$-intercept $=-\dfrac{C}{A}$, $y$-intercept $=-\dfrac{C}{B}$.

### Worked Examples

1. *fictional practice* — Line through $(2,3)$ with slope $4$.
   **Answer:** $y-3=4(x-2)\Rightarrow y=4x-5$, i.e. $4x-y-5=0$.
2. *fictional practice* — Line through $(1,2)$ and $(3,8)$.
   **Answer:** Slope $=\frac{8-2}{3-1}=3$; $y-2=3(x-1)\Rightarrow y=3x-1$.
3. *fictional practice* — Line with $x$-intercept $4$ and $y$-intercept $3$.
   **Answer:** $\frac{x}{4}+\frac{y}{3}=1\Rightarrow 3x+4y=12$.

### Diagram

```svg-spec
Canvas 400x300, axes. Line crossing x-axis at (4,0) and y-axis at (0,3), intercept points marked with dots and labels a=4, b=3, shaded triangle between line and axes.
```

*চিত্র: ছেদক আকারে রেখা — x-ছেদক 4 ও y-ছেদক 3।*

### Safe Practical Task

Take the line $3x+4y=12$, list three points satisfying it, plot them, and confirm they lie on one straight line.

### ⚠ Common Mistakes

- Sign errors when moving terms across the equals sign.
- Using intercept form when an intercept is zero (line through origin) — division by zero.

### Try Yourself

*fictional practice* — Find the slope and $y$-intercept of $2x+y-7=0$. **Answer:** $y=-2x+7$; slope $-2$, $y$-intercept $7$.

## Lesson 4: Parallel and Perpendicular Lines; Angle Between Lines

**Objective:** To test relative direction of two lines and measure the angle between them.

### Key Words

- Parallel (সমান্তরাল) — lines that never meet; equal slopes.
- Perpendicular (লম্ব) — lines meeting at $90^\circ$.
- Angle between lines (রেখাদ্বয়ের মধ্যবর্তী কোণ) — the acute angle at their intersection.
- Reciprocal (বিপরীত সংখ্যা) — $1/m$ for slope $m$.
- Intersect (ছেদ করা) — to cross at a point.

### Explanation

Lines with slopes $m_1,m_2$ are parallel when $m_1=m_2$ and perpendicular when $m_1m_2=-1$ (each slope is the negative reciprocal of the other). The acute angle $\theta$ between them satisfies $\tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|$. If $1+m_1m_2=0$, the lines are perpendicular and $\theta=90^\circ$.

| Relation | Condition on slopes | Example |
|---|---|---|
| Parallel | $m_1=m_2$ | $2$ and $2$ |
| Perpendicular | $m_1m_2=-1$ | $2$ and $-\frac12$ |
| Neither | otherwise | $2$ and $3$ |

> বাংলা টিপস: লম্ব হতে হলে ঢালদ্বয়ের গুণফল $-1$ — শুধু বিপরীত নয়, চিহ্নও উল্টাতে হবে।

### Definition / Formula Box

> **Angle between lines:** $\tan\theta=\left|\dfrac{m_1-m_2}{1+m_1m_2}\right|$ (acute angle). Parallel: $m_1=m_2$. Perpendicular: $m_1m_2=-1$.

### Worked Examples

1. *fictional practice* — Line through $(1,1)$ parallel to $y=2x+3$.
   **Answer:** Slope $2$; $y-1=2(x-1)\Rightarrow y=2x-1$.
2. *fictional practice* — Line through the origin perpendicular to a line of slope $2$.
   **Answer:** Required slope $=-\frac12$; equation $y=-\frac12x$, i.e. $x+2y=0$.
3. *fictional practice* — Find the acute angle between lines of slopes $2$ and $\frac13$.
   **Answer:** $\tan\theta=\left|\frac{2-\frac13}{1+2\cdot\frac13}\right|=\frac{5/3}{5/3}=1\Rightarrow\theta=45^\circ$.

### Diagram

```svg-spec
Canvas 400x300, axes. Two intersecting lines crossing at centre, one steep rising, one shallow rising, acute angle arc labelled theta between them; small inset showing a right-angle mark for perpendicular pair.
```

*চিত্র: দুটি রেখার মধ্যবর্তী সূক্ষ্ম কোণ θ।*

### Safe Practical Task

On graph paper draw $y=2x$ and $y=-\frac12x$ and check with a protractor or set square that they meet at a right angle.

### ⚠ Common Mistakes

- Forgetting the absolute value, giving the obtuse angle when the acute one is asked.
- Treating coincident lines (same line) as merely parallel without checking intercepts when the question asks.

### Try Yourself

*fictional practice* — Are lines of slopes $-3$ and $\frac13$ perpendicular? **Answer:** Product $=-3\cdot\frac13=-1$, so yes, they are perpendicular.

## Lesson 5: Distance from a Point to a Line; Area of a Triangle

**Objective:** To measure perpendicular distance to a line and compute areas from coordinates.

### Key Words

- Perpendicular distance (লম্ব দূরত্ব) — shortest distance from a point to a line.
- Area (ক্ষেত্রফল) — measure of a surface in square units.
- Vertex (শীর্ষবিন্দু) — a corner point of a triangle.
- Determinant (নির্ণায়ক) — the signed expression used in the area formula.
- Foot of perpendicular (লম্বের পাদবিন্দু) — where the perpendicular meets the line.

### Explanation

The perpendicular distance from $(x_1,y_1)$ to $Ax+By+C=0$ is $\frac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}}$. The distance between parallel lines $Ax+By+C_1=0$ and $Ax+By+C_2=0$ is $\frac{|C_1-C_2|}{\sqrt{A^2+B^2}}$. For vertices $(x_1,y_1),(x_2,y_2),(x_3,y_3)$, area $=\frac12\left|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\right|$; area zero means the points are collinear.

| Task | Formula |
|---|---|
| Point to line | $\dfrac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}}$ |
| Between parallel lines | $\dfrac{|C_1-C_2|}{\sqrt{A^2+B^2}}$ |
| Triangle area | $\frac12|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)|$ |

> বাংলা টিপস: দূরত্বের সূত্রে হর $\sqrt{A^2+B^2}$ — শুধু $A+B$ নয়, বর্গ করে যোগ করে বর্গমূল।

### Definition / Formula Box

> **Perpendicular distance:** from $(x_1,y_1)$ to $Ax+By+C=0$ is $\dfrac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}}$.

### Worked Examples

1. *fictional practice* — Distance from $(2,1)$ to $3x+4y-20=0$.
   **Answer:** $\frac{|3\cdot2+4\cdot1-20|}{\sqrt{9+16}}=\frac{|-10|}{5}=2$ units.
2. *fictional practice* — Area of triangle $(0,0),(4,0),(0,3)$.
   **Answer:** $\frac12|0(0-3)+4(3-0)+0(0-0)|=\frac12\cdot12=6$ square units.
3. *fictional practice* — Distance between $3x+4y-10=0$ and $3x+4y+5=0$.
   **Answer:** $\frac{|-10-5|}{\sqrt{9+16}}=\frac{15}{5}=3$ units.

### Diagram

```svg-spec
Canvas 400x300, axes. Sloping line across canvas, point P above it, dashed perpendicular segment from P to the line with right-angle mark at foot H, label d on the dashed segment.
```

*চিত্র: বিন্দু থেকে রেখার লম্ব দূরত্বই সবচেয়ে ছোট দূরত্ব।*

### Safe Practical Task

Plot the triangle $(0,0),(4,0),(0,3)$ on graph paper, count unit squares to estimate its area, and compare with the formula value $6$.

### ⚠ Common Mistakes

- Substituting the point into the line equation but forgetting the absolute value, giving a negative distance.
- In the area formula, cycling coordinates in the wrong order for one term.

### Try Yourself

*fictional practice* — Distance from origin to $3x+4y-10=0$. **Answer:** $\frac{|-10|}{5}=2$ units.

## Lesson 6: Bisectors, Medians, Altitudes, Reflection, Family of Lines and Locus

**Objective:** To build special lines of a triangle, reflect points, and describe sets of lines and points by conditions.

### Key Words

- Perpendicular bisector (লম্বসমদ্বিখণ্ডক) — line perpendicular to a segment at its midpoint.
- Median (মধ্যমা) — line from a vertex to the midpoint of the opposite side.
- Altitude (উচ্চতা/লম্ব) — line from a vertex perpendicular to the opposite side.
- Reflection / image (প্রতিবিম্ব) — mirror image of a point in a line.
- Locus (সঞ্চারপথ) — path of a point satisfying a condition.

### Explanation

The perpendicular bisector of $AB$ is the locus of points equidistant from $A$ and $B$. A median joins a vertex to the midpoint of the opposite side; an altitude is perpendicular to the opposite side. The image of a point in a line is found so that the line is the perpendicular bisector of the segment joining the point and its image. A family of lines through the intersection of $L_1=0$ and $L_2=0$ is $L_1+\lambda L_2=0$ for a parameter $\lambda$.

| Special line | Passes through | Direction condition |
|---|---|---|
| Perpendicular bisector of $AB$ | Midpoint of $AB$ | Perpendicular to $AB$ |
| Median from $A$ | $A$ and midpoint of $BC$ | — |
| Altitude from $A$ | $A$ | Perpendicular to $BC$ |
| Family $L_1+\lambda L_2=0$ | Intersection of $L_1,L_2$ | Varies with $\lambda$ |

> বাংলা টিপস: প্রতিবিম্ব বের করতে মনে রাখো — দর্পণ-রেখাটি বিন্দু ও প্রতিবিম্বের সংযোগরেখার লম্বসমদ্বিখণ্ডক।

### Definition / Formula Box

> **Family of lines:** all lines through the intersection of $L_1=0$ and $L_2=0$ are $L_1+\lambda L_2=0$ ($\lambda$ a real parameter), together with $L_2=0$ itself.

### Worked Examples

1. *fictional practice* — Perpendicular bisector of $A(0,0)$ and $B(6,0)$.
   **Answer:** Midpoint $(3,0)$; $AB$ is horizontal, so the bisector is vertical: $x=3$.
2. *fictional practice* — Image of $(2,3)$ in the line $y=x$.
   **Answer:** Reflection in $y=x$ swaps coordinates: image $(3,2)$.
3. *fictional practice* — Median from $(0,0)$ in triangle $(0,0),(6,0),(0,6)$.
   **Answer:** Midpoint of $(6,0),(0,6)$ is $(3,3)$; line through $(0,0),(3,3)$ is $y=x$.

### Diagram

```svg-spec
Canvas 400x300, axes. Triangle with vertices (0,0),(6,0),(0,6) scaled, median drawn from origin to midpoint of hypotenuse marked with equal tick marks on the two halves of hypotenuse.
```

*চিত্র: ত্রিভুজের মধ্যমা — শীর্ষ থেকে বিপরীত বাহুর মধ্যবিন্দু পর্যন্ত।*

### Safe Practical Task

Fold a paper triangle so that two vertices meet; the crease is the perpendicular bisector of the side between them. Compare with the coordinate method.

### ⚠ Common Mistakes

- Confusing median (to midpoint) with altitude (perpendicular).
- For reflection, moving the point parallel to the mirror line instead of perpendicular to it.

### Try Yourself

*fictional practice* — Image of $(4,-1)$ in the $x$-axis. **Answer:** $(4,1)$.

## Summary

Distance, midpoint and section formulae locate points; slope and inclination describe direction; point-slope, two-point, intercept and general forms describe lines; slope conditions test parallel and perpendicular relations and give the angle between lines; the perpendicular-distance and area formulae handle measurement; perpendicular bisectors, medians, altitudes, reflections, families of lines and loci extend these ideas to triangle geometry and moving points.

## Revision

- $AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$; midpoint averages coordinates; section weights cross over.
- $m=\frac{y_2-y_1}{x_2-x_1}=\tan\theta$; horizontal $m=0$, vertical undefined.
- $Ax+By+C=0$: slope $-\frac{A}{B}$, intercepts $-\frac{C}{A}$, $-\frac{C}{B}$.
- Parallel $m_1=m_2$; perpendicular $m_1m_2=-1$; $\tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|$.
- Point-line distance $\frac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}}$; triangle area by the coordinate formula.
- Family through intersection: $L_1+\lambda L_2=0$; reflection line is a perpendicular bisector.

## Key Terms

- Slope (ঢাল), Inclination (নতি কোণ), Intercept (ছেদক), Midpoint (মধ্যবিন্দু), Section formula (বিভাজন সূত্র), Parallel (সমান্তরাল), Perpendicular (লম্ব), Median (মধ্যমা), Altitude (উচ্চতা), Perpendicular bisector (লম্বসমদ্বিখণ্ডক), Locus (সঞ্চারপথ), Reflection (প্রতিবিম্ব).

## Exam Tips

- Always draw a rough sketch; sign of slope and position of intercepts become obvious.
- Convert to general form early when distance or family-of-lines formulae are needed.
- Check perpendicularity by the product of slopes before using the angle formula.
- In area questions, a zero result is a valid answer meaning collinearity — state it.
- Keep fractions exact until the final step; avoid early decimal rounding.

## Practice

All items below are *fictional practice*.

1. Distance between $(0,0)$ and $(6,8)$. **Answer:** $\sqrt{36+64}=10$ units.
2. Midpoint of $(1,7)$ and $(5,3)$. **Answer:** $(3,5)$.
3. Slope through $(0,1)$ and $(2,7)$. **Answer:** $\frac{6}{2}=3$.
4. Equation through $(0,2)$ with slope $-1$. **Answer:** $y=-x+2$.
5. $x$-intercept of $2x+3y=6$. **Answer:** Set $y=0$: $x=3$.
6. Slope perpendicular to slope $\frac{2}{3}$. **Answer:** $-\frac32$.
7. Distance from $(0,0)$ to $x+y-2=0$. **Answer:** $\frac{|-2|}{\sqrt2}=\sqrt2$ units.
8. Area of $(0,0),(5,0),(0,4)$. **Answer:** $\frac12\cdot5\cdot4=10$ square units.
9. Image of $(-3,2)$ in the $y$-axis. **Answer:** $(3,2)$.
10. Point dividing $(0,0)$ to $(12,0)$ in ratio $1:2$ internally. **Answer:** $\left(\frac{1\cdot12+2\cdot0}{3},0\right)=(4,0)$.

## MCQ

All items below are *fictional practice*.

1. Slope of the line through $(1,2)$ and $(3,6)$ is —
   a) $1$
   b) $2$
   c) $3$
   d) $4$
   **Answer: b)** $\frac{6-2}{3-1}=2$.
2. Midpoint of $(2,4)$ and $(6,10)$ is —
   a) $(4,7)$
   b) $(3,7)$
   c) $(4,6)$
   d) $(8,14)$
   **Answer: a)** $\left(\frac{2+6}{2},\frac{4+10}{2}\right)=(4,7)$.
3. Distance between $(0,0)$ and $(3,4)$ is —
   a) $3$
   b) $4$
   c) $5$
   d) $7$
   **Answer: c)** $\sqrt{9+16}=5$.
4. Two lines are parallel when their slopes are —
   a) negative reciprocals
   b) reciprocals
   c) opposite in sign
   d) equal
   **Answer: d)** Parallel lines have equal slopes.
5. A line perpendicular to slope $2$ has slope —
   a) $-\frac12$
   b) $\frac12$
   c) $-2$
   d) $2$
   **Answer: a)** Product must be $-1$: $2\cdot(-\frac12)=-1$.
6. The $x$-intercept of $2x+3y=6$ is —
   a) $2$
   b) $3$
   c) $6$
   d) $\frac32$
   **Answer: b)** With $y=0$, $2x=6$, so $x=3$.
7. Inclination of a line with slope $1$ is —
   a) $30^\circ$
   b) $60^\circ$
   c) $45^\circ$
   d) $90^\circ$
   **Answer: c)** $\tan45^\circ=1$.
8. Equation of line through $(0,5)$ with slope $-2$ is —
   a) $y=2x+5$
   b) $y=-2x-5$
   c) $y=5x-2$
   d) $y=-2x+5$
   **Answer: d)** $y=mx+c$ with $m=-2$, $c=5$.
9. Distance from $(0,0)$ to $3x+4y-5=0$ is —
   a) $1$
   b) $5$
   c) $\frac{5}{7}$
   d) $2$
   **Answer: a)** $\frac{|-5|}{\sqrt{9+16}}=\frac55=1$.
10. Angle between lines of slopes $1$ and $-1$ is —
    a) $45^\circ$
    b) $90^\circ$
    c) $60^\circ$
    d) $30^\circ$
    **Answer: b)** Product $=-1$, so perpendicular.
11. Area of triangle $(0,0),(4,0),(0,4)$ is —
    a) $4$
    b) $16$
    c) $8$
    d) $2$
    **Answer: c)** $\frac12\cdot4\cdot4=8$.
12. Slope of $Ax+By+C=0$ ($B\ne0$) is —
    a) $\frac{A}{B}$
    b) $-\frac{B}{A}$
    c) $\frac{B}{A}$
    d) $-\frac{A}{B}$
    **Answer: d)** Rearranging gives $y=-\frac{A}{B}x-\frac{C}{B}$.
13. Point dividing $(0,0)$ to $(6,3)$ in ratio $1:1$ is —
    a) $(3,\frac32)$
    b) $(6,3)$
    c) $(2,1)$
    d) $(3,3)$
    **Answer: a)** It is the midpoint $\left(3,\frac32\right)$.
14. Image of $(5,2)$ in the $x$-axis is —
    a) $(-5,2)$
    b) $(5,-2)$
    c) $(2,5)$
    d) $(-5,-2)$
    **Answer: b)** Reflection in $x$-axis changes the sign of $y$.
15. The perpendicular bisector of a segment is the locus of points —
    a) on the segment
    b) at fixed distance from one end
    c) equidistant from both ends
    d) inside the segment
    **Answer: c)** Every point on it is equidistant from the two endpoints.

## Short Questions

All items below are *fictional practice*.

1. Find the distance between $(-1,2)$ and $(2,6)$. **Answer:** $\sqrt{(3)^2+(4)^2}=5$ units.
2. Find the inclination of a line with slope $-1$. **Answer:** $\tan\theta=-1$ with $0^\circ\le\theta<180^\circ$ gives $\theta=135^\circ$.
3. Write $y=3x-4$ in general form. **Answer:** $3x-y-4=0$.
4. Are $y=2x+1$ and $2x-y+5=0$ parallel? **Answer:** Second line: $y=2x+5$, slope $2$; yes, parallel (different intercepts).
5. Find the $y$-intercept of $5x-2y=10$. **Answer:** With $x=0$, $y=-5$.
6. Distance from $(1,1)$ to $x+y=0$. **Answer:** $\frac{|1+1|}{\sqrt2}=\sqrt2$ units.
7. State the family of lines through the intersection of $x+y=1$ and $x-y=1$. **Answer:** $(x+y-1)+\lambda(x-y-1)=0$ (the intersection point is $(1,0)$).
8. Image of $(3,4)$ in the line $y=x$. **Answer:** $(4,3)$.

## Creative Questions

All items below are *fictional practice*.

### Creative Question 1

**Stimulus (উদ্দীপক):** In a coordinate map, three points are $A(0,0)$, $B(6,0)$ and $C(0,8)$.

ক) Find the midpoint of $BC$. **Answer:** $\left(\frac{6+0}{2},\frac{0+8}{2}\right)=(3,4)$.
খ) Find the length $BC$. **Answer:** $\sqrt{(0-6)^2+(8-0)^2}=\sqrt{36+64}=10$ units.
গ) Find the equation of the median from $A$. **Answer:** Median joins $A(0,0)$ to midpoint $(3,4)$; slope $\frac43$, equation $y=\frac43x$, i.e. $4x-3y=0$.
ঘ) Find the area of triangle $ABC$ and the perpendicular distance from $A$ to $BC$. **Answer:** Area $=\frac12\cdot6\cdot8=24$ square units. Also area $=\frac12\cdot BC\cdot d=\frac12\cdot10\cdot d=5d$, so $d=\frac{24}{5}=4.8$ units.

### Creative Question 2

**Stimulus (উদ্দীপক):** Two lines are $L_1: y=2x+1$ and $L_2: x+2y=4$.

ক) State the slope of $L_1$. **Answer:** $2$.
খ) Show that $L_1$ and $L_2$ are perpendicular. **Answer:** $L_2$: $y=-\frac12x+2$, slope $-\frac12$; product $2\cdot(-\frac12)=-1$, so perpendicular.
গ) Find their intersection point. **Answer:** Substitute $y=2x+1$ into $x+2y=4$: $x+4x+2=4\Rightarrow5x=2\Rightarrow x=\frac25$, $y=2\cdot\frac25+1=\frac95$. Intersection $\left(\frac25,\frac95\right)$.
ঘ) Find the equation of the line through the intersection parallel to the $x$-axis, and the distance from the origin to $L_2$. **Answer:** Horizontal line: $y=\frac95$. Distance from $(0,0)$ to $x+2y-4=0$: $\frac{|-4|}{\sqrt{1+4}}=\frac{4}{\sqrt5}$ units.

### Creative Question 3

**Stimulus (উদ্দীপক):** A point $P$ moves so that it is always equidistant from $A(-2,0)$ and $B(2,0)$.

ক) Find the midpoint of $AB$. **Answer:** $(0,0)$.
খ) Describe the locus of $P$. **Answer:** The perpendicular bisector of $AB$, which is the $y$-axis, $x=0$.
গ) If $P=(0,3)$, verify $PA=PB$. **Answer:** $PA=\sqrt{(0+2)^2+3^2}=\sqrt{13}$; $PB=\sqrt{(0-2)^2+3^2}=\sqrt{13}$; equal.
ঘ) A line through $P(0,3)$ has slope $1$. Find its equation and its $x$-intercept. **Answer:** $y-3=1(x-0)\Rightarrow y=x+3$; with $y=0$, $x=-3$.
