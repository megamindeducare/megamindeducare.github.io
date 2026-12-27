# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 1: Set and Function

### Editorial Note
আসসালামু আলাইকুম। This chapter is an original explanation written for Megamind learners. It is not copied or translated from any textbook or from the Bangla Version material. The main language is English, with Bangla support notes to help understanding. Status: **qc** — not verified. Printed textbook pages are unverified. We respect all religions and all people with equal dignity; there is no place for bullying in learning. Everyone may ask questions freely and learn at their own pace.

### Chapter Introduction
Almost every branch of mathematics begins with grouping things carefully. A collection of students in a class, the prime numbers below twenty, or all points on a line — each is a set when its members are clearly decided. Once we can describe sets, we can combine them, compare them, and build relations between them. A special kind of relation, called a function, then becomes the engine of algebra, geometry, calculus, and science: it turns each input into exactly one output, just as a machine turns raw material into a finished product. In this chapter we move step by step from sets to functions and their graphs, always checking examples by hand.

> Bangla support: সেট মানে স্পষ্টভাবে নির্ধারিত বস্তুর সংগ্রহ। ফাংশন হলো এমন সম্পর্ক যেখানে প্রতিটি ইনপুটের জন্য ঠিক একটি আউটপুট থাকে।

### Learning Outcomes
1. Describe a set in roster form and set-builder form and convert between them.
2. Identify finite, infinite, empty, equal, equivalent, and universal sets.
3. Find subsets and the power set of a set and count them using $2^n$.
4. Perform union, intersection, difference, and complement, and show them in Venn diagrams.
5. Apply De Morgan's laws and form the Cartesian product of two sets.
6. Recognise a relation and state its domain and range.
7. Decide whether a relation is a function and find its domain, range, and values.
8. Classify functions, find an inverse function, and sketch simple graphs.

### Lesson 1: Sets and Ways of Writing Sets
**Objective:** To decide whether a collection is a set and to write it in roster and set-builder form.

**Key Words**
- Set — সেট — a well-defined collection of distinct objects.
- Element — উপাদান — a member of a set, written with $\in$.
- Roster form — তালিকা পদ্ধতি — listing all elements inside braces.
- Set-builder form — সেট গঠন পদ্ধতি — describing elements by a property.
- Well-defined — সুসংজ্ঞায়িত — membership can be decided without doubt.

**Explanation**
A set must be well-defined: for any object we must be able to say clearly whether it belongs or not. "The vowels of the English alphabet" is a set, but "the beautiful flowers" is not, because beauty is a matter of opinion. Elements are written once only, and their order does not matter, so $\{1,2,3\}=\{3,1,2\}$. We write $2\in\{1,2,3\}$ for membership and $5\notin\{1,2,3\}$ for non-membership. In roster form we list the elements; in set-builder form we give a rule, such as $\{x: x \text{ is even and } 0<x<10\}$, read as "the set of all $x$ such that...". Roster form is best for small finite sets, while set-builder form can describe infinite sets compactly.

| Form | Example | Best used when |
|---|---|---|
| Roster | $\{2,4,6,8\}$ | Few elements, easy to list |
| Set-builder | $\{x: x=2k, k\in\mathbb{Z}\}$ | Many or infinite elements |
| Verbal | Even numbers below 10 | Giving the idea first |

> Bangla support: উপাদান একবারই লেখা হয়, ক্রম বদলালে সেট বদলায় না। $\in$ মানে "এর উপাদান"।

> **Definition Box:** A set is a well-defined collection of distinct objects, called its elements. If $a$ is an element of $A$, we write $a\in A$.

**Worked Examples** *(Fictional practice)*
1. Write in roster form: $A=\{x: x \text{ is a prime number less than } 12\}$.
   Solution: Primes below 12 are 2, 3, 5, 7, 11. So $A=\{2,3,5,7,11\}$.
   **Answer:** $A=\{2,3,5,7,11\}$.
2. Write in set-builder form: $B=\{1,4,9,16,25\}$.
   Solution: Each element is a square: $1^2,2^2,3^2,4^2,5^2$. So $B=\{x^2: x\in\mathbb{N}, 1\le x\le 5\}$.
   **Answer:** $B=\{x^2: x\in\mathbb{N}, 1\le x\le 5\}$.
3. Is $\{a,b,a,c\}$ equal to $\{c,b,a\}$?
   Solution: Remove the repeated $a$: first set is $\{a,b,c\}$. Order does not matter, so they are equal.
   **Answer:** Yes, they are equal.

**svg-spec:** Three labelled circles as containers with dots inside: first circle labelled "roster {2,4,6}", second "set-builder {x: x even}", third with a question mark for "beautiful flowers — not well-defined"; symbolic only, no person.

**Safe Practical Activity:** With a partner, sort 12 number cards into "prime" and "not prime" piles, then write both sets in roster form and check each other's membership decisions respectfully.

**⚠ Common Mistakes**
- Writing an element twice in roster form.
- Forgetting braces, so $2,4,6$ is not shown as a set.
- Calling a vague collection a set.

**Try Yourself:** Write $\{x: x \text{ is a multiple of } 3, 0<x<15\}$ in roster form. **Answer:** $\{3,6,9,12\}$.

### Lesson 2: Types of Sets, Subsets and Power Set
**Objective:** To classify sets and to list subsets and the power set.

**Key Words**
- Empty set — ফাঁকা সেট — the set with no elements, $\emptyset$.
- Universal set — সার্বিক সেট — the set containing all elements under discussion, $U$.
- Subset — উপসেট — every element of $A$ is in $B$, written $A\subseteq B$.
- Power set — শক্তি সেট — the set of all subsets of a set, $P(A)$.
- Equivalent sets — সমতুল্য সেট — sets with the same number of elements.

**Explanation**
A finite set has a countable number of elements; an infinite set does not end, like $\mathbb{N}=\{1,2,3,\dots\}$. The empty set $\emptyset$ (also $\{\}$) has zero elements — note that $\{\emptyset\}$ is not empty, it has one element. Two sets are equal when they have exactly the same elements; they are equivalent when they merely have the same count, written $n(A)=n(B)$. If every element of $A$ lies in $B$, then $A$ is a subset of $B$. Every set is a subset of itself, and $\emptyset$ is a subset of every set. The power set $P(A)$ collects all subsets; if $n(A)=n$, then $n(P(A))=2^n$, because each element independently chooses "in" or "out".

| Type | Symbol/example | $n(A)$ |
|---|---|---|
| Empty | $\emptyset$ | 0 |
| Finite | $\{a,b,c\}$ | 3 |
| Infinite | $\mathbb{Z}$ | not finite |
| Universal | $U=\{1,\dots,10\}$ | 10 here |

> Bangla support: $\emptyset$ আর $\{\emptyset\}$ এক নয়। $n$টি উপাদান থাকলে উপসেট হয় $2^n$টি।

> **Formula Box:** If $n(A)=n$, the number of subsets of $A$ is $2^n$, and the number of proper subsets is $2^n-1$.

**Worked Examples** *(Fictional practice)*
1. List all subsets of $A=\{p,q\}$.
   Solution: $\emptyset, \{p\}, \{q\}, \{p,q\}$ — that is $2^2=4$ subsets.
   **Answer:** $P(A)=\{\emptyset,\{p\},\{q\},\{p,q\}\}$.
2. How many proper subsets has a set with 5 elements?
   Solution: Total subsets $2^5=32$; remove the set itself: $32-1=31$.
   **Answer:** 31 proper subsets.
3. Are $A=\{1,2,3\}$ and $B=\{x,y,z\}$ equal or equivalent?
   Solution: Elements differ, so not equal; both have 3 elements, so equivalent.
   **Answer:** Equivalent but not equal.

**svg-spec:** A big rectangle labelled $U$ containing a circle $A$ with dots 1,2,3 and one dot 4 outside the circle but inside the rectangle; symbolic only, no person.

**Safe Practical Activity:** Take 3 coins; list every possible selection of coins (including none) on paper and match your list with $2^3=8$.

**⚠ Common Mistakes**
- Saying $\{\emptyset\}$ is empty.
- Confusing equal with equivalent.
- Forgetting $\emptyset$ and the full set among subsets.

**Try Yourself:** How many subsets has $\{a,b,c,d\}$? **Answer:** $2^4=16$.

### Lesson 3: Set Operations and Venn Diagrams
**Objective:** To find union, intersection, difference, and complement, and to display them with Venn diagrams.

**Key Words**
- Union — সংযোগ — elements in $A$ or $B$ or both, $A\cup B$.
- Intersection — ছেদ — elements common to $A$ and $B$, $A\cap B$.
- Difference — অন্তর — elements in $A$ but not $B$, $A-B$.
- Complement — পূরক — elements of $U$ not in $A$, $A'$.
- Disjoint — বিচ্ছিন্ন — sets with no common element.

**Explanation**
Set operations build new sets from old ones. The union $A\cup B$ gathers everything that is in at least one set; the intersection $A\cap B$ keeps only the overlap. The difference $A-B$ removes from $A$ anything that also lies in $B$, and order matters: $A-B\ne B-A$ in general. The complement $A'$ depends on the chosen universal set $U$: it is $U-A$. A Venn diagram draws $U$ as a rectangle and sets as overlapping circles, so each region shows one combination of membership. Counting follows $n(A\cup B)=n(A)+n(B)-n(A\cap B)$, because the overlap is counted twice and must be corrected once.

| Operation | Symbol | Meaning |
|---|---|---|
| Union | $A\cup B$ | in $A$ or $B$ (or both) |
| Intersection | $A\cap B$ | in both $A$ and $B$ |
| Difference | $A-B$ | in $A$, not in $B$ |
| Complement | $A'$ | in $U$, not in $A$ |

> Bangla support: সংযোগে সবাই আসে, ছেদে শুধু সাধারণ অংশ থাকে। পূরক সবসময় $U$-এর সাপেক্ষে।

> **Formula Box:** $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.

**Worked Examples** *(Fictional practice)*
1. $U=\{1,2,3,4,5,6\}$, $A=\{1,2,3,4\}$, $B=\{3,4,5\}$. Find $A\cup B$, $A\cap B$, $A-B$, $A'$.
   Solution: $A\cup B=\{1,2,3,4,5\}$; $A\cap B=\{3,4\}$; $A-B=\{1,2\}$; $A'=U-A=\{5,6\}$.
   **Answer:** $\{1,2,3,4,5\}$, $\{3,4\}$, $\{1,2\}$, $\{5,6\}$.
2. In a class of 40, 25 like mathematics, 20 like science, 10 like both. How many like at least one?
   Solution: $25+20-10=35$.
   **Answer:** 35 students.
3. If $n(A)=12$, $n(B)=9$, $n(A\cap B)=4$, find $n(A\cup B)$.
   Solution: $12+9-4=17$.
   **Answer:** 17.

**svg-spec:** Two overlapping circles labelled A and B inside a rectangle U; the lens region shaded dark, the rest of both circles shaded light, numbers 1,2 in A only, 3,4 in overlap, 5 in B only, 6 outside; symbolic only, no person.

**Safe Practical Activity:** Draw a Venn diagram for your class's two favourite subjects using anonymous counts only, and verify the total matches the class size.

**⚠ Common Mistakes**
- Adding $n(A)+n(B)$ without subtracting the overlap.
- Treating $A-B$ and $B-A$ as the same.
- Finding complement without stating $U$.

**Try Yourself:** $A=\{2,4,6\}$, $B=\{4,6,8\}$; find $A\cap B$. **Answer:** $\{4,6\}$.


### Lesson 4: De Morgan's Laws, Cartesian Product and Relations
**Objective:** To use De Morgan's laws, form ordered pairs, and describe relations.

**Key Words**
- Ordered pair — ক্রমজোড় — $(a,b)$ where order matters.
- Cartesian product — কার্তেসীয় গুণজ — all ordered pairs from $A$ and $B$, $A\times B$.
- Relation — সম্পর্ক — a subset of $A\times B$.
- Domain — ডোমেন — set of first components of a relation.
- Range — রেঞ্জ — set of second components of a relation.

**Explanation**
De Morgan's laws connect complement with union and intersection: $(A\cup B)'=A'\cap B'$ and $(A\cap B)'=A'\cup B'$. In words, "not (A or B)" means "not A and not B". An ordered pair $(a,b)$ keeps order, so $(2,3)\ne(3,2)$. The Cartesian product $A\times B$ contains every ordered pair with first component from $A$ and second from $B$; its size is $n(A)\times n(B)$. A relation from $A$ to $B$ is any subset of $A\times B$ — for example "is less than". Its domain collects the first components that actually appear, and its range the second components.

| Idea | Example | Size/note |
|---|---|---|
| $A\times B$ | $A=\{1,2\}, B=\{x,y\}$ gives 4 pairs | $2\times2=4$ |
| Relation $R$ | $\{(1,x),(2,y)\}\subseteq A\times B$ | subset |
| Domain | $\{1,2\}$ | first components |
| Range | $\{x,y\}$ | second components |

> Bangla support: ক্রমজোড়ে ক্রম গুরুত্বপূর্ণ। সম্পর্ক হলো $A\times B$-এর যেকোনো উপসেট।

> **Formula Box:** $(A\cup B)'=A'\cap B'$ and $(A\cap B)'=A'\cup B'$; $n(A\times B)=n(A)\cdot n(B)$.

**Worked Examples** *(Fictional practice)*
1. $U=\{1,2,3,4,5\}$, $A=\{1,2\}$, $B=\{2,3\}$. Verify $(A\cup B)'=A'\cap B'$.
   Solution: $A\cup B=\{1,2,3\}$, so $(A\cup B)'=\{4,5\}$. $A'=\{3,4,5\}$, $B'=\{1,4,5\}$, intersection $=\{4,5\}$. Equal, verified.
   **Answer:** Both sides equal $\{4,5\}$.
2. $A=\{1,2\}$, $B=\{a,b,c\}$. Write $A\times B$.
   Solution: $(1,a),(1,b),(1,c),(2,a),(2,b),(2,c)$ — $2\times3=6$ pairs.
   **Answer:** $A\times B=\{(1,a),(1,b),(1,c),(2,a),(2,b),(2,c)\}$.
3. $R=\{(1,2),(2,4),(3,6)\}$. Find domain and range.
   Solution: First components $\{1,2,3\}$; second $\{2,4,6\}$.
   **Answer:** Domain $\{1,2,3\}$, range $\{2,4,6\}$.

**svg-spec:** A grid of dots with rows labelled 1,2 and columns a,b,c showing six ordered pairs, beside two overlapping circles with the outside region shaded for $(A\cup B)'$; symbolic only, no person.

**Safe Practical Activity:** Using two dice (or number cards 1–3), list all ordered pairs and mark those where the first number is smaller; state the domain and range.

**⚠ Common Mistakes**
- Writing $(A\cup B)'=A'\cup B'$ (wrong pairing).
- Treating $(a,b)$ and $(b,a)$ as equal.
- Taking domain as all of $A$ even if some element never appears.

**Try Yourself:** If $n(A)=3$ and $n(B)=4$, find $n(A\times B)$. **Answer:** $3\times4=12$.

### Lesson 5: Functions, Domain and Range
**Objective:** To recognise functions and to find domain, range, and function values.

**Key Words**
- Function — ফাংশন — relation where each input has exactly one output.
- Input — ইনপুট — the value put into a function, $x$.
- Output — আউটপুট — the resulting value, $f(x)$.
- Vertical line test — উল্লম্ব রেখা পরীক্ষা — a graph is a function if no vertical line meets it twice.
- Codomain — সহ-ডোমেন — the set of possible outputs declared for the function.

**Explanation**
A function $f$ from $A$ to $B$ assigns to every element of $A$ exactly one element of $B$. We write $y=f(x)$ and read "$f$ of $x$". Two failures are possible: an input with no output, or an input with two outputs — either one destroys functionhood. On a graph, the vertical line test detects the second failure. For a formula, the domain is restricted by algebra: denominators cannot be zero and square roots of negative numbers are not real. The range is the set of outputs actually produced. To evaluate $f(3)$, replace every $x$ by 3 and simplify carefully.

| Relation | Function? | Reason |
|---|---|---|
| $\{(1,2),(2,3),(3,4)\}$ | Yes | each input once |
| $\{(1,2),(1,3)\}$ | No | input 1 has two outputs |
| $y=x^2$ | Yes | each $x$ gives one $y$ |
| $x=y^2$ | No | $x=4$ gives $y=2$ and $y=-2$ |

> Bangla support: প্রতিটি ইনপুটের ঠিক একটি আউটপুট থাকলেই ফাংশন। ভগ্নাংশের হর শূন্য হতে পারে না।

> **Definition Box:** $f:A\to B$ is a function if every $a\in A$ is paired with exactly one $b\in B$, written $b=f(a)$.

**Worked Examples** *(Fictional practice)*
1. $f(x)=2x+3$. Find $f(4)$ and $f(-1)$.
   Solution: $f(4)=2(4)+3=11$; $f(-1)=2(-1)+3=1$.
   **Answer:** $f(4)=11$, $f(-1)=1$.
2. Find the domain of $g(x)=\dfrac{5}{x-2}$.
   Solution: Denominator zero when $x=2$, so exclude 2. Domain: all real $x\ne2$.
   **Answer:** $\{x\in\mathbb{R}: x\ne2\}$.
3. Is $R=\{(2,5),(3,5),(4,7)\}$ a function? Give domain and range.
   Solution: Inputs 2,3,4 each appear once, so yes. Domain $\{2,3,4\}$, range $\{5,7\}$ (5 listed once).
   **Answer:** Yes; domain $\{2,3,4\}$, range $\{5,7\}$.

**svg-spec:** A machine box labelled $f(x)=2x+3$ with arrow in marked $x=4$ and arrow out marked $11$, plus a small graph with a vertical dashed line crossing a parabola once; symbolic only, no person.

**Safe Practical Activity:** Make a table for $f(x)=x+7$ for $x=0$ to $5$, plot the points, and check with a ruler held vertically that each $x$ meets one point.

**⚠ Common Mistakes**
- Allowing one input to have two outputs.
- Including a value that makes a denominator zero.
- Repeating a value in the range list.

**Try Yourself:** If $f(x)=x^2-1$, find $f(3)$. **Answer:** $9-1=8$.

### Lesson 6: Types of Functions, Inverse Functions and Graphs
**Objective:** To classify functions, find inverses, and sketch graphs.

**Key Words**
- One-to-one — এক-এক — different inputs give different outputs.
- Onto — সার্বিক (onto) — every codomain element is hit.
- Inverse function — বিপরীত ফাংশন — $f^{-1}$ undoing $f$.
- Constant function — ধ্রুব ফাংশন — same output for all inputs.
- Identity function — অভেদ ফাংশন — $f(x)=x$.

**Explanation**
A function is one-to-one (injective) if no output is repeated; onto (surjective) if the range equals the codomain; bijective if both. Only bijective functions have an inverse function $f^{-1}$ that swaps inputs and outputs, satisfying $f^{-1}(f(x))=x$. To find an inverse formula, write $y=f(x)$, swap $x$ and $y$, then solve for $y$. Graphs mirror this: the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y=x$. Common shapes: constant $y=c$ (horizontal line), identity $y=x$ (diagonal), linear $y=mx+c$ (straight line), quadratic $y=x^2$ (parabola opening upward, vertex at origin).

| Type | Example | Graph feature |
|---|---|---|
| Constant | $f(x)=5$ | horizontal line |
| Identity | $f(x)=x$ | line at $45^\circ$ |
| Linear | $f(x)=2x+1$ | straight line, slope 2 |
| Quadratic | $f(x)=x^2$ | parabola, minimum at $(0,0)$ |

> Bangla support: বিপরীত ফাংশন পেতে $x$ ও $y$ বদলে $y$-এর জন্য সমাধান করো। $f^{-1}$ মানে $1/f$ নয়।

> **Formula Box:** If $y=f(x)$ is bijective, swap $x\leftrightarrow y$ and solve for $y$ to get $y=f^{-1}(x)$.

**Worked Examples** *(Fictional practice)*
1. Find the inverse of $f(x)=3x-6$.
   Solution: $y=3x-6$; swap: $x=3y-6$; $3y=x+6$; $y=\dfrac{x+6}{3}$.
   **Answer:** $f^{-1}(x)=\dfrac{x+6}{3}$.
2. Check: $f(4)=3(4)-6=6$; $f^{-1}(6)=\dfrac{6+6}{3}=4$. The inverse undoes $f$.
   **Answer:** Verified, $f^{-1}(f(4))=4$.
3. Is $f(x)=x^2$ on $\mathbb{R}$ one-to-one?
   Solution: $f(2)=4$ and $f(-2)=4$; same output from different inputs, so no.
   **Answer:** Not one-to-one on $\mathbb{R}$.

**svg-spec:** Coordinate axes with line $y=2x+1$, its inverse $y=(x-1)/2$, and dashed line $y=x$ between them showing mirror symmetry; symbolic only, no person.

**Safe Practical Activity:** Plot $y=x+2$ and $y=x-2$ on graph paper for $x=-2$ to $2$ and observe the mirror pattern across $y=x$.

**⚠ Common Mistakes**
- Reading $f^{-1}(x)$ as $\dfrac{1}{f(x)}$.
- Claiming $x^2$ is one-to-one on all reals.
- Forgetting to swap before solving for the inverse.

**Try Yourself:** Find the inverse of $f(x)=x+9$. **Answer:** $f^{-1}(x)=x-9$.

### Chapter Summary
This chapter built the language of grouping and mapping.
Sets describe well-defined collections in roster or set-builder form.
Operations combine sets, and Venn diagrams make counting visible.
Relations connect two sets through ordered pairs.
Functions add the one-output rule that powers later mathematics.
Graphs turn that rule into a picture we can read at a glance. Subsets and power sets follow the $2^n$ counting rule. Union, intersection, difference, and complement combine sets, Venn diagrams display them, and De Morgan's laws link complement with the other operations. Ordered pairs build the Cartesian product, whose subsets are relations. A function is a relation giving each input exactly one output, with domain, range, types, inverse, and graph completing the picture.

### Revision Notes
- $\emptyset\ne\{\emptyset\}$; subsets of an $n$-element set: $2^n$.
- Proper subsets of an $n$-element set: $2^n-1$.
- $\emptyset$ is a subset of every set; every set is a subset of itself.
- Equal sets have identical elements; equivalent sets only share the count.
- $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.
- For three sets, add singles, subtract pairwise overlaps, add back the triple overlap.
- $A-B$ keeps elements of $A$ outside $B$; order matters.
- Complement $A'=U-A$ always depends on the universal set $U$.
- $(A\cup B)'=A'\cap B'$; $(A\cap B)'=A'\cup B'$.
- Disjoint sets satisfy $A\cap B=\emptyset$.
- Ordered pairs keep order: $(a,b)\ne(b,a)$ unless $a=b$.
- $n(A\times B)=n(A)n(B)$; relation $\subseteq A\times B$.
- Domain of a relation: first components that appear.
- Range of a relation: second components that appear, listed once.
- Function: one output per input; exclude zeros of denominators.
- Square-root functions need a non-negative expression inside the root.
- Vertical line test: a vertical line may meet a function graph at most once.
- One-to-one: no output is repeated.
- Onto: range equals codomain; bijective means both.
- Inverse: swap $x,y$, solve; graph reflects in $y=x$.
- $f^{-1}$ is not $\dfrac1f$.
- Constant graph: horizontal; identity graph: line $y=x$.
- Linear graph: straight line; quadratic graph: parabola.
- Always verify counting answers against the total in $U$.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Set | সেট | well-defined collection |
| Subset | উপসেট | all elements inside another set |
| Power set | শক্তি সেট | set of all subsets |
| Union | সংযোগ | in either set |
| Intersection | ছেদ | in both sets |
| Complement | পূরক | in $U$ but not in the set |
| Relation | সম্পর্ক | subset of $A\times B$ |
| Function | ফাংশন | one output per input |
| Domain | ডোমেন | allowed inputs |
| Range | রেঞ্জ | actual outputs |
| Inverse | বিপরীত | function that undoes another |
| Element | উপাদান | member of a set |
| Roster form | তালিকা পদ্ধতি | listing all elements |
| Set-builder form | সেট গঠন পদ্ধতি | describing by a property |
| Empty set | ফাঁকা সেট | set with no elements |
| Universal set | সার্বিক সেট | all elements under discussion |
| Disjoint | বিচ্ছিন্ন | no common element |
| Ordered pair | ক্রমজোড় | pair where order matters |
| Cartesian product | কার্তেসীয় গুণজ | all ordered pairs from two sets |
| One-to-one | এক-এক | different inputs, different outputs |
| Onto | সার্বিক (onto) | range equals codomain |
| Constant function | ধ্রুব ফাংশন | same output always |
| Identity function | অভেদ ফাংশন | $f(x)=x$ |

### Exam Tips
- State the universal set before finding a complement.
- In counting problems, draw the Venn diagram and fill the overlap first.
- For domain questions, check denominators and square roots.
- Verify an inverse by composing: $f^{-1}(f(x))$ must give $x$.
- List range values once only, in increasing order.
- Read "or" as union and "and" as intersection in word problems.
- "Neither" means the complement of the union.
- "Only A" means $A-B$; shade it before counting.
- Check that region counts add up to $n(U)$.
- When listing subsets, go by size: empty, singletons, pairs, and so on.
- Count subsets first with $2^n$ so you know when the list is complete.
- For Cartesian products, fix the first component and cycle the second.
- In relation questions, separate domain and range before judging functionhood.
- A repeated output is allowed in a function; a repeated input with different outputs is not.
- Substitute with brackets, especially for negative inputs.
- Sketch quick graphs with a table of at least three points.
- Mark intercepts and vertex on quadratic sketches.
- State domain and range in set notation when the question asks formally.
- In MCQ, eliminate options that repeat an element inside a set.
- Keep notation clean: braces for sets, brackets for ordered pairs.
- Leave one minute at the end to re-check signs and counts.


### Practice Exercises
1. Write $\{x: x \text{ is odd}, 0<x<10\}$ in roster form. **Answer:** $\{1,3,5,7,9\}$.
2. List all subsets of $\{m,n\}$. **Answer:** $\emptyset,\{m\},\{n\},\{m,n\}$.
3. $A=\{1,2,3,4\}$, $B=\{2,4,6\}$; find $A\cup B$ and $A\cap B$. **Answer:** $\{1,2,3,4,6\}$ and $\{2,4\}$.
4. $U=\{1,\dots,8\}$, $A=\{2,4,6,8\}$; find $A'$. **Answer:** $\{1,3,5,7\}$.
5. How many proper subsets has a 6-element set? **Answer:** $2^6-1=63$.
6. $A=\{a,b\}$, $B=\{1,2,3\}$; write $B\times A$. **Answer:** $\{(1,a),(1,b),(2,a),(2,b),(3,a),(3,b)\}$.
7. $f(x)=4x-5$; find $f(2)$ and $f(0)$. **Answer:** $f(2)=3$, $f(0)=-5$.
8. Find the domain of $\dfrac{1}{x+3}$. **Answer:** all real $x\ne-3$.
9. Find the inverse of $f(x)=2x+8$. **Answer:** $f^{-1}(x)=\dfrac{x-8}{2}$.
10. In a group of 50, 30 play cricket, 25 play football, 15 play both. How many play neither? **Answer:** $50-(30+25-15)=10$.

### MCQ
1. Which collection is a set? a) beautiful songs b) prime numbers below 10 c) tall students d) good books
   **Answer: b** — membership is decidable without opinion.
2. $n(P(A))$ when $n(A)=4$ is: a) 8 b) 12 c) 16 d) 4
   **Answer: c** — $2^4=16$.
3. If $A=\{1,2\}$, $B=\{2,3\}$, then $A\cap B$ is: a) $\{2\}$ b) $\{1,2,3\}$ c) $\{1\}$ d) $\emptyset$
   **Answer: a** — only 2 is common.
4. The empty set is a subset of: a) no set b) only itself c) only finite sets d) every set
   **Answer: d** — $\emptyset\subseteq A$ for all $A$.
5. $(A\cap B)'$ equals: a) $A'\cap B'$ b) $A'\cup B'$ c) $A\cup B$ d) $A'\cap B$
   **Answer: b** — De Morgan's second law.
6. If $n(A)=2$, $n(B)=5$, then $n(A\times B)$ is: a) 10 b) 7 c) 25 d) 3
   **Answer: a** — $2\times5=10$.
7. Which relation is a function? a) $\{(1,2),(1,3)\}$ b) $\{(2,1),(2,2)\}$ c) $\{(1,2),(2,2)\}$ d) $\{(3,1),(3,1),(3,2)\}$
   **Answer: c** — each input appears once.
8. Domain of $f(x)=\dfrac{3}{x-5}$ excludes: a) 3 b) 0 c) $-5$ d) 5
   **Answer: d** — denominator zero at $x=5$.
9. If $f(x)=x^2+1$, then $f(-2)$ is: a) 5 b) 3 c) $-3$ d) 1
   **Answer: a** — $(-2)^2+1=5$.
10. Inverse of $f(x)=x-7$ is: a) $x-7$ b) $x+7$ c) $7-x$ d) $\dfrac{1}{x-7}$
    **Answer: b** — adding 7 undoes subtracting 7.
11. $A-B$ when $A=\{1,2,3\}$, $B=\{3,4\}$ is: a) $\{3\}$ b) $\{4\}$ c) $\{1,2\}$ d) $\{1,2,3,4\}$
    **Answer: c** — remove 3 from $A$.
12. Which function is one-to-one on $\mathbb{R}$? a) $x^2$ b) $|x|$ c) $5$ d) $2x+1$
    **Answer: d** — a non-horizontal line never repeats outputs.
13. $n(A)=15$, $n(B)=10$, $n(A\cap B)=6$ gives $n(A\cup B)=$ a) 19 b) 25 c) 31 d) 9
    **Answer: a** — $15+10-6=19$.
14. The graph of $y=x^2$ is a: a) straight line b) parabola c) circle d) horizontal line
    **Answer: b** — quadratic graphs are parabolas.
15. Range of $\{(1,4),(2,4),(3,9)\}$ is: a) $\{1,2,3\}$ b) $\{4,4,9\}$ c) $\{4,9\}$ d) $\{1,4\}$
    **Answer: c** — second components, listed once.

### Short Questions
1. Why is "the set of kind people" not a set? **Answer:** Kindness has no clear test, so membership is not well-defined.
2. Distinguish equal and equivalent sets. **Answer:** Equal sets share all elements; equivalent sets only share the count.
3. State De Morgan's laws. **Answer:** $(A\cup B)'=A'\cap B'$ and $(A\cap B)'=A'\cup B'$.
4. When are two sets disjoint? **Answer:** When $A\cap B=\emptyset$.
5. What makes a relation a function? **Answer:** Every input has exactly one output.
6. Why does $f(x)=\sqrt{x}$ have domain $x\ge0$ in reals? **Answer:** Negative numbers have no real square root.
7. What is a bijective function? **Answer:** One that is both one-to-one and onto.
8. How are graphs of $f$ and $f^{-1}$ related? **Answer:** They are mirror images in the line $y=x$.

### Creative Questions
1. **Stimulus:** In a fictional class survey, $U$ has 60 students; 35 chose Mathematics, 28 chose Science, and 13 chose both.
   a) How many chose at least one subject? **Answer:** $35+28-13=50$.
   b) How many chose only Mathematics? **Answer:** $35-13=22$.
   c) How many chose only Science? **Answer:** $28-13=15$.
   d) How many chose neither? **Answer:** $60-50=10$. Check: $22+15+13+10=60$. ✓
2. **Stimulus:** A fictional machine follows $f(x)=5x-10$, where $x$ is the input number.
   a) Find $f(3)$. **Answer:** $15-10=5$.
   b) Find $x$ when $f(x)=20$. **Answer:** $5x=30$, so $x=6$.
   c) Find $f^{-1}(x)$. **Answer:** Swap and solve: $f^{-1}(x)=\dfrac{x+10}{5}$.
   d) Verify $f^{-1}(f(3))=3$. **Answer:** $f(3)=5$; $f^{-1}(5)=\dfrac{15}{5}=3$. ✓
3. **Stimulus:** Let $A=\{1,2,3\}$ and $B=\{4,5\}$ be fictional sets, and $R=\{(1,4),(2,5),(3,5)\}$.
   a) Find $n(A\times B)$. **Answer:** $3\times2=6$.
   b) Is $R$ a relation from $A$ to $B$? **Answer:** Yes, $R\subseteq A\times B$.
   c) Is $R$ a function? Give domain and range. **Answer:** Yes; domain $\{1,2,3\}$, range $\{4,5\}$.
   d) How many subsets does $A$ have? List the 2-element ones. **Answer:** $2^3=8$; $\{1,2\},\{1,3\},\{2,3\}$.

