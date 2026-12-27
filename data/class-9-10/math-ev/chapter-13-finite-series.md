# Class 9-10 — Mathematics (English Version)
## Chapter 13: Finite Series

### Editorial Note
আসসালামু আলাইকুম। This chapter follows the NCTB 2026 curriculum sequence; the English Version table of contents has been checked for chapter order and title, while printed page numbers remain **unverified**. All explanations, examples and exercises are original editorial writing, not a translation-copy of the Bangla Version. Fictional practice contexts are marked as such. **Status: qc**

### Chapter Introduction
A **sequence** is an ordered list of numbers. When we add its terms we get a **series**. This chapter studies **finite** series — series with a fixed, countable number of terms. Two patterns dominate school mathematics and everyday life. In an **arithmetic progression (AP)** each term differs from the previous one by the same amount: a bus fare rising by a fixed taka each year, seats increasing row by row. In a **geometric progression (GP)** each term is obtained by multiplying the previous one by the same factor: a culture doubling every hour, a value shrinking to a fixed fraction each year.

Throughout, $a$ = first term, $d$ = common difference (AP), $r$ = common ratio (GP), $n$ = number of terms, $T_n$ = $n$-th term, $S_n$ = sum of the first $n$ terms.

| Symbol | Meaning | Used in |
|---|---|---|
| $a$ | first term | AP and GP |
| $d$ | common difference | AP |
| $r$ | common ratio | GP |
| $n$ | term number / number of terms | AP and GP |
| $T_n$ | $n$-th term | AP and GP |
| $S_n$ | sum of first $n$ terms | AP and GP |

### Learning Outcomes
After this chapter, the learner will be able to —
1. Recognise AP and GP and distinguish between them.
2. Find the common difference and the $n$-th term of an AP.
3. Find the sum of the first $n$ terms of an AP.
4. Find the common ratio and the $n$-th term of a GP.
5. Find the sum of the first $n$ terms of a GP, choosing the correct form.
6. Insert arithmetic and geometric means between two numbers.
7. Determine which term of a series equals a given value, and how many terms a series has.
8. Apply series formulae to savings, seating, growth and decay problems.

---

## Lesson 1: The $n$-th Term of an Arithmetic Progression

**Objective:** Identify an AP, compute $d$, and find any term directly without listing all terms.

**Key Words**
1. **Arithmetic progression (AP)** — সমান্তর ধারা: successive differences are equal.
2. **Common difference ($d$)** — সাধারণ অন্তর: next term minus previous term.
3. **First term ($a$)** — প্রথম পদ.
4. **$n$-th term ($T_n$)** — $n$-তম পদ.
5. **Term number ($n$)** — পদের ক্রম.

**Detailed Explanation**
Consider $7, 11, 15, 19, \dots$ Each step adds 4, so $d=4$ and $a=7$. Writing terms through $a$ and $d$ reveals the pattern:

| Term | Value | In terms of $a,d$ |
|---|---|---|
| 1st | $a$ | $a+0d$ |
| 2nd | $a+d$ | $a+1d$ |
| 3rd | $a+2d$ | $a+2d$ |
| 4th | $a+3d$ | $a+3d$ |
| $n$-th | — | $a+(n-1)d$ |

The multiplier of $d$ is always one less than the term number, because the first term has not yet taken any step. Note $d$ may be negative (a decreasing AP) or zero (a constant AP). To test whether a list is an AP, check **every** successive difference, not just the first two.

**বাংলা সহায়তা:** সমান্তর ধারায় প্রতিবার একই সংখ্যা যোগ বা বিয়োগ হয়। $n$-তম পদে $d$ যোগ হয় $(n-1)$ বার, কারণ প্রথম পদে কোনো ধাপ নেওয়া হয়নি। তাই $T_n=a+(n-1)d$। $d$ ঋণাত্মক হলে ধারা কমতে থাকে।

> **Definition/Formula Box**
> AP: $T_{k+1}-T_k=d$ (constant). $\;T_n=a+(n-1)d$.

**Worked Examples**

*Example 1.* Find the 15th term of $7,11,15,19,\dots$
$a=7,\ d=4$. $T_{15}=7+(15-1)\times4=7+56=63$. Check: $T_2=7+4=11$ ✓.

*Example 2.* The 6th term of an AP is 29 and the 11th term is 54. Find $a$ and $d$.
$a+5d=29$ and $a+10d=54$. Subtracting: $5d=25$, so $d=5$; then $a=29-25=4$. Check: $T_{11}=4+50=54$ ✓.

*Example 3 (fictional practice).* A hall's rows hold 18, 21, 24, … chairs. How many chairs are in row 12?
$a=18,\ d=3$. $T_{12}=18+11\times3=51$ chairs. Check by stepping: row 2 = 21 ✓.

**svg-spec:** Horizontal number line with dots at 7, 11, 15, 19, equal arrows labelled "+4" between consecutive dots, caption "constant difference $d=4$".

**Safe Practical Task:** Measure the heights of 5 stacked identical books added one at a time (or simulate with paper strips), record totals, and check whether they form an AP; predict the height for 10 books.

**⚠ Common Mistakes**
- Using $a+nd$ instead of $a+(n-1)d$.
- Taking $d$ as first minus second term (sign error).
- Assuming a list is an AP after checking only one difference.

**Try Yourself**
1. Find the 20th term of $3,8,13,\dots$ **Answer:** $a=3,d=5$; $T_{20}=3+19\times5=98$.
2. Which term of $50,47,44,\dots$ equals 20? **Answer:** $50+(n-1)(-3)=20 \Rightarrow n-1=10 \Rightarrow n=11$th term.

---

## Lesson 2: Sum of an Arithmetic Series

**Objective:** Derive and use $S_n=\frac{n}{2}[2a+(n-1)d]=\frac{n}{2}(a+T_n)$.

**Key Words**
1. **Series** — ধারা: the sum of sequence terms.
2. **Sum ($S_n$)** — প্রথম $n$ পদের যোগফল.
3. **Pairing** — জোড়া মেলানো: first + last, second + second-last, …
4. **Average term** — গড় পদ: $(a+T_n)/2$.
5. **Finite** — সসীম: having a fixed number of terms.

**Detailed Explanation**
For $S_n=a+(a+d)+\dots+T_n$, write the sum forwards and backwards and add column by column. Each of the $n$ columns totals $a+T_n$, so $2S_n=n(a+T_n)$. Hence the sum is simply: number of terms × average of first and last term.

| $n$ | Series | $S_n$ by pairing |
|---|---|---|
| 4 | $2+5+8+11$ | $\frac42(2+11)=26$ |
| 5 | $2+5+8+11+14$ | $\frac52(2+14)=40$ |
| 10 | $1+2+\dots+10$ | $\frac{10}{2}(1+10)=55$ |

Direct addition confirms 26, 40 and 55. The second form replaces $T_n$ by $a+(n-1)d$ when the last term is unknown.

**বাংলা সহায়তা:** প্রথম ও শেষ পদের যোগফল, দ্বিতীয় ও শেষের আগের পদের যোগফল—সব জোড়ার যোগফল সমান। তাই মোট যোগফল = পদের সংখ্যা × (প্রথম + শেষ) ÷ ২।

> **Definition/Formula Box**
> $S_n=\dfrac{n}{2}(a+T_n)=\dfrac{n}{2}\big[2a+(n-1)d\big]$.

**Worked Examples**

*Example 1.* Sum of the first 20 terms of $3,8,13,\dots$
$T_{20}=98$ (Lesson 1). $S_{20}=\frac{20}{2}(3+98)=10\times101=1010$. Check with second form: $\frac{20}{2}[6+19\times5]=10\times101=1010$ ✓.

*Example 2.* Find $1+2+\dots+100$.
$S_{100}=\frac{100}{2}(1+100)=50\times101=5050$ ✓ (the classic pairing).

*Example 3 (fictional practice).* A saver deposits Tk 400 in month 1, increasing by Tk 50 each month, for 12 months. Total?
$a=400,d=50,n=12$: $S_{12}=\frac{12}{2}[800+11\times50]=6\times1350=8100$ taka. Check: last deposit $400+550=950$; average $(400+950)/2=675$; $675\times12=8100$ ✓.

**svg-spec:** Staircase bars of heights 2, 5, 8, 11 beside an inverted copy; combined shape a rectangle 4 wide, 13 tall, labelled $2S_4=4\times13$.

**Safe Practical Task:** Add the numbers 1 to 30 by pairing on paper, then verify with the formula; time both methods.

**⚠ Common Mistakes**
- Forgetting the division by 2.
- Using $n$ = last term instead of number of terms (e.g. sum of even numbers to 100 has $n=50$).
- Mixing $T_n$ of a different $n$ into the formula.

**Try Yourself**
1. Sum of first 15 terms of $6,10,14,\dots$ **Answer:** $\frac{15}{2}[12+14\times4]=\frac{15}{2}\times68=510$.
2. Sum of all even numbers from 2 to 60. **Answer:** $n=30$; $\frac{30}{2}(2+60)=930$.

---

## Lesson 3: The $n$-th Term of a Geometric Progression

**Objective:** Identify a GP, compute $r$, and find any term.

**Key Words**
1. **Geometric progression (GP)** — গুণোত্তর ধারা: successive ratios are equal.
2. **Common ratio ($r$)** — সাধারণ অনুপাত: next term ÷ previous term.
3. **Power/exponent** — ঘাত/সূচক.
4. **Growth** — বৃদ্ধি ($|r|>1$).
5. **Decay** — হ্রাস ($|r|<1$).

**Detailed Explanation**
In $3,6,12,24,\dots$ each term is double the previous: $r=2$. In $80,40,20,10,\dots$, $r=\tfrac12$. The $n$-th term has been multiplied by $r$ exactly $(n-1)$ times:

| Term | 1st | 2nd | 3rd | 4th | $n$-th |
|---|---|---|---|---|---|
| Form | $a$ | $ar$ | $ar^2$ | $ar^3$ | $ar^{\,n-1}$ |

$r$ can be fractional or negative. If $r<0$, signs alternate: $5,-10,20,-40,\dots$ ($r=-2$). A GP term can never be zero if $a\ne0$ and $r\ne0$.

**বাংলা সহায়তা:** গুণোত্তর ধারায় প্রতিবার একই সংখ্যা দিয়ে গুণ হয়। $n$-তম পদে $r$ দিয়ে গুণ হয় $(n-1)$ বার, তাই $T_n=ar^{n-1}$। $r$ ভগ্নাংশ হলে পদ ছোট হতে থাকে।

> **Definition/Formula Box**
> GP: $T_{k+1}/T_k=r$ (constant). $\;T_n=ar^{\,n-1}$.

**Worked Examples**

*Example 1.* Find the 8th term of $3,6,12,\dots$
$a=3,r=2$: $T_8=3\times2^7=3\times128=384$. Check: $T_4=3\times8=24$ ✓.

*Example 2.* The 3rd term of a GP is 18 and the 6th term is 486. Find $r$ and $a$ (positive ratio).
$ar^2=18,\ ar^5=486$. Dividing: $r^3=27$, $r=3$; then $a=18/9=2$. Check: $2,6,18,54,162,486$ ✓.

*Example 3 (fictional practice).* A sample of 640 units halves every hour. How much remains after 5 halvings (the 6th reading)?
$T_6=640\times(\tfrac12)^5=640/32=20$ units. Check: 640, 320, 160, 80, 40, 20 ✓.

**svg-spec:** Bar chart of 3, 6, 12, 24, 48 with doubling arrows labelled "×2"; beside it shrinking bars 80, 40, 20, 10 labelled "×½".

**Safe Practical Task:** Fold a paper strip in half repeatedly (safely, up to 6 folds), record the number of layers 1, 2, 4, 8… and identify $a$ and $r$.

**⚠ Common Mistakes**
- Using $ar^n$ instead of $ar^{n-1}$.
- Computing $r$ as difference instead of ratio.
- Forgetting sign alternation when $r<0$.

**Try Yourself**
1. 7th term of $5,15,45,\dots$ **Answer:** $5\times3^6=5\times729=3645$.
2. Which term of $2,4,8,\dots$ is 256? **Answer:** $2\times2^{n-1}=256\Rightarrow2^n=256\Rightarrow n=8$.

---

## Lesson 4: Sum of a Geometric Series

**Objective:** Derive and use $S_n=\frac{a(r^n-1)}{r-1}$ ($r>1$) or $\frac{a(1-r^n)}{1-r}$ ($r<1$).

**Key Words**
1. **Geometric series** — গুণোত্তর ধারার যোগফল.
2. **Subtracting shifted sum** — $rS_n-S_n$ কৌশল.
3. **Numerator** — লব.
4. **Denominator** — হর.
5. **Condition $r\ne1$** — $r\ne1$ শর্ত.

**Detailed Explanation**
Let $S_n=a+ar+\dots+ar^{n-1}$. Multiply by $r$: $rS_n=ar+\dots+ar^n$. Subtracting, all middle terms cancel: $(r-1)S_n=a(r^n-1)$. Both boxed forms are the same formula with signs flipped; choose whichever keeps numbers positive. If $r=1$, every term equals $a$ and $S_n=na$.

| Series | $a,r,n$ | $S_n$ | Direct check |
|---|---|---|---|
| $1+2+4+8$ | $1,2,4$ | $\frac{1(16-1)}{1}=15$ | 15 ✓ |
| $81+27+9+3$ | $81,\frac13,4$ | $\frac{81(1-\frac1{81})}{1-\frac13}=120$ | 120 ✓ |
| $5+5+5+5+5$ | $5,1,5$ | $5\times5=25$ | 25 ✓ |

**বাংলা সহায়তা:** যোগফলকে $r$ দিয়ে গুণ করে বিয়োগ করলে মাঝের পদগুলো কেটে যায়। $r>1$ হলে প্রথম সূত্র, $r<1$ হলে দ্বিতীয় সূত্র ব্যবহার করলে হিসাব সহজ হয়; দুটোই একই সূত্র।

> **Definition/Formula Box**
> $S_n=\dfrac{a(r^n-1)}{r-1}\ (r>1)$; $\quad S_n=\dfrac{a(1-r^n)}{1-r}\ (r<1)$; $\quad r=1:\ S_n=na$.

**Worked Examples**

*Example 1.* Sum of first 8 terms of $3,6,12,\dots$
$S_8=\frac{3(2^8-1)}{2-1}=3\times255=765$. Check: $T_8=384$; sum of previous 7 is 381; $381+384=765$ ✓.

*Example 2.* Sum of $100+50+25+\dots$ to 6 terms.
$a=100,r=\tfrac12$: $S_6=\frac{100(1-(1/2)^6)}{1-1/2}=200\times\frac{63}{64}=196.875$. Check terms: 100+50+25+12.5+6.25+3.125=196.875 ✓.

*Example 3 (fictional practice).* A reward doubles daily starting at Tk 10 for 7 days. Total received?
$S_7=\frac{10(2^7-1)}{1}=10\times127=1270$ taka. Check: 10+20+40+80+160+320+640=1270 ✓.

**svg-spec:** Squares of areas 1, 2, 4, 8 tiling a 15-unit strip; annotation "$S_4=2^4-1=15$".

**Safe Practical Task:** Using counters or drawn dots, build rows 1, 2, 4, 8, 16 and verify the total 31 equals $2^5-1$.

**⚠ Common Mistakes**
- Applying the AP sum formula to a GP.
- Writing $r^{n-1}$ instead of $r^n$ in the sum formula.
- Dividing by $r-1$ when $r=1$.

**Try Yourself**
1. Sum of first 6 terms of $2,6,18,\dots$ **Answer:** $\frac{2(3^6-1)}{2}=728$. (2+6+18+54+162+486=728 ✓)
2. Sum of $48+24+12+6+3$. **Answer:** $\frac{48(1-(1/2)^5)}{1/2}=96\times\frac{31}{32}=93$ ✓.

---

## Lesson 5: Arithmetic and Geometric Means

**Objective:** Insert one or more means between two numbers so the whole list is an AP or GP.

**Key Words**
1. **Arithmetic mean (AM)** — সমান্তর মধ্যপদ.
2. **Geometric mean (GM)** — গুণোত্তর মধ্যপদ.
3. **Insert** — সন্নিবেশ করা.
4. **Between** — মাঝে/মধ্যবর্তী.
5. **Positive root** — ধনাত্মক বর্গমূল.

**Detailed Explanation**
Inserting $k$ arithmetic means between $x$ and $y$ creates an AP of $k+2$ terms with $a=x$, $T_{k+2}=y$, so $d=\frac{y-x}{k+1}$. For one mean, AM $=\frac{x+y}{2}$. Inserting $k$ geometric means gives $r^{k+1}=\frac{y}{x}$; for one mean, GM $=\sqrt{xy}$ (positive, for positive $x,y$).

| Between | Type | Result |
|---|---|---|
| 10 and 30 | 1 AM | 20 |
| 10 and 30 | 3 AMs | 15, 20, 25 ($d=5$) |
| 4 and 36 | 1 GM | 12 |
| 2 and 162 | 3 GMs | 6, 18, 54 ($r=3$) |

Note AM ≥ GM for positive numbers (20 ≥ √300 ≈ 17.32), with equality only when $x=y$.

**বাংলা সহায়তা:** দুটি সংখ্যার মাঝে সমান্তর মধ্যপদ বসালে পুরো তালিকাটি সমান্তর ধারা হয়; গুণোত্তর মধ্যপদ বসালে হয় গুণোত্তর ধারা। একটি মধ্যপদের ক্ষেত্রে AM = গড়, GM = গুণফলের বর্গমূল।

> **Definition/Formula Box**
> One AM $=\frac{x+y}{2}$; one GM $=\sqrt{xy}$. $k$ AMs: $d=\frac{y-x}{k+1}$; $k$ GMs: $r=\left(\frac{y}{x}\right)^{1/(k+1)}$.

**Worked Examples**

*Example 1.* Insert 4 AMs between 5 and 30.
$d=\frac{30-5}{5}=5$. Means: 10, 15, 20, 25. Check AP: 5,10,15,20,25,30 ✓.

*Example 2.* Insert 2 GMs between 3 and 192.
$r^3=192/3=64$, $r=4$. Means: 12, 48. Check: 3,12,48,192 (×4) ✓.

*Example 3.* AM and GM of 8 and 18.
AM $=13$; GM $=\sqrt{144}=12$. Check AM > GM ✓.

**svg-spec:** Number line 5 to 30 with equally spaced ticks at 10, 15, 20, 25; below, multiplicative ticks 3, 12, 48, 192 with ×4 arrows.

**Safe Practical Task:** Choose two ages in your family (with permission) and compute their AM and GM; discuss which is larger.

**⚠ Common Mistakes**
- Dividing by $k$ instead of $k+1$ gaps.
- Taking GM as $(x+y)/2$ or AM as $\sqrt{xy}$ (swapping).
- Forgetting the negative root possibility when $x,y$ allow alternating GP (state assumption).

**Try Yourself**
1. Insert 3 AMs between 7 and 27. **Answer:** $d=5$; 12, 17, 22.
2. Insert 1 GM between 9 and 49. **Answer:** $\sqrt{441}=21$.

---

## Lesson 6: Applications — Position, Count and Mixed Problems

**Objective:** Combine $T_n$ and $S_n$ to solve real-context and two-condition problems.

**Key Words**
1. **Model** — গাণিতিক মডেল.
2. **Condition** — শর্ত.
3. **Simultaneous equations** — সহসমীকরণ.
4. **Last term** — শেষ পদ.
5. **Interpret** — ব্যাখ্যা/অর্থ নির্ণয়.

**Detailed Explanation**
Application routine: (1) decide AP or GP — constant difference or constant ratio? (2) write $a,d/r$ and what is asked; (3) choose $T_n$ or $S_n$; (4) solve; (5) sanity-check size and units. Two given terms give two equations in $a$ and $d$ (or $a$ and $r$).

| Situation | Type | Why |
|---|---|---|
| Salary rises Tk 800 yearly | AP | fixed increase |
| Price falls 10% yearly | GP | multiply by 0.9 |
| Rows gain 2 seats each | AP | fixed increase |
| Bacteria triple hourly | GP | multiply by 3 |

**বাংলা সহায়তা:** প্রথমে ঠিক করো ধারাটি সমান্তর না গুণোত্তর—পার্থক্য ধ্রুবক হলে সমান্তর, অনুপাত ধ্রুবক হলে গুণোত্তর। তারপর $a$, $d$/$r$ লিখে উপযুক্ত সূত্র বসাও এবং উত্তরটি বাস্তবসম্মত কিনা যাচাই করো।

> **Definition/Formula Box**
> AP: $T_n=a+(n-1)d$, $S_n=\frac n2(a+T_n)$. GP: $T_n=ar^{n-1}$, $S_n=\frac{a(r^n-1)}{r-1}$.

**Worked Examples**

*Example 1 (fictional practice).* A machine worth Tk 80,000 loses 10% of its value each year. Value after 3 years?
GP with $a=80000$, $r=0.9$; after 3 years $=80000\times0.9^3=80000\times0.729=58{,}320$ taka. Check stepwise: 72,000 → 64,800 → 58,320 ✓.

*Example 2.* In an AP, $T_4=17$ and $S_4=44$. Find $a$ and $d$.
$a+3d=17$; $S_4=\frac42(2a+3d)=44\Rightarrow2a+3d=22$. Subtracting: $a=5$, then $3d=12$, $d=4$. Check: 5+9+13+17=44 ✓.

*Example 3.* How many terms of $4,7,10,\dots$ sum to 175?
$\frac n2[8+(n-1)3]=175\Rightarrow3n^2+5n-350=0\Rightarrow(3n+35)(n-10)=0$, so $n=10$. Check: $T_{10}=31$; $\frac{10}{2}(4+31)=175$ ✓.

**svg-spec:** Flowchart: "Difference constant? → AP / Ratio constant? → GP" then branches to $T_n$ and $S_n$ formula boxes.

**Safe Practical Task:** Track a fictional savings plan in a table for 8 weeks (AP) and a fictional doubling-points game (GP); compare totals.

**⚠ Common Mistakes**
- Treating percentage change as AP.
- Accepting a negative or fractional $n$ as a term count.
- Answering with $T_n$ when the question asks for total $S_n$.

**Try Yourself**
1. (Fictional practice) Rent starts Tk 9,000 and rises Tk 500 yearly. Rent in year 6? **Answer:** $9000+5\times500=11{,}500$ taka.
2. A GP has $a=1$, $r=3$. Find $S_5$. **Answer:** $\frac{3^5-1}{2}=121$ (1+3+9+27+81 ✓).

---

### Chapter Summary
- AP: constant difference $d$; $T_n=a+(n-1)d$; $S_n=\frac n2(a+T_n)=\frac n2[2a+(n-1)d]$.
- GP: constant ratio $r$; $T_n=ar^{n-1}$; $S_n=\frac{a(r^n-1)}{r-1}$ ($r\ne1$).
- One AM $=\frac{x+y}{2}$; one GM $=\sqrt{xy}$; inserting $k$ means creates $k+1$ gaps.
- Always identify the type first, then choose $T_n$ versus $S_n$, then verify.

### Revision Points
1. $d$ appears $(n-1)$ times in $T_n$; $r$ likewise.
2. $S_n$ (AP) = terms × average of first and last.
3. Sum of first $n$ natural numbers $=\frac{n(n+1)}2$.
4. Percentage growth/decay is GP with $r=1\pm$ rate.
5. Reject non-positive-integer $n$ in counting problems.

### Terminology
| English | বাংলা | Meaning |
|---|---|---|
| sequence | অনুক্রম | ordered list |
| series | ধারা | sum of terms |
| common difference | সাধারণ অন্তর | fixed step in AP |
| common ratio | সাধারণ অনুপাত | fixed multiplier in GP |
| arithmetic mean | সমান্তর মধ্যপদ | AP middle term |
| geometric mean | গুণোত্তর মধ্যপদ | GP middle term |
| finite | সসীম | fixed number of terms |

### Exam Strategy
Write $a$, $d$/$r$, $n$ explicitly before substituting; state which formula you use; keep fractions exact until the final step; for "which term" questions solve for $n$ and confirm it is a positive integer; end application answers with units and a one-line check.

---

### Practice (10) — with answers
1. 12th term of $9,13,17,\dots$ **Ans:** $9+11\times4=53$.
2. Sum of first 18 terms of $2,5,8,\dots$ **Ans:** $\frac{18}{2}[4+17\times3]=9\times55=495$.
3. 9th term of $1,3,9,\dots$ **Ans:** $3^8=6561$.
4. Sum of first 7 terms of $4,8,16,\dots$ **Ans:** $\frac{4(2^7-1)}{1}=508$.
5. Which term of $100,95,90,\dots$ is 45? **Ans:** $100-5(n-1)=45\Rightarrow n=12$.
6. Insert 5 AMs between 2 and 32. **Ans:** $d=5$; 7, 12, 17, 22, 27.
7. Insert 2 GMs between 5 and 135. **Ans:** $r=3$; 15, 45.
8. AP with $a=12$, $d=-2$: find $S_{10}$. **Ans:** $\frac{10}{2}[24-18]=30$.
9. GP with $a=27$, $r=\frac13$: find $S_4$. **Ans:** $27+9+3+1=40$.
10. (Fictional practice) Seats per row: 20, 23, 26, … for 15 rows. Total seats? **Ans:** $\frac{15}{2}[40+14\times3]=\frac{15}{2}\times82=615$.

### MCQ (15) — answers with explanation
1. Common difference of $4,9,14,\dots$ is — (a) 5 (b) 4 (c) 9 (d) 14. **Ans: (a)** $9-4=5$.
2. 10th term of $1,4,7,\dots$ is — (a) 28 (b) 30 (c) 31 (d) 34. **Ans: (a)** $1+9\times3=28$.
3. $S_n$ for AP equals — (a) $n(a+T_n)$ (b) $\frac n2(a-T_n)$ (c) $\frac n2(a+T_n)$ (d) $na+T_n$. **Ans: (c)** pairing result.
4. Sum $1+\dots+50$ is — (a) 1225 (b) 1250 (c) 1275 (d) 2550. **Ans: (c)** $\frac{50}{2}\times51=1275$.
5. Common ratio of $2,6,18,\dots$ is — (a) 4 (b) 6 (c) 3 (d) 12. **Ans: (c)** $6/2=3$.
6. 6th term of $5,10,20,\dots$ is — (a) 80 (b) 160 (c) 320 (d) 640. **Ans: (b)** $5\times2^5=160$.
7. $S_5$ of $1,2,4,8,16$ is — (a) 30 (b) 32 (c) 31 (d) 63. **Ans: (c)** $2^5-1=31$.
8. AM of 14 and 26 is — (a) 18 (b) 40 (c) 22 (d) 20. **Ans: (d)** $40/2=20$.
9. GM of 16 and 25 is — (a) 20 (b) 20.5 (c) 400 (d) 9. **Ans: (a)** $\sqrt{400}=20$.
10. Which is a GP? — (a) 2,4,6,8 (b) 3,6,12,24 (c) 5,10,15,20 (d) 1,3,6,10. **Ans: (b)** ratio 2 throughout.
11. If $a=7,d=3$, $T_9$ is — (a) 28 (b) 25 (c) 34 (d) 31. **Ans: (d)** $7+8\times3=31$.
12. If $r=1$, $S_n$ equals — (a) $a^n$ (b) $n^a$ (c) $a$ (d) $na$. **Ans: (d)** all terms equal $a$.
13. Inserting 3 AMs creates how many gaps? — (a) 3 (b) 4 (c) 5 (d) 2. **Ans: (b)** $k+1=4$.
14. 4th term of $81,27,9,\dots$ is — (a) 3 (b) 1 (c) 6 (d) $\frac13$. **Ans: (a)** $81\times(1/3)^3=3$.
15. $S_{10}$ of $10,20,30,\dots$ is — (a) 500 (b) 550 (c) 1000 (d) 1100. **Ans: (b)** $\frac{10}{2}(10+100)=550$.

### Short Questions (8) — with answers
1. Define finite series. **Ans:** Sum of a fixed number of sequence terms.
2. Find $d$ if $T_1=6$, $T_5=26$ in an AP. **Ans:** $6+4d=26\Rightarrow d=5$.
3. Find $r$ if $T_1=4$, $T_4=108$ in a GP. **Ans:** $4r^3=108\Rightarrow r=3$.
4. Sum of first 12 odd numbers. **Ans:** $1,3,\dots,23$; $\frac{12}{2}(1+23)=144$ ($=12^2$).
5. Which term of $3,12,48,\dots$ is 768? **Ans:** $3\times4^{n-1}=768\Rightarrow4^{n-1}=256\Rightarrow n=5$.
6. AM and GM of 5 and 20. **Ans:** AM $=12.5$, GM $=10$.
7. $S_6$ of AP $a=3$, $d=7$. **Ans:** $\frac62[6+35]=123$.
8. Why must $n$ be a positive integer in term-count problems? **Ans:** Terms are counted; fractional/negative counts have no meaning.

### Creative Questions (3)

**Creative 1 (fictional practice stimulus).** A school library buys books monthly: 120 books in month 1, then 15 more each month than the previous month.
(a) Write the first four monthly purchases. **Ans:** 120, 135, 150, 165.
(b) How many books are bought in month 10? **Ans:** $120+9\times15=255$.
(c) How many books in the first 10 months? **Ans:** $\frac{10}{2}(120+255)=1875$.
(d) In which month does the purchase first exceed 300? **Ans:** $120+15(n-1)>300\Rightarrow n-1>12\Rightarrow n\ge14$; month 14 gives $120+195=315$ (month 13 gives exactly 300).

**Creative 2 (fictional practice stimulus).** A pond plant covers 8 m² and doubles its area every week.
(a) Area after 1 and 2 weeks? **Ans:** 16 m², 32 m².
(b) Area in week 7 (counting the start as week 1)? **Ans:** $8\times2^6=512$ m².
(c) Total of weekly areas for weeks 1–7? **Ans:** $\frac{8(2^7-1)}{1}=1016$ m².
(d) The pond is 1000 m². In which week does coverage first exceed half the pond? **Ans:** Need $8\times2^{n-1}>500\Rightarrow2^{n-1}>62.5\Rightarrow n-1=6$, week 7 (512 m²).

**Creative 3.** Two numbers have AM 25 and GM 24.
(a) Write two equations for the numbers $x,y$. **Ans:** $x+y=50$, $xy=576$.
(b) Find the numbers. **Ans:** Roots of $t^2-50t+576=0=(t-18)(t-32)$; numbers 18 and 32.
(c) Insert one AM and one GM between them and compare. **Ans:** AM $=25$, GM $=24$; AM > GM.
(d) Insert 6 AMs between 18 and 32. **Ans:** $d=\frac{14}{7}=2$; means 20, 22, 24, 26, 28, 30.
