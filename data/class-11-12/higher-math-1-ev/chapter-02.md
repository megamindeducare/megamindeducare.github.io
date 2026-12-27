# Class 11-12 Higher Mathematics First Paper (English Version) — Chapter 2: Vectors

## Editorial Note

আসসালামু আলাইকুম। This chapter is original writing prepared for learning support. It is not copied from any textbook. All examples, numbers and practice items are *fictional practice* created for this chapter, so that students can learn the method safely. The main explanation is in English for English Version learners, with বাংলা সহায়তা in Key Words and বাংলা টিপস in every lesson. Every learner is treated with equal dignity, and all religions and communities are respected in the language and examples of this chapter. HSC Higher Mathematics is based on the NCTB syllabus and approved authors' books, but the specific author, edition and page numbers for this chapter are unverified here; students should follow the book and edition advised by their college teacher.

## Introduction

Many quantities need both size and direction: a displacement, a velocity or a force cannot be described by a number alone. Vectors carry both pieces of information. In this chapter we write vectors with components using i, j and k, find their magnitudes and unit vectors, add and scale them, and then use the dot product for angles and the cross product for areas. We finish with the scalar triple product, projection and the vector equation of a straight line.

## Learning Outcomes

1. Distinguish scalar and vector quantities and represent a vector by an arrow and by components.
2. Write position vectors and find the vector joining two points.
3. Calculate magnitude and unit vector in two and three dimensions.
4. Add, subtract and scalar-multiply vectors component-wise and geometrically.
5. Use the section formula for internal and external division of a line segment.
6. Apply the dot product to find angles, test perpendicularity and find projections.
7. Apply the cross product to test parallelism and find areas of parallelograms and triangles.
8. Use the scalar triple product for volume and coplanarity, and write the vector equation of a line.

## Lesson 1: Scalar, Vector and Position Vector

**Objective:** To distinguish scalars from vectors and write position vectors and joining vectors.

### Key Words
- Scalar (স্কেলার রাশি) — a quantity with magnitude only
- Vector (ভেক্টর) — a quantity with magnitude and direction
- Position vector (অবস্থান ভেক্টর) — vector from the origin to a point
- Displacement (সরণ) — change of position, a vector
- Origin (মূলবিন্দু) — the reference point O

### Explanation

Speed is a scalar; velocity is a vector because direction matters. A vector is drawn as an arrow: length shows magnitude, arrowhead shows direction. The position vector of point P is OP, written with a small letter such as p. The vector from A to B is AB = OB − OA = b − a.

| Quantity | Type | Reason |
|---|---|---|
| Mass | Scalar | Magnitude only |
| Distance | Scalar | Magnitude only |
| Displacement | Vector | Magnitude and direction |
| Velocity | Vector | Magnitude and direction |
| Force | Vector | Magnitude and direction |

> বাংলা টিপস: AB বের করতে শেষ বিন্দুর position vector থেকে শুরুরটা বিয়োগ করো: AB = b − a।

### Definition / Formula Box
> If position vectors of A and B are a and b, then AB = b − a. Equal vectors have the same magnitude and direction.

### Worked Examples
1. A has position vector a = 2i + 3j and B has b = 5i + 7j (*fictional practice*). Find AB. **Answer:** AB = b − a = (5−2)i + (7−3)j = 3i + 4j.
2. Classify: temperature, acceleration, length, weight. **Answer:** Temperature and length are scalars. Acceleration and weight (a force) are vectors.
3. If a = i − 2j + 3k and b = 4i + j − k, find BA. **Answer:** BA = a − b = (1−4)i + (−2−1)j + (3−(−1))k = −3i − 3j + 4k.

### Diagram
```svg-spec
canvas 600x320; coordinate axes with origin O; point A and point B; arrows OA and OB from origin; arrow from A to B labelled AB = b - a
```
*চিত্র: মূলবিন্দু থেকে অবস্থান ভেক্টর এবং A থেকে B-এর ভেক্টর।*

### Safe Practical Task
On graph paper, mark two invented points, draw their position vectors, and draw the joining vector; check the component subtraction matches the drawing.

### ⚠ Common Mistakes
- Writing AB = a − b; the final point comes first.
- Calling speed a vector; speed has no direction.

### Try Yourself
If a = 3i + j and b = i + 5j, find AB. **Answer:** AB = (1−3)i + (5−1)j = −2i + 4j.

## Lesson 2: Components, Magnitude and Unit Vector

**Objective:** To use i, j, k components, calculate magnitude, and find unit vectors.

### Key Words
- Component (উপাংশ) — the amount of a vector along an axis
- Unit vector (একক ভেক্টর) — a vector of magnitude 1 in a given direction
- Magnitude (মান/পরিমাণ) — the length of a vector, written |a|
- i, j, k (একক দিক ভেক্টর) — unit vectors along x, y, z axes
- Direction (দিক) — where the vector points

### Explanation

Any vector in space can be written a = a₁i + a₂j + a₃k. Its magnitude follows Pythagoras: |a| = √(a₁² + a₂² + a₃²). Dividing a vector by its own magnitude gives the unit vector in the same direction. The zero vector has magnitude 0 and no definite direction.

| Vector | Magnitude calculation | Magnitude |
|---|---|---|
| 3i + 4j | √(9 + 16) | 5 |
| i + 2j + 2k | √(1 + 4 + 4) | 3 |
| 2i + 3j + 6k | √(4 + 9 + 36) | 7 |
| 6i + 8j | √(36 + 64) | 10 |

> বাংলা টিপস: Unit vector = ভেক্টর ÷ তার magnitude; দিক একই থাকে, দৈর্ঘ্য হয় 1।

### Definition / Formula Box
> For a = a₁i + a₂j + a₃k, |a| = √(a₁² + a₂² + a₃²) and the unit vector â = a/|a| (a ≠ 0).

### Worked Examples
1. Find the magnitude of 3i + 4j (*fictional practice*). **Answer:** |a| = √(3² + 4²) = √25 = 5.
2. Find the unit vector in the direction of i + 2j + 2k. **Answer:** Magnitude = √(1 + 4 + 4) = 3, so the unit vector is (1/3)i + (2/3)j + (2/3)k.
3. A vector of magnitude 10 points in the direction of 3i + 4j. Write it. **Answer:** Unit vector is (3/5)i + (4/5)j. Multiply by 10: 6i + 8j. Check magnitude: √(36 + 64) = 10.

### Diagram
```svg-spec
canvas 600x320; right triangle with horizontal side 3, vertical side 4, hypotenuse arrow labelled 3i+4j magnitude 5; small arrow same direction labelled unit vector
```
*চিত্র: উপাংশ থেকে পিথাগোরাসের সূত্রে magnitude এবং একই দিকে unit vector।*

### Safe Practical Task
Choose invented components, compute the magnitude, and verify that your unit vector really has magnitude 1.

### ⚠ Common Mistakes
- Adding components to get magnitude instead of using Pythagoras.
- Forgetting that magnitude is never negative.

### Try Yourself
Find the magnitude of 5i + 12j. **Answer:** √(25 + 144) = √169 = 13.

## Lesson 3: Addition, Subtraction and Scalar Multiplication

**Objective:** To add, subtract and scale vectors, and interpret the results geometrically.

### Key Words
- Resultant (লব্ধি) — the single vector equal to the sum
- Triangle law (ত্রিভুজ সূত্র) — head-to-tail addition
- Parallelogram law (সামান্তরিক সূত্র) — diagonal of parallelogram as sum
- Scalar multiplication (স্কেলার গুণ) — scaling length, possibly reversing direction
- Opposite vector (বিপরীত ভেক্টর) — same magnitude, opposite direction, −a

### Explanation

Vectors add component-wise: add i-components together, j-components together, and so on. Geometrically, place the tail of the second at the head of the first; the resultant closes the triangle. Multiplying by a positive scalar stretches the vector; multiplying by a negative scalar also reverses its direction. Subtraction a − b is addition of the opposite: a + (−b).

| Operation | Components | Geometric meaning |
|---|---|---|
| a + b | (a₁+b₁, a₂+b₂, a₃+b₃) | Triangle/parallelogram diagonal |
| a − b | (a₁−b₁, a₂−b₂, a₃−b₃) | Vector from b's head to a's head |
| ka, k > 0 | (ka₁, ka₂, ka₃) | Same direction, |k| times longer |
| ka, k < 0 | (ka₁, ka₂, ka₃) | Opposite direction |

> বাংলা টিপস: যোগ মানে মাথা-লেজ জোড়া; ঋণাত্মক স্কেলার দিক উল্টে দেয়।

### Definition / Formula Box
> a + b = (a₁+b₁)i + (a₂+b₂)j + (a₃+b₃)k, and |ka| = |k| × |a|.

### Worked Examples
1. Add a = 2i + 3j and b = 4i − j (*fictional practice*). **Answer:** a + b = (2+4)i + (3−1)j = 6i + 2j.
2. Find 3a − 2b where a = i + 2j + k and b = 2i − j + 3k. **Answer:** 3a = 3i + 6j + 3k and 2b = 4i − 2j + 6k. Subtracting: (3−4)i + (6−(−2))j + (3−6)k = −i + 8j − 3k.
3. Two vectors a and b satisfy a + b = 5i + j and a − b = i + 3j. Find a and b. **Answer:** Adding: 2a = 6i + 4j, so a = 3i + 2j. Then b = (5i + j) − (3i + 2j) = 2i − j.

### Diagram
```svg-spec
canvas 640x320; arrow a from origin; arrow b starting at head of a; dashed resultant from origin to head of b labelled a+b; faint parallelogram completion
```
*চিত্র: ত্রিভুজ সূত্রে দুটি ভেক্টরের লব্ধি।*

### Safe Practical Task
Draw two invented vectors head-to-tail on graph paper and compare the drawn resultant with the component sum.

### ⚠ Common Mistakes
- Adding magnitudes instead of components: |a + b| is not |a| + |b| in general.
- Sign errors when subtracting a negative component.

### Try Yourself
If a = 4i − 2j and b = i + 5j, find a − b. **Answer:** (4−1)i + (−2−5)j = 3i − 7j.

## Lesson 4: Section Formula, Dot Product and Angle

**Objective:** To divide a segment in a ratio and use the dot product for angles and perpendicularity.

### Key Words
- Section formula (বিভাজন সূত্র) — position vector of a point dividing AB in a ratio
- Dot product (ডট গুণ/স্কেলার গুণ) — a·b = a₁b₁ + a₂b₂ + a₃b₃, a scalar
- Perpendicular (লম্ব) — at 90°, dot product zero
- Angle between vectors (ভেক্টরদ্বয়ের মধ্যবর্তী কোণ) — found from cos θ
- Internal division (অন্তঃবিভাজন) — dividing point lies between A and B

### Explanation

If P divides AB internally in the ratio m:n (AP:PB = m:n), then p = (n a + m b)/(m + n). Notice the weights swap: the part nearer B carries more of b. The dot product a·b = |a||b|cos θ connects components with the angle. If a·b = 0 for non-zero vectors, they are perpendicular.

| Idea | Formula | Use |
|---|---|---|
| Internal division m:n | p = (n a + m b)/(m+n) | Point between A and B |
| Midpoint | p = (a + b)/2 | m = n |
| Dot product | a·b = a₁b₁ + a₂b₂ + a₃b₃ | Scalar result |
| Angle | cos θ = a·b/(|a||b|) | 0° ≤ θ ≤ 180° |
| Perpendicular | a·b = 0 | Non-zero a, b |

> বাংলা টিপস: Section formula-তে ওজন উল্টো বসে — m-এর সঙ্গে b, n-এর সঙ্গে a।

### Definition / Formula Box
> p = (n a + m b)/(m + n) for AP:PB = m:n internally; a·b = |a||b|cos θ = a₁b₁ + a₂b₂ + a₃b₃.

### Worked Examples
1. A(1, 2) and B(4, 5); P divides AB internally in ratio 2:1. Find P (*fictional practice*). **Answer:** p = (1×(1,2) + 2×(4,5))/(2+1) = ((1+8)/3, (2+10)/3) = (3, 4).
2. Find a·b for a = 2i + 3j and b = 4i − j. **Answer:** a·b = 2×4 + 3×(−1) = 8 − 3 = 5.
3. Show a = i + 2j + 3k and b = 2i − j are perpendicular, or find the angle if not. **Answer:** a·b = 1×2 + 2×(−1) + 3×0 = 0, so the non-zero vectors are perpendicular; the angle is 90°.

### Diagram
```svg-spec
canvas 640x320; segment A to B with point P dividing 2 to 1; below two arrows from one origin with angle theta marked between them
```
*চিত্র: অনুপাতে বিভাজন বিন্দু এবং দুটি ভেক্টরের মধ্যবর্তী কোণ।*

### Safe Practical Task
Pick invented endpoints, find the midpoint by the section formula, and check it is equidistant in components from both ends.

### ⚠ Common Mistakes
- Writing p = (m a + n b)/(m+n); the weights are swapped.
- Treating a·b as a vector; the dot product is a scalar.

### Try Yourself
Find the midpoint of A(2, 6) and B(8, 10). **Answer:** ((2+8)/2, (6+10)/2) = (5, 8).

## Lesson 5: Cross Product, Area and Parallel Condition

**Objective:** To compute cross products, test parallelism, and find areas.

### Key Words
- Cross product (ক্রস গুণ/ভেক্টর গুণ) — a×b, a vector perpendicular to both a and b
- Parallel (সমান্তরাল) — same or opposite direction; cross product zero
- Parallelogram area (সামান্তরিকের ক্ষেত্রফল) — |a×b| for adjacent sides a, b
- Determinant form (নির্ণায়ক আকার) — expanding a×b with i, j, k row
- Right-hand rule (ডান হাতের নিয়ম) — direction of a×b

### Explanation

The cross product a×b has magnitude |a||b|sin θ and direction perpendicular to both vectors. In components it is evaluated like a determinant with i, j, k in the first row. Note a×b = −(b×a). If a×b = 0 for non-zero vectors, they are parallel. The area of a parallelogram with adjacent sides a and b is |a×b|; a triangle has half that area.

| Fact | Statement |
|---|---|
| i×j, j×k, k×i | k, i, j respectively |
| j×i, k×j, i×k | −k, −j, −i respectively |
| a×a | 0 |
| a×b = 0 (non-zero a, b) | a parallel to b |
| Parallelogram area | |a×b| |
| Triangle area | (1/2)|a×b| |

> বাংলা টিপস: Cross product-এর উত্তর ভেক্টর, dot product-এর উত্তর স্কেলার — এই পার্থক্য মনে রাখো।

### Definition / Formula Box
> a×b = (a₂b₃ − a₃b₂)i − (a₁b₃ − a₃b₁)j + (a₁b₂ − a₂b₁)k, with |a×b| = |a||b|sin θ.

### Worked Examples
1. Find a×b for a = i + 2j + 3k and b = 4i + 5j + 6k (*fictional practice*). **Answer:** i-component: 2×6 − 3×5 = −3. j-component: −(1×6 − 3×4) = −(6 − 12) = 6. k-component: 1×5 − 2×4 = −3. So a×b = −3i + 6j − 3k.
2. Find the area of the parallelogram with adjacent sides a = 2i + 3j and b = 4i − j (in the xy-plane). **Answer:** a×b = (2×(−1) − 3×4)k = (−2 − 12)k = −14k. Area = |−14k| = 14 square units.
3. Show a = 2i + 4j + 6k and b = i + 2j + 3k are parallel. **Answer:** a = 2b, so a is a scalar multiple of b; hence they are parallel and a×b = 0.

### Diagram
```svg-spec
canvas 640x340; parallelogram with sides a and b from one corner; arrow rising from corner labelled a cross b perpendicular to plane; area label |a cross b|
```
*চিত্র: সামান্তরিকের ক্ষেত্রফল |a×b| এবং লম্ব দিকে cross product।*

### Safe Practical Task
Invent two plane vectors, compute the parallelogram area with the cross product, and compare with base × height from a sketch.

### ⚠ Common Mistakes
- Forgetting the minus sign on the j-component in the determinant expansion.
- Assuming a×b = b×a; in fact they are negatives.

### Try Yourself
Compute (2i) × (3j). **Answer:** 6(i×j) = 6k.

## Lesson 6: Triple Product, Projection and Vector Equation of a Line

**Objective:** To use the scalar triple product, find projections, and write a line's vector equation.

### Key Words
- Scalar triple product (স্কেলার ত্রিগুণ) — a·(b×c), a scalar
- Coplanar (সমতলীয়) — lying in one plane; triple product zero
- Projection (অভিক্ষেপ) — component of one vector along another
- Direction vector (দিক ভেক্টর) — vector parallel to a line
- Parameter (প্যারামিটার) — a scalar t that moves along the line

### Explanation

The scalar triple product a·(b×c) equals the signed volume of the parallelepiped with edges a, b, c. If it is zero, the three vectors are coplanar. The projection of a onto b is the scalar (a·b)/|b|, and the vector projection is ((a·b)/|b|²)b. A line through point with position vector a and direction d has equation r = a + t d, where t is any real number.

| Idea | Formula | Meaning |
|---|---|---|
| Triple product | a·(b×c) | Signed volume |
| Coplanar test | a·(b×c) = 0 | Same plane |
| Scalar projection of a on b | (a·b)/|b| | Length along b |
| Vector projection | ((a·b)/|b|²)b | Vector along b |
| Line equation | r = a + t d | t real parameter |

> বাংলা টিপস: Triple product শূন্য মানেই তিনটি ভেক্টর একই সমতলে — আয়তন শূন্য।

### Definition / Formula Box
> Volume = |a·(b×c)|; coplanar ⇔ a·(b×c) = 0; projection of a on b is (a·b)/|b|; line: r = a + t d.

### Worked Examples
1. Find a·(b×c) for a = i, b = j, c = k (*fictional practice*). **Answer:** b×c = j×k = i. Then a·(b×c) = i·i = 1. The volume is 1 cubic unit.
2. Find the scalar projection of a = 3i + 4j onto b = i. **Answer:** a·b = 3 and |b| = 1, so the projection is 3/1 = 3.
3. Write the vector equation of the line through A(1, 2, 3) with direction d = 2i − j + 4k, and give one other point on it. **Answer:** r = (i + 2j + 3k) + t(2i − j + 4k). With t = 1, r = 3i + j + 7k, so (3, 1, 7) is another point on the line.

### Diagram
```svg-spec
canvas 640x340; parallelepiped with edges a b c from one corner; beside it a straight line with point A, direction arrow d and moving point r = a + t d
```
*চিত্র: সমান্তরাল ষড়ভুজের আয়তন এবং সরলরেখার ভেক্টর সমীকরণ।*

### Safe Practical Task
Invent a point and direction, write r = a + t d, and list the points for t = 0, 1, 2 to see the equal steps.

### ⚠ Common Mistakes
- Computing a×(b·c), which is meaningless because b·c is a scalar.
- Forgetting the parameter t in the line equation; without it, it is just one point.

### Try Yourself
Are i + j, j + k and i − k coplanar? Test with the triple product. **Answer:** (j + k)×(i − k) = j×i − j×k + k×i − k×k = −k − i + j − 0 = −i + j − k. Then (i + j)·(−i + j − k) = −1 + 1 + 0 = 0, so yes, they are coplanar.

## Summary

Scalars have magnitude only; vectors have magnitude and direction. Position vectors give AB = b − a. Components with i, j, k make magnitude, addition, subtraction and scaling straightforward. The section formula divides a segment in a ratio. The dot product yields a scalar used for angles, perpendicularity and projection. The cross product yields a perpendicular vector used for parallelism and area. The scalar triple product gives volume and the coplanarity test, and r = a + t d describes a straight line.

## Revision

- AB = b − a: final position vector minus initial.
- |a| = √(a₁² + a₂² + a₃²); unit vector = a/|a|.
- Add and scale component-wise; negative scalar reverses direction.
- Section formula weights swap: p = (n a + m b)/(m + n).
- a·b = |a||b|cos θ; a·b = 0 means perpendicular (non-zero vectors).
- a×b is perpendicular to both; |a×b| is parallelogram area.
- a×b = 0 means parallel (non-zero vectors); a·(b×c) = 0 means coplanar.
- Line: r = a + t d, t real.

## Key Terms

- Scalar, vector, position vector, displacement, origin
- Component, magnitude, unit vector, i, j, k
- Resultant, triangle law, parallelogram law, opposite vector
- Section formula, internal division, midpoint
- Dot product, perpendicular, angle, projection
- Cross product, parallel, area, scalar triple product, coplanar
- Direction vector, parameter, vector equation of a line

## Exam Tips

- Write vectors in component form before calculating; it prevents direction errors.
- State which test you are using: dot for perpendicular, cross for parallel.
- Keep i, j, k aligned in columns during cross product expansion.
- For angles, check cos θ lies between −1 and 1; outside means an arithmetic error.
- In line equations, clearly separate the fixed point a from the direction d.

## Practice

1. If a = 2i − j and b = i + 4j, find a + b (*fictional practice*). **Answer:** 3i + 3j.
2. Find the magnitude of 6i + 8j. **Answer:** √(36 + 64) = 10.
3. Find the unit vector in the direction of 5i + 12j. **Answer:** Magnitude 13, so (5/13)i + (12/13)j.
4. A(0, 0) and B(6, 9); find the midpoint. **Answer:** (3, 4.5), i.e. (3, 9/2).
5. Compute a·b for a = i + 2j + 2k and b = 3i − j + k. **Answer:** 3 − 2 + 2 = 3.
6. Are a = 2i + j and b = i − 2j perpendicular? **Answer:** a·b = 2 − 2 = 0, so yes.
7. Compute i × k. **Answer:** i×k = −j.
8. Find the triangle area with adjacent sides a = 3i and b = 4j. **Answer:** |a×b| = |12k| = 12; triangle area = 6 square units.
9. Find the scalar projection of a = 2i + 2j onto b = j. **Answer:** (a·b)/|b| = 2/1 = 2.
10. Write the line through (0, 1, 0) with direction i + k in vector form. **Answer:** r = j + t(i + k), t real.

## MCQ

1. Which quantity is a vector?
a) Velocity
b) Speed
c) Mass
d) Temperature
**Answer: a)** Velocity has magnitude and direction.

2. If a = i + 2j and b = 3i + j, then AB where a, b are position vectors of A, B is:
a) 4i + 3j
b) 2i − j
c) −2i + j
d) 2i + j
**Answer: b)** AB = b − a = (3−1)i + (1−2)j = 2i − j.

3. The magnitude of 6i + 8j is:
a) 14
b) 48
c) 10
d) 100
**Answer: c)** √(36 + 64) = √100 = 10.

4. A unit vector has magnitude:
a) 0
b) 10
c) Depends on direction
d) 1
**Answer: d)** By definition a unit vector has magnitude 1.

5. The unit vector in the direction of 3i + 4j is:
a) (3/5)i + (4/5)j
b) 3i + 4j
c) (3/7)i + (4/7)j
d) (4/5)i + (3/5)j
**Answer: a)** Divide by magnitude 5.

6. If a = 2i + j and b = i − 3j, then a − b is:
a) 3i − 2j
b) i + 4j
c) i − 4j
d) 3i + 4j
**Answer: b)** (2−1)i + (1−(−3))j = i + 4j.

7. Multiplying a vector by −2 will:
a) Keep direction, halve length
b) Keep length, reverse direction
c) Reverse direction, double length
d) Make it a scalar
**Answer: c)** |−2| = 2 doubles length; the negative sign reverses direction.

8. The midpoint of A(2, 4) and B(6, 10) is:
a) (8, 14)
b) (2, 3)
c) (4, 6)
d) (4, 7)
**Answer: d)** ((2+6)/2, (4+10)/2) = (4, 7).

9. For non-zero vectors, a·b = 0 means they are:
a) Perpendicular
b) Parallel
c) Equal
d) Opposite
**Answer: a)** cos 90° = 0, so a·b = |a||b|cos θ = 0.

10. The dot product a·b is:
a) A vector
b) A scalar
c) Always positive
d) Always zero
**Answer: b)** The dot product gives a single number, a scalar.

11. i × j equals:
a) i
b) j
c) k
d) 0
**Answer: c)** By the right-hand rule, i×j = k.

12. For non-zero vectors, a×b = 0 means they are:
a) Perpendicular
b) Equal in magnitude
c) Unit vectors
d) Parallel
**Answer: d)** sin θ = 0 gives θ = 0° or 180°, so they are parallel.

13. The area of a parallelogram with adjacent sides a and b is:
a) |a×b|
b) a·b
c) |a| + |b|
d) (1/2)|a×b|
**Answer: a)** Parallelogram area is |a×b|; half of it is the triangle area.

14. Three vectors are coplanar if:
a) a·b = 0
b) a·(b×c) = 0
c) a×b = c
d) |a| = |b| = |c|
**Answer: b)** Zero triple product means zero volume, so they lie in one plane.

15. In r = a + t d, the vector d is:
a) A point on the line
b) The position vector of origin
c) A direction vector of the line
d) A scalar parameter
**Answer: c)** d gives the line's direction; t is the parameter.

## Short Questions

1. Distinguish between speed and velocity. **Answer:** Speed is a scalar (magnitude only); velocity is a vector (magnitude and direction).
2. If position vectors of P and Q are p and q, write PQ and QP. **Answer:** PQ = q − p and QP = p − q = −PQ.
3. Find the magnitude of 2i + 3j + 6k. **Answer:** √(4 + 9 + 36) = √49 = 7.
4. When is |a + b| equal to |a| + |b|? **Answer:** When a and b point in exactly the same direction (or one is zero).
5. State the section formula for internal division AP:PB = m:n. **Answer:** p = (n a + m b)/(m + n), where a and b are position vectors of A and B.
6. Compute (i + j)·(i − j). **Answer:** 1×1 + 1×(−1) = 0, so the vectors are perpendicular.
7. Why is a×a = 0? **Answer:** The angle between a and itself is 0°, and |a×a| = |a||a|sin 0° = 0.
8. What does the scalar triple product measure? **Answer:** The signed volume of the parallelepiped with edges a, b and c; its absolute value is the volume.

## Creative Questions

1. উদ্দীপক (Stimulus): A *fictional practice* drone moves from A(1, 2) to B(4, 6) in a plane, coordinates in metres.
ক) Write the position vectors of A and B. **Answer:** a = i + 2j and b = 4i + 6j.
খ) Find the displacement AB and its magnitude. **Answer:** AB = b − a = 3i + 4j; |AB| = √(9 + 16) = 5 metres.
গ) Find the unit vector in the direction of travel. **Answer:** AB/|AB| = (3/5)i + (4/5)j.
ঘ) If the drone continues the same displacement once more from B, where does it reach? Explain using vectors. **Answer:** New position = b + AB = (4i + 6j) + (3i + 4j) = 7i + 10j, i.e. the point (7, 10). Adding the same displacement vector repeats the same change in position.

2. উদ্দীপক (Stimulus): Two *fictional practice* forces are represented by a = 2i + 3j and b = 4i − j.
ক) Find a + b. **Answer:** a + b = 6i + 2j.
খ) Compute a·b. **Answer:** a·b = 2×4 + 3×(−1) = 5.
গ) Find the angle between a and b. **Answer:** |a| = √13 and |b| = √17. cos θ = 5/(√13√17) = 5/√221 ≈ 0.336, so θ ≈ 70.4°.
ঘ) Find the area of the parallelogram with adjacent sides a and b, and comment on the method. **Answer:** a×b = (2×(−1) − 3×4)k = −14k, so area = 14 square units. The cross product magnitude |a||b|sin θ gives the parallelogram area directly, without first finding the height.

3. উদ্দীপক (Stimulus): Consider *fictional practice* vectors a = i + j, b = j + k and c = k + i.
ক) Compute b × c. **Answer:** b×c = (j + k)×(k + i) = j×k + j×i + k×k + k×i = i − k + 0 + j = i + j − k.
খ) Find the scalar triple product a·(b×c). **Answer:** (i + j)·(i + j − k) = 1 + 1 + 0 = 2.
গ) Are a, b, c coplanar? Justify. **Answer:** No. The triple product is 2 ≠ 0, so the volume is non-zero and the vectors are not coplanar.
ঘ) A line passes through the point with position vector a and has direction b. Write its equation and find the point at t = 2. **Answer:** r = (i + j) + t(j + k). At t = 2: r = i + j + 2j + 2k = i + 3j + 2k, the point (1, 3, 2).
