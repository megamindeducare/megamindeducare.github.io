# Class 11-12 Higher Mathematics First Paper (English Version) — Chapter 7: Trigonometric Ratios of Associated Angles

## Editorial Note

আসসালামু আলাইকুম। এই অধ্যায়টি Megamind Educare-এর জন্য সম্পূর্ণ নিজস্ব ভাষায় (original writing) তৈরি করা হয়েছে। এখানে কোনো পাঠ্যবইয়ের লেখা হুবহু তোলা হয়নি; সব ব্যাখ্যা, উদাহরণ ও অনুশীলনী নতুন করে সাজানো। সব সংখ্যা ও উদাহরণ *fictional practice* — অর্থাৎ অনুশীলনের জন্য বানানো, কোনো বাস্তব পরিসংখ্যান নয়।

এটি English Version (EV) বইয়ের অধ্যায়: মূল ব্যাখ্যা English-এ, আর প্রতিটি Lesson-এ বাংলা টিপস ও Key Words-এ বাংলা অর্থ দেওয়া হয়েছে যাতে বাংলা মাধ্যমের শিক্ষার্থীও সমানভাবে উপকৃত হয়। সব শিক্ষার্থী সমান মর্যাদার অধিকারী; সব ধর্ম ও বিশ্বাসের প্রতি পূর্ণ শ্রদ্ধা রেখে এই উপকরণ তৈরি।

Higher Mathematics First Paper NCTB সিলেবাসভিত্তিক অনুমোদিত লেখকের বই; তবে নির্দিষ্ট লেখক, সংস্করণ (edition) ও পৃষ্ঠা সংখ্যা এখানে unverified — যাচাই করা হয়নি, তাই উল্লেখ করা হয়নি। পরীক্ষার আগে নিজের বইয়ের সর্বশেষ সংস্করণের সঙ্গে সূত্র মিলিয়ে নেবে।

## Introduction

In earlier classes you learnt the trigonometric ratios of a single angle: sin θ, cos θ, tan θ. But real problems rarely involve a single angle. A ladder leaning at one angle, a second rope pulling at another — we need the sine of the *sum* of two angles, or of *twice* an angle, or of *half* an angle. These are called **associated angles** (সংযুক্ত কোণ): compound angles A ± B, multiple angles 2A, 3A, and sub-multiple angles A/2.

This chapter builds a complete toolkit. First we derive the compound angle formulas for sin(A ± B), cos(A ± B) and tan(A ± B). From them, the multiple-angle and half-angle formulas follow almost automatically. Then we learn to convert products into sums and sums into products — a favourite HSC identity technique. Special identities appear when A + B + C = π, the condition inside every triangle. Finally we apply everything to triangles themselves: the sine rule, cosine rule, projection formula and area formulas, and we solve trigonometric equations over a given interval.

Every formula here is connected. If you understand where each one comes from, you will never need to memorise blindly — and in the exam hall, derivation is your safety net.

## Learning Outcomes

1. State and apply the compound angle formulas for sin(A ± B), cos(A ± B) and tan(A ± B), including exact values of angles like 15° and 75°.
2. Derive and use multiple-angle formulas for sin 2A, cos 2A, tan 2A, sin 3A, cos 3A and tan 3A.
3. Derive and use half-angle (sub-multiple) formulas, choosing the correct sign from the quadrant of A/2.
4. Convert products of sines and cosines into sums or differences, and sums or differences into products.
5. Prove conditional identities under the condition A + B + C = π.
6. Apply the sine rule, cosine rule and projection formula to find unknown sides and angles of a triangle.
7. Calculate the area of a triangle using (1/2)ab sin C, (abc)/(4R) and Heron's formula.
8. Solve trigonometric equations of standard types and give all solutions in a stated interval.

## Lesson 1: Compound Angles — sin(A ± B) and cos(A ± B)

**Objective:** To state the compound angle formulas for sine and cosine, and to use them for exact values and for combining given ratios.

### Key Words

- Compound angle (যৌগিক কোণ) — the sum or difference of two angles, such as A + B or A − B.
- Associated angle (সংযুক্ত কোণ) — an angle related to a given angle, e.g. A + B, 2A or A/2.
- Exact value (নির্ভুল মান) — a value written with roots, like (√6 + √2)/4, not a decimal approximation.
- Quadrant (চতুর্ভাগ) — one of the four regions of the coordinate plane, deciding the sign of each ratio.
- Identity (অভেদ) — an equality true for all values of the angles involved.

### Explanation

The sine of a sum is **not** the sum of the sines: sin(A + B) ≠ sin A + sin B. The correct formulas mix sine and cosine of both angles:

| Formula | Expansion |
|---|---|
| sin(A + B) | sin A cos B + cos A sin B |
| sin(A − B) | sin A cos B − cos A sin B |
| cos(A + B) | cos A cos B − sin A sin B |
| cos(A − B) | cos A cos B + sin A sin B |

Notice the pattern: in sin(A ± B) the sign in the middle is the **same** as the sign inside; in cos(A ± B) the sign is **opposite**. These formulas hold for all real A and B, in degrees or radians.

Their first gift is exact values for angles that are sums or differences of standard angles: 75° = 45° + 30°, 15° = 45° − 30°, 105° = 60° + 45°, and so on.

> বাংলা টিপস: sin-এর সূত্রে মাঝখানের চিহ্ন ভিতরের চিহ্নের মতোই থাকে, কিন্তু cos-এর সূত্রে চিহ্ন উল্টে যায় — এই এক লাইন মনে রাখলেই চারটি সূত্র মনে থাকবে।

### Definition / Formula Box

> **Compound angle formulas**
> sin(A + B) = sin A cos B + cos A sin B
> sin(A − B) = sin A cos B − cos A sin B
> cos(A + B) = cos A cos B − sin A sin B
> cos(A − B) = cos A cos B + sin A sin B

### Worked Examples

1. Find the exact value of sin 75°.
   **Answer:** 75° = 45° + 30°. sin 75° = sin 45° cos 30° + cos 45° sin 30° = (1/√2)(√3/2) + (1/√2)(1/2) = √3/(2√2) + 1/(2√2) = (√3 + 1)/(2√2). Multiplying numerator and denominator by √2: sin 75° = (√6 + √2)/4.

2. Find the exact value of cos 15°.
   **Answer:** 15° = 45° − 30°. cos 15° = cos 45° cos 30° + sin 45° sin 30° = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2) = (√6 + √2)/4. (This equals sin 75°, as it must, since 15° + 75° = 90°.)

3. *Fictional practice:* If sin A = 3/5 and cos B = 5/13, where A and B are acute angles, find sin(A + B) and cos(A − B).
   **Answer:** A acute and sin A = 3/5 ⇒ cos A = 4/5. B acute and cos B = 5/13 ⇒ sin B = 12/13.
   sin(A + B) = sin A cos B + cos A sin B = (3/5)(5/13) + (4/5)(12/13) = 15/65 + 48/65 = 63/65.
   cos(A − B) = cos A cos B + sin A sin B = (4/5)(5/13) + (3/5)(12/13) = 20/65 + 36/65 = 56/65.

### Diagram

```svg-spec
Unit circle centred at O. Two radii OA' and OB' making angles A and A+B with the positive x-axis; the arc between them labelled B. Dashed perpendiculars from the points on the circle to the x-axis showing sin and cos components. Labels: O, A, B, A+B, x-axis, y-axis. Symbolic mathematical diagram, no human figures.
```

*চিত্র: একক বৃত্তে A ও A+B কোণ — যৌগিক কোণের সূত্রের জ্যামিতিক ধারণা।*

### Safe Practical Task

Using only the standard values for 30°, 45° and 60°, write down exact values of sin 105°, cos 105° and sin 15° in your notebook. Check each with a calculator in degree mode and confirm the decimal matches your exact form. This is desk work only — no equipment needed.

### ⚠ Common Mistakes

- Writing sin(A + B) = sin A + sin B. Always expand with the full formula.
- Forgetting the sign change in cos(A + B): it is cos A cos B **minus** sin A sin B.
- Taking cos A = −4/5 when sin A = 3/5 without checking whether A is acute. The quadrant decides the sign.

### Try Yourself

Find the exact value of sin 15°.
**Answer:** sin 15° = sin(45° − 30°) = sin 45° cos 30° − cos 45° sin 30° = (√3 − 1)/(2√2) = (√6 − √2)/4.

## Lesson 2: Compound Angles — tan(A ± B) and Applications

**Objective:** To use the tangent compound formulas, and to recognise reverse patterns such as (tan A + tan B)/(1 − tan A tan B) as a single tangent.

### Key Words

- Tangent addition (ট্যানজেন্টের যোগসূত্র) — the formula for tan(A + B) in terms of tan A and tan B.
- Undefined (অসংজ্ঞায়িত) — a value that does not exist, e.g. tan 90°.
- Reverse recognition (উল্টো চেনা) — seeing an expression and identifying it as tan of a sum or difference.
- Acute angle (সূক্ষ্মকোণ) — an angle between 0° and 90°.
- Simplification (সরলীকরণ) — reducing an expression to its simplest form.

### Explanation

Since tan θ = sin θ / cos θ, dividing the expansions of sin(A + B) and cos(A + B) and then dividing top and bottom by cos A cos B gives:

| Formula | Expansion |
|---|---|
| tan(A + B) | (tan A + tan B) / (1 − tan A tan B) |
| tan(A − B) | (tan A − tan B) / (1 + tan A tan B) |

The formula fails (is undefined) when the denominator is zero, which is exactly when A + B = 90° + n·180°.

Two reverse patterns appear again and again in HSC questions. If you see (tan A + tan B)/(1 − tan A tan B), it is simply tan(A + B). And if tan A + tan B + tan C = tan A tan B tan C, suspect A + B + C = π (Lesson 5).

> বাংলা টিপস: হরে (denominator) চিহ্নটা সবসময় ভিতরের চিহ্নের উল্টো — tan(A+B)-এর হরে মাইনাস, tan(A−B)-এর হরে প্লাস।

### Definition / Formula Box

> **Tangent compound formulas**
> tan(A + B) = (tan A + tan B) / (1 − tan A tan B)
> tan(A − B) = (tan A − tan B) / (1 + tan A tan B)

### Worked Examples

1. Find the exact value of tan 75°.
   **Answer:** tan 75° = tan(45° + 30°) = (tan 45° + tan 30°)/(1 − tan 45° tan 30°) = (1 + 1/√3)/(1 − 1/√3) = (√3 + 1)/(√3 − 1). Rationalising: multiply top and bottom by (√3 + 1): (√3 + 1)²/(3 − 1) = (3 + 2√3 + 1)/2 = (4 + 2√3)/2 = 2 + √3.

2. *Fictional practice:* If tan A = 3/4 and tan B = 12/5, find tan(A + B) and comment on the size of A + B.
   **Answer:** tan(A + B) = (3/4 + 12/5)/(1 − (3/4)(12/5)) = ((15 + 48)/20)/(1 − 36/20) = (63/20)/(−16/20) = −63/16. The negative value shows A + B is obtuse (between 90° and 180°), which is reasonable since B alone is already a large acute angle.

3. Prove that tan 50° + tan 40° = (1 + tan 50° tan 40°) · tan 90° is meaningless, but instead evaluate (tan 50° + tan 40°)/(1 − tan 50° tan 40°) and explain the result. *(Fictional practice wording.)*
   **Answer:** The expression equals tan(50° + 40°) = tan 90°, which is undefined. So the denominator 1 − tan 50° tan 40° must be zero, i.e. tan 50° tan 40° = 1. Indeed tan 40° = cot 50° = 1/tan 50°, so their product is 1. The "meaningless" form reminds us: never divide by zero.

### Diagram

```svg-spec
Coordinate plane with two straight lines through the origin making angles A and B with the positive x-axis, slopes labelled tan A and tan B. A third dashed line at angle A+B. Angle arcs marked A, B and A+B. Symbolic mathematical diagram, no human figures.
```

*চিত্র: দুটি রেখার ঢাল tan A ও tan B; তৃতীয় রেখাটি A+B কোণে।*

### Safe Practical Task

On graph paper, draw lines through the origin with slopes 1/2 and 1/3. Measure the angles with a protractor and check that tan of their sum is close to (1/2 + 1/3)/(1 − 1/6) = 1, i.e. the sum is about 45°. Paper-and-pencil work only.

### ⚠ Common Mistakes

- Writing tan(A + B) = tan A + tan B. The denominator is essential.
- Using the formula when 1 − tan A tan B = 0 and reporting a number instead of "undefined".
- Sign errors in the denominator of tan(A − B): it is 1 **+** tan A tan B.

### Try Yourself

Find the exact value of tan 15°.
**Answer:** tan 15° = tan(45° − 30°) = (1 − 1/√3)/(1 + 1/√3) = (√3 − 1)/(√3 + 1) = (√3 − 1)²/2 = (4 − 2√3)/2 = 2 − √3.

## Lesson 3: Multiple Angles — 2A and 3A

**Objective:** To derive double-angle and triple-angle formulas from the compound formulas and apply them to values and identities.

### Key Words

- Multiple angle (গুণিতক কোণ) — an angle like 2A or 3A, a whole-number multiple of A.
- Double angle (দ্বিগুণ কোণ) — the angle 2A.
- Triple angle (ত্রিগুণ কোণ) — the angle 3A.
- Derivation (প্রতিপাদন) — proving a formula step by step from known results.
- Pythagorean identity (পিথাগোরাসের অভেদ) — sin²A + cos²A = 1.

### Explanation

Put B = A in the compound formulas and the multiple-angle formulas appear at once:

| Angle | Sine | Cosine | Tangent |
|---|---|---|---|
| 2A | 2 sin A cos A | cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A | 2 tan A / (1 − tan²A) |
| 3A | 3 sin A − 4 sin³A | 4 cos³A − 3 cos A | (3 tan A − tan³A)/(1 − 3 tan²A) |

For 3A, write 3A = 2A + A and expand once more. The three forms of cos 2A are all useful: choose the one containing only the ratio you know.

> বাংলা টিপস: cos 2A-এর তিনটি রূপ আছে; প্রশ্নে sin দেওয়া থাকলে 1 − 2sin²A, cos দেওয়া থাকলে 2cos²A − 1 ব্যবহার করো — তাহলে আর বর্গমূল নিতে হবে না।

### Definition / Formula Box

> **Multiple-angle formulas**
> sin 2A = 2 sin A cos A; cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A; tan 2A = 2 tan A/(1 − tan²A)
> sin 3A = 3 sin A − 4 sin³A; cos 3A = 4 cos³A − 3 cos A; tan 3A = (3 tan A − tan³A)/(1 − 3 tan²A)

### Worked Examples

1. *Fictional practice:* If sin A = 5/13 with A acute, find sin 2A, cos 2A and tan 2A.
   **Answer:** cos A = 12/13. sin 2A = 2 sin A cos A = 2·(5/13)(12/13) = 120/169. cos 2A = 1 − 2 sin²A = 1 − 2·(25/169) = 1 − 50/169 = 119/169. tan 2A = sin 2A/cos 2A = 120/119. (Check: 120² + 119² = 14400 + 14161 = 28561 = 169². ✓)

2. *Fictional practice:* If cos A = 1/3, find cos 2A and cos 3A.
   **Answer:** cos 2A = 2cos²A − 1 = 2(1/9) − 1 = 2/9 − 9/9 = −7/9. cos 3A = 4cos³A − 3cos A = 4(1/27) − 3(1/3) = 4/27 − 1 = −23/27.

3. Prove that sin 18° = (√5 − 1)/4.
   **Answer:** Let A = 18°. Then 2A = 36° and 3A = 54°, so sin 3A = sin 54° = cos 36° = cos 2A. Using the formulas: 3 sin A − 4 sin³A = 1 − 2 sin²A. Let s = sin A: 3s − 4s³ = 1 − 2s² ⇒ 4s³ − 2s² − 3s + 1 = 0 ⇒ (s − 1)(4s² + 2s − 1) = 0. Since s ≠ 1, 4s² + 2s − 1 = 0, so s = [−2 + √(4 + 16)]/8 = (−2 + √20)/8 = (−2 + 2√5)/8 = (√5 − 1)/4 (positive root, as 18° is acute). ∎

### Diagram

```svg-spec
Unit circle with radii at angles A, 2A and 3A from the positive x-axis, arcs between consecutive radii each labelled A. Dashed vertical lines from each point on the circle to the x-axis. Symbolic mathematical diagram, no human figures.
```

*চিত্র: একই কোণ A-এর গুণিতক 2A ও 3A একক বৃত্তে।*

### Safe Practical Task

Take A = 20° on a calculator: verify sin 40° = 2 sin 20° cos 20° and cos 60° = 4cos³20° − 3cos 20° numerically to 4 decimal places. Record both sides in a table in your notebook.

### ⚠ Common Mistakes

- Writing sin 2A = 2 sin A. The cos A factor is essential.
- Using cos 2A = 2cos²A − 1 but forgetting the "−1".
- In the sin 18° proof, keeping the root s = 1 or the negative root; always reject roots that contradict the angle's size.

### Try Yourself

If tan A = 1/2, find tan 2A.
**Answer:** tan 2A = 2 tan A/(1 − tan²A) = 2(1/2)/(1 − 1/4) = 1/(3/4) = 4/3.


## Lesson 4: Sub-Multiple Angles — Half-Angle Formulas

**Objective:** To derive and apply formulas for sin(A/2), cos(A/2) and tan(A/2), with correct sign choice.

### Key Words

- Sub-multiple angle (উপ-গুণিতক কোণ) — a fraction of an angle, such as A/2.
- Half angle (অর্ধেক কোণ) — the angle A/2.
- Sign choice (চিহ্ন নির্বাচন) — deciding ± from the quadrant of A/2.
- Rationalising (হরকে মূলদ করা) — removing roots from a denominator.
- Square root (বর্গমূল) — the positive root √x of a non-negative number x.

### Explanation

Replace A by A/2 in cos 2A = 1 − 2sin²A and cos 2A = 2cos²A − 1. Then cos A = 1 − 2sin²(A/2) and cos A = 2cos²(A/2) − 1, giving:

| Ratio | Formula |
|---|---|
| sin(A/2) | ± √[(1 − cos A)/2] |
| cos(A/2) | ± √[(1 + cos A)/2] |
| tan(A/2) | ± √[(1 − cos A)/(1 + cos A)] = sin A/(1 + cos A) = (1 − cos A)/sin A |

The ± sign is chosen from the quadrant in which **A/2** lies — not A. The last two forms of tan(A/2) need no sign choice, which makes them safer in exams.

> বাংলা টিপস: চিহ্ন ঠিক করার সময় A কোন চতুর্ভাগে আছে তা নয়, A/2 কোন চতুর্ভাগে আছে সেটা দেখো।

### Definition / Formula Box

> **Half-angle formulas**
> sin(A/2) = ±√[(1 − cos A)/2], cos(A/2) = ±√[(1 + cos A)/2]
> tan(A/2) = sin A/(1 + cos A) = (1 − cos A)/sin A (sign automatic)

### Worked Examples

1. Find the exact value of sin 22.5° and cos 22.5°.
   **Answer:** 22.5° = 45°/2 and is in the first quadrant, so both signs are positive.
   sin 22.5° = √[(1 − cos 45°)/2] = √[(1 − 1/√2)/2] = √[(√2 − 1)/(2√2)] = √(2 − √2)/2.
   cos 22.5° = √[(1 + cos 45°)/2] = √(2 + √2)/2.
   (Check: sin² + cos² = (2 − √2)/4 + (2 + √2)/4 = 1. ✓)

2. *Fictional practice:* If cos A = 7/25 and A is acute, find sin(A/2), cos(A/2) and tan(A/2).
   **Answer:** A acute ⇒ A/2 acute ⇒ all signs positive.
   sin(A/2) = √[(1 − 7/25)/2] = √[(18/25)/2] = √(9/25) = 3/5.
   cos(A/2) = √[(1 + 7/25)/2] = √[(32/25)/2] = √(16/25) = 4/5.
   tan(A/2) = (3/5)/(4/5) = 3/4.

3. Find tan 22.5° exactly using tan(A/2) = (1 − cos A)/sin A with A = 45°.
   **Answer:** tan 22.5° = (1 − cos 45°)/sin 45° = (1 − 1/√2)/(1/√2) = √2 − 1. (Numerically ≈ 0.4142, matching a calculator. ✓)

### Diagram

```svg-spec
Unit circle with a radius at angle A in the first quadrant and a second radius bisecting the angle, labelled A/2. The bisector drawn bold, equal angle arcs marked. Dashed perpendiculars to the x-axis. Symbolic mathematical diagram, no human figures.
```

*চিত্র: কোণ A-কে সমদ্বিখণ্ডিত করে A/2 পাওয়া যায়।*

### Safe Practical Task

Draw a 60° angle with a protractor, bisect it by folding the paper carefully, and measure the half angle. Then verify sin 30° = √[(1 − cos 60°)/2] numerically. Paper work only; keep scissors away — folding is enough.

### ⚠ Common Mistakes

- Choosing the ± sign from the quadrant of A instead of A/2.
- Writing sin(A/2) = (1 − cos A)/2 without the square root.
- Forgetting that tan(A/2) = sin A/(1 + cos A) already carries the correct sign.

### Try Yourself

If cos A = 3/5 and A is acute, find tan(A/2).
**Answer:** sin A = 4/5. tan(A/2) = sin A/(1 + cos A) = (4/5)/(1 + 3/5) = (4/5)/(8/5) = 1/2.

## Lesson 5: Transformation Formulas and Conditional Identities

**Objective:** To convert products to sums and sums to products, and to prove identities under A + B + C = π.

### Key Words

- Transformation (রূপান্তর) — rewriting a product as a sum, or a sum as a product.
- Product-to-sum (গুণফল থেকে যোগফল) — e.g. 2 sin A cos B = sin(A + B) + sin(A − B).
- Sum-to-product (যোগফল থেকে গুণফল) — e.g. sin C + sin D = 2 sin[(C+D)/2] cos[(C−D)/2].
- Conditional identity (শর্তসাপেক্ষ অভেদ) — an identity true only under a condition such as A + B + C = π.
- Supplementary angles (সম্পূরক কোণ) — two angles adding to 180° (π).

### Explanation

Adding and subtracting the compound formulas gives the product-to-sum set; reading them backwards gives sum-to-product:

| Product-to-sum | Sum-to-product |
|---|---|
| 2 sin A cos B = sin(A + B) + sin(A − B) | sin C + sin D = 2 sin[(C+D)/2] cos[(C−D)/2] |
| 2 cos A sin B = sin(A + B) − sin(A − B) | sin C − sin D = 2 cos[(C+D)/2] sin[(C−D)/2] |
| 2 cos A cos B = cos(A + B) + cos(A − B) | cos C + cos D = 2 cos[(C+D)/2] cos[(C−D)/2] |
| 2 sin A sin B = cos(A − B) − cos(A + B) | cos C − cos D = −2 sin[(C+D)/2] sin[(C−D)/2] |

When A + B + C = π (the angles of a triangle), we have A + B = π − C, so sin(A + B) = sin C and cos(A + B) = −cos C. Famous consequences:

- tan A + tan B + tan C = tan A tan B tan C
- sin 2A + sin 2B + sin 2C = 4 sin A sin B sin C
- cos²A + cos²B + cos²C + 2 cos A cos B cos C = 1

> বাংলা টিপস: A + B + C = π হলে A + B = π − C ধরে নাও; তাহলেই sin(A+B) = sin C আর cos(A+B) = −cos C হয়ে যায়।

### Definition / Formula Box

> **Transformation & conditional identities**
> 2 sin A cos B = sin(A + B) + sin(A − B); 2 cos A cos B = cos(A + B) + cos(A − B); 2 sin A sin B = cos(A − B) − cos(A + B)
> sin C + sin D = 2 sin[(C+D)/2] cos[(C−D)/2]; cos C − cos D = −2 sin[(C+D)/2] sin[(C−D)/2]
> If A + B + C = π: tan A + tan B + tan C = tan A tan B tan C; sin 2A + sin 2B + sin 2C = 4 sin A sin B sin C

### Worked Examples

1. Express 2 sin 50° cos 20° as a sum and evaluate as far as possible.
   **Answer:** 2 sin 50° cos 20° = sin(50° + 20°) + sin(50° − 20°) = sin 70° + sin 30° = sin 70° + 1/2.

2. Evaluate cos 75° + cos 15° exactly.
   **Answer:** cos 75° + cos 15° = 2 cos[(75°+15°)/2] cos[(75°−15°)/2] = 2 cos 45° cos 30° = 2·(1/√2)(√3/2) = √3/√2 = √6/2.

3. If A + B + C = π, prove that tan A + tan B + tan C = tan A tan B tan C.
   **Answer:** A + B = π − C ⇒ tan(A + B) = tan(π − C) = −tan C. But tan(A + B) = (tan A + tan B)/(1 − tan A tan B). So (tan A + tan B)/(1 − tan A tan B) = −tan C ⇒ tan A + tan B = −tan C + tan A tan B tan C ⇒ tan A + tan B + tan C = tan A tan B tan C. ∎ (Valid when none of A, B, C is π/2.)

### Diagram

```svg-spec
A triangle with vertices labelled A, B, C and interior angle arcs at each vertex; below it the equation A + B + C = pi. Side lengths marked a, b, c opposite the matching vertices. Symbolic mathematical diagram, no human figures.
```

*চিত্র: ত্রিভুজের তিন কোণের যোগফল π — শর্তসাপেক্ষ অভেদের ভিত্তি।*

### Safe Practical Task

Pick A = 50°, B = 60°, C = 70° (sum 180°). With a calculator, verify tan A + tan B + tan C and tan A tan B tan C agree to 3 decimal places. Write both values in your notebook.

### ⚠ Common Mistakes

- Dropping the minus sign in cos C − cos D = −2 sin[(C+D)/2] sin[(C−D)/2].
- Swapping (C+D)/2 and (C−D)/2 in sum-to-product formulas.
- Applying conditional identities when A + B + C ≠ π.

### Try Yourself

Evaluate sin 75° − sin 15° exactly.
**Answer:** sin 75° − sin 15° = 2 cos[(75°+15°)/2] sin[(75°−15°)/2] = 2 cos 45° sin 30° = 2·(1/√2)(1/2) = 1/√2 = √2/2.

## Lesson 6: Triangle Properties and Trigonometric Equations

**Objective:** To apply the sine rule, cosine rule, projection formula and area formulas, and to solve standard trigonometric equations.

### Key Words

- Sine rule (সাইন সূত্র) — a/sin A = b/sin B = c/sin C = 2R.
- Cosine rule (কোসাইন সূত্র) — a² = b² + c² − 2bc cos A, and cyclically.
- Projection formula (অভিক্ষেপ সূত্র) — a = b cos C + c cos B.
- Circumradius (পরিবৃত্তের ব্যাসার্ধ) — R, the radius of the circle through all three vertices.
- General solution (সাধারণ সমাধান) — all solutions of an equation, written with an integer n.

### Explanation

In triangle ABC, side a is opposite angle A, and so on. The key relations are:

| Rule | Statement | Use when you know |
|---|---|---|
| Sine rule | a/sin A = b/sin B = c/sin C = 2R | a side and its opposite angle, plus one more |
| Cosine rule | a² = b² + c² − 2bc cos A | two sides and included angle, or all three sides |
| Projection | a = b cos C + c cos B | proving identities |
| Area | Δ = (1/2)bc sin A = abc/(4R) = √[s(s−a)(s−b)(s−c)] | sides/angles as available |

Here s = (a + b + c)/2 (semi-perimeter). For equations: sin θ = sin α ⇒ θ = nπ + (−1)ⁿα; cos θ = cos α ⇒ θ = 2nπ ± α; tan θ = tan α ⇒ θ = nπ + α (n any integer). In a stated interval, list every solution inside it — missing one loses marks.

> বাংলা টিপস: দুই বাহু ও মাঝের কোণ জানা থাকলে cosine rule, বাহু ও বিপরীত কোণ জানা থাকলে sine rule — এই সিদ্ধান্তটাই অর্ধেক কাজ।

### Definition / Formula Box

> **Triangle formulas**
> a/sin A = b/sin B = c/sin C = 2R
> a² = b² + c² − 2bc cos A (and cyclically)
> a = b cos C + c cos B (and cyclically)
> Δ = (1/2)bc sin A = abc/(4R) = √[s(s−a)(s−b)(s−c)], s = (a+b+c)/2

### Worked Examples

1. *Fictional practice:* In triangle ABC, A = 30°, B = 45° and a = 10 cm. Find b and C.
   **Answer:** C = 180° − 30° − 45° = 105°. By the sine rule, b/sin 45° = a/sin 30° = 10/(1/2) = 20, so b = 20 sin 45° = 20/√2 = 10√2 cm ≈ 14.14 cm.

2. *Fictional practice:* Two sides of a triangle are 7 cm and 8 cm with included angle 60°. Find the third side and the area.
   **Answer:** Let a = 7, b = 8, C = 60°. c² = a² + b² − 2ab cos C = 49 + 64 − 2(7)(8)(1/2) = 113 − 56 = 57, so c = √57 cm ≈ 7.55 cm. Area Δ = (1/2)ab sin C = (1/2)(7)(8)(√3/2) = 14√3 cm² ≈ 24.25 cm².

3. Solve 2cos²x − 3cos x + 1 = 0 for 0 ≤ x < 2π.
   **Answer:** Factorise: (2cos x − 1)(cos x − 1) = 0 ⇒ cos x = 1/2 or cos x = 1. cos x = 1/2 ⇒ x = π/3, 5π/3. cos x = 1 ⇒ x = 0. Solutions: x = 0, π/3, 5π/3.

### Diagram

```svg-spec
Triangle ABC with circumcircle drawn through all three vertices, centre O marked, radius segment to vertex A labelled R. Sides labelled a, b, c opposite A, B, C; angle arcs at each vertex. Symbolic mathematical diagram, no human figures.
```

*চিত্র: পরিবৃত্তসহ ত্রিভুজ ABC; sine rule-এ a/sin A = 2R।*

### Safe Practical Task

Draw a triangle with sides 5 cm, 6 cm, 7 cm using ruler and compass on paper. Measure angle C (opposite the 7 cm side) with a protractor and compare with cos C = (5² + 6² − 7²)/(2·5·6) = 12/60 = 1/5, i.e. C ≈ 78.5°. Paper work only.

### ⚠ Common Mistakes

- Using the sine rule when the known angle is not opposite a known side — switch to the cosine rule.
- Forgetting the ambiguous case of the sine rule (two possible triangles) when finding an angle from sin.
- Giving only one solution of a trigonometric equation in [0, 2π) when there are two or three.

### Try Yourself

Solve sin x = cos x for 0 ≤ x < 2π.
**Answer:** tan x = 1 ⇒ x = π/4, 5π/4.

## Summary

Compound angle formulas sin(A ± B), cos(A ± B), tan(A ± B) are the root of this chapter. Setting B = A gives multiple angles 2A and 3A; reversing gives half angles A/2 with sign chosen by quadrant. Adding and subtracting compound formulas yields product-to-sum and sum-to-product transformations. Under A + B + C = π, conditional identities such as tan A + tan B + tan C = tan A tan B tan C hold. In any triangle, the sine rule, cosine rule, projection formula and the three area formulas connect sides, angles, circumradius and area. Trigonometric equations are solved by reducing to sin, cos or tan of a single angle and listing all solutions in the interval.

## Revision

- sin(A ± B) keeps the sign; cos(A ± B) flips it; tan(A ± B) flips it in the denominator.
- Exact values: sin 75° = cos 15° = (√6 + √2)/4; sin 15° = (√6 − √2)/4; tan 75° = 2 + √3; tan 15° = 2 − √3; tan 22.5° = √2 − 1; sin 18° = (√5 − 1)/4.
- cos 2A has three forms — pick the one matching the given ratio.
- Half-angle sign comes from the quadrant of A/2.
- cos C − cos D carries a minus sign: −2 sin[(C+D)/2] sin[(C−D)/2].
- A + B + C = π ⇒ tan A + tan B + tan C = tan A tan B tan C; sin 2A + sin 2B + sin 2C = 4 sin A sin B sin C.
- Sine rule needs a side–opposite-angle pair; cosine rule handles SAS and SSS.
- Area: (1/2)bc sin A = abc/(4R) = Heron. Always list all equation solutions in the interval.

## Key Terms

- **Compound angle:** sum or difference of two angles, A ± B.
- **Multiple angle:** 2A, 3A, …; **sub-multiple angle:** A/2, A/3, …
- **Transformation formula:** converts product ↔ sum of sines/cosines.
- **Conditional identity:** true only under a condition, e.g. A + B + C = π.
- **Sine rule / cosine rule / projection formula:** the three side–angle relations of a triangle.
- **Circumradius R:** radius of the circle through A, B, C; a = 2R sin A.
- **Semi-perimeter s:** (a + b + c)/2, used in Heron's formula.
- **General solution:** all solutions of a trigonometric equation using integer n.

## Exam Tips

- In identity proofs, work on the more complicated side and convert everything to sin and cos if stuck.
- For exact values, split the angle into standard parts: 75 = 45 + 30, 15 = 45 − 30, 105 = 60 + 45.
- State the quadrant before choosing a ± sign in half-angle questions — examiners award a mark for it.
- In triangle problems, draw and label the triangle first; write which rule you are using.
- For equations, factorise first, then solve each factor over the full interval; check endpoints 0 and 2π carefully.
- Keep exact forms (roots and fractions) until the final line; decimals only if asked.

## Practice

*All numbers below are fictional practice.*

1. Find the exact value of cos 75°.
   **Answer:** cos(45° + 30°) = cos 45° cos 30° − sin 45° sin 30° = (√3 − 1)/(2√2) = (√6 − √2)/4.
2. If sin A = 3/5 (A acute), find sin 2A and cos 2A.
   **Answer:** cos A = 4/5. sin 2A = 2(3/5)(4/5) = 24/25. cos 2A = 1 − 2(9/25) = 7/25.
3. If tan A = 1/3, find tan 2A.
   **Answer:** tan 2A = 2(1/3)/(1 − 1/9) = (2/3)/(8/9) = 3/4.
4. Evaluate 2 cos 40° cos 10° as a sum.
   **Answer:** 2 cos 40° cos 10° = cos 50° + cos 30° = cos 50° + √3/2.
5. Evaluate sin 60° + sin 30° using sum-to-product, and check directly.
   **Answer:** 2 sin 45° cos 15° = 2(1/√2)·(√6 + √2)/4 = (√6 + √2)/(2√2) = (√3 + 1)/2. Directly: √3/2 + 1/2 = (√3 + 1)/2. ✓
6. If cos A = 5/13 (A acute), find sin(A/2) and cos(A/2).
   **Answer:** sin(A/2) = √[(1 − 5/13)/2] = √(4/13) = 2/√13. cos(A/2) = √[(1 + 5/13)/2] = √(9/13) = 3/√13.
7. In a triangle, b = 6, c = 4 and A = 30°. Find the area.
   **Answer:** Δ = (1/2)bc sin A = (1/2)(6)(4)(1/2) = 6 square units.
8. Sides of a triangle are 5, 6, 7. Find cos C where C is opposite the side 7, and find the area.
   **Answer:** cos C = (5² + 6² − 7²)/(2·5·6) = 12/60 = 1/5. s = 9; Δ = √[9·4·3·2] = √216 = 6√6 square units.
9. Solve 2sin²x + sin x − 1 = 0 for 0 ≤ x < 2π.
   **Answer:** (2sin x − 1)(sin x + 1) = 0 ⇒ sin x = 1/2 or sin x = −1 ⇒ x = π/6, 5π/6, 3π/2.
10. If A + B + C = π and tan A = 1, tan B = 2, find tan C.
    **Answer:** tan C = −tan(A + B) = −(1 + 2)/(1 − 2) = −(3)/(−1) = 3.

## MCQ

1. sin(A − B) equals —
   a) sin A cos B + cos A sin B
   b) sin A cos B − cos A sin B
   c) cos A cos B − sin A sin B
   d) cos A cos B + sin A sin B
   **Answer: b)** By the compound formula, sin(A − B) = sin A cos B − cos A sin B.

2. The exact value of sin 75° is —
   a) (√6 + √2)/4
   b) (√6 − √2)/4
   c) (√3 + 1)/2
   d) √3/2
   **Answer: a)** sin(45° + 30°) = (√3 + 1)/(2√2) = (√6 + √2)/4.

3. tan 15° equals —
   a) 2 + √3
   b) √3 − 1
   c) 2 − √3
   d) 1/√3
   **Answer: c)** tan(45° − 30°) = (√3 − 1)/(√3 + 1) = 2 − √3.

4. If sin A = 5/13 (A acute), cos 2A equals —
   a) 120/169
   b) 5/13
   c) 12/13
   d) 119/169
   **Answer: d)** cos 2A = 1 − 2sin²A = 1 − 50/169 = 119/169.

5. cos 3A equals —
   a) 4cos³A − 3cos A
   b) 3cos A − 4cos³A
   c) 4cos³A + 3cos A
   d) cos³A − 3cos A
   **Answer: a)** Triple-angle formula: cos 3A = 4cos³A − 3cos A.

6. If tan A = 1/2, then tan 2A equals —
   a) 1
   b) 4/3
   c) 3/4
   d) 2
   **Answer: b)** tan 2A = 2(1/2)/(1 − 1/4) = 4/3.

7. sin(A/2) equals (up to sign) —
   a) √[(1 + cos A)/2]
   b) (1 − cos A)/2
   c) √[(1 − cos A)/2]
   d) √[(1 − sin A)/2]
   **Answer: c)** From cos A = 1 − 2sin²(A/2), sin(A/2) = ±√[(1 − cos A)/2].

8. tan 22.5° equals —
   a) √2 − 1
   b) √2 + 1
   c) 1/√2
   d) 2 − √3
   **Answer: a)** tan(45°/2) = (1 − cos 45°)/sin 45° = √2 − 1.

9. 2 sin A cos B equals —
   a) cos(A − B) − cos(A + B)
   b) cos(A + B) + cos(A − B)
   c) sin(A + B) − sin(A − B)
   d) sin(A + B) + sin(A − B)
   **Answer: d)** Product-to-sum: 2 sin A cos B = sin(A + B) + sin(A − B).

10. cos 75° + cos 15° equals —
    a) √3/2
    b) √6/2
    c) 1/√2
    d) √6/4
    **Answer: b)** 2 cos 45° cos 30° = 2(1/√2)(√3/2) = √6/2.

11. If A + B + C = π, then tan A + tan B + tan C equals —
    a) 0
    b) 1
    c) tan A tan B tan C
    d) −tan A tan B tan C
    **Answer: c)** Conditional identity from tan(A + B) = −tan C.

12. In triangle ABC, a/sin A equals —
    a) 2R
    b) R
    c) R/2
    d) 4R
    **Answer: a)** Sine rule: a/sin A = b/sin B = c/sin C = 2R.

13. If a = 7, b = 8 and C = 60°, then c² equals —
    a) 113
    b) 57
    c) 49
    d) 64
    **Answer: b)** c² = 49 + 64 − 2(7)(8)(1/2) = 57.

14. The area of a triangle with sides 6 and 4 and included angle 30° is —
    a) 12
    b) 24
    c) 6
    d) 3
    **Answer: c)** Δ = (1/2)(6)(4)sin 30° = 12 × 1/2 = 6.

15. The solutions of cos x = 1/2 in [0, 2π) are —
    a) π/3 only
    b) π/6 and 11π/6
    c) 2π/3 and 4π/3
    d) π/3 and 5π/3
    **Answer: d)** cos x = 1/2 at x = π/3 and x = 2π − π/3 = 5π/3.

## Short Questions

1. State the four compound formulas for sin(A ± B) and cos(A ± B).
   **Answer:** sin(A + B) = sin A cos B + cos A sin B; sin(A − B) = sin A cos B − cos A sin B; cos(A + B) = cos A cos B − sin A sin B; cos(A − B) = cos A cos B + sin A sin B.
2. Why is sin(A + B) ≠ sin A + sin B? Give a numerical example.
   **Answer:** Take A = B = 30°: sin 60° = √3/2 ≈ 0.866, but sin 30° + sin 30° = 1. They differ, so the equality is false in general.
3. Write the three forms of cos 2A and say when each is useful.
   **Answer:** cos²A − sin²A (both ratios known), 2cos²A − 1 (only cos A known), 1 − 2sin²A (only sin A known).
4. How is the sign in sin(A/2) = ±√[(1 − cos A)/2] decided?
   **Answer:** By the quadrant in which A/2 lies: positive in quadrants I–II, negative in III–IV.
5. State the projection formula and one use of it.
   **Answer:** a = b cos C + c cos B (and cyclically). It is used to prove identities involving sides and cosines, e.g. (b² − c²)/a = ... type results, and to relate sides without angles A.
6. When do you use the sine rule and when the cosine rule?
   **Answer:** Sine rule when a side and its opposite angle are known with one more side or angle; cosine rule for two sides with included angle (SAS) or all three sides (SSS).
7. Write three formulas for the area of a triangle.
   **Answer:** Δ = (1/2)bc sin A; Δ = abc/(4R); Δ = √[s(s−a)(s−b)(s−c)] with s = (a+b+c)/2.
8. Write the general solutions of sin θ = sin α, cos θ = cos α, tan θ = tan α.
   **Answer:** θ = nπ + (−1)ⁿα; θ = 2nπ ± α; θ = nπ + α, where n is any integer.

## Creative Questions

### Creative Question 1

*Fictional practice উদ্দীপক:* Rafi is designing a triangular kite frame. Two bamboo sticks of lengths 7 cm and 8 cm meet at an angle of 60°. A third stick joins their free ends to complete the triangle. (রাফি একটি ত্রিভুজ আকৃতির ঘুড়ির কাঠামো বানাচ্ছে; 7 cm ও 8 cm-এর দুটি বাঁশের কাঠি 60° কোণে মিলেছে।)

ক) Write the cosine rule for side c. (1)
খ) Find the length of the third stick. (2)
গ) Find the area of the triangular frame. (3)
ঘ) If instead the sticks were 5 cm, 6 cm and 7 cm, find the largest angle of the triangle and its area, and compare the area with part (গ). (4)

**Answer:**
ক) c² = a² + b² − 2ab cos C, where C is the angle between sides a and b.
খ) c² = 7² + 8² − 2(7)(8)cos 60° = 49 + 64 − 56 = 57, so c = √57 cm ≈ 7.55 cm.
গ) Δ = (1/2)ab sin C = (1/2)(7)(8)(√3/2) = 14√3 cm² ≈ 24.25 cm².
ঘ) Largest side 7, opposite angle C: cos C = (5² + 6² − 7²)/(2·5·6) = 12/60 = 1/5, so C = cos⁻¹(0.2) ≈ 78.46°. s = (5+6+7)/2 = 9; Δ = √[9(9−5)(9−6)(9−7)] = √[9·4·3·2] = √216 = 6√6 ≈ 14.70 cm². This is smaller than the area in (গ), 14√3 ≈ 24.25 cm², even though the perimeter (18 cm) is similar — area depends on shape, not perimeter alone.

### Creative Question 2

*Fictional practice উদ্দীপক:* Let A and B be acute angles with sin A = 3/5 and cos B = 5/13. (A ও B সূক্ষ্মকোণ, sin A = 3/5, cos B = 5/13।)

ক) Find cos A and sin B. (1)
খ) Find sin(A + B) and cos(A − B). (2)
গ) Find tan(A + B) and state whether A + B is acute or obtuse, with reason. (3)
ঘ) Prove that sin 2A + cos 2B = 24/25 − 119/169, and evaluate it as a single fraction. (4)

**Answer:**
ক) cos A = √(1 − 9/25) = 4/5 (positive, A acute). sin B = √(1 − 25/169) = 12/13 (positive, B acute).
খ) sin(A + B) = (3/5)(5/13) + (4/5)(12/13) = 63/65. cos(A − B) = (4/5)(5/13) + (3/5)(12/13) = 56/65.
গ) tan A = 3/4, tan B = 12/5. tan(A + B) = (3/4 + 12/5)/(1 − (3/4)(12/5)) = (63/20)/(−16/20) = −63/16. Negative tangent with A + B between 0° and 180° means A + B is obtuse.
ঘ) sin 2A = 2 sin A cos A = 2(3/5)(4/5) = 24/25. cos 2B = 2cos²B − 1 = 2(25/169) − 1 = 50/169 − 169/169 = −119/169. So sin 2A + cos 2B = 24/25 − 119/169 = (24·169 − 119·25)/(25·169) = (4056 − 2975)/4225 = 1081/4225. ∎

### Creative Question 3

*Fictional practice উদ্দীপক:* A, B, C are the angles of a triangle, so A + B + C = π. A student claims sin 2A + sin 2B + sin 2C = 4 sin A sin B sin C. (A, B, C একটি ত্রিভুজের কোণ; একজন শিক্ষার্থীর দাবি sin 2A + sin 2B + sin 2C = 4 sin A sin B sin C।)

ক) Write sin 2A + sin 2B as a product. (1)
খ) Show that sin 2A + sin 2B = 2 sin C cos(A − B). (2)
গ) Hence prove the student's claim. (3)
ঘ) Verify the claim numerically for A = 50°, B = 60°, C = 70°, and also verify tan A + tan B + tan C = tan A tan B tan C for the same angles. (4)

**Answer:**
ক) sin 2A + sin 2B = 2 sin[(2A + 2B)/2] cos[(2A − 2B)/2] = 2 sin(A + B) cos(A − B).
খ) A + B = π − C, so sin(A + B) = sin(π − C) = sin C. Hence sin 2A + sin 2B = 2 sin C cos(A − B).
গ) sin 2A + sin 2B + sin 2C = 2 sin C cos(A − B) + 2 sin C cos C (since sin 2C = 2 sin C cos C) = 2 sin C [cos(A − B) + cos C]. Now cos C = −cos(A + B), so cos(A − B) + cos C = cos(A − B) − cos(A + B) = 2 sin A sin B. Therefore the sum = 2 sin C · 2 sin A sin B = 4 sin A sin B sin C. ∎
ঘ) A = 50°, B = 60°, C = 70°: sin 100° + sin 120° + sin 140° ≈ 0.9848 + 0.8660 + 0.6428 = 2.4936. RHS: 4 sin 50° sin 60° sin 70° ≈ 4(0.7660)(0.8660)(0.9397) ≈ 2.4936. ✓ Also tan 50° + tan 60° + tan 70° ≈ 1.1918 + 1.7321 + 2.7475 = 5.6713, and tan 50° tan 60° tan 70° ≈ (1.1918)(1.7321)(2.7475) ≈ 5.6713. ✓ Both identities hold.
