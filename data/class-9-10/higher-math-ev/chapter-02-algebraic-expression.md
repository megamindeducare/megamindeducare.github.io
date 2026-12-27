# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 2: Algebraic Expression

### Editorial Note
আসসালামু আলাইকুম। This chapter is an original explanation written for Megamind learners. It is not copied or translated from any textbook or from the Bangla Version material. The main language is English, with Bangla support notes to help understanding. Status: **qc** — not verified. Printed textbook pages are unverified. We respect all religions and all people with equal dignity; there is no place for bullying in learning. Everyone may ask questions freely and learn at their own pace.

### Chapter Introduction
Algebraic expressions are the language in which patterns are written. A polynomial such as $2x^3-5x+7$ can model area, motion, or cost, and the skill of reshaping it — factorising it, dividing it, splitting it into simpler fractions — decides how easily we can solve equations and understand graphs. In this chapter we study polynomials and their degree, the remainder and factor theorems that test roots without long division, methods of factorisation, rational expressions, partial fractions, symmetric sums, and the standard identities that make heavy calculations light.

> Bangla support: বহুপদী মানে চলকের ঘাত অঋণাত্মক পূর্ণসংখ্যা এমন পদগুলোর যোগফল। উৎপাদকে বিশ্লেষণ করলে সমীকরণ সমাধান সহজ হয়।

### Learning Outcomes
1. Recognise polynomials and state degree, coefficients, and terms.
2. Evaluate a polynomial and use the remainder theorem.
3. Use the factor theorem to test and find factors.
4. Factorise polynomials by grouping, splitting the middle term, and known forms.
5. Simplify rational expressions and state excluded values.
6. Split proper rational expressions into partial fractions.
7. Compute symmetric sums such as $a^2+b^2$ and $a^3+b^3$ from $a+b$ and $ab$.
8. Apply standard identities accurately in expansion and simplification.

### Lesson 1: Polynomials and Degree
**Objective:** To identify polynomials and describe their degree and coefficients.

**Key Words**
- Polynomial — বহুপদী — sum of terms with non-negative integer powers.
- Degree — মাত্রা — highest power of the variable.
- Coefficient — সহগ — number multiplying a power of the variable.
- Term — পদ — one part of an expression separated by $+$ or $-$.
- Constant term — ধ্রুব পদ — term without the variable.

**Explanation**
A polynomial in $x$ is a sum of terms $a_kx^k$ where every power $k$ is a non-negative integer and coefficients are real numbers. Thus $3x^2-2x+5$ is a polynomial, but $\sqrt{x}+1$ and $\dfrac{1}{x}+2$ are not, because their powers are $\tfrac12$ and $-1$. The degree is the highest power present with a non-zero coefficient; a non-zero constant has degree 0, and the zero polynomial has no defined degree. Names follow the number of terms: monomial (one), binomial (two), trinomial (three). Writing terms in descending powers, called standard form, makes degree and leading coefficient easy to read and prepares us for division.

| Expression | Polynomial? | Degree |
|---|---|---|
| $4x^3-x+9$ | Yes | 3 |
| $7$ | Yes | 0 |
| $\sqrt{x}+2$ | No | — |
| $\dfrac{3}{x}+x^2$ | No | — |

> Bangla support: ঘাত ঋণাত্মক বা ভগ্নাংশ হলে বহুপদী নয়। সর্বোচ্চ ঘাতই মাত্রা।

> **Definition Box:** A polynomial in $x$ has the form $a_nx^n+\dots+a_1x+a_0$ with $a_n\ne0$; its degree is $n$ and $a_n$ is the leading coefficient.

**Worked Examples** *(Fictional practice)*
1. State degree and leading coefficient of $5x^4-3x^2+2x-8$.
   Solution: Highest power is 4 with coefficient 5.
   **Answer:** Degree 4, leading coefficient 5.
2. Evaluate $p(x)=x^2-4x+3$ at $x=5$.
   Solution: $25-20+3=8$.
   **Answer:** $p(5)=8$.
3. Is $2x^3+\dfrac{1}{x}$ a polynomial? Why?
   Solution: $\dfrac1x=x^{-1}$ has a negative power, so no.
   **Answer:** Not a polynomial.

**svg-spec:** A descending staircase of blocks labelled $x^3$, $x^2$, $x$, constant, with heights decreasing and the first block highlighted as leading term; symbolic only, no person.

**Safe Practical Activity:** Write five expressions on cards, exchange with a partner, and sort them into "polynomial" and "not polynomial" with reasons stated politely.

**⚠ Common Mistakes**
- Calling $\sqrt{x}$ or $1/x$ terms part of a polynomial.
- Reading degree from the first written term before arranging.
- Giving the zero polynomial degree 0.

**Try Yourself:** Degree of $9x^5-2x^7+1$? **Answer:** 7.

### Lesson 2: Remainder Theorem and Factor Theorem
**Objective:** To find remainders and test factors without long division.

**Key Words**
- Remainder — ভাগশেষ — what is left after division.
- Divisor — ভাজক — expression we divide by.
- Factor — উৎপাদক — divisor leaving remainder zero.
- Root/zero — মূল/শূন্য — value making the polynomial zero.
- Synthetic check — সংক্ষিপ্ত পরীক্ষা — evaluating $p(a)$ to test $(x-a)$.

**Explanation**
When a polynomial $p(x)$ is divided by $(x-a)$, the remainder is simply $p(a)$ — this is the remainder theorem. It saves long division: substitute $a$ and compute. The factor theorem is the special case: $(x-a)$ is a factor of $p(x)$ exactly when $p(a)=0$, and then $a$ is called a root or zero of $p$. For a divisor $(ax-b)$, set $ax-b=0$ so $x=b/a$, and the remainder is $p(b/a)$. These theorems turn factor-hunting into smart guessing: try factors of the constant term, test each by substitution, and keep the ones giving zero.

| Divisor | Substitute | Remainder |
|---|---|---|
| $x-2$ | $x=2$ | $p(2)$ |
| $x+3$ | $x=-3$ | $p(-3)$ |
| $2x-1$ | $x=\tfrac12$ | $p(\tfrac12)$ |

> Bangla support: $(x-a)$ দিয়ে ভাগের ভাগশেষ $p(a)$। ভাগশেষ শূন্য মানেই উৎপাদক।

> **Formula Box:** Remainder on dividing $p(x)$ by $(x-a)$ is $p(a)$; $(x-a)$ is a factor iff $p(a)=0$.

**Worked Examples** *(Fictional practice)*
1. Find the remainder when $p(x)=x^3-2x^2+4x-5$ is divided by $(x-2)$.
   Solution: $p(2)=8-8+8-5=3$.
   **Answer:** Remainder 3.
2. Show $(x+1)$ is a factor of $x^3+x^2-4x-4$.
   Solution: $p(-1)=-1+1+4-4=0$, so by the factor theorem it is a factor.
   **Answer:** $p(-1)=0$, hence $(x+1)$ is a factor.
3. Find $k$ if $(x-3)$ is a factor of $x^2+kx-12$.
   Solution: $p(3)=9+3k-12=0\Rightarrow3k=3\Rightarrow k=1$. Check: $x^2+x-12=(x+4)(x-3)$. ✓
   **Answer:** $k=1$.

**svg-spec:** A flow diagram: box $p(x)$ divided by $(x-a)$ arrow to box $p(a)$, with a branch labelled "if zero: factor"; symbolic only, no person.

**Safe Practical Activity:** For $p(x)=x^2-5x+6$, test $x=1,2,3,4$ in a table and circle the roots; compare with factorising by splitting.

**⚠ Common Mistakes**
- Substituting $-a$ for divisor $(x-a)$ (sign slip).
- Forgetting that remainder zero is the factor test.
- Arithmetic slips with negative substitution; use brackets.

**Try Yourself:** Remainder of $x^2+3x+1$ divided by $(x-1)$? **Answer:** $1+3+1=5$.

### Lesson 3: Factorisation of Polynomials
**Objective:** To factorise quadratics and cubics by grouping and splitting.

**Key Words**
- Factorisation — উৎপাদকে বিশ্লেষণ — writing as a product of simpler factors.
- Grouping — দলবদ্ধকরণ — pairing terms with a common factor.
- Middle term split — মধ্যপদ বিভাজন — splitting $bx$ into two parts.
- Common factor — সাধারণ উৎপাদক — factor shared by all terms.
- Difference of squares — বর্গের অন্তর — $a^2-b^2=(a-b)(a+b)$.

**Explanation**
Factorisation reverses expansion. Always take out a common factor first. For $x^2+bx+c$, find two numbers whose product is $c$ and sum is $b$. For $ax^2+bx+c$, split the middle term using two numbers with product $ac$ and sum $b$, then group. Cubics often yield to grouping in pairs or to the factor theorem: find one root, divide or group, then factorise the remaining quadratic. Special forms — difference of squares, perfect square trinomials, sum/difference of cubes — should be recognised on sight. Always verify by expanding the factors mentally.

| Form | Factorisation |
|---|---|
| $a^2-b^2$ | $(a-b)(a+b)$ |
| $a^2+2ab+b^2$ | $(a+b)^2$ |
| $a^3+b^3$ | $(a+b)(a^2-ab+b^2)$ |
| $a^3-b^3$ | $(a-b)(a^2+ab+b^2)$ |

> Bangla support: প্রথমে সাধারণ উৎপাদক বের করো। শেষে গুণ করে যাচাই করো।

> **Formula Box:** For $ax^2+bx+c$, split $bx$ using $m,n$ with $m+n=b$ and $mn=ac$, then group.

**Worked Examples** *(Fictional practice)*
1. Factorise $x^2+7x+12$.
   Solution: Numbers with product 12, sum 7: 3 and 4. So $(x+3)(x+4)$. Expand check: $x^2+7x+12$. ✓
   **Answer:** $(x+3)(x+4)$.
2. Factorise $6x^2+11x+3$.
   Solution: $ac=18$; numbers 9 and 2 sum to 11. $6x^2+9x+2x+3=3x(2x+3)+1(2x+3)=(2x+3)(3x+1)$. ✓
   **Answer:** $(2x+3)(3x+1)$.
3. Factorise $x^3-2x^2-5x+6$ given $x=1$ is a root.
   Solution: Check $1-2-5+6=0$. Group after division: $x^3-2x^2-5x+6=(x-1)(x^2-x-6)=(x-1)(x-3)(x+2)$. Expand check of quadratic: $x^2-x-6$. ✓
   **Answer:** $(x-1)(x-3)(x+2)$.

**svg-spec:** A rectangle split into four smaller rectangles labelled $6x^2$, $9x$, $2x$, $3$ with side labels $2x+3$ and $3x+1$ showing area-model factorisation; symbolic only, no person.

**Safe Practical Activity:** Use paper strips to build a rectangle of area $x^2+5x+6$ and read its side lengths as factors.

**⚠ Common Mistakes**
- Stopping before taking out the common factor.
- Choosing split numbers with right sum but wrong product.
- Sign errors when $c$ is negative.

**Try Yourself:** Factorise $x^2-9$. **Answer:** $(x-3)(x+3)$.


### Lesson 4: Rational Expressions and Simplification
**Objective:** To simplify, add, and multiply rational expressions with excluded values.

**Key Words**
- Rational expression — মূলদ রাশি — quotient of two polynomials.
- Excluded value — বর্জিত মান — value making denominator zero.
- Lowest terms — লঘিষ্ঠ রূপ — no common factor left.
- LCM — লসাগু — least common multiple of denominators.
- Reciprocal — বিপরীত (reciprocal) — flipping numerator and denominator.

**Explanation**
A rational expression is $\dfrac{p(x)}{q(x)}$ with $q(x)\ne0$. Values making the denominator zero are excluded and must be stated even after cancelling, because the original expression is undefined there. To simplify, factorise numerator and denominator and cancel common factors — never cancel terms that are added, only factors that are multiplied. Addition needs a common denominator (the LCM); multiplication multiplies straight across after cancelling; division multiplies by the reciprocal. Keeping excluded values written beside each step prevents silent errors.

| Operation | Rule |
|---|---|
| Simplify | factorise, cancel common factors |
| Add/subtract | common denominator, then add numerators |
| Multiply | numerator × numerator, denominator × denominator |
| Divide | multiply by reciprocal |

> Bangla support: যোগের পদ কাটা যায় না, শুধু গুণনীয় উৎপাদক কাটা যায়। বর্জিত মান লিখে রাখো।

> **Definition Box:** $\dfrac{p(x)}{q(x)}$ is defined only where $q(x)\ne0$; excluded values are roots of $q(x)=0$.

**Worked Examples** *(Fictional practice)*
1. Simplify $\dfrac{x^2-9}{x+3}$.
   Solution: Numerator $(x-3)(x+3)$; cancel $(x+3)$ giving $x-3$, with $x\ne-3$.
   **Answer:** $x-3$ ($x\ne-3$).
2. Add $\dfrac{1}{x}+\dfrac{1}{x+1}$.
   Solution: Common denominator $x(x+1)$: $\dfrac{(x+1)+x}{x(x+1)}=\dfrac{2x+1}{x(x+1)}$, $x\ne0,-1$.
   **Answer:** $\dfrac{2x+1}{x(x+1)}$.
3. Multiply $\dfrac{2x}{3}\times\dfrac{9}{4x^2}$.
   Solution: $\dfrac{18x}{12x^2}=\dfrac{3}{2x}$ after cancelling $6x$; $x\ne0$.
   **Answer:** $\dfrac{3}{2x}$ ($x\ne0$).

**svg-spec:** Two fraction bars with factorised numerator and denominator, matching factor $(x+3)$ crossed out in both, and a warning tag $x\ne-3$; symbolic only, no person.

**Safe Practical Activity:** With fraction cards $\frac{6}{9}$, $\frac{10}{15}$, practise cancelling common factors first, then mirror the same steps with $\frac{2x}{4x}$.

**⚠ Common Mistakes**
- Cancelling added terms, e.g. $\dfrac{x+3}{3}\ne x$.
- Forgetting excluded values after cancellation.
- Adding denominators when adding fractions.

**Try Yourself:** Simplify $\dfrac{x^2-4}{x-2}$. **Answer:** $x+2$ ($x\ne2$).

### Lesson 5: Partial Fractions
**Objective:** To split a proper rational expression into simpler partial fractions.

**Key Words**
- Partial fraction — আংশিক ভগ্নাংশ — one simple piece of a split fraction.
- Proper fraction — প্রকৃত ভগ্নাংশ — numerator degree below denominator degree.
- Improper fraction — অপ্রকৃত ভগ্নাংশ — numerator degree at least denominator degree.
- Distinct linear factor — ভিন্ন রৈখিক উৎপাদক — factor like $(x-1)$ appearing once.
- Repeated factor — পুনরাবৃত্ত উৎপাদক — factor appearing with a power, e.g. $(x-1)^2$.

**Explanation**
Partial fractions reverse the addition of fractions: one complicated fraction becomes a sum of simple ones, which later helps in summation and calculus. The expression must first be proper; if improper, divide first. Factorise the denominator. Each distinct linear factor $(x-a)$ contributes a term $\dfrac{A}{x-a}$; a repeated factor $(x-a)^2$ contributes $\dfrac{A}{x-a}+\dfrac{B}{(x-a)^2}$; an irreducible quadratic contributes $\dfrac{Ax+B}{x^2+px+q}$. Multiply through by the denominator, then find constants by substituting roots or comparing coefficients, and verify by recombining.

| Denominator factor | Partial fraction terms |
|---|---|
| $(x-a)(x-b)$ | $\dfrac{A}{x-a}+\dfrac{B}{x-b}$ |
| $(x-a)^2$ | $\dfrac{A}{x-a}+\dfrac{B}{(x-a)^2}$ |
| $(x-a)(x^2+1)$ | $\dfrac{A}{x-a}+\dfrac{Bx+C}{x^2+1}$ |

> Bangla support: প্রথমে প্রকৃত ভগ্নাংশ কিনা দেখো। মূল বসালে ধ্রুবক সহজে পাওয়া যায়।

> **Formula Box:** For distinct linear factors, write one constant numerator over each factor, clear denominators, and solve for the constants.

**Worked Examples** *(Fictional practice)*
1. Split $\dfrac{5}{(x-1)(x+2)}$.
   Solution: $\dfrac{A}{x-1}+\dfrac{B}{x+2}$ gives $5=A(x+2)+B(x-1)$. $x=1$: $5=3A\Rightarrow A=\tfrac53$. $x=-2$: $5=-3B\Rightarrow B=-\tfrac53$.
   **Answer:** $\dfrac{5}{3(x-1)}-\dfrac{5}{3(x+2)}$.
2. Split $\dfrac{3x+1}{(x-2)(x+1)}$.
   Solution: $3x+1=A(x+1)+B(x-2)$. $x=2$: $7=3A\Rightarrow A=\tfrac73$. $x=-1$: $-2=-3B\Rightarrow B=\tfrac23$. Check numerator: $\tfrac73(x+1)+\tfrac23(x-2)=3x+\tfrac73-\tfrac43=3x+1$. ✓
   **Answer:** $\dfrac{7}{3(x-2)}+\dfrac{2}{3(x+1)}$.
3. Split $\dfrac{1}{x(x-1)}$.
   Solution: $1=A(x-1)+Bx$. $x=0$: $1=-A\Rightarrow A=-1$. $x=1$: $1=B$.
   **Answer:** $-\dfrac1x+\dfrac{1}{x-1}$.

**svg-spec:** One large fraction box splitting with arrows into two smaller fraction boxes labelled $A/(x-1)$ and $B/(x+2)$; symbolic only, no person.

**Safe Practical Activity:** Recombine $\dfrac{1}{x}+\dfrac{1}{x+1}$ from Lesson 4, then split your result back and confirm you return to the start.

**⚠ Common Mistakes**
- Splitting an improper fraction without dividing first.
- Using one term for a repeated factor.
- Forgetting the $Ax+B$ numerator over a quadratic factor.

**Try Yourself:** Split $\dfrac{2}{(x-1)(x+1)}$. **Answer:** $\dfrac{1}{x-1}-\dfrac{1}{x+1}$ (check: numerator $(x+1)-(x-1)=2$ ✓).

### Lesson 6: Symmetric Sums and Algebraic Identities
**Objective:** To compute symmetric sums and apply standard identities.

**Key Words**
- Symmetric sum — প্রতিসম যোগফল — expression unchanged when variables swap.
- Identity — অভেদ — equality true for all values.
- Expansion — বিস্তার — multiplying out brackets.
- Conjugate — অনুবন্ধী — pair like $a+b$ and $a-b$.
- Cyclic sum — চক্রীয় যোগফল — sum over rotations of variables.

**Explanation**
Many problems give $a+b$ and $ab$ and ask for $a^2+b^2$ or $a^3+b^3$ without finding $a$ and $b$ separately. Identities do the work: $a^2+b^2=(a+b)^2-2ab$ and $a^3+b^3=(a+b)^3-3ab(a+b)$. Similarly $(a-b)^2=(a+b)^2-4ab$, and $a^2-b^2=(a-b)(a+b)$. The three-variable identity $a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$ is powerful when $a+b+c=0$, giving $a^3+b^3+c^3=3abc$. The method is always: express the target through the given symmetric quantities, substitute, and simplify.

| Target | In terms of $s=a+b$, $p=ab$ |
|---|---|
| $a^2+b^2$ | $s^2-2p$ |
| $(a-b)^2$ | $s^2-4p$ |
| $a^3+b^3$ | $s^3-3ps$ |
| $\dfrac1a+\dfrac1b$ | $\dfrac{s}{p}$ |

> Bangla support: $a,b$ আলাদা না বের করে $a+b$ ও $ab$ দিয়েই উত্তর পাওয়া যায়।

> **Formula Box:** $a^2+b^2=(a+b)^2-2ab$; $a^3+b^3=(a+b)^3-3ab(a+b)$; if $a+b+c=0$ then $a^3+b^3+c^3=3abc$.

**Worked Examples** *(Fictional practice)*
1. If $a+b=7$ and $ab=10$, find $a^2+b^2$.
   Solution: $7^2-2(10)=49-20=29$.
   **Answer:** 29.
2. With the same values, find $a^3+b^3$.
   Solution: $7^3-3(10)(7)=343-210=133$.
   **Answer:** 133.
3. If $x+\dfrac1x=3$, find $x^2+\dfrac{1}{x^2}$.
   Solution: Square both sides: $x^2+2+\dfrac1{x^2}=9$, so $x^2+\dfrac1{x^2}=7$.
   **Answer:** 7.

**svg-spec:** A square of side $(a+b)$ divided into a square $a^2$, a square $b^2$, and two rectangles $ab$, illustrating $(a+b)^2=a^2+2ab+b^2$; symbolic only, no person.

**Safe Practical Activity:** Draw the $(a+b)^2$ area diagram on graph paper with $a=3$, $b=2$ and verify $25=9+12+4$ by counting unit squares.

**⚠ Common Mistakes**
- Writing $(a+b)^2=a^2+b^2$ (missing $2ab$).
- Using $a^3+b^3=(a+b)^3$ without the correction term.
- Sign slips in $(a-b)^2=a^2-2ab+b^2$.

**Try Yourself:** If $a+b=5$, $ab=6$, find $a^2+b^2$. **Answer:** $25-12=13$.

### Chapter Summary
This chapter built the toolkit for reshaping algebraic expressions.
Polynomials are sums of non-negative integer powers; degree and leading coefficient describe their size.
Theorems about remainders and factors replace long division with substitution.
Factorisation and partial fractions split expressions into simpler pieces.
Identities and symmetric sums shorten calculations that look heavy at first. The remainder theorem gives $p(a)$ as the remainder on division by $(x-a)$, and the factor theorem turns $p(a)=0$ into a factor. Factorisation by common factor, splitting, grouping, and special forms unlocks equations. Rational expressions simplify by cancelling factors with excluded values stated, and partial fractions split proper fractions into simple pieces. Symmetric sums and identities convert given sums and products into higher powers without solving for each variable.

### Revision Notes
- Polynomial: powers are non-negative integers only.
- Degree is the highest power with a non-zero coefficient.
- A non-zero constant has degree 0; the zero polynomial has no degree.
- Arrange in descending powers before reading degree or dividing.
- Remainder by $(x-a)$ is $p(a)$; factor iff $p(a)=0$.
- For divisor $(ax-b)$, substitute $x=\dfrac{b}{a}$.
- Likely roots come from factors of the constant term.
- Take out the common factor before any other factorisation step.
- Split middle term: $m+n=b$, $mn=ac$.
- Difference of squares: $a^2-b^2=(a-b)(a+b)$.
- Perfect square: $a^2+2ab+b^2=(a+b)^2$.
- Sum of cubes: $a^3+b^3=(a+b)(a^2-ab+b^2)$.
- Difference of cubes: $a^3-b^3=(a-b)(a^2+ab+b^2)$.
- Verify factorisation by expanding the factors.
- Cancel factors, never added terms; state excluded values.
- Adding fractions needs a common denominator, never added denominators.
- Dividing by a fraction means multiplying by its reciprocal.
- Partial fractions: proper first; divide if improper.
- Distinct linear factor: one constant numerator term.
- Repeated factor $(x-a)^2$: two terms, powers 1 and 2.
- Irreducible quadratic factor: numerator $Ax+B$.
- Find partial-fraction constants by substituting roots first.
- $a^2+b^2=(a+b)^2-2ab$; $a^3+b^3=(a+b)^3-3ab(a+b)$.
- $(a-b)^2=(a+b)^2-4ab$; $\dfrac1a+\dfrac1b=\dfrac{a+b}{ab}$.
- If $a+b+c=0$ then $a^3+b^3+c^3=3abc$.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Polynomial | বহুপদী | sum of non-negative powers |
| Degree | মাত্রা | highest power |
| Remainder | ভাগশেষ | left after division |
| Factor | উৎপাদক | exact divisor |
| Root | মূল | value giving zero |
| Rational expression | মূলদ রাশি | quotient of polynomials |
| Partial fraction | আংশিক ভগ্নাংশ | simple split piece |
| Identity | অভেদ | always-true equality |
| Symmetric sum | প্রতিসম যোগফল | unchanged under swap |
| Excluded value | বর্জিত মান | makes denominator zero |
| Coefficient | সহগ | number multiplying a power |
| Leading coefficient | প্রধান সহগ | coefficient of highest power |
| Term | পদ | one part of an expression |
| Constant term | ধ্রুব পদ | term without the variable |
| Divisor | ভাজক | expression divided by |
| Grouping | দলবদ্ধকরণ | pairing terms with common factor |
| Common factor | সাধারণ উৎপাদক | factor shared by all terms |
| Proper fraction | প্রকৃত ভগ্নাংশ | numerator degree lower |
| Improper fraction | অপ্রকৃত ভগ্নাংশ | numerator degree not lower |
| Repeated factor | পুনরাবৃত্ত উৎপাদক | factor with a power |
| Expansion | বিস্তার | multiplying out brackets |
| LCM | লসাগু | least common multiple |

### Exam Tips
- Arrange polynomials in descending powers before reading degree.
- Test likely roots from factors of the constant term.
- Verify every factorisation by expanding.
- Write excluded values beside rational answers.
- In partial fractions, substitute roots first — it is fastest.
- Use brackets when substituting negative values into $p(x)$.
- Watch the sign: divisor $(x+2)$ means substitute $x=-2$.
- For $ax^2+bx+c$, check both $m+n=b$ and $mn=ac$ before grouping.
- If grouping fails, re-check the split numbers before changing method.
- Factorise fully: check whether any factor factorises again.
- In rational addition, factorise denominators before finding the LCM.
- Never cancel across a plus or minus sign.
- Keep the denominator factored in partial-fraction working.
- Compare coefficients when root substitution does not give every constant.
- Recombine partial fractions as a final check when time allows.
- In symmetric sums, write $s=a+b$ and $p=ab$ to organise working.
- Square carefully: $(a+b)^2$ always contains the $2ab$ term.
- For $x+\dfrac1x$ problems, squaring introduces the middle term 2.
- Present final answers with the variable and restrictions clearly shown.
- In MCQ, test a numeric value to eliminate wrong identities.
- Leave one minute at the end to re-check signs and arithmetic.


### Practice Exercises
1. Degree and leading coefficient of $3x^2-7x^5+2$? **Answer:** Degree 5, leading coefficient $-7$.
2. Evaluate $p(x)=2x^2-x+4$ at $x=-2$. **Answer:** $8+2+4=14$.
3. Remainder of $x^3+2x-1$ divided by $(x-1)$? **Answer:** $1+2-1=2$.
4. Factorise $x^2-5x+6$. **Answer:** $(x-2)(x-3)$.
5. Factorise $2x^2+7x+3$. **Answer:** $(2x+1)(x+3)$ (split $7x=6x+x$).
6. Factorise $x^3-8$. **Answer:** $(x-2)(x^2+2x+4)$.
7. Simplify $\dfrac{x^2+5x+6}{x+2}$. **Answer:** $x+3$ ($x\ne-2$).
8. Add $\dfrac{2}{x}+\dfrac{3}{x}$. **Answer:** $\dfrac5x$ ($x\ne0$).
9. Split $\dfrac{4}{(x-2)(x+2)}$ into partial fractions. **Answer:** $\dfrac{1}{x-2}-\dfrac{1}{x+2}$ (numerator $(x+2)-(x-2)=4$ ✓).
10. If $a+b=6$, $ab=8$, find $a^2+b^2$. **Answer:** $36-16=20$.

### MCQ
1. Which is a polynomial? a) $\sqrt{x}+1$ b) $\dfrac1x+2$ c) $3x^2-x+5$ d) $x^{-2}+x$
   **Answer: c** — all powers are non-negative integers.
2. Degree of $4x^3-2x^6+1$ is: a) 6 b) 3 c) 9 d) 1
   **Answer: a** — highest power is 6.
3. Remainder of $x^2+1$ divided by $(x-2)$ is: a) 1 b) 5 c) 3 d) 0
   **Answer: b** — $p(2)=4+1=5$.
4. $(x+2)$ is a factor of $p(x)$ exactly when: a) $p(2)=0$ b) $p(0)=2$ c) $p(2)=2$ d) $p(-2)=0$
   **Answer: d** — factor theorem with $a=-2$.
5. $x^2+8x+15$ factorises as: a) $(x+3)(x+5)$ b) $(x+1)(x+15)$ c) $(x-3)(x-5)$ d) $(x+8)(x+15)$
   **Answer: a** — $3+5=8$, $3\times5=15$.
6. $a^2-b^2$ equals: a) $(a-b)^2$ b) $a^2-2ab+b^2$ c) $(a-b)(a+b)$ d) $(a+b)^2$
   **Answer: c** — difference of squares.
7. Excluded value of $\dfrac{5}{x+4}$ is: a) 4 b) $-4$ c) 5 d) 0
   **Answer: b** — denominator zero at $x=-4$.
8. $\dfrac{x^2-16}{x-4}$ simplifies to: a) $x-4$ b) $x+16$ c) $x$ d) $x+4$ ($x\ne4$)
   **Answer: d** — cancel $(x-4)$ from $(x-4)(x+4)$.
9. Partial fraction form for $\dfrac{1}{(x-1)(x-3)}$ is: a) $\dfrac{A}{x-1}$ only b) $\dfrac{Ax+B}{(x-1)(x-3)}$ c) $\dfrac{A}{x-1}+\dfrac{B}{x-3}$ d) $\dfrac{A}{(x-1)^2}+\dfrac{B}{(x-3)^2}$
   **Answer: c** — one term per distinct linear factor.
10. If $a+b=4$, $ab=3$, then $a^2+b^2=$ a) 10 b) 16 c) 7 d) 13
    **Answer: a** — $16-2(3)=10$.
11. $(a+b)^2$ expands to: a) $a^2+b^2$ b) $a^2-b^2$ c) $2a+2b$ d) $a^2+2ab+b^2$
    **Answer: d** — standard identity.
12. A proper rational expression has: a) equal degrees b) numerator degree below denominator degree c) no denominator d) degree zero numerator always
    **Answer: b** — definition of proper.
13. $x^3+27$ factorises as: a) $(x+3)(x^2+3x+9)$ b) $(x-3)(x^2+3x+9)$ c) $(x+3)(x^2-3x+9)$ d) $(x+9)^3$
    **Answer: c** — sum of cubes with $b=3$.
14. If $p(3)=0$, then a factor of $p(x)$ is: a) $(x-3)$ b) $(x+3)$ c) $3x$ d) $(x-0)$
    **Answer: a** — factor theorem.
15. $\dfrac1a+\dfrac1b$ equals: a) $\dfrac{1}{ab}$ b) $\dfrac{a+b}{ab}$ c) $\dfrac{ab}{a+b}$ d) $a+b$
    **Answer: b** — common denominator $ab$.

### Short Questions
1. Why is $\dfrac1x+3$ not a polynomial? **Answer:** $\dfrac1x=x^{-1}$ has a negative power.
2. State the remainder theorem. **Answer:** Dividing $p(x)$ by $(x-a)$ leaves remainder $p(a)$.
3. State the factor theorem. **Answer:** $(x-a)$ is a factor of $p(x)$ iff $p(a)=0$.
4. Why must excluded values be stated after cancelling? **Answer:** The original expression is undefined there.
5. When must you divide before partial fractions? **Answer:** When the fraction is improper.
6. Write the partial-fraction form for a repeated factor $(x-2)^2$. **Answer:** $\dfrac{A}{x-2}+\dfrac{B}{(x-2)^2}$.
7. If $a+b+c=0$, what is $a^3+b^3+c^3$? **Answer:** $3abc$.
8. Expand $(a-b)^2$. **Answer:** $a^2-2ab+b^2$.

### Creative Questions
1. **Stimulus:** A fictional polynomial is $p(x)=x^3-6x^2+11x-6$.
   a) Find $p(1)$. **Answer:** $1-6+11-6=0$.
   b) Hence name one factor. **Answer:** $(x-1)$, by the factor theorem.
   c) Factorise $p(x)$ fully. **Answer:** $(x-1)(x^2-5x+6)=(x-1)(x-2)(x-3)$.
   d) State all roots and verify their sum. **Answer:** Roots 1, 2, 3; sum $=6$, matching $-(-6)$ from the $x^2$ coefficient. ✓
2. **Stimulus:** A fictional fraction is $\dfrac{7x-5}{(x-1)(x+3)}$.
   a) Is it proper? Why? **Answer:** Yes; numerator degree 1 < denominator degree 2.
   b) Write its partial-fraction form. **Answer:** $\dfrac{A}{x-1}+\dfrac{B}{x+3}$.
   c) Find $A$ and $B$. **Answer:** $7x-5=A(x+3)+B(x-1)$; $x=1$: $2=4A\Rightarrow A=\tfrac12$; $x=-3$: $-26=-4B\Rightarrow B=\tfrac{13}{2}$.
   d) Verify by recombining. **Answer:** Numerator $\tfrac12(x+3)+\tfrac{13}{2}(x-1)=7x+\tfrac32-\tfrac{13}{2}=7x-5$. ✓
3. **Stimulus:** For fictional numbers $a,b$, it is given that $a+b=9$ and $ab=14$.
   a) Find $a^2+b^2$. **Answer:** $81-28=53$.
   b) Find $(a-b)^2$. **Answer:** $81-56=25$.
   c) Find $a^3+b^3$. **Answer:** $9^3-3(14)(9)=729-378=351$.
   d) Find $\dfrac1a+\dfrac1b$ and check with $a=2$, $b=7$. **Answer:** $\dfrac{a+b}{ab}=\dfrac{9}{14}$; indeed $2+7=9$, $2\times7=14$, and $\tfrac12+\tfrac17=\tfrac{9}{14}$. ✓

