# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 14: Probability

### Editorial Note
আসসালামু আলাইকুম। This chapter is original writing prepared for learning; it is not copied or translated from any textbook. Explanations are in English with Bangla support so that English Version learners can build both mathematical and language confidence. Status: qc (quality-checked draft), not verified against a printed edition; printed pages unverified. All examples are fictional practice in classroom contexts only (coins, dice, cards, coloured balls for counting). We do not encourage gambling. We respect all religions, treat every learner with equal dignity, and allow no bullying, mockery, or exclusion in classroom discussion.

### Chapter Introduction
Probability measures uncertainty with numbers between 0 and 1. Will rain interrupt a school picnic? Which colour ball will be drawn from a bag in a class experiment? We cannot know one outcome in advance, but we can count possibilities fairly when outcomes are equally likely. This chapter defines sample space and events, builds classical probability, addition and multiplication rules, tree diagrams, and counting tools — permutations and combinations — that make larger problems manageable. Careful counting and clear language are the heart of the subject.
> Bangla support: সম্ভাবনা ০ থেকে ১-এর মধ্যে অনিশ্চয়তা মাপে। সমসম্ভাব্য ফলাফল গুনে আমরা সম্ভাবনা বের করি।

### Learning Outcomes
By the end of this chapter, learners will be able to:
1. List sample spaces and events for coins, dice, cards, and balls.
2. Calculate classical probability and its complement.
3. Use addition rule for mutually exclusive and general events.
4. Use multiplication rule for independent and dependent events.
5. Draw and read tree diagrams for two-stage experiments.
6. Count arrangements using permutations.
7. Count selections using combinations.
8. Solve probability problems combining counting with probability rules.

### Lesson 1: Sample Space, Events and Classical Probability
**Objective:** Define sample space, event, and classical probability for equally likely outcomes.
**Key Words**
- Experiment — পরীক্ষা — a process with uncertain outcome, e.g., tossing a coin.
- Sample space — নমুনা ক্ষেত্র — set of all possible outcomes, S.
- Event — ঘটনা — a subset of sample space.
- Equally likely — সমসম্ভাব্য — each outcome has same chance.
- Favourable outcome — অনুকূল ফলাফল — outcome belonging to the event.

**Explanation**
For a fair coin, S = {H, T}, n(S)=2. For a fair die, S={1,2,3,4,5,6}. For two coins, S={HH, HT, TH, TT}, n(S)=4 — note HT and TH are different outcomes. Classical probability: P(E)=n(E)/n(S), valid when outcomes are equally likely. Always 0 ≤ P(E) ≤ 1. P(certain)=1, P(impossible)=0. Complement: P(not E)=1−P(E), often the fastest route.

| Experiment | n(S) | Example event | P(E) |
|---|---|---|---|
| One coin | 2 | Head | 1/2 |
| One die | 6 | Even {2,4,6} | 3/6=1/2 |
| Two coins | 4 | Exactly one head {HT,TH} | 2/4=1/2 |
| One card from 52 | 52 | Ace (4 aces) | 4/52=1/13 |

A standard pack: 52 cards, 4 suits (hearts, diamonds red; spades, clubs black), 13 ranks each, 4 aces, 12 face cards (J,Q,K in each suit). We use cards only as a counting classroom model.
> Bangla support: P(E) = অনুকূল ফলাফল ÷ মোট ফলাফল, যখন সব ফলাফল সমসম্ভাব্য। বিপরীত ঘটনার সম্ভাবনা 1−P(E)।
> **Definition Box:** Classical probability P(E)=n(E)/n(S) for equally likely outcomes; 0≤P(E)≤1.

**Experimental vs theoretical probability:** Relative frequency = times event occurred ÷ trials.
With few trials it may differ greatly from theoretical probability.
With many trials it tends to settle near theoretical value (law of large numbers, idea level).
A coin landing heads five times in a row does not make tails 'due'.
Each fair toss remains independent with P(H)=1/2.
This guards against gambler's fallacy thinking; we study counting, not betting.
**Odds language:** Probability 1/4 means about one in four in long run, not guaranteed in four trials.
Express answers as simplified fractions unless decimals requested.
Percent form is probability ×100, e.g., 3/8=37.5%.
Check complement pairs sum to 1 or 100%.
**Listing systematically:** For two dice, 6×6 table lists 36 outcomes.
Sums range 2 to 12, but sums are not equally likely.
P(sum 7)=6/36=1/6, while P(sum 2)=1/36.
Counting pairs in table prevents this classic error.

**Worked Examples**
1. Fictional practice: Fair die, P(number > 4)?
Favourable {5,6}: 2/6=1/3. **Answer: 1/3.**
2. Fictional practice: Bag has 3 red, 5 blue balls, one drawn at random. P(red)? P(not red)?
P(red)=3/8. P(not red)=1−3/8=5/8. **Answer: 3/8; 5/8.**
3. Fictional practice: One card drawn, P(face card)?
12/52=3/13. **Answer: 3/13.**

**svg-spec:** Coin outcomes and die faces as labelled circles in a sample-space box; symbolic, no person.
**Safe Practical Activity:** Toss a coin 20 times in class, record heads, compare frequency with 1/2; discuss variation respectfully.
**⚠ Common Mistakes**
- Treating HT and TH as one outcome for two coins.
- Giving probability greater than 1 or as a count.
- Forgetting equally likely condition (biased coin needs other methods).
**Try Yourself:** Die, P(prime number)? Primes {2,3,5}. **Answer: 3/6=1/2.**

### Lesson 2: Addition Rule and Mutually Exclusive Events
**Objective:** Add probabilities correctly, avoiding double counting.
**Key Words**
- Mutually exclusive — পরস্পর বর্জনশীল — events that cannot happen together.
- Union — সংযোগ (A ∪ B) — A or B or both.
- Intersection — ছেদ (A ∩ B) — both A and B.
- Overlapping — অধিক্রমণ — sharing outcomes.
- Venn diagram — ভেন চিত্র — overlapping circles showing sets.

**Explanation**
If A and B are mutually exclusive, P(A or B)=P(A)+P(B). In general, P(A ∪ B)=P(A)+P(B)−P(A ∩ B), subtracting the overlap counted twice. Venn diagrams make overlap visible. Example: die, A=even {2,4,6}, B=multiple of 3 {3,6}; overlap {6}. P=3/6+2/6−1/6=4/6=2/3, matching {2,3,4,6}.

| Situation | Formula |
|---|---|
| Mutually exclusive | P(A∪B)=P(A)+P(B) |
| General | P(A∪B)=P(A)+P(B)−P(A∩B) |
| Complement | P(A′)=1−P(A) |
| Neither | P(neither)=1−P(A∪B) |

> Bangla support: পরস্পর বর্জনশীল হলে সরাসরি যোগ; অধিক্রমণ থাকলে ছেদ একবার বাদ দিতে হয়।
> **Formula Box:** P(A∪B)=P(A)+P(B)−P(A∩B); if exclusive, last term is 0.

**Venn counting method:** Fill intersection first, then exclusive parts, then outside.
Check all four regions sum to n(S).
This order prevents double counting in survey-type fictional problems.
Example pattern: total 40, A=18, B=15, both=7.
Only A =11, only B=8, neither=40−(11+8+7)=14.
Probabilities follow by dividing each count by 40.
**Words to symbols:** 'or' means union, 'and' means intersection.
'Neither A nor B' means complement of union.
'Only A' means A minus intersection.
'At least one' means union, often via complement.
Translate words before substituting numbers.
Draw Venn even for simple problems when overlap is possible.
Exclusive events have empty intersection, P(A∩B)=0.

**Worked Examples**
1. Fictional practice: Card drawn, P(ace or king)?
Exclusive: 4/52+4/52=8/52=2/13. **Answer: 2/13.**
2. Fictional practice: Card drawn, P(red or ace)?
Red 26, ace 4, red aces 2. P=(26+4−2)/52=28/52=7/13. **Answer: 7/13.**
3. Fictional practice: Die, P(odd or less than 3)?
Odd {1,3,5}, <3 {1,2}, overlap {1}. P=(3+2−1)/6=4/6=2/3. **Answer: 2/3.**

**svg-spec:** Venn diagram two overlapping circles labelled A, B, A∩B inside rectangle S; symbolic, no person.
**Safe Practical Activity:** Sort numbered cards 1–20 into Venn hoops for even / multiple of 5; count each region.
**⚠ Common Mistakes**
- Adding overlapping events without subtracting intersection.
- Confusing "or" (union) with "and" (intersection).
- Assuming all "or" events are exclusive.
**Try Yourself:** Die, P(1 or 6)? **Answer: 2/6=1/3.**

### Lesson 3: Multiplication Rule, Independence and Dependence
**Objective:** Multiply probabilities for "and" events, with and without replacement.
**Key Words**
- Independent — স্বাধীন — one event does not affect the other.
- Dependent — নির্ভরশীল — first outcome changes second probabilities.
- With replacement — প্রতিস্থাপনসহ — item returned before next draw.
- Without replacement — প্রতিস্থাপন ছাড়া — item not returned.
- Conditional probability — শর্তাধীন সম্ভাবনা — P(B|A), B given A happened.

**Explanation**
For independent events, P(A and B)=P(A)×P(B). Coin then die: P(H and 6)=½×⅙=1/12. In general P(A∩B)=P(A)×P(B|A). Drawing balls without replacement is dependent: totals decrease. With replacement restores the bag, so independent.

| Type | Rule | Example |
|---|---|---|
| Independent | P(A)P(B) | Two coin tosses |
| Dependent | P(A)P(B\|A) | Balls without replacement |
| At least one | 1 − P(none) | Complement trick |

> Bangla support: স্বাধীন ঘটনায় গুণ সরাসরি; প্রতিস্থাপন ছাড়া তুললে মোট সংখ্যা কমে যায়।
> **Formula Box:** P(A∩B)=P(A)P(B) if independent; otherwise P(A)P(B|A).

**Independence check:** Ask: does first result change composition or chances for second?
Coin tosses, dice rolls, draws with replacement: independent.
Draws without replacement, cards dealt: dependent.
Weather today/tomorrow (real life) may be dependent; models must state assumptions.
**Sequential 'and' chains:** P(A and B and C)=P(A)P(B|A)P(C|A and B).
Example: three reds without replacement multiply three decreasing fractions.
Keep fractions unsimplified until end for easy cancellation.
**At least one success:** Use complement when 'none' is a single easy path.
P(at least one head in 4 tosses)=1−(1/2)⁴=15/16.
Direct adding four cases would be longer and error-prone.
Choose method by counting favourable vs unfavourable paths.

**Worked Examples**
1. Fictional practice: Two fair coins, P(both heads)?
½×½=¼. **Answer: 1/4.**
2. Fictional practice: Bag 4 red, 6 green. Two drawn without replacement, P(both red)?
(4/10)×(3/9)=12/90=2/15. **Answer: 2/15.**
3. Fictional practice: Same bag with replacement, P(both red)?
(4/10)×(4/10)=16/100=4/25. **Answer: 4/25.**

**svg-spec:** Two-stage branch lines showing replacement vs no replacement fractions; symbolic, no person.
**Safe Practical Activity:** Draw counters from a bag with and without replacement in pairs; record and compare patterns.
**⚠ Common Mistakes**
- Not reducing total in without-replacement problems.
- Adding instead of multiplying for "and".
- Forgetting order matters in sequential draws unless stated.
**Try Yourself:** Die rolled twice, P(both sixes)? **Answer: 1/36.**

### Lesson 4: Tree Diagrams
**Objective:** Represent two-stage experiments with tree diagrams and sum path probabilities.
**Key Words**
- Tree diagram — বৃক্ষ চিত্র — branching diagram of outcomes.
- Branch — শাখা — one outcome path segment with probability.
- Path — পথ — complete route through tree.
- Stage — ধাপ — one step of experiment.
- Sum of paths — পথের যোগফল — add probabilities of favourable complete paths.

**Explanation**
Each stage branches; branch probabilities from a node sum to 1. Multiply along a path, add across favourable paths. Trees are ideal for "exactly one", "at least one", and dependent draws.

Example structure: Bag 3 red, 2 blue, draw twice without replacement.
First R (3/5): then R 2/4, B 2/4. First B (2/5): then R 3/4, B 1/4.
P(exactly one red)=P(RB)+P(BR)=(3/5)(2/4)+(2/5)(3/4)=6/20+6/20=12/20=3/5.

| Path | Probability |
|---|---|
| RR | (3/5)(2/4)=6/20=3/10 |
| RB | (3/5)(2/4)=6/20=3/10 |
| BR | (2/5)(3/4)=6/20=3/10 |
| BB | (2/5)(1/4)=2/20=1/10 |
| Total | 1 ✓ |

> Bangla support: পথ বরাবর গুণ, অনুকূল পথগুলো যোগ। সব পথের যোগফল ১ হতে হবে।
> **Definition Box:** In a tree diagram, multiply along branches and add across complete favourable paths.

**Building a good tree:** Label each branch with outcome and probability.
Check branches from each node sum to 1.
Write path probability at end of each complete path.
Check all path probabilities sum to 1 before answering.
Circle favourable paths, then add.
**Two-child / two-draw symmetry:** RB and BR often have equal probability but are distinct paths.
Forgetting one halves the 'exactly one' answer.
Symmetry can check arithmetic: P(exactly one) often twice P(specific order).
**Decimal trees:** Use decimals when probabilities given as decimals/percents.
Convert percent to decimal: 70% = 0.70.
Keep at least three decimal places during working.
Final answer format should match question (fraction, decimal, or percent).

**Worked Examples**
1. Fictional practice: Coin tossed twice, P(exactly one head) by tree?
HT: ¼, TH: ¼, sum=½. **Answer: 1/2.**
2. Fictional practice: Bag above, P(both blue)?
(2/5)(1/4)=1/10. **Answer: 1/10.**
3. Fictional practice: Fictional class quiz: P(pass first topic)=0.7; if pass, P(pass second)=0.8; if fail first, P(pass second)=0.4. P(pass second)?
0.7×0.8+0.3×0.4=0.56+0.12=0.68. **Answer: 0.68.**

**svg-spec:** Two-stage tree with labelled branches and path probabilities at ends; symbolic, no person.
**Safe Practical Activity:** Draw a tree for tossing coin then rolling die; list 12 equally likely paths.
**⚠ Common Mistakes**
- Branch probabilities from a node not summing to 1.
- Adding along a path instead of multiplying.
- Missing a favourable path (RB vs BR).
**Try Yourself:** Two coins, P(at least one head)? **Answer: 1−1/4=3/4.**


### Lesson 5: Permutations — Counting Arrangements
**Objective:** Count ordered arrangements using factorial and permutation formula.
**Key Words**
- Permutation — বিন্যাস — ordered arrangement.
- Factorial — ফ্যাক্টোরিয়াল — n! = n×(n−1)×…×1.
- Arrangement — সাজানো — order matters.
- Distinct — ভিন্ন — all items different.
- Repetition — পুনরাবৃত্তি — items may repeat.

**Explanation**
Fundamental counting principle: if one stage has m ways and next has n ways, together m×n ways. Arranging n distinct objects in a row: n! ways. Choosing and ordering r from n: ⁿPᵣ = n!/(n−r)!. With repeated letters, divide by factorials of repeats: arrangements of LEVEL = 5!/(2!2!)=30 (L twice, E twice).

| Task | Formula | Example |
|---|---|---|
| Arrange n distinct | n! | 5 books: 120 |
| Order r from n | n!/(n−r)! | ⁷P₃=7×6×5=210 |
| With repeats | n!/(a!b!…) | LEVEL: 30 |
| Circular (intro) | (n−1)! | 6 around table: 120 |

0! = 1 by definition, keeping formulas consistent.
> Bangla support: ক্রম গুরুত্বপূর্ণ হলে বিন্যাস। nটি ভিন্ন বস্তু সাজানো যায় n! উপায়ে।
> **Formula Box:** ⁿPᵣ = n!/(n−r)!; arrangements with repeats divide by repeat factorials.

**Counting principle extensions:** Number plates, codes, and passwords (fictional) use multiplication.
If repetition allowed, choices stay same each position: e.g., 10³=1000 three-digit codes 000–999.
If repetition forbidden, choices decrease: 10×9×8=720.
Read repetition condition carefully; it changes answer greatly.
**Restrictions:** Handle restricted position first (e.g., even last digit, non-zero first digit).
Then fill remaining positions.
Casework may be needed when restriction interacts with other digits.
**Arrangements in a circle (intro):** Fix one object to break rotation symmetry, arrange rest: (n−1)!.
At SSC level, row arrangements are the core expectation.
Always ask: does rotating whole arrangement count as new? If not, circular formula.

**Worked Examples**
1. Fictional practice: Arrange 4 distinct fictional books on a shelf.
4!=24. **Answer: 24 ways.**
2. Fictional practice: From 8 learners, choose president, secretary, treasurer (distinct posts, fictional class election).
⁸P₃=8×7×6=336. **Answer: 336 ways.**
3. Fictional practice: How many 3-digit numbers from digits 1,2,3,4,5 without repetition?
⁵P₃=5×4×3=60. **Answer: 60.**

**svg-spec:** Three slots with 8, 7, 6 choices decreasing; symbolic boxes, no person.
**Safe Practical Activity:** Arrange 4 coloured cards in all orders systematically; verify 24.
**⚠ Common Mistakes**
- Using permutation when order does not matter.
- Forgetting repeated-letter division.
- Allowing leading zero in number problems without checking.
**Try Yourself:** ⁶P₂ =? **Answer: 30.**

### Lesson 6: Combinations and Probability with Counting
**Objective:** Count unordered selections and combine combinations with probability.
**Key Words**
- Combination — সমাবেশ — unordered selection.
- Selection — নির্বাচন — choosing without order.
- Committee — কমিটি — group where order does not matter.
- Binomial coefficient — দ্বিপদ সহগ — ⁿCᵣ value.
- Hypergeometric idea — অতিজ্যামিতিক ধারণা — drawing groups without replacement.

**Explanation**
Choosing r from n without order: ⁿCᵣ = n!/(r!(n−r)!). Each selection of r can be ordered in r! ways, so ⁿPᵣ = ⁿCᵣ × r!. Properties: ⁿC₀=ⁿCₙ=1, ⁿCᵣ=ⁿCₙ₋ᵣ.

Probability with combinations: favourable selections ÷ total selections, when each selection equally likely. Cards and balls suit this method.

| Task | Formula | Example |
|---|---|---|
| Choose r from n | n!/(r!(n−r)!) | ¹⁰C₃=120 |
| Committee with groups | multiply combinations | 2 from 5 and 3 from 7: 10×35=350 |
| Probability | favourable C / total C | balls below |

> Bangla support: ক্রম গুরুত্বপূর্ণ না হলে সমাবেশ। সম্ভাবনা = অনুকূল নির্বাচন ÷ মোট নির্বাচন।
> **Formula Box:** ⁿCᵣ=n!/(r!(n−r)!); ⁿPᵣ=ⁿCᵣ×r!.

**Pascal pattern:** ⁿCᵣ values form Pascal's triangle rows.
Row n=4: 1, 4, 6, 4, 1 (sum 16=2⁴).
Symmetry ⁿCᵣ=ⁿCₙ₋ᵣ halves calculation work.
Choose smaller r for easier arithmetic: ¹⁰C₈=¹⁰C₂=45.
**Mixed groups:** 'At least 2 girls' committee problems split into cases.
Add case counts; ensure cases are exclusive and cover all possibilities.
Complement counting may be shorter: total minus unwanted cases.
**Probability sanity:** Favourable count cannot exceed total count.
If probability exceeds 1, counting methods were mixed (ordered vs unordered).
Match numerator and denominator counting style exactly.
Simplify final fraction by common factors.

**Worked Examples**
1. Fictional practice: Choose committee of 3 from 10 learners.
¹⁰C₃=(10×9×8)/(3×2×1)=120. **Answer: 120 committees.**
2. Fictional practice: Bag 5 red, 4 blue. Draw 2 at random, P(both red)?
Favourable ⁵C₂=10; total ⁹C₂=36; P=10/36=5/18. **Answer: 5/18.**
3. Fictional practice: 2 cards drawn from 52, P(both aces)?
Favourable ⁴C₂=6; total ⁵²C₂=1326; P=6/1326=1/221. **Answer: 1/221.**

**svg-spec:** Overlapping selection circles showing AB = BA as one combination; symbolic, no person.
**Safe Practical Activity:** Choose 2 counters from 5 colours listing pairs; verify ⁵C₂=10 pairs.
**⚠ Common Mistakes**
- Using P instead of C for committees.
- Cancelling factorials incorrectly.
- Mixing ordered favourable with unordered total.
**Try Yourself:** ⁸C₂ =? **Answer: 28.**

### Whole-Book Revision (Chapters 1-14)
Use this table for final SSC revision. Revise one chapter per session: formula recall, one worked example, five practice questions, then mixed timed practice. Keep a mistake notebook; revisit errors after two days. Sleep, prayer/reflection according to own faith, and respectful group study support memory. In the exam: read carefully, show method, manage time, check units and reasonableness, attempt all parts.

| Chapter | Key topics / formulas |
|---|---|
| 1. Sets and Functions | Set operations, Venn, function f(x), domain/range, inverse idea |
| 2. Algebraic Expressions | Factorisation, a²−b², (a+b)³, remainder/factor ideas |
| 3. Geometry (Lines, Angles, Triangles) | Parallel lines, triangle congruence/similarity, Pythagoras |
| 4. Geometric Constructions | Perpendicular/angle bisectors, triangle construction steps |
| 5. Equations | Linear/quadratic, discriminant b²−4ac, roots sum/product |
| 6. Inequalities | Solving, number line, interval notation |
| 7. Infinite Series | AP/GP nth term and sum formulas |
| 8. Trigonometry | sin²θ+cos²θ=1, ratios, heights and distances |
| 9. Exponential and Logarithmic Functions | Laws of indices, log laws, change of base |
| 10. Binomial Expansion | (1+x)ⁿ, general term ⁿCᵣxʳ |
| 11. Coordinate Geometry | Distance, midpoint, slope, line equation |
| 12. Plane Vectors | Addition, scalar multiple, magnitude, position vectors |
| 13. Solid Geometry | Prism Bh, pyramid ⅓Bh, cylinder πr²h, cone ⅓πr²h, sphere (4/3)πr³, frustum (1/3)πh(R²+Rr+r²) |
| 14. Probability | P(E)=n(E)/n(S), addition/multiplication rules, trees, ⁿPᵣ, ⁿCᵣ |

**SSC preparation tips:** (1) Master formula sheet from memory weekly. (2) Practise creative questions with stimulus reading. (3) For MCQ, eliminate impossible options, watch units/signs. (4) Show steps for method marks even if final arithmetic slips. (5) Last week: mixed papers under time, then error review, no new heavy topics the night before.


**Four-week revision rhythm (suggestion):**
Week 1: Chapters 1–4, algebra/geometry foundations, daily formula recall.
Week 2: Chapters 5–8, equations to trigonometry, creative-question practice.
Week 3: Chapters 9–12, logs, binomial, coordinate geometry, vectors.
Week 4: Chapters 13–14 plus mixed full papers under timed conditions.
Each week ends with an error-log review session.
Re-solve missed questions without looking at solutions first.
Teach one topic aloud to a study partner; teaching exposes gaps.
Keep sessions focused with breaks; tired revision creates careless errors.
Prepare geometry instruments, calculator rules as per board instructions, and stationery early.
On exam day, allocate minutes per mark and move on if stuck.
Return to difficult parts after securing easier marks.
Final five minutes: check units, signs, probability bounds, and unanswered parts.
Confidence comes from verified practice, not last-night cramming.

### Chapter Summary
Classical probability counts favourable over total equally likely outcomes. Addition rule handles "or" with overlap subtraction; multiplication handles "and" with independence check. Trees organise stages: multiply along paths, add across paths. Permutations count order, combinations count selection; both feed probability when outcomes are equally likely. Complement ("at least one = 1 − none") saves time.

### Revision Notes
- Define S and E before calculating.
- "Or" → addition; "and" → multiplication; check overlap/independence.
- Without replacement changes denominators.
- Order matters? Permutation. Not? Combination.
- Final probability must lie between 0 and 1; simplify fraction.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Sample space | নমুনা ক্ষেত্র | All outcomes |
| Event | ঘটনা | Subset of S |
| Mutually exclusive | পরস্পর বর্জনশীল | Cannot co-occur |
| Independent | স্বাধীন | No effect on each other |
| Tree diagram | বৃক্ষ চিত্র | Branching outcomes |
| Permutation | বিন্যাস | Ordered arrangement |
| Combination | সমাবেশ | Unordered selection |
| Complement | পূরক ঘটনা | Not E |

### Exam Tips
- List outcomes or draw tree/Venn when unsure.
- State replacement condition in words.
- Keep fractions exact; decimals only if asked.
- Check path probabilities sum to 1.
- For cards recall 52, 26 red/black, 4 aces, 12 face cards.

### Practice Exercises
1. Die P(≤2). **Answer: 2/6=1/3.**
2. Two coins P(both tails). **Answer: 1/4.**
3. Card P(heart). **Answer: 13/52=1/4.**
4. Bag 2 red 8 white, P(red). **Answer: 1/5.**
5. Die P(even or multiple of 5). **Answer: {2,4,5,6}=4/6=2/3.**
6. ⁹P₂. **Answer: 72.**
7. ⁹C₂. **Answer: 36.**
8. Arrange letters of MATH. **Answer: 24.**
9. Draw 2 from 6 red 4 blue, P(both blue) by C. **Answer: ⁴C₂/¹⁰C₂=6/45=2/15.**
10. At least one head in 3 coin tosses. **Answer: 1−1/8=7/8.**

### MCQ
1. P(E) range? a) 0 to 1 b) 1 to 10 c) −1 to 1 d) any number **Answer: a** — probability bounds.
2. Two coins n(S)? a) 2 b) 4 c) 3 d) 6 **Answer: b** — HH,HT,TH,TT.
3. Die P(odd)? a) 1/6 b) 1/3 c) 1/2 d) 2/3 **Answer: c** — 3/6.
4. Mutually exclusive P(A∪B)? a) P(A)P(B) b) P(A)+P(B) c) P(A)−P(B) d) 1 **Answer: b** — no overlap.
5. Independent P(A∩B)? a) P(A)+P(B) b) P(A)/P(B) c) P(A)P(B) d) 0 **Answer: c** — multiplication rule.
6. Card P(ace)? a) 1/13 b) 1/52 c) 4/13 d) 1/4 **Answer: a** — 4/52.
7. 5! =? a) 25 b) 60 c) 100 d) 120 **Answer: d** — 5×4×3×2×1.
8. ⁷C₂ =? a) 21 b) 42 c) 14 d) 49 **Answer: a** — 7×6/2.
9. ⁷P₂ =? a) 21 b) 42 c) 14 d) 49 **Answer: b** — 7×6.
10. Complement of P=0.3? a) 0.3 b) 1.3 c) 0.7 d) 0 **Answer: c** — 1−0.3.
11. Bag 3R 7B, P(red)? a) 3/7 b) 7/10 c) 1/3 d) 3/10 **Answer: d** — 3 of 10.
12. Tree path rule? a) add along, multiply across b) multiply along, add across c) always add d) always divide **Answer: b** — standard tree rule.
13. Committee selection uses? a) permutation b) factorial only c) tree only d) combination **Answer: d** — order irrelevant.
14. P(impossible event)? a) 0 b) 1 c) 1/2 d) −1 **Answer: a** — no favourable outcomes.
15. Two dice P(both 6)? a) 1/6 b) 1/12 c) 1/36 d) 2/6 **Answer: c** — ⅙×⅙.
Distribution check: a=4 (1,6,8,14), b=4 (2,4,9,12), c=4 (3,5,10,15), d=3 (7,11,13).

### Short Questions
1. Define sample space with die example. **Answer: All outcomes S={1,2,3,4,5,6}.**
2. When is classical probability valid? **Answer: When all outcomes are equally likely.**
3. State addition rule. **Answer: P(A∪B)=P(A)+P(B)−P(A∩B).**
4. Independent vs dependent? **Answer: Independent events do not affect each other; dependent events change later probabilities.**
5. Why multiply along tree path? **Answer: Path requires stage outcomes together ("and"), so multiplication rule applies.**
6. Difference between ⁿPᵣ and ⁿCᵣ? **Answer: Permutation orders, combination selects; ⁿPᵣ=ⁿCᵣ×r!.**
7. P(at least one) trick? **Answer: 1−P(none).**
8. Value of 0! and why? **Answer: 1, keeping permutation/combination formulas consistent.**

### Creative Questions
**Creative 1 (Fictional practice):** A class bag has 6 red and 4 white balls. Two drawn without replacement.
a) P(first red)? **Answer: 6/10=3/5.**
b) P(both red)? **Answer: (6/10)(5/9)=30/90=1/3.**
c) P(exactly one red)? **Answer: (6/10)(4/9)+(4/10)(6/9)=24/90+24/90=48/90=8/15.**
d) P(at least one red)? **Answer: 1−P(both white)=1−(4/10)(3/9)=1−12/90=78/90=13/15.**

**Creative 2 (Fictional practice):** A fictional class committee chooses 2 girls from 7 and 3 boys from 8 (classroom selection example).
a) Ways to choose girls? **Answer: ⁷C₂=21.**
b) Ways to choose boys? **Answer: ⁸C₃=56.**
c) Total committees? **Answer: 21×56=1176.**
d) If instead president and secretary chosen from all 15, ways? **Answer: ¹⁵P₂=15×14=210.**

**Creative 3 (Fictional practice):** One card drawn, then a fair coin tossed (classroom counting model).
a) P(ace and head)? **Answer: (4/52)(1/2)=1/26.**
b) P(red card or head) using general rule with independence? **Answer: P(red)=1/2, P(H)=1/2, both=1/4, union=1/2+1/2−1/4=3/4.**
c) P(face card and tail)? **Answer: (12/52)(1/2)=3/26.**
d) P(not ace and not head)? **Answer: (48/52)(1/2)=6/13.**
