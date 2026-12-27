# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 5: Equation

### Editorial Note
আসসালামু আলাইকুম। This chapter is original writing prepared for Megamind Educare learners; it is not copied or translated from any textbook. It is written in English with Bangla support to help English Version students understand difficult terms. Status: qc (quality-checked internally), not verified against a printed edition. Printed pages are unverified, so page numbers are not cited. We respect all religions, treat every learner with equal dignity, and allow no bullying, mockery, or discrimination in examples, activities, or classroom discussion.

### Chapter Introduction
An equation is a statement that two expressions are equal. In this chapter we mainly study quadratic equations, which contain a squared term, and learn how their solutions, called roots, behave. We examine the discriminant to predict the nature of roots, use the sum and product of roots, form a quadratic equation from given roots, solve simultaneous linear and quadratic equations, reduce other equations to quadratic form, solve basic exponential and logarithmic equations, and apply equations to word problems.

> Bangla support: সমীকরণ মানে দুটি রাশি সমান — এই বক্তব্য। দ্বিঘাত সমীকরণে $x^2$ পদ থাকে, আর তার সমাধানকে মূল (root) বলে।

### Learning Outcomes
1. Identify and write a quadratic equation in standard form $ax^2+bx+c=0$, $a\ne0$.
2. Solve quadratic equations by factorisation, completing the square, and the quadratic formula.
3. Use the discriminant $D=b^2-4ac$ to determine the nature of roots.
4. Find the sum and product of roots and form a quadratic equation from given roots.
5. Solve simultaneous equations where one is linear and the other is quadratic.
6. Solve equations reducible to quadratic form by substitution.
7. Solve basic exponential and logarithmic equations using laws of indices and logarithms.
8. Model and solve word problems, rejecting roots that do not fit the context.

### Lesson 1: Quadratic Equations and Their Solutions
**Objective:** Recognise a quadratic equation and solve it by factorisation and by formula.

**Key Words**
- Quadratic — দ্বিঘাত — containing a squared term as the highest power.
- Root — মূল — a value of the variable that satisfies the equation.
- Coefficient — সহগ — the number multiplying a variable term.
- Factorise — উৎপাদকে বিশ্লেষণ — write as a product of factors.
- Standard form — প্রমাণ আকার — $ax^2+bx+c=0$ with $a\ne0$.

**Explanation**
A quadratic equation in one variable $x$ has the form $ax^2+bx+c=0$, where $a,b,c$ are real numbers and $a\ne0$. If $a=0$ it becomes linear. A quadratic equation has at most two roots. Factorisation works when the expression splits neatly: if $(x-p)(x-q)=0$, then $x=p$ or $x=q$, because a product is zero only when at least one factor is zero. When factorisation is difficult, use the quadratic formula $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$, obtained by completing the square. Always substitute roots back to check.

| Method | When to use | Main step |
|---|---|---|
| Factorisation | Factors are integers | Split middle term |
| Completing the square | Deriving formula / vertex | Make $(x+k)^2$ |
| Quadratic formula | Any quadratic | Substitute $a,b,c$ |
| Graphical | Approximate roots | $x$-intercepts of parabola |

> Bangla support: $a\ne0$ না হলে দ্বিঘাত হবে না। উৎপাদক শূন্য হলে প্রতিটি উৎপাদক আলাদাভাবে শূন্য ধরে মূল পাওয়া যায়।

> **Formula Box:** $ax^2+bx+c=0\;(a\ne0)\Rightarrow x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$.

**Worked Examples**

1. Solve $x^2-7x+12=0$. Fictional practice.
   - Step 1: Find two numbers with product $12$ and sum $-7$: $-3$ and $-4$.
   - Step 2: $(x-3)(x-4)=0$.
   - Step 3: $x-3=0$ or $x-4=0$.
   - **Answer:** $x=3$ or $x=4$.

2. Solve $2x^2+5x-3=0$. Fictional practice.
   - Step 1: $a=2,\ b=5,\ c=-3$; $D=25-4(2)(-3)=25+24=49$.
   - Step 2: $x=\dfrac{-5\pm7}{4}$.
   - Step 3: $x=\dfrac{2}{4}=\dfrac12$ or $x=\dfrac{-12}{4}=-3$.
   - **Answer:** $x=\frac12$ or $x=-3$.

3. Solve $x^2+6x+5=0$ by completing the square. Fictional practice.
   - Step 1: $x^2+6x=-5$; add $9$ both sides: $(x+3)^2=4$.
   - Step 2: $x+3=\pm2$.
   - Step 3: $x=-1$ or $x=-5$.
   - **Answer:** $x=-1$ or $x=-5$.

**svg-spec:** Parabola $y=x^2-7x+12$ on labelled axes, marking $x$-intercepts at $3$ and $4$, symbolic graph only, no person.

**Safe Practical Activity:** On graph paper, plot $y=x^2-4x+3$ for $x=0$ to $4$ and read the $x$-intercepts; compare with factorisation.

**⚠ Common Mistakes**
- Forgetting $a\ne0$, or dividing both sides by $x$ and losing the root $x=0$.
- Sign errors when moving terms to standard form.
- Writing only one root when $\pm$ gives two.

**Try Yourself** Solve $x^2-5x+6=0$.
**Answer:** $(x-2)(x-3)=0$, so $x=2$ or $x=3$.

### Lesson 2: Discriminant and Nature of Roots
**Objective:** Use $D=b^2-4ac$ to predict whether roots are real, equal, or non-real.

**Key Words**
- Discriminant — নিরূপক — $D=b^2-4ac$, decides nature of roots.
- Real root — বাস্তব মূল — root that is a real number.
- Equal roots — সমান মূল — both roots identical.
- Irrational — অমূলদ — cannot be written as a simple fraction.
- Rational — মূলদ — can be written as $p/q$, $q\ne0$.

**Explanation**
In the quadratic formula, the part under the square root is the discriminant $D=b^2-4ac$. If $D>0$, there are two distinct real roots; if $D$ is also a perfect square (with rational coefficients), roots are rational, otherwise irrational. If $D=0$, the two roots are real and equal, each $-\dfrac{b}{2a}$, and the parabola touches the $x$-axis at one point. If $D<0$, there are no real roots; the parabola does not meet the $x$-axis. This test lets us answer questions about roots without solving fully, and to find conditions on a parameter.

| Sign of $D$ | Nature of roots | Graph of $y=ax^2+bx+c$ |
|---|---|---|
| $D>0$ | Two distinct real roots | Crosses $x$-axis twice |
| $D=0$ | Two equal real roots | Touches $x$-axis once |
| $D<0$ | No real roots | Does not meet $x$-axis |

> Bangla support: নিরূপক ধনাত্মক হলে দুটি ভিন্ন বাস্তব মূল, শূন্য হলে সমান মূল, ঋণাত্মক হলে বাস্তব মূল নেই।

> **Definition Box:** Discriminant $D=b^2-4ac$ of $ax^2+bx+c=0$ determines the nature of its roots.

**Worked Examples**

1. Find the nature of roots of $x^2-4x+4=0$. Fictional practice.
   - Step 1: $D=(-4)^2-4(1)(4)=16-16=0$.
   - Step 2: $D=0$ means equal roots.
   - Step 3: Root $=\dfrac{4}{2}=2$ (twice).
   - **Answer:** Two equal real roots, $x=2,2$.

2. Find the nature of roots of $2x^2+3x+5=0$. Fictional practice.
   - Step 1: $D=9-4(2)(5)=9-40=-31$.
   - Step 2: $D<0$.
   - **Answer:** No real roots.

3. For which $k$ does $x^2+kx+9=0$ have equal roots? Fictional practice.
   - Step 1: Equal roots $\Rightarrow D=0$: $k^2-36=0$.
   - Step 2: $k^2=36$.
   - **Answer:** $k=6$ or $k=-6$.

**svg-spec:** Three small parabolas side by side: crossing, touching, and above the $x$-axis, labelled $D>0$, $D=0$, $D<0$, symbolic only, no person.

**Safe Practical Activity:** Choose three quadratics, compute $D$ first, predict roots, then solve to verify your prediction.

**⚠ Common Mistakes**
- Using $D=b^2+4ac$ with wrong sign.
- Claiming equal roots when $D>0$.
- Forgetting both positive and negative values of a parameter.

**Try Yourself** Find $D$ for $3x^2-2x-1=0$ and state nature of roots.
**Answer:** $D=4+12=16>0$, two distinct real (rational) roots.

### Lesson 3: Sum and Product of Roots; Forming an Equation
**Objective:** Relate roots to coefficients and build a quadratic equation from given roots.

**Key Words**
- Sum of roots — মূলদ্বয়ের যোগফল — $\alpha+\beta=-b/a$.
- Product of roots — মূলদ্বয়ের গুণফল — $\alpha\beta=c/a$.
- Form equation — সমীকরণ গঠন — build equation from roots.
- Symmetric — প্রতিসম — unchanged when roots swap.
- Expression — রাশি — combination of symbols and numbers.

**Explanation**
If $\alpha$ and $\beta$ are roots of $ax^2+bx+c=0$, then $ax^2+bx+c=a(x-\alpha)(x-\beta)=a[x^2-(\alpha+\beta)x+\alpha\beta]$. Comparing coefficients gives $\alpha+\beta=-\dfrac{b}{a}$ and $\alpha\beta=\dfrac{c}{a}$. Conversely, an equation with roots $\alpha,\beta$ is $x^2-(\alpha+\beta)x+\alpha\beta=0$. These relations help evaluate symmetric expressions such as $\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta$ and $\dfrac1\alpha+\dfrac1\beta=\dfrac{\alpha+\beta}{\alpha\beta}$ without finding each root.

| Quantity | Formula | Note |
|---|---|---|
| $\alpha+\beta$ | $-b/a$ | Sign is negative |
| $\alpha\beta$ | $c/a$ | Constant over leading coefficient |
| $\alpha^2+\beta^2$ | $(\alpha+\beta)^2-2\alpha\beta$ | Symmetric |
| Equation from roots | $x^2-Sx+P=0$ | $S$ sum, $P$ product |

> Bangla support: যোগফল $=-b/a$, গুণফল $=c/a$। মূল জানা থাকলে সমীকরণ $x^2-(\text{যোগফল})x+(\text{গুণফল})=0$।

> **Formula Box:** $\alpha+\beta=-\dfrac{b}{a},\quad \alpha\beta=\dfrac{c}{a},\quad x^2-(\alpha+\beta)x+\alpha\beta=0$.

**Worked Examples**

1. For $2x^2-8x+6=0$, find sum and product of roots. Fictional practice.
   - Step 1: $a=2,b=-8,c=6$.
   - Step 2: Sum $=-(-8)/2=4$; product $=6/2=3$.
   - **Answer:** Sum $4$, product $3$ (roots are $1$ and $3$).

2. Form an equation with roots $5$ and $-2$. Fictional practice.
   - Step 1: Sum $=3$, product $=-10$.
   - Step 2: $x^2-3x-10=0$.
   - **Answer:** $x^2-3x-10=0$.

3. If $\alpha,\beta$ are roots of $x^2-6x+4=0$, find $\alpha^2+\beta^2$. Fictional practice.
   - Step 1: $\alpha+\beta=6$, $\alpha\beta=4$.
   - Step 2: $\alpha^2+\beta^2=36-2(4)=28$.
   - **Answer:** $28$.

**svg-spec:** Balance diagram showing $\alpha+\beta=-b/a$ and $\alpha\beta=c/a$ as two labelled boxes linked to $ax^2+bx+c=0$, symbolic only, no person.

**Safe Practical Activity:** Pick two numbers, form their equation, swap with a partner, and recover the numbers from sum and product.

**⚠ Common Mistakes**
- Dropping the negative sign in $-b/a$.
- Writing $x^2+Sx+P=0$ instead of $x^2-Sx+P=0$.
- Using $c$ alone instead of $c/a$ when $a\ne1$.

**Try Yourself** Form an equation with roots $3$ and $7$.
**Answer:** Sum $10$, product $21$, so $x^2-10x+21=0$.

### Lesson 4: Simultaneous Linear and Quadratic Equations
**Objective:** Solve a pair where one equation is linear and the other quadratic, by substitution.

**Key Words**
- Simultaneous — সহসমীকরণ — equations true at the same time.
- Substitution — প্রতিস্থাপন — replace a variable by an expression.
- Intersection — ছেদবিন্দু — point common to both graphs.
- Pair of solutions — সমাধান জোড় — matching $(x,y)$ values.
- Linear — রৈখিক — highest power one.

**Explanation**
To solve a linear equation together with a quadratic equation, first make one variable the subject of the linear equation, then substitute into the quadratic. This produces a quadratic in one variable, giving up to two values; substitute each back into the linear equation to get matching pairs. Geometrically, a straight line can meet a parabola or circle in two points, touch it in one point, or miss it entirely. Always keep $x$ and $y$ values paired correctly and check both original equations.

| Step | Action | Purpose |
|---|---|---|
| 1 | Rearrange linear equation | Isolate $y$ or $x$ |
| 2 | Substitute into quadratic | One variable only |
| 3 | Solve quadratic | Up to two values |
| 4 | Back-substitute | Matching pairs |
| 5 | Check | Both equations satisfied |

> Bangla support: রৈখিক সমীকরণ থেকে $y$-এর মান বের করে দ্বিঘাত সমীকরণে বসালে একটি চলকের সমীকরণ পাওয়া যায়।

> **Definition Box:** A solution of simultaneous equations is a pair $(x,y)$ satisfying every equation at once.

**Worked Examples**

1. Solve $y=x+1$ and $x^2+y^2=25$. Fictional practice.
   - Step 1: $x^2+(x+1)^2=25\Rightarrow2x^2+2x-24=0\Rightarrow x^2+x-12=0$.
   - Step 2: $(x+4)(x-3)=0$, so $x=3$ or $x=-4$.
   - Step 3: $y=4$ or $y=-3$ respectively.
   - **Answer:** $(3,4)$ and $(-4,-3)$.

2. Solve $x+y=7$ and $xy=12$. Fictional practice.
   - Step 1: $y=7-x$; $x(7-x)=12\Rightarrow x^2-7x+12=0$.
   - Step 2: $(x-3)(x-4)=0$, so $x=3$ or $4$.
   - Step 3: Matching $y=4$ or $3$.
   - **Answer:** $(3,4)$ and $(4,3)$.

3. Solve $y=2x$ and $y=x^2-3$. Fictional practice.
   - Step 1: $2x=x^2-3\Rightarrow x^2-2x-3=0$.
   - Step 2: $(x-3)(x+1)=0$, so $x=3$ or $-1$.
   - Step 3: $y=6$ or $-2$.
   - **Answer:** $(3,6)$ and $(-1,-2)$.

**svg-spec:** Parabola and straight line intersecting at two marked points with coordinates, symbolic graph only, no person.

**Safe Practical Activity:** Draw $y=x^2$ and $y=x+2$ on the same axes and read intersection points, then verify algebraically.

**⚠ Common Mistakes**
- Mixing pairs, e.g. writing $(3,-3)$ from separate lists.
- Expanding $(x+1)^2$ as $x^2+1$.
- Stopping after finding $x$ only.

**Try Yourself** Solve $y=x$ and $x^2+y=6$.
**Answer:** $x^2+x-6=0\Rightarrow x=2$ or $-3$; pairs $(2,2)$ and $(-3,-3)$.

### Lesson 5: Equations Reducible to Quadratic; Exponential and Log Equations
**Objective:** Use substitution to reduce equations to quadratic form and solve basic index/log equations.

**Key Words**
- Reducible — রূপান্তরযোগ্য — can be changed into a known form.
- Exponential — সূচকীয় — variable in the power.
- Logarithm — লগারিদম — inverse of exponentiation.
- Base — ভিত্তি — number being raised to a power.
- Extraneous — বহিরাগত/অগ্রহণযোগ্য — root introduced but invalid.

**Explanation**
Equations like $x^4-5x^2+4=0$ become quadratic by substituting $u=x^2$. Similarly, $2^{2x}-5\cdot2^x+4=0$ becomes quadratic with $u=2^x$, remembering $u>0$. For a simple exponential equation, make bases equal: $2^x=8=2^3\Rightarrow x=3$. For logarithms, use definition: $\log_a N=x\iff a^x=N$ ($a>0,a\ne1,N>0$), and laws $\log(MN)=\log M+\log N$. After solving, reject values making a logarithm argument zero or negative, or an exponential substitution non-positive.

| Form | Substitution / law | Condition |
|---|---|---|
| $x^4+px^2+q=0$ | $u=x^2$ | $u\ge0$ |
| $a^{2x}+pa^x+q=0$ | $u=a^x$ | $u>0$ |
| $a^x=a^k$ | Equate powers | Same base |
| $\log_a N=x$ | $a^x=N$ | $N>0$ |

> Bangla support: $u=x^2$ বা $u=2^x$ ধরলে অনেক সমীকরণ দ্বিঘাত আকারে আসে; শেষে অগ্রহণযোগ্য মান বাদ দিতে হয়।

> **Formula Box:** $\log_a N=x\iff a^x=N$; $\log(MN)=\log M+\log N$; $a^m=a^n\Rightarrow m=n\;(a>0,a\ne1)$.

**Worked Examples**

1. Solve $x^4-5x^2+4=0$. Fictional practice.
   - Step 1: Let $u=x^2$: $u^2-5u+4=0\Rightarrow(u-1)(u-4)=0$.
   - Step 2: $u=1$ or $4$, so $x^2=1$ or $x^2=4$.
   - **Answer:** $x=\pm1,\ \pm2$.

2. Solve $2^{2x}-5\cdot2^x+4=0$. Fictional practice.
   - Step 1: Let $u=2^x>0$: $u^2-5u+4=0\Rightarrow u=1$ or $4$.
   - Step 2: $2^x=1\Rightarrow x=0$; $2^x=4\Rightarrow x=2$.
   - **Answer:** $x=0$ or $x=2$.

3. Solve $\log_2(x)+\log_2(x-2)=3$. Fictional practice.
   - Step 1: $\log_2[x(x-2)]=3\Rightarrow x(x-2)=8\Rightarrow x^2-2x-8=0$.
   - Step 2: $(x-4)(x+2)=0$, so $x=4$ or $-2$.
   - Step 3: $x=-2$ makes arguments negative; reject.
   - **Answer:** $x=4$.

**svg-spec:** Flowchart: original equation → substitute $u$ → quadratic → back-substitute → reject invalid, symbolic boxes and arrows, no person.

**Safe Practical Activity:** Make cards with equations and match each to its substitution, then solve one card fully.

**⚠ Common Mistakes**
- Forgetting $\pm$ when returning from $x^2$ to $x$.
- Accepting $2^x=-1$ or a negative logarithm argument.
- Writing $\log(M+N)=\log M+\log N$, which is false.

**Try Yourself** Solve $3^x=27$.
**Answer:** $27=3^3$, so $x=3$.

### Lesson 6: Word Problems with Equations
**Objective:** Translate real situations into equations, solve, and interpret roots sensibly.

**Key Words**
- Model — মডেল — mathematical representation of a situation.
- Variable — চলক — symbol for an unknown quantity.
- Interpret — ব্যাখ্যা করা — explain result in context.
- Reject root — মূল বাতিল — discard value impossible in context.
- Consecutive — ক্রমিক — following one after another.

**Explanation**
Word problems follow a fixed routine: read carefully, define the variable with its unit, form an equation from the condition, solve it, then interpret. Lengths, ages, counts, and speeds cannot be negative, so a negative root is usually rejected, while in pure algebra both roots may stand. For area problems, length times width equals area; for number problems, let one number be $x$ and express the other in terms of $x$. Check the final answer against every condition in the question, not only the equation.

| Situation | Typical relation | Reject if |
|---|---|---|
| Rectangle area | $l\times w=A$ | Length $\le0$ |
| Two numbers | Sum/product given | Not matching type |
| Age | Present/future ages | Age $\le0$ |
| Speed/time | Distance $=$ speed $\times$ time | Time $\le0$ |

> Bangla support: প্রথমে চলক ধরো, শর্ত থেকে সমীকরণ বানাও, সমাধান করো, তারপর বাস্তব অর্থ অনুযায়ী অসম্ভব মূল বাদ দাও।

> **Definition Box:** Modelling means translating words into symbols, solving, and translating the answer back into words with units.

**Worked Examples**

1. A rectangle's length is $3$ cm more than its width; area is $40\text{ cm}^2$. Find dimensions. Fictional practice.
   - Step 1: Width $x$, length $x+3$: $x(x+3)=40\Rightarrow x^2+3x-40=0$.
   - Step 2: $(x+8)(x-5)=0$, so $x=5$ (reject $-8$).
   - Step 3: Length $=8$ cm.
   - **Answer:** Width $5$ cm, length $8$ cm.

2. The product of two consecutive positive integers is $72$. Find them. Fictional practice.
   - Step 1: $x(x+1)=72\Rightarrow x^2+x-72=0$.
   - Step 2: $(x+9)(x-8)=0$, so $x=8$ (reject $-9$).
   - **Answer:** $8$ and $9$.

3. A number squared minus five times the number equals $14$. Find positive value. Fictional practice.
   - Step 1: $x^2-5x=14\Rightarrow x^2-5x-14=0$.
   - Step 2: $(x-7)(x+2)=0$, so $x=7$ or $-2$.
   - **Answer:** Positive number is $7$.

**svg-spec:** Rectangle labelled width $x$ and length $x+3$ with area $40$, symbolic diagram only, no person.

**Safe Practical Activity:** Measure a book cover, set its area as a target, and write (not necessarily solve) an equation linking length and width.

**⚠ Common Mistakes**
- Defining $x$ without saying what it represents or its unit.
- Keeping a negative length or age as a final answer.
- Forming the equation from only part of the condition.

**Try Yourself** Two numbers sum to $10$ and product $21$; find them.
**Answer:** $x(10-x)=21\Rightarrow x^2-10x+21=0$, numbers $3$ and $7$.

### Chapter Summary
Quadratic equations $ax^2+bx+c=0$ ($a\ne0$) are solved by factorisation, completing the square, or formula. The discriminant $D=b^2-4ac$ tells the nature of roots. Sum of roots is $-b/a$ and product is $c/a$, which also lets us form equations. Simultaneous linear–quadratic pairs are solved by substitution. Substitution also reduces biquadratic and exponential equations to quadratic form, and logarithm laws solve basic log equations. In word problems, interpret and reject impossible roots.

### Revision Notes
- Standard form first; check $a\ne0$ and signs.
- $D>0$: two distinct real; $D=0$: equal; $D<0$: no real roots.
- $\alpha+\beta=-b/a$, $\alpha\beta=c/a$; equation $x^2-Sx+P=0$.
- Substitute linear into quadratic; keep $(x,y)$ pairs matched.
- $u=x^2$ or $u=a^x$; remember $u\ge0$ or $u>0$; log arguments $>0$.
- Word problems: define, model, solve, interpret, check units.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Quadratic equation | দ্বিঘাত সমীকরণ | $ax^2+bx+c=0$, $a\ne0$ |
| Root | মূল | Value satisfying equation |
| Discriminant | নিরূপক | $b^2-4ac$ |
| Coefficient | সহগ | Number multiplying a term |
| Simultaneous equations | সহসমীকরণ | Equations holding together |
| Logarithm | লগারিদম | Inverse of exponentiation |
| Substitution | প্রতিস্থাপন | Replacing by expression |
| Extraneous root | অগ্রহণযোগ্য মূল | Invalid introduced root |

### Exam Tips
- Show substitution into the formula; do not jump to roots.
- For nature-of-roots questions, compute $D$ and state the conclusion in words.
- In creative questions, part (a) often needs sum/product; reuse it in later parts.
- Reject roots with a reason, e.g. "length cannot be negative".
- Check pairs in both simultaneous equations before finishing.

### Practice Exercises
Solve or answer; answers given.
1. $x^2-9x+20=0$. **Answer:** $x=4$ or $5$.
2. $3x^2+7x+2=0$. **Answer:** $D=49-24=25$; $x=\frac{-7\pm5}{6}$, so $x=-\frac13$ or $-2$.
3. Nature of roots of $x^2+2x+5=0$. **Answer:** $D=4-20=-16<0$, no real roots.
4. Sum and product for $4x^2-12x+5=0$. **Answer:** Sum $3$, product $5/4$.
5. Form equation with roots $-3$ and $6$. **Answer:** $x^2-3x-18=0$.
6. Solve $y=x-2$, $x^2+y^2=10$. **Answer:** $x^2+(x-2)^2=10\Rightarrow x^2-2x-3=0$; $(3,1)$ and $(-1,-3)$.
7. Solve $x^4-13x^2+36=0$. **Answer:** $u=4$ or $9$; $x=\pm2,\pm3$.
8. Solve $5^x=125$. **Answer:** $x=3$.
9. Solve $\log_3 x=4$. **Answer:** $x=3^4=81$.
10. Rectangle length $2$ more than width, area $35$. Fictional practice. **Answer:** $x(x+2)=35\Rightarrow x=5$; $5$ by $7$ units.

### MCQ
Choose the correct option.

1. In $ax^2+bx+c=0$, quadratic requires:
   a) $a\ne0$  b) $a=0$  c) $b=0$  d) $c=0$
   **Answer: a** — If $a=0$ the equation is linear.

2. Roots of $x^2-6x+8=0$ are:
   a) $1,8$  b) $2,4$  c) $-2,-4$  d) $3,3$
   **Answer: b** — $(x-2)(x-4)=0$.

3. Discriminant of $x^2+4x+4=0$ is:
   a) $16$  b) $8$  c) $0$  d) $-16$
   **Answer: c** — $16-16=0$, equal roots.

4. If $D<0$, roots are:
   a) equal  b) rational  c) distinct real  d) no real roots
   **Answer: d** — Square root of a negative is not real.

5. Sum of roots of $2x^2-10x+7=0$ is:
   a) $5$  b) $-5$  c) $7/2$  d) $10$
   **Answer: a** — $-b/a=10/2=5$.

6. Product of roots of $3x^2+5x-6=0$ is:
   a) $2$  b) $-2$  c) $-5/3$  d) $6$
   **Answer: b** — $c/a=-6/3=-2$.

7. Equation with roots $2$ and $5$ is:
   a) $x^2+7x+10=0$  b) $x^2-3x+10=0$  c) $x^2-7x+10=0$  d) $x^2-7x-10=0$
   **Answer: c** — Sum $7$, product $10$.

8. $x^2=k$ with $k>0$ gives:
   a) $x=k$ only  b) no root  c) $x=0$  d) $x=\pm\sqrt{k}$
   **Answer: d** — Both signs square to $k$.

9. Solution pair of $y=x$, $x+y=6$ is:
   a) $(3,3)$  b) $(2,4)$  c) $(6,0)$  d) $(-3,-3)$
   **Answer: a** — $2x=6$, so $x=y=3$.

10. Substituting $u=x^2$ in $x^4-3x^2+2=0$ gives:
    a) $u^2+3u+2=0$  b) $u^2-3u+2=0$  c) $u-3u+2=0$  d) $u^4-3u+2=0$
    **Answer: b** — $x^4=(x^2)^2=u^2$.

11. $2^x=32$ gives $x=$:
    a) $4$  b) $6$  c) $5$  d) $16$
    **Answer: c** — $32=2^5$.

12. $\log_2 16$ equals:
    a) $8$  b) $2$  c) $16$  d) $4$
    **Answer: d** — $2^4=16$.

13. If roots are equal, then:
    a) $D=0$  b) $D>0$  c) $D<0$  d) $c=0$
    **Answer: a** — Equal roots occur when discriminant is zero.

14. $\alpha^2+\beta^2$ equals:
    a) $(\alpha+\beta)^2$  b) $(\alpha+\beta)^2-2\alpha\beta$  c) $(\alpha-\beta)^2$  d) $2\alpha\beta$
    **Answer: b** — Expand $(\alpha+\beta)^2$.

15. A negative root for a length should be:
    a) kept  b) doubled  c) rejected  d) squared
    **Answer: c** — Length cannot be negative in context.

### Short Questions
1. Why must $a\ne0$ in a quadratic equation? **Answer:** Otherwise $x^2$ term vanishes and it is linear.
2. State the quadratic formula. **Answer:** $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$.
3. When are roots rational? **Answer:** When $D\ge0$ is a perfect square with rational coefficients.
4. Find $k$ if $x^2+kx+16=0$ has equal roots. **Answer:** $k^2-64=0$, $k=\pm8$.
5. If sum of roots is $9$ and product $20$, form equation. **Answer:** $x^2-9x+20=0$.
6. Why keep $(x,y)$ pairs matched? **Answer:** Each $x$ belongs with its own $y$ from the linear equation.
7. Solve $4^x=64$. **Answer:** $64=4^3$, $x=3$.
8. Why reject $x=-2$ in $\log_2 x$ equations? **Answer:** Logarithm argument must be positive.

### Creative Questions

**Creative Question 1**
Stimulus: A fictional rectangular garden has length $4$ m more than its width and area $96\text{ m}^2$.
a) Let width be $x$; write length and area equation. **Answer:** Length $x+4$; $x(x+4)=96$.
b) Solve the equation. **Answer:** $x^2+4x-96=0\Rightarrow(x+12)(x-8)=0$, $x=8$ or $-12$.
c) State dimensions with reason. **Answer:** Reject $-12$; width $8$ m, length $12$ m.
d) If perimeter is required, find it and verify area. **Answer:** Perimeter $2(8+12)=40$ m; area $8\times12=96\text{ m}^2$, verified.

**Creative Question 2**
Stimulus: $\alpha,\beta$ are roots of $x^2-8x+12=0$ (fictional practice).
a) Find $\alpha+\beta$ and $\alpha\beta$. **Answer:** Sum $8$, product $12$.
b) Find the roots. **Answer:** $(x-2)(x-6)=0$; $2$ and $6$.
c) Find $\alpha^2+\beta^2$. **Answer:** $64-24=40$ (check $4+36=40$).
d) Form an equation with roots $\alpha+1,\beta+1$. **Answer:** Roots $3,7$; sum $10$, product $21$; $x^2-10x+21=0$.

**Creative Question 3**
Stimulus: A line $y=x+2$ meets circle $x^2+y^2=20$ (fictional practice).
a) Substitute to get a quadratic in $x$. **Answer:** $x^2+(x+2)^2=20\Rightarrow2x^2+4x-16=0\Rightarrow x^2+2x-8=0$.
b) Solve for $x$. **Answer:** $(x+4)(x-2)=0$; $x=2$ or $-4$.
c) Find matching $y$ values. **Answer:** $y=4$ or $-2$; pairs $(2,4)$, $(-4,-2)$.
d) Verify both pairs in the circle. **Answer:** $4+16=20$ and $16+4=20$; both satisfy, so line cuts circle at two points.
