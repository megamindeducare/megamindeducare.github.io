# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 7: Infinite Series

### Editorial Note
আসসালামু আলাইকুম। This chapter is original writing prepared for learning support; it is not copied or translated from any textbook. Explanations are in English with Bangla support so that English Version students can connect new terms with familiar language. Status: **qc** — content checked for calculation and clarity, but **not verified** against a printed edition; printed page numbers are unverified. We respect all religions and all people with equal dignity. No bullying, mocking, or discrimination is acceptable in class, group work, or online discussion; help classmates kindly and ask questions respectfully.

### Chapter Introduction
A series is formed by adding terms of a sequence. Some series stop after a fixed number of terms; others continue without end. An infinite series may approach a finite limit, in which case we can find its sum to infinity, or it may grow without bound. In this chapter we review arithmetic and geometric sequences, study finite and infinite geometric series, convert recurring decimals to fractions, and meet two famous expansions: the exponential series for $e^x$ and the logarithmic series for $\ln(1+x)$. These ideas appear in compound growth, repeated deposits, bouncing balls, and approximations used in science.
> Bangla support: ধারা (sequence) থেকে পদ যোগ করে শ্রেণি/সিরিজ (series) হয়। অসীম সিরিজ কখনো একটি নির্দিষ্ট মানে পৌঁছায়, কখনো পৌঁছায় না। এই অধ্যায়ে আমরা সেই শর্ত ও সূত্র শিখব।

### Learning Outcomes
By the end of this chapter, students will be able to:
1. Identify arithmetic and geometric sequences and find a specified term.
2. Find the sum of a finite geometric series.
3. State and use the condition $|r|<1$ for a geometric series to have a sum to infinity.
4. Calculate the sum to infinity of a convergent geometric series.
5. Convert a recurring decimal into a fraction using an infinite geometric series.
6. Write and use the exponential series expansion of $e^x$ as a known result.
7. Write and use the logarithmic series for $\ln(1+x)$ and state its validity condition.
8. Apply series ideas to growth, repeated payments, and simple physical situations.

### Lesson 1: Sequences Revisited — Arithmetic and Geometric
**Objective:** Recognise arithmetic progression (AP) and geometric progression (GP) and find terms.
**Key Words**
- Sequence — ধারা — an ordered list of numbers.
- Term — পদ — one member of a sequence.
- Common difference — সাধারণ অন্তর — constant added in an AP.
- Common ratio — সাধারণ অনুপাত — constant multiplied in a GP.
- Progression — প্রগমন — a sequence following a rule.

**Explanation**
In an AP, each term differs from the previous by the same number $d$. If the first term is $a$, terms are $a, a+d, a+2d, \dots$ and the $n$th term is $a+(n-1)d$. In a GP, each term is obtained by multiplying the previous by the same ratio $r$. Terms are $a, ar, ar^2, \dots$ and the $n$th term is $ar^{\,n-1}$. Always test both differences and ratios before deciding the type; a sequence may be neither.

| Type | Rule | $n$th term | Example |
|---|---|---|---|
| AP | add $d$ | $a+(n-1)d$ | $3,7,11,15$ ($d=4$) |
| GP | multiply by $r$ | $ar^{n-1}$ | $3,6,12,24$ ($r=2$) |
| Neither | no constant $d$ or $r$ | — | $1,2,4,7$ |

> Bangla support: সমান্তর ধারায় প্রতিবার একই সংখ্যা যোগ হয়; গুণোত্তর ধারায় প্রতিবার একই সংখ্যা দিয়ে গুণ হয়।
> **Definition Box:** AP: $u_n=a+(n-1)d$. GP: $u_n=ar^{\,n-1}$, where $a$ is the first term.

**Worked Examples**
1. Fictional practice: Find the 10th term of $5,9,13,\dots$
   Step 1: $a=5,\ d=4$. Step 2: $u_{10}=5+9\times4=41$. **Answer: 41**
2. Fictional practice: Find the 7th term of $2,6,18,\dots$
   Step 1: $a=2,\ r=3$. Step 2: $u_7=2\times3^6=2\times729=1458$. **Answer: 1458**
3. Fictional practice: In a GP, $a=80,\ r=\tfrac12$. Find $u_5$.
   Step 1: $u_5=80\times(1/2)^4=80/16=5$. **Answer: 5**

**Deeper Understanding — Reading a Sequence**
- Write the first four terms explicitly before choosing a formula.
- Compute successive differences: $u_2-u_1$, $u_3-u_2$, $u_4-u_3$.
- Compute successive ratios: $u_2/u_1$, $u_3/u_2$, $u_4/u_3$ (if terms are non-zero).
- Constant differences indicate an AP.
- Constant ratios indicate a GP.
- If neither is constant, do not force AP/GP formulas.
- The index starts at $n=1$ for the first term in this chapter.
- Hence the exponent in a GP is $n-1$, not $n$.
- Similarly, the number of differences added in an AP is $n-1$.
- Negative $d$ gives a decreasing AP.
- Negative $r$ gives alternating signs in a GP.
- $0<r<1$ gives decreasing positive GP terms.
- $r>1$ gives rapidly increasing GP terms.
- Always sanity-check size: a 10th term should follow the pattern.
- **Checkpoint:** $8,4,2,1$ is a GP with $r=1/2$; $u_5=1/2$.

**svg-spec:** Two symbolic staircases: equal steps labelled +d for AP and doubling-height bars labelled ×r for GP; no person.
**Safe Practical Activity:** Write three sequences from daily patterns (e.g. saving amounts) on paper and classify each as AP, GP, or neither with a partner.
**⚠ Common Mistakes**
- Using $a+nd$ instead of $a+(n-1)d$.
- Calling every increasing sequence a GP without checking ratios.
**Try Yourself:** Find $u_8$ for $1,3,5,\dots$ **Answer: $1+7\times2=15$.**

### Lesson 2: Finite Geometric Series
**Objective:** Find the sum of the first $n$ terms of a GP.
**Key Words**
- Series — শ্রেণি — sum of terms of a sequence.
- Finite — সসীম — having a fixed number of terms.
- Sum — সমষ্টি — total after addition.
- Partial sum — আংশিক সমষ্টি — sum of first $n$ terms.
- Derive — প্রতিপাদন করা — obtain a formula by reasoning.

**Explanation**
Let $S_n=a+ar+ar^2+\dots+ar^{n-1}$. Multiply by $r$: $rS_n=ar+ar^2+\dots+ar^n$. Subtracting gives $(1-r)S_n=a(1-r^n)$, so for $r\ne1$, $S_n=\dfrac{a(1-r^n)}{1-r}=\dfrac{a(r^n-1)}{r-1}$. Use the first form when $|r|<1$ and the second when $r>1$ to keep numbers positive, though both are correct. If $r=1$, every term equals $a$, so $S_n=na$.

| Given | Choose | Reason |
|---|---|---|
| $r>1$ | $a(r^n-1)/(r-1)$ | positive numerator |
| $r<1$ | $a(1-r^n)/(1-r)$ | positive numerator |
| $r=1$ | $na$ | all terms equal |

> Bangla support: প্রথম $n$ পদের যোগফল বের করতে $S_n$ ও $rS_n$ বিয়োগ করলেই সূত্র পাওয়া যায়।
> **Formula Box:** $S_n=\dfrac{a(1-r^n)}{1-r}\ (r\ne1)$; $S_n=na\ (r=1)$.

**Worked Examples**
1. Fictional practice: Sum $3+6+12+24+48$.
   Step 1: $a=3,r=2,n=5$. Step 2: $S_5=3(2^5-1)/(2-1)=3\times31=93$. **Answer: 93**
2. Fictional practice: Sum first 6 terms of $64,32,16,\dots$
   Step 1: $a=64,r=1/2,n=6$. Step 2: $S_6=64(1-(1/2)^6)/(1-1/2)=128(63/64)=126$. **Answer: 126**
3. Fictional practice: A fictional club collects Tk 100 in week 1, doubling weekly for 4 weeks. Total?
   Step 1: $100+200+400+800=1500$. **Answer: Tk 1500**

**Deeper Understanding — Choosing the Sum Formula**
- Count terms carefully from the first to the last included term.
- If last term is $ar^{n-1}$, there are exactly $n$ terms.
- Both forms $a(1-r^n)/(1-r)$ and $a(r^n-1)/(r-1)$ are equal.
- Choose the form giving positive numerator and denominator.
- For $r$ close to 1, direct addition may be safer for few terms.
- For many terms, the formula is far faster than adding.
- Keep powers exact, e.g. $2^6=64$, before multiplying.
- Money answers should carry the currency unit.
- Length answers should carry cm, m, etc.
- A partial sum $S_n$ grows with $n$ if all terms are positive.
- If terms alternate in sign, $S_n$ may move up and down.
- Check with small $n$: $S_1$ must equal $a$.
- Check $S_2=a+ar$ against the formula as a test.
- **Checkpoint:** $S_3$ for $1,2,4$ is $7$; formula gives $1(2^3-1)/(2-1)=7$.

**svg-spec:** Bars of heights 3, 6, 12, 24 with a bracket labelled $S_4$; symbolic only, no person.
**Safe Practical Activity:** Using paper counters, build doubling piles 1, 2, 4, 8 and record running totals; compare with the formula.
**⚠ Common Mistakes**
- Counting terms wrongly: $a$ to $ar^{n-1}$ is $n$ terms.
- Using the formula when $r=1$ (division by zero).
**Try Yourself:** Sum first 4 terms of $5,10,20,\dots$ **Answer: $5(2^4-1)=75$.**

### Lesson 3: Infinite Geometric Series and Sum to Infinity
**Objective:** Decide convergence and find $S_\infty$ when $|r|<1$.
**Key Words**
- Infinite — অসীম — without end.
- Convergent — অভিসারী — approaching a finite limit.
- Divergent — অপসারী — not approaching a finite limit.
- Limit — সীমা — value approached as $n$ grows.
- Condition — শর্ত — requirement that must hold.

**Explanation**
As $n\to\infty$, if $|r|<1$ then $r^n\to0$, so $S_n=\dfrac{a(1-r^n)}{1-r}\to\dfrac{a}{1-r}$. This limit is the sum to infinity, $S_\infty$. If $|r|\ge1$ (and $a\ne0$), terms do not shrink to zero, so no finite sum exists. Note $r$ may be negative: $r=-1/2$ still satisfies $|r|<1$, and partial sums oscillate while approaching the limit.

| $r$ | Behaviour of $r^n$ | $S_\infty$ exists? |
|---|---|---|
| $1/2$ | $\to0$ | Yes |
| $-1/3$ | $\to0$ | Yes |
| $1$ | $=1$ | No |
| $2$ | grows | No |
| $-1$ | oscillates $\pm1$ | No |

> Bangla support: $|r|<1$ হলেই অসীম গুণোত্তর সিরিজের যোগফল পাওয়া যায়: $S_\infty=a/(1-r)$।
> **Formula Box:** If $|r|<1$, $S_\infty=\dfrac{a}{1-r}$. If $|r|\ge1$, no sum to infinity.

**Worked Examples**
1. Fictional practice: Find $1+\tfrac12+\tfrac14+\dots$ to infinity.
   Step 1: $a=1,r=1/2$, $|r|<1$. Step 2: $S_\infty=1/(1-1/2)=2$. **Answer: 2**
2. Fictional practice: Find sum to infinity of $12+4+\tfrac43+\dots$
   Step 1: $a=12,r=1/3$. Step 2: $S_\infty=12/(2/3)=18$. **Answer: 18**
3. Fictional practice: Does $3-3+3-3+\dots$ have a sum to infinity?
   Step 1: $r=-1$, $|r|=1$, not $<1$. **Answer: No; partial sums oscillate between 3 and 0.**

**Deeper Understanding — What Convergence Means**
- $S_\infty$ is a limit, not a sum finished after infinitely many steps.
- Partial sums get closer and closer to $S_\infty$.
- The gap $S_\infty-S_n$ shrinks as $n$ increases when $|r|<1$.
- For $r=1/2$, each term halves the remaining gap.
- For negative $r$, partial sums jump across the limit.
- The jumps get smaller because $|r|^n	o0$.
- If $|r|=1$, terms never shrink, so no limit exists.
- If $|r|>1$, terms grow, so partial sums cannot settle.
- A necessary condition is that terms tend to zero.
- For a GP, terms tend to zero exactly when $|r|<1$ (or $a=0$).
- State the condition in every exam solution.
- Do not write $S_\infty$ for a divergent series.
- **Checkpoint:** $r=-1/4$ converges; $r=-4$ diverges.

**svg-spec:** Number line with partial sums 1, 1.5, 1.75, 1.875 approaching a marked point 2; symbolic, no person.
**Safe Practical Activity:** Fold a paper strip in half repeatedly, shade each new piece, and observe total shaded length approaching the whole strip.
**⚠ Common Mistakes**
- Applying $a/(1-r)$ when $|r|\ge1$.
- Forgetting absolute value for negative $r$.
**Try Yourself:** Sum to infinity of $9+3+1+\dots$ **Answer: $9/(1-1/3)=13.5$.**

### Lesson 4: Recurring Decimals as Fractions
**Objective:** Convert recurring decimals to fractions using infinite GP.
**Key Words**
- Recurring decimal — আবৃত্ত দশমিক — decimal with repeating digits.
- Fraction — ভগ্নাংশ — ratio of integers.
- Repeating block — পুনরাবৃত্ত অংশ — digits that repeat.
- Rational number — মূলদ সংখ্যা — expressible as $p/q$.
- Convert — রূপান্তর করা — change form.

**Explanation**
Write the decimal as a fixed part plus a GP. For $0.\overline{3}=0.3+0.03+0.003+\dots$, $a=0.3$, $r=0.1$, so sum $=0.3/0.9=1/3$. For two repeating digits, $r=0.01$. The method proves every recurring decimal is rational. Keep the non-repeating part separate, then add.

| Decimal | $a$ | $r$ | Fraction |
|---|---|---|---|
| $0.\overline{3}$ | $0.3$ | $0.1$ | $1/3$ |
| $0.\overline{12}$ | $0.12$ | $0.01$ | $12/99=4/33$ |
| $0.\overline{9}$ | $0.9$ | $0.1$ | $1$ |

> Bangla support: আবৃত্ত দশমিককে অসীম গুণোত্তর সিরিজ ধরে $a/(1-r)$ ব্যবহার করলেই ভগ্নাংশ পাওয়া যায়।
> **Formula Box:** Recurring part $=\dfrac{\text{first repeating block as decimal}}{1-r}$, $r=10^{-k}$ for $k$ repeating digits.

**Worked Examples**
1. Fictional practice: Express $0.\overline{7}$ as a fraction.
   Step 1: $a=0.7,r=0.1$. Step 2: $0.7/0.9=7/9$. **Answer: $7/9$**
2. Fictional practice: Express $1.\overline{25}$ as a fraction.
   Step 1: $1+0.25/(1-0.01)=1+25/99=124/99$. **Answer: $124/99$**
3. Fictional practice: Express $0.2\overline{6}$ as a fraction.
   Step 1: $0.2+0.06/(1-0.1)=0.2+0.06/0.9=0.2+1/15=1/5+1/15=4/15$. **Answer: $4/15$**

**Deeper Understanding — Recurring Decimals**
- The bar shows exactly which digits repeat.
- $0.\overline{36}$ repeats two digits; $0.3\overline{6}$ repeats one.
- Number of repeating digits $k$ decides $r=10^{-k}$.
- Non-repeating digits stay outside the GP.
- The method always gives a rational number.
- Conversely, every rational number has terminating or recurring decimal.
- Terminating decimals can also be written with repeating zeros.
- $0.\overline{9}=1$ is exact, not an approximation.
- Simplify the final fraction by common factors.
- Check by division: $4/11=0.3636\ldots$
- Keep the bar notation clear in written work.
- **Checkpoint:** $0.\overline{81}=81/99=9/11$.

**svg-spec:** Decimal digits 0.333… with arrows grouping repeating 3s into blocks 0.3, 0.03, 0.003; symbolic, no person.
**Safe Practical Activity:** Divide 1 by 7 on paper or calculator, observe $0.\overline{142857}$, and verify $142857/999999=1/7$ by simplification discussion.
**⚠ Common Mistakes**
- Using $r=0.1$ for a two-digit repeat (should be $0.01$).
- Forgetting the non-repeating part.
**Try Yourself:** Express $0.\overline{45}$ as a fraction. **Answer: $45/99=5/11$.**

### Lesson 5: The Exponential Series
**Objective:** State and use the expansion of $e^x$ as a known result.
**Key Words**
- Exponential — সূচকীয় — involving a power such as $e^x$.
- Factorial — ফ্যাক্টোরিয়াল — $n!=1\times2\times\cdots\times n$.
- Expansion — বিস্তৃতি — writing as a sum of terms.
- Approximation — আসন্ন মান — value close to the exact value.
- Constant $e$ — ধ্রুবক $e$ — approximately $2.71828$.

**Explanation**
We state as a **known result** (its proof needs calculus beyond this level) that for every real $x$,
$$e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\frac{x^4}{4!}+\cdots$$
Putting $x=1$ gives $e=1+1+1/2+1/6+1/24+\cdots\approx2.718$. Because factorials grow very fast, a few terms give a good approximation when $|x|$ is small. The series is valid for all real $x$, unlike the logarithmic series.

| $x$ | Terms used | Approx. | True value |
|---|---|---|---|
| $1$ | up to $1/4!$ | $2.7083$ | $2.7183$ |
| $1$ | up to $1/6!$ | $2.7181$ | $2.7183$ |
| $0.1$ | up to $x^2/2$ | $1.105$ | $1.10517$ |

> Bangla support: $e^x$-এর বিস্তৃতি একটি জানা ফল হিসেবে ব্যবহার করব; ছোট $x$-এর জন্য কয়েকটি পদই যথেষ্ট।
> **Formula Box:** $e^x=1+x+\dfrac{x^2}{2!}+\dfrac{x^3}{3!}+\cdots$ for all real $x$ (known result).

**Worked Examples**
1. Fictional practice: Approximate $e^{0.2}$ using terms up to $x^3/3!$.
   Step 1: $1+0.2+0.04/2+0.008/6=1+0.2+0.02+0.001333=1.221333$. **Answer: $\approx1.2213$ (true $1.22140$)**
2. Fictional practice: Write first four terms of $e^{-x}$.
   Step 1: Replace $x$ by $-x$: $1-x+x^2/2-x^3/6$. **Answer: $1-x+\dfrac{x^2}{2}-\dfrac{x^3}{6}+\cdots$**
3. Fictional practice: Show $e^x\cdot e^{-x}$ using first two terms each suggests $1$.
   Step 1: $(1+x)(1-x)=1-x^2$; higher terms cancel the $-x^2$ etc., giving $1$ exactly for full series. **Answer: Product $=1$, as expected.**

**Deeper Understanding — Using the Exponential Series**
- Factorials: $0!=1$, $1!=1$, $2!=2$, $3!=6$, $4!=24$, $5!=120$.
- Terms decrease quickly when $|x|$ is small.
- For large $|x|$, many terms are needed for accuracy.
- The series defines $e^x$ for every real $x$.
- Replacing $x$ by $-x$ alternates signs.
- $e^{x}$ is always positive for real $x$.
- Approximation error is roughly the size of the first omitted term for small $x$.
- Quote approximations with $\approx$, not $=$.
- State how many terms were used.
- Compare with calculator value when allowed.
- **Checkpoint:** $e^{0.5}\approx1+0.5+0.125=1.625$ (3 terms; true $\approx1.6487$).

**svg-spec:** Curve $y=e^x$ with polynomial approximations of increasing degree hugging it near origin; symbolic axes, no person.
**Safe Practical Activity:** On a spreadsheet or calculator, add terms of $e$ one by one and record how the total settles near $2.71828$.
**⚠ Common Mistakes**
- Writing $x^2/2$ as $(x/2)^2$ or forgetting factorial denominators.
- Using too few terms for large $x$ and trusting the approximation.
**Try Yourself:** Approximate $e^{0.1}$ up to $x^2$ term. **Answer: $1+0.1+0.005=1.105$.**

### Lesson 6: Logarithmic Series and Applications
**Objective:** Use $\ln(1+x)$ series with its condition and apply series in context.
**Key Words**
- Logarithm — লগারিদম — inverse of exponentiation.
- Natural log — স্বাভাবিক লগ — logarithm to base $e$, written $\ln$.
- Validity — বৈধতা — range where formula holds.
- Application — প্রয়োগ — use in a real situation.
- Bouncing ball — লাফানো বল — repeated rebound example.

**Explanation**
As a known result, for $-1<x\le1$,
$$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}+\cdots$$
The condition matters: outside this range the series does not converge to $\ln(1+x)$. For small $x$, $\ln(1+x)\approx x$. Applications of geometric series include a ball bouncing to a fraction of its previous height (total distance is an infinite GP), repeated deposits, and a dose of medicine partly remaining each hour.

| Situation | $a$ | $r$ | Total |
|---|---|---|---|
| Ball drop 10 m, rebound $1/2$ | see example | $1/2$ | $30$ m |
| Saving Tk 1000, growth $10\%$ yearly, 3 yrs | $1000$ | $1.1$ | finite sum |
| $\ln(1.1)$ approx | $x=0.1$ | — | $\approx0.0953$ |

> Bangla support: $\ln(1+x)$-এর সিরিজ শুধু $-1<x\le1$ হলে বৈধ; শর্ত না মানলে ভুল উত্তর আসবে।
> **Formula Box:** $\ln(1+x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\cdots$, $-1<x\le1$ (known result).

**Worked Examples**
1. Fictional practice: Approximate $\ln(1.1)$ using three terms.
   Step 1: $x=0.1$: $0.1-0.01/2+0.001/3=0.1-0.005+0.000333=0.095333$. **Answer: $\approx0.0953$ (true $0.09531$)**
2. Fictional practice: A fictional ball drops 10 m and rebounds to half each time. Total distance until rest?
   Step 1: Down: $10+5+2.5+\dots=10/(1-1/2)=20$. Up: $5+2.5+\dots=10$. Total $30$ m. **Answer: 30 m**
3. Fictional practice: Fictional deposits of Tk 500 at start of each year grow $10\%$ yearly; value just after 3rd deposit?
   Step 1: $500(1.1)^2+500(1.1)+500=605+550+500=1655$. **Answer: Tk 1655**

**Deeper Understanding — Logarithm Series and Models**
- $\ln$ means logarithm to base $e$.
- The series needs $-1<x\le1$; $x=1$ gives $\ln2$ series.
- Convergence at $x=1$ is slow: many terms are needed.
- For small $x$, $\ln(1+x)\approx x-x^2/2$ is quite accurate.
- A $1\%$ increase: $\ln(1.01)\approx0.00995$.
- Bouncing-ball models assume a constant rebound ratio.
- Real balls lose energy, so ratio may change slightly.
- Repeated-deposit models assume constant interest rate.
- Always state model assumptions in word problems.
- Distinguish finite totals from limits to infinity.
- **Checkpoint:** $\ln(1.02)\approx0.02-0.0002=0.0198$ (true $\approx0.01980$).

**svg-spec:** Bouncing-ball path arcs of halving heights above a ground line, labelled 10, 5, 2.5; symbolic, no person.
**Safe Practical Activity:** Drop a soft ball from a measured height in a safe open space, estimate rebound ratio, and predict total distance; do not throw balls at anyone.
**⚠ Common Mistakes**
- Using $\ln(1+x)$ series for $x=2$ (outside validity).
- Counting bouncing-ball distance only downward.
**Try Yourself:** Approximate $\ln(1.2)$ with two terms. **Answer: $0.2-0.04/2=0.18$ (true $\approx0.1823$).**

### Chapter Summary
An AP adds a constant $d$; a GP multiplies by a constant $r$. The finite GP sum is $a(1-r^n)/(1-r)$. An infinite GP has a sum only when $|r|<1$, namely $a/(1-r)$. Recurring decimals become fractions by treating the repeating part as an infinite GP. The exponential series $e^x=1+x+x^2/2!+\cdots$ holds for all real $x$; the logarithmic series $\ln(1+x)=x-x^2/2+x^3/3-\cdots$ holds for $-1<x\le1$. Both are stated as known results at this level and give good approximations for small $x$.

### Revision Notes
- AP: $u_n=a+(n-1)d$. GP: $u_n=ar^{n-1}$.
- Finite GP sum: $S_n=a(1-r^n)/(1-r)$, $r\ne1$.
- Infinite GP sum: $S_\infty=a/(1-r)$ only if $|r|<1$.
- Recurring decimal: repeating block gives $a$; $r=10^{-k}$.
- $e^x$ series: all real $x$. $\ln(1+x)$ series: $-1<x\le1$.
- Small $x$: $e^x\approx1+x$, $\ln(1+x)\approx x$.

- Worked pattern: identify $a$ and $r$ first, then choose finite or infinite formula.
- If the question says "to infinity", check $|r|<1$ before calculating.
- If the question gives $n$, use the finite sum formula.
- Recurring decimal: count repeating digits to get $r=10^{-k}$.
- Exponential series: denominators are factorials, not powers of two.
- Logarithmic series: signs alternate and denominators are $1,2,3,4,\ldots$
- Validity: $e^x$ all real $x$; $\ln(1+x)$ only $-1<x\le1$.
- Approximation: state number of terms and use $\approx$.
- Bouncing ball: add downward and upward distances separately.
- Repeated deposits: earlier deposits earn interest for longer.
- Exact fractions are preferred over rounded decimals in algebra.
- Check special cases: $r=0$ gives $S_\infty=a$; $r=1$ diverges.
- Negative $r$ with $|r|<1$ still converges.
- Common trap: using $a/(1-r)$ for an AP — it is a GP formula only.
- Common trap: forgetting $n-1$ in the $n$th term.
- Self-test: sum to infinity of $27+9+3+\cdots$ is $40.5$.
- Self-test: $0.\overline{18}=18/99=2/11$.
- Self-test: $e^{0.1}\approx1.105$ using three terms.
- Self-test: $\ln(1.1)\approx0.0953$ using three terms.
- Keep units in applied answers: Tk, metres, seconds.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Sequence | ধারা | ordered list |
| Series | শ্রেণি | sum of terms |
| Common ratio | সাধারণ অনুপাত | multiplier $r$ in GP |
| Convergent | অভিসারী | approaches finite limit |
| Factorial | ফ্যাক্টোরিয়াল | $n!$ product |
| Recurring decimal | আবৃত্ত দশমিক | repeating decimal |

### Exam Tips
- First identify $a$, $r$ (or $d$) and $n$; write them before substituting.
- For sum to infinity, always write the check $|r|<1$.
- In recurring decimals, separate non-repeating and repeating parts.
- State validity conditions for $\ln(1+x)$; examiners award a mark for it.
- Keep fractions exact until the final step.

### Practice Exercises
1. Find $u_{12}$ of $4,7,10,\dots$ **Answer: $4+11\times3=37$.**
2. Find $u_6$ of $3,9,27,\dots$ **Answer: $3\times3^5=729$.**
3. Sum first 5 terms of $2,4,8,\dots$ **Answer: $2(2^5-1)=62$.**
4. Sum first 8 terms of $1,\tfrac12,\tfrac14,\dots$ **Answer: $2(1-(1/2)^8)=255/128\approx1.992$.**
5. Sum to infinity of $20+10+5+\dots$ **Answer: $20/(1-1/2)=40$.**
6. Sum to infinity of $8-4+2-\dots$ **Answer: $8/(1+1/2)=16/3$.**
7. Express $0.\overline{6}$ as fraction. **Answer: $2/3$.**
8. Express $0.\overline{27}$ as fraction. **Answer: $27/99=3/11$.**
9. Approximate $e^{0.3}$ up to $x^2$ term. **Answer: $1+0.3+0.045=1.345$.**
10. Approximate $\ln(1.05)$ with two terms. **Answer: $0.05-0.0025/2=0.04875$.**

### MCQ
1. 10th term of $2,5,8,\dots$ is: a) 26 b) 29 c) 32 d) 35
   **Answer: b** — $2+9\times3=29$.
2. Common ratio of $4,12,36,\dots$ is: a) 2 b) 4 c) 3 d) 6
   **Answer: c** — $12/4=3$.
3. Sum to infinity of $6+3+1.5+\dots$ is: a) 12 b) 9 c) 18 d) 6
   **Answer: a** — $6/(1-1/2)=12$.
4. An infinite GP has a sum when: a) $r>1$ b) $r=1$ c) $r<-1$ d) $|r|<1$
   **Answer: d** — terms must shrink to zero.
5. Sum of $1+3+9+27$ is: a) 39 b) 40 c) 41 d) 81
   **Answer: b** — direct addition gives 40.
6. $0.\overline{9}$ equals: a) 1 b) 9 c) 0 d) $1/9$
   **Answer: a** — $0.9/(1-0.1)=1$.
7. Value of $e^0$ from its series is: a) 0 b) $e$ c) 1 d) 2
   **Answer: c** — series becomes $1+0+0+\cdots=1$.
8. $\ln(1+x)$ series is valid for: a) $x>1$ b) all $x$ c) $x<-1$ d) $-1<x\le1$
   **Answer: d** — stated validity condition.
9. $0.\overline{12}$ as a fraction is: a) $4/33$ b) $12/100$ c) $1/8$ d) $12/9$
   **Answer: a** — $12/99=4/33$.
10. $4!$ equals: a) 12 b) 24 c) 16 d) 4
    **Answer: b** — $1\times2\times3\times4=24$.
11. Sum to infinity of $9+3+1+\dots$ is: a) 9 b) 12 c) 13.5 d) 27
    **Answer: c** — $9/(1-1/3)=13.5$.
12. Which GP diverges? a) $r=0.5$ b) $r=-0.5$ c) $r=0$ d) $r=2$
    **Answer: d** — $|2|\ge1$.
13. First two terms of $\ln(1+x)$ are: a) $x-x^2/2$ b) $x+x^2/2$ c) $1+x$ d) $x-x^2$
    **Answer: a** — signs alternate, denominator 2.
14. GP with $a=2,r=2$ has $u_5=$: a) 16 b) 32 c) 64 d) 10
    **Answer: b** — $2\times2^4=32$.
15. Ball drops 8 m, rebounds half each time; total distance is: a) 16 m b) 32 m c) 24 m d) 12 m
    **Answer: c** — down 16 m + up 8 m $=24$ m.

### Short Questions
1. State the condition for sum to infinity. **Answer: $|r|<1$, then $S_\infty=a/(1-r)$.** 
2. Why does $1+2+4+\dots$ have no sum to infinity? **Answer: $r=2$, terms grow; partial sums increase without bound.**
3. Write first four terms of $e^x$. **Answer: $1+x+x^2/2!+x^3/3!$.**
4. Write first four terms of $\ln(1+x)$ with condition. **Answer: $x-x^2/2+x^3/3-x^4/4$, $-1<x\le1$.**
5. Convert $0.\overline{4}$ to a fraction. **Answer: $4/9$.**
6. Find $S_\infty$ for $a=15,r=2/3$. **Answer: $15/(1/3)=45$.**
7. If $S_\infty=20$ and $r=1/2$, find $a$. **Answer: $a=20(1-1/2)=10$.**
8. Approximate $\ln(1+x)$ for very small $x$. **Answer: $\ln(1+x)\approx x$.**

### Creative Questions
**Creative Question 1**
Stimulus: A fictional savings club collects Tk 200 in month 1, and each month collects half of the previous month, continuing indefinitely in theory.
a) Write first four monthly amounts. **Answer: 200, 100, 50, 25 (Tk).**
b) Find total collected in first 5 months. **Answer: $200(1-(1/2)^5)/(1-1/2)=400\times31/32=387.5$ Tk.**
c) Find theoretical total to infinity. **Answer: $200/(1-1/2)=400$ Tk.**
d) Explain why the total never exceeds Tk 400 however long it runs. **Answer: Partial sums $400(1-(1/2)^n)<400$ and approach 400 as $n$ grows; each new amount fills half the remaining gap.**

**Creative Question 2**
Stimulus: A fictional recurring decimal $x=0.\overline{36}$ is measured by a student.
a) Write $x$ as an infinite GP. **Answer: $0.36+0.0036+0.000036+\cdots$**
b) State $a$ and $r$. **Answer: $a=0.36$, $r=0.01$.**
c) Convert $x$ to a fraction in lowest terms. **Answer: $0.36/0.99=36/99=4/11$.**
d) A second decimal is $0.3\overline{6}$. Convert it and compare with $x$. **Answer: $0.3+0.06/0.9=0.3+1/15=11/30\approx0.3667$; $x=4/11\approx0.3636$, so $0.3\overline{6}$ is larger.**

**Creative Question 3**
Stimulus: A fictional ball is dropped from 12 m and rebounds to $2/3$ of the previous height each bounce.
a) Heights of first three rebounds? **Answer: $8$ m, $16/3\approx5.33$ m, $32/9\approx3.56$ m.**
b) Total downward distance to infinity? **Answer: $12/(1-2/3)=36$ m.**
c) Total distance travelled until rest? **Answer: Down 36 m + up $(36-12)=24$ m $=60$ m.**
d) If rebound ratio were $1$ instead, what happens to total distance and why? **Answer: No finite total; $|r|=1$ is not $<1$, heights never shrink, partial sums grow without bound (in reality friction prevents this).**
