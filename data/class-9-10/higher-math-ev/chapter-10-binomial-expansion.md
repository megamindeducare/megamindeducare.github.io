# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 10: Binomial Expansion

### Editorial Note
আসসালামু আলাইকুম। This chapter is original teaching material written for Megamind Educare learners. It is not copied or translated from any textbook, guidebook, or website. The main explanation is in English, with Bangla support lines to help understanding. Status: qc (quality-checked draft), not verified against an official printed edition; printed page numbers are unverified and are not claimed here. All religions are respected, every learner has equal dignity, and bullying or mocking for any reason is not acceptable in study or in class. Numerical stories, where used, are fictional practice examples.

### Chapter Introduction
Expanding $(a+b)^2$ is easy: $a^2+2ab+b^2$. Expanding $(a+b)^{10}$ by multiplying out step by step would be slow and error-prone. The binomial theorem gives a direct pattern for every term: the coefficients come from Pascal's triangle, the powers of $a$ decrease, and the powers of $b$ increase. With the general term we can pick out any single term — for example the term containing $x^5$ — without writing the whole expansion. The same idea extends, with care, to fractional and negative indices, where the expansion becomes an infinite series valid only for $|x|<1$, and this gives powerful approximations such as $\sqrt{1.02}\approx1.00995$.
> Bangla support: $(a+b)^n$-এর বিস্তৃতির সহগগুলো প্যাসকেলের ত্রিভুজ থেকে আসে। সাধারণ পদ দিয়ে পুরো বিস্তৃতি না লিখেই যেকোনো একটি পদ বের করা যায়।

### Learning Outcomes
By the end of this chapter, learners will be able to:
1. Build Pascal's triangle and read off binomial coefficients.
2. State and use the binomial theorem for a positive integer index $n$.
3. Write the general term $T_{r+1}=\binom{n}{r}a^{n-r}b^r$ and find a specified term.
4. Find the middle term (or two middle terms) of an expansion.
5. Solve coefficient problems, including finding a term independent of $x$.
6. Expand $(1+x)^n$ for fractional or negative $n$ as an infinite series.
7. State and apply the validity condition $|x|<1$ for such expansions.
8. Use binomial expansions to approximate roots and powers and estimate accuracy.

### Lesson 1: Pascal's Triangle and Binomial Coefficients
**Objective:** To construct Pascal's triangle and interpret $\binom{n}{r}$ as a coefficient.
**Key Words**
- binomial — দ্বিপদী — an expression with two terms, such as $a+b$
- coefficient — সহগ — the number multiplying a term
- Pascal's triangle — প্যাসকেলের ত্রিভুজ — triangular array of binomial coefficients
- combination notation — সমাবেশ চিহ্ন — $\binom{n}{r}=\dfrac{n!}{r!(n-r)!}$
- factorial — ফ্যাক্টরিয়াল — $n!=n(n-1)\cdots2\cdot1$, with $0!=1$

**Explanation**
Expand small powers and watch the coefficients:
$(a+b)^0=1$; $(a+b)^1=a+b$; $(a+b)^2=a^2+2ab+b^2$; $(a+b)^3=a^3+3a^2b+3ab^2+b^3$; $(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4$.
Writing only the coefficients gives Pascal's triangle. Each number is the sum of the two numbers above it, and each row begins and ends with 1.

| Row $n$ | Coefficients |
|---|---|
| 0 | 1 |
| 1 | 1, 1 |
| 2 | 1, 2, 1 |
| 3 | 1, 3, 3, 1 |
| 4 | 1, 4, 6, 4, 1 |
| 5 | 1, 5, 10, 10, 5, 1 |
| 6 | 1, 6, 15, 20, 15, 6, 1 |

The coefficient in row $n$, position $r$ (counting from $r=0$) is $\binom{n}{r}=\frac{n!}{r!(n-r)!}$. For example $\binom{6}{2}=\frac{6\times5}{2\times1}=15$. Rows are symmetric: $\binom{n}{r}=\binom{n}{n-r}$.
> Bangla support: ত্রিভুজের প্রতিটি সংখ্যা তার উপরের দুটি সংখ্যার যোগফল। $\binom{n}{r}$ মানে $n!/(r!(n-r)!)$।
> **Definition Box:** $\binom{n}{r}=\dfrac{n!}{r!(n-r)!}$ for integers $0\le r\le n$; $\binom{n}{0}=\binom{n}{n}=1$; $\binom{n}{r}=\binom{n}{n-r}$.

**Worked Examples**
1. (Fictional practice) Evaluate $\binom{7}{3}$.
Step 1: $\binom{7}{3}=\frac{7\times6\times5}{3\times2\times1}$. Step 2: Numerator $210$, denominator $6$. Step 3: $210/6=35$.
**Answer:** $35$.
2. (Fictional practice) Write row 7 of Pascal's triangle from row 6.
Step 1: Row 6 is 1, 6, 15, 20, 15, 6, 1. Step 2: Add neighbours: $1,\ 1+6=7,\ 6+15=21,\ 15+20=35,\ 20+15=35,\ 15+6=21,\ 6+1=7,\ 1$.
**Answer:** 1, 7, 21, 35, 35, 21, 7, 1.
3. (Fictional practice) Show $\binom{9}{2}=\binom{9}{7}$ by evaluating both.
Step 1: $\binom{9}{2}=\frac{9\times8}{2}=36$. Step 2: $\binom{9}{7}=\frac{9!}{7!2!}=\frac{9\times8}{2}=36$.
**Answer:** Both equal $36$.

**svg-spec:** Pascal's triangle rows 0 to 6 as centred number rows with two arrows showing $6+15=21$ in the next row; symbolic only, no person.

**Safe Practical Activity:** Build rows up to $n=8$ on paper in pairs, each learner checking one row by the addition rule. Discuss any mismatch calmly and correct it together.

**⚠ Common Mistakes**
- Counting positions from 1 instead of $r=0$, which shifts every coefficient.
- Writing $\binom{n}{r}=n!/r!$ and forgetting $(n-r)!$.
- Forgetting $0!=1$, so $\binom{n}{0}$ is wrongly taken as 0.

**Try Yourself:** Evaluate $\binom{8}{2}$ and $\binom{8}{6}$.
**Answer:** Both $28$, since $\frac{8\times7}{2}=28$ and symmetry holds.

### Lesson 2: The Binomial Theorem for a Positive Integer Index
**Objective:** To expand $(a+b)^n$ fully for positive integer $n$, handling signs and coefficients inside the brackets.
**Key Words**
- expansion — বিস্তৃতি — writing a power as a sum of terms
- term — পদ — one part of a sum
- descending powers — ক্রমহ্রাসমান ঘাত — powers decreasing step by step
- ascending powers — ক্রমবর্ধমান ঘাত — powers increasing step by step
- finite series — সসীম ধারা — a sum with a fixed number of terms

**Explanation**
For a positive integer $n$,
$(a+b)^n=\binom{n}{0}a^n+\binom{n}{1}a^{n-1}b+\binom{n}{2}a^{n-2}b^2+\cdots+\binom{n}{n}b^n$.
There are $n+1$ terms. Powers of $a$ fall from $n$ to $0$; powers of $b$ rise from $0$ to $n$; in every term the powers add to $n$. If the second term is negative, signs alternate. Coefficients inside the brackets, such as $(2x+3)^4$, must themselves be raised to the relevant power.

| Feature | In $(a+b)^n$ |
|---|---|
| Number of terms | $n+1$ |
| First term | $a^n$ |
| Last term | $b^n$ |
| Power sum in each term | $n$ |
| Coefficients | Row $n$ of Pascal's triangle |

A quick check: setting $a=b=1$ gives $(1+1)^n=2^n$, so the coefficients in row $n$ sum to $2^n$. Row 5: $1+5+10+10+5+1=32=2^5$. ✓
> Bangla support: $(a+b)^n$-এ মোট $n+1$টি পদ থাকে; প্রতিটি পদে ঘাতের যোগফল $n$। দ্বিতীয় পদ ঋণাত্মক হলে চিহ্ন একবার ধনাত্মক, একবার ঋণাত্মক হয়।
> **Formula Box:** $(a+b)^n=\sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r$ for positive integer $n$; $n+1$ terms.

**Worked Examples**
1. (Fictional practice) Expand $(x+2)^4$.
Step 1: Coefficients 1, 4, 6, 4, 1. Step 2: Terms: $x^4$, $4x^3(2)=8x^3$, $6x^2(4)=24x^2$, $4x(8)=32x$, $16$.
**Answer:** $x^4+8x^3+24x^2+32x+16$.
2. (Fictional practice) Expand $(2x-1)^3$.
Step 1: Coefficients 1, 3, 3, 1 with alternating signs. Step 2: $(2x)^3=8x^3$; $-3(2x)^2(1)=-12x^2$; $+3(2x)(1)=6x$; $-1$.
**Answer:** $8x^3-12x^2+6x-1$.
3. (Fictional practice) Expand $(1+x)^5$ and check the value at $x=1$.
Step 1: Coefficients 1, 5, 10, 10, 5, 1. Step 2: Expansion $1+5x+10x^2+10x^3+5x^4+x^5$. Step 3: At $x=1$: sum $=32=2^5$. ✓
**Answer:** $1+5x+10x^2+10x^3+5x^4+x^5$.

**svg-spec:** Bracket $(a+b)^n$ with arrows to a row of $n+1$ term boxes showing falling powers of $a$ and rising powers of $b$; symbolic only, no person.

**Safe Practical Activity:** Expand $(x+1)^3$ by direct multiplication and compare with the theorem's result term by term. Keep working tidy so a partner can follow it.

**⚠ Common Mistakes**
- Writing $(a+b)^2=a^2+b^2$, losing the middle term $2ab$.
- Forgetting to raise inner coefficients to powers, e.g. $(2x)^3\ne2x^3$; it is $8x^3$.
- Sign errors when the second term is negative.

**Try Yourself:** Expand $(x-3)^3$.
**Answer:** $x^3-9x^2+27x-27$.


### Lesson 3: The General Term
**Objective:** To use $T_{r+1}=\binom{n}{r}a^{n-r}b^r$ to find any specified term without full expansion.
**Key Words**
- general term — সাধারণ পদ — formula giving every term by choosing $r$
- specified term — নির্দিষ্ট পদ — a named term, e.g. the 4th term
- index of term — পদের ক্রম — position counted from 1
- power matching — ঘাত মেলানো — choosing $r$ so the power equals the target
- substitute — মান বসানো — replace letters by values

**Explanation**
The $(r+1)$-th term of $(a+b)^n$ is $T_{r+1}=\binom{n}{r}a^{n-r}b^r$, where $r$ runs from 0 to $n$. Note the off-by-one: the 1st term uses $r=0$, the 4th term uses $r=3$. To find the term containing a particular power of $x$, first write the general term, simplify the power of $x$ as an expression in $r$, set it equal to the target power, solve for $r$, then substitute back.

| Asked for | Use |
|---|---|
| 1st term | $r=0$ |
| 5th term | $r=4$ |
| Term in $x^k$ | Solve power equation for $r$ |
| Last term | $r=n$ |

If the power equation gives a non-integer $r$, or $r$ outside $0\le r\le n$, then no such term exists in the expansion.
> Bangla support: $(r+1)$-তম পদে $r$ এক কম ধরা হয় — যেমন ৪র্থ পদের জন্য $r=3$। নির্দিষ্ট ঘাতের পদ পেতে ঘাত সমান ধরে $r$ বের করো।
> **Formula Box:** $T_{r+1}=\binom{n}{r}a^{n-r}b^r$, $r=0,1,\dots,n$.

**Worked Examples**
1. (Fictional practice) Find the 4th term of $(x+2)^7$.
Step 1: $r=3$: $T_4=\binom{7}{3}x^{4}(2)^3$. Step 2: $\binom{7}{3}=35$, $2^3=8$. Step 3: $35\times8=280$.
**Answer:** $280x^4$.
2. (Fictional practice) Find the term in $x^5$ in $(1+2x)^9$.
Step 1: $T_{r+1}=\binom{9}{r}(2x)^r$, so power of $x$ is $r$; set $r=5$. Step 2: $\binom{9}{5}=126$, $2^5=32$. Step 3: $126\times32=4032$.
**Answer:** $4032x^5$.
3. (Fictional practice) Find the term in $x^2$ in $(x+1/x)^6$ ($x\ne0$).
Step 1: $T_{r+1}=\binom{6}{r}x^{6-r}x^{-r}=\binom{6}{r}x^{6-2r}$. Step 2: $6-2r=2\Rightarrow r=2$. Step 3: $\binom{6}{2}=15$.
**Answer:** $15x^2$.

**svg-spec:** Numbered term boxes $T_1$ to $T_{n+1}$ with $r$ values 0 to $n$ written beneath, highlighting $T_4$ with $r=3$; symbolic only, no person.

**Safe Practical Activity:** Each learner invents a "find the $k$-th term" question for $(a+b)^8$, swaps with a partner, and solves it using only the general term.

**⚠ Common Mistakes**
- Using $r$ equal to the term number instead of one less.
- Forgetting the power on inner coefficients, e.g. $(2x)^r$ giving $2^r x^r$.
- Not checking that $r$ is an integer within range.

**Try Yourself:** Find the 3rd term of $(2x-1)^6$.
**Answer:** $r=2$: $\binom{6}{2}(2x)^4(-1)^2=15\times16x^4=240x^4$.

### Lesson 4: Middle Term and Coefficient Problems
**Objective:** To find middle terms and to solve problems about coefficients, including terms independent of $x$.
**Key Words**
- middle term — মধ্যপদ — central term(s) of the expansion
- even / odd index — জোড় / বিজোড় সূচক — $n$ even gives one middle term; $n$ odd gives two
- independent of $x$ — $x$-মুক্ত পদ — term with $x^0$, a constant
- coefficient equation — সহগের সমীকরণ — equation formed by equating coefficients
- constant term — ধ্রুব পদ — term with no variable

**Explanation**
An expansion of $(a+b)^n$ has $n+1$ terms. If $n$ is even, $n+1$ is odd, so there is one middle term: the $(n/2+1)$-th term, with $r=n/2$. If $n$ is odd, $n+1$ is even, so there are two middle terms: the $((n+1)/2)$-th and $((n+3)/2)$-th terms.

| $n$ | Terms | Middle term(s) |
|---|---|---|
| 6 (even) | 7 | 4th term, $r=3$ |
| 7 (odd) | 8 | 4th and 5th terms, $r=3,4$ |
| 10 (even) | 11 | 6th term, $r=5$ |
| 9 (odd) | 10 | 5th and 6th terms, $r=4,5$ |

Coefficient problems usually start from the general term: simplify the power of $x$, match the required power to find $r$ (or match coefficients to find an unknown constant), then compute. A term independent of $x$ has total power 0.
> Bangla support: $n$ জোড় হলে একটি মধ্যপদ, $n$ বিজোড় হলে দুটি মধ্যপদ থাকে। $x$-মুক্ত পদের ক্ষেত্রে $x$-এর মোট ঘাত শূন্য ধরতে হয়।
> **Formula Box:** $n$ even: middle term $T_{n/2+1}$ ($r=n/2$). $n$ odd: middle terms $r=(n-1)/2$ and $r=(n+1)/2$.

**Worked Examples**
1. (Fictional practice) Find the middle term of $(x+2)^6$.
Step 1: $n=6$ even, middle term is 4th, $r=3$. Step 2: $T_4=\binom{6}{3}x^3(2)^3=20\times8x^3$.
**Answer:** $160x^3$.
2. (Fictional practice) Find the two middle terms of $(1+x)^7$.
Step 1: $n=7$ odd; middle terms have $r=3$ and $r=4$. Step 2: $\binom{7}{3}=35$, $\binom{7}{4}=35$.
**Answer:** $35x^3$ and $35x^4$.
3. (Fictional practice) Find the term independent of $x$ in $(x-2/x)^8$ ($x\ne0$).
Step 1: $T_{r+1}=\binom{8}{r}x^{8-r}(-2/x)^r=\binom{8}{r}(-2)^r x^{8-2r}$. Step 2: $8-2r=0\Rightarrow r=4$. Step 3: $\binom{8}{4}=70$, $(-2)^4=16$, product $1120$.
**Answer:** $1120$.

**svg-spec:** Row of 7 term boxes for $n=6$ with centre box highlighted, beside row of 8 boxes for $n=7$ with two centre boxes highlighted; symbolic only, no person.

**Safe Practical Activity:** With 11 counters in a row, find the middle counter; with 10 counters, find the two middle ones. Connect the counting to $n+1$ terms.

**⚠ Common Mistakes**
- Saying $(a+b)^7$ has one middle term; it has 8 terms, so two middle terms.
- Dropping the sign of $(-2)^r$ in coefficient problems.
- Setting the power to 1 instead of 0 for the $x$-independent term.

**Try Yourself:** Find the middle term of $(1+2x)^8$.
**Answer:** $r=4$: $\binom{8}{4}(2x)^4=70\times16x^4=1120x^4$.


### Lesson 5: Fractional and Negative Index — Validity $|x|<1$
**Objective:** To expand $(1+x)^n$ for fractional or negative $n$ as an infinite series and state where it is valid.
**Key Words**
- infinite series — অসীম ধারা — a sum continuing without end
- validity — বৈধতা — the range of $x$ where the series works
- converge — অভিসারী হওয়া — terms shrink so the sum settles to a value
- diverge — অপসারী হওয়া — terms do not shrink; no finite sum
- general coefficient — সাধারণ সহগ — $n(n-1)(n-2)\cdots/r!$ pattern

**Explanation**
The binomial pattern continues beyond positive integers. For any real $n$,
$(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\frac{n(n-1)(n-2)}{3!}x^3+\cdots$.
If $n$ is a positive integer, a factor $(n-n)=0$ eventually appears and the series stops. Otherwise it never stops, and it gives the correct value only when $|x|<1$, so that terms shrink towards zero. For $|x|\ge1$ (and $n$ not a positive integer) the series does not converge to $(1+x)^n$ and must not be used.

| Expansion | First terms | Valid for |
|---|---|---|
| $(1+x)^{-1}$ | $1-x+x^2-x^3+\cdots$ | $|x|<1$ |
| $(1+x)^{-2}$ | $1-2x+3x^2-4x^3+\cdots$ | $|x|<1$ |
| $(1+x)^{1/2}$ | $1+\frac12x-\frac18x^2+\frac1{16}x^3-\cdots$ | $|x|<1$ |
| $(1-x)^{1/2}$ | $1-\frac12x-\frac18x^2-\frac1{16}x^3-\cdots$ | $|x|<1$ |

Check $(1+x)^{1/2}$ coefficients: $n=1/2$; $x^2$ coefficient $=\frac{(1/2)(-1/2)}{2}=-\frac18$; $x^3$ coefficient $=\frac{(1/2)(-1/2)(-3/2)}{6}=\frac{3/8}{6}=\frac1{16}$. ✓ To expand $(a+b)^n$ with general $a$, factor out $a^n$: $(a+b)^n=a^n(1+b/a)^n$, valid when $|b/a|<1$.
> Bangla support: ভগ্নাংশ বা ঋণাত্মক সূচকে বিস্তৃতি অসীম হয় এবং শুধু $|x|<1$ হলে বৈধ। এই শর্ত না মিললে ধারাটি ব্যবহার করা যাবে না।
> **Formula Box:** $(1+x)^n=1+nx+\dfrac{n(n-1)}{2!}x^2+\dfrac{n(n-1)(n-2)}{3!}x^3+\cdots$, valid for $|x|<1$ when $n$ is not a positive integer.

**Worked Examples**
1. (Fictional practice) Expand $(1+2x)^{-1}$ up to the term in $x^3$, stating validity.
Step 1: Replace $x$ by $2x$ in $1-x+x^2-x^3+\cdots$: $1-2x+4x^2-8x^3+\cdots$. Step 2: Need $|2x|<1$.
**Answer:** $1-2x+4x^2-8x^3+\cdots$, valid for $|x|<1/2$.
2. (Fictional practice) Expand $(1-x)^{-2}$ up to $x^2$.
Step 1: $n=-2$: $1+(-2)(-x)+\frac{(-2)(-3)}{2}(-x)^2$. Step 2: $=1+2x+3x^2$.
**Answer:** $1+2x+3x^2+\cdots$, valid for $|x|<1$.
3. (Fictional practice) Expand $\sqrt{4+x}$ up to $x^2$, stating validity.
Step 1: $\sqrt{4+x}=2\sqrt{1+x/4}=2(1+x/4)^{1/2}$. Step 2: $=2\left[1+\frac12\cdot\frac{x}{4}-\frac18\cdot\frac{x^2}{16}+\cdots\right]=2+\frac{x}{4}-\frac{x^2}{64}+\cdots$. Step 3: Need $|x/4|<1$.
**Answer:** $2+\dfrac{x}{4}-\dfrac{x^2}{64}+\cdots$, valid for $|x|<4$.

**svg-spec:** Curve $y=(1+x)^{-1}$ with shaded vertical band $-1<x<1$ marked "series valid" and outside region marked "not valid"; symbolic only, no person.

**Safe Practical Activity:** Compute partial sums of $1-\frac12+\frac14-\frac18+\cdots$ for $x=1/2$ in $(1+x)^{-1}$ and watch them approach $2/3$. Compare respectfully with a partner's sums.

**⚠ Common Mistakes**
- Using the infinite series for $|x|\ge1$, where it diverges.
- Forgetting to adjust validity when $x$ is replaced by $2x$ or $x/4$.
- Sign errors in coefficients when $n$ is negative or fractional.

**Try Yourself:** Expand $(1+3x)^{1/2}$ up to $x^2$ and state validity.
**Answer:** $1+\frac32x-\frac98x^2+\cdots$, valid for $|3x|<1$, i.e. $|x|<1/3$.

### Lesson 6: Approximations Using Binomial Expansion
**Objective:** To approximate roots and powers with a few terms of a binomial series and judge accuracy.
**Key Words**
- approximation — আসন্ন মান — a value close to the true value
- error — ত্রুটি — difference between approximation and true value
- significant figures — অর্থপূর্ণ অঙ্ক — digits that carry reliable information
- small quantity — ক্ষুদ্র রাশি — a number with $|x|$ much less than 1
- neglect — উপেক্ষা করা — drop very small higher terms

**Explanation**
When $|x|$ is small, higher powers $x^2, x^3,\dots$ become tiny, so two or three terms of $(1+x)^n$ already give a good approximation. The strategy is to rewrite the target as a known perfect power times $(1+x)^n$ with small $x$. For example, $\sqrt{1.02}=(1+0.02)^{1/2}$ with $x=0.02$, and $x^2=0.0004$ is already small.

| Target | Rewrite | $x$ |
|---|---|---|
| $\sqrt{1.02}$ | $(1+0.02)^{1/2}$ | $0.02$ |
| $1/0.99$ | $(1-0.01)^{-1}$ | $-0.01$ |
| $\sqrt{102}$ | $10(1+0.02)^{1/2}$ | $0.02$ |
| $(1.001)^5$ | $(1+0.001)^5$ | $0.001$ |

Accuracy improves with more terms and with smaller $|x|$. A sensible check is to square an approximate square root and compare with the original number.
> Bangla support: $x$ খুব ছোট হলে প্রথম দুই-তিনটি পদেই ভালো আসন্ন মান পাওয়া যায়। বর্গ করে যাচাই করলে নির্ভুলতা বোঝা যায়।
> **Formula Box:** For small $|x|$: $(1+x)^n\approx1+nx+\dfrac{n(n-1)}{2}x^2$; smaller $|x|$ and more terms give better accuracy.

**Worked Examples**
1. (Fictional practice) Approximate $\sqrt{1.02}$ to 5 decimal places.
Step 1: $(1+0.02)^{1/2}\approx1+\frac12(0.02)-\frac18(0.02)^2$. Step 2: $=1+0.01-\frac18(0.0004)=1.01-0.00005=1.00995$. Step 3: Check: $1.00995^2\approx1.019999$, very close to $1.02$. ✓
**Answer:** $\sqrt{1.02}\approx1.00995$.
2. (Fictional practice) Approximate $1/1.03$ using three terms.
Step 1: $(1+0.03)^{-1}\approx1-0.03+(0.03)^2$. Step 2: $=1-0.03+0.0009=0.9709$. Step 3: True value $1/1.03\approx0.97087$, so error is about $0.00003$.
**Answer:** $1/1.03\approx0.9709$.
3. (Fictional practice) Approximate $\sqrt{50}$ by writing $50=49(1+1/49)$.
Step 1: $\sqrt{50}=7(1+1/49)^{1/2}\approx7\left[1+\frac12\cdot\frac1{49}-\frac18\cdot\frac1{49^2}\right]$. Step 2: Inside: $1+0.010204-0.000052\approx1.010152$. Step 3: $7\times1.010152\approx7.07107$. True $\sqrt{50}\approx7.07107$. ✓
**Answer:** $\sqrt{50}\approx7.0711$ (4 decimal places).

**svg-spec:** Bar chart of term sizes $1$, $0.01$, $0.00005$ for $\sqrt{1.02}$ showing rapidly shrinking terms; symbolic only, no person.

**Safe Practical Activity:** Approximate $\sqrt{1.04}$ with two terms, then square your answer and compare with 1.04. Discuss with a partner whether a third term is needed.

**⚠ Common Mistakes**
- Choosing $x$ that is not small, so neglected terms are still large.
- Rounding too early and losing the small correction term.
- Claiming more decimal places than the neglected terms justify.

**Try Yourself:** Approximate $(1.01)^{-2}$ using terms up to $x^2$.
**Answer:** $(1+0.01)^{-2}\approx1-2(0.01)+3(0.01)^2=1-0.02+0.0003=0.9803$.

### Chapter Summary
Pascal's triangle lists the coefficients $\binom{n}{r}=\frac{n!}{r!(n-r)!}$, each the sum of the two above it. For positive integer $n$, $(a+b)^n$ expands into $n+1$ terms with general term $T_{r+1}=\binom{n}{r}a^{n-r}b^r$; powers of $a$ fall, powers of $b$ rise, and each term's powers sum to $n$. Even $n$ gives one middle term ($r=n/2$); odd $n$ gives two. Coefficient problems match powers in the general term, including the $x$-independent term where the total power is 0. For fractional or negative $n$, $(1+x)^n$ becomes an infinite series valid only for $|x|<1$; factoring out a leading power extends this to $(a+b)^n$ with $|b/a|<1$. With small $|x|$, a few terms give accurate approximations to roots and reciprocals.

### Revision Notes
- Term number $=$ $r+1$; the 4th term uses $r=3$.
- Row $n$ coefficients sum to $2^n$; rows are symmetric.
- Inner coefficients get powers too: $(2x)^r=2^r x^r$; watch alternating signs.
- $n$ even: one middle term. $n$ odd: two middle terms.
- $x$-independent term: set total power of $x$ to 0 and solve for $r$.
- Infinite series: always state validity, adjusting for replacements like $2x$ or $x/4$.
- Approximations: rewrite with small $x$, keep enough terms, and verify by squaring or multiplying back.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Binomial | দ্বিপদী | Two-term expression |
| Coefficient | সহগ | Number multiplying a term |
| Pascal's triangle | প্যাসকেলের ত্রিভুজ | Array of binomial coefficients |
| Factorial | ফ্যাক্টরিয়াল | $n!=n(n-1)\cdots1$ |
| General term | সাধারণ পদ | $T_{r+1}=\binom{n}{r}a^{n-r}b^r$ |
| Middle term | মধ্যপদ | Central term(s) of expansion |
| Independent of $x$ | $x$-মুক্ত | Constant term, power 0 |
| Infinite series | অসীম ধারা | Endless sum for non-integer $n$ |
| Validity | বৈধতা | $|x|<1$ condition |
| Approximation | আসন্ন মান | Close estimated value |

### Exam Tips
- Write the general term first in every "find the term/coefficient" question; it earns method marks.
- Check $r$ is an integer between 0 and $n$ before computing a coefficient.
- For middle-term questions, first state the number of terms, $n+1$.
- Always attach the validity condition to infinite expansions; it is often a separate mark.
- In approximation questions, show the rewrite (e.g. $\sqrt{102}=10\sqrt{1.02}$) before expanding.
- Keep fractions exact until the final line, then round as asked.


### Practice Exercises
Solve each problem. (Fictional practice numbers where a story is used.)
1. Expand $(x+1)^6$.
**Answer:** $x^6+6x^5+15x^4+20x^3+15x^2+6x+1$.
2. Find the coefficient of $x^3$ in $(1+3x)^5$.
**Answer:** $\binom{5}{3}3^3=10\times27=270$.
3. Find the 5th term of $(2-x)^8$.
**Answer:** $r=4$: $\binom{8}{4}2^4(-x)^4=70\times16x^4=1120x^4$.
4. Find the middle term of $(x+1/x)^{10}$ ($x\ne0$).
**Answer:** $r=5$: $\binom{10}{5}x^5x^{-5}=252$.
5. Find the term independent of $x$ in $(2x-1/x)^6$ ($x\ne0$).
**Answer:** $T_{r+1}=\binom{6}{r}(2x)^{6-r}(-1/x)^r$; power $6-2r=0\Rightarrow r=3$; term $=\binom{6}{3}2^3(-1)^3=20\times8\times(-1)=-160$.
6. Expand $(1-x)^{-1}$ up to $x^3$ and state validity.
**Answer:** $1+x+x^2+x^3+\cdots$, valid for $|x|<1$.
7. Expand $(1+4x)^{1/2}$ up to $x^2$ and state validity.
**Answer:** $1+2x-2x^2+\cdots$, since $\frac12(4x)=2x$ and $-\frac18(4x)^2=-2x^2$; valid for $|x|<1/4$.
8. Approximate $\sqrt{1.06}$ using terms up to $x^2$.
**Answer:** $1+\frac12(0.06)-\frac18(0.06)^2=1+0.03-0.00045=1.02955$.
9. The coefficient of $x^2$ in $(1+kx)^6$ is 60. Find $k$ (positive value).
**Answer:** $\binom{6}{2}k^2=15k^2=60\Rightarrow k^2=4\Rightarrow k=2$.
10. Find the two middle terms of $(a+b)^9$.
**Answer:** $r=4$: $\binom{9}{4}a^5b^4=126a^5b^4$; $r=5$: $\binom{9}{5}a^4b^5=126a^4b^5$.

### MCQ
Choose the correct option.
1. $\binom{6}{2}$ equals —
a) 12  b) 30  c) 15  d) 20
**Answer: c** — $\frac{6\times5}{2}=15$.
2. The number of terms in $(a+b)^{12}$ is —
a) 12  b) 13  c) 11  d) 24
**Answer: b** — $n+1=13$ terms.
3. The coefficient of $x^2$ in $(1+x)^7$ is —
a) 21  b) 7  c) 35  d) 14
**Answer: a** — $\binom{7}{2}=21$.
4. The middle term of $(1+x)^{10}$ is the —
a) 5th term  b) 10th term  c) 11th term  d) 6th term
**Answer: d** — $r=n/2=5$, so term number $r+1=6$.
5. $(1+x)^{-1}$ expanded as a series is valid when —
a) all $x$  b) $x>1$  c) $|x|<1$  d) $x\ne0$
**Answer: c** — infinite binomial series needs $|x|<1$.
6. The 3rd term of $(x+2)^5$ is —
a) $40x^3$  b) $10x^3$  c) $20x^4$  d) $80x^2$
**Answer: a** — $r=2$: $\binom{5}{2}x^3(2)^2=10\times4x^3=40x^3$.
7. The sum of coefficients in $(1+x)^8$ is —
a) 128  b) 256  c) 64  d) 512
**Answer: b** — row sum $2^8=256$.
8. The term independent of $x$ in $(x+1/x)^4$ is —
a) 4  b) 1  c) 16  d) 6
**Answer: d** — $r=2$: $\binom{4}{2}=6$.
9. In $(1-x)^{1/2}$, the coefficient of $x^2$ is —
a) $-1/8$  b) $1/8$  c) $-1/2$  d) $3/8$
**Answer: a** — $-\frac18(-x)^2$ contributes $-\frac18x^2$.
10. $\binom{9}{7}$ equals —
a) 72  b) 63  c) 36  d) 18
**Answer: c** — $\binom{9}{7}=\binom{9}{2}=\frac{9\times8}{2}=36$.
11. The coefficient of $x^4$ in $(1+2x)^6$ is —
a) 15  b) 240  c) 60  d) 120
**Answer: b** — $\binom{6}{4}2^4=15\times16=240$.
12. $(1+2x)^{-2}$ as a series is valid when —
a) $|x|<2$  b) all $x$  c) $|x|>1/2$  d) $|x|<1/2$
**Answer: d** — need $|2x|<1$.
13. Using $(1+x)^{1/2}\approx1+\frac{x}{2}$, $\sqrt{1.04}$ is approximately —
a) 1.02  b) 1.04  c) 1.2  d) 1.004
**Answer: a** — $1+\frac{0.04}{2}=1.02$.
14. The general term of $(a+b)^n$ is —
a) $\binom{n}{r}a^rb^{n-r}$  b) $\binom{n}{r}a^{n-r}b^r$  c) $na^{n-r}b^r$  d) $\binom{n}{r}(ab)^r$
**Answer: b** — $T_{r+1}=\binom{n}{r}a^{n-r}b^r$.
15. How many middle terms does $(a+b)^{15}$ have?
a) 1  b) 0  c) 2  d) 3
**Answer: c** — $n$ odd gives 16 terms and two middle terms.

### Short Questions
1. Why does $(1+x)^n$ stop after $n+1$ terms when $n$ is a positive integer?
**Answer:** The coefficient factor $(n-r)$ becomes zero when $r=n+1$ is reached in the pattern $n(n-1)\cdots$, so all later terms vanish.
2. State Pascal's rule in symbols.
**Answer:** $\binom{n}{r}=\binom{n-1}{r-1}+\binom{n-1}{r}$.
3. Write the first three terms of $(1+x)^{-3}$.
**Answer:** $1-3x+6x^2+\cdots$, since $\frac{(-3)(-4)}{2}=6$; valid for $|x|<1$.
4. Find $r$ for the term in $x^7$ in $(1+x)^{10}$.
**Answer:** Power of $x$ equals $r$, so $r=7$; the term is $\binom{10}{7}x^7=120x^7$.
5. Why must $|x|<1$ hold for $(1+x)^{1/2}$ series?
**Answer:** Otherwise terms do not shrink to zero, the infinite sum does not settle, and it does not equal $\sqrt{1+x}$.
6. Find the coefficient of $x$ in $(2+x)^5$.
**Answer:** $r=4$: $\binom{5}{4}2^{1}x=5\times2x=10x$, so coefficient is 10.
7. (Fictional practice) A fictional pattern has row sums 1, 2, 4, 8, … Predict the sum for row 10.
**Answer:** Row $n$ sums to $2^n$, so row 10 sums to $2^{10}=1024$ (fictional practice context).
8. Give one advantage of the general term over full expansion.
**Answer:** It finds a single specified term directly, saving time and reducing arithmetic errors, especially for large $n$.

### Creative Questions
**Creative Question 1**
Stimulus: Consider the expansion of $(2x-3)^7$.
a) How many terms does the expansion have?
**Answer:** $7+1=8$ terms.
b) Find the 4th term.
**Answer:** $r=3$: $\binom{7}{3}(2x)^4(-3)^3=35\times16x^4\times(-27)=-15120x^4$.
c) Find the two middle terms.
**Answer:** $n=7$ odd, $r=3$ and $r=4$. $r=3$ term is $-15120x^4$ (from b). $r=4$: $\binom{7}{4}(2x)^3(-3)^4=35\times8x^3\times81=22680x^3$.
d) Find the sum of all coefficients in the expansion.
**Answer:** Set $x=1$: $(2-3)^7=(-1)^7=-1$.

**Creative Question 2**
Stimulus: Consider $(x^2+1/x)^9$ for $x\ne0$.
a) Write the general term simplified as a power of $x$.
**Answer:** $T_{r+1}=\binom{9}{r}(x^2)^{9-r}(1/x)^r=\binom{9}{r}x^{18-3r}$.
b) Find the term in $x^9$.
**Answer:** $18-3r=9\Rightarrow r=3$; term $=\binom{9}{3}x^9=84x^9$.
c) Is there a term independent of $x$? Justify.
**Answer:** Need $18-3r=0\Rightarrow r=6$, which is a valid integer in range, so yes: $\binom{9}{6}=84$.
d) Is there a term in $x^5$? Justify.
**Answer:** $18-3r=5\Rightarrow r=13/3$, not an integer, so no term in $x^5$ exists; powers present are $18,15,12,9,6,3,0,-3,-6,-9$.

**Creative Question 3**
Stimulus: (Fictional practice) A fictional measuring device needs $\sqrt{102}$ and $1/0.98$ estimated without a calculator.
a) Rewrite $\sqrt{102}$ in the form $10(1+x)^{1/2}$ and give $x$.
**Answer:** $\sqrt{102}=\sqrt{100\times1.02}=10(1+0.02)^{1/2}$, so $x=0.02$.
b) Estimate $\sqrt{102}$ using terms up to $x^2$.
**Answer:** $10\left[1+\frac12(0.02)-\frac18(0.02)^2\right]=10(1.00995)=10.0995$.
c) Estimate $1/0.98$ using $(1-0.02)^{-1}$ up to $x^2$ form.
**Answer:** $(1-0.02)^{-1}\approx1+0.02+(0.02)^2=1.0204$. True value $\approx1.02041$, so the estimate is accurate to about $0.00001$.
d) Explain why these estimates are reliable, and when the same method would fail.
**Answer:** Here $|x|=0.02$ is small, so $x^3$ terms are about $8\times10^{-6}$ and neglecting them causes tiny error; also $|x|<1$ so the series is valid. If $|x|\ge1$, the infinite series diverges and the method fails; if $x$ is only moderately small, many terms would be needed.
