# Class 11-12 Higher Mathematics First Paper (English Version) — Chapter 1: Matrices and Determinants

## Editorial Note

আসসালামু আলাইকুম। This chapter is original writing prepared for learning support. It is not copied from any textbook. All examples, numbers and practice items are *fictional practice* created for this chapter, so that students can learn the method safely. The main explanation is in English for English Version learners, with বাংলা সহায়তা in Key Words and বাংলা টিপস in every lesson. Every learner is treated with equal dignity, and all religions and communities are respected in the language and examples of this chapter. HSC Higher Mathematics is based on the NCTB syllabus and approved authors' books, but the specific author, edition and page numbers for this chapter are unverified here; students should follow the book and edition advised by their college teacher.

## Introduction

A matrix is an organised rectangular arrangement of numbers. Instead of writing many equations separately, we can store coefficients in a matrix and work with the whole system at once. Determinants give a single number from a square matrix; that number tells us, among other things, whether an inverse exists and whether a system of linear equations has a unique solution. In this chapter we move from the basic language of matrices to solving equations by the inverse, adjoint and Cramer's rule methods.

## Learning Outcomes

1. Identify the order and type of a matrix and read its elements by row and column position.
2. Test equality of matrices and add or subtract matrices of the same order.
3. Multiply a matrix by a scalar and multiply two matrices when the orders allow it.
4. Find the transpose of a matrix and recognise identity, symmetric and skew-symmetric matrices.
5. Calculate determinants of 2×2 and 3×3 matrices using expansion.
6. Find minors and cofactors and use basic determinant properties correctly.
7. Find the inverse of a 2×2 matrix and describe the adjoint method for 3×3 matrices.
8. Solve systems of linear equations by matrix inverse, adjoint and Cramer's rule.

## Lesson 1: Matrix, Order and Types

**Objective:** To read a matrix by rows and columns, state its order, and classify common types.

### Key Words
- Matrix (ম্যাট্রিক্স) — a rectangular arrangement of numbers in rows and columns
- Order (ক্রম) — the size written as rows × columns
- Element (উপাদান) — one entry of a matrix, such as a₁₂
- Row (সারি) — a horizontal line of elements
- Column (স্তম্ভ) — a vertical line of elements

### Explanation

In the matrix A = [[2, 5, 7], [1, 0, 4]] there are 2 rows and 3 columns, so the order is 2×3. The element a₁₂ is in row 1, column 2, so a₁₂ = 5. A matrix with the same number of rows and columns is square. Special types are recognised by their pattern of entries.

| Type | Recognition | Example (*fictional practice*) |
|---|---|---|
| Row matrix | One row only | [3, 8, 1] |
| Column matrix | One column only | [[4], [9]] |
| Square matrix | Rows = columns | [[2, 5], [1, 0]] |
| Diagonal matrix | Non-zero entries only on main diagonal | [[6, 0], [0, -3]] |
| Zero matrix | Every element is 0 | [[0, 0], [0, 0]] |

> বাংলা টিপস: Order লিখতে আগে row, পরে column — "2 by 3" মানে 2টি সারি, 3টি স্তম্ভ।

### Definition / Formula Box
> A matrix of order m×n has m rows and n columns. The element in row i and column j is written aᵢⱼ.

### Worked Examples
1. State the order of [[7, 2], [3, 9], [5, 1]] and give a₃₂. **Answer:** There are 3 rows and 2 columns, so the order is 3×2. Row 3 is [5, 1], so a₃₂ = 1.
2. Classify [[0, 0, 0]] and [[8, 0], [0, 8]]. **Answer:** The first has one row, so it is a row matrix (also a zero matrix). The second is square and diagonal; because both diagonal entries equal 8, it is also a scalar matrix.
3. Build a 2×2 matrix with aᵢⱼ = i + j. **Answer:** a₁₁ = 2, a₁₂ = 3, a₂₁ = 3, a₂₂ = 4, so the matrix is [[2, 3], [3, 4]].

### Diagram
```svg-spec
canvas 600x300; draw rectangle grid 2 rows x 3 columns; label cells a11 a12 a13 / a21 a22 a23; arrow along top labelled columns; arrow along side labelled rows; title Order = rows x columns
```
*চিত্র: একটি 2×3 ম্যাট্রিক্সের সারি, স্তম্ভ ও উপাদানের অবস্থান।*

### Safe Practical Task
Write your class roll digits as a 2×2 matrix on paper (*fictional practice* if you prefer invented digits) and label each aᵢⱼ. No personal data needs to be shared with anyone.

### ⚠ Common Mistakes
- Writing order as columns × rows.
- Reading a₁₂ as row 2, column 1; the row number always comes first.

### Try Yourself
For B = [[4, -1, 6], [0, 3, 2]], find a₂₃ and the order. **Answer:** a₂₃ = 2 and the order is 2×3.

## Lesson 2: Equality, Addition and Subtraction

**Objective:** To test when two matrices are equal and to add or subtract matrices of the same order.

### Key Words
- Equal matrices (সমান ম্যাট্রিক্স) — same order and every corresponding element equal
- Corresponding element (অনুরূপ উপাদান) — the element in the same position in another matrix
- Addition (যোগ) — adding corresponding elements
- Subtraction (বিয়োগ) — subtracting corresponding elements
- Negative matrix (ঋণাত্মক ম্যাট্রিক্স) — every element multiplied by -1

### Explanation

Addition is position-wise: the element in row 1, column 2 of A is added only to the element in row 1, column 2 of B. This is possible only when both matrices have exactly the same order. Equality needs both conditions: same order and all corresponding elements equal.

| Operation | Condition | Result element |
|---|---|---|
| A = B | Same order, all entries match | — |
| A + B | Same order | aᵢⱼ + bᵢⱼ |
| A − B | Same order | aᵢⱼ − bᵢⱼ |
| −A | Any order | −aᵢⱼ |

> বাংলা টিপস: যোগ-বিয়োগে অবস্থান মেলানোই আসল কথা; order না মিললে যোগ করা যাবে না।

### Definition / Formula Box
> If A and B have the same order, (A + B)ᵢⱼ = aᵢⱼ + bᵢⱼ and (A − B)ᵢⱼ = aᵢⱼ − bᵢⱼ.

### Worked Examples
1. Add [[2, 5], [1, 0]] and [[3, -2], [4, 6]] (*fictional practice*). **Answer:** Add position-wise: [[2+3, 5-2], [1+4, 0+6]] = [[5, 3], [5, 6]].
2. Find x and y if [[x, 4], [7, y]] = [[9, 4], [7, -3]]. **Answer:** Corresponding elements are equal, so x = 9 and y = -3.
3. Subtract [[1, 8], [6, 2]] from [[5, 3], [6, 10]]. **Answer:** [[5-1, 3-8], [6-6, 10-2]] = [[4, -5], [0, 8]].

### Diagram
```svg-spec
canvas 640x300; left grid 2x2 labelled A; plus sign; middle grid 2x2 labelled B; equals sign; right grid 2x2 labelled A+B; coloured dots joining matching positions
```
*চিত্র: একই অবস্থানের উপাদান যোগ করে ম্যাট্রিক্স যোগ করা হয়।*

### Safe Practical Task
Invent two 2×3 matrices with small whole numbers and add them; then subtract in the reverse order and observe the sign change.

### ⚠ Common Mistakes
- Trying to add a 2×3 matrix to a 3×2 matrix.
- Declaring matrices equal when only some elements match.

### Try Yourself
Compute [[6, 1], [0, 4]] + [[-6, 2], [5, -4]]. **Answer:** [[0, 3], [5, 0]].

## Lesson 3: Scalar and Matrix Multiplication

**Objective:** To multiply a matrix by a scalar and to multiply two matrices using the row-by-column rule.

### Key Words
- Scalar (স্কেলার) — a single number multiplying a matrix
- Product (গুণফল) — the result of multiplication
- Compatible (উপযোগী) — orders that allow multiplication
- Row-by-column (সারি-স্তম্ভ) — multiplying a row of the first by a column of the second
- Commutative (বিনিময়যোগ্য) — order can be swapped; matrix multiplication usually is not

### Explanation

Scalar multiplication is easy: every element is multiplied by the scalar. Matrix multiplication is different. AB exists only when the number of columns of A equals the number of rows of B. Each element of AB is formed by multiplying a row of A with a column of B and adding the products. In general AB ≠ BA.

| A order | B order | AB exists? | AB order |
|---|---|---|---|
| 2×3 | 3×2 | Yes | 2×2 |
| 2×3 | 2×3 | No | — |
| 3×1 | 1×3 | Yes | 3×3 |
| 1×3 | 3×1 | Yes | 1×1 |

> বাংলা টিপস: গুণের আগে ভিতরের দুটি সংখ্যা মিলছে কি না দেখো — A-এর column = B-এর row হতে হবে।

### Definition / Formula Box
> If A is m×n and B is n×p, then AB is m×p and (AB)ᵢⱼ = aᵢ₁b₁ⱼ + aᵢ₂b₂ⱼ + … + aᵢₙbₙⱼ.

### Worked Examples
1. Find 3[[2, -1], [0, 5]]. **Answer:** Multiply every element by 3: [[6, -3], [0, 15]].
2. Multiply [[1, 2], [3, 4]] by [[5, 6], [7, 8]] (*fictional practice*). **Answer:** Row 1: 1×5+2×7 = 19 and 1×6+2×8 = 22. Row 2: 3×5+4×7 = 43 and 3×6+4×8 = 50. So the product is [[19, 22], [43, 50]].
3. A is 2×3 and B is 3×4. State the orders of AB and BA. **Answer:** AB exists and is 2×4. BA would need columns of B (4) to equal rows of A (2); they do not, so BA does not exist.

### Diagram
```svg-spec
canvas 640x320; matrix A 2x3 with first row highlighted; matrix B 3x2 with first column highlighted; arrow to single cell labelled c11 = a11b11+a12b21+a13b31
```
*চিত্র: সারি ও স্তম্ভ গুণ করে গুণফলের একটি উপাদান তৈরি হয়।*

### Safe Practical Task
Multiply a 1×3 row by a 3×1 column using invented small numbers, then reverse the order and compare the sizes of the two products.

### ⚠ Common Mistakes
- Multiplying corresponding elements instead of row-by-column.
- Assuming AB = BA always; this is false in general.

### Try Yourself
Compute [[2, 0], [1, 3]] × [[4], [5]]. **Answer:** [[2×4+0×5], [1×4+3×5]] = [[8], [19]].

## Lesson 4: Transpose, Identity and Inverse

**Objective:** To transpose a matrix, use the identity matrix, and find the inverse of a 2×2 matrix.

### Key Words
- Transpose (ট্রান্সপোজ) — rows become columns, written Aᵀ
- Identity matrix (অভেদ ম্যাট্রিক্স) — square matrix with 1s on the diagonal, 0s elsewhere
- Inverse (বিপরীত ম্যাট্রিক্স) — A⁻¹ such that AA⁻¹ = A⁻¹A = I
- Symmetric (প্রতিসম) — Aᵀ = A
- Singular (ব্যতিক্রমী/সিঙ্গুলার) — determinant zero, so no inverse

### Explanation

Transposing swaps rows and columns, so a 2×3 matrix becomes 3×2. The identity matrix I behaves like the number 1: AI = IA = A for a square matrix A. An inverse exists only when the determinant is not zero. For 2×2 matrices there is a short formula; for 3×3 matrices we use the adjoint method in Lesson 6.

| Concept | Rule | Note |
|---|---|---|
| Transpose | (Aᵀ)ᵢⱼ = aⱼᵢ | Order flips |
| (AB)ᵀ | BᵀAᵀ | Order reverses |
| Identity | AI = IA = A | Square A |
| Inverse exists | det A ≠ 0 | Otherwise singular |

> বাংলা টিপস: Transpose মানে আয়নার মতো সারি-স্তম্ভ বদলে দেওয়া; (AB)ᵀ-তে ক্রমও উল্টে যায়।

### Definition / Formula Box
> For A = [[a, b], [c, d]] with ad − bc ≠ 0, A⁻¹ = 1/(ad − bc) × [[d, −b], [−c, a]].

### Worked Examples
1. Transpose [[2, 5, 7], [1, 0, 4]]. **Answer:** Rows become columns: [[2, 1], [5, 0], [7, 4]], which is 3×2.
2. Find the inverse of [[4, 7], [2, 6]] (*fictional practice*). **Answer:** Determinant = 4×6 − 7×2 = 24 − 14 = 10. Swap diagonal, change signs of the other two: A⁻¹ = (1/10)[[6, −7], [−2, 4]].
3. Show [[3, 1], [1, 5]] is symmetric. **Answer:** Its transpose is [[3, 1], [1, 5]], which equals the original matrix, so it is symmetric.

### Diagram
```svg-spec
canvas 640x300; left grid 2x3 labelled A; curved arrow labelled transpose; right grid 3x2 labelled A transpose; diagonal cells highlighted in both
```
*চিত্র: Transpose করলে সারি স্তম্ভে পরিণত হয় এবং order উল্টে যায়।*

### Safe Practical Task
Take any invented 3×3 matrix, transpose it twice, and confirm you return to the original matrix.

### ⚠ Common Mistakes
- Forgetting to change the signs of b and c in the 2×2 inverse formula.
- Trying to invert a singular matrix whose determinant is 0.

### Try Yourself
Find the inverse of [[2, 1], [5, 3]]. **Answer:** Determinant = 6 − 5 = 1, so A⁻¹ = [[3, −1], [−5, 2]].

## Lesson 5: Determinant, Minor and Cofactor

**Objective:** To evaluate 2×2 and 3×3 determinants and find minors and cofactors.

### Key Words
- Determinant (নির্ণায়ক) — a single number obtained from a square matrix, written |A|
- Minor (মাইনর) — determinant left after deleting a row and column
- Cofactor (সহ-উৎপাদক) — signed minor, Cᵢⱼ = (−1)ⁱ⁺ʲMᵢⱼ
- Expansion (বিস্তার) — expressing a determinant through cofactors of a row or column
- Property (ধর্ম) — a rule that simplifies determinant calculation

### Explanation

For [[a, b], [c, d]], the determinant is ad − bc. For 3×3, expand along any row: multiply each element by its cofactor and add. Choosing a row or column with zeros makes the work shorter. Useful properties: swapping two rows changes the sign; two identical rows give determinant 0; multiplying one row by k multiplies the determinant by k; |Aᵀ| = |A|; |AB| = |A||B| for square matrices of the same order.

| Situation | Effect on determinant |
|---|---|
| Swap two rows | Sign changes |
| Two rows identical | Determinant = 0 |
| One row multiplied by k | Determinant multiplied by k |
| Transpose taken | Determinant unchanged |
| Product AB | |AB| = |A| × |B| |

> বাংলা টিপস: Cofactor-এর চিহ্ন + − + / − + − / + − + এই ছক মনে রাখলেই ভুল কমে।

### Definition / Formula Box
> |[[a, b], [c, d]]| = ad − bc. For 3×3, |A| = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ where Cᵢⱼ = (−1)ⁱ⁺ʲMᵢⱼ.

### Worked Examples
1. Evaluate |[[3, 5], [2, 4]]|. **Answer:** 3×4 − 5×2 = 12 − 10 = 2.
2. Evaluate the determinant of [[1, 2, 3], [0, 1, 4], [5, 6, 0]] (*fictional practice*). **Answer:** Expand along row 1: 1×(1×0 − 4×6) − 2×(0×0 − 4×5) + 3×(0×6 − 1×5) = 1×(−24) − 2×(−20) + 3×(−5) = −24 + 40 − 15 = 1.
3. For [[2, 0, 1], [1, 3, 2], [0, 1, 1]], find the minor and cofactor of the element 3 at position (2,2). **Answer:** Delete row 2 and column 2: minor M₂₂ = |[[2, 1], [0, 1]]| = 2×1 − 1×0 = 2. Cofactor C₂₂ = (−1)⁴ × 2 = 2.

### Diagram
```svg-spec
canvas 600x320; grid 3x3 with row 2 and column 2 shaded and crossed; remaining 2x2 cells circled; label minor; sign checkerboard + - + / - + - / + - + beside
```
*চিত্র: একটি সারি ও স্তম্ভ বাদ দিলে minor পাওয়া যায়; চিহ্নের ছক cofactor দেয়।*

### Safe Practical Task
Invent a 3×3 matrix containing two zeros in one row and evaluate its determinant by expanding along that row.

### ⚠ Common Mistakes
- Using ad + bc instead of ad − bc.
- Forgetting the alternating sign in cofactor expansion.

### Try Yourself
Evaluate |[[5, 2], [3, 4]]|. **Answer:** 5×4 − 2×3 = 20 − 6 = 14.

## Lesson 6: Solving Linear Equations

**Objective:** To solve linear equations using the inverse matrix, the adjoint method and Cramer's rule.

### Key Words
- Linear equation (রৈখিক সমীকরণ) — an equation where variables appear to power 1
- Coefficient matrix (সহগ ম্যাট্রিক্স) — matrix of the coefficients of the variables
- Adjoint (অ্যাডজয়েন্ট) — transpose of the cofactor matrix, adj A
- Cramer's rule (ক্রামারের নিয়ম) — solving by ratios of determinants
- Unique solution (একমাত্র সমাধান) — exactly one set of values satisfies the system

### Explanation

Write the system as AX = B, where A holds coefficients, X the variables and B the constants. If |A| ≠ 0, then X = A⁻¹B. For 3×3 matrices, A⁻¹ = (1/|A|) adj A, where adj A is the transpose of the cofactor matrix. Cramer's rule replaces one column of A at a time with B: x = |Aₓ|/|A| and y = |A_y|/|A| for two variables.

| Method | Main step | Condition |
|---|---|---|
| Inverse (2×2) | X = A⁻¹B | |A| ≠ 0 |
| Adjoint (3×3) | A⁻¹ = adj A / |A| | |A| ≠ 0 |
| Cramer's rule | x = |Aₓ|/|A|, y = |A_y|/|A| | |A| ≠ 0 |

> বাংলা টিপস: আগে |A| শূন্য কি না দেখো; শূন্য হলে inverse বা Cramer দিয়ে একমাত্র সমাধান পাওয়া যাবে না।

### Definition / Formula Box
> If AX = B and |A| ≠ 0, then X = A⁻¹B, with A⁻¹ = (1/|A|) adj A. By Cramer's rule, x = |Aₓ|/|A| and y = |A_y|/|A|.

### Worked Examples
1. Solve x + y = 5 and 2x − y = 1 by the inverse method (*fictional practice*). **Answer:** A = [[1, 1], [2, −1]], |A| = −1 − 2 = −3. A⁻¹ = (1/−3)[[−1, −1], [−2, 1]]. X = A⁻¹[[5], [1]] = (1/−3)[[−6], [−9]] = [[2], [3]]. So x = 2, y = 3. Check: 2 + 3 = 5 and 4 − 3 = 1.
2. Solve 3x + 2y = 12 and x − y = 1 by Cramer's rule. **Answer:** |A| = 3×(−1) − 2×1 = −5. |Aₓ| = |[[12, 2], [1, −1]]| = −12 − 2 = −14, so x = (−14)/(−5) = 14/5. |A_y| = |[[3, 12], [1, 1]]| = 3 − 12 = −9, so y = (−9)/(−5) = 9/5. Check: 3×(14/5) + 2×(9/5) = 60/5 = 12 and 14/5 − 9/5 = 1.
3. For A = [[2, 0, 1], [1, 3, 2], [0, 1, 1]], state |A| and adj A. **Answer:** Expanding, |A| = 2×(3×1 − 2×1) − 0 + 1×(1×1 − 3×0) = 2×1 + 1 = 3. The cofactor matrix is [[1, −1, 1], [1, 2, −2], [−3, −3, 6]], so adj A is its transpose: [[1, 1, −3], [−1, 2, −3], [1, −2, 6]]. Hence A⁻¹ = (1/3) adj A.

### Diagram
```svg-spec
canvas 640x300; three boxes labelled A coefficient matrix, X variables, B constants with multiplication and equals signs; below arrow labelled multiply by A inverse to get X
```
*চিত্র: AX = B আকারে সাজালে X = A⁻¹B দিয়ে সমাধান পাওয়া যায়।*

### Safe Practical Task
Invent two simple equations with whole-number answers, solve by Cramer's rule, and verify by substitution.

### ⚠ Common Mistakes
- Replacing the wrong column in Cramer's rule.
- Forgetting to transpose the cofactor matrix to get the adjoint.

### Try Yourself
Solve 2x + y = 7 and x − y = 2 by any method. **Answer:** Adding gives 3x = 9, so x = 3 and y = 1. Check: 6 + 1 = 7 and 3 − 1 = 2.

## Summary

Matrices organise numbers by rows and columns. Addition and subtraction need the same order and work position-wise. Multiplication follows the row-by-column rule and is generally not commutative. The transpose swaps rows and columns; the identity acts like 1; an inverse exists exactly when the determinant is non-zero. Determinants are evaluated by expansion with minors and cofactors, and their properties simplify calculation. Systems AX = B are solved by X = A⁻¹B, the adjoint formula A⁻¹ = adj A/|A|, or Cramer's rule.

## Revision

- Order = rows × columns; aᵢⱼ means row i, column j.
- Add/subtract only same-order matrices, position by position.
- AB needs columns of A = rows of B; result order is outer numbers.
- (AB)ᵀ = BᵀAᵀ; symmetric means Aᵀ = A.
- 2×2 inverse: swap diagonal, negate off-diagonal, divide by determinant.
- Cofactor sign pattern: + − + / − + − / + − +.
- |A| = 0 means singular: no inverse, no unique solution by these methods.
- Always verify equation solutions by substitution.

## Key Terms

- Matrix, order, element, row, column
- Equal, row, column, square, diagonal, scalar and zero matrices
- Scalar multiplication, compatible orders, row-by-column product
- Transpose, identity, symmetric, skew-symmetric, singular, inverse
- Determinant, minor, cofactor, adjoint
- Coefficient matrix, Cramer's rule, unique solution

## Exam Tips

- Write the order check before any multiplication; it prevents wasted work.
- In determinant expansion, choose the row or column with most zeros.
- Keep the cofactor sign pattern written at the side of your rough work.
- Show substitution checks for equation solutions; they catch sign errors.
- Present matrices neatly with aligned rows so the examiner can follow each step.

## Practice

1. State the order of [[1, 2, 3], [4, 5, 6]] and give a₂₁. **Answer:** Order 2×3; a₂₁ = 4.
2. Add [[3, -1], [2, 5]] and [[1, 4], [-2, 0]] (*fictional practice*). **Answer:** [[4, 3], [0, 5]].
3. Find −2[[4, 0], [1, -3]]. **Answer:** [[-8, 0], [-2, 6]].
4. Multiply [[1, 3]] by [[2], [5]]. **Answer:** 1×2 + 3×5 = 17, a 1×1 matrix [17].
5. Transpose [[6, 2], [0, 9], [4, 1]]. **Answer:** [[6, 0, 4], [2, 9, 1]].
6. Evaluate |[[7, 3], [2, 5]]|. **Answer:** 35 − 6 = 29.
7. Find the inverse of [[3, 2], [1, 1]]. **Answer:** Determinant = 3 − 2 = 1, so inverse is [[1, -2], [-1, 3]].
8. If A is 3×2 and B is 2×5, state the order of AB. **Answer:** AB exists and is 3×5.
9. Solve x + 2y = 8 and x − y = 2 by Cramer's rule. **Answer:** |A| = −1 − 2 = −3; |Aₓ| = −8 − 4 = −12, x = 4; |A_y| = 2 − 8 = −6, y = 2. Check: 4 + 4 = 8 and 4 − 2 = 2.
10. A square matrix has two identical rows. State its determinant and whether its inverse exists. **Answer:** Determinant is 0, so it is singular and has no inverse.

## MCQ

1. What is the order of a matrix with 4 rows and 3 columns?
a) 4×3
b) 3×4
c) 12×1
d) 1×12
**Answer: a)** Order is written rows × columns, so 4×3.

2. In [[5, 9], [2, 7]], what is a₁₂?
a) 5
b) 9
c) 2
d) 7
**Answer: b)** Row 1, column 2 is 9.

3. Which pair of matrices can be added?
a) 2×3 and 3×2
b) 1×4 and 4×1
c) 2×3 and 2×3
d) 3×3 and 2×2
**Answer: c)** Addition needs exactly the same order.

4. What is [[1, 2], [3, 4]] + [[10, 0], [0, 10]]?
a) [[11, 2], [3, 4]]
b) [[1, 2], [3, 14]]
c) [[10, 20], [30, 40]]
d) [[11, 2], [3, 14]]
**Answer: d)** Add position-wise: 1+10, 2+0, 3+0, 4+10.

5. If A is 2×3 and B is 3×5, the order of AB is:
a) 2×5
b) 5×2
c) 3×3
d) AB does not exist
**Answer: a)** Inner numbers match (3), outer numbers give 2×5.

6. The value of [[2, 1]] × [[3], [4]] is:
a) 6
b) 10
c) 12
d) 7
**Answer: b)** 2×3 + 1×4 = 6 + 4 = 10.

7. The transpose of a 3×2 matrix has order:
a) 3×2
b) 3×3
c) 2×3
d) 2×2
**Answer: c)** Transpose swaps rows and columns.

8. Which matrix is the 2×2 identity matrix?
a) [[1, 1], [1, 1]]
b) [[0, 1], [1, 0]]
c) [[2, 0], [0, 2]]
d) [[1, 0], [0, 1]]
**Answer: d)** Identity has 1s on the diagonal and 0s elsewhere.

9. The determinant of [[6, 2], [3, 4]] is:
a) 18
b) 30
c) 24
d) 12
**Answer: a)** 6×4 − 2×3 = 24 − 6 = 18.

10. A matrix whose determinant is 0 is called:
a) Identity
b) Singular
c) Symmetric
d) Diagonal
**Answer: b)** Zero determinant means singular, with no inverse.

11. The cofactor sign at position (2,3) is:
a) Positive
b) Zero
c) Negative
d) Depends on the element
**Answer: c)** (−1)²⁺³ = (−1)⁵ = −1, so the sign is negative.

12. If two rows of a determinant are swapped, the determinant:
a) Stays the same
b) Doubles
c) Becomes zero
d) Changes sign
**Answer: d)** Swapping two rows multiplies the determinant by −1.

13. The inverse of [[1, 0], [0, 1]] is:
a) [[1, 0], [0, 1]]
b) [[0, 1], [1, 0]]
c) [[-1, 0], [0, -1]]
d) It does not exist
**Answer: a)** The identity matrix is its own inverse.

14. In Cramer's rule for x, the column replaced by constants is:
a) The y-column
b) The x-column
c) Both columns
d) No column
**Answer: b)** Aₓ is formed by replacing the x-coefficient column with B.

15. (AB)ᵀ equals:
a) AᵀBᵀ
b) AB
c) BᵀAᵀ
d) BA
**Answer: c)** Transpose of a product reverses the order: (AB)ᵀ = BᵀAᵀ.

## Short Questions

1. When are two matrices equal? **Answer:** When they have the same order and every pair of corresponding elements is equal.
2. Why can a 2×3 matrix not be added to a 3×2 matrix? **Answer:** Addition is position-wise and requires the same order; the positions do not match.
3. State the condition for AB to exist. **Answer:** The number of columns of A must equal the number of rows of B.
4. What is a symmetric matrix? Give an example. **Answer:** A square matrix with Aᵀ = A, for example [[2, 5], [5, 9]] (*fictional practice*).
5. Evaluate |[[8, 1], [2, 3]]|. **Answer:** 8×3 − 1×2 = 24 − 2 = 22.
6. What does |A| = 0 tell us about solving AX = B? **Answer:** A has no inverse, so there is no unique solution by inverse or Cramer's rule; the system has either no solution or infinitely many.
7. Define the adjoint of a square matrix. **Answer:** The transpose of the matrix of cofactors of A, written adj A.
8. If A = [[4, 1], [2, 3]], find |A| and state whether A⁻¹ exists. **Answer:** |A| = 12 − 2 = 10 ≠ 0, so A⁻¹ exists.

## Creative Questions

1. উদ্দীপক (Stimulus): A school club records *fictional practice* scores in matrix S = [[3, 5], [2, 4]] and bonus points in B = [[1, 0], [0, 1]].
ক) State the order of S. **Answer:** S has 2 rows and 2 columns, so its order is 2×2.
খ) Find S + B and explain the meaning of each new element. **Answer:** S + B = [[4, 5], [2, 5]]. Each element is the original score plus the bonus in the same position.
গ) Evaluate |S| and find S⁻¹. **Answer:** |S| = 3×4 − 5×2 = 2. S⁻¹ = (1/2)[[4, −5], [−2, 3]].
ঘ) Verify that S × S⁻¹ = I. **Answer:** [[3, 5], [2, 4]] × (1/2)[[4, −5], [−2, 3]] = (1/2)[[12−10, −15+15], [8−8, −10+12]] = (1/2)[[2, 0], [0, 2]] = [[1, 0], [0, 1]] = I. Verified.

2. উদ্দীপক (Stimulus): Two *fictional practice* equations are 2x + 3y = 13 and x − y = 1.
ক) Write the coefficient matrix A. **Answer:** A = [[2, 3], [1, −1]].
খ) Find |A| and comment on the solution. **Answer:** |A| = 2×(−1) − 3×1 = −5 ≠ 0, so a unique solution exists.
গ) Solve the system by Cramer's rule. **Answer:** |Aₓ| = |[[13, 3], [1, −1]]| = −13 − 3 = −16, so x = (−16)/(−5) = 16/5. |A_y| = |[[2, 13], [1, 1]]| = 2 − 13 = −11, so y = 11/5.
ঘ) Check the solution by substitution and explain why the check matters. **Answer:** 2×(16/5) + 3×(11/5) = (32 + 33)/5 = 65/5 = 13, and 16/5 − 11/5 = 1. Both equations hold; substitution confirms no arithmetic or sign error was made.

3. উদ্দীপক (Stimulus): Consider the *fictional practice* matrix M = [[1, 2, 0], [0, 1, 3], [2, 0, 1]].
ক) Is M square? State its order. **Answer:** Yes, M is square with order 3×3.
খ) Find the minor and cofactor of the element at position (1,2). **Answer:** Delete row 1 and column 2: M₁₂ = |[[0, 3], [2, 1]]| = 0×1 − 3×2 = −6. Cofactor C₁₂ = (−1)³ × (−6) = 6.
গ) Evaluate |M| by expanding along row 1. **Answer:** |M| = 1×(1×1 − 3×0) − 2×(0×1 − 3×2) + 0 = 1×1 − 2×(−6) = 1 + 12 = 13.
ঘ) Explain whether M⁻¹ exists and outline how it would be found by the adjoint method. **Answer:** Since |M| = 13 ≠ 0, M⁻¹ exists. Find all nine cofactors, arrange them as the cofactor matrix, transpose it to get adj M, then divide by 13: M⁻¹ = (1/13) adj M.
