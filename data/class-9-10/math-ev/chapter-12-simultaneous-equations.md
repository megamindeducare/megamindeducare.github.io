# Class 9-10 — Mathematics (English Version)
## Chapter 12: Simple Simultaneous Equations in Two Variables

### Editorial Note
আসসালামু আলাইকুম। এই অধ্যায়টি NCTB 2026 পাঠ্যক্রমের ধারণা অনুসরণ করে তৈরি; English Version (EV) Table of Contents (TOC) অনুযায়ী অধ্যায়ের নাম ও ক্রম যাচাই করা হয়েছে, তবে মূল বইয়ের পৃষ্ঠা নম্বর unverified (যাচাইকৃত নয়)। এটি Bangla Version-এর অনুবাদ-কপি নয় — ব্যাখ্যা ও সব উদাহরণ original; কাল্পনিক practice পরিস্থিতি সেভাবেই চিহ্নিত। হিসাব যাচাইসহ qc (quality check) করা হয়েছে।

### Chapter Introduction
One equation in two unknowns has infinitely many solutions, but two such equations together usually pin down exactly one pair (x, y). Such a pair of equations is called simultaneous. We solve them by substitution, elimination and cross-multiplication, interpret them as intersecting lines, and use them to model problems about numbers, ages, costs and mixtures.

### Learning Outcomes
After completing this chapter, you will be able to:
1. Explain what a solution of a simultaneous pair means.
2. Classify a pair as having one, no, or infinitely many solutions.
3. Solve a pair by substitution.
4. Solve a pair by elimination (addition/subtraction).
5. Solve a pair by cross-multiplication and state its formula.
6. Form simultaneous equations from word problems.
7. Reduce equations involving 1/x, 1/y or fractions to linear form.
8. Verify every solution by substituting into both original equations.

---

## Lesson 1: What Is a Simultaneous Pair?

**Objective:** To understand solutions geometrically and algebraically.

**Key Words:** simultaneous equations (সহসমীকরণ), variable (চলক), solution (সমাধান), intersecting lines (ছেদকারী রেখা), consistent (সঙ্গতিপূর্ণ)

**Detailed Explanation:** A linear equation ax + by = c represents a straight line. Two lines may intersect at one point (one solution), be parallel (no solution), or coincide (infinitely many solutions).

| Case | Lines | Solutions | Condition (a₁x+b₁y=c₁, a₂x+b₂y=c₂) |
|---|---|---|---|
| Intersecting | Cross once | Exactly one | a₁/a₂ ≠ b₁/b₂ |
| Parallel | Never meet | None | a₁/a₂ = b₁/b₂ ≠ c₁/c₂ |
| Coincident | Same line | Infinitely many | a₁/a₂ = b₁/b₂ = c₁/c₂ |

**বাংলা সহায়তা:** দুটি সমীকরণ মানে দুটি সরলরেখা। ছেদ করলে একটিই সমাধান, সমান্তরাল হলে সমাধান নেই, একই রেখা হলে অসংখ্য সমাধান।

> **Definition/Formula Box:** A solution is a pair (x, y) satisfying **both** equations. Unique solution exists iff a₁b₂ − a₂b₁ ≠ 0.

**Worked Examples**

1. *Solve x + y = 5, x − y = 1 by inspection/guess-and-check reasoning.* Steps: add: 2x = 6, x = 3; then y = 2. **(3, 2)**. Check: 3+2=5, 3−2=1. ✓
2. *Classify x + y = 3 and 2x + 2y = 8.* Steps: second ÷ 2 gives x + y = 4, contradicting x + y = 3 → **no solution** (parallel). Check: ratios 1/2 = 1/2 ≠ 3/8. ✓
3. *Classify x + y = 3 and 2x + 2y = 6.* Steps: second is twice the first → **infinitely many solutions**, e.g., (0,3), (1,2), (3,0). Check each satisfies both. ✓

```svg-spec
viewBox 0 0 440 260; axes; line1 from (40,220) to (380,60) labelled x+y=5; line2 from (40,60) to (380,220) labelled x−y=1; intersection dot labelled (3,2) schematically.
```

**Safe Practical Task:** On graph paper, plot x + y = 4 and x − y = 2 and read the intersection; confirm (3, 1) algebraically.

**⚠ Common Mistakes:** Giving only x as "the solution" — a solution is a pair; assuming every pair of equations has exactly one solution.

**Try Yourself:** Classify 2x + y = 5 and 4x + 2y = 10. **Answer:** Coincident — infinitely many solutions.

---

## Lesson 2: Solution by Substitution

**Objective:** To solve by expressing one variable in terms of the other.

**Key Words:** substitution (প্রতিস্থাপন), express (প্রকাশ করা), isolate (একপাশে আনা), back-substitute (মান ফিরিয়ে বসানো), verify (যাচাই করা)

**Detailed Explanation:** Choose the variable with coefficient 1 (or −1) if possible, express it from one equation, substitute into the other, solve the one-variable equation, then back-substitute.

| Step | Action |
|---|---|
| 1 | From one equation, write y = … (in terms of x) |
| 2 | Substitute into the other equation |
| 3 | Solve for x |
| 4 | Back-substitute to find y; verify in both |

**বাংলা সহায়তা:** একটি সমীকরণ থেকে y-কে x দিয়ে প্রকাশ করে অন্যটিতে বসাও। সহগ 1 থাকলে সেই চলকটাই বেছে নাও — হিসাব সহজ হয়।

> **Definition/Formula Box:** Substitution method: isolate one variable, substitute, solve, back-substitute, verify.

**Worked Examples**

1. *y = 2x and x + y = 12.* Steps: x + 2x = 12 → x = 4; y = 8. **(4, 8)**. Check: 4+8=12, 8=2×4. ✓
2. *2x + y = 13 and x − y = 2.* Steps: from second y = x − 2; substitute: 2x + x − 2 = 13 → 3x = 15 → x = 5; y = 3. **(5, 3)**. Check: 10+3=13, 5−3=2. ✓
3. *3x + y = 11 and x + 2y = 7.* Steps: y = 11 − 3x; substitute: x + 22 − 6x = 7 → −5x = −15 → x = 3; y = 11 − 9 = 2. **(3, 2)**. Check: 9+2=11, 3+4=7. ✓

```svg-spec
viewBox 0 0 440 200; flow boxes: y = 11 − 3x → substitute → −5x = −15 → x = 3 → y = 2; arrows between; caption substitution flow.
```

**Safe Practical Task:** Make up your own pair with solution (2, 5) (e.g., x + y = 7, y − x = 3) and exchange with a partner to solve.

**⚠ Common Mistakes:** Substituting back into the same equation used for isolation (gives an identity); sign errors when expanding brackets.

**Try Yourself:** y = x + 1 and x + y = 9. **Answer:** x = 4, y = 5.

---

## Lesson 3: Solution by Elimination

**Objective:** To eliminate one variable by adding or subtracting multiples of the equations.

**Key Words:** elimination (অপনয়ন/বর্জন), coefficient (সহগ), multiple (গুণিতক), add/subtract (যোগ/বিয়োগ), simplify (সরল করা)

**Detailed Explanation:** Multiply equations so that one variable has equal (or opposite) coefficients, then subtract (or add) to eliminate it.

| Situation | Action |
|---|---|
| Same coefficient, same sign | Subtract equations |
| Same coefficient, opposite signs | Add equations |
| Different coefficients | Multiply to make LCM coefficients first |

**বাংলা সহায়তা:** কোনো চলকের সহগ সমান করে যোগ/বিয়োগে সেটিকে বাদ দাও। চিহ্ন একই হলে বিয়োগ, বিপরীত হলে যোগ।

> **Definition/Formula Box:** Elimination: scale equations so one variable cancels on addition/subtraction; solve for the other; back-substitute.

**Worked Examples**

1. *2x + 3y = 12 and 2x − y = 4.* Steps: subtract: 4y = 8 → y = 2; then 2x − 2 = 4 → x = 3. **(3, 2)**. Check: 6+6=12, 6−2=4. ✓
2. *3x + 2y = 17 and 5x − 2y = 7.* Steps: add: 8x = 24 → x = 3; 9 + 2y = 17 → y = 4. **(3, 4)**. Check: 9+8=17, 15−8=7. ✓
3. *5x + 2y = 19 and 3x − 2y = 5.* Steps: add: 8x = 24 → x = 3; 15 + 2y = 19 → y = 2. **(3, 2)**. Check: 15+4=19, 9−4=5. ✓

```svg-spec
viewBox 0 0 440 220; two equation rows aligned in columns 3x +2y =17 and 5x −2y =7; bracket labelled add; result row 8x = 24; y terms crossed out.
```

**Safe Practical Task:** Solve x + y = 10, x − y = 4 by elimination and by substitution; note which felt faster and why.

**⚠ Common Mistakes:** Multiplying only one term of an equation instead of every term; subtracting with sign slips.

**Try Yourself:** 4x + y = 14 and 2x + y = 8. **Answer:** Subtract: 2x = 6 → x = 3, y = 2.

---

## Lesson 4: Cross-Multiplication Method

**Objective:** To apply the cross-multiplication formula accurately.

**Key Words:** cross-multiplication (বজ্রগুণন পদ্ধতি), standard form (আদর্শ আকার), determinant (নির্ণায়ক), formula (সূত্র), cyclic order (চক্রীয় ক্রম)

**Detailed Explanation:** Write equations as a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0. Then

x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁).

Remember the cyclic order b→c, c→a, a→b for the three denominators.

| Denominator for | Formula |
|---|---|
| x | b₁c₂ − b₂c₁ |
| y | c₁a₂ − c₂a₁ |
| 1 | a₁b₂ − a₂b₁ |

**বাংলা সহায়তা:** প্রথমে দুটি সমীকরণকেই ax + by + c = 0 আকারে সাজাও — ধ্রুবক পদ বামে আনতে চিহ্ন বদলাতে ভুলো না। তারপর চক্রীয় ক্রমে সূত্র বসাও।

> **Definition/Formula Box:** x = (b₁c₂ − b₂c₁)/(a₁b₂ − a₂b₁), y = (c₁a₂ − c₂a₁)/(a₁b₂ − a₂b₁), provided a₁b₂ − a₂b₁ ≠ 0.

**Worked Examples**

1. *3x + 2y = 16 and x − y = 2.* Steps: standard form 3x+2y−16=0, x−y−2=0. x/(2·(−2) − (−1)(−16)) = y/((−16)(1) − (−2)(3)) = 1/(3·(−1) − 1·2) → x/(−20) = y/(−10) = 1/(−5) → **x = 4, y = 2**. Check: 12+4=16, 4−2=2. ✓
2. *2x + 5y = 9 and 3x − y = 5.* Steps: 2x+5y−9=0, 3x−y−5=0. Denominators: x: 5·(−5)−(−1)(−9) = −34; y: (−9)(3)−(−5)(2) = −17; 1: 2·(−1)−3·5 = −17. So x = (−34)/(−17) = **2**, y = (−17)/(−17) = **1**. Check: 4+5=9, 6−1=5. ✓
3. *2x + 3y = 3 and x − 2y = 5.* Steps: 2x+3y−3=0, x−2y−5=0. x denom: 3·(−5)−(−2)(−3) = −21; y denom: (−3)(1)−(−5)(2) = 7; 1 denom: 2·(−2)−1·3 = −7. x = (−21)/(−7) = **3**, y = 7/(−7) = **−1**. Check: 6−3=3, 3+2=5. ✓

```svg-spec
viewBox 0 0 440 220; table rows a1 b1 c1 / a2 b2 c2 with diagonal cross arrows between b-c, c-a, a-b column pairs; caption cyclic cross-multiplication.
```

**Safe Practical Task:** Solve Example 1 again by elimination and confirm the same pair (4, 2).

**⚠ Common Mistakes:** Forgetting to change the sign of the constant when moving it left; swapping the y-denominator order (c₁a₂ − c₂a₁, not the reverse).

**Try Yourself:** x + y = 6, x − y = 2 by cross-multiplication. **Answer:** x/(−2−2)=y/(−6+6)... careful: standard x+y−6=0, x−y−2=0; x denom = 1·(−2)−(−1)(−6) = −8; y denom = (−6)(1)−(−2)(1) = −4; 1 denom = −1−1 = −2; x = 4, y = 2.

---

## Lesson 5: Word Problems — Numbers, Ages and Costs

**Objective:** To translate word problems into simultaneous equations.

**Key Words:** word problem (কথার অঙ্ক/বাস্তব সমস্যা), translate (রূপান্তর করা), cost (মূল্য), perimeter (পরিসীমা), condition (শর্ত)

**Detailed Explanation:** Name the unknowns, write one equation per condition, solve, and answer in words with units. Two conditions are needed for two unknowns.

| Problem type | Typical equations |
|---|---|
| Sum and difference of numbers | x + y = S, x − y = D |
| Ages with ratio/sum | e.g., F = 3S, F + S = total |
| Two purchases | a₁x + b₁y = cost₁, a₂x + b₂y = cost₂ |

**বাংলা সহায়তা:** অজানা দুটিকে x, y ধরো; প্রতিটি শর্ত থেকে একটি করে সমীকরণ লেখো। শেষে উত্তরে এককসহ কথায় লিখো।

> **Definition/Formula Box:** Two unknowns need two independent conditions. Define variables first, then form equations.

**Worked Examples**

1. *Two numbers sum to 30 and differ by 6 (কাল্পনিক practice).* Steps: x+y=30, x−y=6; add: 2x=36, x=18; y=12. **Numbers 18 and 12.** Check: 18+12=30, 18−12=6. ✓
2. *A father's age is three times his son's; together they are 48 years.* Steps: F=3S, F+S=48 → 4S=48 → S=12, F=36. **Father 36, son 12.** Check: 36=3×12, sum 48. ✓
3. *A rectangle's perimeter is 40 cm; length exceeds width by 4 cm. Find dimensions and area.* Steps: 2(l+w)=40 → l+w=20; l−w=4; add: 2l=24 → l=12, w=8. **12 cm × 8 cm, area 96 cm².** Check perimeter 2(20)=40. ✓

```svg-spec
viewBox 0 0 440 240; rectangle x=80..360 y=60..180 labelled length 12 cm (top), width 8 cm (side); caption perimeter 40 cm, area 96 cm².
```

**Safe Practical Task:** Invent a shopping problem with two items and two receipts (কাল্পনিক practice), swap with a partner, and solve.

**⚠ Common Mistakes:** Using the same letter for two different quantities; answering with x and y instead of the quantities asked for.

**Try Yourself:** Sum 25, difference 5. Find the numbers. **Answer:** 15 and 10.

---

## Lesson 6: Reducible Equations and Mixed Examination Practice

**Objective:** To handle 1/x-type and fraction equations and choose the best method.

**Key Words:** reducible (সরলীকরণযোগ্য), reciprocal (বিপরীত/অন্যোন্যক), fraction (ভগ্নাংশ), method choice (পদ্ধতি নির্বাচন), mixed practice (মিশ্র অনুশীলন)

**Detailed Explanation:** Equations in 1/x and 1/y become linear with u = 1/x, v = 1/y. Fraction equations clear denominators first. Choose substitution when a coefficient is ±1, elimination otherwise, cross-multiplication for a direct formula.

| Form | First move |
|---|---|
| 1/x + 1/y = a | Set u = 1/x, v = 1/y |
| x/2 + y/3 = a | Multiply by LCM 6 |
| Decimal coefficients | Multiply by 10 or 100 |

**বাংলা সহায়তা:** 1/x থাকলে u = 1/x ধরো; ভগ্নাংশ থাকলে ল.সা.গু দিয়ে গুণ করে হর তুলে দাও। শেষে x = 1/u বের করতে ভুলো না।

> **Definition/Formula Box:** u = 1/x, v = 1/y converts reciprocal systems to linear ones; recover x = 1/u, y = 1/v (x, y ≠ 0).

**Worked Examples**

1. *1/x + 1/y = 5 and 1/x − 1/y = 1.* Steps: u+v=5, u−v=1 → u=3, v=2 → **x = 1/3, y = 1/2**. Check: 3+2=5, 3−2=1. ✓
2. *x/2 + y/3 = 4 and x − y = 1.* Steps: multiply first by 6: 3x+2y=24; y=x−1 → 3x+2x−2=24 → 5x=26 → x=26/5=5.2; y=21/5=4.2. Check: 2.6+1.4=4; 5.2−4.2=1. ✓
3. *0.5x + 0.25y = 3 and x − y = 2.* Steps: multiply first by 4: 2x+y=12; y=x−2 → 3x−2=12 → x=14/3, y=8/3. Check: 0.5·(14/3)+0.25·(8/3)=7/3+2/3=3; 14/3−8/3=2. ✓

```svg-spec
viewBox 0 0 440 200; boxes 1/x → u and 1/y → v with arrows; centre box linear system u+v=5, u−v=1; right box x=1/3, y=1/2.
```

**Safe Practical Task:** Write one reciprocal system with a solution you choose first (e.g., x=2, y=4 gives 1/x+1/y=3/4) and test a partner.

**⚠ Common Mistakes:** Reporting u and v as the final answer; clearing fractions from only one side.

**Try Yourself:** 1/x + 1/y = 3, 1/x − 1/y = 1. **Answer:** u=2, v=1 → x = 1/2, y = 1.

---

### Chapter Summary
- A solution satisfies both equations; lines intersect, are parallel, or coincide.
- Substitution: isolate, substitute, back-substitute.
- Elimination: scale and add/subtract to cancel a variable.
- Cross-multiplication: cyclic formula after standard form.
- Word problems: define variables, one equation per condition.
- Reciprocals: u = 1/x, v = 1/y. Always verify.

### Revision Checklist
- [ ] I can classify a pair by coefficient ratios.
- [ ] I can solve by substitution and elimination.
- [ ] I remember the cross-multiplication denominators in order.
- [ ] I can form equations from words.
- [ ] I verify solutions in both original equations.

### Terminology
| English | বাংলা |
|---|---|
| Simultaneous equations | সহসমীকরণ |
| Substitution | প্রতিস্থাপন |
| Elimination | অপনয়ন |
| Cross-multiplication | বজ্রগুণন |
| Consistent / Inconsistent | সঙ্গতিপূর্ণ / অসঙ্গতিপূর্ণ |
| Reciprocal | অন্যোন্যক |

### Exam Strategy
Pick the fastest method: coefficient ±1 suggests substitution; matching coefficients suggest elimination. Show each step on a new line, keep equations aligned, and finish with a verification line — it catches sign errors before they cost marks. In word problems, define variables in words first.

---

### Practice Questions (কাল্পনিক practice)
1. x + y = 9, x − y = 3. **Answer:** x = 6, y = 3.
2. 2x + y = 10, x + y = 7. **Answer:** x = 3, y = 4.
3. 3x + 2y = 12, x − y = 1. **Answer:** y = x−1 → 5x = 14 → x = 14/5, y = 9/5. Check: 42/5+18/5=12. ✓
4. 4x + 3y = 25, 2x + y = 9. **Answer:** y = 9−2x → 4x+27−6x=25 → x = 1, y = 7.
5. 5x − 2y = 4, 3x + 2y = 12. **Answer:** Add: 8x = 16 → x = 2, y = 3.
6. Classify x + 2y = 4, 2x + 4y = 9. **Answer:** Parallel, no solution.
7. Two numbers: sum 50, one is 4 times the other. **Answer:** 40 and 10.
8. 1/x + 1/y = 7, 1/x − 1/y = 3. **Answer:** u = 5, v = 2 → x = 1/5, y = 1/2.
9. x/3 + y/2 = 5, x + y = 12. **Answer:** 2x+3y=30, y=12−x → 2x+36−3x=30 → x = 6, y = 6.
10. A pen and notebook cost 70 taka together; notebook costs 30 taka more than pen (কাল্পনিক practice). **Answer:** p+n=70, n−p=30 → n = 50, p = 20 taka.

### MCQ (15)
1. Solution of x + y = 7, x − y = 1 — a) (4, 3) b) (3, 4) c) (5, 2) d) (7, 0). **Answer: a.** Explanation: add: 2x = 8.
2. Parallel lines give — a) one solution b) no solution c) infinite solutions d) two solutions. **Answer: b.** Explanation: they never meet.
3. If y = 3x and x + y = 16, x = — a) 3 b) 12 c) 4 d) 8. **Answer: c.** Explanation: 4x = 16.
4. 2x + 3y = 13, 2x + y = 9 → y = — a) 1 b) 3 c) 4 d) 2. **Answer: d.** Explanation: subtract: 2y = 4.
5. Unique solution condition — a) a₁b₂ − a₂b₁ ≠ 0 b) a₁ = a₂ c) b₁ = b₂ d) c₁ = c₂. **Answer: a.** Explanation: lines not parallel/coincident.
6. x + y = 10, y = 2x → y = — a) 5 b) 20/3 c) 10/3 d) 4. **Answer: b.** Explanation: 3x = 10, y = 20/3.
7. Coincident lines have — a) no solution b) one solution c) infinitely many solutions d) negative solutions. **Answer: c.** Explanation: same line.
8. 3x + y = 11, x + y = 5 → x = — a) 2 b) 4 c) 5 d) 3. **Answer: d.** Explanation: subtract: 2x = 6.
9. In cross-multiplication, x-denominator is — a) b₁c₂ − b₂c₁ b) a₁b₂ − a₂b₁ c) c₁a₂ − c₂a₁ d) a₁c₂ − a₂c₁. **Answer: a.** Explanation: cyclic b→c.
10. Sum 20, difference 4: larger number — a) 8 b) 12 c) 16 d) 10. **Answer: b.** Explanation: (20+4)/2 = 12.
11. 1/x + 1/y = 4, 1/x − 1/y = 2 → x = — a) 3 b) 1 c) 1/3 d) 1/2. **Answer: c.** Explanation: u = 3, x = 1/3.
12. Which pair is inconsistent? — a) x+y=1, x−y=1 b) x+y=1, 2x+2y=2 c) x=1, y=2 d) x+y=1, x+y=3. **Answer: d.** Explanation: parallel distinct lines.
13. 5x + 2y = 19, 3x − 2y = 5 → x = — a) 3 b) 2 c) 4 d) 1. **Answer: a.** Explanation: add: 8x = 24.
14. Father 3× son, sum 40: son's age — a) 30 b) 10 c) 15 d) 20. **Answer: b.** Explanation: 4S = 40.
15. Standard form of 2x + 3y = 7 for cross-multiplication — a) 2x+3y+7=0 b) 2x−3y−7=0 c) 2x+3y−7=0 d) −2x+3y−7=0. **Answer: c.** Explanation: move 7 left with sign change.

### Short Questions (8)
1. What is a solution of simultaneous equations? **Answer:** A pair (x, y) satisfying both equations.
2. Solve x + y = 8, x − y = 0. **Answer:** x = 4, y = 4.
3. Solve y = x − 2, x + y = 6. **Answer:** x = 4, y = 2.
4. When do two lines have no solution? **Answer:** When they are parallel and distinct.
5. Solve 2x + y = 9, x + y = 5. **Answer:** x = 4, y = 1.
6. State the cross-multiplication formula. **Answer:** x/(b₁c₂−b₂c₁) = y/(c₁a₂−c₂a₁) = 1/(a₁b₂−a₂b₁).
7. Sum 14, difference 2: numbers? **Answer:** 8 and 6.
8. Why verify in both equations? **Answer:** A pair may satisfy one equation but not the other; verification catches errors.

### Creative Questions (3)

**Creative 1 (কাল্পনিক উদ্দীপক):** At a school fair, 2 notebooks and 3 pens cost 160 taka; 1 notebook and 2 pens cost 95 taka.
a) Define variables and write equations. **Answer:** Notebook x, pen y: 2x+3y=160, x+2y=95.
b) Solve by elimination. **Answer:** Double second: 2x+4y=190; subtract first: y=30; x=95−60=35. Notebook 35 taka, pen 30 taka.
c) Cost of 5 notebooks and 5 pens? **Answer:** 5(35+30) = 325 taka.
d) Verify with both receipts and comment on reasonableness. **Answer:** 2(35)+3(30)=70+90=160 ✓; 35+2(30)=95 ✓. Positive prices, notebook dearer than pen — reasonable.

**Creative 2 (কাল্পনিক উদ্দীপক):** The sum of two numbers is 42 and their difference is 8.
a) Write the equations. **Answer:** x+y=42, x−y=8.
b) Find the numbers. **Answer:** x=25, y=17.
c) Find their product and ratio in simplest form. **Answer:** 25×17=425; ratio 25:17 (already simplest).
d) If each number increases by 3, find new sum and difference; comment. **Answer:** 28 and 20; sum 48, difference still 8. Equal increases preserve difference but not sum/ratio.

**Creative 3 (কাল্পনিক উদ্দীপক):** Consider 3x + 4y = 24 and x − y = 1.
a) Write both in standard form. **Answer:** 3x+4y−24=0, x−y−1=0.
b) Solve by substitution. **Answer:** y=x−1 → 3x+4x−4=24 → x=4, y=3.
c) Solve by cross-multiplication and compare. **Answer:** x denom: 4(−1)−(−1)(−24)=−28; y denom: (−24)(1)−(−1)(3)=−21; 1 denom: 3(−1)−1·4=−7; x=4, y=3 — same. ✓
d) Interpret geometrically and verify. **Answer:** Lines intersect at (4,3); check 12+12=24 and 4−3=1. ✓
