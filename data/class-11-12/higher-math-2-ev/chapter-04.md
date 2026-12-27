# Class 11-12 Higher Mathematics Second Paper (English Version) — Chapter 4: Polynomials and Polynomial Equations

## Editorial Note

আসসালামু আলাইকুম। This chapter is an original English explanation with Bengali support, written for learning and revision. It is not a copy or translation of any textbook. All worked examples, practice questions and numbers are fictional practice material created for this chapter. The author, edition and page numbers of any source book are unverified here, so no such claim is made.

## Introduction

Polynomials are among the most useful expressions in mathematics. They model motion, cost, area and many natural patterns, and their equations can often be solved by factoring. This chapter studies polynomial division, the remainder and factor theorems, synthetic division, the nature of roots, relations between roots and coefficients, and how to build new equations whose roots are transformed from old ones, including reciprocal equations.

বাংলা সহায়তা: বহুপদী ও তার সমীকরণের মূলের মধ্যে সম্পর্ক বুঝলে অনেক সমস্যা দ্রুত ও নির্ভুলভাবে সমাধান করা যায়।

## Learning Outcomes

By the end of this chapter, learners will be able to:

- Identify degree, coefficients, leading coefficient and constant term of a polynomial.
- Divide polynomials and state quotient and remainder correctly.
- Apply the remainder theorem to find remainders without long division.
- Apply the factor theorem to test factors and find roots.
- Use synthetic division efficiently and interpret its final row.
- Determine the nature of quadratic roots using the discriminant.
- Use Vieta's relations for sum and product of roots of quadratic and cubic equations.
- Form transformed and reciprocal equations with prescribed root relations.

## Lesson 1: Polynomial Basics

**Objective:** To recognise polynomials, degree and coefficients, and evaluate them.

### Key Words

- Polynomial — বহুপদী
- Degree — ঘাত / মাত্রা
- Coefficient — সহগ
- Constant term — ধ্রুব পদ
- Leading coefficient — প্রধান সহগ

### Explanation

A polynomial in $x$ is a finite sum $a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0$ with real coefficients and non-negative integer powers. Its degree is the highest power with non-zero coefficient. A root (or zero) of $p(x)$ is a value $r$ with $p(r)=0$.

| Expression | Polynomial? | Reason / degree |
|---|---|---|
| $3x^2-5x+2$ | Yes | Degree 2 |
| $x^3+2x-7$ | Yes | Degree 3, missing $x^2$ coefficient is 0 |
| $4x^{-1}+1$ | No | Negative power |
| $\sqrt{x}+2$ | No | Fractional power $x^{1/2}$ |
| $9$ | Yes | Constant polynomial, degree 0 |
| $0$ | Yes | Zero polynomial, degree undefined |

Writing missing powers with coefficient 0 prevents division errors.

> বাংলা টিপস: কোনো ঘাত অনুপস্থিত থাকলে তার সহগ $0$ ধরে লিখে নাও; ভাগ ও সিনথেটিক ডিভিশনে ভুল কমবে।

### Definition / Formula Box

$$p(x)=a_nx^n+\cdots+a_1x+a_0,\quad a_n\ne0\Rightarrow \deg p=n$$

### Worked Examples

**Example 1.** For $p(x)=2x^3-4x+5$, state degree and coefficients.
**Answer:** Degree 3. Coefficients: $x^3:2$, $x^2:0$, $x:-4$, constant $5$.

**Example 2.** Evaluate $p(x)=x^2-3x+2$ at $x=4$.
**Answer:** $16-12+2=6$.

**Example 3.** Is $x=1$ a root of $x^3-x^2+x-1$?
**Answer:** $1-1+1-1=0$, so yes, $x=1$ is a root.

### Diagram

```svg-spec
canvas: 600x360, white background
axes with origin, curve y = x^2 - 3x + 2 (parabola)
x-intercepts marked at (1,0) and (2,0) labelled roots
vertex marked at (1.5,-0.25)
grid light grey
```

বাংলা caption: যেখানে লেখচিত্র $x$-অক্ষকে ছেদ করে, সেই $x$-মানগুলোই বহুপদীর মূল।

### Safe Practical Task

On graph paper, plot $y=x^2-4$ for $x=-3$ to $3$ and read the roots from the graph; check by substitution.

### ⚠ Common Mistakes

- Calling expressions with $\sqrt{x}$ or $1/x$ polynomials.
- Ignoring missing powers instead of using coefficient 0.
- Confusing degree with number of terms.

### Try Yourself

1. Degree of $7x^5-2x^2+1$? **Answer:** 5.
2. Evaluate $2x^2+x-3$ at $x=-1$. **Answer:** $2-1-3=-2$.

## Lesson 2: Division and the Remainder Theorem

**Objective:** To divide polynomials and find remainders quickly.

### Key Words

- Dividend — ভাজ্য
- Divisor — ভাজক
- Quotient — ভাগফল
- Remainder — ভাগশেষ
- Remainder theorem — ভাগশেষ উপপাদ্য

### Explanation

Polynomial division gives $p(x)=d(x)q(x)+r(x)$, where $\deg r<\deg d$. When dividing by $(x-a)$, the remainder is a constant. Substituting $x=a$ gives $p(a)=0\cdot q(a)+r$, so remainder $=p(a)$. This is the remainder theorem.

| Divisor | Remainder |
|---|---|
| $x-a$ | $p(a)$ |
| $x+a$ | $p(-a)$ |
| $ax-b$ | $p(b/a)$ |
| $ax+b$ | $p(-b/a)$ |

> বাংলা টিপস: $(x-a)$ দিয়ে ভাগের ভাগশেষ পেতে শুধু $p(a)$ বের করলেই হয়, লম্বা ভাগ লাগে না।

### Definition / Formula Box

$$p(x)=(x-a)q(x)+p(a)$$

### Worked Examples

**Example 1.** Find remainder when $x^3-2x+5$ is divided by $x-2$.
**Answer:** $p(2)=8-4+5=9$.

**Example 2.** Find remainder when $2x^2+3x-1$ is divided by $x+1$.
**Answer:** $p(-1)=2-3-1=-2$.

**Example 3.** Divide $x^2+5x+6$ by $x+2$.
**Answer:** $x^2+5x+6=(x+2)(x+3)$, quotient $x+3$, remainder $0$.

### Diagram

```svg-spec
canvas: 600x300, white background
flow boxes: p(x) -> divide by (x-a) -> quotient q(x) and remainder p(a)
equation p(x) = (x-a)q(x) + p(a) below boxes
arrows between boxes
```

বাংলা caption: ভাগের সম্পর্ক $p(x)=(x-a)q(x)+p(a)$ আকারে লেখা যায়।

### Safe Practical Task

Pick a cubic with small integer coefficients, divide by $(x-1)$ on paper, then verify remainder equals $p(1)$.

### ⚠ Common Mistakes

- Using $p(a)$ for divisor $x+a$ instead of $p(-a)$.
- Giving a remainder whose degree is not less than divisor degree.
- Sign errors when substituting negative values.

### Try Yourself

1. Remainder of $x^4-1$ upon division by $x-1$? **Answer:** $p(1)=0$.
2. Remainder of $3x^2-2x+4$ upon division by $x+2$? **Answer:** $12+4+4=20$.

## Lesson 3: Factor Theorem and Synthetic Division

**Objective:** To test factors, factor cubics and use synthetic division.

### Key Words

- Factor — উৎপাদক
- Factor theorem — উৎপাদক উপপাদ্য
- Synthetic division — সিনথেটিক ভাগ
- Root — মূল
- Factorise — উৎপাদকে বিশ্লেষণ

### Explanation

The factor theorem: $(x-a)$ is a factor of $p(x)$ if and only if $p(a)=0$. Synthetic division is a compact table using coefficients only. Bring down the first coefficient, multiply by $a$, add to next coefficient, and repeat. The last number is the remainder; earlier numbers are quotient coefficients.

| Step in synthetic division by $x-a$ | Action |
|---|---|
| Write coefficients | Include 0 for missing powers |
| Bring down | First coefficient unchanged |
| Multiply and add | Multiply latest result by $a$, add to next coefficient |
| Read result | Last entry remainder; rest quotient coefficients |

For a cubic with one known root, factor out $(x-a)$ and solve the remaining quadratic.

> বাংলা টিপস: সিনথেটিক ভাগে সহগের সারিতে অনুপস্থিত ঘাতের জন্য $0$ বসাতে ভুলো না।

### Definition / Formula Box

$$(x-a)\text{ is a factor of }p(x)\iff p(a)=0$$

### Worked Examples

**Example 1.** Show $(x-2)$ is a factor of $x^3-4x^2+x+6$ and factorise fully.
**Answer:** $p(2)=8-16+2+6=0$. Synthetic division coefficients $1,-4,1,6$ by 2 gives quotient coefficients $1,-2,-3$, remainder 0. So $p(x)=(x-2)(x^2-2x-3)=(x-2)(x-3)(x+1)$.

**Example 2.** Use synthetic division to divide $2x^3+3x^2-5x+1$ by $x+1$.
**Answer:** $a=-1$, coefficients $2,3,-5,1$. Bring 2; multiply $-2$, add to 3 gives 1; multiply $-1$, add to $-5$ gives $-6$; multiply $6$, add to 1 gives 7. Quotient $2x^2+x-6$, remainder $7$.

**Example 3.** Find $k$ if $(x-3)$ is a factor of $x^2+kx-6$.
**Answer:** $p(3)=9+3k-6=0\Rightarrow3k=-3\Rightarrow k=-1$.

### Diagram

```svg-spec
canvas: 640x320, white background
synthetic division table for coefficients 1, -4, 1, 6 with a=2
rows showing multiply-add steps 2, -4, -6
bottom row 1, -2, -3, 0 with last 0 circled labelled remainder
```

বাংলা caption: সিনথেটিক ভাগের শেষ সংখ্যাটি ভাগশেষ; শূন্য হলে ভাজকটি উৎপাদক।

### Safe Practical Task

Factor $x^3-6x^2+11x-6$ by testing $x=1,2,3$ on paper and confirm roots sum to 6.

### ⚠ Common Mistakes

- Using $a$ with wrong sign for divisor $x+a$ in synthetic division.
- Omitting zero coefficients.
- Stopping after one factor when full factorisation is asked.

### Try Yourself

1. Is $(x+2)$ a factor of $x^2+x-2$? **Answer:** $p(-2)=4-2-2=0$, yes.
2. Synthetic divide $x^2-5x+6$ by $x-2$. **Answer:** Quotient $x-3$, remainder $0$.

## Lesson 4: Nature of Roots and Discriminant

**Objective:** To classify quadratic roots and relate graph position to discriminant.

### Key Words

- Discriminant — নিরূপক
- Real roots — বাস্তব মূল
- Equal roots — সমান মূল
- Complex roots — জটিল মূল
- Conjugate pair — অনুবন্ধী জোড়া

### Explanation

For $ax^2+bx+c=0$ ($a\ne0$), roots are $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$. The discriminant $D=b^2-4ac$ decides nature.

| Discriminant | Roots | Graph of $y=ax^2+bx+c$ |
|---|---|---|
| $D>0$ | Two distinct real roots | Crosses $x$-axis twice |
| $D=0$ | One repeated real root | Touches $x$-axis once |
| $D<0$ | Two non-real complex conjugate roots | Does not meet $x$-axis |

For polynomials with real coefficients, non-real roots occur in conjugate pairs: if $2+3i$ is a root, so is $2-3i$. A degree-$n$ polynomial equation has $n$ complex roots counting multiplicity.

> বাংলা টিপস: $D$-এর চিহ্নই বলে দেয় মূল বাস্তব, সমান, নাকি জটিল হবে।

### Definition / Formula Box

$$D=b^2-4ac,\qquad x=\frac{-b\pm\sqrt{D}}{2a}$$

### Worked Examples

**Example 1.** Nature of roots of $x^2-5x+6=0$.
**Answer:** $D=25-24=1>0$: two distinct real roots, $x=2,3$.

**Example 2.** Nature of roots of $x^2-4x+4=0$.
**Answer:** $D=16-16=0$: repeated root $x=2$.

**Example 3.** Solve $x^2+2x+5=0$.
**Answer:** $D=4-20=-16$. $x=\frac{-2\pm4i}{2}=-1\pm2i$, a conjugate pair.

### Diagram

```svg-spec
canvas: 640x360, white background
three small parabola panels: crossing x-axis twice (D>0), touching once (D=0), above axis (D<0)
labels under each panel
axes in each panel
```

বাংলা caption: নিরূপকের চিহ্ন অনুযায়ী পরাবৃত্ত $x$-অক্ষকে দুইবার, একবার বা কখনোই ছেদ করে না।

### Safe Practical Task

Draw $y=x^2-2x+1$, $y=x^2-2x$ and $y=x^2-2x+2$ on one graph paper and match each to its discriminant sign.

### ⚠ Common Mistakes

- Computing $D=b^2+4ac$ with wrong sign.
- Saying $D<0$ means no roots at all; complex roots exist.
- Forgetting conjugate pairing for real-coefficient polynomials.

### Try Yourself

1. Discriminant of $2x^2+3x+1=0$ and nature? **Answer:** $D=9-8=1>0$, distinct real roots.
2. If $3-i$ is root of a real-coefficient polynomial, name another root. **Answer:** $3+i$.

## Lesson 5: Sum and Product of Roots (Vieta)

**Objective:** To use relations between roots and coefficients without solving.

### Key Words

- Vieta's relations — ভিয়েটার সম্পর্ক
- Sum of roots — মূলের যোগফল
- Product of roots — মূলের গুণফল
- Coefficient ratio — সহগের অনুপাত
- Symmetric sum — প্রতিসম যোগফল

### Explanation

For $ax^2+bx+c=0$ with roots $\alpha,\beta$: $\alpha+\beta=-b/a$ and $\alpha\beta=c/a$.

For cubic $ax^3+bx^2+cx+d=0$ with roots $\alpha,\beta,\gamma$:
$\alpha+\beta+\gamma=-b/a$, $\alpha\beta+\beta\gamma+\gamma\alpha=c/a$, $\alpha\beta\gamma=-d/a$.

| Equation | Sum | Pairwise sum | Product |
|---|---|---|---|
| $ax^2+bx+c=0$ | $-b/a$ | — | $c/a$ |
| $ax^3+bx^2+cx+d=0$ | $-b/a$ | $c/a$ | $-d/a$ |

Useful identity: $\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta$.

> বাংলা টিপস: মূল না বের করেই যোগফল ও গুণফল সহগ থেকে সরাসরি পাওয়া যায়; চিহ্নে সতর্ক থাকো।

### Definition / Formula Box

$$\alpha+\beta=-\frac{b}{a},\qquad \alpha\beta=\frac{c}{a}\quad\text{for }ax^2+bx+c=0$$

### Worked Examples

**Example 1.** For $2x^2-7x+3=0$, find sum and product of roots.
**Answer:** Sum $=7/2$, product $=3/2$.

**Example 2.** Roots of $x^2-5x+6=0$ are $\alpha,\beta$. Find $\alpha^2+\beta^2$.
**Answer:** $\alpha+\beta=5$, $\alpha\beta=6$. $\alpha^2+\beta^2=25-12=13$.

**Example 3.** For $x^3-6x^2+11x-6=0$, state sum, pairwise sum and product of roots.
**Answer:** Sum $=6$, pairwise sum $=11$, product $=6$. Indeed roots are $1,2,3$.

### Diagram

```svg-spec
canvas: 600x320, white background
boxes: coefficients a,b,c with arrows to sum = -b/a and product = c/a
roots alpha, beta circles feeding into sum and product boxes
clean flow layout
```

বাংলা caption: সহগ থেকে মূলের যোগফল ও গুণফল সরাসরি পাওয়া যায়।

### Safe Practical Task

Choose roots 4 and $-3$, build the quadratic, then verify Vieta relations from its coefficients.

### ⚠ Common Mistakes

- Dropping the negative sign in sum $=-b/a$.
- Using $c/a$ for cubic product instead of $-d/a$.
- Expanding $(\alpha+\beta)^2$ incorrectly for $\alpha^2+\beta^2$.

### Try Yourself

1. Sum and product for $x^2+4x-5=0$? **Answer:** Sum $-4$, product $-5$.
2. If $\alpha+\beta=3$, $\alpha\beta=2$, find $\alpha^2+\beta^2$. **Answer:** $9-4=5$.

## Lesson 6: Transformed and Reciprocal Equations

**Objective:** To build equations with transformed roots and solve reciprocal equations.

### Key Words

- Transformed equation — রূপান্তরিত সমীকরণ
- Reciprocal roots — বিপরীত মূল
- Substitution — প্রতিস্থাপন
- Palindromic coefficients — প্যালিনড্রোমিক সহগ
- New variable — নতুন চলক

### Explanation

To get an equation whose roots are transformed, express old root in terms of new variable and substitute. If roots of $f(x)=0$ are $\alpha,\beta$, then equation with roots $\alpha+2,\beta+2$ is $f(x-2)=0$; roots $2\alpha,2\beta$ come from $f(x/2)=0$; roots $1/\alpha,1/\beta$ come from $x^n f(1/x)=0$, which reverses coefficients.

A reciprocal equation has palindromic coefficients, e.g. $x^4+3x^3+5x^2+3x+1=0$. Divide by $x^2$ (note $x=0$ is not a root since constant term is non-zero), group $x+1/x$, and set $t=x+1/x$, using $x^2+1/x^2=t^2-2$.

| Desired roots | Substitution in $f$ |
|---|---|
| $\alpha+k$ | $f(x-k)=0$ |
| $k\alpha$ ($k\ne0$) | $f(x/k)=0$ |
| $1/\alpha$ | $x^n f(1/x)=0$ |
| $-\alpha$ | $f(-x)=0$ |

> বাংলা টিপস: মূল $+k$ করতে চাইলে সমীকরণে $x$-এর জায়গায় $(x-k)$ বসাও — চিহ্ন উল্টো দিকে যায়।

### Definition / Formula Box

$$t=x+\frac1x\ \Rightarrow\ x^2+\frac1{x^2}=t^2-2$$

### Worked Examples

**Example 1.** Roots of $x^2-5x+6=0$ are $\alpha,\beta$. Form equation with roots $\alpha+1,\beta+1$.
**Answer:** Substitute $x-1$: $(x-1)^2-5(x-1)+6=x^2-2x+1-5x+5+6=x^2-7x+12=0$. Roots 3 and 4, correct.

**Example 2.** Form equation with roots twice those of $x^2-3x+2=0$.
**Answer:** Substitute $x/2$: $x^2/4-3x/2+2=0$, multiply 4: $x^2-6x+8=0$. Roots 2 and 4.

**Example 3.** Solve reciprocal equation $x^2-3x+1=0$ form check and solve $x^4-5x^2+4=0$ by substitution.
**Answer:** First equation coefficients $1,-3,1$ are palindromic. For second, let $u=x^2$: $u^2-5u+4=0$, $u=1$ or $4$, so $x=\pm1,\pm2$.

### Diagram

```svg-spec
canvas: 640x320, white background
left box roots alpha, beta of f(x)=0
arrow labelled shift +k to right box roots alpha+k, beta+k equation f(x-k)=0
second arrow labelled reciprocal to roots 1/alpha, 1/beta coefficients reversed
```

বাংলা caption: মূল রূপান্তরে প্রতিস্থাপনের দিক ঠিক রাখা সবচেয়ে গুরুত্বপূর্ণ।

### Safe Practical Task

Take roots 1 and 5, write the quadratic, then form the equation with roots increased by 2 and check by factoring.

### ⚠ Common Mistakes

- Substituting $x+k$ instead of $x-k$ for roots increased by $k$.
- Dividing reciprocal equation by $x^2$ without noting $x\ne0$.
- Forgetting $x^2+1/x^2=t^2-2$ adjustment.

### Try Yourself

1. Equation with roots negatives of roots of $x^2-4x+3=0$? **Answer:** $x^2+4x+3=0$.
2. If $t=x+1/x=3$, find $x^2+1/x^2$. **Answer:** $9-2=7$.

## Summary

A polynomial's degree and coefficients control division, factors and roots. Remainder on division by $x-a$ is $p(a)$; $(x-a)$ is a factor exactly when $p(a)=0$, and synthetic division organises the arithmetic. The discriminant classifies quadratic roots, non-real roots of real polynomials come in conjugate pairs, and Vieta's relations connect roots with coefficients. Substitutions produce transformed equations, and palindromic reciprocal equations reduce using $t=x+1/x$.

## Revision

- Practise synthetic division with missing powers included as zero.
- Alternate remainder and factor questions to lock the sign rule for $x+a$.
- For each quadratic, compute $D$ before solving.
- Memorise Vieta signs for quadratic and cubic.
- Practise shift, scale, negation and reciprocal transformations.

## Key Terms

- **Polynomial:** finite sum of non-negative integer powers of $x$.
- **Degree:** highest power with non-zero coefficient.
- **Remainder theorem:** remainder on division by $x-a$ is $p(a)$.
- **Factor theorem:** $(x-a)$ factor iff $p(a)=0$.
- **Synthetic division:** coefficient-only division table.
- **Discriminant:** $b^2-4ac$, decides root nature.
- **Vieta's relations:** root sums/products from coefficients.
- **Reciprocal equation:** palindromic coefficients, roots in reciprocal pairs.

## Exam Tips

- Write zero coefficients before synthetic division.
- State $p(a)=0$ explicitly when claiming a factor.
- Check discriminant sign before describing roots.
- Verify transformed equations by testing one known root.
- In reciprocal equations, justify $x\ne0$ before dividing.

## Practice

1. Degree and leading coefficient of $5x^4-2x+9$? **Answer:** Degree 4, leading coefficient 5.
2. Remainder of $x^3+2x^2-x+1$ divided by $x-1$? **Answer:** $1+2-1+1=3$.
3. Is $(x+3)$ a factor of $x^2+5x+6$? **Answer:** $p(-3)=9-15+6=0$, yes.
4. Factorise $x^2-7x+12$. **Answer:** $(x-3)(x-4)$.
5. Discriminant of $x^2+6x+9=0$ and nature? **Answer:** $D=36-36=0$, repeated root $-3$.
6. Sum and product of roots of $3x^2+6x-9=0$? **Answer:** Sum $-2$, product $-3$.
7. If $\alpha+\beta=4$, $\alpha\beta=3$, find $\alpha^2+\beta^2$. **Answer:** $16-6=10$.
8. Equation with roots 3 times roots of $x^2-2x+1=0$? **Answer:** Substitute $x/3$: $x^2-6x+9=0$.
9. Solve $x^4-13x^2+36=0$. **Answer:** $u=x^2$, $u=4$ or $9$, $x=\pm2,\pm3$.
10. Find $k$ if $x=2$ is root of $x^2+kx-8=0$. **Answer:** $4+2k-8=0$, $k=2$.

## MCQ

1. Degree of $4x^3-2x^5+1$ is: a) $3$ b) $5$ c) $2$ d) $1$. **Answer: b.** Highest power is $x^5$.
2. Which is a polynomial? a) $x^2+3x-1$ b) $1/x+2$ c) $\sqrt{x}+1$ d) $x^{-2}$. **Answer: a.** Only non-negative integer powers.
3. Remainder of $x^2+1$ divided by $x-1$ is: a) $0$ b) $1$ c) $2$ d) $-2$. **Answer: c.** $p(1)=2$.
4. $(x-a)$ is a factor of $p(x)$ iff: a) $p(a)=1$ b) $p(-a)=0$ c) $p(0)=a$ d) $p(a)=0$. **Answer: d.** Factor theorem.
5. Synthetic division by $x+2$ uses $a$ equal to: a) $-2$ b) $2$ c) $0$ d) $1/2$. **Answer: a.** Divisor $x-(-2)$.
6. Discriminant of $x^2-4x+3=0$ is: a) $0$ b) $-4$ c) $4$ d) $16$. **Answer: c.** $16-12=4$.
7. If $D<0$, quadratic roots are: a) distinct real b) equal real c) one real one complex d) complex conjugate pair. **Answer: d.** Non-real conjugate roots.
8. Sum of roots of $x^2-9x+20=0$ is: a) $-9$ b) $9$ c) $20$ d) $-20$. **Answer: b.** $-b/a=9$.
9. Product of roots of $2x^2-8x+6=0$ is: a) $6$ b) $3$ c) $-4$ d) $-3$. **Answer: b.** $c/a=6/2=3$.
10. For cubic $x^3-6x^2+11x-6=0$, product of roots is: a) $-6$ b) $6$ c) $11$ d) $-11$. **Answer: b.** $-d/a=6$.
11. If $1+i$ is root of real-coefficient polynomial, another root is: a) $1-i$ b) $-1+i$ c) $1+i$ again only d) $i$. **Answer: a.** Conjugate pair.
12. Equation with roots increased by 2 from $f(x)=0$ is: a) $f(x+2)=0$ b) $f(2x)=0$ c) $f(x-2)=0$ d) $f(x)+2=0$. **Answer: c.** Substitute $x-2$.
13. Coefficients $1,3,5,3,1$ indicate: a) reciprocal equation b) degree 3 c) no roots d) repeated root. **Answer: a.** Palindromic coefficients.
14. If $t=x+1/x$, then $x^2+1/x^2$ equals: a) $t^2$ b) $t^2+2$ c) $t^2-2$ d) $2t$. **Answer: c.** Square and subtract 2.
15. Number of complex roots (with multiplicity) of degree 5 polynomial equation is: a) $3$ b) $4$ c) $6$ d) $5$. **Answer: d.** Degree equals root count with multiplicity.

## Short Questions

1. Define degree of a polynomial. **Answer:** Highest power of $x$ with non-zero coefficient.
2. State remainder theorem. **Answer:** Remainder on division by $x-a$ equals $p(a)$.
3. State factor theorem. **Answer:** $(x-a)$ is a factor iff $p(a)=0$.
4. Why include zero coefficients in synthetic division? **Answer:** To keep each power in its correct column.
5. What does $D=0$ mean geometrically? **Answer:** Parabola touches $x$-axis at repeated root.
6. Give Vieta relations for quadratic. **Answer:** Sum $-b/a$, product $c/a$.
7. How to get roots $-\alpha,-\beta$ from $f(x)=0$? **Answer:** Solve $f(-x)=0$.
8. Why can we divide reciprocal quartic by $x^2$? **Answer:** Constant term non-zero, so $x=0$ is not a root.

## Creative Questions

**Creative Question 1.** Let $p(x)=x^3-2x^2-5x+6$.
ক) Find $p(1)$. **Answer:** $1-2-5+6=0$.
খ) Factorise $p(x)$ fully. **Answer:** $(x-1)$ factor; synthetic quotient $x^2-x-6=(x-3)(x+2)$. So $p(x)=(x-1)(x-3)(x+2)$.
গ) State roots and verify Vieta sum and product. **Answer:** Roots $1,3,-2$; sum $2=-(-2)$, product $-6=-(6)$, matching cubic relations.
ঘ) Form equation with roots increased by 1. **Answer:** Substitute $x-1$: $(x-1)^3-2(x-1)^2-5(x-1)+6=x^3-5x^2+2x+8=0$. Roots $2,4,-1$; check sum $5$, product $-8$.

**Creative Question 2.** Equation $2x^2-8x+k=0$ has roots $\alpha,\beta$.
ক) Find $\alpha+\beta$ and $\alpha\beta$ in terms of $k$. **Answer:** Sum $4$, product $k/2$.
খ) Find $k$ for equal roots. **Answer:** $D=64-8k=0$, so $k=8$.
গ) For $k=6$, find $\alpha^2+\beta^2$. **Answer:** Product $3$; $\alpha^2+\beta^2=16-6=10$.
ঘ) For $k=10$, solve equation and describe roots. **Answer:** $2x^2-8x+10=0\Rightarrow x^2-4x+5=0$, $D=16-20=-4$, roots $2\pm i$, complex conjugate pair.

**Creative Question 3.** Consider reciprocal equation $x^4-3x^3+4x^2-3x+1=0$.
ক) Why is $x=0$ not a root? **Answer:** Substituting 0 gives $1\ne0$.
খ) Divide by $x^2$ and group terms. **Answer:** $(x^2+1/x^2)-3(x+1/x)+4=0$.
গ) Set $t=x+1/x$ and solve for $t$. **Answer:** $(t^2-2)-3t+4=0\Rightarrow t^2-3t+2=0\Rightarrow t=1$ or $2$.
ঘ) Find all roots. **Answer:** $t=2\Rightarrow x+1/x=2\Rightarrow (x-1)^2=0\Rightarrow x=1$ (double). $t=1\Rightarrow x^2-x+1=0\Rightarrow x=\frac{1\pm\sqrt3 i}{2}$. Roots: $1,1,\frac{1+\sqrt3 i}{2},\frac{1-\sqrt3 i}{2}$.
