# Class 11-12 Higher Mathematics First Paper (English Version) — Chapter 5: Permutations and Combinations

## Editorial Note

আসসালামু আলাইকুম। This chapter is original writing prepared for Megamind learners. It is not copied or translated from any textbook. All examples, numbers and practice situations are invented for learning and are marked as *fictional practice* where they describe a situation. English is the main language of explanation, with বাংলা সহায়তা in every lesson through Bangla tips and Bangla meanings of key words, so that English Version students can connect each term with its familiar meaning. Every learner has equal dignity, and all religions and communities are treated with respect in the examples. This chapter follows the general NCTB syllabus area for Higher Mathematics First Paper, which is taught from approved-author textbooks; the specific author, edition and page numbers are unverified here, so no author, edition or page claim is made.

## Introduction

How many different passwords, teams, seating plans or words can be formed? Counting such possibilities one by one is slow and error-prone. Permutations count arrangements where order matters, while combinations count selections where order does not matter. This chapter builds the counting principle, factorial, $^nP_r$, $^nC_r$, repetition, identical objects, circular arrangements, restrictions, committees and geometric counting, always asking first: does order matter?

## Learning Outcomes

1. Apply the fundamental counting principle to multi-stage choices.
2. Evaluate factorials and simplify factorial expressions.
3. Use $^nP_r$ for arrangements without repetition.
4. Count arrangements with repetition and with identical objects.
5. Count circular permutations and arrangements with together/apart restrictions.
6. Use $^nC_r$ for selections and prove or use its basic properties.
7. Solve committee and selection problems with conditions.
8. Count lines, triangles, diagonals and words formed from letters.

## Lesson 1: Fundamental Counting Principle and Factorial

**Objective:** To multiply choices across stages and use factorial notation correctly.

### Key Words

- Counting principle (গণনা নীতি) — multiply the numbers of choices at successive stages
- Stage (ধাপ) — one step of a choice process
- Factorial (ফ্যাক্টোরিয়াল) — product of integers from $n$ down to $1$
- Arrangement (বিন্যাস) — an ordering of objects
- Distinct (ভিন্ন) — all different from one another

### Explanation

If a first choice can be made in $m$ ways and, for each of those, a second choice can be made in $n$ ways, the two choices together can be made in $m \times n$ ways. This extends to any number of stages. The product $n(n-1)(n-2)\cdots 3\cdot2\cdot1$ is written $n!$ and counts arrangements of $n$ distinct objects in a row. By definition $0! = 1$.

| Expression | Expansion | Value |
|---|---|---|
| $3!$ | $3\times2\times1$ | $6$ |
| $4!$ | $4\times3\times2\times1$ | $24$ |
| $5!$ | $5\times4\times3\times2\times1$ | $120$ |
| $6!/4!$ | $6\times5$ | $30$ |

> বাংলা টিপস: ধাপে ধাপে পছন্দ থাকলে যোগ নয়, গুণ করো; আর $n!$ মানে $n$ থেকে $1$ পর্যন্ত সব সংখ্যার গুণফল।

### Definition / Formula Box

> **Fundamental counting principle:** choices in stages multiply: total $= m \times n \times \cdots$
>
> **Factorial:** $n! = n(n-1)(n-2)\cdots 1$ for $n\ge1$, and $0! = 1$.

### Worked Examples

1. *Fictional practice:* A snack stall offers 4 breads and 3 fillings. How many bread–filling pairs are possible?
   **Answer:** Stages multiply: $4 \times 3 = 12$ pairs.
2. Evaluate $7!/5!$.
   **Answer:** $7!/5! = 7 \times 6 = 42$, because $5!$ cancels.
3. In how many ways can 5 distinct books stand in a row?
   **Answer:** $5! = 5\times4\times3\times2\times1 = 120$ ways.

### Diagram

```svg-spec
Canvas 640x300. Draw a branching tree: root dot left, 3 branches to dots labelled A1 A2 A3, each splitting into 2 branches labelled B1 B2. Title "3 x 2 = 6 outcomes". Symbolic diagram only, no faces.
```

*চিত্র: গাছ-চিত্রে প্রথম ধাপের ৩টি ও দ্বিতীয় ধাপের ২টি পছন্দ গুণ হয়ে মোট ৬টি ফল দেয়।*

### Safe Practical Task

Take 3 different pens and 2 different notebooks on your desk. List every pen–notebook pair in a table, then check that the count equals $3\times2=6$. Keep the task on paper; no purchase is needed.

### ⚠ Common Mistakes

- Adding stage choices instead of multiplying them.
- Writing $0! = 0$; it is defined as $1$.
- Cancelling $7!/5!$ as $7/5$ instead of expanding the top factors.

### Try Yourself

Evaluate $6!/3!$. **Answer:** $6\times5\times4 = 120$.

## Lesson 2: Permutations $^nP_r$ and Restrictions

**Objective:** To count ordered arrangements of $r$ objects from $n$, including together/apart conditions.

### Key Words

- Permutation (বিন্যাস) — ordered arrangement of objects
- Restriction (শর্ত) — a condition limiting the arrangements
- Together (একসাথে) — specified objects stay adjacent as a block
- Apart (আলাদা) — specified objects are not adjacent
- Adjacent (পাশাপাশি) — next to each other with nothing between

### Explanation

The number of ways to arrange $r$ distinct objects chosen from $n$ distinct objects, in order and without repetition, is $^nP_r = n(n-1)\cdots(n-r+1) = \frac{n!}{(n-r)!}$. For a "together" condition, tie the specified objects into one block, arrange the blocks, then arrange inside the block. For "apart", subtract the together count from the total.

| Situation | Method | Example value |
|---|---|---|
| Arrange $r$ from $n$ | $^nP_r$ | $^7P_3 = 210$ |
| Two specific together among 5 | block: $4! \times 2!$ | $48$ |
| Two specific apart among 6 | total $-$ together: $6! - 5!\times2!$ | $480$ |

> বাংলা টিপস: ক্রম গুরুত্বপূর্ণ হলে permutation; "একসাথে" দেখলে ব্লক বানাও, "আলাদা" দেখলে মোট থেকে একসাথে বাদ দাও।

### Definition / Formula Box

> $^nP_r = \dfrac{n!}{(n-r)!}$, where $0 \le r \le n$. In particular $^nP_n = n!$ and $^nP_0 = 1$.

### Worked Examples

1. Evaluate $^7P_3$.
   **Answer:** $7\times6\times5 = 210$.
2. *Fictional practice:* Five students sit in a row; two named friends must sit together. Count the seatings.
   **Answer:** Treat the pair as one block: $4$ units arrange in $4! = 24$ ways; inside the block $2! = 2$ ways. Total $24\times2 = 48$.
3. *Fictional practice:* Six distinct flags hang in a row; two named flags must not be adjacent. Count the arrangements.
   **Answer:** Total $6! = 720$. Together: $5!\times2! = 240$. Apart: $720-240 = 480$.

### Diagram

```svg-spec
Canvas 640x300. Draw 5 seat boxes in a row; draw a rounded rectangle around seats 2-3 labelled "block (2! inside)", caption "4 units: block + 3 singles". Symbolic boxes only, no people.
```

*চিত্র: একসাথে থাকা দুজনকে একটি ব্লক ধরলে মোট একক কমে যায়, তারপর ব্লকের ভিতরের বিন্যাস গুণ হয়।*

### Safe Practical Task

Write the letters A, B, C, D on four slips of paper. List all arrangements where A and B are together and verify the count $3!\times2! = 12$ out of $24$.

### ⚠ Common Mistakes

- Forgetting to multiply by the internal arrangements of a block.
- Using $^nP_r$ when order does not matter.
- For "apart", subtracting from the wrong total.

### Try Yourself

Evaluate $^8P_2$. **Answer:** $8\times7 = 56$.

## Lesson 3: Permutations with Repetition and Identical Objects

**Objective:** To count arrangements when repetition is allowed or some objects are identical.

### Key Words

- Repetition (পুনরাবৃত্তি) — using the same object or symbol more than once
- Identical (অভিন্ন) — objects that cannot be distinguished
- Code (সংকেত) — an ordered string of symbols
- Divide out (ভাগ করে বাদ দেওয়া) — removing overcounting by division
- Symbol (চিহ্ন) — a letter, digit or mark used in a code

### Explanation

If each of $r$ positions can be filled in $n$ ways independently, repetition allowed, there are $n^r$ codes. If among $n$ objects there are $p$ identical of one kind, $q$ of another, and so on, the distinct arrangements number $\frac{n!}{p!\,q!\cdots}$, because swapping identical objects does not create a new arrangement.

| Situation | Formula | Example |
|---|---|---|
| Code, repetition allowed | $n^r$ | $5^2 = 25$ |
| Identical objects | $n!/(p!q!\cdots)$ | $6!/(2!2!) = 180$ |
| Word BALLOON | $7!/(2!2!)$ | $1260$ |

> বাংলা টিপস: পুনরাবৃত্তি চললে ঘাত $n^r$; অভিন্ন জিনিস থাকলে তাদের ফ্যাক্টোরিয়াল দিয়ে ভাগ দাও।

### Definition / Formula Box

> **Repetition:** $n$ choices for each of $r$ places $\Rightarrow n^r$ arrangements.
>
> **Identical objects:** $\dfrac{n!}{p!\,q!\,r!\cdots}$ distinct arrangements.

### Worked Examples

1. *Fictional practice:* A 4-digit code uses digits 1–9 with repetition allowed. How many codes?
   **Answer:** $9^4 = 6561$ codes.
2. *Fictional practice:* The same code without repeating a digit. How many codes?
   **Answer:** $^9P_4 = 9\times8\times7\times6 = 3024$ codes.
3. How many distinct arrangements are there of the letters of BALLOON?
   **Answer:** 7 letters with L twice, O twice, and B, A, N once each: $\frac{7!}{2!\,2!} = \frac{5040}{4} = 1260$ distinct arrangements.

### Diagram

```svg-spec
Canvas 640x300. Draw 7 letter tiles B A L L O O N; bracket the two L tiles and two O tiles, label "identical pairs: divide by 2! x 2!". Tiles only, no faces.
```

*চিত্র: অভিন্ন অক্ষর অদলবদল করলে নতুন শব্দ হয় না, তাই তাদের ফ্যাক্টোরিয়াল দিয়ে ভাগ দিতে হয়।*

### Safe Practical Task

Write the letters of the word LEVEL on slips. Predict the count $\frac{5!}{2!2!} = 30$, then try listing a few arrangements to see why identical L's and E's do not create new words.

### ⚠ Common Mistakes

- Dividing by factorials of letters that appear only once (harmless but confusing) or missing a repeated letter.
- Using $n^r$ when repetition is forbidden.
- Counting identical swaps as new arrangements.

### Try Yourself

How many distinct arrangements of the letters of LEVEL? **Answer:** $\frac{5!}{2!2!} = 30$.

## Lesson 4: Circular Permutations and Word Formation

**Objective:** To count arrangements around a circle and words formed under letter conditions.

### Key Words

- Circular permutation (বৃত্তাকার বিন্যাস) — arrangement around a circle where rotations are the same
- Rotation (ঘূর্ণন) — turning the whole arrangement
- Necklace (মালা) — circular arrangement where flipping may also match
- Vowel (স্বরবর্ণ) — a, e, i, o, u in English
- Consonant (ব্যঞ্জনবর্ণ) — a letter that is not a vowel

### Explanation

Around a round table, rotating everyone by one seat does not create a new seating, so $n$ distinct people sit in $(n-1)!$ ways: fix one person's seat and arrange the rest. For a necklace or garland that can also be flipped over, divide further by $2$: $\frac{(n-1)!}{2}$. Word problems combine these ideas with blocks (vowels together) or gaps (vowels apart).

| Situation | Formula | Example |
|---|---|---|
| $n$ people round a table | $(n-1)!$ | $6$ people: $5! = 120$ |
| Necklace of $n$ distinct beads | $(n-1)!/2$ | $6$ beads: $60$ |
| Vowels together in a word | block method | see Example 3 |

> বাংলা টিপস: গোল টেবিলে একজনকে স্থির ধরো, তাই $(n-1)!$; মালা উল্টানোও একই হলে আরও $2$ দিয়ে ভাগ।

### Definition / Formula Box

> **Circular:** $(n-1)!$ arrangements of $n$ distinct objects around a circle.
>
> **Necklace/garland:** $\dfrac{(n-1)!}{2}$ when flipping gives the same arrangement.

### Worked Examples

1. *Fictional practice:* Six friends sit around a round table. How many seatings?
   **Answer:** $(6-1)! = 5! = 120$ seatings.
2. *Fictional practice:* A necklace uses 6 distinct beads. How many necklaces?
   **Answer:** $\frac{(6-1)!}{2} = \frac{120}{2} = 60$.
3. How many arrangements of the letters of the word PENCIL keep the vowels E and I together?
   **Answer:** Treat EI as one block: units are P, N, C, L and the block, $5$ units arranging in $5! = 120$ ways; inside the block $2! = 2$. Total $120\times2 = 240$.

### Diagram

```svg-spec
Canvas 640x340. Draw a circle with 6 equally spaced seat dots labelled 1-6, one dot highlighted "fixed", curved arrow showing rotation. Symbolic seats only, no people or faces.
```

*চিত্র: বৃত্তে একজনকে স্থির ধরলে ঘূর্ণনের পুনরাবৃত্তি বাদ যায় এবং বাকিদের বিন্যাসই গণনা হয়।*

### Safe Practical Task

Place 4 different bottle caps in a circle on a table. Rotate the whole circle and observe the relative order is unchanged; verify the count $(4-1)! = 6$ by listing orders clockwise from a fixed cap.

### ⚠ Common Mistakes

- Using $n!$ for a round table instead of $(n-1)!$.
- Dividing by $2$ for a table seating where flipping is impossible.
- Forgetting the internal arrangements of a vowel block.

### Try Yourself

In how many ways can 7 distinct people sit around a round table? **Answer:** $(7-1)! = 6! = 720$.

## Lesson 5: Combinations $^nC_r$ and Conditions

**Objective:** To count selections where order does not matter, including at-least conditions.

### Key Words

- Combination (সমাবেশ) — selection where order does not matter
- Selection (নির্বাচন) — choosing a subset of objects
- Subset (উপসেট) — a set formed from some elements of a larger set
- At least (কমপক্ষে) — that number or more
- Complement (পরিপূরক) — the opposite case used for subtraction

### Explanation

Choosing $r$ objects from $n$ distinct objects, order irrelevant, can be done in $^nC_r = \frac{n!}{r!(n-r)!}$ ways. Note $^nC_r = {}^nC_{n-r}$, $^nC_0 = {}^nC_n = 1$, and $^nP_r = {}^nC_r \times r!$. "At least one" problems are usually easiest by complement: total selections minus selections with none.

| Expression | Value | Note |
|---|---|---|
| $^8C_3$ | $56$ | $\frac{8\cdot7\cdot6}{3\cdot2\cdot1}$ |
| $^{10}C_4$ | $210$ | equals $^{10}C_6$ |
| $^nC_0$ | $1$ | choose nothing |
| $^nC_1$ | $n$ | choose any single one |

> বাংলা টিপস: ক্রম না লাগলে combination; "কমপক্ষে একজন" দেখলে মোট থেকে "কেউ নয়" বাদ দাও।

### Definition / Formula Box

> $^nC_r = \dfrac{n!}{r!(n-r)!}$, and $^nC_r = {}^nC_{n-r}$.

### Worked Examples

1. Evaluate $^8C_3$.
   **Answer:** $\frac{8\times7\times6}{3\times2\times1} = \frac{336}{6} = 56$.
2. *Fictional practice:* From 10 students, choose a team of 4. How many teams?
   **Answer:** $^{10}C_4 = \frac{10\times9\times8\times7}{4\times3\times2\times1} = 210$ teams.
3. *Fictional practice:* From 4 men and 3 women, choose a committee of 3 with at least one woman.
   **Answer:** Total $^7C_3 = 35$; all-men committees $^4C_3 = 4$. Required: $35 - 4 = 31$.

### Diagram

```svg-spec
Canvas 640x300. Draw 7 dots in a row, circle 3 of them with a loop labelled "chosen team - order inside does not matter". Dots only, no faces.
```

*চিত্র: দল বাছাইয়ে কে আগে বা পরে বাছা হলো তা গুরুত্বপূর্ণ নয়, তাই combination ব্যবহার হয়।*

### Safe Practical Task

From 5 different fruits drawn on paper, list all 2-fruit selections and confirm there are $^5C_2 = 10$, noting each pair appears once only.

### ⚠ Common Mistakes

- Using permutation for a team or committee.
- Forgetting the complement case in "at least one" problems.
- Cancelling factorials incorrectly in $^nC_r$.

### Try Yourself

Evaluate $^9C_2$. **Answer:** $\frac{9\times8}{2} = 36$.

## Lesson 6: Applications — Committees, Geometry Counting and Words

**Objective:** To apply permutations and combinations to committees, points, lines, triangles and word formation.

### Key Words

- Committee (কমিটি) — a selected group with a stated composition
- Collinear (সমরেখ) — points lying on the same straight line
- Diagonal (কর্ণ) — segment joining non-adjacent vertices
- Handshake (করমর্দন) — a pairing of two people
- Vertex (শীর্ষবিন্দু) — a corner point of a polygon

### Explanation

A committee with a fixed composition multiplies combinations from each group. Geometry counting is selection in disguise: a line is chosen by 2 points, a triangle by 3 non-collinear points, and diagonals are all vertex pairs minus the sides. Handshakes between every pair of people are also pairs.

| Counting task | Formula | Example |
|---|---|---|
| Lines from 8 points, no 3 collinear | $^8C_2$ | $28$ |
| Triangles from 9 points, no 3 collinear | $^9C_3$ | $84$ |
| Diagonals of an octagon | $^8C_2 - 8$ | $20$ |
| Handshakes among 12 people | $^{12}C_2$ | $66$ |

> বাংলা টিপস: রেখা মানে ২টি বিন্দু বাছাই, ত্রিভুজ মানে ৩টি বিন্দু বাছাই — জ্যামিতির গণনাও আসলে combination।

### Definition / Formula Box

> Lines from $n$ points (no 3 collinear): $^nC_2$. Triangles: $^nC_3$. Diagonals of an $n$-gon: $\dfrac{n(n-3)}{2}$.

### Worked Examples

1. *Fictional practice:* A committee of 2 men and 2 women is chosen from 5 men and 3 women. How many committees?
   **Answer:** $^5C_2 \times {}^3C_2 = 10 \times 3 = 30$ committees.
2. How many diagonals does a regular octagon have?
   **Answer:** $\frac{8(8-3)}{2} = \frac{40}{2} = 20$ diagonals.
3. *Fictional practice:* At a meeting, every pair among 12 people shakes hands once. How many handshakes?
   **Answer:** $^{12}C_2 = \frac{12\times11}{2} = 66$ handshakes.

### Diagram

```svg-spec
Canvas 640x340. Draw a regular octagon with vertices as dots; draw 3 sample diagonals from one vertex in a contrasting colour, label "diagonals from one vertex: n-3 = 5". Geometric figure only.
```

*চিত্র: অষ্টভুজের একটি শীর্ষ থেকে $8-3=5$টি কর্ণ টানা যায়; সব শীর্ষ মিলিয়ে দ্বিগুণ গণনা বাদ দিতে হয়।*

### Safe Practical Task

Draw a hexagon on paper, draw all its diagonals, and count them. Check against $\frac{6(6-3)}{2} = 9$.

### ⚠ Common Mistakes

- Adding group combinations instead of multiplying them for a fixed-composition committee.
- Counting sides as diagonals.
- Ignoring collinear points, which reduce the number of triangles.

### Try Yourself

How many triangles are formed by 7 points, no three collinear? **Answer:** $^7C_3 = 35$.

## Summary

Order matters in permutations ($^nP_r$) and not in combinations ($^nC_r$). Stages multiply; factorials count row arrangements; repetition gives $n^r$; identical objects require division by their factorials; circles give $(n-1)!$; blocks handle "together", complements handle "apart" and "at least one"; committees multiply group selections; lines, triangles, diagonals and handshakes are pair or triple selections.

## Revision

- Ask first: does order matter? Yes — permutation; no — combination.
- Recall $n!$, $0! = 1$, $^nP_r = \frac{n!}{(n-r)!}$, $^nC_r = \frac{n!}{r!(n-r)!}$.
- Together: block then internal arrangements. Apart/at least: total minus opposite.
- Identical objects: divide by each repeated count's factorial.
- Circle: $(n-1)!$; necklace: $(n-1)!/2$.
- Geometry: lines $^nC_2$, triangles $^nC_3$, diagonals $\frac{n(n-3)}{2}$.

## Key Terms

- Factorial, permutation, combination, repetition, identical objects, circular permutation, block method, complement method, committee, collinear, diagonal.

## Exam Tips

- Write one line stating why order does or does not matter before calculating.
- Expand factorials only as far as needed and cancel early.
- For condition problems, name the method (block, gap, complement) in your working.
- Check that a count is a positive whole number and smaller than the unrestricted total when a restriction is added.

## Practice

*All situations below are fictional practice.*

1. Evaluate $6!$. **Answer:** $720$.
2. Evaluate $^9P_3$. **Answer:** $9\times8\times7 = 504$.
3. Evaluate $^{11}C_2$. **Answer:** $\frac{11\times10}{2} = 55$.
4. A menu has 5 mains and 4 drinks; how many main–drink pairs? **Answer:** $5\times4 = 20$.
5. Arrange the letters of LEVEL. **Answer:** $\frac{5!}{2!2!} = 30$.
6. Eight people sit around a round table; how many seatings? **Answer:** $7! = 5040$.
7. Choose 3 students from 9. **Answer:** $^9C_3 = 84$.
8. Diagonals of a decagon (10 sides)? **Answer:** $\frac{10\times7}{2} = 35$.
9. A 3-letter code from 6 letters, repetition allowed. **Answer:** $6^3 = 216$.
10. From 6 men and 4 women choose 2 men and 1 woman. **Answer:** $^6C_2 \times {}^4C_1 = 15\times4 = 60$.

## MCQ

1. The value of $5!$ is —
   a) $120$
   b) $60$
   c) $25$
   d) $720$
   **Answer: a)** $5\times4\times3\times2\times1 = 120$.

2. The value of $^7P_3$ is —
   a) $35$
   b) $210$
   c) $343$
   d) $840$
   **Answer: b)** $7\times6\times5 = 210$.

3. The value of $^8C_3$ is —
   a) $336$
   b) $24$
   c) $56$
   d) $512$
   **Answer: c)** $\frac{8\times7\times6}{6} = 56$.

4. Six distinct people sit around a round table in how many ways?
   a) $720$
   b) $360$
   c) $60$
   d) $120$
   **Answer: d)** $(6-1)! = 120$.

5. Distinct arrangements of the letters of BALLOON number —
   a) $1260$
   b) $5040$
   c) $630$
   d) $2520$
   **Answer: a)** $\frac{7!}{2!2!} = 1260$.

6. The number of diagonals of an octagon is —
   a) $28$
   b) $20$
   c) $16$
   d) $24$
   **Answer: b)** $\frac{8(8-3)}{2} = 20$.

7. Five students sit in a row with two named friends together. The number of seatings is —
   a) $24$
   b) $120$
   c) $48$
   d) $72$
   **Answer: c)** Block method: $4!\times2! = 48$.

8. The value of $^{10}C_4$ is —
   a) $5040$
   b) $120$
   c) $720$
   d) $210$
   **Answer: d)** $\frac{10\times9\times8\times7}{24} = 210$.

9. Every pair among 12 people shakes hands once. The number of handshakes is —
   a) $66$
   b) $132$
   c) $144$
   d) $60$
   **Answer: a)** $^{12}C_2 = 66$.

10. A 4-digit code uses digits 1–9 without repetition. The number of codes is —
    a) $6561$
    b) $3024$
    c) $126$
    d) $362880$
    **Answer: b)** $^9P_4 = 3024$.

11. A committee of 2 men and 2 women from 5 men and 3 women can be formed in how many ways?
    a) $13$
    b) $60$
    c) $30$
    d) $10$
    **Answer: c)** $^5C_2\times{}^3C_2 = 10\times3 = 30$.

12. The value of $^nC_0$ is —
    a) $0$
    b) $n$
    c) $n!$
    d) $1$
    **Answer: d)** Choosing nothing can be done in exactly one way.

13. The value of $0!$ is —
    a) $1$
    b) $0$
    c) undefined in this course
    d) $10$
    **Answer: a)** By definition $0! = 1$.

14. Triangles formed by 9 points, no three collinear, number —
    a) $36$
    b) $84$
    c) $504$
    d) $72$
    **Answer: b)** $^9C_3 = 84$.

15. A 2-letter code from 5 letters with repetition allowed can be formed in how many ways?
    a) $20$
    b) $10$
    c) $25$
    d) $120$
    **Answer: c)** $5^2 = 25$.

## Short Questions

1. Why is $0! = 1$? **Answer:** It keeps formulas consistent: $^nP_n = \frac{n!}{(n-n)!} = \frac{n!}{0!}$ must equal $n!$, so $0! = 1$.
2. State the difference between permutation and combination. **Answer:** In a permutation order matters; in a combination only the chosen set matters.
3. Evaluate $^6P_6$ and $^6C_6$. **Answer:** $^6P_6 = 6! = 720$; $^6C_6 = 1$.
4. *Fictional practice:* A lock code has 3 positions, each a digit 0–9, repetition allowed. How many codes? **Answer:** $10^3 = 1000$.
5. How many lines join 8 points, no three collinear? **Answer:** $^8C_2 = 28$.
6. *Fictional practice:* From 7 books, choose 2 to carry. How many choices? **Answer:** $^7C_2 = 21$.
7. Why do we divide by $2!$ for two identical letters? **Answer:** Swapping the identical letters does not produce a new arrangement, so each distinct arrangement was counted $2!$ times.
8. *Fictional practice:* Seven distinct beads form a necklace. How many necklaces? **Answer:** $\frac{(7-1)!}{2} = \frac{720}{2} = 360$.

## Creative Questions

### Creative Question 1

*Fictional practice উদ্দীপক:* A school club has 6 boys and 4 girls. A committee of 4 is to be formed, and separately the 10 members will sit in a row for a photograph.

ক) Evaluate $^6C_2$. **Answer:** $\frac{6\times5}{2} = 15$.

খ) In how many ways can a committee of 2 boys and 2 girls be formed? **Answer:** $^6C_2 \times {}^4C_2 = 15 \times 6 = 90$ ways.

গ) In how many ways can a committee of 4 be formed with at least one girl? **Answer:** Total $^{10}C_4 = 210$; all-boy committees $^6C_4 = 15$. Required $210 - 15 = 195$ ways.

ঘ) In the photograph row, two named members must sit together. In how many ways can the 10 members sit? **Answer:** Treat the pair as one block: $9$ units arrange in $9! = 362880$ ways; inside the block $2! = 2$. Total $362880 \times 2 = 725760$ ways.

### Creative Question 2

*Fictional practice উদ্দীপক:* The letters of the word PENCIL are to be arranged, and 8 points are marked on paper with no three collinear.

ক) How many vowels are in PENCIL? **Answer:** Two vowels, E and I.

খ) In how many ways can all letters of PENCIL be arranged? **Answer:** All 6 letters are distinct, so $6! = 720$ ways.

গ) In how many arrangements of PENCIL are the vowels together? **Answer:** Block EI with P, N, C, L gives $5$ units: $5! = 120$; inside the block $2! = 2$. Total $240$ arrangements.

ঘ) From the 8 points, how many triangles and how many straight lines can be formed? **Answer:** Triangles $^8C_3 = 56$; lines $^8C_2 = 28$.

### Creative Question 3

*Fictional practice উদ্দীপক:* A round table seats 7 distinct guests. A garland is made from 7 distinct flowers. A code uses 4 positions filled from digits 1–9.

ক) Write the formula for circular arrangements of $n$ distinct objects. **Answer:** $(n-1)!$.

খ) In how many ways can the 7 guests sit around the round table? **Answer:** $(7-1)! = 6! = 720$ ways.

গ) In how many ways can the garland of 7 distinct flowers be made? **Answer:** Flipping the garland gives the same garland, so $\frac{(7-1)!}{2} = \frac{720}{2} = 360$ ways.

ঘ) How many 4-position codes are possible with repetition allowed, and how many without repetition? **Answer:** With repetition $9^4 = 6561$; without repetition $^9P_4 = 9\times8\times7\times6 = 3024$.
