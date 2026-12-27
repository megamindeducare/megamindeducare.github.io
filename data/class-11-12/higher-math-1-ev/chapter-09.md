# Class 11-12 Higher Mathematics First Paper (English Version) — Chapter 9: Differentiation

## Editorial Note

আসসালামু আলাইকুম। This chapter is original writing prepared for study support; it is not copied or translated from any textbook. All examples, numbers and practice items are invented for learning and are marked as *fictional practice* where they appear. English explanation is supported with বাংলা সহায়তা (Bangla help) in Key Words and tips, so English Version learners can build both concepts and vocabulary. Every learner is treated with equal dignity, and all religions and communities are respected in this material. The HSC Higher Mathematics syllabus is based on the NCTB curriculum and approved authors; however, the specific author, edition and page numbers of any printed book are unverified here, so no such claim is made.

## Introduction

Differentiation measures how fast a quantity changes. The slope of a curve, the velocity of a moving object, the rate at which a circle grows — all are derivatives. This chapter builds the idea from first principles, develops the standard rules, and ends with applications: tangents, normals, rates of change, and maxima and minima. Mastering differentiation also prepares you for integration in Chapter 10, because integration reverses differentiation.

## Learning Outcomes

1. Define the derivative using the limit of a difference quotient (first principle).
2. Differentiate standard functions: powers, trigonometric, exponential and logarithmic.
3. Apply sum, product and quotient rules correctly.
4. Use the chain rule for composite functions.
5. Differentiate implicit and parametric relations.
6. Apply logarithmic differentiation and find successive (higher-order) derivatives.
7. Find equations of tangents and normals and solve rate-of-change problems.
8. Determine intervals of increase/decrease and locate maxima and minima.

## Lesson 1: The Derivative from First Principles

**Objective:** Understand the derivative as a limit and compute simple derivatives from the definition.

### Key Words

- Derivative (অন্তরজ) — the instantaneous rate of change of a function.
- Limit (সীমা) — the value a quantity approaches as input approaches a point.
- Increment (বৃদ্ধি) — a small change, written Δx or h.
- Slope (ঢাল) — steepness of a line or curve at a point.
- Difference quotient (পার্থক্য ভাগফল) — [f(x+h) − f(x)] / h.

### Explanation

For y = f(x), the average rate of change between x and x+h is [f(x+h) − f(x)]/h. As h → 0, this becomes the instantaneous rate, the derivative f′(x), also written dy/dx. Geometrically it is the slope of the tangent at that point.

| Idea | Average rate | Instantaneous rate |
|---|---|---|
| Formula | [f(x+h) − f(x)]/h | limit as h → 0 |
| Geometry | slope of secant line | slope of tangent line |
| Example meaning | average speed | speed at an instant |

> বাংলা টিপস: h ছোট হতে হতে শূন্যের দিকে যায় — ভাগ করার আগে সরল করে h বাতিল (cancel) করতে হয়, সরাসরি h = 0 বসালে 0/0 হয়ে যায়।

### Definition / Formula Box

> f′(x) = lim (h→0) [f(x+h) − f(x)] / h, provided the limit exists.
> A function is differentiable at a point only if this limit exists (finite) there.

### Worked Examples

All examples below are *fictional practice*.

1. Find the derivative of f(x) = x² from first principles.
   **Answer:** f′(x) = lim [ (x+h)² − x² ]/h = lim [2xh + h²]/h = lim (2x + h) = 2x.
2. Find the derivative of f(x) = 3x + 5 from first principles.
   **Answer:** f′(x) = lim [3(x+h) + 5 − 3x − 5]/h = lim 3h/h = 3. A straight line has constant slope 3.
3. Find the derivative of f(x) = 1/x (x ≠ 0) from first principles.
   **Answer:** [1/(x+h) − 1/x]/h = [(x − x − h)/(x(x+h))]/h = −1/[x(x+h)] → −1/x² as h → 0. So f′(x) = −1/x².

### Diagram

```svg-spec
Axes with a curve y = f(x); two points P(x, f(x)) and Q(x+h, f(x+h)) joined by a dashed secant line; a solid tangent line touching at P; labels h, f(x+h)-f(x), slope of tangent = f'(x).
```

*চিত্র: সেক্যান্ট রেখা ট্যানজেন্টে পরিণত হয় যখন h শূন্যের দিকে যায়।*

### Safe Practical Task

On graph paper, draw y = x², mark points at x = 2 and x = 2.5, 2.1, 2.01, compute secant slopes, and observe them approaching 4. This is a paper-and-pencil task; no equipment is needed.

### ⚠ Common Mistakes

- Putting h = 0 at the very start and getting 0/0.
- Forgetting to expand (x+h)² fully: it is x² + 2xh + h², not x² + h².

### Try Yourself

Find f′(x) for f(x) = x² + 4x from first principles. **Answer:** [(x+h)² + 4(x+h) − x² − 4x]/h = [2xh + h² + 4h]/h = 2x + h + 4 → 2x + 4.

## Lesson 2: Standard Derivatives and Basic Rules

**Objective:** Memorise standard derivatives and apply sum, product and quotient rules.

### Key Words

- Standard form (আদর্শ রূপ) — a basic function whose derivative is known.
- Product rule (গুণফলের নিয়ম) — rule for differentiating u·v.
- Quotient rule (ভাগফলের নিয়ম) — rule for differentiating u/v.
- Constant (ধ্রুবক) — a fixed number; its derivative is zero.
- Power rule (ঘাতের নিয়ম) — d/dx (xⁿ) = n·xⁿ⁻¹.

### Explanation

Most functions are built from standard pieces. Learn the table, then combine pieces with the rules.

| Function f(x) | Derivative f′(x) |
|---|---|
| xⁿ | n·xⁿ⁻¹ |
| sin x | cos x |
| cos x | −sin x |
| tan x | sec²x |
| eˣ | eˣ |
| aˣ | aˣ ln a |
| ln x | 1/x |
| log₁₀ x | 1/(x ln 10) |

> বাংলা টিপস: cos x-এর অন্তরজে বিয়োগ চিহ্ন (−sin x) ভুলে যাওয়া সবচেয়ে সাধারণ ভুল — মনে রাখো, "cos নামলে মাইনাস আসে"।

### Definition / Formula Box

> Sum rule: (u + v)′ = u′ + v′. Constant multiple: (c·u)′ = c·u′.
> Product rule: (u·v)′ = u·v′ + v·u′.
> Quotient rule: (u/v)′ = (v·u′ − u·v′) / v².

### Worked Examples

All examples below are *fictional practice*.

1. Differentiate y = x⁴ − 2x³ + 7.
   **Answer:** y′ = 4x³ − 6x² + 0 = 4x³ − 6x².
2. Differentiate y = x² sin x.
   **Answer:** By the product rule, y′ = x²·cos x + sin x·2x = x² cos x + 2x sin x.
3. Differentiate y = (x + 1)/(x − 1).
   **Answer:** By the quotient rule, y′ = [(x−1)(1) − (x+1)(1)]/(x−1)² = −2/(x−1)².

### Diagram

```svg-spec
Flow diagram: two boxes u and v feeding into three rule boxes labelled sum, product, quotient, each showing its formula; arrows to a result box dy/dx.
```

*চিত্র: তিনটি মৌলিক নিয়ম — যোগ, গুণ ও ভাগের অন্তরজ।*

### Safe Practical Task

Make flashcards: standard function on one side, derivative on the other. Test yourself for ten minutes and note which ones you miss.

### ⚠ Common Mistakes

- Writing (u·v)′ = u′·v′ — this is false.
- Reversing the quotient-rule numerator; it is v·u′ − u·v′, in that order.

### Try Yourself

Differentiate y = 5x³ − sin x. **Answer:** y′ = 15x² − cos x.

## Lesson 3: Chain, Implicit and Parametric Differentiation

**Objective:** Differentiate composite functions, implicit relations and parametric curves.

### Key Words

- Composite function (যৌগিক অপেক্ষক) — a function inside another function, like sin(x²).
- Chain rule (শৃঙ্খল নিয়ম) — multiply outer derivative by inner derivative.
- Implicit (অন্তর্নিহিত) — y not isolated, e.g. x² + y² = 25.
- Parametric (প্যারামিটারিক) — x and y both given through a parameter t.
- Inner function (ভেতরের অপেক্ষক) — the function inside the outer one.

### Explanation

When one function sits inside another, differentiate layer by layer. For implicit relations, differentiate both sides treating y as a function of x, then collect dy/dx terms. For parametric curves, divide dy/dt by dx/dt.

| Type | Example | Method |
|---|---|---|
| Composite | (2x+3)⁵ | chain rule |
| Implicit | x² + y² = 25 | differentiate both sides |
| Parametric | x = t², y = t³ | (dy/dt)/(dx/dt) |

> বাংলা টিপস: চেইন রুলে ভেতরের অংশের অন্তরজ দিয়ে গুণ করতে ভুলো না — এটাই পরীক্ষায় সবচেয়ে বেশি নম্বর কাটে।

### Definition / Formula Box

> Chain rule: if y = f(u) and u = g(x), then dy/dx = f′(u)·g′(x).
> Parametric: dy/dx = (dy/dt) / (dx/dt), when dx/dt ≠ 0.
> Implicit: differentiate every term; d/dx(yⁿ) = n·yⁿ⁻¹·dy/dx.

### Worked Examples

All examples below are *fictional practice*.

1. Differentiate y = (2x + 3)⁵.
   **Answer:** Outer power gives 5(2x+3)⁴; inner derivative is 2. So y′ = 5(2x+3)⁴·2 = 10(2x+3)⁴.
2. Find dy/dx if x² + y² = 25.
   **Answer:** 2x + 2y·dy/dx = 0, so dy/dx = −x/y (y ≠ 0).
3. Find dy/dx if x = t², y = t³.
   **Answer:** dx/dt = 2t, dy/dt = 3t², so dy/dx = 3t²/(2t) = 3t/2 (t ≠ 0).

### Diagram

```svg-spec
Nested boxes: x arrow into box g giving u, arrow into box f giving y; below, dy/dx = f'(u) x g'(x) with the two factors colour-matched to the boxes.
```

*চিত্র: চেইন রুল — বাইরের ও ভেতরের অন্তরজের গুণফল।*

### Safe Practical Task

Take y = sin(3x²). Write the outer and inner functions separately on paper before differentiating, then check each layer.

### ⚠ Common Mistakes

- Forgetting the inner derivative in the chain rule.
- In implicit work, differentiating y² as 2y instead of 2y·dy/dx.

### Try Yourself

Differentiate y = e³ˣ. **Answer:** y′ = e³ˣ·3 = 3e³ˣ.

## Lesson 4: Logarithmic and Successive Derivatives

**Objective:** Use logarithms to simplify differentiation and compute higher-order derivatives.

### Key Words

- Logarithmic differentiation (লগারিদমিক অন্তরীকরণ) — take ln of both sides before differentiating.
- Successive derivative (ক্রমিক অন্তরজ) — derivative of a derivative, e.g. d²y/dx².
- Second derivative (দ্বিতীয় অন্তরজ) — f′′(x), rate of change of slope.
- Exponent (ঘাত) — the power to which a base is raised.
- Concavity (অবতলতা) — whether a curve bends up or down.

### Explanation

When both base and exponent contain x, or a product of many factors appears, taking natural logarithms turns products into sums and powers into multiples. Successive derivatives repeat differentiation: y′, y′′, y′′′, and so on.

| Situation | Tool |
|---|---|
| y = xˣ | logarithmic differentiation |
| y = product of factors | take ln, then differentiate |
| acceleration from position | second derivative |
| concavity / max-min test | sign of f′′(x) |

> বাংলা টিপস: ln নিলে গুণ যোগে আর ঘাত গুণে পরিণত হয় — জটিল রাশি সহজ হয়ে যায়।

### Definition / Formula Box

> If y = [f(x)]^g(x), take ln y = g(x)·ln f(x), differentiate, then multiply by y.
> d²y/dx² means differentiate dy/dx once more; it is not (dy/dx)².

### Worked Examples

All examples below are *fictional practice*.

1. Differentiate y = xˣ (x > 0).
   **Answer:** ln y = x ln x. Then (1/y)y′ = ln x + x·(1/x) = ln x + 1. So y′ = xˣ(ln x + 1).
2. Differentiate y = ln(x² + 1).
   **Answer:** By the chain rule, y′ = 2x/(x² + 1).
3. If y = x⁴ − 3x², find y′′.
   **Answer:** y′ = 4x³ − 6x; y′′ = 12x² − 6.

### Diagram

```svg-spec
A curve bending upward (concave up) beside a curve bending downward (concave down), labelled f''(x) > 0 and f''(x) < 0 respectively.
```

*চিত্র: দ্বিতীয় অন্তরজের চিহ্ন বক্ররেখার বাঁক নির্দেশ করে।*

### Safe Practical Task

Differentiate y = x³ three times on paper and notice when the result becomes constant, then zero.

### ⚠ Common Mistakes

- Treating xˣ with the power rule alone; both base and exponent vary.
- Writing d²y/dx² as (dy/dx)².

### Try Yourself

If y = x⁵, find y′′. **Answer:** y′ = 5x⁴, y′′ = 20x³.

## Lesson 5: Tangent, Normal and Rate of Change

**Objective:** Write tangent and normal equations and solve related-rates problems.

### Key Words

- Tangent (স্পর্শক) — line touching a curve at one point with the curve's slope.
- Normal (অভিলম্ব) — line perpendicular to the tangent at that point.
- Perpendicular (লম্ব) — meeting at a right angle; slopes multiply to −1.
- Rate of change (পরিবর্তনের হার) — derivative with respect to time, e.g. dA/dt.
- Related rates (সম্পর্কিত হার) — rates linked through a geometric formula.

### Explanation

The derivative at a point is the tangent's slope. The normal's slope is the negative reciprocal. For rates, write the geometric relation first, then differentiate with respect to time t using the chain rule.

| Quantity | Formula |
|---|---|
| Tangent slope at x = a | m = f′(a) |
| Tangent equation | y − f(a) = f′(a)(x − a) |
| Normal slope | −1/f′(a) |
| Circle area rate | dA/dt = 2πr·dr/dt |

> বাংলা টিপস: নরমালের ঢাল = −1/(ট্যানজেন্টের ঢাল)। চিহ্ন ও উল্টানো — দুটোই মনে রাখো।

### Definition / Formula Box

> Tangent at (a, f(a)): y − f(a) = f′(a)(x − a).
> Normal at (a, f(a)): y − f(a) = −(x − a)/f′(a), when f′(a) ≠ 0.
> Rate problems: relate quantities first, differentiate w.r.t. t, then substitute values.

### Worked Examples

All examples below are *fictional practice*.

1. Find the tangent to y = x² at (2, 4).
   **Answer:** y′ = 2x, so slope at x = 2 is 4. Tangent: y − 4 = 4(x − 2), i.e. y = 4x − 4.
2. Find the normal to y = x² at (2, 4).
   **Answer:** Normal slope = −1/4. Equation: y − 4 = −(1/4)(x − 2), i.e. x + 4y = 18.
3. A circle's radius grows at 2 cm/s. How fast does its area grow when r = 5 cm?
   **Answer:** A = πr², so dA/dt = 2πr·dr/dt = 2π(5)(2) = 20π cm²/s.

### Diagram

```svg-spec
Parabola y = x^2 with point (2,4) marked; tangent line rising steeply through the point; normal line crossing it at right angle; right-angle marker shown.
```

*চিত্র: একই বিন্দুতে স্পর্শক ও অভিলম্ব পরস্পর লম্ব।*

### Safe Practical Task

Draw y = x² and its tangent at x = 1 on graph paper; measure the tangent's rise over run and compare with f′(1) = 2.

### ⚠ Common Mistakes

- Substituting the point's values before differentiating in rate problems.
- Using the tangent slope again for the normal.

### Try Yourself

Find the tangent slope of y = x³ at x = 2. **Answer:** y′ = 3x², at x = 2 slope = 12.

## Lesson 6: Increasing, Decreasing, Maxima and Minima

**Objective:** Use the sign of f′ and f′′ to describe a function's behaviour and optimise.

### Key Words

- Increasing (বর্ধমান) — function values grow as x grows; f′ > 0.
- Decreasing (হ্রাসমান) — function values fall as x grows; f′ < 0.
- Stationary point (স্থির বিন্দু) — point where f′(x) = 0.
- Maximum (সর্বোচ্চ মান) — highest value locally or globally.
- Minimum (সর্বনিম্ন মান) — lowest value locally or globally.

### Explanation

Where f′ > 0 the graph rises; where f′ < 0 it falls. At a stationary point, if f′ changes + to − it is a local maximum; − to + gives a local minimum. The second-derivative test is quicker when f′′ ≠ 0 there.

| Sign of f′ | Behaviour | At stationary point |
|---|---|---|
| f′ > 0 | increasing | — |
| f′ < 0 | decreasing | — |
| f′′ < 0 | concave down | local maximum |
| f′′ > 0 | concave up | local minimum |

> বাংলা টিপস: পাহাড়ের চূড়ায় ঢাল + থেকে − হয় (সর্বোচ্চ), উপত্যকায় − থেকে + হয় (সর্বনিম্ন)।

### Definition / Formula Box

> Stationary points solve f′(x) = 0.
> Second-derivative test: f′′(a) < 0 ⇒ local max; f′′(a) > 0 ⇒ local min; f′′(a) = 0 ⇒ test inconclusive.

### Worked Examples

All examples below are *fictional practice*.

1. Find the local extrema of f(x) = x³ − 3x.
   **Answer:** f′(x) = 3x² − 3 = 0 at x = ±1. f′′(x) = 6x: f′′(−1) = −6 < 0, local max f(−1) = 2; f′′(1) = 6 > 0, local min f(1) = −2.
2. Where is f(x) = x² − 4x increasing?
   **Answer:** f′(x) = 2x − 4 > 0 when x > 2, so f increases on (2, ∞) and decreases on (−∞, 2).
3. Find the maximum value of f(x) = −x² + 6x.
   **Answer:** f′(x) = −2x + 6 = 0 at x = 3; f′′ = −2 < 0, so maximum value f(3) = −9 + 18 = 9.

### Diagram

```svg-spec
Cubic curve rising to a local maximum, falling to a local minimum, then rising; stationary points marked with horizontal tangent ticks; + and - signs of f' along the x-axis.
```

*চিত্র: স্থির বিন্দুতে সর্বোচ্চ ও সর্বনিম্ন মান।*

### Safe Practical Task

Sketch f(x) = x³ − 3x using the values from Example 1 and label where the graph rises and falls.

### ⚠ Common Mistakes

- Reporting the x-value when the question asks for the maximum value f(x), or the reverse.
- Assuming f′′(a) = 0 always means a point of inflection.

### Try Yourself

Find the stationary point of f(x) = x² − 8x and state its nature. **Answer:** f′ = 2x − 8 = 0 at x = 4; f′′ = 2 > 0, local minimum, value f(4) = −16.

## Summary

Differentiation finds instantaneous rates of change. From the limit definition we built standard derivatives and the sum, product, quotient and chain rules, extended them to implicit, parametric and logarithmic cases, and repeated differentiation for successive derivatives. Applications include tangents, normals, related rates, monotonicity and optimisation. Every rule here will be read in reverse in Chapter 10 on integration.

## Revision

- Recite the standard-derivative table until it is automatic.
- Practise one product, one quotient and one chain-rule question daily.
- For implicit questions, always attach dy/dx to y-terms.
- For rates: relation first, differentiate w.r.t. t, substitute last.
- For extrema: solve f′ = 0, test with sign change or f′′.

## Key Terms

- Derivative, first principle, chain rule, implicit differentiation, parametric differentiation, logarithmic differentiation, successive derivatives, tangent, normal, stationary point, local maximum, local minimum, rate of change.

## Exam Tips

- Show the rule you are using in the first line; method marks are awarded even if arithmetic slips later.
- Simplify before differentiating when possible (expand brackets, split fractions).
- In creative questions, part (ক) usually tests a standard derivative — secure it quickly.
- Check units in rate problems (cm/s, cm²/s) and state them in the answer.
- Keep the negative sign in d/dx(cos x) = −sin x visible in every step.

## Practice

All items are *fictional practice*.

1. Differentiate y = 4x³ − 5x + 9. **Answer:** y′ = 12x² − 5.
2. Differentiate y = sin 5x. **Answer:** y′ = 5 cos 5x.
3. Differentiate y = x·eˣ. **Answer:** y′ = eˣ + x eˣ = eˣ(1 + x).
4. Differentiate y = ln(3x). **Answer:** y′ = 3/(3x) = 1/x.
5. Differentiate y = (x² + 1)⁴. **Answer:** y′ = 4(x²+1)³·2x = 8x(x²+1)³.
6. Find dy/dx if y² = 4x. **Answer:** 2y dy/dx = 4, so dy/dx = 2/y.
7. If x = 3t, y = t², find dy/dx. **Answer:** dy/dx = 2t/3.
8. Find the tangent slope of y = x³ − x at x = 2. **Answer:** y′ = 3x² − 1 = 11.
9. Find stationary points of f(x) = x² + 6x. **Answer:** f′ = 2x + 6 = 0 at x = −3 (local minimum, value −9).
10. A square's side grows at 3 cm/s; find the area growth rate when side = 4 cm. **Answer:** A = s², dA/dt = 2s·ds/dt = 2(4)(3) = 24 cm²/s.

## MCQ

All items are *fictional practice*.

1. d/dx (x⁵) equals —
   a) 5x⁴
   b) x⁴
   c) 5x⁶
   d) x⁵/5
   **Answer: a)** Power rule: 5x⁵⁻¹ = 5x⁴.
2. d/dx (sin x) equals —
   a) −cos x
   b) cos x
   c) tan x
   d) −sin x
   **Answer: b)** Standard derivative of sin x is cos x.
3. d/dx (e²ˣ) equals —
   a) e²ˣ
   b) 2eˣ
   c) 2e²ˣ
   d) e²ˣ/2
   **Answer: c)** Chain rule multiplies by inner derivative 2.
4. d/dx (ln x) equals —
   a) x
   b) eˣ
   c) 1/x²
   d) 1/x
   **Answer: d)** Standard form.
5. The derivative of a constant 17 is —
   a) 0
   b) 17
   c) 1
   d) x
   **Answer: a)** Constants do not change.
6. d/dx (x² + 3x) equals —
   a) 2x + 3x
   b) 2x + 3
   c) x + 3
   d) 2x² + 3
   **Answer: b)** Term-by-term differentiation.
7. d/dx (x sin x) equals —
   a) cos x
   b) x cos x
   c) sin x + x cos x
   d) sin x − x cos x
   **Answer: c)** Product rule.
8. d/dx [(3x + 1)⁴] equals —
   a) 4(3x+1)³
   b) 12(3x+1)⁴
   c) 3(3x+1)³
   d) 12(3x+1)³
   **Answer: d)** 4(3x+1)³ × 3 = 12(3x+1)³.
9. If x² + y² = 25, dy/dx equals —
   a) −x/y
   b) x/y
   c) −y/x
   d) y/x
   **Answer: a)** Implicit differentiation gives 2x + 2y y′ = 0.
10. The second derivative of x⁴ is —
    a) 4x³
    b) 12x²
    c) 24x
    d) x²
    **Answer: b)** Differentiate 4x³ to get 12x².
11. Slope of the tangent to y = x² at x = 3 is —
    a) 3
    b) 9
    c) 6
    d) 2
    **Answer: c)** y′ = 2x = 6.
12. A function is increasing where —
    a) f(x) > 0
    b) f′′(x) > 0
    c) f(x) = 0
    d) f′(x) > 0
    **Answer: d)** Positive derivative means rising graph.
13. At a stationary point with f′′(a) < 0, the point is a —
    a) local maximum
    b) local minimum
    c) inflection point
    d) discontinuity
    **Answer: a)** Concave down at the top.
14. d/dx (tan x) equals —
    a) sec x
    b) sec²x
    c) −sec²x
    d) cosec²x
    **Answer: b)** Standard form.
15. d/dx (√x) equals —
    a) 2√x
    b) 1/√x
    c) 1/(2√x)
    d) √x/2
    **Answer: c)** x^½ differentiates to (1/2)x^−½.

## Short Questions

All items are *fictional practice*.

1. State the first-principle definition of f′(x). **Answer:** f′(x) = lim (h→0) [f(x+h) − f(x)]/h.
2. Differentiate y = cos 4x. **Answer:** y′ = −4 sin 4x.
3. Differentiate y = x²eˣ. **Answer:** y′ = 2x eˣ + x²eˣ = eˣ(x² + 2x).
4. If y = ln x², find y′. **Answer:** y = 2 ln x, so y′ = 2/x.
5. Find dy/dx for x = cos t, y = sin t. **Answer:** dy/dx = cos t/(−sin t) = −cot t.
6. What is the normal slope where the tangent slope is 2/3? **Answer:** −3/2.
7. When is f(x) = x² decreasing? **Answer:** f′ = 2x < 0 when x < 0.
8. Differentiate y = aˣ. **Answer:** y′ = aˣ ln a.

## Creative Questions

All items are *fictional practice*.

1. **উদ্দীপক (Stimulus):** A curve is given by y = x³ − 3x² + 2.
   - ক) Find dy/dx. **Answer:** y′ = 3x² − 6x.
   - খ) Find the stationary points. **Answer:** 3x(x − 2) = 0, so x = 0 and x = 2.
   - গ) Determine the nature of each stationary point. **Answer:** y′′ = 6x − 6; y′′(0) = −6 < 0, local maximum value y(0) = 2; y′′(2) = 6 > 0, local minimum value y(2) = 8 − 12 + 2 = −2.
   - ঘ) Find the tangent equation at x = 1 and comment on the curve there. **Answer:** y(1) = 0, y′(1) = −3, tangent: y = −3(x − 1). The negative slope shows the curve is decreasing at x = 1, consistent with falling from the maximum at x = 0 to the minimum at x = 2.
2. **উদ্দীপক (Stimulus):** A circular ripple spreads so its radius r increases at 0.5 cm/s.
   - ক) Write the area A in terms of r. **Answer:** A = πr².
   - খ) Find dA/dt in terms of r. **Answer:** dA/dt = 2πr·dr/dt = 2πr(0.5) = πr cm²/s.
   - গ) Find dA/dt when r = 10 cm. **Answer:** dA/dt = 10π ≈ 31.42 cm²/s.
   - ঘ) Explain why dA/dt grows even though dr/dt is constant. **Answer:** dA/dt = πr is proportional to r; as the circle grows, the same radial growth adds a longer ring of new area, so area grows faster and faster.
3. **উদ্দীপক (Stimulus):** A farmer has 40 m of fencing for a rectangular plot against a straight wall, so fencing is needed on three sides only. Let the side perpendicular to the wall be x metres.
   - ক) Express the side parallel to the wall in terms of x. **Answer:** 40 − 2x metres.
   - খ) Write the area A(x). **Answer:** A(x) = x(40 − 2x) = 40x − 2x².
   - গ) Find x that maximises the area. **Answer:** A′(x) = 40 − 4x = 0 gives x = 10 m; A′′ = −4 < 0, confirming a maximum.
   - ঘ) Find the maximum area and the plot dimensions. **Answer:** Parallel side = 40 − 20 = 20 m; maximum area = 10 × 20 = 200 m².
