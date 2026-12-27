# Class 9-10 — Mathematics (English Version)
## Chapter 5: Equations in One Variable

### Editorial Note
আসসালামু আলাইকুম। এই অধ্যায়টি Megamind Educare-এর নিজস্ব ভাষায় লেখা original content; মূল বই হুবহু অনুকরণ করা হয়নি এবং এটি Bangla Version-এর অনুবাদ-কপিও নয়। সূত্র: NCTB 2026 curriculum; English Version-এর table of contents যাচাই করে দেখা হয়েছে বইটিতে মোট 17 chapters আছে এবং এটি Chapter 5। ছাপা বইয়ের পৃষ্ঠা নম্বর (printed page numbers) unverified, তাই এখানে কোনো পৃষ্ঠা নম্বর দাবি করা হয়নি। Lesson-এর নামগুলো সম্পাদকীয় (editorial), শেখার সুবিধার জন্য দেওয়া। সব উদাহরণ ও সংখ্যা নিজের বানানো; কাল্পনিক practice পরিস্থিতি সেভাবেই চিহ্নিত। Status: qc।

### Chapter Introduction
An equation is a balance: the left side and the right side have the same value, and our job is to find the unknown value that keeps the balance true. In this chapter the unknown is a single variable, usually $x$. We begin with linear equations, where $x$ appears only to the first power, then move to quadratic equations, where $x^2$ appears and there are usually two solutions. Along the way we learn factorisation, completing the square, the quadratic formula, the discriminant, and how the roots of a quadratic are related to its coefficients. Every solution is checked by substitution — an answer that does not satisfy the original equation is not an answer at all.

### Learning Outcomes
After finishing this chapter, the learner will be able to—
1. solve linear equations in one variable, including brackets and fractions;
2. translate word problems into linear equations and interpret the solution;
3. recognise a quadratic equation and write it in standard form $ax^2+bx+c=0$;
4. solve quadratic equations by factorisation;
5. solve quadratic equations by completing the square and by the quadratic formula;
6. use the discriminant to describe the nature of the roots;
7. relate the sum and product of roots to the coefficients and form an equation from given roots;
8. solve equations reducible to linear or quadratic form, rejecting invalid values.

---

## Lesson 1: Linear Equations in One Variable

**Objective:** To solve equations of the form $ax+b=c$ and their bracket/fraction variants by inverse operations.

**Key Words:** linear equation = একঘাত সমীকরণ; variable = চলক; coefficient = সহগ; inverse operation = বিপরীত প্রক্রিয়া; solution/root = সমাধান / মূল।

**Detailed Explanation**

A linear equation contains the variable only to power 1. Solving means isolating $x$: whatever is done to one side must be done to the other, like keeping a balance level. Undo additions with subtractions, multiplications with divisions, and clear fractions first by multiplying through by the L.C.M. of the denominators.

| Step | Equation $3x+7=25$ | Reason |
|---|---|---|
| Start | $3x+7=25$ | given |
| Subtract 7 from both sides | $3x=18$ | undo $+7$ |
| Divide both sides by 3 | $x=6$ | undo $\times3$ |
| Check | $3(6)+7=25$ ✓ | substitution |

**বাংলা সহায়তা:** সমীকরণ মানে দাঁড়িপাল্লার দুই পাশ সমান। এক পাশে যা করবে, অন্য পাশেও তাই করতে হবে। যোগের উল্টো বিয়োগ, গুণের উল্টো ভাগ — এভাবেই $x$-কে একা করা হয়।

> **Definition/Formula Box**
> - Linear equation: $ax+b=0$ with $a\neq0$; solution $x=-\dfrac{b}{a}$.
> - Golden rule: the same operation on both sides keeps the equation true.
> - Always verify by substituting the answer into the original equation.

**Worked Examples**

1. Solve $3x+7=25$.
   - Step 1: Subtract 7: $3x=18$.
   - Step 2: Divide by 3: $x=6$.
   - **Answer:** $x=6$. Check: $3\times6+7=25$. ✓
2. Solve $2(x-4)=3x-14$.
   - Step 1: Expand the bracket: $2x-8=3x-14$.
   - Step 2: Collect $x$ terms and numbers: $-8+14=3x-2x$, so $x=6$.
   - **Answer:** $x=6$. Check: LHS $2(6-4)=4$; RHS $3(6)-14=4$. ✓
3. Solve $\dfrac{x}{3}+\dfrac{x}{4}=7$.
   - Step 1: Multiply both sides by L.C.M. 12: $4x+3x=84$.
   - Step 2: $7x=84$, so $x=12$.
   - **Answer:** $x=12$. Check: $\frac{12}{3}+\frac{12}{4}=4+3=7$. ✓

```svg-spec
Figure: Balance scale for 3x + 7 = 25 (symbolic, no faces).
- Left pan: three boxes labelled x and a weight labelled 7.
- Right pan: weights totalling 25.
- Second small diagram below: one x box balanced against 6.
- Caption: "Remove 7 from both sides, then share equally among three x boxes."
- Colours: dark blue boxes, orange beam.
```

**Safe Practical Task:** Write three linear equations whose answer is $x=5$ (for example $2x+3=13$), swap with a partner, solve, and check by substitution.

**⚠ Common Mistakes**
- Changing the sign incorrectly when moving a term across the equals sign.
- Expanding $2(x-4)$ as $2x-4$ instead of $2x-8$.
- Multiplying only one side when clearing fractions.

**Try Yourself:** Solve $5x-9=16$.
**Answer:** $5x=25$, so $x=5$. Check: $25-9=16$. ✓

---

## Lesson 2: Word Problems with Linear Equations

**Objective:** To convert a described situation into an equation, solve it, and state the answer in words.

**Key Words:** word problem = কথার অঙ্ক; let = ধরি; perimeter = পরিসীমা; consecutive = পরপর / ক্রমিক; interpret = অর্থ ব্যাখ্যা করা।

**Detailed Explanation**

The method is always the same: (1) choose the unknown and write "Let $x=\dots$"; (2) express every other quantity in terms of $x$; (3) find the sentence that gives an equality and write the equation; (4) solve; (5) answer the actual question and check against the story, not just the equation.

| Situation | Let | Equation idea |
|---|---|---|
| Two numbers, sum and difference known | smaller $=x$ | $x+(x+\text{difference})=\text{sum}$ |
| Rectangle, length vs width, perimeter known | width $=x$ | $2(\text{length}+\text{width})=\text{perimeter}$ |
| Ages with a multiple and a sum | younger age $=x$ | $x+(\text{multiple}\times x)=\text{sum}$ |
| Consecutive integers | first $=x$ | $x+(x+1)+(x+2)=\text{sum}$ |

**বাংলা সহায়তা:** কথার অঙ্কে প্রথমে "ধরি $x$ = ..." লিখতে হয়। তারপর গল্পের প্রতিটি তথ্য $x$ দিয়ে প্রকাশ করে সমান চিহ্নের বাক্যটি খুঁজে সমীকরণ বানাতে হয়। শেষে উত্তর গল্পের ভাষায় বলতে হয়।

> **Definition/Formula Box**
> - Let → express → equate → solve → interpret → check.
> - Perimeter of rectangle $=2(\text{length}+\text{width})$.
> - Consecutive integers: $x,\ x+1,\ x+2,\dots$

**Worked Examples**

1. (কাল্পনিক practice) Two numbers add up to 48 and differ by 12. Find them.
   - Step 1: Let the smaller number be $x$; the larger is $x+12$.
   - Step 2: $x+(x+12)=48\Rightarrow2x=36\Rightarrow x=18$; larger $=30$.
   - **Answer:** 18 and 30. Check: $18+30=48$ and $30-18=12$. ✓
2. (কাল্পনিক practice) A rectangle's length is 6 cm more than its width, and its perimeter is 52 cm. Find its dimensions.
   - Step 1: Let width $=x$ cm; length $=(x+6)$ cm.
   - Step 2: $2(x+x+6)=52\Rightarrow2x+6=26\Rightarrow2x=20\Rightarrow x=10$; length $=16$.
   - **Answer:** Width 10 cm, length 16 cm. Check: perimeter $=2(10+16)=52$ cm. ✓
3. (কাল্পনিক practice) A father's age is three times his son's age, and their ages add up to 48 years. Find both ages.
   - Step 1: Let the son's age be $x$; the father's is $3x$.
   - Step 2: $x+3x=48\Rightarrow4x=48\Rightarrow x=12$; father $=36$.
   - **Answer:** Son 12 years, father 36 years. Check: $12+36=48$ and $36=3\times12$. ✓

```svg-spec
Figure: Rectangle with labelled sides (symbolic, no faces).
- Rectangle with width side labelled "x" and length side labelled "x + 6".
- Dashed line around it labelled "perimeter = 52 cm".
- Below: "2(x + x + 6) = 52, so x = 10".
- Colours: dark blue outline, orange labels.
```

**Safe Practical Task:** (কাল্পনিক practice) Invent a story whose equation is $x+(x+5)=35$, solve it ($x=15$, other number 20), and exchange stories with a partner to solve.

**⚠ Common Mistakes**
- Solving for $x$ but not answering the question that was asked (e.g. giving only the width).
- Writing the equation before defining what $x$ stands for.
- Accepting impossible answers (negative length, fractional people) without comment.

**Try Yourself:** (কাল্পনিক practice) Three consecutive integers add up to 39. Find them.
**Answer:** $x+(x+1)+(x+2)=39\Rightarrow3x=36\Rightarrow x=12$; the integers are 12, 13, 14. Check: $12+13+14=39$. ✓

---

## Lesson 3: Quadratic Equations and Factorisation

**Objective:** To recognise quadratic equations and solve them by factorising and using the zero-product rule.

**Key Words:** quadratic equation = দ্বিঘাত সমীকরণ; factorise = উৎপাদকে বিশ্লেষণ; zero-product rule = শূন্য-গুণফল নিয়ম; standard form = আদর্শ রূপ; root = মূল।

**Detailed Explanation**

A quadratic equation has $x^2$ as its highest power: $ax^2+bx+c=0$ with $a\neq0$. Factorising rewrites the left side as a product of two brackets. If a product is zero, at least one factor must be zero — so each bracket gives one solution. That is why a quadratic usually has **two** roots.

| Equation | Factorised form | Roots |
|---|---|---|
| $x^2-5x+6=0$ | $(x-2)(x-3)=0$ | $x=2$ or $x=3$ |
| $2x^2+7x+3=0$ | $(2x+1)(x+3)=0$ | $x=-\frac12$ or $x=-3$ |
| $x^2-49=0$ | $(x-7)(x+7)=0$ | $x=7$ or $x=-7$ |
| $x^2+6x=0$ | $x(x+6)=0$ | $x=0$ or $x=-6$ |

To factorise $x^2+bx+c$, find two numbers whose product is $c$ and whose sum is $b$.

**বাংলা সহায়তা:** দ্বিঘাত সমীকরণে $x^2$ থাকে এবং সাধারণত দুটি মূল পাওয়া যায়। উৎপাদকে ভাঙার পর প্রতিটি বন্ধনীকে শূন্য ধরে মূল বের করা হয়, কারণ গুণফল শূন্য হলে অন্তত একটি উৎপাদক শূন্য হবেই।

> **Definition/Formula Box**
> - Standard form: $ax^2+bx+c=0$, $a\neq0$.
> - Zero-product rule: if $PQ=0$ then $P=0$ or $Q=0$.
> - $x^2=k\ (k>0)\Rightarrow x=\pm\sqrt k$ — do not lose the negative root.

**Worked Examples**

1. Solve $x^2-5x+6=0$.
   - Step 1: Two numbers with product 6 and sum $-5$: $-2$ and $-3$.
   - Step 2: $(x-2)(x-3)=0$, so $x-2=0$ or $x-3=0$.
   - **Answer:** $x=2$ or $x=3$. Check: $4-10+6=0$ and $9-15+6=0$. ✓
2. Solve $2x^2+7x+3=0$.
   - Step 1: Split $7x$ as $6x+x$: $2x^2+6x+x+3=2x(x+3)+1(x+3)=(2x+1)(x+3)$.
   - Step 2: $2x+1=0\Rightarrow x=-\frac12$; $x+3=0\Rightarrow x=-3$.
   - **Answer:** $x=-\frac12$ or $x=-3$. Check $x=-3$: $18-21+3=0$. ✓ Check $x=-\frac12$: $2(\frac14)-\frac72+3=\frac12-\frac72+3=0$. ✓
3. Solve $x^2=49$.
   - Step 1: $x^2-49=0\Rightarrow(x-7)(x+7)=0$.
   - Step 2: $x=7$ or $x=-7$.
   - **Answer:** $x=\pm7$. Check: $7^2=49$ and $(-7)^2=49$. ✓

```svg-spec
Figure: Parabola crossing the x-axis at its roots (symbolic, no faces).
- Axes with an upward parabola crossing the x-axis at x=2 and x=3, vertex between them below the axis.
- Roots marked with orange dots labelled "x = 2" and "x = 3".
- Caption: "Roots of x^2 − 5x + 6 = 0 are where the graph meets the x-axis."
- Colours: dark blue curve, orange root markers.
```

**Safe Practical Task:** Expand $(x-4)(x+1)$ to get $x^2-3x-4$, then solve $x^2-3x-4=0$ by factorising and check both roots by substitution. (Roots: $x=4$, $x=-1$.)

**⚠ Common Mistakes**
- Dividing both sides by $x$ in $x^2+6x=0$ and losing the root $x=0$.
- Giving only the positive root for $x^2=49$.
- Factorising before bringing all terms to one side (the other side must be 0).

**Try Yourself:** Solve $x^2-9x+20=0$.
**Answer:** $(x-4)(x-5)=0$, so $x=4$ or $x=5$. Check: $16-36+20=0$; $25-45+20=0$. ✓

---

## Lesson 4: Completing the Square, the Quadratic Formula and the Discriminant

**Objective:** To solve any quadratic equation, even when it does not factorise neatly, and to predict the nature of its roots.

**Key Words:** completing the square = পূর্ণবর্গ করা; quadratic formula = দ্বিঘাত সূত্র; discriminant = নিশ্চায়ক; real root = বাস্তব মূল; equal roots = সমান মূল।

**Detailed Explanation**

Completing the square turns $x^2+6x+5=0$ into $(x+3)^2=4$, which is easy to solve. Doing this once for the general equation $ax^2+bx+c=0$ produces the quadratic formula. The part under the square root, $D=b^2-4ac$, is called the **discriminant**, and its sign tells us about the roots before we solve.

| Discriminant $D=b^2-4ac$ | Nature of roots | Example |
|---|---|---|
| $D>0$ | two different real roots | $x^2-5x+6=0$: $D=25-24=1$ |
| $D=0$ | two equal real roots | $x^2-4x+4=0$: $D=16-16=0$ |
| $D<0$ | no real roots | $x^2+2x+5=0$: $D=4-20=-16$ |

**বাংলা সহায়তা:** সব দ্বিঘাত সমীকরণ উৎপাদকে ভাঙে না; তখন পূর্ণবর্গ বা দ্বিঘাত সূত্র ব্যবহার করতে হয়। নিশ্চায়ক $D=b^2-4ac$-এর চিহ্ন দেখেই বোঝা যায় মূল দুটি আলাদা, সমান, নাকি বাস্তব মূল নেই।

> **Definition/Formula Box**
> - Quadratic formula: $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ for $ax^2+bx+c=0$.
> - Discriminant: $D=b^2-4ac$; $D>0$ two distinct real roots, $D=0$ equal roots, $D<0$ no real roots.

**Worked Examples**

1. Solve $x^2+6x+5=0$ by completing the square.
   - Step 1: $x^2+6x=-5$; add $(6/2)^2=9$ to both sides: $x^2+6x+9=4$.
   - Step 2: $(x+3)^2=4\Rightarrow x+3=\pm2\Rightarrow x=-1$ or $x=-5$.
   - **Answer:** $x=-1$ or $x=-5$. Check: $1-6+5=0$; $25-30+5=0$. ✓
2. Solve $2x^2-4x-3=0$ by the formula.
   - Step 1: $a=2$, $b=-4$, $c=-3$; $D=(-4)^2-4(2)(-3)=16+24=40$.
   - Step 2: $x=\dfrac{4\pm\sqrt{40}}{4}=\dfrac{4\pm2\sqrt{10}}{4}=\dfrac{2\pm\sqrt{10}}{2}$.
   - **Answer:** $x=\dfrac{2+\sqrt{10}}{2}$ or $x=\dfrac{2-\sqrt{10}}{2}$ (approx. $2.58$ and $-0.58$). Check sum of roots: $\frac{2+\sqrt{10}}2+\frac{2-\sqrt{10}}2=2=-\frac{b}{a}=\frac42$. ✓
3. Describe the roots of $x^2+2x+5=0$ without solving.
   - Step 1: $D=2^2-4(1)(5)=4-20=-16$.
   - Step 2: $D<0$, so there are no real roots; the graph never meets the x-axis.
   - **Answer:** No real roots. Check by completing the square: $(x+1)^2=-4$, impossible for real $x$. ✓

```svg-spec
Figure: Three parabolas showing discriminant cases (symbolic, no faces).
- Panel 1: parabola crossing x-axis twice, label "D > 0: two real roots".
- Panel 2: parabola touching x-axis once, label "D = 0: equal roots".
- Panel 3: parabola entirely above x-axis, label "D < 0: no real roots".
- Colours: dark blue curves, orange axis-contact points.
```

**Safe Practical Task:** For $x^2-6x+9=0$, $x^2-6x+8=0$ and $x^2-6x+10=0$, compute $D$ each time and predict the roots before solving. ($D=0$: root 3 twice; $D=4$: roots 2 and 4; $D=-4$: no real roots.)

**⚠ Common Mistakes**
- Forgetting the $\pm$ sign and losing one root.
- Using $b$ instead of $-b$ in the formula, or dividing only part of the numerator by $2a$.
- Sign errors in $D$ when $c$ is negative: $-4ac$ becomes positive.

**Try Yourself:** Find the discriminant of $x^2-4x+4=0$ and state the roots.
**Answer:** $D=16-16=0$; equal roots $x=2$ (twice). Check: $(x-2)^2=0$. ✓

---

## Lesson 5: Sum and Product of Roots; Forming an Equation

**Objective:** To connect the roots of a quadratic with its coefficients and build an equation from given roots.

**Key Words:** sum of roots = মূলদ্বয়ের যোগফল; product of roots = মূলদ্বয়ের গুণফল; coefficient = সহগ; form an equation = সমীকরণ গঠন করা; verify = যাচাই করা।

**Detailed Explanation**

If $\alpha$ and $\beta$ are the roots of $ax^2+bx+c=0$, then expanding $a(x-\alpha)(x-\beta)=ax^2-a(\alpha+\beta)x+a\alpha\beta$ and comparing coefficients gives $\alpha+\beta=-\frac{b}{a}$ and $\alpha\beta=\frac{c}{a}$. These relations let us check answers quickly, find a missing root, or build an equation whose roots are given: $x^2-(\text{sum})x+(\text{product})=0$.

| Equation | Sum of roots $-\frac{b}{a}$ | Product of roots $\frac{c}{a}$ |
|---|---|---|
| $x^2-5x+6=0$ | $5$ ($2+3$) | $6$ ($2\times3$) |
| $2x^2-8x+6=0$ | $4$ ($1+3$) | $3$ ($1\times3$) |
| $x^2+3x-10=0$ | $-3$ ($2+(-5)$) | $-10$ ($2\times(-5)$) |

**বাংলা সহায়তা:** মূল দুটির যোগফল $=-b/a$ এবং গুণফল $=c/a$। এই দুটি সম্পর্ক দিয়ে উত্তর যাচাই করা, হারানো মূল বের করা, এমনকি মূল দেওয়া থাকলে সমীকরণ বানানো — সবই সহজ হয়।

> **Definition/Formula Box**
> - For $ax^2+bx+c=0$ with roots $\alpha,\beta$: $\alpha+\beta=-\dfrac{b}{a}$, $\alpha\beta=\dfrac{c}{a}$.
> - Equation with given roots: $x^2-(\alpha+\beta)x+\alpha\beta=0$.

**Worked Examples**

1. Form the quadratic equation whose roots are 3 and $-5$.
   - Step 1: Sum $=3+(-5)=-2$; product $=3\times(-5)=-15$.
   - Step 2: $x^2-(\text{sum})x+\text{product}=x^2-(-2)x-15=x^2+2x-15=0$.
   - **Answer:** $x^2+2x-15=0$. Check: $(x-3)(x+5)=x^2+2x-15$. ✓
2. Find the sum and product of the roots of $2x^2-8x+6=0$, then the roots.
   - Step 1: Sum $=-\frac{-8}{2}=4$; product $=\frac62=3$.
   - Step 2: Two numbers with sum 4 and product 3 are 1 and 3.
   - **Answer:** Sum 4, product 3; roots $x=1$ and $x=3$. Check: $2-8+6=0$; $18-24+6=0$. ✓
3. One root of $x^2-7x+10=0$ is 2. Find the other root.
   - Step 1: Product of roots $=\frac{10}{1}=10$, so $2\times\beta=10\Rightarrow\beta=5$.
   - Step 2: Confirm with the sum: $2+5=7=-\frac{-7}{1}$. ✓
   - **Answer:** The other root is 5. Check: $25-35+10=0$. ✓

```svg-spec
Figure: Coefficient-to-root map (symbolic, no faces).
- Box on left: "ax^2 + bx + c = 0" with a, b, c highlighted in orange.
- Two arrows to boxes on the right: "sum of roots = −b/a" and "product of roots = c/a".
- Small example under: "x^2 − 5x + 6: sum 5, product 6, roots 2 and 3".
- Colours: dark blue boxes, orange highlights.
```

**Safe Practical Task:** Choose two roots of your own, form the equation, swap with a partner, and let your partner recover the roots using sum and product.

**⚠ Common Mistakes**
- Writing the sum as $\frac{b}{a}$ without the minus sign.
- Forgetting to divide by $a$ when $a\neq1$.
- Building $x^2+(\text{sum})x+\text{product}=0$ with the wrong sign on the middle term.

**Try Yourself:** State the sum and product of the roots of $x^2+3x-10=0$.
**Answer:** Sum $=-3$, product $=-10$ (roots 2 and $-5$).

---

## Lesson 6: Equations Reducible to Quadratic Form and Applications

**Objective:** To solve fractional and exponential equations that reduce to linear or quadratic form, with domain checks.

**Key Words:** reducible = রূপান্তরযোগ্য; substitution = প্রতিস্থাপন; denominator = হর; domain = সংজ্ঞার ক্ষেত্র; consecutive integers = ক্রমিক পূর্ণসংখ্যা।

**Detailed Explanation**

Some equations are quadratics in disguise. Substituting $y=2^x$ turns $2^{2x}-5\cdot2^x+4=0$ into $y^2-5y+4=0$. Fractional equations are cleared by multiplying by the denominators — but any value that makes a denominator zero is forbidden and must be rejected if it appears. Word problems about products of consecutive integers or areas also lead to quadratics, where the story decides which root to keep.

| Type | First move | Watch out for |
|---|---|---|
| $\dfrac{x+2}{x-1}=3$ | multiply both sides by $(x-1)$ | $x\neq1$ |
| $2^{2x}-5\cdot2^x+4=0$ | let $y=2^x$ (note $2^{2x}=y^2$) | $y>0$ always |
| Product of consecutive integers | $x(x+1)=\text{product}$ | sign chosen by the story |
| Area problems | length $\times$ width $=$ area | lengths must be positive |

**বাংলা সহায়তা:** কিছু সমীকরণ ছদ্মবেশে দ্বিঘাত থাকে — প্রতিস্থাপন করলেই ধরা পড়ে। ভগ্নাংশ থাকলে হর দিয়ে গুণ করে সরাতে হয়, কিন্তু হর শূন্য করে এমন মান কখনোই গ্রহণযোগ্য নয়।

> **Definition/Formula Box**
> - Substitute to reveal the quadratic, solve, then substitute back.
> - Clear denominators, but exclude values that make any denominator zero.
> - In word problems, keep only roots that fit the story (e.g. positive lengths).

**Worked Examples**

1. Solve $\dfrac{x+2}{x-1}=3$ ($x\neq1$).
   - Step 1: Multiply both sides by $(x-1)$: $x+2=3(x-1)=3x-3$.
   - Step 2: $2+3=3x-x\Rightarrow5=2x\Rightarrow x=2.5$.
   - **Answer:** $x=2.5$. Check: $\frac{2.5+2}{2.5-1}=\frac{4.5}{1.5}=3$. ✓
2. Solve $2^{2x}-5\cdot2^x+4=0$.
   - Step 1: Let $y=2^x$; then $y^2-5y+4=0\Rightarrow(y-1)(y-4)=0$, so $y=1$ or $y=4$.
   - Step 2: $2^x=1\Rightarrow x=0$; $2^x=4\Rightarrow x=2$.
   - **Answer:** $x=0$ or $x=2$. Check $x=2$: $16-20+4=0$. ✓ Check $x=0$: $1-5+4=0$. ✓
3. (কাল্পনিক practice) The product of two consecutive positive integers is 72. Find them.
   - Step 1: Let the integers be $x$ and $x+1$: $x(x+1)=72\Rightarrow x^2+x-72=0\Rightarrow(x+9)(x-8)=0$.
   - Step 2: $x=8$ or $x=-9$; the integers are positive, so keep $x=8$.
   - **Answer:** 8 and 9. Check: $8\times9=72$. ✓

```svg-spec
Figure: Substitution flow diagram (symbolic, no faces).
- Three boxes with arrows: "2^(2x) − 5·2^x + 4 = 0" → "let y = 2^x: y^2 − 5y + 4 = 0" → "y = 1 or 4, so x = 0 or 2".
- Orange warning tag under the last box: "check each root in the original equation".
- Colours: dark blue boxes, orange arrows and tag.
```

**Safe Practical Task:** (কাল্পনিক practice) A rectangular card has width $x$ cm and length $(x+3)$ cm, with area 40 cm². Form and solve the equation. ($x^2+3x-40=0\Rightarrow x=5$; card is 5 cm by 8 cm. Check: $5\times8=40$. ✓)

**⚠ Common Mistakes**
- Forgetting to substitute back after solving for $y$.
- Accepting a root that makes a denominator zero.
- Keeping a negative length or negative count from a word problem.

**Try Yourself:** Solve $3^{2x}-4\cdot3^x+3=0$ by letting $y=3^x$.
**Answer:** $y^2-4y+3=0\Rightarrow y=1$ or $y=3$, so $x=0$ or $x=1$. Check $x=1$: $9-12+3=0$. ✓

---

### Chapter Summary
- **Revision:** A linear equation has one solution, found by inverse operations. A quadratic $ax^2+bx+c=0$ usually has two roots, found by factorisation, completing the square, or the formula $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$. The discriminant $D=b^2-4ac$ predicts the roots: $D>0$ two distinct real, $D=0$ equal, $D<0$ none real. Sum of roots $=-\frac{b}{a}$, product $=\frac{c}{a}$. Word, fractional and exponential problems reduce to these forms; always check roots in the original problem.
- **Terminology:** variable = চলক; coefficient = সহগ; linear equation = একঘাত সমীকরণ; quadratic equation = দ্বিঘাত সমীকরণ; root = মূল; factorise = উৎপাদকে বিশ্লেষণ; discriminant = নিশ্চায়ক; perimeter = পরিসীমা; denominator = হর; substitution = প্রতিস্থাপন।
- **Exam Strategy:** Write the equation in standard form first and note $a,b,c$ with their signs. Try factorisation for a few seconds; if it resists, use the formula without hesitation. Show the discriminant line — it earns marks and warns you what to expect. In word problems, define $x$, and finish with a sentence answering the question. Verify by substitution or by sum/product of roots.

### Practice Exercises
1. Solve $4x-3=17$. **Answer:** $x=5$.
2. Solve $\frac{x}{2}+\frac{x}{5}=14$. **Answer:** Multiply by 10: $5x+2x=140$, so $x=20$.
3. (কাল্পনিক practice) A number increased by 9 equals three times the number decreased by 5. Find the number. **Answer:** $x+9=3x-15\Rightarrow x=12$.
4. Solve $x^2+7x+12=0$. **Answer:** $(x+3)(x+4)=0$, so $x=-3$ or $x=-4$.
5. Solve $3x^2-12x=0$. **Answer:** $3x(x-4)=0$, so $x=0$ or $x=4$.
6. Solve $x^2-6x+4=0$ by the formula. **Answer:** $x=\frac{6\pm\sqrt{36-16}}2=3\pm\sqrt5$.
7. Find $D$ for $2x^2+3x-2=0$ and describe the roots. **Answer:** $D=9+16=25>0$; two distinct real roots ($\frac12$ and $-2$).
8. Form the equation with roots $-2$ and $6$. **Answer:** Sum 4, product $-12$: $x^2-4x-12=0$.
9. One root of $x^2-9x+18=0$ is 3; find the other. **Answer:** Product 18, so other root $=6$ (sum $3+6=9$ ✓).
10. Solve $\frac{2x}{x+3}=1$ ($x\neq-3$). **Answer:** $2x=x+3$, so $x=3$. Check: $\frac6{6}=1$. ✓

### MCQ
1. The solution of $2x+5=13$ is— a) 9 b) 4 c) 6 d) 3
   **Answer: b)** $2x=8$, so $x=4$.
2. The solution of $\frac{x}{4}=7$ is— a) 28 b) $\frac74$ c) 11 d) 3
   **Answer: a)** Multiply both sides by 4: $x=28$.
3. Which is a quadratic equation? a) $2x+3=0$ b) $\frac1x=5$ c) $x^2-4x+1=0$ d) $\sqrt{x}=3$
   **Answer: c)** It has $x^2$ as the highest power and is in polynomial form.
4. The roots of $x^2-16=0$ are— a) 4 only b) 8 and $-8$ c) 16 and $-16$ d) 4 and $-4$
   **Answer: d)** $x^2=16\Rightarrow x=\pm4$.
5. The roots of $x^2-7x+12=0$ are— a) 3 and 4 b) $-3$ and $-4$ c) 2 and 6 d) 1 and 12
   **Answer: a)** $(x-3)(x-4)=0$; sum 7, product 12.
6. For $x^2+4x+4=0$, the discriminant is— a) 16 b) 0 c) $-16$ d) 8
   **Answer: b)** $D=16-16=0$; equal roots.
7. If $D<0$ for a quadratic equation, its roots are— a) equal b) two distinct real c) not real d) both zero
   **Answer: c)** A negative discriminant gives no real roots.
8. The sum of the roots of $x^2-9x+20=0$ is— a) $-9$ b) 20 c) $-20$ d) 9
   **Answer: d)** Sum $=-\frac{b}{a}=9$ (roots 4 and 5).
9. The product of the roots of $2x^2-6x+4=0$ is— a) 2 b) 4 c) 3 d) $-3$
   **Answer: a)** Product $=\frac{c}{a}=\frac42=2$ (roots 1 and 2).
10. The equation with roots 2 and $-3$ is— a) $x^2-x-6=0$ b) $x^2+x-6=0$ c) $x^2+x+6=0$ d) $x^2-5x+6=0$
    **Answer: b)** Sum $-1$, product $-6$: $x^2-(-1)x-6=x^2+x-6=0$.
11. Solving $x(x-5)=0$ gives— a) $x=5$ only b) $x=0$ only c) $x=0$ or $x=5$ d) no solution
    **Answer: c)** Zero-product rule: each factor may be zero.
12. In $ax^2+bx+c=0$, the quadratic formula is $x=$— a) $\frac{b\pm\sqrt{b^2-4ac}}{2a}$ b) $\frac{-b\pm\sqrt{b^2+4ac}}{2a}$ c) $\frac{-b\pm\sqrt{4ac-b^2}}{2a}$ d) $\frac{-b\pm\sqrt{b^2-4ac}}{2a}$
    **Answer: d)** Note the $-b$ and $b^2-4ac$ under the root.
13. (কাল্পনিক practice) Two consecutive integers add up to 27. The smaller is— a) 13 b) 12 c) 14 d) 15
    **Answer: a)** $x+(x+1)=27\Rightarrow x=13$ (integers 13 and 14).
14. The roots of $x^2+2x-8=0$ are— a) 2 and $-4$ b) $-2$ and 4 c) 8 and $-1$ d) $-8$ and 1
    **Answer: b)** $(x+4)(x-2)=0$, so $x=-4$ or $x=2$.
15. If one root of $x^2-11x+30=0$ is 5, the other root is— a) 11 b) 30 c) 6 d) $-6$
    **Answer: c)** Product of roots is 30, so the other root is $30\div5=6$.

### Short Questions
1. Solve $7-2x=1$. **Answer:** $2x=6$, so $x=3$.
2. Why must $a\neq0$ in $ax^2+bx+c=0$? **Answer:** If $a=0$ the $x^2$ term vanishes and the equation is linear, not quadratic.
3. State the zero-product rule. **Answer:** If a product equals zero, at least one of its factors equals zero.
4. Find $D$ for $x^2+5x+6=0$. **Answer:** $D=25-24=1>0$; two distinct real roots ($-2$, $-3$).
5. Complete the square: $x^2+8x+\_\_=(x+\_\_)^2$. **Answer:** $x^2+8x+16=(x+4)^2$.
6. If the roots are $\alpha,\beta$ with $\alpha+\beta=6$ and $\alpha\beta=8$, write the equation. **Answer:** $x^2-6x+8=0$ (roots 2 and 4).
7. Solve $2^{x}=32$ and state the method. **Answer:** Equal bases: $2^x=2^5$, so $x=5$.
8. A quadratic has $D=0$ and one root is $-3$. Write the equation in standard form. **Answer:** $(x+3)^2=0$, i.e. $x^2+6x+9=0$.

### Creative Questions

**Creative Question 1**
Stimulus (কাল্পনিক practice): A rectangular garden is 4 m longer than it is wide, and its area is 96 m².
a) If the width is $x$ metres, write the length in terms of $x$. **Answer:** Length $=(x+4)$ m.
b) Form an equation for the area. **Answer:** $x(x+4)=96$, i.e. $x^2+4x-96=0$.
c) Solve the equation and find the dimensions. **Answer:** $(x+12)(x-8)=0$, so $x=8$ or $x=-12$; width cannot be negative, so width $=8$ m and length $=12$ m. Check: $8\times12=96$. ✓
d) Fencing costs Tk 150 per metre. Find the cost of fencing the whole garden. **Answer:** Perimeter $=2(8+12)=40$ m; cost $=40\times150=6{,}000$ taka.

**Creative Question 2**
Stimulus: Consider the equation $x^2-10x+21=0$ with roots $\alpha$ and $\beta$.
a) Write down $\alpha+\beta$ and $\alpha\beta$ without solving. **Answer:** Sum $=10$; product $=21$.
b) Find the roots by factorisation. **Answer:** $(x-3)(x-7)=0$, so the roots are 3 and 7. Check: $3+7=10$, $3\times7=21$. ✓
c) Form a new equation whose roots are $\alpha+1$ and $\beta+1$. **Answer:** New roots 4 and 8; sum 12, product 32; equation $x^2-12x+32=0$. Check: $(x-4)(x-8)=x^2-12x+32$. ✓
d) For what value of $k$ does $x^2-10x+k=0$ have equal roots? Justify with the discriminant. **Answer:** $D=100-4k=0\Rightarrow k=25$; the equal root is $x=5$, since $(x-5)^2=x^2-10x+25$.

**Creative Question 3**
Stimulus (কাল্পনিক practice): The sum of a positive number and its reciprocal is $\frac{13}{6}$.
a) Let the number be $x$. Write the equation. **Answer:** $x+\frac1x=\frac{13}{6}$ ($x\neq0$).
b) Show that the equation reduces to $6x^2-13x+6=0$. **Answer:** Multiply by $6x$: $6x^2+6=13x$, so $6x^2-13x+6=0$.
c) Solve the equation. **Answer:** $6x^2-9x-4x+6=3x(2x-3)-2(2x-3)=(3x-2)(2x-3)=0$, so $x=\frac23$ or $x=\frac32$. Check: $\frac32+\frac23=\frac96+\frac46=\frac{13}6$. ✓
d) Explain why both answers are acceptable, and state the relationship between them. **Answer:** Both are positive, so both fit the story; they are reciprocals of each other, which is expected because swapping $x$ with $\frac1x$ leaves the equation unchanged.
