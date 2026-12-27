# Class 11-12 Higher Mathematics Second Paper (English Version) — Chapter 7: Inverse Trigonometric Functions and Trigonometric Equations

## Editorial Note

আসসালামু আলাইকুম। This chapter is an original explanation written for learning support, with বাংলা সহায়তা. All examples, numbers and practice questions are fictional practice created for this material; they are not copied or translated from any textbook. The author, edition and page numbers of any source book are unverified here, so no such claim is made.

## Introduction

Trigonometric functions repeat their values, so their inverses need a carefully chosen range — the principal value. This chapter builds that idea, proves identities between inverse functions, and then solves trigonometric equations for all angles, not only acute ones. বাংলা সহায়তা: বিপরীত ত্রিকোণমিতিক ফাংশন মানে অনুপাত থেকে কোণ বের করা।

## Learning Outcomes

1. State domains and principal ranges of $\sin^{-1}x$, $\cos^{-1}x$ and $\tan^{-1}x$.
2. Evaluate principal values for standard ratios, including negative inputs.
3. Apply identities such as $\sin^{-1}x+\cos^{-1}x=\pi/2$.
4. Use sum and difference formulas for inverse functions with sign conditions.
5. Convert between inverse forms, e.g. $\sin^{-1}x$ to $\tan^{-1}$ form.
6. Write general solutions of $\sin\theta=k$, $\cos\theta=k$, $\tan\theta=k$.
7. Solve quadratic equations in $\sin\theta$, $\cos\theta$ or $\tan\theta$.
8. Solve $a\sin\theta+b\cos\theta=c$ by the auxiliary-angle method.

## Lesson 1: Principal Values and Domains

**Objective:** Choose the unique principal angle for a given trigonometric ratio.

### Key Words
- principal value — মুখ্য মান
- domain — সংজ্ঞার ক্ষেত্র / ডোমেইন
- range — মানের পরিসর / রেঞ্জ
- inverse function — বিপরীত ফাংশন
- radian — রেডিয়ান

### Explanation

$\sin\theta=\tfrac12$ has infinitely many angles, but $\sin^{-1}\tfrac12$ must give one answer, $\pi/6$. We restrict $\theta$ to a principal range where the function is one-to-one.

| Function | Domain | Principal range |
|---|---|---|
| $\sin^{-1}x$ | $-1\le x\le1$ | $[-\pi/2,\ \pi/2]$ |
| $\cos^{-1}x$ | $-1\le x\le1$ | $[0,\ \pi]$ |
| $\tan^{-1}x$ | all real $x$ | $(-\pi/2,\ \pi/2)$ |
| $\cot^{-1}x$ | all real $x$ | $(0,\ \pi)$ |
| $\sec^{-1}x$ | $|x|\ge1$ | $[0,\pi]\setminus\{\pi/2\}$ |
| $\csc^{-1}x$ | $|x|\ge1$ | $[-\pi/2,\pi/2]\setminus\{0\}$ |

Note $\sin^{-1}x$ is not $1/\sin x$; the superscript $-1$ means inverse.

> বাংলা টিপস: $\cos^{-1}$-এর উত্তর কখনো ঋণাত্মক হয় না, কিন্তু $\sin^{-1}$ ও $\tan^{-1}$-এর উত্তর ঋণাত্মক হতে পারে।

### Definition / Formula Box

$\sin^{-1}(-x)=-\sin^{-1}x$; $\tan^{-1}(-x)=-\tan^{-1}x$; $\cos^{-1}(-x)=\pi-\cos^{-1}x$.

### Worked Examples

**Example 1.** Find $\sin^{-1}(-\tfrac{\sqrt3}{2})$. **Solution:** $-\sin^{-1}(\sqrt3/2)=-\pi/3$.

**Example 2.** Find $\cos^{-1}(-\tfrac12)$. **Solution:** $\pi-\cos^{-1}(1/2)=\pi-\pi/3=2\pi/3$.

**Example 3.** Is $\sin^{-1}2$ defined? **Solution:** No; domain requires $|x|\le1$.

### Diagram

```svg-spec
type: number-line-ranges
elements: three horizontal bars labelled sin-inverse [-pi/2, pi/2], cos-inverse [0, pi], tan-inverse (-pi/2, pi/2) with open circles at tan ends
labels: principal ranges
```

বাংলা caption: তিনটি বিপরীত ফাংশনের মুখ্য মানের পরিসর।

### Safe Practical Task
On graph paper, plot $y=\sin x$ for $-\pi/2\le x\le\pi/2$ and read off the angle whose sine is $0.5$. Paper-and-pencil only.

### ⚠ Common Mistakes
- Writing $\sin^{-1}x=1/\sin x$.
- Giving $\cos^{-1}(-1/2)=-\pi/3$ instead of $2\pi/3$.
- Forgetting the domain restriction $|x|\le1$.

### Try Yourself
Find $\tan^{-1}(-\sqrt3)$. **Answer:** $-\pi/3$.

## Lesson 2: Basic Inverse Identities

**Objective:** Prove and use complementary and reciprocal identities.

### Key Words
- complementary angles — পূরক কোণ
- identity — অভেদ
- reciprocal — বিপরীত অনুপাত / অন্যোন্যক
- quadrant — চতুর্ভাগ
- proof — প্রমাণ

### Explanation

If $\theta=\sin^{-1}x$ then $\pi/2-\theta=\cos^{-1}x$, giving the complementary identity. Similar reasoning gives the others.

| Identity | Condition |
|---|---|
| $\sin^{-1}x+\cos^{-1}x=\pi/2$ | $-1\le x\le1$ |
| $\tan^{-1}x+\cot^{-1}x=\pi/2$ | all real $x$ |
| $\sec^{-1}x+\csc^{-1}x=\pi/2$ | $|x|\ge1$ |
| $\sin^{-1}x=\csc^{-1}(1/x)$ | $|x|\le1,\ x\ne0$ |
| $\cos^{-1}x=\sec^{-1}(1/x)$ | $|x|\le1,\ x\ne0$ |
| $\tan^{-1}x=\cot^{-1}(1/x)$ | $x>0$ |

Also $\sin(\sin^{-1}x)=x$ for $|x|\le1$, but $\sin^{-1}(\sin\theta)=\theta$ only when $\theta$ is in the principal range.

> বাংলা টিপস: $\sin^{-1}(\sin 2\pi/3)$ সমান $2\pi/3$ নয়, কারণ তা মুখ্য পরিসরের বাইরে; উত্তর $\pi/3$।

### Definition / Formula Box

$\sin^{-1}x+\cos^{-1}x=\pi/2$; $\sin^{-1}(\sin\theta)=\theta$ iff $-\pi/2\le\theta\le\pi/2$.

### Worked Examples

**Example 1.** Evaluate $\sin^{-1}(3/5)+\cos^{-1}(3/5)$. **Solution:** $\pi/2$ by identity.

**Example 2.** Evaluate $\sin^{-1}(\sin 5\pi/6)$. **Solution:** $\sin5\pi/6=1/2$, so $\sin^{-1}(1/2)=\pi/6$.

**Example 3.** Evaluate $\tan(\tan^{-1}7)$. **Solution:** $7$.

### Diagram

```svg-spec
type: right-triangle
elements: right triangle with acute angles theta and pi/2-theta, hypotenuse 1, opposite side x
labels: theta, pi/2 - theta, x, 1
```

বাংলা caption: পূরক কোণের সম্পর্ক দেখানো সমকোণী ত্রিভুজ।

### Safe Practical Task
Draw a right triangle with hypotenuse $5$ and one leg $3$; compute the other leg ($4$) and write $\sin^{-1}(3/5)$ as a $\cos^{-1}$ form.

### ⚠ Common Mistakes
- Cancelling $\sin^{-1}(\sin\theta)$ to $\theta$ outside the principal range.
- Applying $\tan^{-1}x=\cot^{-1}(1/x)$ for negative $x$ without adjustment.

### Try Yourself
Evaluate $\cos^{-1}(\cos 4\pi/3)$. **Answer:** $\cos4\pi/3=-1/2$, so answer $2\pi/3$.

## Lesson 3: Sum and Difference of $\sin^{-1}$ and $\cos^{-1}$

**Objective:** Combine two inverse sines or cosines into one.

### Key Words
- sum formula — যোগের সূত্র
- difference formula — বিয়োগের সূত্র
- condition — শর্ত
- simplify — সরল করা
- square root — বর্গমূল

### Explanation

Let $\alpha=\sin^{-1}x$, $\beta=\sin^{-1}y$. Then $\sin(\alpha+\beta)=x\sqrt{1-y^2}+y\sqrt{1-x^2}$. Whether $\alpha+\beta$ itself equals the inverse sine of that depends on whether the sum stays in $[-\pi/2,\pi/2]$.

| Formula | Condition |
|---|---|
| $\sin^{-1}x+\sin^{-1}y=\sin^{-1}\!\left(x\sqrt{1-y^2}+y\sqrt{1-x^2}\right)$ | $x^2+y^2\le1$ or $xy\le0$ (typical sufficient cases) |
| $\sin^{-1}x-\sin^{-1}y=\sin^{-1}\!\left(x\sqrt{1-y^2}-y\sqrt{1-x^2}\right)$ | similar range check |
| $\cos^{-1}x+\cos^{-1}y=\cos^{-1}\!\left(xy-\sqrt{(1-x^2)(1-y^2)}\right)$ | $x+y\ge0$ |
| $\cos^{-1}x-\cos^{-1}y=\cos^{-1}\!\left(xy+\sqrt{(1-x^2)(1-y^2)}\right)$ | $x\le y$ cases; check range |
| $2\sin^{-1}x=\sin^{-1}\!\left(2x\sqrt{1-x^2}\right)$ | $|x|\le1/\sqrt2$ |

Always sanity-check with approximate angles.

> বাংলা টিপস: সূত্র বসানোর আগে কোণ দুটির আনুমানিক যোগফল মুখ্য পরিসরে আছে কিনা দেখে নাও।

### Definition / Formula Box

$\sin^{-1}x+\sin^{-1}y=\sin^{-1}\left(x\sqrt{1-y^2}+y\sqrt{1-x^2}\right)$ when the sum lies in $[-\pi/2,\pi/2]$.

### Worked Examples

**Example 1.** $\sin^{-1}(1/2)+\sin^{-1}(1/2)$. **Solution:** $\pi/6+\pi/6=\pi/3$; formula: $2\cdot\tfrac12\cdot\tfrac{\sqrt3}{2}=\sqrt3/2$, $\sin^{-1}(\sqrt3/2)=\pi/3$. ✓

**Example 2.** $\cos^{-1}(1/2)+\cos^{-1}(1/2)$. **Solution:** $\pi/3+\pi/3=2\pi/3$; formula: $\tfrac14-\tfrac34=-\tfrac12$, $\cos^{-1}(-1/2)=2\pi/3$. ✓

**Example 3.** $2\sin^{-1}(1/2)$. **Solution:** $2\cdot\pi/6=\pi/3$.

### Diagram

```svg-spec
type: angle-addition
elements: unit circle with two adjacent angles alpha and beta from x-axis, total marked alpha+beta
labels: alpha, beta, alpha+beta
```

বাংলা caption: দুটি কোণের যোগ একক বৃত্তে।

### Safe Practical Task
Using a calculator in radian mode (classroom use), verify Example 1 numerically to 3 decimal places.

### ⚠ Common Mistakes
- Ignoring the range condition; e.g. $\sin^{-1}(\sqrt3/2)+\sin^{-1}(\sqrt3/2)=2\pi/3$, but the naive formula gives $\sin^{-1}(\sqrt3/2)=\pi/3$.
- Sign errors inside the square roots.

### Try Yourself
Evaluate $\sin^{-1}(1)+\sin^{-1}(0)$. **Answer:** $\pi/2+0=\pi/2$.

## Lesson 4: $\tan^{-1}$ Sums and Conversions

**Objective:** Add inverse tangents and convert between inverse forms.

### Key Words
- conversion — রূপান্তর
- adjacent side — সন্নিহিত বাহু
- opposite side — বিপরীত বাহু
- hypotenuse — অতিভুজ
- equivalent — সমতুল্য

### Explanation

| Formula | Condition |
|---|---|
| $\tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy}$ | $xy<1$ |
| $\tan^{-1}x-\tan^{-1}y=\tan^{-1}\frac{x-y}{1+xy}$ | $xy>-1$ |
| $2\tan^{-1}x=\tan^{-1}\frac{2x}{1-x^2}$ | $|x|<1$ |
| $\sin^{-1}x=\tan^{-1}\frac{x}{\sqrt{1-x^2}}$ | $|x|<1$ |
| $\cos^{-1}x=\tan^{-1}\frac{\sqrt{1-x^2}}{x}$ | $x>0$ |
| $\tan^{-1}x=\sin^{-1}\frac{x}{\sqrt{1+x^2}}$ | all real $x$ |

A right triangle with opposite $x$, adjacent $1$, hypotenuse $\sqrt{1+x^2}$ justifies the conversions.

> বাংলা টিপস: $xy>1$ হলে $\tan^{-1}$ যোগের উত্তরে $\pi$ যোগ হতে পারে — আনুমানিক মান দিয়ে যাচাই করো।

### Definition / Formula Box

$\tan^{-1}x+\tan^{-1}y=\tan^{-1}\left(\dfrac{x+y}{1-xy}\right)$ for $xy<1$.

### Worked Examples

**Example 1.** Evaluate $\tan^{-1}1+\tan^{-1}(1/2)$. **Solution:** $(1+1/2)/(1-1/2)=3$, so the sum is $\tan^{-1}3$ (about $71.57^\circ=45^\circ+26.57^\circ$). ✓

**Example 2.** Express $\sin^{-1}(3/5)$ as $\tan^{-1}$. **Solution:** $\tan^{-1}\frac{3/5}{4/5}=\tan^{-1}(3/4)$.

**Example 3.** $2\tan^{-1}(1/3)$. **Solution:** $\tan^{-1}\frac{2/3}{1-1/9}=\tan^{-1}\frac{2/3}{8/9}=\tan^{-1}(3/4)$.

### Diagram

```svg-spec
type: right-triangle-conversion
elements: right triangle opposite x, adjacent 1, hypotenuse sqrt(1+x^2), angle theta at base
labels: x, 1, sqrt(1+x^2), theta
```

বাংলা caption: রূপান্তরের জন্য সমকোণী ত্রিভুজ।

### Safe Practical Task
Draw the $3$-$4$-$5$ triangle and label $\sin^{-1}(3/5)$, $\cos^{-1}(4/5)$, $\tan^{-1}(3/4)$ at the same angle.

### ⚠ Common Mistakes
- Using the $\tan^{-1}$ sum formula when $xy>1$ without adding $\pi$.
- Writing $\sin^{-1}x=\tan^{-1}x$ type false conversions.

### Try Yourself
Evaluate $\tan^{-1}2-\tan^{-1}1$. **Answer:** $\tan^{-1}\frac{1}{3}$ since $(2-1)/(1+2)=1/3$.

## Lesson 5: Trigonometric Equations — General Solutions

**Objective:** Write all solutions of basic trigonometric equations.

### Key Words
- general solution — সাধারণ সমাধান
- period — পর্যায়কাল
- integer — পূর্ণসংখ্যা
- particular solution — বিশেষ সমাধান
- equation — সমীকরণ

### Explanation

| Equation | General solution ($n\in\mathbb{Z}$) |
|---|---|
| $\sin\theta=\sin\alpha$ | $\theta=n\pi+(-1)^n\alpha$ |
| $\cos\theta=\cos\alpha$ | $\theta=2n\pi\pm\alpha$ |
| $\tan\theta=\tan\alpha$ | $\theta=n\pi+\alpha$ |
| $\sin\theta=0$ | $\theta=n\pi$ |
| $\cos\theta=0$ | $\theta=(2n+1)\pi/2$ |
| $\tan\theta=0$ | $\theta=n\pi$ |

First reduce to $\sin\theta=\sin\alpha$ form with $\alpha$ a known angle, then apply the pattern.

> বাংলা টিপস: আগে একটি পরিচিত কোণ $\alpha$ বের করো, তারপর সাধারণ সূত্র বসাও।

### Definition / Formula Box

$\sin\theta=\sin\alpha\Rightarrow\theta=n\pi+(-1)^n\alpha$; $\cos\theta=\cos\alpha\Rightarrow\theta=2n\pi\pm\alpha$; $\tan\theta=\tan\alpha\Rightarrow\theta=n\pi+\alpha$.

### Worked Examples

**Example 1.** Solve $\sin\theta=\tfrac12$. **Solution:** $\alpha=\pi/6$, $\theta=n\pi+(-1)^n\pi/6$.

**Example 2.** Solve $\cos\theta=-\tfrac{\sqrt3}{2}$. **Solution:** $\alpha=5\pi/6$, $\theta=2n\pi\pm5\pi/6$.

**Example 3.** Solve $\tan\theta=-1$ for $0\le\theta<2\pi$. **Solution:** $\theta=n\pi-\pi/4$; in range: $3\pi/4,\ 7\pi/4$.

### Diagram

```svg-spec
type: unit-circle-solutions
elements: unit circle, horizontal line y=1/2 intersecting circle at pi/6 and 5pi/6, both points marked
labels: y=1/2, pi/6, 5pi/6
```

বাংলা caption: $\sin\theta=1/2$-এর দুটি সমাধান একক বৃত্তে।

### Safe Practical Task
Mark all solutions of $\cos\theta=0$ between $0$ and $2\pi$ on a drawn unit circle.

### ⚠ Common Mistakes
- Giving only the principal value as the full solution.
- Using $\theta=2n\pi\pm\alpha$ for sine.

### Try Yourself
Solve $\sin\theta=0$ in $[0,2\pi]$. **Answer:** $0,\ \pi,\ 2\pi$.

## Lesson 6: Harder Trigonometric Equations

**Objective:** Solve quadratic and $a\sin\theta+b\cos\theta=c$ equations.

### Key Words
- quadratic — দ্বিঘাত
- factorise — উৎপাদকে বিশ্লেষণ
- auxiliary angle — সহায়ক কোণ
- amplitude — বিস্তার
- reject — বর্জন করা

### Explanation

| Type | Method |
|---|---|
| Quadratic in $\sin\theta$ | Factorise; reject roots with $|\sin\theta|>1$ |
| $a\sin\theta+b\cos\theta=c$ | Write as $R\sin(\theta+\phi)$, $R=\sqrt{a^2+b^2}$; need $|c|\le R$ |
| $\sin\theta=\cos\theta$ type | Divide by $\cos\theta$ (check $\cos\theta=0$ separately) |
| Double angle | Use $\sin2\theta=2\sin\theta\cos\theta$, $\cos2\theta=1-2\sin^2\theta$ |

> বাংলা টিপস: $\sin\theta=2$-এর মতো অসম্ভব মূল পেলে বর্জন করো, উত্তর হিসেবে লিখো না।

### Definition / Formula Box

$a\sin\theta+b\cos\theta=R\sin(\theta+\phi)$ where $R=\sqrt{a^2+b^2}$, $\cos\phi=a/R$, $\sin\phi=b/R$.

### Worked Examples

**Example 1.** Solve $2\sin^2\theta-\sin\theta-1=0$. **Solution:** $(2\sin\theta+1)(\sin\theta-1)=0$, so $\sin\theta=1$ or $\sin\theta=-1/2$. General: $\theta=2n\pi+\pi/2$ or $\theta=n\pi+(-1)^n(-\pi/6)$.

**Example 2.** Solve $\sin\theta+\cos\theta=1$, $0\le\theta<2\pi$. **Solution:** $\sqrt2\sin(\theta+\pi/4)=1\Rightarrow\sin(\theta+\pi/4)=1/\sqrt2\Rightarrow\theta+\pi/4=\pi/4$ or $3\pi/4$, so $\theta=0$ or $\pi/2$. Check: $0+1=1$ ✓, $1+0=1$ ✓.

**Example 3.** Solve $\tan^2\theta=3$, $0\le\theta<2\pi$. **Solution:** $\tan\theta=\pm\sqrt3$; $\theta=\pi/3,2\pi/3,4\pi/3,5\pi/3$.

### Diagram

```svg-spec
type: sine-graph
elements: graph of y=sin(theta)+cos(theta) over 0 to 2pi, horizontal line y=1, intersections at 0 and pi/2 marked
labels: y=1, theta=0, theta=pi/2
```

বাংলা caption: লেখচিত্রে সমীকরণের সমাধান।

### Safe Practical Task
Sketch $y=\sin\theta$ and $y=\cos\theta$ on the same axes for $0\le\theta\le2\pi$ and mark intersections ($\pi/4$, $5\pi/4$).

### ⚠ Common Mistakes
- Dividing by $\cos\theta$ and losing solutions where $\cos\theta=0$.
- Keeping impossible roots like $\cos\theta=3/2$.

### Try Yourself
Solve $\cos^2\theta=\tfrac14$ in $[0,2\pi)$. **Answer:** $\cos\theta=\pm1/2$: $\pi/3,2\pi/3,4\pi/3,5\pi/3$.

## Summary

Inverse functions need principal ranges; complementary identities link them; sum formulas need range checks; trigonometric equations have infinitely many solutions described by general-solution patterns. বাংলা সারসংক্ষেপ: মুখ্য মান, অভেদ, যোগের সূত্র ও সাধারণ সমাধান — এই চারটি ধারণাই অধ্যায়ের ভিত্তি।

## Revision

- Domains/ranges table (Lesson 1) from memory.
- $\sin^{-1}x+\cos^{-1}x=\pi/2$ and conversions via $3$-$4$-$5$ triangle.
- $\tan^{-1}$ sum with $xy<1$ condition.
- Three general-solution patterns.
- Reject impossible roots; auxiliary-angle method.

## Key Terms

Principal value (মুখ্য মান), domain (ডোমেইন), range (রেঞ্জ), identity (অভেদ), general solution (সাধারণ সমাধান), period (পর্যায়কাল), auxiliary angle (সহায়ক কোণ), quadrant (চতুর্ভাগ).

## Exam Tips

- State the principal range before evaluating.
- Check conditions ($xy<1$, $|x|\le1$) explicitly — marks are given for them.
- For general solutions, write $n\in\mathbb{Z}$ and, if a range is given, list values inside it.
- Verify with approximate degrees when unsure about $\pi$ adjustments.

## Practice

1. Find $\sin^{-1}(-1/2)$. **Answer:** $-\pi/6$.
2. Find $\cos^{-1}0$. **Answer:** $\pi/2$.
3. Evaluate $\tan^{-1}\sqrt3+\cot^{-1}\sqrt3$. **Answer:** $\pi/2$.
4. Evaluate $\sin^{-1}(\sin 7\pi/6)$. **Answer:** $\sin7\pi/6=-1/2$, so $-\pi/6$.
5. Express $\cos^{-1}(5/13)$ as $\tan^{-1}$. **Answer:** $\tan^{-1}(12/5)$.
6. Evaluate $2\tan^{-1}(1/2)$ as single $\tan^{-1}$. **Answer:** $\tan^{-1}\frac{1}{1-1/4}=\tan^{-1}(4/3)$.
7. Solve $\cos\theta=1/2$ generally. **Answer:** $\theta=2n\pi\pm\pi/3$.
8. Solve $\tan\theta=\sqrt3$ in $[0,2\pi)$. **Answer:** $\pi/3,\ 4\pi/3$.
9. Solve $2\cos^2\theta+\cos\theta-1=0$ in $[0,2\pi)$. **Answer:** $(2\cos\theta-1)(\cos\theta+1)=0$; $\cos\theta=1/2\Rightarrow\pi/3,5\pi/3$; $\cos\theta=-1\Rightarrow\pi$.
10. Solve $\sqrt3\sin\theta+\cos\theta=2$. **Answer:** $2\sin(\theta+\pi/6)=2\Rightarrow\theta+\pi/6=\pi/2+2n\pi\Rightarrow\theta=\pi/3+2n\pi$.

## MCQ

1. Principal range of $\cos^{-1}x$ is — (a) $[0,\pi]$ (b) $[-\pi/2,\pi/2]$ (c) $(-\pi/2,\pi/2)$ (d) $[0,2\pi]$. **Answer: (a)** — by definition.
2. $\sin^{-1}(-\sqrt3/2)$ equals — (a) $\pi/3$ (b) $-\pi/3$ (c) $2\pi/3$ (d) $-\pi/6$. **Answer: (b)** — odd function.
3. $\tan^{-1}1+\tan^{-1}0$ equals — (a) $0$ (b) $\pi/2$ (c) $\pi/4$ (d) $\pi$. **Answer: (c)** — $\pi/4+0$.
4. Domain of $\sin^{-1}x$ is — (a) all reals (b) $[0,1]$ (c) $|x|\ge1$ (d) $[-1,1]$. **Answer: (d)**.
5. $\sin^{-1}x+\cos^{-1}x$ equals — (a) $\pi/2$ (b) $\pi$ (c) $0$ (d) $2\pi$. **Answer: (a)** — complementary identity.
6. $\cos^{-1}(-1)$ equals — (a) $0$ (b) $\pi$ (c) $\pi/2$ (d) $-\pi$. **Answer: (b)**.
7. General solution of $\tan\theta=0$ is — (a) $2n\pi$ (b) $(2n+1)\pi/2$ (c) $n\pi$ (d) $n\pi/2$. **Answer: (c)**.
8. $\sin^{-1}(\sin\pi/3)$ equals — (a) $2\pi/3$ (b) $-\pi/3$ (c) $\pi/6$ (d) $\pi/3$. **Answer: (d)** — already principal.
9. $\tan^{-1}(1/2)+\tan^{-1}(1/3)$ equals — (a) $\pi/4$ (b) $\pi/3$ (c) $\pi/6$ (d) $\pi/2$. **Answer: (a)** — $(5/6)/(5/6)=1$, $\tan^{-1}1=\pi/4$.
10. Solutions of $\sin\theta=1$ are — (a) $n\pi$ (b) $2n\pi+\pi/2$ (c) $2n\pi$ (d) $(2n+1)\pi$. **Answer: (b)**.
11. $\cos^{-1}(1/2)$ equals — (a) $\pi/6$ (b) $\pi/4$ (c) $\pi/3$ (d) $2\pi/3$. **Answer: (c)**.
12. If $\sin\theta=2$ then — (a) $\theta=\pi/2$ (b) $\theta=0$ (c) $\theta=\pi$ (d) no real solution. **Answer: (d)** — $|\sin\theta|\le1$.
13. $2\sin^{-1}(1/2)$ equals — (a) $\pi/3$ (b) $\pi/6$ (c) $\pi/2$ (d) $\pi$. **Answer: (a)** — $2\cdot\pi/6$.
14. $\tan^{-1}x$ range is — (a) $[0,\pi]$ (b) $(-\pi/2,\pi/2)$ (c) $[-\pi/2,\pi/2]$ (d) all reals. **Answer: (b)**.
15. General solution of $\cos\theta=\cos\alpha$ is — (a) $n\pi+\alpha$ (b) $n\pi+(-1)^n\alpha$ (c) $2n\pi\pm\alpha$ (d) $2n\pi+\alpha$ only. **Answer: (c)**.

## Short Questions

1. Why does $\sin^{-1}x$ need a restricted range? **Answer:** Sine is many-to-one; restriction makes it one-to-one so the inverse is a function.
2. Find $\cot^{-1}(-1)$. **Answer:** $3\pi/4$ (range $(0,\pi)$).
3. Prove $\tan^{-1}x+\cot^{-1}x=\pi/2$ briefly. **Answer:** If $\theta=\tan^{-1}x$, then $\cot(\pi/2-\theta)=\tan\theta=x$ and $\pi/2-\theta\in(0,\pi)$, so $\cot^{-1}x=\pi/2-\theta$.
4. Evaluate $\cos^{-1}(\cos(-\pi/3))$. **Answer:** $\cos(-\pi/3)=1/2$, so $\pi/3$.
5. Write $\sin^{-1}(12/13)$ as $\cos^{-1}$ form. **Answer:** $\cos^{-1}(5/13)$ since $5^2+12^2=13^2$.
6. Solve $\sin2\theta=0$ in $[0,\pi]$. **Answer:** $2\theta=0,\pi,2\pi\Rightarrow\theta=0,\pi/2,\pi$.
7. When does $a\sin\theta+b\cos\theta=c$ have solutions? **Answer:** When $|c|\le\sqrt{a^2+b^2}$.
8. Find $\tan(\sin^{-1}(3/5))$. **Answer:** Triangle $3$-$4$-$5$ gives $3/4$.

## Creative Questions

**Creative 1.** Let $A=\sin^{-1}(3/5)$ and $B=\cos^{-1}(4/5)$.
(ক) Find $\tan A$. **Answer:** $3/4$ from $3$-$4$-$5$ triangle.
(খ) Show $A=B$. **Answer:** $\cos A=4/5$ and $A\in[0,\pi]$, so $A=\cos^{-1}(4/5)=B$.
(গ) Evaluate $\sin(A+B)$. **Answer:** $A+B=2A$; $\sin2A=2\cdot(3/5)(4/5)=24/25$.
(ঘ) Find $\tan^{-1}(3/4)+\tan^{-1}(4/3)$ and comment. **Answer:** These are $A$ and $\pi/2-A$, sum $\pi/2$; note $xy=1$ so the sum formula denominator vanishes — the condition $xy<1$ matters.

**Creative 2.** Consider $\sin\theta+\sqrt3\cos\theta=1$.
(ক) Write LHS as $R\sin(\theta+\phi)$. **Answer:** $R=2$, $\phi=\pi/3$: $2\sin(\theta+\pi/3)$.
(খ) Solve in $[0,2\pi)$. **Answer:** $\sin(\theta+\pi/3)=1/2\Rightarrow\theta+\pi/3=5\pi/6$ or $13\pi/6$, so $\theta=\pi/2$ or $11\pi/6$. Check: $\theta=\pi/2$: $1+0=1$ ✓; $\theta=11\pi/6$: $-1/2+\sqrt3\cdot\sqrt3/2=-1/2+3/2=1$ ✓.
(গ) Give the general solution. **Answer:** $\theta=2n\pi+\pi/2$ or $\theta=2n\pi+11\pi/6$.
(ঘ) For which $c$ does $\sin\theta+\sqrt3\cos\theta=c$ have exactly one solution in $[0,2\pi)$? **Answer:** $c=\pm2$ (maximum/minimum of $2\sin(\theta+\pi/3)$).

**Creative 3.** A fictional practice problem: $\alpha=\tan^{-1}(1/2)$, $\beta=\tan^{-1}(1/3)$.
(ক) Find $\tan(\alpha+\beta)$. **Answer:** $(1/2+1/3)/(1-1/6)=1$.
(খ) Find $\alpha+\beta$. **Answer:** $\pi/4$, since both acute and sum acute.
(গ) Evaluate $\sin^{-1}(1/\sqrt5)+\sin^{-1}(1/\sqrt{10})$ in terms of $\alpha,\beta$. **Answer:** $\sin\alpha=1/\sqrt5$, $\sin\beta=1/\sqrt{10}$, so sum $=\alpha+\beta=\pi/4$.
(ঘ) Solve $\tan\theta=1$ generally and relate to (খ). **Answer:** $\theta=n\pi+\pi/4$; $\alpha+\beta$ is the principal solution.
