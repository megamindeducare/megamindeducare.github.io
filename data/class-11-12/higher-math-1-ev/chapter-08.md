# Class 11-12 Higher Mathematics First Paper (English Version) — Chapter 8: Functions and Graphs of Functions

## Editorial Note

আসসালামু আলাইকুম। এই অধ্যায়টি Megamind Educare-এর জন্য সম্পূর্ণ নিজস্ব ভাষায় (original writing) তৈরি করা হয়েছে। কোনো পাঠ্যবইয়ের লেখা হুবহু তোলা হয়নি; সব ব্যাখ্যা, উদাহরণ ও অনুশীলনী নতুন করে সাজানো এবং সব সংখ্যা *fictional practice* — অনুশীলনের জন্য বানানো, বাস্তব পরিসংখ্যান নয়।

এটি English Version (EV) বইয়ের অধ্যায়: মূল ব্যাখ্যা English-এ, প্রতিটি Lesson-এ বাংলা টিপস ও Key Words-এ বাংলা অর্থ দেওয়া হয়েছে। সব শিক্ষার্থী সমান মর্যাদার অধিকারী; সব ধর্ম ও বিশ্বাসের প্রতি পূর্ণ শ্রদ্ধা রেখে এই উপকরণ তৈরি।

নাম নিয়ে একটি নোট: বিভিন্ন সংস্করণে এই অধ্যায়ের নামের রূপভেদ দেখা যায় — কোথাও "Functions and Graphs of Functions", কোথাও "Functions and Limits"। দুটোই একই বিষয়বস্তুর দিকে ইঙ্গিত করে: function, তার graph, এবং শেষে limit ও continuity-এর ধারণা। Higher Mathematics First Paper NCTB সিলেবাসভিত্তিক অনুমোদিত লেখকের বই; তবে নির্দিষ্ট লেখক, সংস্করণ (edition) ও পৃষ্ঠা সংখ্যা এখানে unverified — যাচাই করা হয়নি, তাই উল্লেখ করা হয়নি।

## Introduction

Almost every formula you have ever used is a **function**: put a number in, get exactly one number out. The area of a square is a function of its side; the height of a thrown ball is a function of time. This chapter makes the idea precise. We define domain (which inputs are allowed) and range (which outputs actually occur), classify functions as one-one, onto, even, odd or periodic, and learn to combine them through composition and inversion.

Then we draw. The graphs of linear, quadratic, modulus, exponential, logarithmic and trigonometric functions are the six pictures every HSC student must carry in their head — and graph transformations let us shift, stretch and reflect them without plotting point by point.

Finally we meet the **limit**: what value does f(x) approach as x approaches a point, even if f is not defined there? Limits are the doorway to calculus — differentiation and integration in the next chapters both stand on this idea — and continuity describes functions whose graphs can be drawn without lifting the pen.

## Learning Outcomes

1. Define a function and determine its domain and range from a formula or a graph.
2. Test whether a function is one-one, onto, even, odd or periodic, and find its period.
3. Form composite functions f∘g and g∘f and state their domains.
4. Find the inverse of a one-one function and verify f(f⁻¹(x)) = x.
5. Sketch graphs of linear, quadratic and modulus functions, marking intercepts and vertex.
6. Sketch exponential, logarithmic and trigonometric graphs and apply shifts, reflections and stretches.
7. Evaluate limits using standard results such as lim (sin x)/x = 1 as x → 0.
8. Test continuity of a function at a point using left-hand limit, right-hand limit and function value.

## Lesson 1: Functions, Domain and Range

**Objective:** To define a function precisely and to find domain and range, excluding values that cause division by zero or square roots of negatives.

### Key Words

- Function (ফাংশন / অপেক্ষক) — a rule giving exactly one output for each allowed input.
- Domain (ডোমেন / ক্ষেত্র) — the set of all allowed input values x.
- Range (রেঞ্জ / পরিসর) — the set of all output values f(x) actually obtained.
- Input/output (ইনপুট/আউটপুট) — the value put in, and the value that comes out.
- Undefined (অসংজ্ঞায়িত) — not having a (real) value, e.g. 1/0 or √(−4).

### Explanation

A function f from a set A to a set B assigns to **each** x in A **exactly one** value f(x) in B. We write f: A → B, y = f(x). The **domain** is the set of inputs for which the rule works; the **range** is the set of outputs that actually occur.

When only a formula is given, the domain is the largest set of real x for which the formula gives a real value. Two dangers to exclude: division by zero, and even roots (√) of negative numbers. Logarithms add a third: the argument must be positive.

| Function | Restriction | Domain |
|---|---|---|
| f(x) = 1/(x − 3) | x − 3 ≠ 0 | all real x ≠ 3 |
| f(x) = √(x − 2) | x − 2 ≥ 0 | x ≥ 2 |
| f(x) = √(x − 2)/(x − 5) | x ≥ 2 and x ≠ 5 | [2, 5) ∪ (5, ∞) |
| f(x) = ln(x + 1) | x + 1 > 0 | x > −1 |

> বাংলা টিপস: ডোমেন বের করার সময় দুটি বিপদ খুঁজো — হরে শূন্য, আর বর্গমূলের ভিতরে ঋণাত্মক সংখ্যা। এই দুটি বাদ দিলেই ডোমেন পাওয়া যায়।

### Definition / Formula Box

> **Function, domain, range**
> f: A → B is a function if every x ∈ A has exactly one image f(x) ∈ B.
> Domain = set of allowed inputs; Range = { f(x) : x in domain }.
> Exclude x making a denominator 0, an even-root radicand negative, or a logarithm's argument ≤ 0.

### Worked Examples

1. Find the domain and range of f(x) = √(x − 2).
   **Answer:** Need x − 2 ≥ 0 ⇒ x ≥ 2, so domain = [2, ∞). Since a square root is never negative and takes every non-negative value (for y ≥ 0, choose x = y² + 2), range = [0, ∞).

2. *Fictional practice:* Find the domain of f(x) = (x + 1)/(x² − 4).
   **Answer:** Denominator zero when x² = 4, i.e. x = 2 or x = −2. Domain = all real x except 2 and −2: ℝ ∖ {−2, 2}.

3. Find the range of f(x) = x² + 2, x ∈ ℝ.
   **Answer:** x² ≥ 0 for all real x, so f(x) ≥ 2. Every value y ≥ 2 occurs (x = ±√(y − 2)). Range = [2, ∞).

### Diagram

```svg-spec
Two oval sets side by side labelled Domain A and Codomain B. Dots in A labelled x1, x2, x3 with arrows to dots in B labelled f(x1), f(x2), f(x3); one dot in B has no arrow and is marked outside the range. Symbolic mathematical diagram, no human figures.
```

*চিত্র: ডোমেনের প্রতিটি উপাদানের ঠিক একটি করে প্রতিচ্ছবি — ফাংশনের সংজ্ঞা।*

### Safe Practical Task

Take f(x) = 1/(x − 1). Compute f(0), f(2), f(3), f(1.5) by hand and try f(1). Write one sentence explaining why f(1) does not exist. Notebook work only.

### ⚠ Common Mistakes

- Including x values that make the denominator zero in the domain.
- Writing the range of x² + 2 as all real numbers, forgetting x² ≥ 0.
- Confusing codomain (declared target set) with range (values actually attained).

### Try Yourself

Find the domain of f(x) = √(5 − x).
**Answer:** Need 5 − x ≥ 0 ⇒ x ≤ 5. Domain = (−∞, 5].

## Lesson 2: Types of Functions — One-One, Onto, Even, Odd, Periodic

**Objective:** To classify functions by their mapping behaviour and symmetry, and to find periods.

### Key Words

- One-one / injective (এক-এক) — different inputs always give different outputs.
- Onto / surjective (সার্বিক / অন্টো) — every value in the codomain is attained.
- Even function (জোড় ফাংশন) — f(−x) = f(x); graph symmetric about the y-axis.
- Odd function (বিজোড় ফাংশন) — f(−x) = −f(x); graph symmetric about the origin.
- Periodic function (পর্যায়বৃত্ত ফাংশন) — f(x + T) = f(x) for a fixed period T > 0.

### Explanation

A function is **one-one** if f(a) = f(b) forces a = b — graphically, every horizontal line meets the graph at most once. It is **onto** (with respect to a stated codomain) if every codomain value is hit. A function both one-one and onto is **bijective** and has an inverse (Lesson 3).

Symmetry tests are algebraic: compute f(−x). If it equals f(x), the function is even; if it equals −f(x), odd; otherwise neither. A function is **periodic** with period T if f(x + T) = f(x) for all x; the smallest such T > 0 is the fundamental period.

| Function | Type | Reason |
|---|---|---|
| f(x) = 2x + 1 (ℝ → ℝ) | one-one and onto | f(a)=f(b) ⇒ a=b; any y = 2x+1 solved by x=(y−1)/2 |
| f(x) = x² (ℝ → ℝ) | neither one-one nor onto | f(2)=f(−2); negative y never attained |
| f(x) = x⁴ − 2x² | even | f(−x) = x⁴ − 2x² = f(x) |
| f(x) = x³ − x | odd | f(−x) = −x³ + x = −f(x) |
| f(x) = sin 3x | periodic, period 2π/3 | sin 3(x + 2π/3) = sin(3x + 2π) = sin 3x |

> বাংলা টিপস: জোড় ফাংশনের গ্রাফ y-অক্ষের সাপেক্ষে প্রতিসম, বিজোড় ফাংশনের গ্রাফ মূলবিন্দুর সাপেক্ষে প্রতিসম — ছবি মনে রাখলে পরীক্ষা সহজ হয়।

### Definition / Formula Box

> **Types of functions**
> One-one: f(a) = f(b) ⇒ a = b. Onto: range = codomain.
> Even: f(−x) = f(x). Odd: f(−x) = −f(x).
> Periodic: f(x + T) = f(x); sin kx, cos kx have period 2π/|k|; tan kx has period π/|k|.

### Worked Examples

1. Show that f(x) = 3x − 5 (ℝ → ℝ) is one-one and onto.
   **Answer:** If f(a) = f(b) then 3a − 5 = 3b − 5 ⇒ a = b, so f is one-one. For any real y, x = (y + 5)/3 gives f(x) = 3·(y+5)/3 − 5 = y, so f is onto. Hence f is bijective.

2. Determine whether f(x) = x³ + 2x is even, odd or neither.
   **Answer:** f(−x) = (−x)³ + 2(−x) = −x³ − 2x = −(x³ + 2x) = −f(x). So f is odd.

3. Find the period of f(x) = tan 2x and of g(x) = cos(x/2).
   **Answer:** tan kx has period π/|k|, so tan 2x has period π/2. cos kx has period 2π/|k|; here k = 1/2, so period = 2π/(1/2) = 4π.

### Diagram

```svg-spec
Coordinate plane with parabola y = x^2 symmetric about the y-axis labelled even, and cubic y = x^3 symmetric about the origin labelled odd. Axes and origin marked. Symbolic mathematical diagram, no human figures.
```

*চিত্র: জোড় ফাংশন y = x² ও বিজোড় ফাংশন y = x³-এর প্রতিসাম্য।*

### Safe Practical Task

For f(x) = x² − 4, compute f(1), f(−1), f(3), f(−3) and state, with reason, whether f is even, odd or neither. Then check with the graph's symmetry in a rough sketch.

### ⚠ Common Mistakes

- Calling x² one-one on ℝ; it is one-one only on a restricted domain like [0, ∞).
- Declaring a function onto without stating the codomain.
- Giving the period of sin 3x as 2π instead of 2π/3.

### Try Yourself

Is f(x) = x² + x even, odd or neither?
**Answer:** f(−x) = x² − x, which equals neither f(x) = x² + x nor −f(x) = −x² − x. So f is neither even nor odd.

## Lesson 3: Composite and Inverse Functions

**Objective:** To form f∘g and g∘f, and to find inverse functions by swapping x and y.

### Key Words

- Composite function (যৌগিক ফাংশন) — applying one function after another: (f∘g)(x) = f(g(x)).
- Inverse function (বিপরীত ফাংশন) — f⁻¹ undoes f: f(f⁻¹(x)) = x.
- Bijective (এক-এক ও সার্বিক) — one-one and onto; exactly the functions with inverses.
- Interchange (বিনিময়) — swapping x and y to find the inverse.
- Identity function (অভেদ ফাংশন) — I(x) = x, the result of f∘f⁻¹.

### Explanation

Composition feeds the output of one function into another: (f∘g)(x) = f(g(x)) — read it right to left: g first, then f. In general f∘g ≠ g∘f. The domain of f∘g is those x in the domain of g whose output g(x) lies in the domain of f.

Only bijective functions have inverses. To find f⁻¹: write y = f(x), swap x and y, then solve for y. The graph of f⁻¹ is the reflection of the graph of f in the line y = x. Domain of f⁻¹ = range of f, and range of f⁻¹ = domain of f.

| f(x) | f⁻¹(x) | Check |
|---|---|---|
| 2x − 3 | (x + 3)/2 | f((x+3)/2) = x + 3 − 3 = x ✓ |
| x³ | ∛x | (∛x)³ = x ✓ |
| eˣ | ln x | ln(eˣ) = x ✓ |
| (2x + 1)/(x − 3), x ≠ 3 | (3x + 1)/(x − 2), x ≠ 2 | substitution gives x ✓ |

> বাংলা টিপস: (f∘g)(x) মানে আগে g, পরে f — ডান থেকে বামে পড়ো। আর inverse বের করতে x ও y অদলবদল করে y-এর জন্য সমাধান করো।

### Definition / Formula Box

> **Composite and inverse**
> (f∘g)(x) = f(g(x)); generally f∘g ≠ g∘f.
> f has an inverse iff f is bijective; then f(f⁻¹(x)) = f⁻¹(f(x)) = x.
> Find f⁻¹: y = f(x) → swap x, y → solve for y.

### Worked Examples

1. *Fictional practice:* If f(x) = 2x − 3 and g(x) = x² + 1, find (f∘g)(x) and (g∘f)(x).
   **Answer:** (f∘g)(x) = f(x² + 1) = 2(x² + 1) − 3 = 2x² − 1. (g∘f)(x) = g(2x − 3) = (2x − 3)² + 1 = 4x² − 12x + 10. They are different, as expected.

2. Find the inverse of f(x) = (2x + 1)/(x − 3), x ≠ 3, and state its domain.
   **Answer:** y = (2x + 1)/(x − 3) ⇒ y(x − 3) = 2x + 1 ⇒ xy − 3y = 2x + 1 ⇒ xy − 2x = 3y + 1 ⇒ x(y − 2) = 3y + 1 ⇒ x = (3y + 1)/(y − 2). Swapping letters: f⁻¹(x) = (3x + 1)/(x − 2), domain x ≠ 2. (Note: range of f is y ≠ 2, matching.)

3. If f(x) = 3x + 2, find f⁻¹(8) without finding the full inverse first — then verify.
   **Answer:** f⁻¹(8) is the input that f sends to 8: 3x + 2 = 8 ⇒ x = 2, so f⁻¹(8) = 2. Verification: f⁻¹(x) = (x − 2)/3, and f⁻¹(8) = 6/3 = 2. ✓

### Diagram

```svg-spec
Coordinate plane with line y = x dashed, curve y = e^x rising and curve y = ln x as its mirror image across the dashed line. Points (0,1) and (1,0) marked. Symbolic mathematical diagram, no human figures.
```

*চিত্র: y = eˣ ও তার বিপরীত y = ln x, y = x রেখার সাপেক্ষে প্রতিবিম্ব।*

### Safe Practical Task

Let f(x) = x + 4 and g(x) = 2x. Compute (f∘g)(3) and (g∘f)(3) by hand, first by substituting numbers step by step, then by forming the composite formulas. Confirm both methods agree.

### ⚠ Common Mistakes

- Reading (f∘g)(x) as "f first". The inner function g acts first.
- Writing f⁻¹(x) = 1/f(x). The superscript −1 means inverse function, not reciprocal.
- Forgetting to state the domain of the inverse.

### Try Yourself

If f(x) = 5x − 1, find f⁻¹(x).
**Answer:** y = 5x − 1 ⇒ swap: x = 5y − 1 ⇒ y = (x + 1)/5. So f⁻¹(x) = (x + 1)/5.


## Lesson 4: Graphs — Linear, Quadratic and Modulus Functions

**Objective:** To sketch straight lines, parabolas and modulus graphs from intercepts, vertex and shape.

### Key Words

- Gradient / slope (ঢাল) — steepness of a line, m in y = mx + c.
- Intercept (ছেদক) — where a graph crosses an axis.
- Parabola (পরাবৃত্ত) — the U-shaped graph of a quadratic function.
- Vertex (শীর্ষবিন্দু) — the turning point (minimum or maximum) of a parabola.
- Modulus (মডুলাস / পরম মান) — |x|, the distance of x from 0; always ≥ 0.

### Explanation

A **linear** function f(x) = mx + c graphs as a straight line with gradient m and y-intercept c. A **quadratic** f(x) = ax² + bx + c (a ≠ 0) graphs as a parabola: opening upward if a > 0, downward if a < 0, with vertex at x = −b/(2a). Roots (x-intercepts) come from factorising or the quadratic formula. The **modulus** function f(x) = |x| is V-shaped: y = x for x ≥ 0 and y = −x for x < 0; |x − a| shifts the corner to x = a.

| Function | Shape | Key points |
|---|---|---|
| y = 2x − 3 | line, gradient 2 | intercepts (1.5, 0), (0, −3) |
| y = x² − 4x + 3 | parabola opening up | roots x = 1, 3; vertex (2, −1) |
| y = −x² + 2x | parabola opening down | roots x = 0, 2; vertex (1, 1) |
| y = |x − 2| | V with corner at (2, 0) | passes (0, 2), (4, 2) |

> বাংলা টিপস: প্যারাবোলার শীর্ষবিন্দুর x-মান −b/(2a); এই একটা মান বের করলেই গ্রাফ আঁকা সহজ হয়ে যায়।

### Definition / Formula Box

> **Basic graphs**
> Line: y = mx + c (gradient m, y-intercept c).
> Parabola: y = ax² + bx + c; vertex x = −b/(2a); opens up if a > 0, down if a < 0.
> Modulus: |x| = x if x ≥ 0, −x if x < 0; graph is V-shaped with corner at the zero of the inside.

### Worked Examples

1. Sketch y = x² − 4x + 3, marking intercepts and vertex.
   **Answer:** Factorise: y = (x − 1)(x − 3), so x-intercepts are (1, 0) and (3, 0). y-intercept: x = 0 gives y = 3, point (0, 3). Vertex x = −(−4)/(2·1) = 2; y = 4 − 8 + 3 = −1, vertex (2, −1). Parabola opens upward through these points, symmetric about x = 2.

2. *Fictional practice:* Find where the line y = 2x − 3 meets the axes and state its gradient.
   **Answer:** Gradient m = 2. y-intercept: x = 0 ⇒ y = −3, point (0, −3). x-intercept: 0 = 2x − 3 ⇒ x = 3/2, point (1.5, 0).

3. Solve |x − 2| = 3 and interpret graphically.
   **Answer:** x − 2 = 3 or x − 2 = −3, so x = 5 or x = −1. Graphically, the V-shaped graph y = |x − 2| meets the horizontal line y = 3 at x = −1 and x = 5 — points at distance 3 from x = 2.

### Diagram

```svg-spec
Coordinate plane showing parabola y = x^2 - 4x + 3 with roots (1,0) and (3,0), vertex (2,-1) marked, dashed axis of symmetry x = 2, and y-intercept (0,3). Symbolic mathematical diagram, no human figures.
```

*চিত্র: y = x² − 4x + 3 প্যারাবোলা — মূল, শীর্ষবিন্দু ও প্রতিসাম্য অক্ষ।*

### Safe Practical Task

On graph paper, plot y = |x| for x = −3, −2, …, 3, join the points, and describe the shape in one sentence. Then plot y = |x − 1| on the same axes and note how it moved. Paper work only.

### ⚠ Common Mistakes

- Drawing a parabola opening downward when a > 0 (or the reverse).
- Giving the vertex x-coordinate as b/(2a) without the minus sign.
- Solving |x − 2| = 3 with only one solution, x = 5.

### Try Yourself

Find the vertex of y = x² + 6x + 5.
**Answer:** Vertex x = −6/2 = −3; y = 9 − 18 + 5 = −4. Vertex (−3, −4). (Roots are x = −1 and x = −5.)

## Lesson 5: Exponential, Logarithmic and Trigonometric Graphs; Transformations

**Objective:** To sketch eˣ/aˣ, ln x and sin/cos/tan graphs, and to apply shifts, stretches and reflections.

### Key Words

- Exponential function (সূচকীয় ফাংশন) — f(x) = aˣ (a > 0, a ≠ 1); grows fast if a > 1.
- Logarithmic function (লগারিদমীয় ফাংশন) — f(x) = logₐx, the inverse of aˣ; domain x > 0.
- Asymptote (অসীমতট / অ্যাসিম্পটোট) — a line the graph approaches but never reaches.
- Transformation (রূপান্তর) — shift, stretch or reflection applied to a graph.
- Amplitude (বিস্তার) — half the vertical span of a sine/cosine wave.

### Explanation

The exponential y = 2ˣ passes through (0, 1), (1, 2), (2, 4), (−1, 1/2), rising ever more steeply, with the x-axis (y = 0) as horizontal asymptote; its range is y > 0. Its inverse y = log₂x passes through (1, 0), (2, 1), (4, 2), with the y-axis (x = 0) as vertical asymptote; domain x > 0. The same holds with base e: y = eˣ and y = ln x.

Trigonometric graphs repeat: y = sin x and y = cos x wave between −1 and 1 with period 2π; y = tan x has period π and vertical asymptotes where cos x = 0.

Transformations of y = f(x):

| New graph | Effect |
|---|---|
| y = f(x) + k | shift up by k (down if k < 0) |
| y = f(x − h) | shift right by h (left if h < 0) |
| y = −f(x) | reflect in the x-axis |
| y = f(−x) | reflect in the y-axis |
| y = a·f(x) | vertical stretch by factor a (amplitude |a| for sine) |
| y = f(bx) | horizontal compression; period divided by b |

> বাংলা টিপস: y = f(x − h) মানে গ্রাফ ডানদিকে h ঘর সরে — ভিতরের মাইনাস দেখে উল্টো ভেবো না, এটাই সবচেয়ে সাধারণ ভুল।

### Definition / Formula Box

> **Exponential, log, trig graphs & transformations**
> y = aˣ (a > 1): through (0,1), asymptote y = 0, range y > 0. y = logₐx: through (1,0), asymptote x = 0, domain x > 0.
> y = sin x, cos x: range [−1, 1], period 2π. y = tan x: period π, asymptotes x = π/2 + nπ.
> y = f(x) + k shifts up; y = f(x − h) shifts right; y = a f(x) stretches vertically; y = f(bx) compresses horizontally.

### Worked Examples

1. Sketch y = 2ˣ and y = log₂x on the same axes, marking three points on each.
   **Answer:** y = 2ˣ: (−1, 1/2), (0, 1), (1, 2), (2, 4); asymptote y = 0. y = log₂x: (1/2, −1), (1, 0), (2, 1), (4, 2); asymptote x = 0. The two curves are mirror images in the line y = x, as inverse functions must be.

2. Describe the graph of y = 3 sin 2x: amplitude, period and range.
   **Answer:** Amplitude = 3, so range is [−3, 3]. Period = 2π/2 = π. The graph is the sine wave stretched vertically by 3 and compressed horizontally so one full cycle fits in [0, π].

3. *Fictional practice:* Starting from y = x², describe y = (x − 3)² + 2 and give its vertex.
   **Answer:** Shift right by 3 and up by 2. Vertex moves from (0, 0) to (3, 2); the parabola still opens upward with the same shape.

### Diagram

```svg-spec
Coordinate plane with sine wave y = sin x from -2pi to 2pi between dashed horizontal lines y = 1 and y = -1, zeros marked at multiples of pi, and a second taller, narrower wave y = 3 sin 2x sketched lightly. Symbolic mathematical diagram, no human figures.
```

*চিত্র: y = sin x তরঙ্গ এবং বিস্তার ও পর্যায় বদলে y = 3 sin 2x।*

### Safe Practical Task

Compute 2ˣ for x = −2, −1, 0, 1, 2, 3 by hand, plot the points, and draw a smooth curve. Mark where it crosses the y-axis and state the asymptote. Graph-paper work only.

### ⚠ Common Mistakes

- Drawing log graphs for x ≤ 0; the domain is x > 0 only.
- Shifting y = f(x − 3) to the left instead of the right.
- Confusing amplitude with period in y = 3 sin 2x (amplitude 3, period π).

### Try Yourself

State the amplitude and period of y = 5 cos(x/2).
**Answer:** Amplitude 5; period = 2π/(1/2) = 4π.

## Lesson 6: Limits and Continuity

**Objective:** To understand the limit idea, use standard limits, and test continuity at a point.

### Key Words

- Limit (সীমা / লিমিট) — the value f(x) approaches as x approaches a point.
- Approaches (নিকটবর্তী হয়) — gets arbitrarily close to, without necessarily equalling.
- Left/right-hand limit (বাম/ডান সীমা) — limit as x approaches from below/above.
- Continuity (অবিচ্ছিন্নতা) — no break, jump or hole in the graph at the point.
- Indeterminate form (অনির্ণেয় রূপ) — forms like 0/0 that need more work to evaluate.

### Explanation

We write lim (x→a) f(x) = L if f(x) gets arbitrarily close to L as x gets close to a (from both sides), regardless of the value f(a) itself — f need not even be defined at a. Direct substitution works unless it gives 0/0; then factorise and cancel, or use a standard limit (x in **radians** for trig limits):

| Standard limit (x → 0) | Value |
|---|---|
| sin x / x | 1 |
| tan x / x | 1 |
| (1 − cos x)/x² | 1/2 |
| (eˣ − 1)/x | 1 |
| ln(1 + x)/x | 1 |
| (aˣ − 1)/x | ln a |

A function f is **continuous at x = a** if three things hold: f(a) is defined; lim (x→a) f(x) exists (left limit = right limit); and the limit equals f(a). Otherwise there is a discontinuity — a hole, jump or asymptote.

> বাংলা টিপস: লিমিট মানে x, a-এর কাছে গেলে f(x) কোন মানের কাছে যায় — f(a) থাকতেই হবে এমন নয়। আর ত্রিকোণমিতিক লিমিটে কোণ অবশ্যই রেডিয়ানে।

### Definition / Formula Box

> **Limit and continuity**
> lim (x→a) f(x) = L: f(x) → L as x → a from both sides.
> Standard: lim (x→0) sin x/x = 1; lim (x→0) (1 − cos x)/x² = 1/2; lim (x→0) (eˣ − 1)/x = 1; lim (x→0) ln(1 + x)/x = 1.
> Continuous at a ⟺ f(a) defined, limit exists, and lim (x→a) f(x) = f(a).

### Worked Examples

1. Evaluate lim (x→3) (x² − 9)/(x − 3).
   **Answer:** Direct substitution gives 0/0. Factorise: (x − 3)(x + 3)/(x − 3) = x + 3 for x ≠ 3. As x → 3, x + 3 → 6. Limit = 6. (The function itself is undefined at x = 3 — a hole in the graph.)

2. Evaluate lim (x→0) sin 5x / x and lim (x→0) (e³ˣ − 1)/x.
   **Answer:** sin 5x/x = 5·(sin 5x)/(5x) → 5·1 = 5. Similarly (e³ˣ − 1)/x = 3·(e³ˣ − 1)/(3x) → 3·1 = 3.

3. *Fictional practice:* f(x) = (x² − 1)/(x − 1) for x ≠ 1, and f(1) = k. Find k so that f is continuous at x = 1.
   **Answer:** For x ≠ 1, f(x) = (x − 1)(x + 1)/(x − 1) = x + 1, so lim (x→1) f(x) = 2. Continuity needs f(1) = limit, so k = 2.

### Diagram

```svg-spec
Coordinate plane with straight line y = x + 3 drawn, an open circle (hole) at (3, 6), dashed lines from x = 3 and y = 6 to the hole. Arrows along the line approaching the hole from both sides. Symbolic mathematical diagram, no human figures.
```

*চিত্র: x = 3-এ ছিদ্র থাকলেও লিমিট 6 — লিমিট ও ফাংশনের মান আলাদা হতে পারে।*

### Safe Practical Task

For f(x) = (x² − 4)/(x − 2), compute f(1.9), f(1.99), f(2.01), f(2.1) with a calculator and observe the values approaching 4. Write the limit statement in your notebook.

### ⚠ Common Mistakes

- Substituting x = a, getting 0/0, and answering "limit does not exist" without factorising.
- Using lim sin x/x = 1 with x in degrees; it holds in radians.
- Calling a function continuous at a point where it is not defined.

### Try Yourself

Evaluate lim (x→0) ln(1 + 2x)/x.
**Answer:** ln(1 + 2x)/x = 2·ln(1 + 2x)/(2x) → 2·1 = 2.

## Summary

A function assigns exactly one output to each input in its domain; the range is the set of outputs attained. Functions may be one-one, onto, even, odd or periodic. Composition f∘g applies g then f; bijective functions have inverses found by swapping x and y, graphed as reflections in y = x. The six core graphs — line, parabola, modulus V, exponential, logarithm and trigonometric waves — together with shifts, stretches and reflections, cover most HSC sketching. A limit describes the value approached near a point; standard limits handle 0/0 forms, and continuity at a point requires the limit to exist and equal the function value.

## Revision

- Domain dangers: denominator 0, even root of negative, log of ≤ 0.
- One-one: f(a) = f(b) ⇒ a = b. Onto: range = codomain. Even: f(−x) = f(x). Odd: f(−x) = −f(x).
- Periods: sin kx, cos kx → 2π/|k|; tan kx → π/|k|.
- (f∘g)(x) = f(g(x)) — g first. f⁻¹ exists iff f is bijective; f⁻¹ ≠ 1/f.
- Parabola vertex x = −b/(2a); modulus corner where the inside is 0.
- y = f(x − h) shifts right by h; y = f(x) + k shifts up by k.
- Standard limits (radians): sin x/x → 1, (1 − cos x)/x² → 1/2, (eˣ − 1)/x → 1, ln(1 + x)/x → 1 as x → 0.
- Continuous at a: f(a) defined, both one-sided limits equal, and equal to f(a).

## Key Terms

- **Domain / range:** allowed inputs / attained outputs of a function.
- **One-one (injective), onto (surjective), bijective:** mapping properties; bijective ⟺ invertible.
- **Even / odd function:** f(−x) = f(x) / f(−x) = −f(x).
- **Periodic function:** f(x + T) = f(x); smallest T > 0 is the period.
- **Composite f∘g:** f applied after g. **Inverse f⁻¹:** undoes f.
- **Vertex, intercept, asymptote:** turning point, axis crossing, approached-but-unreached line.
- **Limit:** value approached as x → a. **Continuity:** limit exists and equals f(a).

## Exam Tips

- Always state domain restrictions explicitly; they carry marks in function questions.
- For one-one proofs, start "suppose f(a) = f(b)" and deduce a = b.
- When finding an inverse, show the swap-and-solve steps and state the inverse's domain.
- In graph questions, label intercepts, vertex/corner and asymptotes — unlabelled sketches lose marks.
- For 0/0 limits, factorise and cancel before substituting; quote the standard limit you use.
- Continuity questions: check all three conditions separately and name the failing one if discontinuous.

## Practice

*All numbers below are fictional practice.*

1. Find the domain of f(x) = √(x + 3)/(x − 1).
   **Answer:** x + 3 ≥ 0 ⇒ x ≥ −3, and x ≠ 1. Domain = [−3, 1) ∪ (1, ∞).
2. Find the range of f(x) = 1/(x² + 1).
   **Answer:** x² + 1 ≥ 1, so 0 < 1/(x² + 1) ≤ 1. Range = (0, 1].
3. Is f(x) = x² − 2x + 1 one-one on ℝ? Justify.
   **Answer:** No: f(0) = 1 and f(2) = 4 − 4 + 1 = 1, so two inputs give the same output.
4. Determine whether f(x) = x⁴ + x² is even, odd or neither.
   **Answer:** f(−x) = x⁴ + x² = f(x), so f is even.
5. If f(x) = x² and g(x) = x + 1, find (f∘g)(x) and (g∘f)(x).
   **Answer:** (f∘g)(x) = (x + 1)² = x² + 2x + 1. (g∘f)(x) = x² + 1.
6. Find the inverse of f(x) = 4x − 7.
   **Answer:** y = 4x − 7 ⇒ swap: x = 4y − 7 ⇒ y = (x + 7)/4. f⁻¹(x) = (x + 7)/4.
7. Find the vertex and roots of y = x² − 2x − 8.
   **Answer:** Roots: (x − 4)(x + 2) = 0 ⇒ x = 4, −2. Vertex x = 2/2 = 1; y = 1 − 2 − 8 = −9. Vertex (1, −9).
8. State amplitude and period of y = 2 cos 3x.
   **Answer:** Amplitude 2; period 2π/3.
9. Evaluate lim (x→2) (x² − 4)/(x − 2).
   **Answer:** (x − 2)(x + 2)/(x − 2) = x + 2 → 4 as x → 2. Limit = 4.
10. Evaluate lim (x→0) (sin 3x)/(sin 2x).
    **Answer:** (sin 3x)/(sin 2x) = [3·(sin 3x)/(3x)] / [2·(sin 2x)/(2x)] → 3/2.

## MCQ

1. The domain of f(x) = √(x − 2) is —
   a) x > 2
   b) all real x
   c) x ≥ 2
   d) x ≤ 2
   **Answer: c)** Need x − 2 ≥ 0, i.e. x ≥ 2.

2. The range of f(x) = x² + 2 (x ∈ ℝ) is —
   a) [2, ∞)
   b) [0, ∞)
   c) all real numbers
   d) (2, ∞)
   **Answer: a)** x² ≥ 0 ⇒ f(x) ≥ 2, and 2 is attained at x = 0.

3. Which function is one-one on ℝ?
   a) f(x) = x²
   b) f(x) = 2x + 1
   c) f(x) = |x|
   d) f(x) = sin x
   **Answer: b)** f(a) = f(b) ⇒ 2a + 1 = 2b + 1 ⇒ a = b. The others repeat values.

4. f(x) = x³ − x is —
   a) even
   b) neither even nor odd
   c) periodic
   d) odd
   **Answer: d)** f(−x) = −x³ + x = −f(x), so f is odd.

5. The period of sin 3x is —
   a) 2π
   b) 2π/3
   c) π/3
   d) 3π
   **Answer: b)** Period of sin kx is 2π/|k| = 2π/3.

6. If f(x) = 2x − 3 and g(x) = x² + 1, then (f∘g)(x) equals —
   a) 2x² − 1
   b) 4x² − 12x + 10
   c) 2x² + 1
   d) x² − 2
   **Answer: a)** f(g(x)) = 2(x² + 1) − 3 = 2x² − 1.

7. The inverse of f(x) = 3x + 2 is —
   a) (x + 2)/3
   b) 3x − 2
   c) (x − 2)/3
   d) 1/(3x + 2)
   **Answer: c)** Swap and solve: x = 3y + 2 ⇒ y = (x − 2)/3.

8. The vertex of y = x² − 4x + 3 is —
   a) (2, 1)
   b) (−2, −1)
   c) (4, 3)
   d) (2, −1)
   **Answer: d)** Vertex x = 4/2 = 2; y = 4 − 8 + 3 = −1.

9. The graph of y = |x − 2| has its corner at —
   a) (2, 0)
   b) (0, 2)
   c) (−2, 0)
   d) (0, −2)
   **Answer: a)** The inside x − 2 is zero at x = 2, giving the corner (2, 0).

10. The domain of y = ln x is —
    a) all real x
    b) x ≥ 0
    c) x > 0
    d) x ≠ 0
    **Answer: c)** Logarithms require a positive argument: x > 0.

11. The graph of y = f(x − 3) is obtained from y = f(x) by shifting —
    a) left 3 units
    b) right 3 units
    c) up 3 units
    d) down 3 units
    **Answer: b)** Replacing x by x − 3 shifts the graph right by 3.

12. Amplitude and period of y = 3 sin 2x are —
    a) 3 and π
    b) 2 and π
    c) 3 and 2π
    d) 2 and 2π
    **Answer: a)** Amplitude = 3; period = 2π/2 = π.

13. lim (x→0) (sin x)/x (x in radians) equals —
    a) 0
    b) π/180
    c) does not exist
    d) 1
    **Answer: d)** Standard limit: sin x/x → 1 as x → 0 in radians.

14. lim (x→3) (x² − 9)/(x − 3) equals —
    a) 0
    b) 6
    c) 3
    d) does not exist
    **Answer: b)** Factorise: (x − 3)(x + 3)/(x − 3) = x + 3 → 6.

15. f is continuous at x = a if —
    a) f(a) is defined only
    b) the limit exists only
    c) lim (x→a) f(x) = f(a), with both defined
    d) f is differentiable at a
    **Answer: c)** Continuity needs f(a) defined, limit existing, and limit equal to f(a).

## Short Questions

1. Define domain and range of a function.
   **Answer:** Domain is the set of allowed input values; range is the set of output values actually attained.
2. Why is f(x) = x² not one-one on ℝ, and how can it be made one-one?
   **Answer:** f(2) = f(−2) = 4. Restricting the domain to [0, ∞) (or (−∞, 0]) makes it one-one.
3. State the tests for even and odd functions.
   **Answer:** Even if f(−x) = f(x) for all x; odd if f(−x) = −f(x) for all x.
4. Why is f∘g generally different from g∘f?
   **Answer:** The order of operations differs: f∘g applies g first, g∘f applies f first, usually giving different results (e.g. f = 2x − 3, g = x² + 1 gives 2x² − 1 vs 4x² − 12x + 10).
5. Which functions have inverses, and how is the inverse graph related to the original?
   **Answer:** Exactly the bijective (one-one and onto) functions. The graph of f⁻¹ is the reflection of the graph of f in the line y = x.
6. State the asymptotes of y = eˣ and y = ln x.
   **Answer:** y = eˣ has horizontal asymptote y = 0; y = ln x has vertical asymptote x = 0.
7. What does lim (x→a) f(x) = L mean, and must f(a) equal L?
   **Answer:** f(x) approaches L as x approaches a from both sides. No — f(a) may differ from L or be undefined.
8. State the three conditions for continuity at x = a.
   **Answer:** f(a) is defined; lim (x→a) f(x) exists (left limit = right limit); and the limit equals f(a).

## Creative Questions

### Creative Question 1

*Fictional practice উদ্দীপক:* Let f(x) = (2x + 1)/(x − 3) and g(x) = x² + 1. (f(x) = (2x + 1)/(x − 3) এবং g(x) = x² + 1 দেওয়া আছে।)

ক) State the domain of f. (1)
খ) Find (f∘g)(0) and (g∘f)(4). (2)
গ) Find f⁻¹(x) and its domain. (3)
ঘ) Show that f is one-one on its domain, and find the range of f. Hence explain why f⁻¹ exists. (4)

**Answer:**
ক) Denominator x − 3 ≠ 0, so domain is all real x ≠ 3.
খ) g(0) = 1, so (f∘g)(0) = f(1) = (2 + 1)/(1 − 3) = 3/(−2) = −3/2. f(4) = (8 + 1)/(4 − 3) = 9, so (g∘f)(4) = g(9) = 81 + 1 = 82.
গ) y = (2x + 1)/(x − 3) ⇒ xy − 3y = 2x + 1 ⇒ x(y − 2) = 3y + 1 ⇒ x = (3y + 1)/(y − 2). So f⁻¹(x) = (3x + 1)/(x − 2), domain x ≠ 2.
ঘ) Suppose f(a) = f(b): (2a + 1)/(a − 3) = (2b + 1)/(b − 3) ⇒ (2a + 1)(b − 3) = (2b + 1)(a − 3) ⇒ 2ab − 6a + b − 3 = 2ab − 6b + a − 3 ⇒ −6a + b = −6b + a ⇒ 7b = 7a ⇒ a = b. So f is one-one. For the range, y = (2x + 1)/(x − 3) can be solved for x whenever y ≠ 2 (part গ), and y = 2 would require 2x + 1 = 2x − 6, impossible. So range is all real y ≠ 2. Thus f is a bijection from ℝ ∖ {3} onto ℝ ∖ {2}, so its inverse exists. ∎

### Creative Question 2

*Fictional practice উদ্দীপক:* A ball thrown upward has height h(t) = −t² + 4t metres after t seconds (fictional model). (একটি বলের উচ্চতা h(t) = −t² + 4t মিটার, t সেকেন্ড পরে — কাল্পনিক মডেল।)

ক) Find h(0) and h(4). (1)
খ) Find the maximum height and the time at which it occurs. (2)
গ) Sketch the graph of h for 0 ≤ t ≤ 4, marking intercepts and vertex. (3)
ঘ) A second model is h₂(t) = −(t − 2)² + 5. Describe how its graph is obtained from y = −t², find its maximum, and compare with part (খ). (4)

**Answer:**
ক) h(0) = 0 m (ground level at launch). h(4) = −16 + 16 = 0 m (ball lands at t = 4 s).
খ) h(t) = −(t² − 4t) = −(t − 2)² + 4. Maximum height 4 m at t = 2 s (vertex of the downward parabola).
গ) Downward parabola through (0, 0) and (4, 0) with vertex (2, 4), symmetric about t = 2, drawn only for 0 ≤ t ≤ 4.
ঘ) y = −t² opens downward with vertex (0, 0). h₂(t) = −(t − 2)² + 5 shifts it right by 2 and up by 5, giving vertex (2, 5) and maximum height 5 m at t = 2 s — 1 m higher than the first model, at the same time.

### Creative Question 3

*Fictional practice উদ্দীপক:* Consider f(x) = (x² − 1)/(x − 1) for x ≠ 1, with f(1) = k, and g(x) = sin 5x / x for x ≠ 0. (f(x) = (x² − 1)/(x − 1), x ≠ 1, f(1) = k এবং g(x) = sin 5x / x, x ≠ 0।)

ক) Simplify f(x) for x ≠ 1. (1)
খ) Find lim (x→1) f(x). (2)
গ) Find k so that f is continuous at x = 1, and explain what the graph looks like if k ≠ 2. (3)
ঘ) Find lim (x→0) g(x) and lim (x→0) (1 − cos x)/x², quoting the standard limits used. (4)

**Answer:**
ক) f(x) = (x − 1)(x + 1)/(x − 1) = x + 1 for x ≠ 1.
খ) lim (x→1) f(x) = lim (x→1) (x + 1) = 2.
গ) Continuity at x = 1 needs f(1) = lim (x→1) f(x) = 2, so k = 2. If k ≠ 2, the graph is the line y = x + 1 with a hole at (1, 2) and a separate point at (1, k) — a removable discontinuity.
ঘ) lim (x→0) sin 5x/x = 5·lim (x→0) sin 5x/(5x) = 5·1 = 5, using lim (u→0) sin u/u = 1 with u = 5x. lim (x→0) (1 − cos x)/x² = 1/2 by the standard limit. (Angles in radians.)
