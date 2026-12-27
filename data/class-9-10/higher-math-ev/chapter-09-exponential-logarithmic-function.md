# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 9: Exponential and Logarithmic Function

### Editorial Note
আসসালামু আলাইকুম। This chapter is original teaching material written for Megamind Educare learners. It is not copied or translated from any textbook, guidebook, or website. The main explanation is in English, with Bangla support lines to help understanding. Status: qc (quality-checked draft), not verified against an official printed edition; printed page numbers are unverified and are not claimed here. All religions are respected, every learner has equal dignity, and bullying or mocking for any reason is not acceptable in study or in class. Numbers used in growth and decay stories are fictional practice numbers unless stated otherwise.

### Chapter Introduction
Some quantities grow by adding the same amount again and again, such as saving a fixed sum every week. Other quantities grow by multiplying by the same factor again and again, such as a fictional colony of bacteria doubling every hour. Multiplication repeated in this regular way leads to the exponential function. Its inverse, the logarithmic function, answers the reverse question: "To what power must I raise the base to get this number?" Together, these two functions help us model growth, decay, sound intensity scales, acidity scales, and many scientific measurements. In this chapter we study their graphs, their laws, how to solve equations and inequalities involving them, and how to apply them carefully.
> Bangla support: বারবার একই সংখ্যা দিয়ে গুণ করলে যে বৃদ্ধি হয়, সেটাই সূচকীয় (exponential) বৃদ্ধি। লগারিদম তার উল্টো প্রশ্নের উত্তর দেয় — ভিত্তিকে কত ঘাতে তুললে ওই সংখ্যাটি পাওয়া যাবে।

### Learning Outcomes
By the end of this chapter, learners will be able to:
1. Define an exponential function and sketch its graph for bases greater than 1 and between 0 and 1.
2. Apply the laws of indices, including zero, negative, and fractional indices.
3. Define a logarithmic function as the inverse of an exponential function and sketch its graph.
4. Apply the laws of logarithms for products, quotients, and powers.
5. Use the change-of-base formula to evaluate logarithms in any valid base.
6. Solve exponential and logarithmic equations by making bases equal or by taking logarithms.
7. Solve simple exponential and logarithmic inequalities, remembering when the inequality sign reverses.
8. Model fictional growth and decay situations and interpret the answer in context.

### Lesson 1: The Exponential Function and Its Graph
**Objective:** To recognise $f(x)=a^x$ ($a>0$, $a\ne1$), find its values, and describe its graph.
**Key Words**
- exponential — সূচকীয় — involving a variable in the power
- base — ভিত্তি — the number being raised to a power
- index / exponent — সূচক / ঘাত — the power to which the base is raised
- asymptote — অসীমস্পর্শী রেখা — a line the graph approaches but never touches
- domain and range — ডোমেন ও রেঞ্জ — allowed inputs and resulting outputs

**Explanation**
An exponential function has the form $f(x)=a^x$, where the base $a$ is a positive constant not equal to 1, and the variable $x$ is in the index. This is different from a power function such as $x^2$, where the variable is the base. Because $a^x$ is positive for every real $x$ when $a>0$, the graph always lies above the $x$-axis. The $y$-intercept is always $(0,1)$ because $a^0=1$.

If $a>1$, the function increases: larger $x$ gives larger $a^x$. If $0<a<1$, the function decreases: larger $x$ gives smaller $a^x$. In both cases the $x$-axis ($y=0$) is a horizontal asymptote.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $2^x$ | $1/4$ | $1/2$ | $1$ | $2$ | $4$ | $8$ |
| $(1/2)^x$ | $4$ | $2$ | $1$ | $1/2$ | $1/4$ | $1/8$ |

Reading the table: $2^x$ doubles at each step to the right, while $(1/2)^x$ halves. The two graphs are mirror images of each other in the $y$-axis, because $(1/2)^x = 2^{-x}$. The domain is all real numbers; the range is $y>0$.
> Bangla support: $a>1$ হলে ফাংশন বাড়ে, $0<a<1$ হলে কমে। গ্রাফ কখনো $x$-অক্ষকে ছোঁয় না, কারণ $a^x$ সবসময় ধনাত্মক।
> **Definition Box:** $f(x)=a^x$, $a>0$, $a\ne1$, is an exponential function. $f(0)=1$; domain $=\mathbb{R}$; range $=\{y:y>0\}$; asymptote $y=0$.

**Worked Examples**
1. (Fictional practice) Evaluate $f(x)=3^x$ at $x=-2,0,2$.
Step 1: $3^{-2}=1/3^2=1/9$. Step 2: $3^0=1$. Step 3: $3^2=9$.
**Answer:** $1/9,\ 1,\ 9$.
2. (Fictional practice) State whether $g(x)=(2/5)^x$ increases or decreases, and give its $y$-intercept.
Step 1: Base $2/5$ lies between 0 and 1, so values shrink as $x$ grows. Step 2: $g(0)=1$.
**Answer:** Decreasing; $y$-intercept $(0,1)$.
3. (Fictional practice) For $h(x)=5\cdot2^x$, find $h(3)$ and explain the effect of the factor 5.
Step 1: $2^3=8$. Step 2: $5\times8=40$. Step 3: The factor 5 stretches every output five times; the $y$-intercept becomes $(0,5)$.
**Answer:** $h(3)=40$; vertical stretch by factor 5.

**svg-spec:** Two smooth curves on labelled axes: rising curve $y=2^x$ and falling curve $y=(1/2)^x$, both passing through $(0,1)$, dashed asymptote $y=0$, gridlines, no person.

**Safe Practical Activity:** Fold a strip of paper in half repeatedly and record the number of layers: 1, 2, 4, 8, 16. Plot layers against folds and notice the doubling pattern. Stop before forcing thick folds; work on a table, away from sharp edges.

**⚠ Common Mistakes**
- Writing $2^3=6$ (multiplying base by index) instead of $2\times2\times2=8$.
- Thinking the graph crosses the $x$-axis; $a^x$ is never zero or negative.
- Confusing $x^2$ (variable base) with $2^x$ (variable index).

**Try Yourself:** Evaluate $(1/3)^{-2}$ and state the range of $y=(1/3)^x$.
**Answer:** $(1/3)^{-2}=3^2=9$; range $y>0$.

### Lesson 2: Laws of Indices
**Objective:** To simplify expressions using index laws, including zero, negative, and fractional indices.
**Key Words**
- index law — সূচকের সূত্র — a rule for combining powers
- reciprocal — বিপরীত ভগ্নাংশ — $1/a$ for a non-zero $a$
- fractional index — ভগ্নাংশ সূচক — a power such as $1/2$ meaning a root
- surd / root — মূল / করণী — e.g. $\sqrt{a}=a^{1/2}$
- simplify — সরলীকরণ — rewrite in the simplest form

**Explanation**
Index laws let us combine powers of the same base without expanding everything. They hold for $a>0$ (and for integer indices, for $a\ne0$). A negative index means "take the reciprocal"; a fractional index $1/n$ means "take the $n$-th root"; $m/n$ means root and power together.

| Law | Statement | Example |
|---|---|---|
| Product | $a^m \times a^n = a^{m+n}$ | $2^3\times2^4=2^7=128$ |
| Quotient | $a^m \div a^n = a^{m-n}$ | $5^6\div5^4=5^2=25$ |
| Power of a power | $(a^m)^n = a^{mn}$ | $(3^2)^3=3^6=729$ |
| Zero index | $a^0=1\ (a\ne0)$ | $7^0=1$ |
| Negative index | $a^{-n}=1/a^n$ | $2^{-3}=1/8$ |
| Fractional index | $a^{1/n}=\sqrt[n]{a}$ | $27^{1/3}=3$ |
| General fraction | $a^{m/n}=(\sqrt[n]{a})^m$ | $16^{3/4}=(\sqrt[4]{16})^3=2^3=8$ |
| Power of product | $(ab)^n=a^nb^n$ | $(2x)^3=8x^3$ |

Check the general-fraction example: $\sqrt[4]{16}=2$ because $2^4=16$, and $2^3=8$. Working root-first keeps numbers small.
> Bangla support: একই ভিত্তির ঘাত গুণে সূচক যোগ হয়, ভাগে বিয়োগ হয়। ঋণাত্মক সূচক মানে বিপরীত ভগ্নাংশ, ভগ্নাংশ সূচক মানে মূল।
> **Formula Box:** $a^m a^n=a^{m+n}$; $a^m/a^n=a^{m-n}$; $(a^m)^n=a^{mn}$; $a^0=1$; $a^{-n}=1/a^n$; $a^{m/n}=(\sqrt[n]{a})^m$.

**Worked Examples**
1. (Fictional practice) Simplify $x^5 \times x^{-2} \div x^4$ ($x\ne0$).
Step 1: Add indices for multiplication: $5+(-2)=3$. Step 2: Subtract for division: $3-4=-1$. Step 3: $x^{-1}=1/x$.
**Answer:** $1/x$.
2. (Fictional practice) Evaluate $81^{3/4}$.
Step 1: $\sqrt[4]{81}=3$ since $3^4=81$. Step 2: $3^3=27$.
**Answer:** $27$.
3. (Fictional practice) Simplify $(2a^3b^{-1})^2$.
Step 1: Square each factor: $2^2=4$, $(a^3)^2=a^6$, $(b^{-1})^2=b^{-2}$. Step 2: Rewrite negative index as denominator.
**Answer:** $4a^6/b^2$.

**svg-spec:** Flow diagram with three boxes showing $a^{m/n}$ splitting into "root $n$" then "power $m$", with the example $16^{3/4}\to2\to8$; symbolic only, no person.

**Safe Practical Activity:** Using a calculator-free table, write powers of 2 from $2^{-3}$ to $2^{6}$ and check each step doubles. Compare with a partner respectfully and correct any slip together.

**⚠ Common Mistakes**
- Adding indices when bases differ, e.g. $2^3\times3^2\ne6^5$.
- Writing $(a^m)^n=a^{m+n}$ instead of $a^{mn}$.
- Treating $a^{-2}$ as negative; it is positive: $1/a^2$.

**Try Yourself:** Simplify $(3x^{-2})^2 \times x^5$.
**Answer:** $9x^{-4}\times x^5=9x$.


### Lesson 3: The Logarithmic Function and Its Graph
**Objective:** To define $\log_a x$ as the inverse of $a^x$ and describe its graph, domain, and range.
**Key Words**
- logarithm — লগারিদম — the index to which the base must be raised
- inverse function — বিপরীত ফাংশন — a function that undoes another
- argument — লগের ভেতরের রাশি — the number whose logarithm is taken
- common logarithm — সাধারণ লগারিদম — logarithm to base 10, written $\log x$
- natural logarithm — স্বাভাবিক লগারিদম — logarithm to base $e$, written $\ln x$

**Explanation**
If $a^y=x$, then $y=\log_a x$. The logarithm is simply the index. For example, $2^3=8$ says the same thing as $\log_2 8=3$. The base must satisfy $a>0$, $a\ne1$, and the argument must be positive: $x>0$, because $a^y$ is always positive.

Because logarithm and exponential undo each other, $a^{\log_a x}=x$ (for $x>0$) and $\log_a(a^y)=y$. Their graphs are reflections of each other in the line $y=x$.

| $x$ | $1/8$ | $1/4$ | $1/2$ | $1$ | $2$ | $4$ | $8$ |
|---|---|---|---|---|---|---|---|
| $\log_2 x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |

For $a>1$, $\log_a x$ increases slowly; it crosses the $x$-axis at $(1,0)$ and has the $y$-axis ($x=0$) as a vertical asymptote. Domain: $x>0$. Range: all real numbers. For $0<a<1$, the graph decreases.
> Bangla support: $a^y=x$ হলে $y=\log_a x$। লগের ভেতরের সংখ্যা অবশ্যই ধনাত্মক হতে হবে; গ্রাফ $(1,0)$ দিয়ে যায়।
> **Definition Box:** $y=\log_a x \iff a^y=x$, where $a>0$, $a\ne1$, $x>0$. In particular $\log_a1=0$ and $\log_a a=1$.

**Worked Examples**
1. (Fictional practice) Find $\log_3 81$.
Step 1: Ask: $3^?=81$. Step 2: $3^4=81$.
**Answer:** $4$.
2. (Fictional practice) Find $\log_{1/2} 8$.
Step 1: $(1/2)^y=8=2^3$. Step 2: $(1/2)^{-3}=2^3=8$, so $y=-3$.
**Answer:** $-3$.
3. (Fictional practice) Solve $\log_x 25=2$ for $x>0$, $x\ne1$.
Step 1: Rewrite: $x^2=25$. Step 2: $x=5$ or $x=-5$; base must be positive, so reject $-5$.
**Answer:** $x=5$.

**svg-spec:** Axes with curve $y=2^x$, curve $y=\log_2 x$, and dashed line $y=x$ showing mirror symmetry; intercepts $(0,1)$ and $(1,0)$ marked; no person.

**Safe Practical Activity:** On graph paper, plot the points from the table above and join them with a smooth curve. Check with a ruler that reflecting in $y=x$ matches $y=2^x$ points. Use pencils safely and share materials kindly.

**⚠ Common Mistakes**
- Taking $\log$ of zero or a negative number; it is undefined in real numbers.
- Writing $\log_2 8 = 4$ by dividing 8 by 2; the answer is the index, 3.
- Forgetting base conditions $a>0$, $a\ne1$.

**Try Yourself:** Find $\log_5(1/25)$.
**Answer:** $-2$, because $5^{-2}=1/25$.

### Lesson 4: Laws of Logarithms and Change of Base
**Objective:** To expand and condense logarithmic expressions and to change the base of a logarithm.
**Key Words**
- product law — গুণফলের সূত্র — $\log_a(MN)=\log_a M+\log_a N$
- quotient law — ভাগফলের সূত্র — $\log_a(M/N)=\log_a M-\log_a N$
- power law — ঘাতের সূত্র — $\log_a(M^p)=p\log_a M$
- change of base — ভিত্তি পরিবর্তন — rewriting a log in a new base
- condense — একত্র করা — combine several logs into one

**Explanation**
Logarithm laws come directly from index laws. If $M=a^p$ and $N=a^q$, then $MN=a^{p+q}$, so the log of a product is the sum of the logs. Similarly, division subtracts indices, and raising to a power multiplies the index. All arguments must be positive.

| Law | Statement | Example |
|---|---|---|
| Product | $\log_a(MN)=\log_a M+\log_a N$ | $\log_2 8+\log_2 4=\log_2 32=5$ |
| Quotient | $\log_a(M/N)=\log_a M-\log_a N$ | $\log_3 27-\log_3 3=\log_3 9=2$ |
| Power | $\log_a(M^p)=p\log_a M$ | $\log_2 8^2=2\log_2 8=6$ |
| Change of base | $\log_a x=\dfrac{\log_b x}{\log_b a}$ | $\log_2 10=\log 10/\log 2\approx3.322$ |

The change-of-base formula lets a calculator (which usually has $\log$ base 10 and $\ln$ base $e$) evaluate any logarithm. A useful special case is $\log_a b \times \log_b a = 1$.
> Bangla support: গুণের লগ = লগের যোগ, ভাগের লগ = লগের বিয়োগ, ঘাতের লগে ঘাত সামনে গুণ হয়ে আসে। ভিত্তি বদলাতে ভাগ আকারে লিখতে হয়।
> **Formula Box:** $\log_a(MN)=\log_aM+\log_aN$; $\log_a(M/N)=\log_aM-\log_aN$; $\log_a(M^p)=p\log_aM$; $\log_a x=\log_b x/\log_b a$.

**Worked Examples**
1. (Fictional practice) Evaluate $\log_2 12-\log_2 3$.
Step 1: Quotient law: $\log_2(12/3)=\log_2 4$. Step 2: $2^2=4$.
**Answer:** $2$.
2. (Fictional practice) Given $\log 2\approx0.3010$ and $\log 3\approx0.4771$, find $\log 6$ and $\log 1.5$.
Step 1: $\log6=\log2+\log3\approx0.3010+0.4771=0.7781$. Step 2: $\log1.5=\log3-\log2\approx0.4771-0.3010=0.1761$.
**Answer:** $\log6\approx0.7781$; $\log1.5\approx0.1761$.
3. (Fictional practice) Evaluate $\log_4 8$ using change of base.
Step 1: $\log_4 8=\log_2 8/\log_2 4$. Step 2: $=3/2$.
**Answer:** $3/2$. Check: $4^{3/2}=(\sqrt4)^3=2^3=8$. ✓

**svg-spec:** Three labelled arrows showing product→sum, quotient→difference, power→multiple, plus a fraction bar for change of base; symbolic only, no person.

**Safe Practical Activity:** In pairs, each learner writes one log expression, swaps, and condenses the partner's expression into a single log. Check each other's domain conditions politely.

**⚠ Common Mistakes**
- Writing $\log(M+N)=\log M+\log N$; there is no law for a sum inside a log.
- Cancelling logs like fractions, e.g. $\log 6/\log 3=\log 2$ (false; correct value $\log_3 6\approx1.631$).
- Applying laws when arguments could be negative.

**Try Yourself:** Write $2\log_5 3-\log_5 9$ as a single logarithm and evaluate.
**Answer:** $\log_5(9/9)=\log_5 1=0$.


### Lesson 5: Exponential and Logarithmic Equations and Inequalities
**Objective:** To solve equations and simple inequalities involving exponentials and logarithms.
**Key Words**
- equation — সমীকরণ — a statement that two expressions are equal
- inequality — অসমতা — a statement using $<$, $>$, $\le$, or $\ge$
- same base method — একই ভিত্তি পদ্ধতি — rewrite both sides with one base, equate indices
- extraneous root — অতিরিক্ত/অগ্রহণযোগ্য মূল — a solution that fails the original conditions
- reverse the sign — চিহ্ন উল্টে যাওয়া — inequality flips when base is between 0 and 1

**Explanation**
Two main strategies solve exponential equations. First, if both sides can be written with the same base, equate the indices. Second, if not, take logarithms of both sides and use the power law. For logarithmic equations, condense into a single log, rewrite in index form, then check that every argument is positive.

For inequalities, remember monotonicity: if $a>1$, $a^x$ and $\log_a x$ increase, so order is preserved. If $0<a<1$, they decrease, so the inequality sign reverses.

| Situation | Rule | Example |
|---|---|---|
| $a^x=a^y$ | $x=y$ | $2^x=2^5\Rightarrow x=5$ |
| $a>1$, $a^x>a^y$ | $x>y$ | $3^x>27\Rightarrow x>3$ |
| $0<a<1$, $a^x>a^y$ | $x<y$ | $(1/2)^x>1/8\Rightarrow x<3$ |
| $\log_a x = k$ | $x=a^k$, check $x>0$ | $\log_2 x=4\Rightarrow x=16$ |

Always finish by checking solutions in the original equation, especially after condensing logs.
> Bangla support: দুই পাশে একই ভিত্তি করা গেলে সূচক সমান ধরো। ভিত্তি 0 ও 1-এর মাঝে হলে অসমতার চিহ্ন উল্টে যায়। শেষে মূল যাচাই করো।
> **Formula Box:** $a^x=a^y\Rightarrow x=y$. If $0<a<1$ and $a^x>a^y$, then $x<y$ (sign reverses). Log solutions must keep every argument $>0$.

**Worked Examples**
1. (Fictional practice) Solve $4^{x+1}=8^{x-1}$.
Step 1: Write in base 2: $2^{2(x+1)}=2^{3(x-1)}$. Step 2: Equate indices: $2x+2=3x-3$. Step 3: $x=5$. Check: $4^6=4096$, $8^4=4096$. ✓
**Answer:** $x=5$.
2. (Fictional practice) Solve $\log_2(x-1)+\log_2(x+1)=3$.
Step 1: Condense: $\log_2(x^2-1)=3$. Step 2: $x^2-1=8$, so $x^2=9$, $x=\pm3$. Step 3: Arguments need $x-1>0$, i.e. $x>1$; reject $x=-3$.
**Answer:** $x=3$.
3. (Fictional practice) Solve $(1/3)^x \le 1/27$.
Step 1: $1/27=(1/3)^3$. Step 2: Base $1/3$ is between 0 and 1, so reverse: $x\ge3$.
**Answer:** $x\ge3$.

**svg-spec:** Number line with shaded region $x\ge3$ beside a falling exponential curve crossing $y=1/27$ at $x=3$; symbolic only, no person.

**Safe Practical Activity:** Make three equation cards and three solution cards, shuffle, and match them. Explain your matching reason aloud to a partner; listen respectfully to a different method.

**⚠ Common Mistakes**
- Equating indices when bases are not yet the same.
- Forgetting to reject roots that make a log argument zero or negative.
- Not reversing the inequality sign for bases between 0 and 1.

**Try Yourself:** Solve $9^x=27$ and $\log_3 x>2$.
**Answer:** $3^{2x}=3^3\Rightarrow x=3/2$; $\log_3x>2\Rightarrow x>9$ (with $x>0$ automatically).

### Lesson 6: Growth and Decay Applications
**Objective:** To model fictional exponential growth and decay and interpret the results.
**Key Words**
- growth factor — বৃদ্ধির গুণক — the multiplier each period, greater than 1
- decay factor — ক্ষয়ের গুণক — the multiplier each period, between 0 and 1
- half-life — অর্ধায়ু — time for a quantity to halve
- compound interest — চক্রবৃদ্ধি মুনাফা — interest earned on principal plus past interest
- model — মডেল — a mathematical description of a situation

**Explanation**
If a quantity starts at $P$ and is multiplied by factor $r$ each period, after $t$ periods its value is $A=P\,r^t$. For growth, $r>1$ (for example $r=1.05$ means 5% growth per period). For decay, $0<r<1$ (for example $r=0.9$ means 10% loss per period). Compound interest is the same model: $A=P(1+i)^n$.

| Model | Formula | Meaning of symbols |
|---|---|---|
| Growth/decay | $A=P\,r^t$ | $P$ start, $r$ factor, $t$ periods |
| Compound amount | $A=P(1+i)^n$ | $i$ rate per period, $n$ periods |
| Half-life | $A=P(1/2)^{t/h}$ | $h$ = half-life period |

To find how long growth takes, logarithms undo the power: from $r^t=A/P$, take logs to get $t=\log(A/P)/\log r$. All stories below use fictional practice numbers; real situations need real measured data.
> Bangla support: প্রতি ধাপে একই গুণকে বাড়লে বা কমলে $A=P r^t$ মডেল ব্যবহার হয়। সময় বের করতে লগ নিতে হয়। এখানকার সংখ্যাগুলো কাল্পনিক অনুশীলনের জন্য।
> **Formula Box:** $A=P\,r^t$; growth $r>1$, decay $0<r<1$; time $t=\dfrac{\log(A/P)}{\log r}$.

**Worked Examples**
1. (Fictional practice) A fictional savings amount of 10,000 taka grows at 10% per year compound. Find the amount after 2 years.
Step 1: $A=10000(1.10)^2$. Step 2: $(1.10)^2=1.21$. Step 3: $10000\times1.21=12100$.
**Answer:** 12,100 taka (fictional).
2. (Fictional practice) A fictional sample of 800 units halves every 3 hours. How much remains after 9 hours?
Step 1: Number of half-lives $=9/3=3$. Step 2: $A=800(1/2)^3=800/8=100$.
**Answer:** 100 units (fictional).
3. (Fictional practice) A fictional population of 5,000 grows by factor 1.2 each year. After how many whole years does it first exceed 10,000?
Step 1: Need $1.2^t>2$. Step 2: $t>\log2/\log1.2\approx0.3010/0.0792\approx3.80$. Step 3: First whole year is 4. Check: $5000\times1.2^4=5000\times2.0736=10368>10000$. ✓
**Answer:** After 4 years (fictional).

**svg-spec:** Two curves from same start point: rising growth curve and falling decay curve with half-life marks at equal time intervals; axes labelled with fictional units; no person.

**Safe Practical Activity:** Simulate decay with 64 counters: remove half each round, record 64, 32, 16, 8, 4, and plot the values. Keep counters tidy and return them afterwards.

**⚠ Common Mistakes**
- Using $r=5$ for 5% growth instead of $r=1.05$.
- Adding percentages for compound growth instead of multiplying factors.
- Reporting a fractional time when the question asks for whole periods, without checking.

**Try Yourself:** (Fictional practice) A value of 2,000 decays by factor 0.8 each year. Find its value after 2 years.
**Answer:** $2000\times0.8^2=2000\times0.64=1280$ (fictional).

### Chapter Summary
The exponential function $f(x)=a^x$ ($a>0$, $a\ne1$) has domain all real numbers, range $y>0$, intercept $(0,1)$, and asymptote $y=0$; it increases for $a>1$ and decreases for $0<a<1$. Index laws combine powers of the same base and give meaning to zero, negative, and fractional indices. The logarithmic function $y=\log_a x$ is its inverse, defined only for $x>0$, with intercept $(1,0)$ and asymptote $x=0$. Logarithm laws turn products into sums, quotients into differences, and powers into multiples; change of base rewrites any log for calculation. Equations are solved by equal bases or by taking logs, with domain checks; inequalities reverse when the base is between 0 and 1. The model $A=Pr^t$ describes growth and decay, and logarithms find the time needed.

### Revision Notes
- $a^0=1$, $a^{-n}=1/a^n$, $a^{m/n}=(\sqrt[n]{a})^m$ — root first keeps numbers small.
- $y=\log_a x \iff a^y=x$; argument must be positive; $\log_a1=0$, $\log_a a=1$.
- No law exists for $\log(M+N)$; never split a sum inside a log.
- Change of base: $\log_a x=\log_b x/\log_b a$; also $\log_a b\cdot\log_b a=1$.
- Inequality sign flips only when $0<a<1$.
- Always check log-equation roots in the original equation.
- Growth factor for $p\%$ increase is $1+p/100$; for $p\%$ decrease, $1-p/100$.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Exponential function | সূচকীয় ফাংশন | $f(x)=a^x$, variable in the index |
| Base | ভিত্তি | Number raised to a power; $a>0$, $a\ne1$ |
| Index | সূচক | The power |
| Asymptote | অসীমস্পর্শী রেখা | Line approached but never touched |
| Logarithm | লগারিদম | Index needed to obtain a number from a base |
| Common log | সাধারণ লগ | Base 10, written $\log x$ |
| Natural log | স্বাভাবিক লগ | Base $e$, written $\ln x$ |
| Change of base | ভিত্তি পরিবর্তন | $\log_a x=\log_b x/\log_b a$ |
| Growth factor | বৃদ্ধির গুণক | Multiplier $r>1$ per period |
| Half-life | অর্ধায়ু | Time to halve |

### Exam Tips
- Rewrite both sides in the smallest common base before equating indices.
- State domain conditions ($x>0$ for arguments) before solving log equations; examiners award marks for rejecting invalid roots.
- Show the change-of-base step explicitly when using calculator values.
- For inequalities, write one line justifying whether the sign reverses.
- In growth problems, define $P$, $r$, and $t$ with units, and check whole-period answers by substitution.
- Keep at least four decimal places in intermediate log values to avoid rounding errors.


### Practice Exercises
Solve each problem. (Fictional practice numbers where a story is used.)
1. Evaluate $2^{-4}+4^{1/2}$.
**Answer:** $1/16+2=33/16$.
2. Simplify $(a^4b^{-2})^3 \div a^5$.
**Answer:** $a^{12}b^{-6}/a^5=a^7/b^6$.
3. Find $\log_7 49-\log_7 7$.
**Answer:** $2-1=1$.
4. Solve $3^{2x-1}=27$.
**Answer:** $2x-1=3$, so $x=2$.
5. Solve $\log_5(x+4)=2$.
**Answer:** $x+4=25$, so $x=21$ (argument positive ✓).
6. Given $\log2\approx0.3010$, estimate $\log 32$.
**Answer:** $5\log2\approx1.5050$.
7. Solve $5^x>125$.
**Answer:** $5^x>5^3$ and base $>1$, so $x>3$.
8. Solve $\log_2 x+\log_2(x-2)=3$.
**Answer:** $\log_2(x(x-2))=3\Rightarrow x^2-2x-8=0\Rightarrow x=4$ or $x=-2$; reject $-2$ (arguments must be positive), so $x=4$.
9. (Fictional practice) 6,000 taka grows at 5% compound yearly. Find the amount after 2 years.
**Answer:** $6000(1.05)^2=6000\times1.1025=6615$ taka (fictional).
10. Evaluate $\log_9 27$ by change of base.
**Answer:** $\log_3 27/\log_3 9=3/2$.

### MCQ
Choose the correct option.
1. The value of $8^{2/3}$ is —
a) 2  b) 4  c) 6  d) 16
**Answer: b** — $\sqrt[3]{8}=2$ and $2^2=4$.
2. The range of $y=3^x$ is —
a) $y>0$  b) $y\ge0$  c) all real $y$  d) $y>1$
**Answer: a** — a positive base to any real power is positive, never zero.
3. $\log_2 32$ equals —
a) 4  b) 16  c) 5  d) 6
**Answer: c** — $2^5=32$.
4. Which expression is undefined in real numbers?
a) $\log_2 1$  b) $\log_{1/2} 4$  c) $2^{-3}$  d) $\log_3(-9)$
**Answer: d** — a log argument must be positive.
5. $\log_a(MN)$ equals —
a) $\log_a M+\log_a N$  b) $\log_a M\times\log_a N$  c) $\log_a(M+N)$  d) $\log_a M-\log_a N$
**Answer: a** — product law of logarithms.
6. If $2^x=1/16$, then $x$ is —
a) $-2$  b) $-4$  c) $4$  d) $1/4$
**Answer: b** — $2^{-4}=1/16$.
7. The graph of $y=\log_3 x$ crosses the $x$-axis at —
a) $(0,1)$  b) $(3,0)$  c) $(1,0)$  d) $(0,0)$
**Answer: c** — $\log_3 1=0$.
8. $(x^3)^4 \div x^5$ simplifies to —
a) $x^7$  b) $x^2$  c) $x^{12}$  d) $x^{17}$
**Answer: a** — $x^{12}/x^5=x^7$.
9. $\log_4 2$ equals —
a) 2  b) $1/4$  c) $-2$  d) $1/2$
**Answer: d** — $4^{1/2}=2$.
10. The solution of $(1/5)^x>1/25$ is —
a) $x>2$  b) $x<2$  c) $x>5$  d) $x<5$
**Answer: b** — base between 0 and 1 reverses the inequality: $(1/5)^2=1/25$, so $x<2$.
11. Given $\log2\approx0.3010$, $\log 20$ is approximately —
a) 0.6020  b) 1.0410  c) 1.3010  d) 2.3010
**Answer: c** — $\log20=\log2+\log10\approx0.3010+1=1.3010$.
12. A fictional quantity doubles every hour from 50 units. After 4 hours it is —
a) 800 units  b) 400 units  c) 200 units  d) 1000 units
**Answer: a** — $50\times2^4=50\times16=800$ (fictional).
13. $\log_a b \times \log_b a$ equals (valid bases) —
a) 0  b) 1  c) $ab$  d) $\log_{ab}1$
**Answer: b** — by change of base the product telescopes to 1.
14. The solution of $\log_3(x-2)=2$ is —
a) 7  b) 8  c) 11  d) 5
**Answer: c** — $x-2=9$, so $x=11$.
15. Which function is decreasing?
a) $y=4^x$  b) $y=\log_4 x$  c) $y=10^x$  d) $y=(3/4)^x$
**Answer: d** — its base $3/4$ lies between 0 and 1.

### Short Questions
1. Why must the base of a logarithm not equal 1?
**Answer:** $1^y=1$ for every $y$, so $\log_1 x$ would not give a unique index; also $1^y$ never equals any $x\ne1$.
2. State the domain and range of $y=\log_5 x$.
**Answer:** Domain $x>0$; range all real numbers.
3. Write $2^5=32$ in logarithmic form.
**Answer:** $\log_2 32=5$.
4. Simplify $\log_6 12+\log_6 3-\log_6 6$.
**Answer:** $\log_6(12\times3/6)=\log_6 6=1$.
5. Why is there no law for $\log(M+N)$?
**Answer:** Index laws combine products and quotients, not sums; e.g. $\log(10+10)=\log20\approx1.301$ but $\log10+\log10=2$.
6. Solve $7^{x}=7^{2x-3}$.
**Answer:** Equate indices: $x=2x-3$, so $x=3$.
7. (Fictional practice) A fictional amount halves every 5 years from 1,600 units. How much remains after 15 years?
**Answer:** Three half-lives: $1600/2^3=200$ units (fictional).
8. Explain in one sentence why exponential graphs never touch the $x$-axis.
**Answer:** $a^x>0$ for every real $x$ when $a>0$, so $y$ can approach 0 but never equal it.

### Creative Questions
**Creative Question 1**
Stimulus: (Fictional practice) A fictional school science club grows a harmless fictional culture starting with 200 units. It triples every 2 hours, modelled by $N=200\cdot3^{t/2}$, where $t$ is hours.
a) Find $N$ when $t=0$ and when $t=2$.
**Answer:** $t=0$: $200$. $t=2$: $200\times3=600$ units (fictional).
b) Find $N$ after 6 hours.
**Answer:** $N=200\cdot3^3=200\times27=5400$ units (fictional).
c) After how many hours does $N$ reach 16,200?
**Answer:** $3^{t/2}=16200/200=81=3^4$, so $t/2=4$ and $t=8$ hours.
d) Explain why this model cannot describe the culture forever.
**Answer:** Real growth is limited by food, space, and waste; the pure exponential model assumes unlimited resources, so eventually growth slows. The numbers here are fictional practice values.

**Creative Question 2**
Stimulus: Let $f(x)=2^x$ and $g(x)=\log_2 x$.
a) Find $f(3)$ and $g(8)$.
**Answer:** $f(3)=8$; $g(8)=3$.
b) Show that $g(f(x))=x$ for all real $x$.
**Answer:** $g(2^x)=\log_2(2^x)=x$ by the definition of logarithm.
c) Solve $f(x)=g(64)$.
**Answer:** $g(64)=6$, so $2^x=6$; taking logs, $x=\log_2 6=\log6/\log2\approx0.7781/0.3010\approx2.585$.
d) Sketch-described: state intercepts and asymptotes of both graphs and their geometric relationship.
**Answer:** $f$ has intercept $(0,1)$, asymptote $y=0$; $g$ has intercept $(1,0)$, asymptote $x=0$. The graphs are mirror images in the line $y=x$ because the functions are inverses.

**Creative Question 3**
Stimulus: (Fictional practice) A fictional machine worth 80,000 taka loses 20% of its value each year.
a) Write a model $V(t)$ for its value after $t$ years.
**Answer:** Decay factor $0.8$, so $V(t)=80000(0.8)^t$ (fictional).
b) Find its value after 2 years.
**Answer:** $80000\times0.64=51200$ taka (fictional).
c) After how many whole years does the value first fall below 40,000 taka?
**Answer:** Need $0.8^t<0.5$; $t>\log0.5/\log0.8\approx(-0.3010)/(-0.0969)\approx3.11$, so first whole year is 4. Check: $80000\times0.8^4=80000\times0.4096=32768<40000$, while year 3 gives $40960>40000$. ✓
d) A learner claims the value reaches zero after 5 years because $5\times20\%=100\%$. Explain the error.
**Answer:** Each year's 20% is taken from the current, smaller value, not the original. The value is multiplied by $0.8$ each year and stays positive: after 5 years $80000\times0.8^5=26214.4$ taka (fictional), not zero.
