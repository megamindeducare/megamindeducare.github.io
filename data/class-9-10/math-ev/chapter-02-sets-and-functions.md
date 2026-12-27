# Class 9-10 — Mathematics (English Version)
## Chapter 2: Sets and Functions

### Editorial Note
আসসালামু আলাইকুম। এই অধ্যায়টি Megamind-এর জন্য সম্পাদকীয়ভাবে তৈরি original পাঠ। সূত্র: NCTB 2026 inventory + EV TOC যাচাই (gurukul/archive.org/bcsjobguide-এ 17 chapters-এর নাম/ক্রম মিলেছে, ছাপা পৃষ্ঠা সরাসরি যাচাই হয়নি — unverified)। Lesson-এর নামগুলো সম্পাদকীয়, মূল বই হুবহু নয় এবং BV-এর অনুবাদ-কপি নয়; সব উদাহরণ ও সংখ্যা নিজের বানানো, কাল্পনিক practice হিসেবে চিহ্নিত। Status: qc, verified নয়।

### Chapter Introduction
Sets organise collections of objects, and functions describe how one quantity depends on another. This chapter moves from set notation and Venn diagrams to relations, functions, domain, range and graphs — language used throughout higher mathematics.

### Learning Outcomes
1. Write sets in roster and set-builder form.
2. Identify subsets, proper subsets, empty and universal sets.
3. Use Venn diagrams for union, intersection and complement.
4. Apply set operation laws and counting formulas.
5. Form Cartesian products and ordered pairs.
6. Distinguish relations from functions.
7. Find domain and range of functions.
8. Recognise and sketch common function graphs.

### Lesson 1: Sets, Elements and Notation
- **Objective:** Represent a well-defined collection as a set in roster and set-builder form.
- **Key Words:** Set — well-defined collection — সেট; Element — member of set — উপাদান; Roster form — listing elements — তালিকা রূপ; Set-builder — rule form — শর্ত রূপ; Empty set — no elements — ফাঁকা সেট।
- **Detailed Explanation:** A set must be well-defined: membership is decidable. "Vowels in English" is a set; "nice songs" is not. Roster form lists elements in braces, order irrelevant, repetition ignored: {a,e,i,o,u}. Set-builder form gives a rule: {x : x is a vowel}. Symbol ∈ means "belongs to", ∉ means "does not belong". Empty set ∅ has no elements; {0} is not empty.

| Description | Roster | Set-builder |
|---|---|---|
| Even numbers 2–8 | {2,4,6,8} | {x: x even, 2≤x≤8} |
| Factors of 6 | {1,2,3,6} | {x: x divides 6} |
| No element | ∅ | {x: x≠x} |

- **বাংলা সহায়তা:** স্পষ্টভাবে নির্ধারিত সংগ্রহই সেট। উপাদান তালিকা করে বা শর্ত দিয়ে লেখা যায়; ∅ মানে কোনো উপাদান নেই।
- > **Definition/Formula Box:** a ∈ A means a is an element of A; n(A) = number of elements of finite set A.
- **Worked Examples:**
  1. A={1,3,5,7}; 3∈A, 4∉A, n(A)=4.
  2. {x: x prime, x<10} = {2,3,5,7}.
  3. {2,2,3}={2,3}, n=2.
- **svg-spec:** Oval containing dots labelled 1,3,5,7 with label A outside; symbolic.
- **Safe Practical Task:** List subjects you study (fictional practice allowed) as a set.
- **⚠ Common Mistakes:** Writing ∅={0}; repeating elements; using vague descriptions.
- **Try Yourself:** n({a,b,c,d}) = ? **Answer:** 4.

### Lesson 2: Subsets, Universal Set and Venn Diagrams
- **Objective:** Test subset relations and represent sets with Venn diagrams.
- **Key Words:** Subset — every element in larger set — উপসেট; Proper subset — subset but not equal — প্রকৃত উপসেট; Universal set — all elements considered — সার্বিক সেট; Venn diagram — overlapping circles picture — ভেন চিত্র; Power set — set of all subsets — শক্তি সেট।
- **Detailed Explanation:** A⊆B if every element of A is in B. A⊂B (proper) if A⊆B and A≠B. Universal set U contains all elements under discussion. A set with n elements has 2ⁿ subsets. Venn diagrams show U as rectangle and sets as circles inside.

| A | B | Relation |
|---|---|---|
| {1,2} | {1,2,3} | A⊂B |
| {1,2} | {2,1} | A=B |
| ∅ | {5} | ∅⊂B |
| {1,4} | {1,2,3} | Not subset |

- **বাংলা সহায়তা:** A-এর সব উপাদান B-তে থাকলে A উপসেট। n উপাদান থাকলে উপসেট 2ⁿটি।
- > **Definition/Formula Box:** Number of subsets of n-element set = 2ⁿ; proper subsets = 2ⁿ−1.
- **Worked Examples:**
  1. Subsets of {a,b}: ∅,{a},{b},{a,b} — 4=2².
  2. Is {2,4}⊆{1,2,3,4}? Yes.
  3. Proper subsets of 3-element set: 2³−1=7.
- **svg-spec:** Rectangle U with circle B containing smaller circle A; symbolic.
- **Safe Practical Task:** Draw Venn for students liking tea/coffee with fictional practice numbers.
- **⚠ Common Mistakes:** Confusing ∈ with ⊆: 2∈{1,2} but {2}⊆{1,2}.
- **Try Yourself:** Subsets of a 5-element set? **Answer:** 32.

### Lesson 3: Union, Intersection, Complement and Difference
- **Objective:** Compute set operations and use counting formula n(A∪B).
- **Key Words:** Union — in A or B or both — সংযোগ; Intersection — in both — ছেদ; Complement — in U but not A — পূরক; Difference — in A not B — অন্তর; Disjoint — no common element — বিচ্ছিন্ন।
- **Detailed Explanation:** A∪B collects elements in either set; A∩B only common ones; A′ = elements of U not in A; A\B = elements in A but not B. Counting: n(A∪B)=n(A)+n(B)−n(A∩B), subtracting double-counted overlap.

| Operation | Symbol | For A={1,2,3}, B={3,4}, U={1..5} |
|---|---|---|
| Union | A∪B | {1,2,3,4} |
| Intersection | A∩B | {3} |
| Complement | A′ | {4,5} |
| Difference | A\B | {1,2} |

- **বাংলা সহায়তা:** সংযোগ মানে যেকোনোটিতে, ছেদ মানে দুটোতেই, পূরক মানে U-তে আছে কিন্তু A-তে নেই।
- > **Definition/Formula Box:** n(A∪B)=n(A)+n(B)−n(A∩B).
- **Worked Examples:**
  1. A={2,4,6}, B={4,6,8}: A∩B={4,6}, A∪B={2,4,6,8}.
  2. n(A)=20,n(B)=15,n(A∩B)=6 → n(A∪B)=29.
  3. U={1..10}, A=evens → A′={1,3,5,7,9}.
- **svg-spec:** Two overlapping circles, overlap shaded for intersection, whole shape shaded for union in twin panels.
- **Safe Practical Task:** Fictional practice survey: 30 like football, 20 cricket, 8 both — find either.
- **⚠ Common Mistakes:** Forgetting subtract overlap; complement without stating U.
- **Try Yourself:** A={1,2},B={2,3}: A\B? **Answer:** {1}.

### Lesson 4: Ordered Pairs, Cartesian Product and Relations
- **Objective:** Form ordered pairs and Cartesian products and describe relations.
- **Key Words:** Ordered pair — (a,b) order matters — ক্রমজোড়; Cartesian product — all ordered pairs — কার্তেসীয় গুণজ; Relation — subset of A×B — সম্পর্ক; Domain — first components — ডোমেন; Range — second components — রেঞ্জ।
- **Detailed Explanation:** (2,3)≠(3,2). A×B={(a,b):a∈A,b∈B}; n(A×B)=n(A)·n(B). A relation R from A to B is any subset of A×B. Domain is set of first components appearing; range is set of second components.

| A | B | A×B | n |
|---|---|---|---|
| {1,2} | {x,y} | (1,x),(1,y),(2,x),(2,y) | 4 |
| {a} | {1,2,3} | (a,1),(a,2),(a,3) | 3 |

- **বাংলা সহায়তা:** ক্রমজোড়ে ক্রম গুরুত্বপূর্ণ। A×B-এর যেকোনো উপসেটই সম্পর্ক।
- > **Definition/Formula Box:** A×B={(a,b): a∈A, b∈B}; n(A×B)=n(A)n(B).
- **Worked Examples:**
  1. A={1,2},B={3}: A×B={(1,3),(2,3)}.
  2. R={(1,2),(2,4),(3,6)}: domain {1,2,3}, range {2,4,6}.
  3. n(A)=4,n(B)=5 → n(A×B)=20.
- **svg-spec:** Grid of dots for A×B with axes labelled A and B; symbolic.
- **Safe Practical Task:** Pair 3 shirts with 2 trousers (fictional practice) count outfits: 6.
- **⚠ Common Mistakes:** Treating (a,b)=(b,a); domain/range swapped.
- **Try Yourself:** n(A×B) if n(A)=3,n(B)=7? **Answer:** 21.

### Lesson 5: Functions — Definition, Domain and Range
- **Objective:** Decide if a relation is a function and find domain/range.
- **Key Words:** Function — each input one output — ফাংশন; Input — domain value — ইনপুট; Output — function value — আউটপুট; Mapping — arrow diagram — ম্যাপিং; f(x) — value at x — x-এ মান।
- **Detailed Explanation:** A function f:A→B assigns each element of A exactly one element of B. Vertical line test: a graph is a function if every vertical line cuts it at most once. For f(x)=2x+1, f(3)=7. Domain restrictions: denominator ≠0, even root radicand ≥0.

| Relation | Function? | Reason |
|---|---|---|
| {(1,2),(2,3)} | Yes | One output each |
| {(1,2),(1,3)} | No | 1 has two outputs |
| y=x² | Yes | Each x one y |
| x=y² | No | x=4 gives y=±2 |

- **বাংলা সহায়তা:** প্রতিটি ইনপুটের ঠিক একটি আউটপুট থাকলেই ফাংশন।
- > **Definition/Formula Box:** f:A→B; domain = A (inputs), range = {f(x):x∈A} ⊆ B.
- **Worked Examples:**
  1. f(x)=x²−1: f(2)=3, f(−2)=3.
  2. Domain of 1/(x−3): x≠3.
  3. Domain of √(x−2): x≥2.
- **svg-spec:** Two ovals A and B with arrows from each A element to one B element; symbolic.
- **Safe Practical Task:** Make input-output table for fare = 20+10×km (fictional practice).
- **⚠ Common Mistakes:** Allowing one input two outputs; forgetting domain restrictions.
- **Try Yourself:** f(x)=3x−2, f(4)=? **Answer:** 10.

### Lesson 6: Types of Functions and Their Graphs
- **Objective:** Recognise constant, linear, quadratic and absolute value functions and sketch graphs.
- **Key Words:** Constant — same output — ধ্রুব; Linear — degree 1 — রৈখিক; Quadratic — degree 2 — দ্বিঘাত; Parabola — U-shaped graph — পরাবৃত্ত; Intercept — axis crossing — ছেদবিন্দু।
- **Detailed Explanation:** f(x)=c is horizontal line. f(x)=mx+c is straight line slope m. f(x)=x² is parabola vertex origin, range y≥0. f(x)=|x| is V-shape. Table of values helps sketch: choose x, compute f(x), plot points, join smoothly.

| Function | Type | Graph |
|---|---|---|
| f(x)=4 | Constant | Horizontal line |
| f(x)=2x−1 | Linear | Straight line |
| f(x)=x² | Quadratic | Parabola |
| f(x)=|x| | Absolute | V-shape |

- **বাংলা সহায়তা:** রৈখিক ফাংশনের গ্রাফ সরলরেখা, x²-এর গ্রাফ U-আকৃতির পরাবৃত্ত।
- > **Definition/Formula Box:** Linear: f(x)=mx+c; Quadratic: f(x)=ax²+bx+c (a≠0).
- **Worked Examples:**
  1. f(x)=x+2 table: x=0→2,1→3,2→4; line through (0,2).
  2. f(x)=x²: (−2,4),(0,0),(2,4); vertex (0,0).
  3. Range of |x|: y≥0.
- **svg-spec:** Four mini coordinate panels: horizontal, slanted line, parabola, V-shape; symbolic.
- **Safe Practical Task:** Plot f(x)=2x for x=0..4 on graph paper (fictional practice).
- **⚠ Common Mistakes:** Joining parabola points with straight segments; range of x² written all reals.
- **Try Yourself:** Type of f(x)=5x+3? **Answer:** Linear.

### Chapter Summary + Revision + Terminology + Exam Strategy
**Summary:** Sets use roster/builder forms; subsets 2ⁿ; operations via Venn; n(A∪B) formula; relations are subsets of A×B; functions give one output per input; graphs reveal type, domain, range.
**Revision:** Redraw Venn for A,B; test {(1,2),(1,3)}; sketch x² and |x|.
**Terminology:** set সেট, subset উপসেট, union সংযোগ, intersection ছেদ, function ফাংশন, domain ডোমেন.
**Exam Strategy:** State U for complements; list elements systematically; check function definition input-wise; label axes and intercepts.

### Practice Exercises
*(Fictional practice)*
1. Write primes <12 roster. **Answer:** {2,3,5,7,11}.
2. Subsets of 4-element set. **Answer:** 16.
3. A={1,2,3},B={3,4,5}: A∩B. **Answer:** {3}.
4. n(A)=18,n(B)=12,n(A∩B)=5: n(A∪B). **Answer:** 25.
5. A={a,b},B={1,2}: list A×B. **Answer:** (a,1),(a,2),(b,1),(b,2).
6. Is {(2,5),(3,5)} function? **Answer:** Yes.
7. f(x)=x²+2, f(−3). **Answer:** 11.
8. Domain of 1/(x+4). **Answer:** x≠−4.
9. Range of f(x)=x². **Answer:** y≥0.
10. U={1..6},A={2,4,6}: A′. **Answer:** {1,3,5}.

### MCQ
1. ∅ has how many elements? a) 0 b) 1 c) infinite d) undefined — **Answer: a.** Empty set.
2. Subsets of {1,2,3}: a) 6 b) 8 c) 3 d) 9 — **Answer: b.** 2³.
3. A={1,2},B={2,3}: A∪B = a) {2} b) {1,3} c) {1,2,3} d) ∅ — **Answer: c.**
4. Which is function? a) {(1,2),(1,3)} b) x=y² c) circle d) {(1,2),(2,2)} — **Answer: d.** One output each input.
5. f(x)=2x+3, f(2)= a) 7 b) 5 c) 10 d) 4 — **Answer: a.**
6. n(A×B), n(A)=2,n(B)=6: a) 8 b) 12 c) 4 d) 36 — **Answer: b.**
7. Domain of √(x): a) x<0 b) all reals c) x≥0 d) x≠0 — **Answer: c.**
8. {2} ⊆ {1,2,3} is: a) false b) ∈ only c) equal d) true — **Answer: d.**
9. Complement needs: a) universal set b) function c) graph d) ordered pair — **Answer: a.**
10. Graph of x² is: a) line b) parabola c) V d) horizontal — **Answer: b.**
11. A∩B=∅ means sets are: a) equal b) subsets c) disjoint d) universal — **Answer: c.**
12. Range of constant f(x)=7: a) all reals b) x≥0 c) ∅ d) {7} — **Answer: d.**
13. (3,5)=(5,3)? a) No b) Yes c) Sometimes d) Always — **Answer: a.** Order matters.
14. n(A)=10,n(B)=8,n(A∩B)=3: n(A∪B)= a) 21 b) 15 c) 18 d) 11 — **Answer: b.** 10+8−3.
15. Vertical line test checks: a) subset b) union c) function d) complement — **Answer: c.**
*Distribution: a=4, b=4, c=4, d=3.*

### Short Questions
1. Define set. **Answer:** Well-defined collection of objects.
2. Difference ∈ and ⊆. **Answer:** Element vs subset relation.
3. Define disjoint sets. **Answer:** A∩B=∅.
4. Define relation. **Answer:** Subset of A×B.
5. Define function. **Answer:** Each input exactly one output.
6. Domain of 1/x. **Answer:** x≠0.
7. Proper subsets of 2-element set. **Answer:** 3.
8. Range of |x|. **Answer:** y≥0.

### Creative Questions
**CQ1 (fictional practice):** In a class, 25 like mathematics, 18 like English, 10 like both.
a) n(M∩E). **Answer:** 10.
b) Only mathematics. **Answer:** 25−10=15.
c) Either subject. **Answer:** 25+18−10=33.
d) If class has 40, neither. **Answer:** 40−33=7.
**CQ2 (fictional practice):** A={1,2,3}, B={4,5}, R={(1,4),(2,5),(3,4)}.
a) n(A×B). **Answer:** 6.
b) Domain of R. **Answer:** {1,2,3}.
c) Range of R. **Answer:** {4,5}.
d) Is R a function? Justify. **Answer:** Yes, each input one output.
**CQ3 (fictional practice):** f(x)=x²−4x+3.
a) f(0). **Answer:** 3.
b) f(1). **Answer:** 0.
c) f(3). **Answer:** 9−12+3=0.
d) Type and graph shape. **Answer:** Quadratic, parabola opening upward.
