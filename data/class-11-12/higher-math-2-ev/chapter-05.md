# Class 11-12 Higher Mathematics Second Paper (English Version) — Chapter 5: Binomial Expansion

## Editorial Note
আসসালামু আলাইকুম। This chapter is an original English explanation with Bengali support, written for learning. It is not copied or translated from any textbook. All examples, numbers and practice items are fictional practice created for this chapter. The author, edition and page numbers of any source book are unverified here, so no such claim is made.

## Introduction
Expanding $(a+b)^2$ and $(a+b)^3$ is easy, but $(a+b)^{20}$ needs a pattern. The binomial theorem gives that pattern for a positive integer power. When the power is not a positive integer, the expansion becomes an infinite series, valid only for suitable $x$. This chapter connects both ideas and shows how they help in approximation.

## Learning Outcomes
1. State and use the binomial theorem for a positive integer.
2. Write the general term of a binomial expansion.
3. Find a specified term and its coefficient.
4. Find the middle term or terms.
5. Use the binomial series for $|x|<1$.
6. Approximate values such as $\sqrt{1.02}$ and $(1.01)^5$.
7. Recall the exponential series for $e^x$.
8. Recall the logarithmic series for $\ln(1+x)$ and its condition.

## Lesson 1: Binomial Theorem for a Positive Integer
**Objective:** Expand $(a+b)^n$ for positive integer $n$ using binomial coefficients.

### Key Words
- binomial — দ্বিপদ
- expansion — বিস্তৃতি
- coefficient — সহগ
- power — ঘাত
- term — পদ

### Explanation
For positive integer $n$,
$$(a+b)^n=\sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r.$$
There are $n+1$ terms. Powers of $a$ decrease, powers of $b$ increase, and each term has total degree $n$.

| $n$ | Coefficients |
|---|---|
| 1 | 1, 1 |
| 2 | 1, 2, 1 |
| 3 | 1, 3, 3, 1 |
| 4 | 1, 4, 6, 4, 1 |
| 5 | 1, 5, 10, 10, 5, 1 |

> বাংলা টিপস: সহগগুলো Pascal-এর ত্রিভুজ থেকে পাওয়া যায়; প্রতিটি সংখ্যা উপরের দুটির যোগফল।

### Definition / Formula Box
$\binom{n}{r}=\frac{n!}{r!(n-r)!}$, where $0\le r\le n$. Also $\binom{n}{r}=\binom{n}{n-r}$.

### Worked Examples
1. Expand $(x+2)^3$. **Answer:** $x^3+3x^2(2)+3x(4)+8=x^3+6x^2+12x+8$.
2. Expand $(2x-1)^4$. **Answer:** $16x^4-32x^3+24x^2-8x+1$. Check: $\binom41(8x^3)(-1)=-32x^3$, $\binom42(4x^2)(1)=24x^2$.
3. Find $\binom{7}{3}$. **Answer:** $\frac{7\cdot6\cdot5}{3\cdot2\cdot1}=35$.

### Diagram
```svg-spec
Triangle of dots in rows 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1 with arrows showing each entry is sum of two above.
```
বাংলা caption: Pascal-এর ত্রিভুজে প্রতিটি সহগ উপরের দুটি সহগের যোগফল।

### Safe Practical Task
Write Pascal rows up to $n=6$ on paper and expand $(x+1)^6$; check the coefficient sum equals $2^6=64$.

### ⚠ Common Mistakes
- Writing $(a+b)^2=a^2+b^2$; the middle term $2ab$ is missing.
- Forgetting signs when the second term is negative.
- Counting $n$ terms instead of $n+1$.

### Try Yourself
Expand $(x-3)^3$. **Answer:** $x^3-9x^2+27x-27$.

## Lesson 2: The General Term
**Objective:** Write $T_{r+1}$ and use it to find any term directly.

### Key Words
- general term — সাধারণ পদ
- index — সূচক
- independent term — ধ্রুব পদ
- substitute — বসানো
- simplify — সরল করা

### Explanation
The $(r+1)$-th term is
$$T_{r+1}=\binom{n}{r}a^{n-r}b^r.$$
To find a term containing $x^k$, write the power of $x$ in $T_{r+1}$ as an expression in $r$, set it equal to $k$, and solve for $r$.

| Step | Action |
|---|---|
| 1 | Write $T_{r+1}$ |
| 2 | Collect the power of $x$ |
| 3 | Solve for $r$ |
| 4 | Substitute back |

> বাংলা টিপস: $T_{r+1}$-এ $r$ শূন্য থেকে শুরু হয়, তাই ৫ম পদের জন্য $r=4$।

### Definition / Formula Box
$T_{r+1}=\binom{n}{r}a^{n-r}b^r$ for $r=0,1,\dots,n$.

### Worked Examples
1. 4th term of $(x+2)^6$: $r=3$, $T_4=\binom63x^3(8)=20\cdot8x^3=160x^3$. **Answer:** $160x^3$.
2. Term in $x^5$ in $(2+x)^8$: $r=5$, $\binom85(2^3)x^5=56\cdot8x^5=448x^5$. **Answer:** $448x^5$.
3. Independent term of $\left(x+\frac1x\right)^6$: power $6-2r=0$, so $r=3$, $\binom63=20$. **Answer:** $20$.

### Diagram
```svg-spec
Flowchart: Write T(r+1) -> collect power of x -> solve for r -> substitute -> term.
```
বাংলা caption: সাধারণ পদ দিয়ে নির্দিষ্ট পদ বের করার ধাপগুলো।

### Safe Practical Task
Find the 3rd term of $(x+3)^5$ and verify by a short expansion. Answer check: $\binom52x^3(9)=90x^3$.

### ⚠ Common Mistakes
- Using $r$ equal to the term number instead of one less.
- Dropping the coefficient of $x$ inside a bracket, e.g. $(2x)^r$.
- Solving for $r$ but not substituting back.

### Try Yourself
Find the coefficient of $x^4$ in $(1+3x)^6$. **Answer:** $\binom64(81)=15\cdot81=1215$.

## Lesson 3: Middle Term or Terms
**Objective:** Locate and calculate the middle term(s) of an expansion.

### Key Words
- middle — মাঝখান
- even — জোড়
- odd — বিজোড়
- position — অবস্থান
- greatest coefficient — বৃহত্তম সহগ

### Explanation
There are $n+1$ terms.

| Case | Number of terms | Middle term(s) |
|---|---|---|
| $n$ even | odd | one: $T_{n/2+1}$ |
| $n$ odd | even | two: $T_{(n+1)/2}$ and $T_{(n+3)/2}$ |

> বাংলা টিপস: আগে $n$ জোড় না বিজোড় দেখো, তারপর মাঝের পদের অবস্থান ঠিক করো।

### Definition / Formula Box
If $n$ is even, middle term is $T_{n/2+1}$ ($r=n/2$). If $n$ is odd, middle terms have $r=(n-1)/2$ and $r=(n+1)/2$.

### Worked Examples
1. Middle term of $(x+2)^6$: $r=3$, $\binom63x^3(8)=160x^3$. **Answer:** $160x^3$.
2. Middle terms of $(x+1)^5$: $r=2,3$: $\binom52x^3=10x^3$ and $\binom53x^2=10x^2$. **Answer:** $10x^3,\ 10x^2$.
3. Middle term of $\left(x-\frac1x\right)^8$: $r=4$, $\binom84x^4\left(\frac1{x^4}\right)=70$ since $(-1)^4=1$. **Answer:** $70$.

### Diagram
```svg-spec
Two rows of boxes: 7 boxes with centre highlighted; 8 boxes with two centre boxes highlighted.
```
বাংলা caption: পদের সংখ্যা বিজোড় হলে একটি, জোড় হলে দুটি মাঝের পদ থাকে।

### Safe Practical Task
For $(a+b)^9$, state the positions of the middle terms. Answer check: 5th and 6th.

### ⚠ Common Mistakes
- Saying there is always one middle term.
- Using $r=n/2$ when $n$ is odd.
- Ignoring a negative sign in the middle term.

### Try Yourself
Find the middle term of $(2x+1)^4$. **Answer:** $r=2$: $\binom42(4x^2)=24x^2$.

## Lesson 4: Coefficients and Special Terms
**Objective:** Find coefficients, constant terms and terms free of $x$ in varied forms.

### Key Words
- constant — ধ্রুবক
- fraction — ভগ্নাংশ
- negative — ঋণাত্মক
- equation — সমীকরণ
- verify — যাচাই করা

### Explanation
Write the general term fully, including inner coefficients and signs, then match the required power.

| Form | General term power of $x$ |
|---|---|
| $(a+bx)^n$ | $r$ |
| $\left(x+\frac{k}{x}\right)^n$ | $n-2r$ |
| $\left(x^2+\frac{k}{x}\right)^n$ | $2n-3r$ |

> বাংলা টিপস: বন্ধনীর ভেতরের সহগেরও ঘাত হয় — $(3x)^2=9x^2$, শুধু $3x^2$ নয়।

### Definition / Formula Box
Coefficient of $x^k$ is found from $T_{r+1}$ after solving the power equation for $r$; if $r$ is not an integer in range, that power does not occur.

### Worked Examples
1. Coefficient of $x^3$ in $(2-3x)^5$: $r=3$, $\binom53(4)(-27)=10\cdot(-108)=-1080$. **Answer:** $-1080$.
2. Constant term of $\left(2x-\frac1x\right)^6$: $6-2r=0$, $r=3$, $\binom63(8)(-1)=20\cdot(-8)=-160$. **Answer:** $-160$.
3. Coefficient of $x^2$ in $(1+x)^4(1+2x)^3$: from first $6x^2$, cross $4x\cdot6x=24x^2$, second $12x^2$; total $42$. **Answer:** $42$. Check second: $\binom32(4)=12$.

### Diagram
```svg-spec
Table-like diagram matching power of x expressions n-2r and 2n-3r to target power k.
```
বাংলা caption: $x$-এর ঘাত মিলিয়ে $r$-এর মান বের করা হয়।

### Safe Practical Task
Decide whether $x^5$ occurs in $\left(x+\frac1x\right)^6$. Answer check: $6-2r=5$ gives $r=0.5$, so no.

### ⚠ Common Mistakes
- Forgetting to raise inner coefficients to the power $r$.
- Losing the sign $(-1)^r$.
- Accepting a non-integer $r$.

### Try Yourself
Find the constant term of $\left(x+\frac2x\right)^4$. **Answer:** $r=2$: $\binom42(4)=24$.

## Lesson 5: Binomial Series for $|x|<1$
**Objective:** Expand $(1+x)^\alpha$ for any real $\alpha$ as an infinite series when $|x|<1$.

### Key Words
- series — ধারা
- infinite — অসীম
- valid — বৈধ
- converge — অভিসারী হওয়া
- exponent — সূচক/ঘাত

### Explanation
$$(1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+\frac{\alpha(\alpha-1)(\alpha-2)}{3!}x^3+\cdots,\quad |x|<1.$$
If $\alpha$ is a positive integer the series stops; otherwise it continues indefinitely and needs $|x|<1$.

| $\alpha$ | First terms |
|---|---|
| $-1$ | $1-x+x^2-x^3+\cdots$ |
| $-2$ | $1-2x+3x^2-4x^3+\cdots$ |
| $1/2$ | $1+\frac12x-\frac18x^2+\frac1{16}x^3-\cdots$ |
| $-1/2$ | $1-\frac12x+\frac38x^2-\frac5{16}x^3+\cdots$ |

> বাংলা টিপস: ঘাত পূর্ণসংখ্যা না হলে $|x|<1$ শর্তটি অবশ্যই লিখবে।

### Definition / Formula Box
$(1+x)^\alpha=\sum_{r=0}^{\infty}\binom{\alpha}{r}x^r$, $|x|<1$, where $\binom{\alpha}{r}=\frac{\alpha(\alpha-1)\cdots(\alpha-r+1)}{r!}$.

### Worked Examples
1. Expand $(1+2x)^{-1}$ up to $x^2$, $|x|<\frac12$. **Answer:** $1-2x+4x^2-\cdots$.
2. Expand $\sqrt{1+x}$ up to $x^2$. **Answer:** $1+\frac12x-\frac18x^2+\cdots$, $|x|<1$.
3. Coefficient of $x^3$ in $(1-x)^{-2}$: series $1+2x+3x^2+4x^3+\cdots$. **Answer:** $4$.

### Diagram
```svg-spec
Number line from -1 to 1 with open circles at ends and shaded interval between, labelled |x|<1.
```
বাংলা caption: দ্বিপদ ধারা $-1<x<1$ ব্যবধিতে বৈধ।

### Safe Practical Task
Write $(1+x)^{-1}$ up to $x^4$ and test with $x=0.1$ against $1/1.1\approx0.909$. Partial sum $1-0.1+0.01-0.001+0.0001=0.9091$.

### ⚠ Common Mistakes
- Omitting the condition $|x|<1$.
- Using the series for large $x$.
- Sign errors in $\alpha(\alpha-1)$ when $\alpha$ is fractional.

### Try Yourself
Expand $(1-3x)^{1/2}$ up to $x^2$. **Answer:** $1-\frac32x-\frac98x^2+\cdots$, $|x|<\frac13$.

## Lesson 6: Approximation, Exponential and Logarithmic Series
**Objective:** Use series for approximation and recall $e^x$ and $\ln(1+x)$ series.

### Key Words
- approximation — আসন্ন মান
- exponential — সূচকীয়
- logarithm — লগারিদম
- neglect — উপেক্ষা করা
- accuracy — নির্ভুলতা

### Explanation
For small $x$, $(1+x)^\alpha\approx1+\alpha x$. More terms give better accuracy.

| Series | Expansion | Condition |
|---|---|---|
| $e^x$ | $1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots$ | all real $x$ |
| $\ln(1+x)$ | $x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots$ | $-1<x\le1$ |
| $\ln(1-x)$ | $-\left(x+\frac{x^2}{2}+\frac{x^3}{3}+\cdots\right)$ | $-1\le x<1$ |

> বাংলা টিপস: আসন্ন মানে কয়টি পদ রাখলে তা লিখে দিলে উত্তর পরিষ্কার হয়।

### Definition / Formula Box
$e^x=\sum_{r=0}^{\infty}\frac{x^r}{r!}$; $\ln(1+x)=\sum_{r=1}^{\infty}(-1)^{r+1}\frac{x^r}{r}$ for $-1<x\le1$.

### Worked Examples
1. Approximate $\sqrt{1.02}=(1+0.02)^{1/2}\approx1+\frac12(0.02)-\frac18(0.0004)=1.01-0.00005=1.00995$. **Answer:** $\approx1.010$.
2. Approximate $(1.01)^5\approx1+5(0.01)+10(0.0001)=1.051$. **Answer:** $\approx1.051$ (exact $1.0510100501$).
3. Approximate $\ln(1.1)$ using three terms: $0.1-\frac{0.01}{2}+\frac{0.001}{3}=0.1-0.005+0.000333=0.095333$. **Answer:** $\approx0.0953$.

### Diagram
```svg-spec
Curve of sqrt(1+x) near x=0 with tangent line 1+x/2 touching at (0,1).
```
বাংলা caption: ছোট $x$-এর জন্য বক্ররেখা ও তার স্পর্শক প্রায় মিলে যায়।

### Safe Practical Task
Approximate $\sqrt{0.99}$ by $(1-0.01)^{1/2}\approx1-0.005=0.995$ and compare with a calculator if available.

### ⚠ Common Mistakes
- Approximating with large $x$ where neglected terms matter.
- Writing $\ln(1+x)$ series without its condition.
- Confusing $e^x$ coefficients $1/r!$ with $1/r$.

### Try Yourself
Write $e^{2x}$ up to $x^3$. **Answer:** $1+2x+2x^2+\frac43x^3+\cdots$.

## Summary
The binomial theorem expands $(a+b)^n$ for positive integer $n$ in $n+1$ terms. The general term finds any term, coefficient or middle term. For general exponent $\alpha$, $(1+x)^\alpha$ is an infinite series valid for $|x|<1$, useful for approximation. The exponential and logarithmic series follow similar patterns with their own conditions.

## Revision
- $(a+b)^n=\sum\binom{n}{r}a^{n-r}b^r$.
- $T_{r+1}=\binom{n}{r}a^{n-r}b^r$.
- $n$ even: one middle term; $n$ odd: two.
- $(1+x)^\alpha$ series needs $|x|<1$ unless $\alpha$ is a positive integer.
- $e^x=1+x+x^2/2!+\cdots$; $\ln(1+x)=x-x^2/2+\cdots$.

## Key Terms
Binomial coefficient, general term, middle term, independent term, binomial series, convergence condition, approximation, exponential series, logarithmic series.

## Exam Tips
- Always write $T_{r+1}$ before substituting.
- State $|x|<1$ (adjusted for inner coefficient) in series questions.
- Keep signs attached to terms throughout.
- For approximation, state how many terms you kept.

## Practice
1. Expand $(x+1)^5$. **Answer:** $x^5+5x^4+10x^3+10x^2+5x+1$.
2. Coefficient of $x^3$ in $(1+2x)^5$. **Answer:** $\binom53(8)=80$.
3. 5th term of $(2+x)^7$. **Answer:** $r=4$: $\binom74(8)x^4=280x^4$.
4. Middle term of $(x+3)^6$. **Answer:** $\binom63x^3(27)=540x^3$.
5. Constant term of $\left(x-\frac2x\right)^4$. **Answer:** $r=2$: $\binom42(4)=24$.
6. Expand $(1+x)^{-2}$ up to $x^3$. **Answer:** $1-2x+3x^2-4x^3+\cdots$, $|x|<1$.
7. Approximate $(0.99)^4$. **Answer:** $(1-0.01)^4\approx1-0.04+6(0.0001)=0.9606$.
8. Coefficient of $x^4$ in $e^{3x}$. **Answer:** $81/24=27/8$.
9. Expand $\ln(1+2x)$ up to $x^3$. **Answer:** $2x-2x^2+\frac83x^3-\cdots$, $|x|<\frac12$ (with endpoint care).
10. Find $n$ if coefficient of $x^2$ in $(1+x)^n$ is $21$. **Answer:** $n(n-1)/2=21$, $n=7$ (positive).

## MCQ
1. Coefficient of $x^3$ in $(1+x)^5$ is: a) 5 b) 10 c) 15 d) 20. **Answer: b** — $\binom53=10$.
2. Coefficient of $x^2$ in $(1+2x)^4$ is: a) 24 b) 12 c) 16 d) 32. **Answer: a** — $\binom42(4)=24$.
3. $T_{r+1}$ in $(a+b)^n$ is: a) $\binom{n}{r}a^rb^{n-r}$ b) $\binom{r}{n}a^{n-r}b^r$ c) $\binom{n}{r}a^{n-r}b^r$ d) $na^{n-r}b^r$. **Answer: c** — standard general term.
4. Middle term coefficient in $\left(x+\frac1x\right)^6$ is: a) 15 b) 10 c) 20 d) 6. **Answer: c** — $\binom63=20$.
5. $(1+x)^{-1}$ series is valid for: a) all $x$ b) $x>1$ c) $x<-1$ d) $|x|<1$. **Answer: d** — binomial series condition.
6. Coefficient of $x$ in $(1+x)^{1/2}$ is: a) $1/2$ b) $-1/2$ c) $2$ d) $1$. **Answer: a** — $\alpha=1/2$.
7. $\sqrt{1.02}$ is approximately: a) 1.02 b) 1.01 c) 0.99 d) 1.20. **Answer: b** — $1+0.01$.
8. Coefficient of $x^3$ in $e^x$ is: a) $1/3$ b) $1/2$ c) $1/6$ d) $1/24$. **Answer: c** — $1/3!$.
9. Coefficient of $x^2$ in $\ln(1+x)$ is: a) $1/2$ b) $1$ c) $2$ d) $-1/2$. **Answer: d** — alternating signs.
10. Coefficient of $x^4$ in $(2+x)^5$ is: a) 10 b) 5 c) 20 d) 32. **Answer: a** — $\binom54(2)=10$.
11. Number of terms in $(a+b)^7$ is: a) 7 b) 8 c) 6 d) 9. **Answer: b** — $n+1$.
12. Coefficient of $x^2$ in $(1-x)^{-2}$ is: a) 1 b) 2 c) 3 d) 4. **Answer: c** — $1+2x+3x^2+\cdots$.
13. If $n$ is odd, number of middle terms is: a) 0 b) 1 c) 3 d) 2. **Answer: d** — even number of terms.
14. Coefficient of $x^3$ in $(3-2x)^4$ is: a) $-96$ b) $96$ c) $-32$ d) $32$. **Answer: a** — $\binom43(3)(-8)=-96$.
15. $\ln(1-x)$ equals: a) $x-\frac{x^2}{2}+\cdots$ b) $-\left(x+\frac{x^2}{2}+\cdots\right)$ c) $1+x+\cdots$ d) $x+\frac{x^2}{2}-\cdots$. **Answer: b** — replace $x$ by $-x$ in $\ln(1+x)$.

## Short Questions
1. State the binomial theorem. **Answer:** $(a+b)^n=\sum_{r=0}^n\binom{n}{r}a^{n-r}b^r$ for positive integer $n$.
2. Why are there $n+1$ terms? **Answer:** $r$ takes values $0$ to $n$ inclusive.
3. Write $T_{r+1}$ for $(a-b)^n$. **Answer:** $\binom{n}{r}a^{n-r}(-b)^r$.
4. When does $(1+x)^\alpha$ stop? **Answer:** When $\alpha$ is a non-negative integer.
5. Condition for $(1+3x)^{-1}$ series? **Answer:** $|3x|<1$, i.e. $|x|<1/3$.
6. First three terms of $e^{-x}$? **Answer:** $1-x+x^2/2$.
7. Approximate $1/\sqrt{1.04}$. **Answer:** $(1.04)^{-1/2}\approx1-\frac12(0.04)=0.98$.
8. Sum of coefficients in $(x+y)^n$? **Answer:** Put $x=y=1$: $2^n$.

## Creative Questions
1. Consider $\left(2x-\frac1x\right)^8$ (fictional practice).
   - ক) Write the general term. **Answer:** $T_{r+1}=\binom8r(2x)^{8-r}(-1/x)^r$.
   - খ) Find the power of $x$ in $T_{r+1}$. **Answer:** $8-2r$.
   - গ) Find the constant term. **Answer:** $r=4$: $\binom84(16)(1)=70\cdot16=1120$ since $(-1)^4=1$.
   - ঘ) Is there a term in $x^3$? Justify. **Answer:** $8-2r=3$ gives $r=2.5$, not an integer, so no.
2. A student approximates $\sqrt{1.04}$ (fictional practice).
   - ক) Write as $(1+x)^\alpha$. **Answer:** $x=0.04$, $\alpha=1/2$.
   - খ) Expand up to $x^2$. **Answer:** $1+\frac12x-\frac18x^2$.
   - গ) Give the approximation. **Answer:** $1+0.02-\frac18(0.0016)=1.02-0.0002=1.0198$.
   - ঘ) Comment on accuracy. **Answer:** Next term is tiny ($\approx \frac1{16}(0.04)^3=0.000004$), so $1.0198$ is accurate to about 4 decimal places.
3. Consider $(1+ax)^n$ where coefficient of $x$ is $12$ and of $x^2$ is $54$ (fictional practice).
   - ক) Write coefficient of $x$. **Answer:** $na=12$.
   - খ) Write coefficient of $x^2$. **Answer:** $\frac{n(n-1)}2a^2=54$.
   - গ) Find $a$ and $n$. **Answer:** Divide: $\frac{(n-1)a}{2}=\frac{54}{12}=4.5$, so $(n-1)a=9$; with $na=12$, $a=3$, $n=4$.
   - ঘ) Write the full expansion. **Answer:** $(1+3x)^4=1+12x+54x^2+108x^3+81x^4$.
