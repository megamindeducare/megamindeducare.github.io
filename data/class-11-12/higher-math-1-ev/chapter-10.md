# Class 11-12 Higher Mathematics First Paper (English Version) — Chapter 10: Integration

## Editorial Note

আসসালামু আলাইকুম। This chapter is original writing prepared for study support; it is not copied or translated from any textbook. All examples, numbers and practice items are invented for learning and are marked as *fictional practice* where they appear. English explanation is supported with বাংলা সহায়তা (Bangla help) in Key Words and tips, so English Version learners can build both concepts and vocabulary. Every learner is treated with equal dignity, and all religions and communities are respected in this material. The HSC Higher Mathematics syllabus is based on the NCTB curriculum and approved authors; however, the specific author, edition and page numbers of any printed book are unverified here, so no such claim is made.

## Introduction

Integration is the reverse of differentiation and, at the same time, a tool for measuring accumulation: area under a curve, total distance from velocity, total change from a rate. This chapter develops indefinite integrals and standard forms, substitution, integration by parts, partial fractions and trigonometric integrals, then definite integrals and area. The final lesson revises the whole book and guides HSC preparation.

## Learning Outcomes

1. Explain integration as the inverse process of differentiation, including the constant of integration.
2. Integrate standard forms: powers, trigonometric, exponential and 1/x.
3. Apply substitution to composite integrands.
4. Apply integration by parts and handle common trigonometric integrals.
5. Use partial fractions to split rational functions before integrating.
6. Evaluate definite integrals and use their basic properties.
7. Compute areas under curves and between curves.
8. Revise all ten chapters of the book with a formula map and plan HSC preparation.

## Lesson 1: Indefinite Integral and Standard Forms

**Objective:** Understand antiderivatives and integrate standard forms with the constant C.

### Key Words

- Integral (সমাকলন / যোগজ) — the reverse process of differentiation.
- Antiderivative (প্রতি-অন্তরজ) — a function whose derivative is the given function.
- Constant of integration (সমাকলন ধ্রুবক) — the arbitrary constant C added to indefinite integrals.
- Integrand (সমাকল্য) — the function being integrated.
- Indefinite integral (অনির্দিষ্ট যোগজ) — integral without limits, giving a family of functions.

### Explanation

Since d/dx(x²) = 2x and also d/dx(x² + 5) = 2x, the antiderivative of 2x is x² + C for any constant C. Every standard derivative from Chapter 9 read backwards gives a standard integral.

| Integrand | Integral |
|---|---|
| xⁿ (n ≠ −1) | xⁿ⁺¹/(n+1) + C |
| 1/x | ln\|x\| + C |
| eˣ | eˣ + C |
| sin x | −cos x + C |
| cos x | sin x + C |
| sec²x | tan x + C |
| 1/(1+x²) | tan⁻¹x + C |

> বাংলা টিপস: অনির্দিষ্ট যোগজে +C লিখতে ভুলো না — C ছাড়া উত্তর অসম্পূর্ণ, পরীক্ষায় নম্বর কাটে।

### Definition / Formula Box

> ∫ f(x) dx = F(x) + C means F′(x) = f(x).
> ∫ [f(x) + g(x)] dx = ∫ f(x) dx + ∫ g(x) dx; constants factor out: ∫ k·f(x) dx = k∫ f(x) dx.

### Worked Examples

All examples below are *fictional practice*.

1. Find ∫ (3x² + 2x) dx.
   **Answer:** Term by term: 3·x³/3 + 2·x²/2 + C = x³ + x² + C.
2. Find ∫ (1/x + eˣ) dx.
   **Answer:** ln|x| + eˣ + C.
3. Find ∫ √x dx.
   **Answer:** √x = x^½, so integral = x^3/2/(3/2) + C = (2/3)x^3/2 + C.

### Diagram

```svg-spec
Family of parallel curves y = x^2 + C for C = -2, 0, 2, 4, all with the same shape shifted vertically, labelled with their C values.
```

*চিত্র: +C যোগ করলে একই আকৃতির বক্ররেখার পরিবার পাওয়া যায়।*

### Safe Practical Task

Differentiate your answers to the three worked examples on paper and confirm you recover the original integrands.

### ⚠ Common Mistakes

- Forgetting +C in indefinite integrals.
- Applying the power rule to 1/x = x⁻¹; its integral is ln|x|, not x⁰/0.

### Try Yourself

Find ∫ (4x³ − cos x) dx. **Answer:** x⁴ − sin x + C.

## Lesson 2: Integration by Substitution

**Objective:** Reverse the chain rule by substituting u for an inner function.

### Key Words

- Substitution (প্রতিস্থাপন) — replacing part of the integrand with a new variable u.
- Inner function (ভেতরের অপেক্ষক) — the function inside a composite expression.
- Differential (অন্তরক) — du = g′(x) dx, linking the variables.
- Composite (যৌগিক) — built from one function inside another.
- Back-substitution (ফিরতি প্রতিস্থাপন) — returning from u to x at the end.

### Explanation

If the integrand contains a function and (a multiple of) its derivative, set u equal to that function. Then du replaces the derivative part and the integral becomes a standard form in u.

| Pattern | Substitution |
|---|---|
| ∫ f(g(x))·g′(x) dx | u = g(x) |
| ∫ 2x(x²+1)³ dx | u = x² + 1 |
| ∫ cos(3x) dx | u = 3x |
| ∫ x/(x²+4) dx | u = x² + 4 |

> বাংলা টিপস: ভেতরের ফাংশনের অন্তরজ পাশে আছে কিনা খুঁজো — থাকলেই প্রতিস্থাপন কাজ করবে।

### Definition / Formula Box

> With u = g(x), du = g′(x) dx, so ∫ f(g(x))·g′(x) dx = ∫ f(u) du.
> ∫ f(ax + b) dx = (1/a)·F(ax + b) + C, where F′ = f.

### Worked Examples

All examples below are *fictional practice*.

1. Find ∫ 2x(x² + 1)³ dx.
   **Answer:** Let u = x² + 1, du = 2x dx. Integral = ∫ u³ du = u⁴/4 + C = (x² + 1)⁴/4 + C.
2. Find ∫ cos(3x) dx.
   **Answer:** Let u = 3x, du = 3 dx. Integral = (1/3)∫ cos u du = (1/3) sin(3x) + C.
3. Find ∫ x/(x² + 4) dx.
   **Answer:** Let u = x² + 4, du = 2x dx, so x dx = du/2. Integral = (1/2)∫ du/u = (1/2) ln(x² + 4) + C.

### Diagram

```svg-spec
Flow arrows: integrand box, arrow labelled u = g(x), simpler integral in u, arrow labelled integrate, result in u, arrow labelled back-substitute, final answer in x.
```

*চিত্র: প্রতিস্থাপনের ধাপগুলো — u ধরা, সমাকলন, আবার x-এ ফেরা।*

### Safe Practical Task

For ∫ 6x²(x³ + 2)⁵ dx, write only the substitution and du on paper, then finish and check by differentiating.

### ⚠ Common Mistakes

- Substituting u but leaving x and dx unchanged in the integral.
- Forgetting to back-substitute, leaving the answer in u.

### Try Yourself

Find ∫ e²ˣ dx. **Answer:** (1/2)e²ˣ + C.

## Lesson 3: Integration by Parts and Trigonometric Integrals

**Objective:** Integrate products with by-parts and use identities for trigonometric powers.

### Key Words

- Integration by parts (অংশ অনুযায়ী সমাকলন) — ∫ u dv = uv − ∫ v du.
- Identity (অভেদ) — an equation true for all values, e.g. sin²x + cos²x = 1.
- Product (গুণফল) — two functions multiplied together.
- Priority order (অগ্রাধিকার ক্রম) — guidance for choosing u (e.g. LIATE).
- Double-angle formula (দ্বিগুণ কোণের সূত্র) — e.g. cos 2x = 1 − 2sin²x.

### Explanation

By-parts reverses the product rule. Choose u as the part that becomes simpler when differentiated (logarithmic, inverse, algebraic, trigonometric, exponential — LIATE is a helpful order). For sin²x or cos²x, rewrite with double-angle identities first.

| Integrand type | Method |
|---|---|
| x·eˣ, x·sin x | by parts, u = x |
| ln x | by parts, u = ln x, dv = dx |
| sin²x, cos²x | double-angle identity |
| sin x cos x | substitution u = sin x |

> বাংলা টিপস: u বাছাইয়ে LIATE ক্রম মনে রাখো — লগ ও বীজগাণিতিক অংশ আগে u হয়।

### Definition / Formula Box

> ∫ u dv = u·v − ∫ v du.
> sin²x = (1 − cos 2x)/2; cos²x = (1 + cos 2x)/2.

### Worked Examples

All examples below are *fictional practice*.

1. Find ∫ x eˣ dx.
   **Answer:** u = x, dv = eˣ dx ⇒ du = dx, v = eˣ. Integral = x eˣ − ∫ eˣ dx = x eˣ − eˣ + C = (x − 1)eˣ + C.
2. Find ∫ x cos x dx.
   **Answer:** u = x, dv = cos x dx ⇒ v = sin x. Integral = x sin x − ∫ sin x dx = x sin x + cos x + C.
3. Find ∫ sin²x dx.
   **Answer:** sin²x = (1 − cos 2x)/2. Integral = x/2 − (1/2)·sin(2x)/2 + C = x/2 − sin(2x)/4 + C.

### Diagram

```svg-spec
Two-column layout: left box u with arrow differentiate to du; right box dv with arrow integrate to v; below, the formula integral u dv = uv - integral v du assembled from the boxes.
```

*চিত্র: অংশ অনুযায়ী সমাকলনে u ও dv বাছাই।*

### Safe Practical Task

Differentiate (x − 1)eˣ on paper to verify Example 1, noting how the product rule produces x eˣ.

### ⚠ Common Mistakes

- Choosing u = eˣ and dv = x dx, which makes the new integral harder.
- Integrating sin²x as sin³x/3 — the power rule does not apply to sin x as a base.

### Try Yourself

Find ∫ ln x dx. **Answer:** u = ln x, dv = dx ⇒ x ln x − ∫ dx = x ln x − x + C.

## Lesson 4: Partial Fractions — The Idea

**Objective:** Split a rational function into simpler fractions that integrate to logarithms.

### Key Words

- Rational function (মূলদ অপেক্ষক) — a ratio of two polynomials.
- Partial fractions (আংশিক ভগ্নাংশ) — splitting one fraction into a sum of simpler fractions.
- Factorise (উৎপাদকে বিশ্লেষণ) — write a polynomial as a product of factors.
- Denominator (হর) — the bottom part of a fraction.
- Proper fraction (প্রকৃত ভগ্নাংশ) — numerator degree lower than denominator degree.

### Explanation

A fraction like 1/(x² − 1) cannot be integrated directly, but split as (1/2)[1/(x−1) − 1/(x+1)] each piece integrates to a logarithm. First factorise the denominator, write unknown constants over each factor, then solve for them by substituting convenient x-values.

| Denominator factor | Term to write |
|---|---|
| (x − a) | A/(x − a) |
| (x − a)(x − b) | A/(x−a) + B/(x−b) |
| (x − a)² | A/(x−a) + B/(x−a)² |
| irreducible quadratic | (Ax + B)/(quadratic) |

> বাংলা টিপস: হরকে উৎপাদকে ভাঙো, প্রতিটি উৎপাদকের ওপর ধ্রুবক বসাও, সুবিধামতো x-এর মান বসিয়ে ধ্রুবক বের করো।

### Definition / Formula Box

> For distinct linear factors: (px + q)/[(x−a)(x−b)] = A/(x−a) + B/(x−b).
> ∫ dx/(x − a) = ln|x − a| + C.

### Worked Examples

All examples below are *fictional practice*.

1. Find ∫ dx/(x² − 1).
   **Answer:** 1/(x²−1) = (1/2)[1/(x−1) − 1/(x+1)]. Integral = (1/2) ln|(x−1)/(x+1)| + C.
2. Find ∫ dx/[(x + 1)(x + 2)].
   **Answer:** 1/[(x+1)(x+2)] = 1/(x+1) − 1/(x+2). Integral = ln|x+1| − ln|x+2| + C = ln|(x+1)/(x+2)| + C.
3. Find ∫ (x + 3)/[(x + 1)(x + 2)] dx.
   **Answer:** Write A/(x+1) + B/(x+2): x + 3 = A(x+2) + B(x+1). x = −1 gives A = 2; x = −2 gives B = −1. Integral = 2 ln|x+1| − ln|x+2| + C.

### Diagram

```svg-spec
One large fraction box splitting with arrows into two smaller fraction boxes A/(x-a) and B/(x-b), each with an arrow down to a logarithm box.
```

*চিত্র: একটি ভগ্নাংশ ভেঙে দুটি সহজ ভগ্নাংশে পরিণত হয়।*

### Safe Practical Task

Recombine 1/(x+1) − 1/(x+2) into a single fraction on paper to confirm it equals 1/[(x+1)(x+2)].

### ⚠ Common Mistakes

- Starting partial fractions when the fraction is improper (numerator degree ≥ denominator); divide first.
- Dropping absolute-value bars inside logarithms.

### Try Yourself

Split 1/(x² − 4) into partial fractions. **Answer:** (1/4)[1/(x−2) − 1/(x+2)].

## Lesson 5: Definite Integral, Properties and Area

**Objective:** Evaluate definite integrals and compute areas under and between curves.

### Key Words

- Definite integral (নির্দিষ্ট যোগজ) — integral with limits a to b, giving a number.
- Limits (সীমা) — the lower limit a and upper limit b of integration.
- Fundamental theorem (মৌলিক উপপাদ্য) — ∫ₐᵇ f(x) dx = F(b) − F(a).
- Area under curve (বক্ররেখার নিচের ক্ষেত্রফল) — region between curve, x-axis and two vertical lines.
- Signed area (চিহ্নযুক্ত ক্ষেত্রফল) — area below the x-axis counts negative in an integral.

### Explanation

A definite integral accumulates signed area. Find an antiderivative F, then subtract F(a) from F(b); no +C is needed because it cancels. For geometric area, split at points where the curve crosses the axis or where two curves meet, and take positive areas.

| Property | Statement |
|---|---|
| Same limits | ∫ₐᵃ f(x) dx = 0 |
| Swap limits | ∫ₐᵇ f = −∫ᵦᵃ f |
| Split interval | ∫ₐᵇ f = ∫ₐᶜ f + ∫ᶜᵇ f |
| Sum rule | ∫ (f+g) = ∫ f + ∫ g |
| Area between curves | ∫ₐᵇ [top − bottom] dx |

> বাংলা টিপস: ক্ষেত্রফল সবসময় ধনাত্মক — বক্ররেখা অক্ষের নিচে থাকলে চিহ্ন দেখে আলাদা করে হিসাব করো।

### Definition / Formula Box

> ∫ₐᵇ f(x) dx = F(b) − F(a), where F′ = f.
> Area between y = f(x) (top) and y = g(x) (bottom), a ≤ x ≤ b: A = ∫ₐᵇ [f(x) − g(x)] dx.

### Worked Examples

All examples below are *fictional practice*.

1. Evaluate ∫₀³ x² dx.
   **Answer:** [x³/3]₀³ = 27/3 − 0 = 9.
2. Find the area between y = 4 − x² and the x-axis.
   **Answer:** Roots at x = ±2. Area = ∫₋₂² (4 − x²) dx = [4x − x³/3]₋₂² = (8 − 8/3) − (−8 + 8/3) = 32/3 square units.
3. Find the area between y = x and y = x² from x = 0 to x = 1.
   **Answer:** On [0,1], x ≥ x². Area = ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6 square units.

### Diagram

```svg-spec
Curve above the x-axis between vertical lines x = a and x = b with the enclosed region shaded; a second small sketch showing two curves with the region between them shaded.
```

*চিত্র: বক্ররেখার নিচের ও দুই বক্ররেখার মাঝের ক্ষেত্রফল।*

### Safe Practical Task

Estimate ∫₀² x² dx by counting squares under y = x² on graph paper, then compare with the exact value 8/3.

### ⚠ Common Mistakes

- Writing +C in a definite integral answer.
- Reporting a negative "area" instead of splitting the interval and taking positive parts.

### Try Yourself

Evaluate ∫₁³ 2x dx. **Answer:** [x²]₁³ = 9 − 1 = 8.

## Lesson 6: Whole-Book Revision and HSC Preparation

**Objective:** Connect all ten chapters of Higher Mathematics First Paper and plan final HSC preparation.

### Key Words

- Revision (পুনরালোচনা) — systematic review of previously learned material.
- Formula map (সূত্রের মানচিত্র) — a table linking chapters to core formulas.
- Creative question (সৃজনশীল প্রশ্ন) — stimulus-based question with parts ক, খ, গ, ঘ.
- Time management (সময় ব্যবস্থাপনা) — allocating exam time by marks.
- Mock test (মডেল টেস্ট) — a practice exam under real conditions.

### Explanation

The ten chapters form one toolkit: algebra and geometry chapters describe objects, trigonometry supplies identities, functions frame the language, and calculus (Chapters 9–10) measures change and accumulation. Use the table below as a checklist: for each chapter, can you state the core idea and write the must-know formula from memory?

| Chapter | Core idea | Must-know formula |
|---|---|---|
| 1. Matrices and Determinants | Arrays and solving linear systems | Inverse A⁻¹ = adj(A)/\|A\| |
| 2. Vectors | Magnitude with direction | a·b = \|a\|\|b\| cos θ |
| 3. Straight Lines | Equation and geometry of lines | Distance from point to line: \|ax₁+by₁+c\|/√(a²+b²) |
| 4. Circle | Equation, tangent, chord | x² + y² + 2gx + 2fy + c = 0, centre (−g, −f) |
| 5. Permutations and Combinations | Counting arrangements and selections | ⁿPᵣ = n!/(n−r)!, ⁿCᵣ = n!/[r!(n−r)!] |
| 6. Trigonometric Ratios of Associated Angles | Reducing angles to acute forms | sin(90° − θ) = cos θ, sin(180° − θ) = sin θ |
| 7. Trigonometric Ratios of Compound Angles and Triangle Properties | Sum/difference formulas, sine and cosine rules | sin(A+B) = sin A cos B + cos A sin B; a/sin A = b/sin B = c/sin C |
| 8. Functions and Graphs | Domain, range, inverse functions | (f ∘ g)(x) = f(g(x)); f⁻¹ reverses f |
| 9. Differentiation | Instantaneous rate of change | d/dx(xⁿ) = nxⁿ⁻¹; chain, product, quotient rules |
| 10. Integration | Accumulation and area | ∫ₐᵇ f(x) dx = F(b) − F(a) |

**HSC preparation guidance:** (1) Revise chapter by chapter with the table, ticking off formulas you can reproduce unaided. (2) Practise creative questions in full — parts ক and খ secure method marks, গ and ঘ need linked reasoning. (3) Sit timed mock tests, then mark honestly and list error types (sign, formula, algebra). (4) Keep a one-page error notebook and reread it before each test. (5) In the exam, attempt questions in order of confidence, show working, and reserve final minutes for checking signs, limits and units.

> বাংলা টিপস: পুরো বইয়ের ছকটা দেয়ালে টাঙিয়ে রাখো — প্রতিদিন এক অধ্যায়ের সূত্র মুখস্থ থেকে লিখে যাচাই করো।

### Definition / Formula Box

> Calculus pair: differentiation and integration are inverse operations — d/dx ∫ f(x) dx = f(x), and ∫ f′(x) dx = f(x) + C.
> Exam rule: marks follow visible method; an unwritten correct idea earns nothing.

### Worked Examples

All examples below are *fictional practice*.

1. Differentiate y = ln(x² + 1) (Chapter 9 chain rule).
   **Answer:** y′ = 2x/(x² + 1).
2. Evaluate ∫₀¹ (x² + 1) dx (Chapter 10 definite integral).
   **Answer:** [x³/3 + x]₀¹ = 1/3 + 1 = 4/3.
3. Find the tangent to the circle x² + y² = 25 at (3, 4) (Chapters 4 and 9 together).
   **Answer:** Implicit differentiation: 2x + 2y y′ = 0, so y′ = −x/y = −3/4 at (3, 4). Tangent: y − 4 = −(3/4)(x − 3), i.e. 3x + 4y = 25.

### Diagram

```svg-spec
Ten chapter boxes arranged in a ring around a centre box labelled Higher Mathematics First Paper, with Chapters 9 and 10 highlighted as the calculus pair and arrows showing differentiation and integration as inverses.
```

*চিত্র: দশ অধ্যায়ের মানচিত্র — মাঝখানে পুরো বই, অন্তরীকরণ ও সমাকলন পরস্পরের বিপরীত।*

### Safe Practical Task

Copy the revision table into a notebook, cover the formula column, and write each formula from memory; mark the ones to revisit.

### ⚠ Common Mistakes

- Revising only calculus and neglecting earlier chapters that carry equal marks.
- Practising without a timer, then running out of time in the real exam.

### Try Yourself

State the must-know formula for Chapter 5 and compute ⁵C₂. **Answer:** ⁿCᵣ = n!/[r!(n−r)!]; ⁵C₂ = 10.

## Summary

Integration reverses differentiation: standard forms, substitution, by-parts, partial fractions and trigonometric identities handle indefinite integrals, while definite integrals measure accumulation and area through F(b) − F(a). Together with Chapter 9, this completes the calculus core of the book, and Lesson 6 mapped all ten chapters for final HSC revision.

## Revision

- Read the standard-integral table daily until automatic; always add +C when indefinite.
- Spot substitution patterns: inner function plus its derivative.
- By-parts: choose u by LIATE; verify by differentiating your answer.
- Partial fractions: factorise, split, solve constants, integrate to logarithms.
- Definite integrals: antiderivative, upper minus lower, split areas at crossings.
- Whole book: one chapter per day with the Lesson 6 table, plus a timed mock each week.

## Key Terms

- Antiderivative, constant of integration, substitution, integration by parts, partial fractions, definite integral, fundamental theorem of calculus, area between curves, signed area.

## Exam Tips

- Differentiate your indefinite answer mentally to check it before moving on.
- For definite integrals with substitution, change the limits to u-values or back-substitute first — never mix.
- Draw a quick sketch for every area question to see top and bottom curves.
- State square units for areas.
- In creative questions, later parts often reuse earlier results — keep them visible and labelled.

## Practice

All items are *fictional practice*.

1. Find ∫ (6x² − 4x + 3) dx. **Answer:** 2x³ − 2x² + 3x + C.
2. Find ∫ sin(2x) dx. **Answer:** −cos(2x)/2 + C.
3. Find ∫ 3x²(x³ + 1)² dx. **Answer:** (x³ + 1)³/3 + C.
4. Find ∫ x sin x dx. **Answer:** −x cos x + sin x + C.
5. Find ∫ cos²x dx. **Answer:** x/2 + sin(2x)/4 + C.
6. Find ∫ dx/(x² − 9). **Answer:** (1/6) ln|(x−3)/(x+3)| + C.
7. Evaluate ∫₀² 3x² dx. **Answer:** [x³]₀² = 8.
8. Evaluate ∫₀^π sin x dx. **Answer:** [−cos x]₀^π = 1 + 1 = 2.
9. Area under y = x² from 0 to 3. **Answer:** ∫₀³ x² dx = 9 square units.
10. Find ∫ e³ˣ dx. **Answer:** e³ˣ/3 + C.

## MCQ

All items are *fictional practice*.

1. ∫ x⁴ dx equals —
   a) x⁵/5 + C
   b) 4x³ + C
   c) x⁵ + C
   d) x⁴/4 + C
   **Answer: a)** Increase power by 1 and divide by 5.
2. ∫ (1/x) dx equals —
   a) x ln x + C
   b) ln|x| + C
   c) −1/x² + C
   d) eˣ + C
   **Answer: b)** Standard form.
3. ∫ eˣ dx equals —
   a) xeˣ + C
   b) eˣ/x + C
   c) eˣ + C
   d) ln x + C
   **Answer: c)** eˣ is its own derivative and integral.
4. ∫ cos x dx equals —
   a) −sin x + C
   b) cos x + C
   c) tan x + C
   d) sin x + C
   **Answer: d)** Since d/dx(sin x) = cos x.
5. ∫₀² x dx equals —
   a) 2
   b) 4
   c) 1
   d) 8
   **Answer: a)** [x²/2]₀² = 2.
6. ∫ sin x dx equals —
   a) cos x + C
   b) −cos x + C
   c) sin x + C
   d) −sin x + C
   **Answer: b)** Standard form with negative sign.
7. ∫ 2x e^(x²) dx equals —
   a) 2e^(x²) + C
   b) x²e^(x²) + C
   c) e^(x²) + C
   d) e^(2x) + C
   **Answer: c)** Substitute u = x², du = 2x dx.
8. ∫ x eˣ dx equals —
   a) x eˣ + C
   b) eˣ + C
   c) x²eˣ/2 + C
   d) (x − 1)eˣ + C
   **Answer: d)** By parts.
9. ∫ sec²x dx equals —
   a) tan x + C
   b) sec x + C
   c) −tan x + C
   d) cosec x + C
   **Answer: a)** Since d/dx(tan x) = sec²x.
10. ∫₁³ 2 dx equals —
    a) 2
    b) 4
    c) 6
    d) 3
    **Answer: b)** [2x]₁³ = 6 − 2 = 4.
11. Area under y = x² from 0 to 3 is —
    a) 3
    b) 27
    c) 9
    d) 6
    **Answer: c)** [x³/3]₀³ = 9.
12. ∫ dx/(1 + x²) equals —
    a) ln(1+x²) + C
    b) 1/(1+x) + C
    c) sin⁻¹x + C
    d) tan⁻¹x + C
    **Answer: d)** Standard form.
13. ∫ₐᵃ f(x) dx equals —
    a) 0
    b) f(a)
    c) 2f(a)
    d) C
    **Answer: a)** F(a) − F(a) = 0.
14. ∫ 3x² dx equals —
    a) 6x + C
    b) x³ + C
    c) 3x³ + C
    d) x² + C
    **Answer: b)** 3·x³/3 = x³.
15. d/dx [∫₀ˣ t² dt] equals —
    a) x³/3
    b) 2x
    c) x²
    d) t²
    **Answer: c)** Fundamental theorem: derivative of the accumulation is the integrand at x.

## Short Questions

All items are *fictional practice*.

1. Why is +C needed in indefinite integrals? **Answer:** Antiderivatives differ by a constant, since constants differentiate to zero.
2. Find ∫ (2x + 1)⁵ dx. **Answer:** (2x + 1)⁶/12 + C.
3. Find ∫ tan x dx. **Answer:** ∫ sin x/cos x dx = −ln|cos x| + C.
4. Evaluate ∫₀¹ eˣ dx. **Answer:** e − 1.
5. State the property for swapping limits. **Answer:** ∫ₐᵇ f(x) dx = −∫ᵦᵃ f(x) dx.
6. Find ∫ dx/(x + 5). **Answer:** ln|x + 5| + C.
7. Area between y = 2 and the x-axis from 0 to 4. **Answer:** 2 × 4 = 8 square units.
8. Find ∫ (x + 1/x) dx. **Answer:** x²/2 + ln|x| + C.

## Creative Questions

All items are *fictional practice*.

1. **উদ্দীপক (Stimulus):** A curve has equation y = x², and a region is bounded by the curve, the x-axis and the line x = 2.
   - ক) Find ∫ x² dx. **Answer:** x³/3 + C.
   - খ) Evaluate ∫₀² x² dx. **Answer:** [x³/3]₀² = 8/3.
   - গ) Find the area of the region. **Answer:** The curve is above the axis on [0, 2], so area = 8/3 square units.
   - ঘ) The line x = 2 is replaced by x = k (k > 0) so the area becomes 9 square units. Find k and comment. **Answer:** ∫₀ᵏ x² dx = k³/3 = 9 gives k³ = 27, k = 3. Area grows with the cube of the width, so a modest increase in k enlarges the area quickly.
2. **উদ্দীপক (Stimulus):** A particle moves with velocity v(t) = 3t² + 2 metres per second, t in seconds.
   - ক) Write distance s(t) as an integral of v. **Answer:** s(t) = ∫ (3t² + 2) dt = t³ + 2t + C.
   - খ) If s(0) = 0, find s(t). **Answer:** C = 0, so s(t) = t³ + 2t metres.
   - গ) Find the distance travelled in the first 2 seconds. **Answer:** s(2) = 8 + 4 = 12 m.
   - ঘ) Explain the link between this problem and area under a curve. **Answer:** Distance is the accumulation of velocity over time, exactly the definite integral ∫₀² v(t) dt, which equals the area under the v–t graph between t = 0 and t = 2; here that area is 12, matching the distance in metres.
3. **উদ্দীপক (Stimulus):** Two curves y = x and y = x² enclose a region.
   - ক) Find their intersection points. **Answer:** x = x² gives x(1 − x) = 0, so (0, 0) and (1, 1).
   - খ) Which curve is on top between the intersections? **Answer:** For 0 < x < 1, x > x², so y = x is on top.
   - গ) Find the enclosed area. **Answer:** ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6 square units.
   - ঘ) A student instead computes ∫₀¹ (x² − x) dx = −1/6 and reports area −1/6. Explain the error. **Answer:** The student subtracted top from bottom, giving signed area −1/6; geometric area is positive, so the correct set-up is ∫ (top − bottom) dx = 1/6 square units. The negative sign signals the order was reversed, not a negative area.
