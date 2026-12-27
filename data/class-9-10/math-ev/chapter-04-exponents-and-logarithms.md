# Class 9-10 — Mathematics (English Version)
## Chapter 4: Exponents and Logarithms

### Editorial Note
আসসালামু আলাইকুম। এই অধ্যায়টি Megamind Educare-এর নিজস্ব ভাষায় লেখা original content; মূল বই হুবহু অনুকরণ করা হয়নি এবং এটি Bangla Version-এর অনুবাদ-কপিও নয়। সূত্র: NCTB 2026 curriculum; English Version-এর table of contents যাচাই করে দেখা হয়েছে বইটিতে মোট 17 chapters আছে এবং এটি Chapter 4। ছাপা বইয়ের পৃষ্ঠা নম্বর (printed page numbers) unverified, তাই এখানে কোনো পৃষ্ঠা নম্বর দাবি করা হয়নি। Lesson-এর নামগুলো সম্পাদকীয় (editorial), শেখার সুবিধার জন্য দেওয়া। সব উদাহরণ ও সংখ্যা নিজের বানানো; কাল্পনিক practice পরিস্থিতি সেভাবেই চিহ্নিত। Status: qc।

### Chapter Introduction
Repeated multiplication appears everywhere: a cell dividing again and again, money growing year after year, or the area of a square whose side keeps doubling. Writing $2\times2\times2\times2\times2$ is slow, so mathematics uses a short form — an **exponent** (সূচক). The reverse question is just as important: "2 raised to what power gives 32?" The answer to that question is a **logarithm** (লগারিদম). In this chapter we first master the laws of exponents, then meet logarithms as the inverse operation, learn their laws, and finally use both to solve equations and describe growth.

### Learning Outcomes
After finishing this chapter, the learner will be able to—
1. explain the meaning of base, exponent and power, and expand a power as repeated multiplication;
2. apply the product and quotient laws of exponents correctly;
3. use zero, negative and fractional exponents and the power-of-a-power law;
4. simplify exponential expressions and solve simple exponential equations with equal bases;
5. convert between exponential form and logarithmic form;
6. distinguish common logarithms (base 10) from natural logarithms (base $e$) and state their domains;
7. apply the product, quotient, power and change-of-base laws of logarithms;
8. solve simple logarithmic equations, reject invalid roots, and use exponents/logarithms in growth-type problems.

---

## Lesson 1: Meaning of Exponents — Product and Quotient Laws

**Objective:** To read $a^n$ correctly and multiply or divide powers that have the same base.

**Key Words:** exponent / index = সূচক; base = ভিত্তি; power = ঘাত / শক্তি; repeated multiplication = বারবার গুণ; quotient = ভাগফল।

**Detailed Explanation**

In $2^5$, the number 2 is the **base** and 5 is the **exponent**. It means 2 multiplied by itself 5 times: $2^5=2\times2\times2\times2\times2=32$. The exponent counts *how many factors* there are; it does not tell us to multiply the base by the exponent ($2^5\neq10$).

When powers of the *same base* are multiplied, the factors simply join together, so we add the exponents. When they are divided, common factors cancel, so we subtract the exponents.

| Operation | Example expanded | Result | Law |
|---|---|---|---|
| $3^4\times3^2$ | $(3\times3\times3\times3)\times(3\times3)$ | $3^6=729$ | add exponents |
| $5^7\div5^4$ | seven 5s divided by four 5s | $5^3=125$ | subtract exponents |
| $2^3\times2^3$ | three 2s joined with three 2s | $2^6=64$ | add exponents |

The laws need the same base. $2^3\times3^2$ cannot be merged into one power; calculate each part: $8\times9=72$.

**বাংলা সহায়তা:** সূচক মানে ভিত্তিকে কতবার নিজে নিজে গুণ করা হয়েছে। একই ভিত্তির ঘাত গুণ করলে সূচক যোগ হয়, ভাগ করলে সূচক বিয়োগ হয়। ভিত্তি আলাদা হলে এই নিয়ম খাটে না।

> **Definition/Formula Box**
> - $a^n=\underbrace{a\times a\times\cdots\times a}_{n\text{ factors}}$ for a positive integer $n$.
> - Product law: $a^m\times a^n=a^{m+n}$.
> - Quotient law: $\dfrac{a^m}{a^n}=a^{m-n}$ ($a\neq0$).

**Worked Examples**

1. Find the value of $4^3$.
   - Step 1: Expand: $4^3=4\times4\times4$.
   - Step 2: $4\times4=16$, and $16\times4=64$.
   - **Answer:** $64$. Check: $64\div4=16=4^2$. ✓
2. Simplify $2^4\times2^3$ and evaluate.
   - Step 1: Same base 2, so add exponents: $2^{4+3}=2^7$.
   - Step 2: $2^7=128$.
   - **Answer:** $128$. Check: $2^4=16$, $2^3=8$, $16\times8=128$. ✓
3. Simplify $\dfrac{7^6}{7^4}$.
   - Step 1: Same base 7, so subtract exponents: $7^{6-4}=7^2$.
   - Step 2: $7^2=49$.
   - **Answer:** $49$. Check: $7^4=2401$ and $2401\times49=117{,}649=7^6$. ✓

```svg-spec
Figure: Factor-joining diagram for the product law (symbolic, no faces).
- Left box: "3^4" with four small circles each labelled 3 underneath.
- Plus sign, then right box: "3^2" with two small circles each labelled 3.
- Arrow to a wide box: "3^6 = 729" with six circles in one row.
- Caption: "Same base: factors join, exponents add (4 + 2 = 6)."
- Colours: dark blue boxes, orange circles.
```

**Safe Practical Task:** On paper, write the doubling sequence $2^1,2^2,\dots,2^{10}$ by doubling each time. Then check two of them by expanding the multiplication. Note how fast the numbers grow.

**⚠ Common Mistakes**
- Writing $2^5=2\times5=10$ instead of repeated multiplication.
- Multiplying exponents in $a^m\times a^n$ instead of adding them.
- Applying the laws when the bases are different.

**Try Yourself:** Evaluate $3^5$ and simplify $x^8\div x^3$.
**Answer:** $3^5=243$; $x^{8-3}=x^5$ ($x\neq0$).

---

## Lesson 2: Zero, Negative and Fractional Exponents

**Objective:** To give sensible meanings to $a^0$, $a^{-n}$ and $a^{1/n}$, and to use the power-of-a-power law.

**Key Words:** zero exponent = শূন্য সূচক; negative exponent = ঋণাত্মক সূচক; fractional exponent = ভগ্নাংশ সূচক; reciprocal = বিপরীত ভগ্নাংশ (উল্টো); root = মূল।

**Detailed Explanation**

The laws of Lesson 1 force these new meanings. Since $\dfrac{a^m}{a^m}=1$ and also $a^{m-m}=a^0$, we must have $a^0=1$ (for $a\neq0$). Similarly $a^{-n}=\dfrac{1}{a^n}$ keeps the quotient law working. A fractional exponent means a root: $a^{1/2}=\sqrt a$ and $a^{1/3}=\sqrt[3]a$, because $(a^{1/2})^2$ must equal $a$. In general $a^{m/n}=(\sqrt[n]a)^m$.

| Form | Meaning | Example | Value |
|---|---|---|---|
| $a^0$ | 1 ($a\neq0$) | $9^0$ | $1$ |
| $a^{-n}$ | $\dfrac1{a^n}$ | $2^{-3}=\dfrac1{2^3}$ | $\dfrac18$ |
| $a^{1/2}$ | $\sqrt a$ | $16^{1/2}$ | $4$ |
| $a^{2/3}$ | $(\sqrt[3]a)^2$ | $8^{2/3}=2^2$ | $4$ |
| $(a^m)^n$ | $a^{mn}$ | $(3^2)^3=3^6$ | $729$ |

**বাংলা সহায়তা:** শূন্য সূচক মানে মান ১ (ভিত্তি শূন্য না হলে)। ঋণাত্মক সূচক মানে ভগ্নাংশের উল্টো রূপ, আর ভগ্নাংশ সূচক মানে মূল (root)। ঘাতের উপর ঘাত থাকলে সূচক দুটি গুণ হয়।

> **Definition/Formula Box**
> - $a^0=1$ ($a\neq0$); $\quad a^{-n}=\dfrac{1}{a^n}$ ($a\neq0$).
> - $a^{1/n}=\sqrt[n]{a}$; $\quad a^{m/n}=(\sqrt[n]{a})^m$.
> - Power of a power: $(a^m)^n=a^{mn}$. Also $(ab)^n=a^nb^n$.

**Worked Examples**

1. Evaluate $5^{-2}$.
   - Step 1: Negative exponent means reciprocal: $5^{-2}=\dfrac1{5^2}$.
   - Step 2: $5^2=25$, so the value is $\dfrac1{25}$.
   - **Answer:** $\dfrac1{25}$. Check: $5^2\times5^{-2}=5^0=1$ and $25\times\frac1{25}=1$. ✓
2. Simplify $(3^2)^3$.
   - Step 1: Power of a power: multiply exponents, $3^{2\times3}=3^6$.
   - Step 2: $3^6=729$.
   - **Answer:** $729$. Check: $3^2=9$ and $9^3=729$. ✓
3. Evaluate $27^{2/3}$.
   - Step 1: Denominator 3 means cube root: $\sqrt[3]{27}=3$.
   - Step 2: Numerator 2 means square it: $3^2=9$.
   - **Answer:** $9$. Check: $9^{3/2}=(\sqrt9)^3=3^3=27$. ✓

```svg-spec
Figure: Exponent ladder for base 2 (symbolic, no faces).
- Vertical steps labelled from top: 2^3=8, 2^2=4, 2^1=2, 2^0=1, 2^-1=1/2, 2^-2=1/4.
- Downward arrow on the left labelled "divide by 2 each step".
- Highlight the 2^0=1 step in orange; others in dark blue.
- Caption: "The pattern forces 2^0 = 1 and negative exponents to be fractions."
```

**Safe Practical Task:** Make a table of $10^3,10^2,10^1,10^0,10^{-1},10^{-2}$ and write each as a decimal. Observe where the decimal point moves.

**⚠ Common Mistakes**
- Thinking $a^0=0$; it equals 1.
- Thinking $2^{-3}=-8$; a negative exponent gives a fraction, not a negative number.
- Adding exponents in $(a^m)^n$ instead of multiplying them.

**Try Yourself:** Evaluate $4^{-1/2}$.
**Answer:** $\dfrac1{\sqrt4}=\dfrac12$.

---

## Lesson 3: Simplifying Expressions and Solving Exponential Equations

**Objective:** To simplify mixed exponential expressions and solve equations by making the bases equal.

**Key Words:** simplify = সরল করা; equation = সমীকরণ; equal bases = সমান ভিত্তি; unknown = অজ্ঞাত রাশি; substitute = মান বসানো।

**Detailed Explanation**

Simplification means using every law together and leaving one power of each base, usually with positive exponents. For equations, the key idea is: if $a^m=a^n$ with $a>0$, $a\neq1$, then $m=n$. So we rewrite both sides as powers of the same base and compare exponents.

| Task | First move | Then |
|---|---|---|
| $(2a^3)^2$ | square each factor: $2^2\times(a^3)^2$ | $4a^6$ |
| $\dfrac{x^5y^3}{x^2y}$ | subtract exponents base by base | $x^3y^2$ |
| $2^{x+1}=32$ | write $32=2^5$ | $x+1=5$ |
| $9^x=27$ | write both as powers of 3: $3^{2x}=3^3$ | $2x=3$ |

**বাংলা সহায়তা:** সরল করার সময় প্রতিটি ভিত্তির জন্য একটি মাত্র ঘাত রাখো। সমীকরণে দুই পাশের ভিত্তি একই করে নিলে সূচক দুটি সমান ধরা যায় — এটাই মূল কৌশল।

> **Definition/Formula Box**
> - If $a^m=a^n$ ($a>0$, $a\neq1$) then $m=n$.
> - $(ab)^n=a^nb^n$; $\quad\left(\dfrac{a}{b}\right)^n=\dfrac{a^n}{b^n}$ ($b\neq0$).
> - Final answers are usually written with positive exponents.

**Worked Examples**

1. Simplify $(2a^3)^2$.
   - Step 1: Square every factor inside: $2^2\times(a^3)^2$.
   - Step 2: $2^2=4$ and $(a^3)^2=a^6$.
   - **Answer:** $4a^6$. Check with $a=1$: $(2)^2=4$ and $4\times1=4$. ✓
2. Solve $2^{x+1}=32$.
   - Step 1: Write 32 as a power of 2: $32=2^5$, so $2^{x+1}=2^5$.
   - Step 2: Equal bases give $x+1=5$, hence $x=4$.
   - **Answer:** $x=4$. Check: $2^{4+1}=2^5=32$. ✓
3. Solve $3^{2x}=81$.
   - Step 1: $81=3^4$, so $3^{2x}=3^4$.
   - Step 2: $2x=4$, hence $x=2$.
   - **Answer:** $x=2$. Check: $3^{2\times2}=3^4=81$. ✓

```svg-spec
Figure: Balance diagram for equal bases (symbolic, no faces).
- A balance beam with left pan labelled "2^(x+1)" and right pan labelled "32 = 2^5".
- Below the beam, an arrow to a box: "same base 2, so x + 1 = 5, x = 4".
- Colours: dark blue pans, orange beam; caption explains the equal-base idea.
```

**Safe Practical Task:** Invent (কাল্পনিক practice) three equations of the form $2^x=\text{(a power of 2)}$, swap with a partner, solve, and verify each answer by substitution.

**⚠ Common Mistakes**
- Squaring only part of a bracket: $(2a^3)^2\neq2a^6$; the 2 must also be squared.
- Equating exponents before the bases are made equal.
- Forgetting to check the solution by substitution.

**Try Yourself:** Solve $5^x=125$.
**Answer:** $125=5^3$, so $x=3$. Check: $5^3=125$. ✓

---

## Lesson 4: Logarithms — Definition and Forms

**Objective:** To define a logarithm as the inverse of a power and convert fluently between the two forms.

**Key Words:** logarithm = লগারিদম; inverse operation = বিপরীত প্রক্রিয়া; common logarithm = সাধারণ লগ (ভিত্তি ১০); natural logarithm = স্বাভাবিক লগ (ভিত্তি $e$); domain = সংজ্ঞার ক্ষেত্র।

**Detailed Explanation**

$2^5=32$ says "2 to the power 5 is 32". The logarithm asks the reverse: "2 to what power is 32?" We write $\log_2 32=5$. In general, $\log_a N=x$ means exactly $a^x=N$. The base must satisfy $a>0$, $a\neq1$, and we can only take logarithms of positive numbers, $N>0$, because a positive base raised to any real power stays positive.

Two bases have special names: base 10 gives the **common logarithm**, written simply $\log N$; base $e\approx2.718$ gives the **natural logarithm**, written $\ln N$.

| Exponential form | Logarithmic form | Read as |
|---|---|---|
| $2^5=32$ | $\log_2 32=5$ | log base 2 of 32 is 5 |
| $10^3=1000$ | $\log 1000=3$ | common log of 1000 is 3 |
| $10^{-2}=0.01$ | $\log 0.01=-2$ | common log of 0.01 is −2 |
| $e^4\approx54.6$ | $\ln(e^4)=4$ | natural log of $e^4$ is 4 |

**বাংলা সহায়তা:** লগারিদম হলো ঘাতের উল্টো প্রশ্ন: "কত ঘাত দিলে এই সংখ্যাটা পাব?" $\log_a N=x$ মানেই $a^x=N$। ঋণাত্মক সংখ্যা বা শূন্যের লগ হয় না।

> **Definition/Formula Box**
> - $\log_a N=x\iff a^x=N$, where $a>0$, $a\neq1$, $N>0$.
> - $\log_a 1=0$ and $\log_a a=1$.
> - $\log N$ means base 10; $\ln N$ means base $e$.

**Worked Examples**

1. Evaluate $\log_3 81$.
   - Step 1: Ask: 3 to what power is 81? $3^1=3$, $3^2=9$, $3^3=27$, $3^4=81$.
   - Step 2: The power is 4.
   - **Answer:** $4$. Check: $3^4=81$. ✓
2. If $\log_x 49=2$, find $x$.
   - Step 1: Convert to exponential form: $x^2=49$.
   - Step 2: $x=7$ or $x=-7$, but a logarithm base must be positive and not 1, so reject $-7$.
   - **Answer:** $x=7$. Check: $7^2=49$. ✓
3. Write $10^{-2}=0.01$ in logarithmic form.
   - Step 1: Base is 10, the number is 0.01, the power is $-2$.
   - Step 2: So $\log_{10}0.01=-2$, written $\log 0.01=-2$.
   - **Answer:** $\log 0.01=-2$. Check: $10^{-2}=\frac1{100}=0.01$. ✓

```svg-spec
Figure: Two-way arrow between exponential and logarithmic form (symbolic, no faces).
- Left rounded box: "2^5 = 32" with parts labelled base, exponent, result.
- Right rounded box: "log_2 32 = 5" with parts labelled base, number, logarithm.
- Double-headed arrow between them labelled "same fact, two writings".
- Colours: dark blue text, orange arrows.
```

**Safe Practical Task:** Write five powers you know (for example $10^2=100$) and rewrite each in logarithmic form. Swap with a partner and check each other's conversions.

**⚠ Common Mistakes**
- Swapping base and number: $\log_2 32$ is not $\log_{32}2$.
- Trying to find $\log 0$ or the log of a negative number — undefined in real numbers.
- Forgetting that a base of 1 or a negative base is not allowed.

**Try Yourself:** Evaluate $\log_5 25$ and write $4^3=64$ in logarithmic form.
**Answer:** $\log_5 25=2$; $\log_4 64=3$.

---

## Lesson 5: Laws of Logarithms

**Objective:** To use the product, quotient, power and change-of-base laws to simplify logarithmic expressions.

**Key Words:** product law = গুণফলের সূত্র; quotient law = ভাগফলের সূত্র; power law = ঘাতের সূত্র; change of base = ভিত্তি পরিবর্তন; simplify = সরল করা।

**Detailed Explanation**

Logarithm laws come directly from exponent laws. Multiplying numbers adds their exponents, so the log of a product is the sum of the logs. Dividing subtracts exponents, and raising to a power multiplies the exponent. These laws turn hard multiplication into easier addition — historically this is why logarithms were invented.

| Law | Statement | Quick check |
|---|---|---|
| Product | $\log_a(MN)=\log_a M+\log_a N$ | $\log_2 8+\log_2 4=3+2=5=\log_2 32$ |
| Quotient | $\log_a\!\left(\dfrac MN\right)=\log_a M-\log_a N$ | $\log_2 32-\log_2 4=5-2=3=\log_2 8$ |
| Power | $\log_a(M^k)=k\log_a M$ | $\log_2 8^2=2\times3=6=\log_2 64$ |
| Change of base | $\log_a N=\dfrac{\log_b N}{\log_b a}$ | $\log_4 8=\dfrac{\log_2 8}{\log_2 4}=\dfrac32$ |

All laws require the same base and positive $M,N$. Note carefully: $\log(M+N)$ has **no** simple law; it is not $\log M+\log N$.

**বাংলা সহায়তা:** গুণফলের লগ = লগের যোগ, ভাগফলের লগ = লগের বিয়োগ, ঘাত থাকলে ঘাতটি সামনে গুণ হয়ে আসে। কিন্তু $\log(M+N)$-এর কোনো এমন সূত্র নেই।

> **Definition/Formula Box**
> - $\log_a(MN)=\log_a M+\log_a N$; $\quad\log_a(M/N)=\log_a M-\log_a N$.
> - $\log_a(M^k)=k\log_a M$; $\quad\log_a N=\dfrac{\ln N}{\ln a}$ (any new base works).

**Worked Examples**

1. Evaluate $\log 5+\log 20$.
   - Step 1: Product law: $\log(5\times20)=\log 100$.
   - Step 2: $\log 100=2$ because $10^2=100$.
   - **Answer:** $2$. Check: $\log5\approx0.699$, $\log20\approx1.301$, sum $=2.000$. ✓
2. Evaluate $\log_2 48-\log_2 3$.
   - Step 1: Quotient law: $\log_2(48\div3)=\log_2 16$.
   - Step 2: $2^4=16$, so the value is 4.
   - **Answer:** $4$. Check: $\log_2 48\approx5.585$, $\log_2 3\approx1.585$, difference $=4$. ✓
3. Evaluate $\log_4 8$ by change of base.
   - Step 1: Change to base 2: $\log_4 8=\dfrac{\log_2 8}{\log_2 4}$.
   - Step 2: $\log_2 8=3$ and $\log_2 4=2$, giving $\dfrac32$.
   - **Answer:** $\dfrac32$. Check: $4^{3/2}=(\sqrt4)^3=2^3=8$. ✓

```svg-spec
Figure: Law-matching cards (symbolic, no faces).
- Three cards in a row: "log(MN) = log M + log N", "log(M/N) = log M − log N", "log(M^k) = k log M".
- Under each card a small numeric check, e.g. "log2 32 = 3 + 2".
- A red-crossed fourth card: "log(M + N) ≠ log M + log N".
- Colours: dark blue cards, orange headings, red cross.
```

**Safe Practical Task:** Using only the facts $\log 2\approx0.301$ and $\log 3\approx0.477$ (given values), calculate $\log 6$, $\log 12$ and $\log 1.5$ by hand and state which law you used each time. ($\log6\approx0.778$, $\log12\approx1.079$, $\log1.5\approx0.176$.)

**⚠ Common Mistakes**
- Writing $\log(M+N)=\log M+\log N$ — false.
- Using the laws with different bases without changing base first.
- Writing $\log_a(M^k)=(\log_a M)^k$ — the power multiplies the log, it does not raise it.

**Try Yourself:** Evaluate $\log 2+\log 50$.
**Answer:** $\log(2\times50)=\log100=2$.

---

## Lesson 6: Solving Logarithmic Equations and Applications

**Objective:** To solve logarithmic equations with domain checks and use exponents/logarithms in growth and scale problems.

**Key Words:** domain check = সংজ্ঞার ক্ষেত্র যাচাই; characteristic = পূর্ণক (characteristic); mantissa = অংশক (mantissa); growth = বৃদ্ধি; reject a root = মূল বাতিল করা।

**Detailed Explanation**

To solve a log equation, combine the logs into one, convert to exponential form, solve, and then **check every root in the original equation** — a root that makes any log's argument zero or negative must be rejected.

For common logarithms, $\log 450\approx2.6532$: the integer part 2 is the **characteristic** and the fractional part $0.6532$ is the **mantissa**. For a number below 1, e.g. $\log 0.045\approx-1.3468=-2+0.6532$, the characteristic is $-2$ and the mantissa is still the positive $0.6532$.

| Situation | Model | Meaning |
|---|---|---|
| Money growing 10% yearly (কাল্পনিক practice) | $A=P(1.10)^t$ | exponent = number of years |
| Finding the time to reach a target | take logs of both sides | log undoes the power |
| $\log 450\approx2.6532$ | characteristic 2, mantissa 0.6532 | 450 has 3 digits |
| $\log 0.045\approx-1.3468$ | characteristic −2, mantissa 0.6532 | first significant digit is in the 2nd decimal place |

**বাংলা সহায়তা:** লগের সমীকরণ সমাধান করে প্রতিটি মূল আসল সমীকরণে বসিয়ে যাচাই করতে হয়; লগের ভেতরের রাশি ঋণাত্মক বা শূন্য হলে সেই মূল বাতিল। বৃদ্ধির হিসাবে সূচকই সময় নির্দেশ করে।

> **Definition/Formula Box**
> - Solve: combine logs → exponential form → solve → domain check.
> - Growth model: $A=P(1+r)^t$; taking logs: $t=\dfrac{\log(A/P)}{\log(1+r)}$.
> - Characteristic = integer part of $\log N$ (mantissa kept positive).

**Worked Examples**

1. Solve $\log_2 x+\log_2(x-2)=3$.
   - Step 1: Combine: $\log_2[x(x-2)]=3$, so $x(x-2)=2^3=8$.
   - Step 2: $x^2-2x-8=0\Rightarrow(x-4)(x+2)=0$, so $x=4$ or $x=-2$.
   - Step 3: Domain needs $x>0$ and $x-2>0$; reject $x=-2$.
   - **Answer:** $x=4$. Check: $\log_2 4+\log_2 2=2+1=3$. ✓
2. (কাল্পনিক practice) Tk 10,000 grows at 10% per year. Find the amount after 2 years.
   - Step 1: $A=10000(1.10)^2$.
   - Step 2: $(1.10)^2=1.21$, so $A=10000\times1.21=12{,}100$.
   - **Answer:** Tk 12,100. Check year by year: $10000\to11000\to12100$. ✓
3. Given $\log 4.5\approx0.6532$, find the characteristic and mantissa of $\log 450$ and $\log 0.045$.
   - Step 1: $450=4.5\times10^2$, so $\log450=0.6532+2=2.6532$: characteristic 2, mantissa 0.6532.
   - Step 2: $0.045=4.5\times10^{-2}$, so $\log0.045=0.6532-2=-1.3468$: characteristic $-2$, mantissa 0.6532.
   - **Answer:** $(2,\,0.6532)$ and $(-2,\,0.6532)$. Check: $10^{2.6532}\approx450$. ✓

```svg-spec
Figure: Growth curve with log question (symbolic, no faces).
- Axes: horizontal "years t", vertical "amount A".
- Curve through (0, 10000), (1, 11000), (2, 12100), rising and bending upward.
- Dashed lines from t=2 to the curve and across to 12100.
- Caption: "A = 10000(1.10)^t — the exponent counts the years."
```

**Safe Practical Task:** (কাল্পনিক practice) A plant is 5 cm tall and doubles in height every week. Make a table for weeks 0–5, write the height as $5\times2^t$, and use a logarithm idea to say in which week it first passes 100 cm. (Week 5: $5\times32=160$ cm; at week 4 it is 80 cm.)

**⚠ Common Mistakes**
- Accepting a root that makes a logarithm's argument negative.
- Writing the mantissa as a negative fraction for numbers below 1.
- Forgetting that in $A=P(1+r)^t$ the rate $r$ must be a decimal (10% → 0.10).

**Try Yourself:** Solve $\log_3 x=4$.
**Answer:** $x=3^4=81$. Check: $\log_3 81=4$. ✓

---

### Chapter Summary
- **Revision:** $a^n$ is repeated multiplication. Same base: multiply → add exponents; divide → subtract exponents; power of a power → multiply exponents. $a^0=1$, $a^{-n}=1/a^n$, $a^{m/n}=(\sqrt[n]a)^m$. A logarithm is the inverse question: $\log_a N=x\iff a^x=N$. Log laws mirror exponent laws: product → sum, quotient → difference, power → multiplier, and change of base lets us use any base. Always check the domain ($N>0$, base $>0$, base $\neq1$) and verify solutions by substitution.
- **Terminology:** exponent/index = সূচক; base = ভিত্তি; power = ঘাত; logarithm = লগারিদম; common log = সাধারণ লগ; natural log = স্বাভাবিক লগ; characteristic = পূর্ণক; mantissa = অংশক; reciprocal = বিপরীত ভগ্নাংশ; root = মূল।
- **Exam Strategy:** First decide whether the question is about powers or logs. For powers, make the bases equal before touching exponents. For logs, convert to exponential form whenever you are stuck. Write each law you use in one short line — markers award method marks. Keep final answers with positive exponents, reject invalid log roots explicitly, and spend the last minute substituting answers back.

### Practice Exercises
1. Evaluate $6^3$. **Answer:** $216$.
2. Simplify $a^7\times a^5\div a^4$. **Answer:** $a^{7+5-4}=a^8$.
3. Evaluate $(-2)^4$ and $-2^4$. **Answer:** $16$ and $-16$ (brackets matter).
4. Simplify $(3x^2y)^3$. **Answer:** $27x^6y^3$.
5. Solve $4^{x}=64$. **Answer:** $64=4^3$, so $x=3$.
6. Evaluate $\log_7 49$ and $\log 0.001$. **Answer:** $2$ and $-3$.
7. If $\log_x 125=3$, find $x$. **Answer:** $x^3=125$, so $x=5$.
8. Evaluate $\log 25+\log 4$. **Answer:** $\log100=2$.
9. Evaluate $\log_3 54-\log_3 2$. **Answer:** $\log_3 27=3$.
10. Solve $\log_5(x+1)=2$. **Answer:** $x+1=25$, so $x=24$ (domain satisfied).

### MCQ
1. The value of $2^6$ is— a) 12 b) 64 c) 36 d) 128
   **Answer: b)** $2^6=64$; $2\times6=12$ is the common trap.
2. $a^5\times a^3$ equals— a) $a^8$ b) $a^{15}$ c) $a^2$ d) $2a^8$
   **Answer: a)** Same base: add exponents, $5+3=8$.
3. $\dfrac{x^9}{x^4}$ ($x\neq0$) equals— a) $x^{13}$ b) $x^{36}$ c) $x^5$ d) $x^{-5}$
   **Answer: c)** Subtract exponents: $9-4=5$.
4. The value of $7^0$ is— a) 0 b) 7 c) $\frac17$ d) 1
   **Answer: d)** Any non-zero base to power 0 is 1.
5. $3^{-2}$ equals— a) $\frac19$ b) $-9$ c) $-\frac19$ d) $9$
   **Answer: a)** Negative exponent means reciprocal: $1/3^2=1/9$.
6. $81^{1/2}$ equals— a) 40.5 b) 9 c) 27 d) 3
   **Answer: b)** Exponent $\frac12$ is the square root; $\sqrt{81}=9$.
7. $(a^3)^4$ equals— a) $a^7$ b) $a^{34}$ c) $a^{12}$ d) $4a^3$
   **Answer: c)** Power of a power: multiply exponents, $3\times4=12$.
8. If $2^x=64$, then $x$ is— a) 32 b) 8 c) 5 d) 6
   **Answer: d)** $64=2^6$, so $x=6$.
9. $\log_2 32$ equals— a) 5 b) 16 c) 4 d) 6
   **Answer: a)** $2^5=32$.
10. $\log 1000$ equals— a) 100 b) 3 c) 10 d) 4
    **Answer: b)** Common log: $10^3=1000$.
11. $\log_a 1$ ($a>0$, $a\neq1$) equals— a) 1 b) $a$ c) 0 d) undefined
    **Answer: c)** $a^0=1$, so the log is 0.
12. $\log 2+\log 5$ equals— a) $\log 7$ b) 10 c) $\log 2.5$ d) 1
    **Answer: d)** Product law: $\log(2\times5)=\log10=1$.
13. $\log_3 81-\log_3 3$ equals— a) 3 b) 4 c) $\log_3 78$ d) 27
    **Answer: a)** Quotient law: $\log_3(81/3)=\log_3 27=3$.
14. Which statement is false? a) $\log(MN)=\log M+\log N$ b) $\log(M+N)=\log M+\log N$ c) $\log(M^k)=k\log M$ d) $\log(M/N)=\log M-\log N$
    **Answer: b)** There is no law for the log of a sum.
15. If $\log_x 16=2$, then $x$ is— a) 8 b) $-4$ c) 4 d) 2
    **Answer: c)** $x^2=16$ and the base must be positive, so $x=4$.

### Short Questions
1. Why is $5^0=1$ and not 0? **Answer:** $\frac{5^3}{5^3}=1$ and by the quotient law it is $5^{3-3}=5^0$, so $5^0=1$.
2. Write $3^{-4}$ as a fraction. **Answer:** $\frac1{3^4}=\frac1{81}$.
3. State the conditions for $\log_a N$ to exist. **Answer:** $a>0$, $a\neq1$, $N>0$.
4. Convert $\log_6 36=2$ to exponential form. **Answer:** $6^2=36$.
5. Evaluate $16^{3/4}$. **Answer:** $(\sqrt[4]{16})^3=2^3=8$.
6. Simplify $\dfrac{2^5\times2^{-2}}{2^2}$. **Answer:** $2^{5-2-2}=2^1=2$.
7. Given $\log2\approx0.301$, find $\log8$. **Answer:** $\log2^3=3\times0.301=0.903$.
8. Solve $9^x=3$. **Answer:** $3^{2x}=3^1$, so $2x=1$, $x=\frac12$.

### Creative Questions

**Creative Question 1**
Stimulus (কাল্পনিক practice): A school science club grows a bacterial culture that doubles every hour. It starts with 500 bacteria. The number after $t$ hours is $N=500\times2^t$.
a) Find the number of bacteria after 1 hour. **Answer:** $500\times2=1000$.
b) Find the number after 4 hours. **Answer:** $500\times2^4=500\times16=8000$.
c) After how many hours will there be 32,000 bacteria? **Answer:** $500\times2^t=32000\Rightarrow2^t=64=2^6$, so $t=6$ hours. Check: $500\times64=32{,}000$. ✓
d) A second culture starts with 250 bacteria and triples every hour. Which culture is larger after 4 hours, and by how much? **Answer:** Second: $250\times3^4=250\times81=20{,}250$, which is larger than 8,000 by $20{,}250-8{,}000=12{,}250$ bacteria.

**Creative Question 2**
Stimulus (কাল্পনিক practice): Rina writes two expressions on the board: $P=\log_2 8+\log_2 4$ and $Q=\log_2(8+4)$.
a) Evaluate $\log_2 8$. **Answer:** $3$, since $2^3=8$.
b) Evaluate $P$ using a logarithm law. **Answer:** $P=\log_2(8\times4)=\log_2 32=5$.
c) Show that $Q\neq P$. **Answer:** $Q=\log_2 12\approx3.585$, while $P=5$; they are not equal because there is no law $\log(M+N)=\log M+\log N$.
d) Find a value of $y$ such that $\log_2 y+\log_2 4=5$, and verify. **Answer:** $\log_2(4y)=5\Rightarrow4y=32\Rightarrow y=8$. Check: $\log_2 8+\log_2 4=3+2=5$. ✓

**Creative Question 3**
Stimulus (কাল্পনিক practice): Tk 20,000 is deposited in a scheme that grows by 10% each year, so after $t$ years the amount is $A=20000(1.10)^t$. (Use $\log1.1\approx0.0414$ and $\log1.5\approx0.1761$.)
a) Find the amount after 1 year. **Answer:** $20000\times1.10=22{,}000$ taka.
b) Find the amount after 2 years. **Answer:** $20000\times1.21=24{,}200$ taka.
c) Show that the amount reaches Tk 30,000 when $(1.10)^t=1.5$. **Answer:** $20000(1.10)^t=30000\Rightarrow(1.10)^t=\frac{30000}{20000}=1.5$.
d) Estimate the time to reach Tk 30,000 using logarithms. **Answer:** $t\log1.1=\log1.5\Rightarrow t\approx\frac{0.1761}{0.0414}\approx4.25$ years, i.e. about 4 years 3 months. Check: $(1.10)^4=1.4641<1.5$ and $(1.10)^5\approx1.6105>1.5$, so the target is crossed during the 5th year, consistent with 4.25 years. ✓
