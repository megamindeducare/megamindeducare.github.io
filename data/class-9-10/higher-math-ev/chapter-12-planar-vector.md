# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 12: Planar Vector

### Editorial Note
আসসালামু আলাইকুম। This chapter is original writing prepared for Megamind Educare learners. It is not copied or translated from any textbook, guide, or website. The main explanation is in English, with Bangla support to help understanding. Status: qc (quality-checked draft), not verified against a printed edition; printed page numbers are unverified and are not claimed here. We respect all religions and all people with equal dignity. No bullying, mocking, or discrimination is acceptable in learning spaces; help classmates kindly and honestly.

### Chapter Introduction
Some quantities need only a number, such as mass or temperature. Others need both size and direction, such as displacement, velocity, and force. A planar vector represents such a quantity in a plane by an arrow: its length shows magnitude and its pointing shows direction. In this chapter you will use vector notation, test equality, add and subtract vectors by the triangle and parallelogram laws, multiply by scalars, use position vectors and components $\mathbf{i}$ and $\mathbf{j}$, find magnitude and unit vectors, apply the section formula with vectors, and prove geometric results such as the midpoint theorem.
> Bangla support: ভেক্টরের মান ও দিক দুটোই থাকে। তীরের দৈর্ঘ্য মান এবং তীরের মুখ দিক নির্দেশ করে। স্থানচ্যুতি, বেগ ও বল ভেক্টর রাশির উদাহরণ।

### Learning Outcomes
After completing this chapter, learners will be able to:
1. Distinguish scalar and vector quantities and use correct vector notation.
2. Identify equal, opposite, zero, and parallel vectors.
3. Add and subtract vectors using the triangle law and parallelogram law.
4. Multiply a vector by a scalar and describe the change in magnitude and direction.
5. Express vectors through position vectors of points.
6. Write vectors in component form using $\mathbf{i}$ and $\mathbf{j}$ and operate component-wise.
7. Calculate magnitude and find a unit vector in a given direction.
8. Apply the vector section formula and prove simple geometric theorems.

### Lesson 1: Scalars, Vectors, Notation, and Equality
**Objective:** Recognise vector quantities and state when two vectors are equal.
**Key Words**
- Scalar — স্কেলার / অদিক রাশি — quantity with magnitude only.
- Vector — ভেক্টর / সদিক রাশি — quantity with magnitude and direction.
- Magnitude — মান — length or size of a vector.
- Direction — দিক — where the arrow points.
- Zero vector — শূন্য ভেক্টর — vector of magnitude zero, written $\mathbf{0}$.

**Explanation**
A directed line segment $\overrightarrow{AB}$ starts at $A$ (initial point) and ends at $B$ (terminal point). A free vector can be moved parallel to itself without changing, because only magnitude and direction matter. Bold letters such as $\mathbf{a}$ or arrow notation $\overrightarrow{AB}$ are both used; in handwriting, underline the letter.

| Quantity | Type | Reason |
|---|---|---|
| Mass $5$ kg | Scalar | Size only |
| Distance $10$ m | Scalar | Length of path only |
| Displacement $10$ m east | Vector | Size and direction |
| Speed $20$ m/s | Scalar | Rate without direction |
| Velocity $20$ m/s north | Vector | Rate with direction |
| Force $30$ N downward | Vector | Size and direction |

Two vectors are equal when they have the same magnitude and same direction, wherever they are drawn. Opposite vectors have equal magnitude but opposite direction: $\overrightarrow{BA}=-\overrightarrow{AB}$. Parallel vectors point in the same or opposite direction.
> Bangla support: সমান ভেক্টরের মান ও দিক একই; অবস্থান আলাদা হলেও চলবে। বিপরীত ভেক্টরের মান সমান কিন্তু দিক উল্টো।
> **Definition Box:** $\overrightarrow{AB}=-\overrightarrow{BA}$. Vectors $\mathbf{a}$ and $\mathbf{b}$ are equal, $\mathbf{a}=\mathbf{b}$, iff $|\mathbf{a}|=|\mathbf{b}|$ and they have the same direction.

**Worked Examples**
1. Fictional practice: Classify: (i) temperature $30^\circ$C, (ii) wind $15$ km/h from the south.
Step 1: Temperature has size only.
Step 2: Wind has speed and direction.
**Answer:** (i) Scalar. (ii) Vector.
2. Fictional practice: In parallelogram $ABCD$ in order, state a vector equal to $\overrightarrow{AB}$ and one opposite to it.
Step 1: Opposite sides are equal and parallel: $\overrightarrow{DC}$ has same length and direction as $\overrightarrow{AB}$.
Step 2: $\overrightarrow{BA}$ reverses direction.
**Answer:** Equal: $\overrightarrow{DC}$. Opposite: $\overrightarrow{BA}=-\overrightarrow{AB}$.
3. Fictional practice: $|\mathbf{a}|=6$. What are magnitude and direction of $-\mathbf{a}$?
Step 1: Negation keeps length.
Step 2: Direction reverses.
**Answer:** Magnitude $6$, opposite direction to $\mathbf{a}$.

**svg-spec:** Symbolic diagram only, no person: parallelogram ABCD with arrows AB and DC equal, BA opposite, labels for magnitude and direction.
**Safe Practical Activity:** On graph paper draw three arrows of equal length in the same direction at different places and one opposite arrow; discuss equality kindly in pairs.
**⚠ Common Mistakes**
- Calling speed a vector; velocity is the vector.
- Thinking equal vectors must start at the same point.
- Writing $\overrightarrow{AB}=\overrightarrow{BA}$; they are negatives.
**Try Yourself:** Is “$5$ m to the left” scalar or vector? **Answer:** Vector, because direction is given.

### Lesson 2: Addition and Subtraction — Triangle and Parallelogram Laws
**Objective:** Add and subtract vectors geometrically and algebraically.
**Key Words**
- Resultant — লব্ধি — single vector equivalent to a sum.
- Triangle law — ত্রিভুজ সূত্র — head-to-tail addition rule.
- Parallelogram law — সামান্তরিক সূত্র — diagonal of parallelogram as sum.
- Head-to-tail — মাথা-লেজ পদ্ধতি — placing start of second at end of first.
- Commutative — বিনিময়যোগ্য — order does not change the result.

**Explanation**
Triangle law: place the tail of the second vector at the head of the first; the resultant goes from the first tail to the second head: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$. Parallelogram law: place both tails together; the diagonal from that common tail is the sum. Both give the same resultant.

| Operation | Geometric meaning | Algebraic note |
|---|---|---|
| $\mathbf{a}+\mathbf{b}$ | Head-to-tail or parallelogram diagonal | $\mathbf{a}+\mathbf{b}=\mathbf{b}+\mathbf{a}$ |
| $\mathbf{a}-\mathbf{b}$ | $\mathbf{a}+(-\mathbf{b})$ | Reverse $\mathbf{b}$, then add |
| $\overrightarrow{AB}+\overrightarrow{BC}$ | Path $A\to B\to C$ | Equals $\overrightarrow{AC}$ |
| $\overrightarrow{AB}-\overrightarrow{CB}$ | $\overrightarrow{AB}+\overrightarrow{BC}$ | Equals $\overrightarrow{AC}$ |
| $\mathbf{a}+\mathbf{0}$ | No change | Equals $\mathbf{a}$ |

Vector addition is commutative and associative: $(\mathbf{a}+\mathbf{b})+\mathbf{c}=\mathbf{a}+(\mathbf{b}+\mathbf{c})$. Magnitudes do not simply add unless vectors point the same way.
> Bangla support: যোগের সময় দ্বিতীয় ভেক্টরের লেজ প্রথমটির মাথায় বসাতে হয়। বিয়োগ মানে বিপরীত ভেক্টর যোগ করা।
> **Formula Box:** $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$; $\mathbf{a}-\mathbf{b}=\mathbf{a}+(-\mathbf{b})$; $\mathbf{a}+\mathbf{b}=\mathbf{b}+\mathbf{a}$.

**Worked Examples**
1. Fictional practice: Simplify $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}$.
Step 1: First two give $\overrightarrow{AC}$.
Step 2: $\overrightarrow{AC}+\overrightarrow{CD}=\overrightarrow{AD}$.
**Answer:** $\overrightarrow{AD}$.
2. Fictional practice: A walker goes $3$ units east then $4$ units north. Find resultant displacement magnitude.
Step 1: East and north are perpendicular.
Step 2: Magnitude $=\sqrt{3^2+4^2}=5$.
**Answer:** $5$ units, in a north-east direction.
3. Fictional practice: Simplify $\overrightarrow{PQ}-\overrightarrow{RQ}$.
Step 1: $-\overrightarrow{RQ}=\overrightarrow{QR}$.
Step 2: $\overrightarrow{PQ}+\overrightarrow{QR}=\overrightarrow{PR}$.
**Answer:** $\overrightarrow{PR}$.

**svg-spec:** Symbolic diagram only, no person: triangle head-to-tail addition A-B-C and parallelogram with diagonal as resultant.
**Safe Practical Activity:** Draw two arrows head-to-tail on graph paper, draw the resultant, and measure lengths to see magnitude is not a simple sum. Share rulers fairly.
**⚠ Common Mistakes**
- Adding magnitudes directly for non-parallel vectors.
- Placing tails together for triangle law instead of head-to-tail.
- Forgetting to reverse the subtracted vector.
**Try Yourself:** Simplify $\overrightarrow{XY}+\overrightarrow{YZ}$. **Answer:** $\overrightarrow{XZ}$.

### Lesson 3: Scalar Multiplication and Parallel Vectors
**Objective:** Scale vectors and use scalar multiples to test parallelism and collinearity.
**Key Words**
- Scalar multiplication — স্কেলার গুণ — multiplying a vector by a number.
- Parallel vectors — সমান্তরাল ভেক্টর — same or opposite direction.
- Collinear points — সমরেখ বিন্দু — points on one line.
- Coefficient — সহগ — number multiplying a vector.
- Like vectors — সমমুখী ভেক্টর — vectors in the same direction.

**Explanation**
For scalar $k$, $k\mathbf{a}$ has magnitude $|k|\,|\mathbf{a}|$. If $k>0$, direction is unchanged; if $k<0$, direction reverses; if $k=0$, result is $\mathbf{0}$.

| Scalar $k$ | Effect on $\mathbf{a}$ |
|---|---|
| $k=2$ | Twice as long, same direction |
| $k=\frac12$ | Half as long, same direction |
| $k=-1$ | Same length, opposite direction |
| $k=-3$ | Three times as long, opposite direction |
| $k=0$ | Zero vector |

Vectors $\mathbf{a}$ and $\mathbf{b}$ (non-zero) are parallel iff $\mathbf{b}=k\mathbf{a}$ for some scalar $k\neq0$. Points $A,B,C$ are collinear if $\overrightarrow{AB}=k\overrightarrow{AC}$ (or a similar relation) with a common point. Distributive laws hold: $k(\mathbf{a}+\mathbf{b})=k\mathbf{a}+k\mathbf{b}$ and $(k+l)\mathbf{a}=k\mathbf{a}+l\mathbf{a}$.
> Bangla support: ধনাত্মক স্কেলারে দিক একই থাকে, ঋণাত্মক স্কেলারে দিক উল্টে যায়। একটি ভেক্টর অন্যটির স্কেলার গুণিতক হলে তারা সমান্তরাল।
> **Formula Box:** $|k\mathbf{a}|=|k|\,|\mathbf{a}|$; $\mathbf{b}\parallel\mathbf{a}\iff\mathbf{b}=k\mathbf{a}$ for some $k\neq0$.

**Worked Examples**
1. Fictional practice: $|\mathbf{a}|=4$. Find $|{-3\mathbf{a}}|$ and its direction.
Step 1: $|-3|\times4=12$.
Step 2: Negative scalar reverses direction.
**Answer:** Magnitude $12$, opposite to $\mathbf{a}$.
2. Fictional practice: $\mathbf{a}=2\mathbf{i}+3\mathbf{j}$, $\mathbf{b}=4\mathbf{i}+6\mathbf{j}$. Are they parallel?
Step 1: $\mathbf{b}=2(2\mathbf{i}+3\mathbf{j})=2\mathbf{a}$.
Step 2: Scalar multiple exists.
**Answer:** Yes, parallel and same direction.
3. Fictional practice: Simplify $2(\mathbf{a}+\mathbf{b})-(\mathbf{a}-\mathbf{b})$.
Step 1: Expand: $2\mathbf{a}+2\mathbf{b}-\mathbf{a}+\mathbf{b}$.
Step 2: Collect: $\mathbf{a}+3\mathbf{b}$.
**Answer:** $\mathbf{a}+3\mathbf{b}$.

**svg-spec:** Symbolic diagram only, no person: arrows a, 2a same direction longer, half a shorter, -a opposite, all from a common origin line.
**Safe Practical Activity:** Draw $\mathbf{a}$ as $2$ squares right and $1$ up; draw $2\mathbf{a}$ and $-\mathbf{a}$ and compare lengths with a ruler. Keep desks tidy.
**⚠ Common Mistakes**
- Saying magnitude of $-3\mathbf{a}$ is $-12$; magnitude is positive.
- Testing parallel by equal magnitude instead of scalar multiple.
- Sign errors when expanding $-(\mathbf{a}-\mathbf{b})$.
**Try Yourself:** If $|\mathbf{v}|=10$, find $|\frac12\mathbf{v}|$. **Answer:** $5$.


### Lesson 4: Position Vectors
**Objective:** Express displacement between points using position vectors from an origin.
**Key Words**
- Position vector — অবস্থান ভেক্টর — vector from origin to a point.
- Origin — মূলবিন্দু — fixed reference point $O$.
- Displacement — সরণ — change of position as a vector.
- Terminal point — প্রান্তবিন্দু — end point of a vector.
- Reference point — নির্দেশ বিন্দু — point from which position is measured.

**Explanation**
With origin $O$, point $A$ has position vector $\overrightarrow{OA}=\mathbf{a}$ and $B$ has $\overrightarrow{OB}=\mathbf{b}$. To go from $A$ to $B$: $\overrightarrow{AB}=\overrightarrow{AO}+\overrightarrow{OB}=-\mathbf{a}+\mathbf{b}=\mathbf{b}-\mathbf{a}$. Remember: terminal minus initial.

| Vector | In position vectors |
|---|---|
| $\overrightarrow{AB}$ | $\mathbf{b}-\mathbf{a}$ |
| $\overrightarrow{BA}$ | $\mathbf{a}-\mathbf{b}$ |
| Midpoint $M$ of $AB$ | $\overrightarrow{OM}=\frac{\mathbf{a}+\mathbf{b}}{2}$ |
| Point dividing $AB$ in ratio $m:n$ internally | $\frac{n\mathbf{a}+m\mathbf{b}}{m+n}$ |
| Centroid $G$ of triangle $ABC$ | $\frac{\mathbf{a}+\mathbf{b}+\mathbf{c}}{3}$ |

Position vectors turn geometry problems into algebra: write every needed vector in terms of two basic vectors, then compare or simplify.
> Bangla support: $\overrightarrow{AB}$ পেতে প্রান্তবিন্দুর অবস্থান ভেক্টর থেকে আদিবিন্দুর অবস্থান ভেক্টর বিয়োগ করতে হয়: $\mathbf{b}-\mathbf{a}$।
> **Formula Box:** If $\overrightarrow{OA}=\mathbf{a}$ and $\overrightarrow{OB}=\mathbf{b}$, then $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$.

**Worked Examples**
1. Fictional practice: $\mathbf{a}=2\mathbf{i}+\mathbf{j}$, $\mathbf{b}=5\mathbf{i}+4\mathbf{j}$. Find $\overrightarrow{AB}$.
Step 1: $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$.
Step 2: $(5-2)\mathbf{i}+(4-1)\mathbf{j}=3\mathbf{i}+3\mathbf{j}$.
**Answer:** $3\mathbf{i}+3\mathbf{j}$.
2. Fictional practice: Position vectors of $A,B$ are $\mathbf{a},\mathbf{b}$. Find position vector of midpoint $M$.
Step 1: $\overrightarrow{OM}=\mathbf{a}+\frac12(\mathbf{b}-\mathbf{a})$.
Step 2: $=\frac12\mathbf{a}+\frac12\mathbf{b}$.
**Answer:** $\frac{\mathbf{a}+\mathbf{b}}{2}$.
3. Fictional practice: $O$ is origin, $\overrightarrow{OA}=3\mathbf{i}$, $\overrightarrow{OB}=3\mathbf{i}+4\mathbf{j}$. Find $|\overrightarrow{AB}|$.
Step 1: $\overrightarrow{AB}=4\mathbf{j}$.
Step 2: Magnitude $=4$.
**Answer:** $4$ units.

**svg-spec:** Symbolic diagram only, no person: origin O, position vectors a and b to points A and B, arrow AB labelled b-a.
**Safe Practical Activity:** Choose an origin corner of graph paper, mark two points, and draw position vectors and the displacement between them. Work cooperatively and check each other's arrows.
**⚠ Common Mistakes**
- Writing $\overrightarrow{AB}=\mathbf{a}-\mathbf{b}$ (reversed).
- Adding position vectors when displacement is needed.
- Forgetting midpoint formula divides by $2$.
**Try Yourself:** $\mathbf{p}=\mathbf{i}+2\mathbf{j}$, $\mathbf{q}=4\mathbf{i}+2\mathbf{j}$. Find $\overrightarrow{PQ}$. **Answer:** $3\mathbf{i}$.

### Lesson 5: Components, Magnitude, and Unit Vector
**Objective:** Use $\mathbf{i},\mathbf{j}$ components to calculate magnitude and unit vectors.
**Key Words**
- Component — উপাংশ — part of a vector along an axis.
- Unit vector — একক ভেক্টর — vector of magnitude $1$.
- Basis vectors — ভিত্তি ভেক্টর — $\mathbf{i}$ and $\mathbf{j}$ along axes.
- Resolution — বিভাজন — splitting a vector into components.
- Modulus — মডুলাস — another name for magnitude.

**Explanation**
$\mathbf{i}$ is the unit vector in the positive $x$-direction and $\mathbf{j}$ in the positive $y$-direction. Any planar vector can be written $\mathbf{v}=x\mathbf{i}+y\mathbf{j}$, also written as column $\begin{pmatrix}x\\y\end{pmatrix}$. Add, subtract, and scale component by component. Magnitude follows Pythagoras.

| Vector | Magnitude | Unit vector in its direction |
|---|---|---|
| $3\mathbf{i}+4\mathbf{j}$ | $5$ | $\frac35\mathbf{i}+\frac45\mathbf{j}$ |
| $6\mathbf{i}+8\mathbf{j}$ | $10$ | $\frac35\mathbf{i}+\frac45\mathbf{j}$ |
| $-5\mathbf{j}$ | $5$ | $-\mathbf{j}$ |
| $x\mathbf{i}+y\mathbf{j}$ | $\sqrt{x^2+y^2}$ | $\dfrac{x\mathbf{i}+y\mathbf{j}}{\sqrt{x^2+y^2}}$ |

Two non-zero vectors are perpendicular when $x_1x_2+y_1y_2=0$ (dot product zero), a useful check in component form.
> Bangla support: $\mathbf{i}$ হলো $x$-অক্ষ বরাবর এবং $\mathbf{j}$ হলো $y$-অক্ষ বরাবর একক ভেক্টর। একক ভেক্টর পেতে ভেক্টরকে তার মান দিয়ে ভাগ করতে হয়।
> **Formula Box:** $|\,x\mathbf{i}+y\mathbf{j}\,|=\sqrt{x^2+y^2}$; unit vector $\hat{\mathbf{v}}=\dfrac{\mathbf{v}}{|\mathbf{v}|}$ ($\mathbf{v}\neq\mathbf{0}$).

**Worked Examples**
1. Fictional practice: $\mathbf{a}=2\mathbf{i}+3\mathbf{j}$, $\mathbf{b}=\mathbf{i}-4\mathbf{j}$. Find $\mathbf{a}+\mathbf{b}$ and $2\mathbf{a}-\mathbf{b}$.
Step 1: $\mathbf{a}+\mathbf{b}=3\mathbf{i}-\mathbf{j}$.
Step 2: $2\mathbf{a}-\mathbf{b}=(4-1)\mathbf{i}+(6+4)\mathbf{j}=3\mathbf{i}+10\mathbf{j}$.
**Answer:** $3\mathbf{i}-\mathbf{j}$ and $3\mathbf{i}+10\mathbf{j}$.
2. Fictional practice: Find magnitude of $5\mathbf{i}-12\mathbf{j}$.
Step 1: $\sqrt{25+144}=\sqrt{169}$.
**Answer:** $13$ units.
3. Fictional practice: Find unit vector in direction of $6\mathbf{i}+8\mathbf{j}$.
Step 1: Magnitude $=\sqrt{36+64}=10$.
Step 2: Divide: $\frac{6}{10}\mathbf{i}+\frac{8}{10}\mathbf{j}$.
**Answer:** $\frac35\mathbf{i}+\frac45\mathbf{j}$.

**svg-spec:** Symbolic diagram only, no person: axes with i and j unit arrows, vector 3i+4j with dashed components and magnitude 5.
**Safe Practical Activity:** Draw $3\mathbf{i}+4\mathbf{j}$ on squared paper, measure its length, and compare with $5$ units. Handle rulers carefully.
**⚠ Common Mistakes**
- Adding components across axes, e.g. $3\mathbf{i}+4\mathbf{j}=7$.
- Forgetting to square negative components in magnitude.
- Giving a unit vector whose magnitude is not $1$; always check.
**Try Yourself:** Find magnitude of $8\mathbf{i}+6\mathbf{j}$. **Answer:** $10$ units.

### Lesson 6: Section Formula with Vectors and Geometric Proofs
**Objective:** Divide segments with vectors and prove midpoint and parallelogram results.
**Key Words**
- Section formula — বিভাজন সূত্র — weighted average for a division point.
- Midpoint theorem — মধ্যবিন্দু উপপাদ্য — segment joining midpoints is parallel to third side and half its length.
- Proof — প্রমাণ — logical argument from given facts.
- Median — মধ্যমা — segment from vertex to midpoint of opposite side.
- Centroid — ভরকেন্দ্র — average position of triangle vertices.

**Explanation**
If $P$ divides $AB$ internally in ratio $m:n$ ($AP:PB=m:n$) and position vectors are $\mathbf{a},\mathbf{b}$, then $\overrightarrow{OP}=\frac{n\mathbf{a}+m\mathbf{b}}{m+n}$. Weights are reversed, as in coordinates. Midpoint is the case $m=n=1$.

| Result | Vector statement |
|---|---|
| Midpoint of $AB$ | $\frac{\mathbf{a}+\mathbf{b}}{2}$ |
| Internal division $m:n$ | $\frac{n\mathbf{a}+m\mathbf{b}}{m+n}$ |
| External division $m:n$ | $\frac{-n\mathbf{a}+m\mathbf{b}}{m-n}$ |
| Midpoint theorem | Joining midpoints gives $\frac12$ of third side vector |
| Parallelogram diagonals | Diagonals bisect each other (same midpoint) |

Proof method: name position vectors, express both sides, simplify to the same expression. For the midpoint theorem in triangle $ABC$ with midpoints $M$ of $AB$ and $N$ of $AC$: $\overrightarrow{MN}=\frac{\mathbf{a}+\mathbf{c}}{2}-\frac{\mathbf{a}+\mathbf{b}}{2}=\frac{\mathbf{c}-\mathbf{b}}{2}=\frac12\overrightarrow{BC}$, so $MN$ is parallel to $BC$ and half its length.
> Bangla support: ভেক্টর দিয়ে প্রমাণে প্রথমে অবস্থান ভেক্টর ধরতে হয়, তারপর দুই পক্ষ সরল করে একই রূপে আনতে হয়। মধ্যবিন্দু উপপাদ্যে $\overrightarrow{MN}=\frac12\overrightarrow{BC}$।
> **Formula Box:** Internal division: $\overrightarrow{OP}=\dfrac{n\mathbf{a}+m\mathbf{b}}{m+n}$. Midpoint theorem: $\overrightarrow{MN}=\frac12\overrightarrow{BC}$.

**Worked Examples**
1. Fictional practice: $\mathbf{a}=2\mathbf{i}$, $\mathbf{b}=8\mathbf{i}+6\mathbf{j}$. $P$ divides $AB$ internally $2:1$. Find $\overrightarrow{OP}$.
Step 1: $\overrightarrow{OP}=\frac{1\mathbf{a}+2\mathbf{b}}{3}$.
Step 2: $=\frac{2\mathbf{i}+16\mathbf{i}+12\mathbf{j}}{3}=6\mathbf{i}+4\mathbf{j}$.
**Answer:** $6\mathbf{i}+4\mathbf{j}$.
2. Fictional practice: Prove diagonals of a parallelogram bisect each other.
Step 1: Let position vectors be $\mathbf{a},\mathbf{b},\mathbf{c},\mathbf{d}$ with $\overrightarrow{AB}=\overrightarrow{DC}$, so $\mathbf{b}-\mathbf{a}=\mathbf{c}-\mathbf{d}$, giving $\mathbf{a}+\mathbf{c}=\mathbf{b}+\mathbf{d}$.
Step 2: Midpoint of diagonal $AC$ is $\frac{\mathbf{a}+\mathbf{c}}{2}$; midpoint of $BD$ is $\frac{\mathbf{b}+\mathbf{d}}{2}$; these are equal.
**Answer:** Diagonals share the same midpoint, so they bisect each other.
3. Fictional practice: In triangle $ABC$, $M,N$ are midpoints of $AB,AC$. If $\overrightarrow{BC}=10\mathbf{i}$, find $\overrightarrow{MN}$ and $|MN|$.
Step 1: By midpoint theorem $\overrightarrow{MN}=\frac12\overrightarrow{BC}=5\mathbf{i}$.
Step 2: Magnitude $=5$.
**Answer:** $\overrightarrow{MN}=5\mathbf{i}$, length $5$ units, parallel to $BC$.

**svg-spec:** Symbolic diagram only, no person: triangle ABC with midpoints M and N, segment MN parallel to BC, parallelogram with diagonals crossing at common midpoint.
**Safe Practical Activity:** Draw a triangle on graph paper, mark midpoints of two sides, join them, and measure against the third side. Discuss observations respectfully.
**⚠ Common Mistakes**
- Not reversing weights in the section formula.
- Proving parallelism but forgetting the half-length conclusion.
- Using position vectors without defining the origin.
**Try Yourself:** Midpoint position vector when $\mathbf{a}=2\mathbf{i}$, $\mathbf{b}=6\mathbf{i}+4\mathbf{j}$. **Answer:** $4\mathbf{i}+2\mathbf{j}$.

### Chapter Summary
Vectors carry magnitude and direction. Equality needs both; addition follows triangle or parallelogram laws; subtraction adds the opposite; scalar multiplication stretches, shrinks, or reverses; position vectors give $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$; components $\mathbf{i},\mathbf{j}$ make calculation easy; magnitude uses Pythagoras; dividing by magnitude gives a unit vector; the section formula and midpoint results support clean geometric proofs.
> Bangla support: ভেক্টর যোগ, বিয়োগ, স্কেলার গুণ, অবস্থান ভেক্টর ও উপাংশ—সব মিলিয়ে জ্যামিতিক প্রমাণ সহজ ও নির্ভুল হয়।

### Revision Notes
- Equal vectors: same magnitude and direction; opposite: $\overrightarrow{BA}=-\overrightarrow{AB}$.
- Triangle law: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.
- $\mathbf{a}-\mathbf{b}=\mathbf{a}+(-\mathbf{b})$; addition is commutative and associative.
- $|k\mathbf{a}|=|k||\mathbf{a}|$; negative $k$ reverses direction.
- Parallel iff one is a non-zero scalar multiple of the other.
- Position vectors: $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$; midpoint $\frac{\mathbf{a}+\mathbf{b}}{2}$.
- Components: add and scale separately; $|\,x\mathbf{i}+y\mathbf{j}\,|=\sqrt{x^2+y^2}$.
- Unit vector: $\hat{\mathbf{v}}=\mathbf{v}/|\mathbf{v}|$.
- Section formula: $\frac{n\mathbf{a}+m\mathbf{b}}{m+n}$ internally.
- Midpoint theorem: $\overrightarrow{MN}=\frac12\overrightarrow{BC}$.

- A vector arrow shows direction; its length, to scale, shows magnitude.
- Free vectors may be translated parallel without changing value.
- Equal vectors can start at different points.
- Opposite vectors sum to the zero vector: $\mathbf{a}+(-\mathbf{a})=\mathbf{0}$.
- Resultant of two equal opposite vectors is $\mathbf{0}$.
- Head-to-tail addition works for any number of vectors in a chain.
- A closed head-to-tail polygon sums to $\mathbf{0}$.
- Parallelogram diagonal from common tail gives the sum.
- The other diagonal represents the difference of the two vectors.
- Subtraction order matters: $\mathbf{a}-\mathbf{b}=-(\mathbf{b}-\mathbf{a})$.
- Scalar $k$ with $|k|>1$ stretches; $|k|<1$ shrinks.
- Scalar multiplication does not rotate a vector except reversal for $k<0$.
- Parallel test: find one scalar that works for both components.
- If one component is zero, the matching component must also be zero for parallel.
- Collinearity needs parallel vectors plus a common point.
- Position vector depends on chosen origin; displacement does not.
- Changing origin changes position vectors but not $\overrightarrow{AB}$.
- Terminal minus initial is the safest memory rule for displacement.
- Midpoint position vector is the average of endpoint position vectors.
- Centroid position vector is the average of three vertex position vectors.
- Components add like ordinary numbers, axis by axis.
- $\mathbf{i}$ and $\mathbf{j}$ are perpendicular unit vectors.
- Magnitude is Pythagoras applied to components.
- Magnitude is never negative; zero only for $\mathbf{0}$.
- Unit vector has magnitude exactly $1$; verify after dividing.
- Any vector equals magnitude times its unit vector: $\mathbf{v}=|\mathbf{v}|\hat{\mathbf{v}}$.
- Perpendicular component test: $x_1x_2+y_1y_2=0$.
- Parallel component test: $x_1y_2=x_2y_1$ for non-zero vectors.
- Section formula weights are reversed, exactly as in coordinates.
- Internal division point lies between endpoints; external lies outside.
- Ratio $AP:PB=m:n$ means $\overrightarrow{AP}=\frac{m}{m+n}\overrightarrow{AB}$.
- Midpoint theorem gives both parallelism and half length.
- Parallelogram diagonals bisect each other: same midpoint.
- In proofs, define origin and position vectors first.
- Express target vectors in terms of two basic vectors, then compare.
- If $p\mathbf{a}+q\mathbf{b}=\mathbf{0}$ with non-parallel $\mathbf{a},\mathbf{b}$, then $p=q=0$.
- Keep bold notation or arrows consistent throughout a solution.
- In handwriting, underline vector letters to distinguish from scalars.
- State geometric conclusions in words, not algebra alone.
- Check component arithmetic separately for $\mathbf{i}$ and $\mathbf{j}$.
- Estimate magnitude: it lies between largest component and sum of components.
- For displacement chains, intermediate points cancel in pairs.
- Velocity and force problems use the same vector laws as displacement.
- Resolve a vector into components before adding several vectors.
- Draw a rough arrow diagram before algebraic work.
- Sign of a component shows direction along that axis.
- Negative component means opposite to positive axis direction.
- Final answers should include units where the quantity has units.
- Method marks reward correct vector relations even after arithmetic slips.
- Verify section points by checking the ratio along the segment.
- Verify proofs by testing with simple coordinates if time permits.
- Practise mixed questions: components, magnitude, unit vector, section formula.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Vector | ভেক্টর | Magnitude and direction |
| Scalar | স্কেলার | Magnitude only |
| Resultant | লব্ধি | Sum of vectors as one vector |
| Position vector | অবস্থান ভেক্টর | Vector from origin to point |
| Component | উপাংশ | Part along an axis |
| Unit vector | একক ভেক্টর | Magnitude $1$ |
| Magnitude | মান | Length of vector |
| Centroid | ভরকেন্দ্র | Average of vertex positions |

### Exam Tips
- Draw arrows with clear heads; direction errors are the most common loss of marks.
- Define position vectors and origin at the start of every proof.
- Simplify vector expressions by collecting $\mathbf{i}$ and $\mathbf{j}$ separately.
- Check unit vectors by confirming magnitude $1$.
- For parallel or collinear conclusions, show an explicit scalar multiple and a common point for collinearity.
- State geometric conclusions in words after the algebra.


### Practice Exercises
1. Classify mass, velocity, and distance as scalar or vector. **Answer:** Mass scalar; velocity vector; distance scalar.
2. Simplify $\overrightarrow{AB}+\overrightarrow{BD}+\overrightarrow{DC}$. **Answer:** $\overrightarrow{AD}+\overrightarrow{DC}=\overrightarrow{AC}$.
3. Simplify $\overrightarrow{XY}-\overrightarrow{ZY}$. **Answer:** $\overrightarrow{XY}+\overrightarrow{YZ}=\overrightarrow{XZ}$.
4. If $|\mathbf{a}|=7$, find $|-2\mathbf{a}|$. **Answer:** $14$.
5. Are $\mathbf{a}=3\mathbf{i}-\mathbf{j}$ and $\mathbf{b}=6\mathbf{i}-2\mathbf{j}$ parallel? **Answer:** Yes, $\mathbf{b}=2\mathbf{a}$.
6. $\mathbf{a}=4\mathbf{i}+2\mathbf{j}$, $\mathbf{b}=\mathbf{i}+5\mathbf{j}$. Find $\mathbf{a}-\mathbf{b}$. **Answer:** $3\mathbf{i}-3\mathbf{j}$.
7. Find magnitude of $9\mathbf{i}+12\mathbf{j}$. **Answer:** $\sqrt{81+144}=15$.
8. Find unit vector in direction of $5\mathbf{i}+12\mathbf{j}$. **Answer:** Magnitude $13$, so $\frac{5}{13}\mathbf{i}+\frac{12}{13}\mathbf{j}$.
9. Position vectors $\mathbf{a}=2\mathbf{i}+3\mathbf{j}$, $\mathbf{b}=6\mathbf{i}+7\mathbf{j}$. Find midpoint position vector. **Answer:** $4\mathbf{i}+5\mathbf{j}$.
10. $P$ divides $AB$ internally $1:3$, with $\mathbf{a}=0$, $\mathbf{b}=12\mathbf{i}+8\mathbf{j}$. Find $\overrightarrow{OP}$. **Answer:** $\frac{3(0)+1(12\mathbf{i}+8\mathbf{j})}{4}=3\mathbf{i}+2\mathbf{j}$.

### MCQ
1. Which is a vector quantity? a) Mass b) Speed c) Displacement d) Temperature
**Answer: c** — displacement has magnitude and direction.
2. $\overrightarrow{BA}$ equals: a) $-\overrightarrow{AB}$ b) $\overrightarrow{AB}$ c) $\mathbf{0}$ d) $2\overrightarrow{AB}$
**Answer: a** — reversing direction negates the vector.
3. $\overrightarrow{AB}+\overrightarrow{BC}$ equals: a) $\overrightarrow{BA}$ b) $\overrightarrow{AC}$ c) $\overrightarrow{CB}$ d) $\mathbf{0}$
**Answer: b** — triangle law, head-to-tail.
4. If $|\mathbf{v}|=6$, then $|-3\mathbf{v}|$ is: a) $-18$ b) $3$ c) $9$ d) $18$
**Answer: d** — magnitude multiplies by $|-3|=3$.
5. Which pair is parallel? a) $\mathbf{i}+\mathbf{j}$ and $\mathbf{i}-\mathbf{j}$ b) $2\mathbf{i}$ and $3\mathbf{j}$ c) $2\mathbf{i}+4\mathbf{j}$ and $\mathbf{i}+2\mathbf{j}$ d) $\mathbf{i}$ and $\mathbf{j}$
**Answer: c** — first vector is twice the second.
6. $\overrightarrow{AB}$ in position vectors $\mathbf{a},\mathbf{b}$ is: a) $\mathbf{a}+\mathbf{b}$ b) $\mathbf{b}-\mathbf{a}$ c) $\mathbf{a}-\mathbf{b}$ d) $\frac{\mathbf{a}+\mathbf{b}}{2}$
**Answer: b** — terminal minus initial.
7. Midpoint position vector of $AB$ is: a) $\frac{\mathbf{a}+\mathbf{b}}{2}$ b) $\mathbf{b}-\mathbf{a}$ c) $\mathbf{a}+\mathbf{b}$ d) $\frac{\mathbf{b}-\mathbf{a}}{2}$
**Answer: a** — average of position vectors.
8. Magnitude of $3\mathbf{i}-4\mathbf{j}$ is: a) $1$ b) $7$ c) $25$ d) $5$
**Answer: d** — $\sqrt{9+16}=5$.
9. Unit vector in direction of $10\mathbf{j}$ is: a) $10\mathbf{j}$ b) $\mathbf{j}$ c) $\mathbf{i}$ d) $-\mathbf{j}$
**Answer: b** — divide by magnitude $10$.
10. $(2\mathbf{i}+3\mathbf{j})+(\mathbf{i}-5\mathbf{j})$ equals: a) $3\mathbf{i}+8\mathbf{j}$ b) $\mathbf{i}-2\mathbf{j}$ c) $3\mathbf{i}-2\mathbf{j}$ d) $3\mathbf{i}+2\mathbf{j}$
**Answer: c** — add components separately.
11. Zero vector has: a) magnitude $0$ b) magnitude $1$ c) direction north d) magnitude $-1$
**Answer: a** — by definition $|\mathbf{0}|=0$.
12. Parallelogram law resultant is given by: a) a side b) the diagonal from common tail c) perimeter d) area
**Answer: b** — diagonal represents the sum.
13. If $\overrightarrow{MN}=\frac12\overrightarrow{BC}$, then $MN$ is: a) perpendicular to $BC$ b) equal to $BC$ c) twice $BC$ d) parallel to $BC$ and half its length
**Answer: d** — scalar multiple $\frac12$ gives parallel and half length.
14. Section formula internally $m:n$ is: a) $\frac{n\mathbf{a}+m\mathbf{b}}{m+n}$ b) $\frac{m\mathbf{a}+n\mathbf{b}}{m+n}$ c) $\mathbf{a}+\mathbf{b}$ d) $\frac{\mathbf{b}-\mathbf{a}}{m+n}$
**Answer: a** — weights are reversed.
15. $\mathbf{a}-\mathbf{b}$ equals: a) $\mathbf{b}-\mathbf{a}$ b) $\mathbf{a}+\mathbf{b}$ c) $\mathbf{a}+(-\mathbf{b})$ d) $\mathbf{0}$
**Answer: c** — subtraction adds the opposite vector.

### Short Questions
1. Define a vector. **Answer:** A quantity with both magnitude and direction.
2. When are two vectors equal? **Answer:** When they have the same magnitude and same direction.
3. State the triangle law. **Answer:** $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$ when placed head-to-tail.
4. What does multiplying by $-2$ do to a vector? **Answer:** Doubles magnitude and reverses direction.
5. Define position vector. **Answer:** Vector from a fixed origin to a point.
6. What are $\mathbf{i}$ and $\mathbf{j}$? **Answer:** Unit vectors in positive $x$- and $y$-directions.
7. How is a unit vector found? **Answer:** Divide the vector by its magnitude.
8. State the midpoint theorem in vector form. **Answer:** $\overrightarrow{MN}=\frac12\overrightarrow{BC}$ for midpoints $M,N$ of $AB,AC$.

### Creative Questions
**Creative Question 1**
Stimulus: Fictional practice — a boat displacement is $\mathbf{u}=3\mathbf{i}+4\mathbf{j}$ km, then a second displacement is $\mathbf{v}=5\mathbf{i}-4\mathbf{j}$ km.
a) Find $|\mathbf{u}|$. **Answer:** $\sqrt{9+16}=5$ km.
b) Find resultant displacement $\mathbf{u}+\mathbf{v}$. **Answer:** $8\mathbf{i}+0\mathbf{j}=8\mathbf{i}$ km, due east.
c) Find $\mathbf{u}-\mathbf{v}$ and its magnitude. **Answer:** $-2\mathbf{i}+8\mathbf{j}$; magnitude $\sqrt{4+64}=\sqrt{68}=2\sqrt{17}$ km.
d) Find a unit vector in the direction of $\mathbf{u}$ and explain its use. **Answer:** $\frac35\mathbf{i}+\frac45\mathbf{j}$. It keeps the direction of travel with magnitude $1$, useful for scaling to any distance in that direction.

**Creative Question 2**
Stimulus: Fictional practice — in triangle $ABC$, $M$ and $N$ are midpoints of $AB$ and $AC$. Position vectors of $A,B,C$ are $\mathbf{a},\mathbf{b},\mathbf{c}$.
a) Write position vectors of $M$ and $N$. **Answer:** $\overrightarrow{OM}=\frac{\mathbf{a}+\mathbf{b}}{2}$; $\overrightarrow{ON}=\frac{\mathbf{a}+\mathbf{c}}{2}$.
b) Find $\overrightarrow{MN}$. **Answer:** $\frac{\mathbf{a}+\mathbf{c}}{2}-\frac{\mathbf{a}+\mathbf{b}}{2}=\frac{\mathbf{c}-\mathbf{b}}{2}$.
c) Express $\overrightarrow{BC}$ and compare. **Answer:** $\overrightarrow{BC}=\mathbf{c}-\mathbf{b}$, so $\overrightarrow{MN}=\frac12\overrightarrow{BC}$.
d) State the geometric conclusion with reasons. **Answer:** A scalar multiple $\frac12$ means $MN$ is parallel to $BC$ and half its length. This proves the midpoint theorem.

**Creative Question 3**
Stimulus: Fictional practice — points $A$ and $B$ have position vectors $\mathbf{a}=2\mathbf{i}+2\mathbf{j}$ and $\mathbf{b}=10\mathbf{i}+6\mathbf{j}$. Point $P$ divides $AB$ internally in ratio $3:1$.
a) Find $\overrightarrow{AB}$ and its magnitude. **Answer:** $\overrightarrow{AB}=8\mathbf{i}+4\mathbf{j}$; magnitude $\sqrt{64+16}=\sqrt{80}=4\sqrt5$.
b) Find position vector of $P$. **Answer:** $\overrightarrow{OP}=\frac{1\mathbf{a}+3\mathbf{b}}{4}=\frac{(2+30)\mathbf{i}+(2+18)\mathbf{j}}{4}=8\mathbf{i}+5\mathbf{j}$.
c) Find $\overrightarrow{AP}$ and show it is $\frac34\overrightarrow{AB}$. **Answer:** $\overrightarrow{AP}=(8-2)\mathbf{i}+(5-2)\mathbf{j}=6\mathbf{i}+3\mathbf{j}=\frac34(8\mathbf{i}+4\mathbf{j})$. Yes.
d) A second point $Q$ is the midpoint of $AB$. Find $\overrightarrow{PQ}$ and interpret. **Answer:** $\overrightarrow{OQ}=\frac{\mathbf{a}+\mathbf{b}}{2}=6\mathbf{i}+4\mathbf{j}$. $\overrightarrow{PQ}=(6-8)\mathbf{i}+(4-5)\mathbf{j}=-2\mathbf{i}-\mathbf{j}$, pointing back from $P$ toward $A$, with magnitude $\sqrt5$, one quarter of $|AB|=4\sqrt5$.
