# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 6: Inequality

### Editorial Note
আসসালামু আলাইকুম। This chapter is original writing prepared for Megamind Educare learners; it is not copied or translated from any textbook. It is written in English with Bangla support to help English Version students understand difficult terms. Status: qc (quality-checked internally), not verified against a printed edition. Printed pages are unverified, so page numbers are not cited. We respect all religions, treat every learner with equal dignity, and allow no bullying, mockery, or discrimination in examples, activities, or classroom discussion.

### Chapter Introduction
An inequality compares quantities using $<$, $>$, $\le$, or $\ge$ instead of equality. Unlike an equation, an inequality usually has infinitely many solutions forming an interval or a region. In this chapter we learn the rules for manipulating inequalities, solve linear inequalities in one and two variables, represent solutions graphically, solve quadratic and absolute value inequalities, handle systems of inequalities, and apply inequalities to word problems such as budgets and limits.

> Bangla support: অসমতা মানে সমান নয় — ছোট, বড়, ছোট-বা-সমান, বড়-বা-সমান। এর সমাধান সাধারণত একটি ব্যবধি (interval) বা অঞ্চল।

### Learning Outcomes
1. Interpret inequality symbols and represent solutions on a number line and in interval notation.
2. Apply rules of inequalities, especially reversing the sign when multiplying or dividing by a negative number.
3. Solve linear inequalities in one variable and compound inequalities.
4. Graph linear inequalities in two variables and identify the solution region.
5. Solve quadratic inequalities using factorisation and sign analysis.
6. Solve absolute value inequalities of the forms $|x|<a$ and $|x|>a$.
7. Solve systems of inequalities and find the common feasible region.
8. Model word problems with inequalities and interpret bounds in context.

### Lesson 1: Meaning of Inequality and Number Line
**Objective:** Read inequality symbols and show solution sets on a number line and as intervals.

**Key Words**
- Inequality — অসমতা — statement comparing unequal quantities.
- Interval — ব্যবধি — continuous set of numbers between bounds.
- Endpoint — প্রান্তবিন্দু — boundary value of an interval.
- Inclusive — অন্তর্ভুক্ত — endpoint included, shown by $\le,\ge$.
- Number line — সংখ্যারেখা — line representing real numbers in order.

**Explanation**
The symbols mean: $<$ less than, $>$ greater than, $\le$ less than or equal to, $\ge$ greater than or equal to. A solution of an inequality is any value making it true; usually there are infinitely many. On a number line, use an open circle for $<$ or $>$ (endpoint excluded) and a filled circle for $\le$ or $\ge$ (endpoint included), shading the side that works. Interval notation writes $(2,\infty)$ for $x>2$, $[2,\infty)$ for $x\ge2$, and $[{-1},4)$ for $-1\le x<4$. Infinity is never included, so it always takes a round bracket.

| Inequality | Words | Interval | Endpoint mark |
|---|---|---|---|
| $x>2$ | Greater than 2 | $(2,\infty)$ | Open circle |
| $x\ge2$ | At least 2 | $[2,\infty)$ | Filled circle |
| $x<5$ | Less than 5 | $(-\infty,5)$ | Open circle |
| $-1\le x<4$ | Between $-1$ incl. and $4$ excl. | $[-1,4)$ | Filled, then open |

> Bangla support: খোলা বৃত্ত মানে প্রান্ত মানটি নেই, ভরা বৃত্ত মানে মানটি আছে। অসীম ($\infty$) কখনো অন্তর্ভুক্ত হয় না।

> **Definition Box:** The solution set of an inequality is the set of all values that make the inequality true.

**Worked Examples**

1. Write $x\ge-3$ in interval notation and describe its graph. Fictional practice.
   - Step 1: Endpoint $-3$ is included.
   - Step 2: Values increase to the right without bound.
   - **Answer:** $[-3,\infty)$; filled circle at $-3$, shade right.

2. Which of $-2,0,3$ satisfy $x<1$? Fictional practice.
   - Step 1: $-2<1$ true; $0<1$ true; $3<1$ false.
   - **Answer:** $-2$ and $0$.

3. Write $[-2,5]$ as an inequality. Fictional practice.
   - Step 1: Both endpoints included.
   - **Answer:** $-2\le x\le5$.

**svg-spec:** Number line from $-4$ to $6$ with filled circle at $-3$ and shading to the right, labelled $x\ge-3$, symbolic only, no person.

**Safe Practical Activity:** Draw number lines for $x>0$, $x\le2$, and $-1<x\le3$, using open and filled circles correctly.

**⚠ Common Mistakes**
- Using a filled circle for strict inequality $<$ or $>$.
- Writing $[2,\infty]$ with a square bracket at infinity.
- Shading the wrong side of the endpoint.

**Try Yourself** Write $x<4$ in interval notation.
**Answer:** $(-\infty,4)$.

### Lesson 2: Rules of Inequalities
**Objective:** Manipulate inequalities correctly, especially with negative multipliers.

**Key Words**
- Reverse — উল্টে যাওয়া — inequality sign flips direction.
- Transitive — সংক্রমণশীল — if $a<b$ and $b<c$ then $a<c$.
- Reciprocal — বিপরীত/অন্যোন্যক — $1/a$ for $a\ne0$.
- Positive — ধনাত্মক — greater than zero.
- Negative — ঋণাত্মক — less than zero.

**Explanation**
Adding or subtracting the same number on both sides does not change the inequality direction: if $a<b$, then $a+c<b+c$. Multiplying or dividing by a positive number also keeps direction. But multiplying or dividing by a negative number reverses the sign: if $a<b$ and $c<0$, then $ac>bc$. For example $2<5$, but $-2>-5$. Squaring needs care: it preserves order only for non-negative numbers. Taking reciprocals reverses order when both numbers have the same sign: if $0<a<b$, then $\dfrac1a>\dfrac1b$.

| Operation | Effect on sign | Example |
|---|---|---|
| Add/subtract same number | Unchanged | $2<5\Rightarrow4<7$ |
| Multiply/divide by positive | Unchanged | $2<5\Rightarrow6<15$ |
| Multiply/divide by negative | Reversed | $2<5\Rightarrow-2>-5$ |
| Reciprocal, same sign | Reversed | $2<4\Rightarrow\frac12>\frac14$ |

> Bangla support: ঋণাত্মক সংখ্যা দিয়ে গুণ বা ভাগ করলেই অসমতার চিহ্ন উল্টে যায় — এটাই সবচেয়ে গুরুত্বপূর্ণ নিয়ম।

> **Formula Box:** $a<b,\ c<0\Rightarrow ac>bc$ and $\dfrac{a}{c}>\dfrac{b}{c}$; for $c>0$ direction stays.

**Worked Examples**

1. If $x<7$, compare $-x$ with $-7$. Fictional practice.
   - Step 1: Multiply by $-1$, reverse sign.
   - **Answer:** $-x>-7$.

2. Solve $-3x>12$. Fictional practice.
   - Step 1: Divide by $-3$ and reverse: $x<\dfrac{12}{-3}$.
   - **Answer:** $x<-4$.

3. If $0<a<b$, compare $\frac1a$ and $\frac1b$ with $a=2,b=5$. Fictional practice.
   - Step 1: $\frac12=0.5$, $\frac15=0.2$.
   - **Answer:** $\frac1a>\frac1b$.

**svg-spec:** Number line showing $2<5$ above and $-5<-2$ below with arrows indicating reversal, symbolic only, no person.

**Safe Practical Activity:** Test the negative rule with five pairs of numbers on a number line and record the reversed order.

**⚠ Common Mistakes**
- Forgetting to reverse the sign after dividing by a negative.
- Reversing the sign when merely adding a negative number.
- Squaring both sides of an inequality with negative values without care.

**Try Yourself** Solve $-2x\le10$.
**Answer:** Divide by $-2$, reverse: $x\ge-5$.

### Lesson 3: Linear Inequalities in One Variable
**Objective:** Solve single and compound linear inequalities and present the solution set.

**Key Words**
- Linear inequality — রৈখিক অসমতা — highest power of variable is one.
- Compound — যৌগিক — two inequalities joined by and/or.
- Intersection — ছেদ — values satisfying both (and).
- Union — সংযোগ — values satisfying at least one (or).
- Bound — সীমা — limiting value of a variable.

**Explanation**
Solve a linear inequality like an equation: collect variable terms on one side and constants on the other, then divide, reversing the sign if dividing by a negative. A compound inequality $-1<2x+1\le7$ means both parts hold together; perform the same operation on all three parts. "And" gives the overlap (intersection), often a single interval; "or" gives values satisfying either part (union), often two separate rays. Always present the answer as an interval or number line, not a single value.

| Type | Meaning | Typical solution |
|---|---|---|
| $ax+b<c$ | Single condition | One ray |
| $p<ax+b\le q$ | Both bounds (and) | One interval |
| $x<p$ or $x>q$ | Either condition (or) | Two rays |

> Bangla support: যৌগিক অসমতায় তিন অংশেই একই কাজ করতে হয়। "এবং" মানে মিলিত অংশ, "অথবা" মানে যেকোনো একটি।

> **Definition Box:** A compound inequality joins two inequalities with "and" (both true) or "or" (at least one true).

**Worked Examples**

1. Solve $3x-5>10$. Fictional practice.
   - Step 1: $3x>15$.
   - Step 2: $x>5$.
   - **Answer:** $(5,\infty)$.

2. Solve $-1<2x+1\le7$. Fictional practice.
   - Step 1: Subtract $1$: $-2<2x\le6$.
   - Step 2: Divide by $2$: $-1<x\le3$.
   - **Answer:** $(-1,3]$.

3. Solve $5-2x\ge11$. Fictional practice.
   - Step 1: $-2x\ge6$.
   - Step 2: Divide by $-2$, reverse: $x\le-3$.
   - **Answer:** $(-\infty,-3]$.

**svg-spec:** Number line shading $(-1,3]$ with open circle at $-1$ and filled circle at $3$, symbolic only, no person.

**Safe Practical Activity:** Write three compound inequalities, solve them, and check one value inside and one outside each interval.

**⚠ Common Mistakes**
- Operating on only two parts of a three-part inequality.
- Not reversing sign when the coefficient is negative.
- Giving one number instead of an interval.

**Try Yourself** Solve $4x+3\le19$.
**Answer:** $4x\le16$, so $x\le4$.

### Lesson 4: Linear Inequalities in Two Variables — Graphical Solution
**Objective:** Graph $ax+by<c$ type inequalities and identify the half-plane region.

**Key Words**
- Half-plane — অর্ধ-তল — region on one side of a line.
- Boundary line — সীমানা রেখা — line $ax+by=c$.
- Test point — পরীক্ষা বিন্দু — point used to choose the side.
- Dashed line — ভাঙা রেখা — boundary excluded.
- Solid line — নিরেট রেখা — boundary included.

**Explanation**
The graph of a linear inequality in two variables is a half-plane. First draw the boundary line $ax+by=c$: dashed if the inequality is strict ($<$ or $>$), solid if it includes equality ($\le$ or $\ge$). Then choose a test point not on the line, often $(0,0)$, and substitute it. If it satisfies the inequality, shade its side; otherwise shade the opposite side. Every point in the shaded region is a solution. With several inequalities, the common shaded region is the feasible region.

| Inequality | Boundary | Shading decided by |
|---|---|---|
| $ax+by<c$ | Dashed | Test point |
| $ax+by\le c$ | Solid | Test point |
| $x\ge0,\ y\ge0$ | Axes solid | First quadrant |

> Bangla support: সীমানা রেখা আঁকো, তারপর $(0,0)$-এর মতো একটি পরীক্ষা বিন্দু বসিয়ে কোন পাশ ছায়া দেবে ঠিক করো।

> **Formula Box:** Boundary $ax+by=c$; dashed for $<,>$; solid for $\le,\ge$; shade the side containing a satisfying test point.

**Worked Examples**

1. Describe the graph of $x+y<4$. Fictional practice.
   - Step 1: Boundary $x+y=4$ dashed, intercepts $(4,0),(0,4)$.
   - Step 2: Test $(0,0)$: $0<4$ true.
   - **Answer:** Shade the side containing the origin, boundary excluded.

2. Is $(2,3)$ a solution of $2x+y\le8$? Fictional practice.
   - Step 1: $2(2)+3=7\le8$ true.
   - **Answer:** Yes, $(2,3)$ lies in the region.

3. Describe region $x\ge0,\ y\ge0,\ x+y\le6$. Fictional practice.
   - Step 1: First quadrant, below/on line $x+y=6$.
   - Step 2: Vertices $(0,0),(6,0),(0,6)$.
   - **Answer:** Triangular feasible region including boundary.

**svg-spec:** Coordinate grid with dashed line $x+y=4$ and shaded half-plane containing origin, axes labelled, symbolic only, no person.

**Safe Practical Activity:** On graph paper, shade $y>x$ and $y\le3$ in different colours and mark their overlap.

**⚠ Common Mistakes**
- Drawing a solid line for a strict inequality.
- Shading without testing a point.
- Using a test point that lies on the boundary line.

**Try Yourself** Does $(0,0)$ satisfy $3x-2y>1$?
**Answer:** $0>1$ is false, so shade the opposite side of the origin.

### Lesson 5: Quadratic and Absolute Value Inequalities
**Objective:** Solve quadratic inequalities by sign analysis and absolute value inequalities by cases.

**Key Words**
- Quadratic inequality — দ্বিঘাত অসমতা — inequality with squared term.
- Sign chart — চিহ্ন সারণি — table of signs in intervals.
- Absolute value — পরম মান — distance from zero, $|x|$.
- Critical point — সংকট বিন্দু — root where sign may change.
- Distance — দূরত্ব — non-negative separation.

**Explanation**
To solve a quadratic inequality, bring all terms to one side, factorise, and find critical points where the expression is zero. These split the number line into intervals; test the sign in each interval, or sketch the parabola. For $(x-2)(x-5)>0$, the product is positive when both factors are positive ($x>5$) or both negative ($x<2$). For absolute value, $|x|<a$ ($a>0$) means $-a<x<a$ (distance from zero less than $a$), while $|x|>a$ means $x<-a$ or $x>a$. First isolate the absolute value expression.

| Form | Equivalent statement | Shape |
|---|---|---|
| $|x|<a$ | $-a<x<a$ | One interval |
| $|x|\le a$ | $-a\le x\le a$ | Closed interval |
| $|x|>a$ | $x<-a$ or $x>a$ | Two rays |
| $(x-p)(x-q)>0$, $p<q$ | $x<p$ or $x>q$ | Outside roots |

> Bangla support: দ্বিঘাত অসমতায় মূল দুটি সংখ্যারেখাকে ভাগ করে; প্রতিটি অংশে চিহ্ন পরীক্ষা করো। $|x|<a$ মানে $-a<x<a$।

> **Formula Box:** $|x|<a\iff -a<x<a$; $|x|>a\iff x<-a$ or $x>a$ ($a>0$).

**Worked Examples**

1. Solve $x^2-7x+12>0$. Fictional practice.
   - Step 1: $(x-3)(x-4)>0$; critical points $3,4$.
   - Step 2: Product positive outside the roots.
   - **Answer:** $x<3$ or $x>4$.

2. Solve $x^2-5x+6\le0$. Fictional practice.
   - Step 1: $(x-2)(x-3)\le0$; critical points $2,3$.
   - Step 2: Product non-positive between roots, endpoints included.
   - **Answer:** $2\le x\le3$.

3. Solve $|x-2|<3$. Fictional practice.
   - Step 1: $-3<x-2<3$.
   - Step 2: Add $2$: $-1<x<5$.
   - **Answer:** $(-1,5)$.

**svg-spec:** Upward parabola crossing $x$-axis at $3$ and $4$ with regions above axis highlighted outside roots, symbolic only, no person.

**Safe Practical Activity:** Make a sign chart for $(x+1)(x-4)$ and verify signs with test values $-2,0,5$.

**⚠ Common Mistakes**
- Taking square roots of both sides of a quadratic inequality directly.
- Writing $|x|>a$ as a single interval $-a>x>a$, which is impossible.
- Forgetting endpoints when inequality includes equality.

**Try Yourself** Solve $|x|\ge2$.
**Answer:** $x\le-2$ or $x\ge2$.

### Lesson 6: Systems of Inequalities and Word Problems
**Objective:** Find common feasible regions and model limits, budgets, and conditions with inequalities.

**Key Words**
- System — জোট/ব্যবস্থা — several inequalities together.
- Feasible region — সম্ভাব্য অঞ্চল — region satisfying all conditions.
- Constraint — শর্ত/সীমাবদ্ধতা — limiting condition.
- Budget — বাজেট — maximum amount available to spend.
- At least / at most — কমপক্ষে / সর্বোচ্চ — $\ge$ / $\le$ respectively.

**Explanation**
A system of inequalities requires all conditions to hold simultaneously, so its solution is the overlap of the individual regions. In one variable this is an interval intersection; in two variables it is a polygonal feasible region whose vertices are often important. In word problems, translate phrases carefully: "at least" means $\ge$, "at most" or "not more than" means $\le$, "more than" means $>$, and "less than" means $<$. Define variables with units, write constraints including non-negativity where needed, solve, and state the answer as a range in context.

| Phrase | Symbol | Example |
|---|---|---|
| At least $50$ | $\ge50$ | Marks at least 50 |
| At most $100$ | $\le100$ | Spend at most 100 taka |
| More than $5$ | $>5$ | More than 5 items |
| Less than $10$ | $<10$ | Under 10 kg |

> Bangla support: "কমপক্ষে" মানে $\ge$, "সর্বোচ্চ" মানে $\le$। সব শর্ত একসঙ্গে মানলেই সম্ভাব্য অঞ্চল পাওয়া যায়।

> **Definition Box:** The feasible region is the set of points satisfying every constraint of a system at the same time.

**Worked Examples**

1. Solve the system $x>1$ and $x\le6$. Fictional practice.
   - Step 1: Overlap of $(1,\infty)$ and $(-\infty,6]$.
   - **Answer:** $1<x\le6$, i.e. $(1,6]$.

2. A fictional learner can spend at most $500$ taka; notebooks cost $60$ taka each. How many can be bought? Fictional practice.
   - Step 1: Let $n$ be number: $60n\le500$, $n\ge0$, integer.
   - Step 2: $n\le8.33$, so maximum whole number is $8$.
   - **Answer:** At most $8$ notebooks (cost $480$ taka).

3. Describe feasible region $x\ge0,\ y\ge0,\ 2x+y\le8$. Fictional practice.
   - Step 1: First quadrant under line $2x+y=8$.
   - Step 2: Intercepts $(4,0)$ and $(0,8)$; vertices $(0,0),(4,0),(0,8)$.
   - **Answer:** Triangular region including boundary.

**svg-spec:** First-quadrant triangle with vertices $(0,0),(4,0),(0,8)$ shaded and labelled feasible region, symbolic only, no person.

**Safe Practical Activity:** Plan a fictional snack budget with two items, write constraints, and list three feasible combinations.

**⚠ Common Mistakes**
- Translating "at most" as $<$ instead of $\le$.
- Forgetting non-negativity or whole-number conditions in context.
- Shading the union instead of the overlap for a system.

**Try Yourself** Solve $x\ge-2$ and $x<3$ together.
**Answer:** $-2\le x<3$, i.e. $[-2,3)$.

### Chapter Summary
Inequalities compare quantities and usually have interval or region solutions. Adding or subtracting preserves direction; multiplying or dividing by a negative reverses it. Linear inequalities in one variable give rays or intervals, and in two variables give half-planes bounded by dashed or solid lines. Quadratic inequalities are solved by critical points and sign analysis; absolute value inequalities become compound statements. Systems give feasible regions, and word problems need careful translation of "at least" and "at most".

### Revision Notes
- Open circle: endpoint excluded; filled circle: included; $\infty$ always open.
- Negative multiplier/divisor: reverse the sign.
- Compound "and": overlap; "or": union.
- Two variables: boundary line plus test point decides shading.
- Quadratic: factorise, critical points, sign chart.
- $|x|<a\iff-a<x<a$; $|x|>a\iff x<-a$ or $x>a$.
- At least $=\ge$; at most $=\le$; include units and integer conditions.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Inequality | অসমতা | Comparison using $<,>,\le,\ge$ |
| Interval | ব্যবধি | Continuous set between bounds |
| Half-plane | অর্ধ-তল | Region one side of a line |
| Feasible region | সম্ভাব্য অঞ্চল | Satisfies all constraints |
| Absolute value | পরম মান | Distance from zero |
| Constraint | শর্ত | Limiting condition |
| Critical point | সংকট বিন্দু | Where expression is zero |
| Test point | পরীক্ষা বিন্দু | Point choosing shaded side |

### Exam Tips
- State the reversal rule explicitly when dividing by a negative.
- Draw number lines/graphs neatly; dashed versus solid matters for marks.
- For quadratic inequalities, show critical points and a sign chart or sketch.
- In word problems, define variables, write constraints, then interpret as a range.
- Check endpoints: include them only for $\le$ or $\ge$.

### Practice Exercises
Solve or answer; answers given.
1. Write $x>-2$ as interval. **Answer:** $(-2,\infty)$.
2. Solve $2x+7<15$. **Answer:** $x<4$.
3. Solve $-4x\ge20$. **Answer:** $x\le-5$.
4. Solve $0\le3x-3<9$. **Answer:** $3\le3x<12$, so $1\le x<4$.
5. Is $(1,2)$ a solution of $x+2y>4$? **Answer:** $1+4=5>4$, yes.
6. Describe graph of $y\le x+1$. **Answer:** Solid line $y=x+1$, shade below/on it (test $(0,0)$: $0\le1$ true).
7. Solve $x^2-9>0$. **Answer:** $(x-3)(x+3)>0$, so $x<-3$ or $x>3$.
8. Solve $x^2+2x-8\le0$. **Answer:** $(x+4)(x-2)\le0$, so $-4\le x\le2$.
9. Solve $|x+1|\le4$. **Answer:** $-4\le x+1\le4$, so $-5\le x\le3$.
10. Fictional budget: pens $25$ taka, at most $200$ taka; max pens? **Answer:** $25n\le200\Rightarrow n\le8$ pens.

### MCQ
Choose the correct option.

1. $x\ge3$ in interval notation is:
   a) $[3,\infty)$  b) $(3,\infty)$  c) $(-\infty,3]$  d) $[3,\infty]$
   **Answer: a** — Endpoint included, infinity open.

2. Dividing an inequality by a negative number:
   a) keeps sign  b) reverses sign  c) makes equality  d) removes variable
   **Answer: b** — Order reverses, e.g. $2<5$ but $-2>-5$.

3. Solution of $x+4<9$ is:
   a) $x>5$  b) $x<13$  c) $x<5$  d) $x=5$
   **Answer: c** — Subtract $4$ from both sides.

4. Solution of $-2x>8$ is:
   a) $x>-4$  b) $x>4$  c) $x<4$  d) $x<-4$
   **Answer: d** — Divide by $-2$ and reverse the sign: $x<-4$.

5. "At most $10$" means:
   a) $x\le10$  b) $x<10$  c) $x\ge10$  d) $x>10$
   **Answer: a** — At most includes $10$ itself.

6. Boundary of $x+y<5$ is drawn:
   a) solid  b) dashed  c) dotted vertical only  d) not drawn
   **Answer: b** — Strict inequality excludes boundary.

7. Test point $(0,0)$ for $x+y<5$ shows shading:
   a) away from origin  b) on line only  c) side containing origin  d) nowhere
   **Answer: c** — $0<5$ is true.

8. $|x|<2$ is equivalent to:
   a) $x<2$ only  b) $x>-2$ only  c) $x<-2$ or $x>2$  d) $-2<x<2$
   **Answer: d** — Distance from zero less than $2$.

9. $|x|>3$ is equivalent to:
   a) $x<-3$ or $x>3$  b) $-3<x<3$  c) $x=3$  d) no solution
   **Answer: a** — Outside the interval $[-3,3]$.

10. $(x-1)(x-6)\le0$ solution is:
    a) $x<1$ or $x>6$  b) $1\le x\le6$  c) $x\ge6$  d) $x\le1$
    **Answer: b** — Product non-positive between roots.

11. System $x>0$ and $x<4$ gives:
    a) $x>4$  b) $x<0$  c) $0<x<4$  d) all reals
    **Answer: c** — Overlap of the two rays.

12. Which point satisfies $y>x$?
    a) $(3,1)$  b) $(2,2)$  c) $(0,-1)$  d) $(1,4)$
    **Answer: d** — $4>1$ is true.

13. If $a<b$, then $a+5$ compared with $b+5$ is:
    a) $a+5<b+5$  b) $a+5>b+5$  c) equal  d) unknown always
    **Answer: a** — Adding same number preserves order.

14. Solution of $3x-1\ge8$ is:
    a) $x\le3$  b) $x\ge3$  c) $x>3$ only  d) $x<3$
    **Answer: b** — $3x\ge9$, so $x\ge3$.

15. Feasible region of a system is:
    a) union of regions  b) boundary only  c) overlap of all regions  d) empty always
    **Answer: c** — All constraints must hold together.

### Short Questions
1. Why is infinity written with a round bracket? **Answer:** Infinity is not a number that can be included.
2. Solve $-x<4$. **Answer:** Multiply by $-1$, reverse: $x>-4$.
3. Write "at least $18$" as inequality for age $a$. **Answer:** $a\ge18$.
4. When is boundary line solid? **Answer:** For $\le$ or $\ge$, where boundary points are solutions.
5. Solve $|x|=5$ versus $|x|<5$; state difference. **Answer:** $|x|=5$ gives $x=\pm5$; $|x|<5$ gives $-5<x<5$.
6. Why test a point for two-variable inequalities? **Answer:** To decide which half-plane satisfies the inequality.
7. Solve $x^2\le16$. **Answer:** $-4\le x\le4$.
8. Give one integer satisfying $2<x\le5$. **Answer:** $3$ (also $4$ or $5$).

### Creative Questions

**Creative Question 1**
Stimulus: A fictional club sells tickets at $80$ taka each and must collect at least $4000$ taka, with hall capacity at most $70$ people.
a) Let $n$ be tickets sold; write two inequalities. **Answer:** $80n\ge4000$ and $n\le70$ (also $n\ge0$).
b) Solve the money inequality. **Answer:** $n\ge50$.
c) Combine conditions. **Answer:** $50\le n\le70$.
d) Can $45$ tickets meet the target? Justify. **Answer:** No; $45\times80=3600<4000$, below minimum $50$.

**Creative Question 2**
Stimulus: Consider $x^2-6x+8<0$ and $|x-3|\le2$ (fictional practice).
a) Factorise the quadratic. **Answer:** $(x-2)(x-4)<0$.
b) Solve the quadratic inequality. **Answer:** Between roots: $2<x<4$.
c) Solve the absolute value inequality. **Answer:** $-2\le x-3\le2\Rightarrow1\le x\le5$.
d) Find values satisfying both. **Answer:** Overlap of $(2,4)$ and $[1,5]$ is $2<x<4$.

**Creative Question 3**
Stimulus: A fictional region is defined by $x\ge0$, $y\ge0$, $x+y\le10$, $y\le6$.
a) Name the boundary lines. **Answer:** $x=0$, $y=0$, $x+y=10$, $y=6$, all solid.
b) Find vertices of the region. **Answer:** $(0,0)$, $(10,0)$, $(4,6)$, $(0,6)$.
c) Is $(3,5)$ feasible? Check. **Answer:** $3\ge0$, $5\ge0$, $8\le10$, $5\le6$; yes.
d) Is $(6,6)$ feasible? Justify. **Answer:** No; $6+6=12>10$, violates $x+y\le10$.
