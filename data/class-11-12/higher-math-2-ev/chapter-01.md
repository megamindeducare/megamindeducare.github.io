# Class 11-12 Higher Mathematics Second Paper (English Version) — Chapter 1: Real Numbers and Inequalities

## Editorial Note

আসসালামু আলাইকুম। This chapter is an original explanation written for Megamind learners. It is not copied or translated from any textbook. All examples, numbers and practice situations are fictional practice created for learning. The author, edition and page numbers of any prescribed textbook are unverified here, so no such claim is made. বাংলা সহায়তা দেওয়া হয়েছে বোঝার সুবিধার জন্য; মূল গাণিতিক ভাষা English-এ রাখা হয়েছে।

## Introduction

Real numbers describe length, temperature, money, time and position on a line. Inequalities describe limits: at most, at least, between, outside. In this chapter we organise the real number system, measure distance with absolute value, write intervals, solve linear, quadratic, rational and modulus inequalities, and meet supremum and infimum — the least upper bound and greatest lower bound of a set.

## Learning Outcomes

1. Classify natural, integer, rational, irrational and real numbers.
2. Use properties of order and density of rational numbers.
3. Interpret absolute value as distance and use its properties.
4. Write sets as intervals and perform union and intersection.
5. Solve linear and quadratic inequalities by sign analysis.
6. Solve rational inequalities, excluding values that make a denominator zero.
7. Solve modulus equations and modulus inequalities.
8. Find supremum and infimum and distinguish them from maximum and minimum.

## Lesson 1: The Real Number System

**Objective:** To classify real numbers and use order properties correctly.

### Key Words

- Natural number — স্বাভাবিক সংখ্যা
- Integer — পূর্ণসংখ্যা
- Rational number — মূলদ সংখ্যা
- Irrational number — অমূলদ সংখ্যা
- Real line — বাস্তব সংখ্যারেখা

### Explanation

Every point on the number line is a real number, and every real number is a point on the line.

| Set | Symbol | Fictional practice examples |
|---|---|---|
| Natural | N | 1, 2, 3 |
| Integer | Z | -3, 0, 5 |
| Rational | Q | 3/4, -7, 0.25 |
| Irrational | Q' | √2, √5, π |
| Real | R | all rational and irrational numbers |

Thus N ⊂ Z ⊂ Q ⊂ R, and R = Q ∪ Q'. A rational number can be written as p/q with p, q integers and q ≠ 0. Its decimal either terminates or repeats. An irrational decimal neither terminates nor repeats. Between any two distinct real numbers there is a rational number; this is called density. For example, between 1/3 and 1/2 lies their average 5/12.

Order rules: if a < b then a + c < b + c for any c. If c > 0 then ac < bc; if c < 0 then ac > bc — multiplication by a negative number reverses the inequality.

> বাংলা টিপস: ভগ্নাংশ আকারে লেখা গেলেই মূলদ; √2 বা π-কে সঠিক ভগ্নাংশে লেখা যায় না, তাই অমূলদ।

### Definition / Formula Box

- Rational: x = p/q, p, q ∈ Z, q ≠ 0.
- If a < b and c < 0, then ac > bc.
- Average (a+b)/2 lies strictly between a and b when a ≠ b.

### Worked Examples

**Example 1 (fictional practice):** Classify -7, 0, √5 and 22/7.
**Answer:** -7 is an integer, rational and real. 0 is an integer, rational and real. √5 is irrational and real. 22/7 is rational and real; it is an approximation to π, not π itself.

**Example 2 (fictional practice):** Find a rational number between 1/3 and 1/2.
**Answer:** Average = (1/3 + 1/2)/2 = (5/6)/2 = 5/12. Check: 1/3 = 4/12 < 5/12 < 6/12 = 1/2.

**Example 3 (fictional practice):** Write 0.272727… as a fraction.
**Answer:** Let x = 0.272727…. Then 100x = 27.272727…. Subtracting, 99x = 27, so x = 27/99 = 3/11, a rational number.

### Diagram

```svg-spec
Number line from -3 to 3. Mark -7/3, 0, 3/11, 5/12, √2 and π as labelled points. Use different colours for rational and irrational points. No human figures.
```

বাংলা caption: সংখ্যারেখায় মূলদ ও অমূলদ সংখ্যার অবস্থান।

### Safe Practical Task

On paper, draw a number line from -2 to 2 and mark five rational and two irrational numbers. No measuring instrument or outside activity is needed.

### ⚠ Common Mistakes

- Calling 22/7 equal to π.
- Forgetting that 0 is rational and an integer, but not natural in the convention used here.
- Not reversing an inequality after multiplying by a negative number.

### Try Yourself

**Question (fictional practice):** Is -0.125 rational? Give it as a fraction.
**Answer:** Yes. -0.125 = -125/1000 = -1/8.

## Lesson 2: Absolute Value

**Objective:** To interpret |x| as distance and apply its algebraic properties.

### Key Words

- Absolute value — পরম মান
- Modulus — মডুলাস
- Distance — দূরত্ব
- Non-negative — অঋণাত্মক
- Triangle inequality — ত্রিভুজ অসমতা

### Explanation

|x| is the distance of x from 0, so it is never negative. |x - a| is the distance between x and a.

| Statement | Meaning |
|---|---|
| \|5\| = 5 | 5 is 5 units from 0 |
| \|-5\| = 5 | -5 is 5 units from 0 |
| \|x - 3\| = 2 | x is 2 units from 3, so x = 1 or 5 |
| \|x\| < 4 | -4 < x < 4 |

Properties: |ab| = |a||b|, |a/b| = |a|/|b| for b ≠ 0, |a + b| ≤ |a| + |b|, and √x² = |x|, not always x.

> বাংলা টিপস: পরম মান মানে দূরত্ব; দূরত্ব কখনো ঋণাত্মক হয় না।

### Definition / Formula Box

- |x| = x if x ≥ 0; |x| = -x if x < 0.
- |x - a| = distance between x and a.
- |a + b| ≤ |a| + |b|.

### Worked Examples

**Example 1 (fictional practice):** Evaluate |-9| + |3 - 8|.
**Answer:** |-9| = 9 and |3 - 8| = |-5| = 5, so the sum is 14.

**Example 2 (fictional practice):** Solve |x - 2| = 5.
**Answer:** x - 2 = 5 or x - 2 = -5, so x = 7 or x = -3.

**Example 3 (fictional practice):** Verify the triangle inequality for a = 4, b = -1.
**Answer:** |a + b| = |3| = 3. |a| + |b| = 4 + 1 = 5. Indeed 3 ≤ 5.

### Diagram

```svg-spec
Number line with centre point 2, arrows of length 5 to -3 on the left and 7 on the right, both labelled distance 5. No human figures.
```

বাংলা caption: ২ থেকে সমান দূরত্বে থাকা দুটি বিন্দু -৩ ও ৭।

### Safe Practical Task

Choose three pairs of numbers and check on paper that the distance between them equals the absolute value of their difference.

### ⚠ Common Mistakes

- Writing √(-3)² = -3; correctly it is |-3| = 3.
- Dropping the negative case in |x - 2| = 5.
- Thinking |x| < 4 means only x < 4, forgetting x > -4.

### Try Yourself

**Question (fictional practice):** Evaluate |2 - 9| - |-4|.
**Answer:** |-7| - 4 = 7 - 4 = 3.

## Lesson 3: Intervals on the Real Line

**Objective:** To express sets of real numbers as intervals and combine them.

### Key Words

- Interval — ব্যবধান / অন্তরাল
- Open interval — খোলা অন্তরাল
- Closed interval — বদ্ধ অন্তরাল
- Union — সংযোগ (সব উপাদান)
- Intersection — ছেদ (সাধারণ উপাদান)

### Explanation

Interval notation is a short way to write a continuous set of numbers.

| Notation | Set form | Endpoints included? |
|---|---|---|
| (a, b) | a < x < b | neither |
| [a, b] | a ≤ x ≤ b | both |
| [a, b) | a ≤ x < b | a only |
| (a, b] | a < x ≤ b | b only |
| [a, ∞) | x ≥ a | a only |
| (-∞, b) | x < b | neither |

Infinity is not a real number, so it always takes a round bracket. The length of [a, b] is b - a.

> বাংলা টিপস: বর্গবন্ধনী [ ] মানে প্রান্তের সংখ্যাটি আছে, গোলবন্ধনী ( ) মানে নেই।

### Definition / Formula Box

- (a, b) = {x ∈ R : a < x < b}; [a, b] = {x ∈ R : a ≤ x ≤ b}.
- A ∩ B contains numbers in both A and B.
- A ∪ B contains numbers in A or B or both.

### Worked Examples

**Example 1 (fictional practice):** Write (-2, 5] in set form and state whether -2 and 5 belong.
**Answer:** {x ∈ R : -2 < x ≤ 5}. -2 does not belong; 5 belongs.

**Example 2 (fictional practice):** Find (-1, 4) ∩ [2, 6).
**Answer:** Numbers greater than -1, less than 4, at least 2 and less than 6 give [2, 4).

**Example 3 (fictional practice):** Find (-∞, 1) ∪ [3, ∞) in words and check whether 2 belongs.
**Answer:** All real numbers less than 1 or at least 3. The number 2 belongs to neither part, so 2 is not in the union.

### Diagram

```svg-spec
Two horizontal number lines: first shows (-2,5] with open circle at -2, filled circle at 5 and shading between; second shows [2,4) similarly. No human figures.
```

বাংলা caption: খোলা ও বদ্ধ প্রান্ত বোঝাতে ফাঁকা ও ভরা বৃত্ত ব্যবহার করা হয়।

### Safe Practical Task

Write five everyday ranges from your own routine, such as study time, as intervals on paper, deciding carefully whether each endpoint is included.

### ⚠ Common Mistakes

- Writing [a, ∞] with a square bracket at infinity.
- Confusing union with intersection.
- Including an endpoint that has a round bracket.

### Try Yourself

**Question (fictional practice):** Find [0, 3] ∩ (1, 5).
**Answer:** (1, 3], because x must satisfy 0 ≤ x ≤ 3 and 1 < x < 5.

## Lesson 4: Linear, Quadratic and Rational Inequalities

**Objective:** To solve inequalities by isolating x or by a sign chart.

### Key Words

- Inequality — অসমতা
- Sign chart — চিহ্নের ছক
- Critical point — সংকট বিন্দু
- Quadratic — দ্বিঘাত
- Rational expression — মূলদ রাশি

### Explanation

For a linear inequality, isolate x and reverse the sign if you multiply or divide by a negative number. For a quadratic or rational inequality, move everything to one side, factorise, mark critical points (where the expression is zero or undefined), and test the sign in each region.

| Expression | Critical points | Sign pattern |
|---|---|---|
| (x-2)(x-3) | 2, 3 | + , - , + |
| (x-1)/(x+2) | 1, -2 | + , - , + |
| x² + 1 | none | always + |

A denominator can never be zero, so such a point is always excluded, even for ≥ or ≤.

> বাংলা টিপস: ভগ্নাংশের অসমতায় হর শূন্য হয় এমন মান কখনোই উত্তর নয়।

### Definition / Formula Box

- If ax < b with a < 0, then x > b/a.
- (x-a)(x-b) > 0 (a < b) when x < a or x > b.
- (x-a)(x-b) < 0 (a < b) when a < x < b.

### Worked Examples

**Example 1 (fictional practice):** Solve 3x - 5 < 7.
**Answer:** 3x < 12, so x < 4, i.e. (-∞, 4).

**Example 2 (fictional practice):** Solve x² - 5x + 6 > 0.
**Answer:** (x-2)(x-3) > 0. The product is positive outside the roots, so x < 2 or x > 3.

**Example 3 (fictional practice):** Solve (x-1)/(x+2) ≥ 0.
**Answer:** Critical points are 1 and -2. The quotient is positive for x < -2 and x > 1, zero at x = 1, and undefined at x = -2. Hence x < -2 or x ≥ 1.

### Diagram

```svg-spec
Sign chart number line with critical points -2 (open circle, labelled undefined) and 1 (filled circle), signs + - + in the three regions, outer regions shaded. No human figures.
```

বাংলা caption: (x-1)/(x+2) ≥ 0-এর চিহ্নের ছক।

### Safe Practical Task

Invent one linear inequality about a fictional weekly study target and solve it on paper, checking the boundary value by substitution.

### ⚠ Common Mistakes

- Cancelling a factor containing x without considering its sign.
- Including a value that makes a denominator zero.
- Giving a < x < b for a quadratic that should be positive outside its roots.

### Try Yourself

**Question (fictional practice):** Solve -2x + 6 ≥ 0.
**Answer:** -2x ≥ -6; dividing by -2 reverses the sign: x ≤ 3.

## Lesson 5: Modulus Equations and Inequalities

**Objective:** To solve equations and inequalities involving absolute value.

### Key Words

- Modulus equation — মডুলাস সমীকরণ
- Case — ক্ষেত্র / শর্ত
- Within — ভিতরে
- Outside — বাইরে
- Extraneous — বহিরাগত / অগ্রহণযোগ্য

### Explanation

Read |x - a| as distance from a. Equality gives two points. "Less than" gives points inside an interval; "greater than" gives points outside.

| Form (k > 0) | Solution |
|---|---|
| \|x - a\| = k | x = a - k or x = a + k |
| \|x - a\| < k | a - k < x < a + k |
| \|x - a\| > k | x < a - k or x > a + k |
| \|x\| = -2 | no solution |

When both sides contain x, split into cases by the sign inside the modulus, solve, and keep only answers that satisfy the case condition.

> বাংলা টিপস: "কম" হলে মাঝখানে, "বেশি" হলে দুই পাশে — দূরত্ব দিয়ে ভাবলেই সহজ।

### Definition / Formula Box

- |u| = k (k ≥ 0) ⇔ u = k or u = -k.
- |u| < k (k > 0) ⇔ -k < u < k.
- |u| > k (k > 0) ⇔ u < -k or u > k.

### Worked Examples

**Example 1 (fictional practice):** Solve |2x + 1| = 7.
**Answer:** 2x + 1 = 7 gives x = 3; 2x + 1 = -7 gives x = -4. Solutions: x = 3, -4.

**Example 2 (fictional practice):** Solve |x - 3| < 2.
**Answer:** -2 < x - 3 < 2, so 1 < x < 5, i.e. (1, 5).

**Example 3 (fictional practice):** Solve |x + 1| ≥ 3.
**Answer:** x + 1 ≤ -3 or x + 1 ≥ 3, so x ≤ -4 or x ≥ 2.

### Diagram

```svg-spec
Three stacked number lines centred at 3: points 1 and 5 marked for equality with radius 2; interval (1,5) shaded for less than; two outer rays shaded for greater than. No human figures.
```

বাংলা caption: সমান, কম ও বেশি — তিন ক্ষেত্রে মডুলাসের সমাধান।

### Safe Practical Task

On paper, describe a fictional temperature that stays within 2 degrees of 28°C as a modulus inequality and solve it.

### ⚠ Common Mistakes

- Writing |x - 3| < 2 as x < 5 only.
- Accepting a solution of |x| = -2.
- Forgetting to check case conditions when x appears on both sides.

### Try Yourself

**Question (fictional practice):** Solve |x - 4| ≤ 1.
**Answer:** -1 ≤ x - 4 ≤ 1, so 3 ≤ x ≤ 5.

## Lesson 6: Supremum and Infimum

**Objective:** To find least upper bounds and greatest lower bounds of sets.

### Key Words

- Upper bound — ঊর্ধ্বসীমা
- Lower bound — নিম্নসীমা
- Supremum — সর্বনিম্ন ঊর্ধ্বসীমা
- Infimum — সর্বোচ্চ নিম্নসীমা
- Bounded set — সীমাবদ্ধ সেট

### Explanation

An upper bound of a set S is a number M such that every element of S is ≤ M. The smallest such M is the supremum, sup S. A lower bound m satisfies m ≤ every element; the largest such m is the infimum, inf S. If the supremum belongs to S it is the maximum; if the infimum belongs to S it is the minimum. An open end can have a supremum that is not attained.

| Set S | sup S | max? | inf S | min? |
|---|---|---|---|---|
| (0, 2) | 2 | no | 0 | no |
| [-1, 4] | 4 | yes, 4 | -1 | yes, -1 |
| {1/n : n ∈ N} | 1 | yes, 1 | 0 | no |

> বাংলা টিপস: supremum হলো সবচেয়ে ছোট ঊর্ধ্বসীমা; সেটে থাকলেই তা maximum।

### Definition / Formula Box

- sup S = least upper bound of S.
- inf S = greatest lower bound of S.
- Maximum exists only when sup S ∈ S; minimum only when inf S ∈ S.

### Worked Examples

**Example 1 (fictional practice):** For S = {x : 0 < x < 2}, find sup, inf, maximum and minimum.
**Answer:** sup S = 2 and inf S = 0. Neither 2 nor 0 belongs to S, so there is no maximum and no minimum.

**Example 2 (fictional practice):** For S = [-1, 4], find sup, inf, maximum and minimum.
**Answer:** sup S = maximum = 4; inf S = minimum = -1, since both endpoints belong to S.

**Example 3 (fictional practice):** For S = {1/n : n = 1, 2, 3, …}, find sup and inf.
**Answer:** The largest element is 1/1 = 1, so sup S = maximum = 1. Elements approach 0 but never equal 0, so inf S = 0 with no minimum.

### Diagram

```svg-spec
Number line showing open interval (0,2) shaded with open circles at 0 and 2 labelled infimum and supremum, and a second line showing [-1,4] with filled circles labelled minimum and maximum. No human figures.
```

বাংলা caption: খোলা প্রান্তে supremum থাকে কিন্তু maximum থাকে না।

### Safe Practical Task

List five fictional test scores of your own invention, then identify the maximum, minimum, supremum and infimum of that finite set.

### ⚠ Common Mistakes

- Claiming (0, 2) has maximum 2.
- Thinking every bounded set has a maximum and a minimum.
- Confusing an upper bound, such as 100 for (0, 2), with the supremum 2.

### Try Yourself

**Question (fictional practice):** For S = [3, 7), find sup, inf, maximum and minimum.
**Answer:** sup S = 7 with no maximum; inf S = minimum = 3.

## Summary

Real numbers form a complete line containing rationals and irrationals. Absolute value measures distance. Intervals write continuous sets briefly. Sign charts solve quadratic and rational inequalities, distance thinking solves modulus problems, and supremum/infimum describe the tightest bounds of a set, whether or not they are attained.

## Revision

- Reverse the inequality when multiplying or dividing by a negative number.
- A denominator-zero value is never included.
- |x-a| < k is an interval; |x-a| > k is two rays.
- Open endpoint: bound exists, extreme value may not.

## Key Terms

- **Rational number:** a number of the form p/q, q ≠ 0.
- **Absolute value:** distance from zero.
- **Interval:** a continuous set of real numbers.
- **Critical point:** where an expression is zero or undefined.
- **Supremum / Infimum:** least upper bound / greatest lower bound.

## Exam Tips

- Draw a sign chart or number line before writing the final interval.
- State excluded values explicitly.
- Check one test number in each region.
- Write the answer in interval notation and, if asked, in set form.

## Practice

1. (Fictional practice) Classify √9, -2/3 and √7. **Answer:** √9 = 3 is natural, integer, rational; -2/3 is rational; √7 is irrational. All are real.
2. (Fictional practice) Solve 5x - 10 > 15. **Answer:** 5x > 25, so x > 5.
3. (Fictional practice) Solve -3x ≤ 12. **Answer:** Dividing by -3 reverses the sign: x ≥ -4.
4. (Fictional practice) Evaluate |-6| - |2 - 5|. **Answer:** 6 - 3 = 3.
5. (Fictional practice) Write {x : -4 ≤ x < 1} as an interval. **Answer:** [-4, 1).
6. (Fictional practice) Find (-3, 2] ∩ [0, 5). **Answer:** [0, 2].
7. (Fictional practice) Solve x² - x - 6 < 0. **Answer:** (x-3)(x+2) < 0, so -2 < x < 3.
8. (Fictional practice) Solve (x+3)/(x-1) < 0. **Answer:** Critical points -3 and 1; the quotient is negative between them: -3 < x < 1.
9. (Fictional practice) Solve |x + 2| = 4. **Answer:** x + 2 = 4 or -4, so x = 2 or x = -6.
10. (Fictional practice) For S = (-5, 0], find sup, inf, maximum, minimum. **Answer:** sup = maximum = 0; inf = -5, no minimum.

## MCQ

1. Which number is irrational? (a) √3 (b) 0.5 (c) -4 (d) 7/2. **Answer: (a)** — √3 cannot be written as p/q; the others can.
2. The average of 1/4 and 1/2 is: (a) 1/8 (b) 3/8 (c) 1/3 (d) 2/3. **Answer: (b)** — (1/4 + 2/4)/2 = (3/4)/2 = 3/8.
3. If x < 5, then -2x is: (a) < -10 (b) = -10 (c) > -10 (d) < 10 only. **Answer: (c)** — multiplying by -2 reverses the sign.
4. |-8| + |8| equals: (a) 0 (b) 8 (c) -16 (d) 16. **Answer: (d)** — 8 + 8 = 16.
5. |x - 1| = 3 gives: (a) x = 4 or x = -2 (b) x = 4 only (c) x = -2 only (d) no solution. **Answer: (a)** — x - 1 = 3 or x - 1 = -3.
6. The interval [2, 6) contains: (a) 6 (b) 2 (c) 7 (d) 1. **Answer: (b)** — the left endpoint is included, the right is not.
7. (-1, 3) ∩ [1, 5] equals: (a) (-1, 5] (b) [1, 3] (c) [1, 3) (d) empty set. **Answer: (c)** — common part is 1 ≤ x < 3.
8. Solution of 2x + 4 < 10 is: (a) x > 3 (b) x < 7 (c) x > 7 (d) x < 3. **Answer: (d)** — 2x < 6, so x < 3.
9. Solution of x² - 9 > 0 is: (a) x < -3 or x > 3 (b) -3 < x < 3 (c) x > 3 only (d) all real x. **Answer: (a)** — (x-3)(x+3) > 0 outside the roots.
10. In (x-2)/(x+1) ≥ 0, the excluded value is: (a) 2 (b) -1 (c) 0 (d) 1. **Answer: (b)** — x = -1 makes the denominator zero.
11. |x| < 5 means: (a) x < 5 only (b) x > 5 (c) -5 < x < 5 (d) x < -5. **Answer: (c)** — distance from 0 is less than 5.
12. |x - 2| > 1 means: (a) 1 < x < 3 (b) x > 3 only (c) x < 1 only (d) x < 1 or x > 3. **Answer: (d)** — points more than 1 unit from 2 lie outside.
13. For S = (0, 5), sup S is: (a) 5 (b) 0 (c) 4.9 (d) does not exist. **Answer: (a)** — 5 is the least upper bound, though not attained.
14. For S = [1, 9], the minimum is: (a) 9 (b) 1 (c) 0 (d) none. **Answer: (b)** — the left endpoint belongs to S.
15. √x² equals: (a) x always (b) -x always (c) |x| (d) x². **Answer: (c)** — the square root is non-negative, equal to |x|.

## Short Questions

1. Why is 22/7 not equal to π? **Answer:** 22/7 is rational; π is irrational, so they cannot be equal, though 22/7 approximates π.
2. State the density property. **Answer:** Between any two distinct real numbers there lies a rational number.
3. What does |x - 6| represent? **Answer:** The distance between x and 6 on the number line.
4. Why is [a, ∞] incorrect notation? **Answer:** Infinity is not a real number and cannot be included; write [a, ∞).
5. When does an inequality sign reverse? **Answer:** When both sides are multiplied or divided by a negative number.
6. Why must x = -2 be excluded from (x-1)/(x+2) ≥ 0? **Answer:** It makes the denominator zero, so the expression is undefined there.
7. Give a set with a supremum but no maximum. **Answer:** (0, 2): sup = 2, but 2 is not in the set. (Fictional practice example.)
8. Distinguish upper bound from supremum. **Answer:** Any number ≥ all elements is an upper bound; the supremum is the smallest such number.

## Creative Questions

**Creative Question 1 (fictional practice):** A fictional library allows a student to keep a book for a number of days x satisfying |x - 10| ≤ 4.
ক) What does |x - 10| mean here? **Answer:** The distance of x from 10 days.
খ) Solve the inequality. **Answer:** -4 ≤ x - 10 ≤ 4, so 6 ≤ x ≤ 14.
গ) Write the solution as an interval and state its length. **Answer:** [6, 14], with length 14 - 6 = 8.
ঘ) If x must be a whole number of days, how many choices are there? **Answer:** Integers from 6 to 14 inclusive: 14 - 6 + 1 = 9 choices.

**Creative Question 2 (fictional practice):** Let S = {x ∈ R : -3 < x ≤ 7}.
ক) Write S as an interval. **Answer:** (-3, 7].
খ) Find sup S and inf S. **Answer:** sup S = 7; inf S = -3.
গ) Does S have a maximum or a minimum? Justify. **Answer:** Maximum is 7 because 7 ∈ S. No minimum because -3 ∉ S and values approach -3.
ঘ) Find S ∩ [0, 10) and its supremum. **Answer:** [0, 7]; its supremum is 7, which is also its maximum.

**Creative Question 3 (fictional practice):** A fictional stall's daily profit in hundred taka is modelled by P = -(x-2)(x-6), where x is a fictional price index.
ক) Expand P. **Answer:** P = -(x² - 8x + 12) = -x² + 8x - 12.
খ) For which x is P = 0? **Answer:** x = 2 or x = 6.
গ) For which x is P > 0? **Answer:** -(x-2)(x-6) > 0 means (x-2)(x-6) < 0, so 2 < x < 6.
ঘ) Interpret the result and find P at x = 4. **Answer:** In this fictional model profit is positive only for price index between 2 and 6. At x = 4, P = -(2)(-2) = 4, i.e. 400 taka in the model.
