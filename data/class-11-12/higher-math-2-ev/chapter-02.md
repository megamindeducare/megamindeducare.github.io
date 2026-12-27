# Class 11-12 Higher Mathematics Second Paper (English Version) — Chapter 2: Linear Programming

## Editorial Note

আসসালামু আলাইকুম। This chapter is an original explanation written for Megamind learners. It is not copied or translated from any textbook. All examples, numbers, workshops, diets and practice situations are fictional practice created for learning. The author, edition and page numbers of any prescribed textbook are unverified here, so no such claim is made. বাংলা সহায়তা দেওয়া হয়েছে বোঝার সুবিধার জন্য; মূল গাণিতিক ভাষা English-এ রাখা হয়েছে।

## Introduction

Linear programming helps us make the best use of limited resources. We choose quantities, write the limits as linear inequalities called constraints, and maximise or minimise a linear objective function such as profit or cost. Graphically, the best solution, when it exists, is found at a corner of the feasible region.

## Learning Outcomes

1. Formulate a linear programming model from a word problem.
2. Identify decision variables, constraints and the objective function.
3. Draw constraint lines and shade the feasible region.
4. Find corner points by solving pairs of equations.
5. Maximise an objective function by the corner point method.
6. Minimise an objective function by the corner point method.
7. Recognise unbounded and infeasible problems.
8. Recognise multiple optimal solutions and interpret results in context.

## Lesson 1: Formulating a Linear Programming Model

**Objective:** To translate a word problem into variables, constraints and an objective function.

### Key Words

- Decision variable — সিদ্ধান্ত চলক
- Constraint — শর্ত / সীমাবদ্ধতা
- Objective function — উদ্দেশ্য অপেক্ষক
- Maximise — সর্বোচ্চ করা
- Minimise — সর্বনিম্ন করা

### Explanation

A model has three parts: what we decide, what limits us, and what we optimise. Quantities cannot usually be negative, so x ≥ 0, y ≥ 0 are included.

| Part | Question it answers | Fictional practice form |
|---|---|---|
| Variables | What do we choose? | x tables, y chairs |
| Constraints | What limits us? | 2x + y ≤ 40 |
| Objective | What is best? | Maximise Z = 500x + 300y |

Use one unit consistently, for example taka for profit and hours for time, and state what x and y count.

> বাংলা টিপস: প্রথমে চলক ঠিক করো, তারপর প্রতিটি সীমা একটি করে অসমতা লেখো।

### Definition / Formula Box

- Linear programming: optimise a linear objective subject to linear constraints.
- Standard form here: maximise/minimise Z = ax + by subject to constraints and x ≥ 0, y ≥ 0.

### Worked Examples

**Example 1 (fictional practice):** A fictional workshop makes x tables and y chairs. Each table uses 2 hours, each chair 1 hour, and 40 hours are available. Profit is 500 taka per table and 300 taka per chair. Formulate the model.
**Answer:** Maximise Z = 500x + 300y subject to 2x + y ≤ 40, x ≥ 0, y ≥ 0.

**Example 2 (fictional practice):** A fictional diet uses x units of food A and y units of food B. At least 12 units of protein are needed; A gives 2 and B gives 3 per unit. Costs are 40 and 50 taka. Formulate a minimum-cost model.
**Answer:** Minimise Z = 40x + 50y subject to 2x + 3y ≥ 12, x ≥ 0, y ≥ 0.

**Example 3 (fictional practice):** In Example 1, is (x, y) = (10, 15) allowed, and what is its profit?
**Answer:** Time used = 2(10) + 15 = 35 ≤ 40, so it is allowed. Profit Z = 500(10) + 300(15) = 5000 + 4500 = 9500 taka in this fictional model.

### Diagram

```svg-spec
Flow diagram with three boxes: Decision variables, then Constraints, then Objective function, arrows left to right, with a small table icon made of rectangles. No human figures or faces.
```

বাংলা caption: লিনিয়ার প্রোগ্রামিং মডেলের তিনটি অংশ।

### Safe Practical Task

Invent a fictional study plan with two subjects and a total time limit, and write it as variables, one constraint and an objective on paper.

### ⚠ Common Mistakes

- Forgetting x ≥ 0, y ≥ 0.
- Writing ≤ for an "at least" requirement.
- Mixing units, such as hours on one side and minutes on the other.

### Try Yourself

**Question (fictional practice):** A fictional baker makes x loaves and y cakes, using x + 2y ≤ 30 kg of flour, with profit 60 taka per loaf and 90 taka per cake. Write the objective.
**Answer:** Maximise Z = 60x + 90y subject to x + 2y ≤ 30, x ≥ 0, y ≥ 0.

## Lesson 2: Constraints and the Feasible Region

**Objective:** To graph linear inequalities and identify the feasible region.

### Key Words

- Feasible region — সম্ভাব্য অঞ্চল
- Boundary line — সীমানা রেখা
- Half-plane — অর্ধ-তল
- Feasible point — সম্ভাব্য বিন্দু
- Corner point — কোণার বিন্দু

### Explanation

Each inequality gives a half-plane. The overlap of all half-planes is the feasible region. Test a point not on the line, often (0,0), to decide which side to shade. A solid boundary means points on the line are allowed (≤ or ≥); a dashed boundary means they are not (< or >).

| Inequality | Boundary | Test (0,0) | Shade |
|---|---|---|---|
| x + y ≤ 4 | x + y = 4 | 0 ≤ 4 true | side containing origin |
| x + y ≥ 4 | x + y = 4 | 0 ≥ 4 false | opposite side |
| x ≥ 0 | y-axis | — | right side |
| y ≥ 0 | x-axis | — | upper side |

> বাংলা টিপস: কোন পাশে ছায়া দেবে বুঝতে (0,0) বসিয়ে পরীক্ষা করো।

### Definition / Formula Box

- Feasible region = set of points satisfying every constraint.
- Corner point = intersection of two boundary lines that lies in the feasible region.

### Worked Examples

**Example 1 (fictional practice):** Describe the region x ≥ 0, y ≥ 0, x + y ≤ 4.
**Answer:** A triangle in the first quadrant with corners (0,0), (4,0) and (0,4).

**Example 2 (fictional practice):** Find the corners of x ≥ 0, y ≥ 0, x ≤ 3, x + y ≤ 4.
**Answer:** (0,0), (3,0), intersection of x = 3 with x + y = 4 giving (3,1), and (0,4).

**Example 3 (fictional practice):** Is (2,3) feasible for x + y ≤ 4, x ≥ 0, y ≥ 0?
**Answer:** 2 + 3 = 5 > 4, so (2,3) is not feasible.

### Diagram

```svg-spec
Coordinate axes, first quadrant triangle with vertices (0,0), (4,0), (0,4) shaded, boundary line x+y=4 labelled, point (2,3) marked outside with a cross. No human figures.
```

বাংলা caption: x + y ≤ 4-এর সম্ভাব্য অঞ্চল একটি ত্রিভুজ।

### Safe Practical Task

On graph paper, draw x ≥ 0, y ≥ 0, x + y ≤ 6 and label its three corners.

### ⚠ Common Mistakes

- Shading the wrong side of a boundary line.
- Ignoring x ≥ 0 or y ≥ 0 and shading all four quadrants.
- Listing an intersection point that lies outside the feasible region as a corner.

### Try Yourself

**Question (fictional practice):** Give the corners of x ≥ 0, y ≥ 0, x + y ≤ 5.
**Answer:** (0,0), (5,0) and (0,5).

## Lesson 3: The Objective Function and Iso-Profit Lines

**Objective:** To evaluate Z = ax + by and understand lines of constant Z.

### Key Words

- Iso-profit line — সম-লাভ রেখা
- Gradient — ঢাল
- Level line — সমমান রেখা
- Optimum — সর্বোত্তম মান
- Parallel — সমান্তরাল

### Explanation

For Z = ax + by, points giving the same Z lie on a straight line ax + by = Z. Changing Z shifts the line parallel to itself. Increasing Z moves the line in the direction of greater profit; the last point of the feasible region touched by such a line is a corner. This is why checking corners is enough.

| Z for Z = 3x + 2y | Line | Intercepts |
|---|---|---|
| 6 | 3x + 2y = 6 | (2,0), (0,3) |
| 12 | 3x + 2y = 12 | (4,0), (0,6) |
| 18 | 3x + 2y = 18 | (6,0), (0,9) |

> বাংলা টিপস: Z বাড়ালে রেখা সমান্তরালভাবে সরে; শেষ ছোঁয়া লাগে কোণায়।

### Definition / Formula Box

- Objective: Z = ax + by.
- Iso-profit lines: ax + by = constant, all parallel with gradient -a/b (b ≠ 0).

### Worked Examples

**Example 1 (fictional practice):** Evaluate Z = 3x + 2y at (4,0), (0,6) and (2,3).
**Answer:** At (4,0): 12. At (0,6): 12. At (2,3): 6 + 6 = 12. All three lie on the same iso-profit line.

**Example 2 (fictional practice):** For Z = 5x + 4y, compare (2,8) and (6,4).
**Answer:** At (2,8): 10 + 32 = 42. At (6,4): 30 + 16 = 46. So (6,4) gives the larger Z.

**Example 3 (fictional practice):** Find the gradient of lines 2x + 5y = Z.
**Answer:** 5y = -2x + Z, so y = -(2/5)x + Z/5. Gradient is -2/5.

### Diagram

```svg-spec
Axes with a shaded polygonal feasible region and three parallel descending lines labelled Z=6, Z=12, Z=18, an arrow showing increasing Z. No human figures.
```

বাংলা caption: সম-লাভ রেখা সমান্তরালভাবে সরে যায়।

### Safe Practical Task

Draw the lines  x + y = 2, x + y = 4 and x + y = 6 on graph paper and observe that they are parallel.

### ⚠ Common Mistakes

- Thinking the optimum must be at the centre of the region.
- Comparing Z values at points that are not feasible.
- Drawing iso-profit lines with different gradients.

### Try Yourself

**Question (fictional practice):** Evaluate Z = 7x + 3y at (1,4).
**Answer:** 7 + 12 = 19.

## Lesson 4: Maximisation by the Corner Point Method

**Objective:** To maximise Z by evaluating it at every corner of a bounded feasible region.

### Key Words

- Maximisation — সর্বোচ্চকরণ
- Bounded — সীমাবদ্ধ
- Vertex — শীর্ষবিন্দু
- Optimal solution — সর্বোত্তম সমাধান
- Slack — অব্যবহৃত অংশ

### Explanation

Method: draw the region, list all corners, evaluate Z at each, and choose the largest value. Always check that each corner is feasible and interpret the answer with units.

| Step | Action |
|---|---|
| 1 | Graph all constraints |
| 2 | List corner points |
| 3 | Evaluate Z at each corner |
| 4 | Choose maximum and interpret |

> বাংলা টিপস: সব কোণায় Z বের করে সবচেয়ে বড়টাই উত্তর — একটি কোণাও বাদ নয়।

### Definition / Formula Box

- If a bounded feasible region has an optimum, it occurs at a corner point.
- Maximum Z = largest corner value.

### Worked Examples

**Example 1 (fictional practice):** Maximise Z = 5x + 4y subject to x + y ≤ 10, x ≤ 6, y ≤ 8, x ≥ 0, y ≥ 0.
**Answer:** Corners: (0,0) gives 0; (6,0) gives 30; (6,4) gives 30 + 16 = 46; (2,8) gives 10 + 32 = 42; (0,8) gives 32. Maximum Z = 46 at (6,4). Note: (2,8) satisfies x + y = 10, so it is a corner, but its value 42 is less than 46.

**Example 2 (fictional practice):** Maximise Z = 3x + 2y subject to x + y ≤ 4, x ≥ 0, y ≥ 0.
**Answer:** Corners (0,0): 0; (4,0): 12; (0,4): 8. Maximum Z = 12 at (4,0).

**Example 3 (fictional practice):** A fictional stall earns Z = 40x + 30y taka with x + y ≤ 20, x ≤ 12, x ≥ 0, y ≥ 0. Find the maximum.
**Answer:** Corners: (0,0): 0; (12,0): 480; (12,8): 480 + 240 = 720; (0,20): 600. Maximum is 720 taka at x = 12, y = 8 in this fictional model.

### Diagram

```svg-spec
Axes with polygon corners (0,0), (6,0), (6,4), (2,8), (0,8) shaded, corner (6,4) highlighted and labelled maximum Z=46 for Z=5x+4y. No human figures.
```

বাংলা caption: সর্বোচ্চ মান পাওয়া যায় একটি কোণার বিন্দুতে।

### Safe Practical Task

On graph paper, maximise Z = x + 2y subject to x + y ≤ 5, x ≥ 0, y ≥ 0 by checking the three corners.

### ⚠ Common Mistakes

- Missing a corner where two constraints cross.
- Choosing the corner with the largest x instead of the largest Z.
- Forgetting units in the final interpretation.

### Try Yourself

**Question (fictional practice):** Maximise Z = 2x + 5y subject to x + y ≤ 6, x ≥ 0, y ≥ 0.
**Answer:** Corners (0,0): 0; (6,0): 12; (0,6): 30. Maximum Z = 30 at (0,6).

## Lesson 5: Minimisation Problems

**Objective:** To minimise cost or similar quantities subject to minimum requirements.

### Key Words

- Minimisation — সর্বনিম্নকরণ
- Requirement — প্রয়োজনীয়তা
- Cost — খরচ
- Unbounded region — অসীম অঞ্চল
- Binding constraint — সক্রিয় শর্ত

### Explanation

Minimisation often has ≥ constraints, giving a region that extends outward. The corner point method still works: evaluate Z at each corner and choose the smallest value, provided Z cannot decrease forever.

| Feature | Maximisation | Minimisation |
|---|---|---|
| Typical constraints | ≤ resource limits | ≥ requirements |
| Region | often bounded | often unbounded outward |
| Choose | largest corner Z | smallest corner Z |

> বাংলা টিপস: কমানোর সমস্যায় সাধারণত "কমপক্ষে" শর্ত থাকে, তাই ≥ চিহ্ন।

### Definition / Formula Box

- Minimum Z = smallest corner value, when a minimum exists.
- A constraint is binding at a point if it holds with equality there.

### Worked Examples

**Example 1 (fictional practice):** Minimise Z = 4x + 3y subject to x + y ≥ 6, x ≥ 1, y ≥ 2.
**Answer:** Corners: x = 1 with x + y = 6 gives (1,5), Z = 4 + 15 = 19. y = 2 with x + y = 6 gives (4,2), Z = 16 + 6 = 22. Minimum Z = 19 at (1,5).

**Example 2 (fictional practice):** Minimise Z = 2x + 3y subject to x + y ≥ 5, x ≥ 0, y ≥ 0.
**Answer:** Corners (5,0): Z = 10; (0,5): Z = 15. Minimum Z = 10 at (5,0).

**Example 3 (fictional practice):** A fictional feed mix costs Z = 30x + 20y taka with 2x + y ≥ 10, x + y ≥ 6, x ≥ 0, y ≥ 0. Find the minimum.
**Answer:** Corners: (0,10): Z = 200; intersection of 2x + y = 10 and x + y = 6 gives x = 4, y = 2, Z = 120 + 40 = 160; (6,0): Z = 180. Minimum is 160 taka at (4,2) in this fictional model.

### Diagram

```svg-spec
Axes with region above lines x+y=6, x=1 and y=2 shaded outward with arrows, corners (1,5) highlighted as minimum and (4,2) marked. No human figures.
```

বাংলা caption: সর্বনিম্ন খরচের বিন্দু (1,5)।

### Safe Practical Task

Invent a fictional minimum-requirement problem with two variables and solve it on graph paper, checking both corners.

### ⚠ Common Mistakes

- Choosing the largest corner value in a minimisation problem.
- Assuming an outward region has no minimum; check whether Z grows outward.
- Ignoring lower bounds such as x ≥ 1.

### Try Yourself

**Question (fictional practice):** Minimise Z = 5x + 2y subject to x + y ≥ 4, x ≥ 0, y ≥ 0.
**Answer:** Corners (4,0): 20; (0,4): 8. Minimum Z = 8 at (0,4).

## Lesson 6: Unbounded, Infeasible and Multiple Optimal Solutions

**Objective:** To recognise special cases where no optimum, no feasible point, or many optima exist.

### Key Words

- Unbounded — সীমাহীন
- Infeasible — অসম্ভব / সমাধানহীন
- Multiple optima — একাধিক সর্বোত্তম সমাধান
- Empty region — শূন্য অঞ্চল
- Edge — প্রান্ত / বাহু

### Explanation

Three special cases need care. If Z can grow forever inside the region, the problem is unbounded and has no maximum. If constraints contradict each other, the feasible region is empty and the problem is infeasible. If an iso-profit line coincides with an edge of the region, every point on that edge is optimal.

| Case | Sign | Conclusion |
|---|---|---|
| Unbounded | Z increases without limit | no maximum |
| Infeasible | no point satisfies all constraints | no solution |
| Multiple optima | two corners give same best Z | whole edge optimal |

> বাংলা টিপস: উত্তর না থাকলেও কারণ বলতে হবে — সীমাহীন, নাকি শর্তগুলোই পরস্পরবিরোধী।

### Definition / Formula Box

- Unbounded: objective improves indefinitely within the feasible region.
- Infeasible: feasible region is empty.
- Multiple optima: best Z attained at more than one point.

### Worked Examples

**Example 1 (fictional practice):** Maximise Z = x + y subject to x - y ≤ 1, x ≥ 0, y ≥ 0.
**Answer:** Points (t, t) are feasible for all t ≥ 0 and give Z = 2t, which grows without limit. The problem is unbounded; no maximum exists.

**Example 2 (fictional practice):** Show that x + y ≤ 1, x + y ≥ 3, x ≥ 0, y ≥ 0 is infeasible.
**Answer:** A number cannot be both at most 1 and at least 3, so no point satisfies both constraints. The feasible region is empty.

**Example 3 (fictional practice):** Maximise Z = x + y subject to x + y ≤ 4, x ≥ 0, y ≥ 0.
**Answer:** Corners (4,0) and (0,4) both give Z = 4. Every point on the edge x + y = 4 between them also gives Z = 4, so there are multiple optimal solutions with maximum 4.

### Diagram

```svg-spec
Three small panels: first an outward shaded region with arrow labelled unbounded; second two parallel lines x+y=1 and x+y=3 with opposite shading and empty overlap labelled infeasible; third triangle with edge x+y=4 highlighted labelled multiple optima. No human figures.
```

বাংলা caption: সীমাহীন, অসম্ভব ও একাধিক সর্বোত্তম সমাধান।

### Safe Practical Task

On paper, write one fictional pair of contradictory constraints and explain in one sentence why no solution exists.

### ⚠ Common Mistakes

- Reporting a corner value as maximum in an unbounded problem.
- Calling an infeasible problem unbounded.
- Reporting only one optimum when a whole edge is optimal.

### Try Yourself

**Question (fictional practice):** Is x ≥ 5, x ≤ 2 feasible?
**Answer:** No. No number is both at least 5 and at most 2, so it is infeasible.

## Summary

A linear programming model states variables, constraints and an objective. Constraints form a feasible region; its corners are candidates for the optimum. Evaluating Z at all corners gives the maximum or minimum when one exists. Unbounded, infeasible and multiple-optimum cases must be recognised and explained.

## Revision

- "At most" gives ≤; "at least" gives ≥.
- Test (0,0) to choose the shading side.
- List every corner before evaluating Z.
- Check feasibility and units in the final answer.

## Key Terms

- **Constraint:** a linear inequality limiting the variables.
- **Feasible region:** all points satisfying every constraint.
- **Objective function:** the linear quantity Z to optimise.
- **Corner point:** a vertex of the feasible region.
- **Unbounded / Infeasible:** Z improves forever / no feasible point exists.

## Exam Tips

- Define x and y with units at the start.
- Draw the region neatly and label corners with coordinates.
- Show Z at every corner in a small table.
- End with a sentence interpreting the optimum in context.

## Practice

1. (Fictional practice) Maximise Z = x + y subject to x + y ≤ 7, x ≥ 0, y ≥ 0. **Answer:** Maximum 7, attained on the whole edge x + y = 7.
2. (Fictional practice) Maximise Z = 4x + y subject to x + y ≤ 5, x ≥ 0, y ≥ 0. **Answer:** Corners (0,0): 0; (5,0): 20; (0,5): 5. Maximum 20 at (5,0).
3. (Fictional practice) Minimise Z = x + 4y subject to x + y ≥ 3, x ≥ 0, y ≥ 0. **Answer:** Corners (3,0): 3; (0,3): 12. Minimum 3 at (3,0).
4. (Fictional practice) Is (1,2) feasible for 2x + y ≤ 4, x ≥ 0, y ≥ 0? **Answer:** 2(1) + 2 = 4 ≤ 4, so yes, on the boundary.
5. (Fictional practice) Find the intersection of x + y = 6 and x - y = 2. **Answer:** Adding: 2x = 8, x = 4, then y = 2. Point (4,2).
6. (Fictional practice) Maximise Z = 2x + 3y subject to x ≤ 4, y ≤ 3, x ≥ 0, y ≥ 0. **Answer:** Best corner (4,3): Z = 8 + 9 = 17.
7. (Fictional practice) Minimise Z = 6x + 6y subject to x + y ≥ 10, x ≥ 0, y ≥ 0. **Answer:** Minimum 60, attained on the edge x + y = 10.
8. (Fictional practice) State whether maximising Z = x subject to x ≥ 0, y ≥ 0 is bounded. **Answer:** Unbounded, since x can grow without limit.
9. (Fictional practice) A fictional profit is Z = 100x + 80y. Evaluate at (5,5). **Answer:** 500 + 400 = 900 taka in the fictional model.
10. (Fictional practice) Give corners of x ≥ 0, y ≥ 0, x + y ≤ 3, x ≤ 2. **Answer:** (0,0), (2,0), (2,1), (0,3).

## MCQ

1. In linear programming, the quantity to be optimised is the: (a) objective function (b) constraint (c) corner (d) axis. **Answer: (a)** — Z = ax + by is maximised or minimised.
2. "At least 10 units" is written as: (a) x ≤ 10 (b) x ≥ 10 (c) x = 10 only (d) x < 10. **Answer: (b)** — at least means greater than or equal to.
3. The feasible region is the set of points satisfying: (a) one constraint (b) no constraint (c) all constraints (d) only x ≥ 0. **Answer: (c)** — every constraint must hold.
4. For x + y ≤ 4, the test point (0,0) shows shading: (a) away from origin (b) on the line only (c) in third quadrant (d) towards origin. **Answer: (d)** — 0 ≤ 4 is true, so shade the origin side.
5. Corners of x ≥ 0, y ≥ 0, x + y ≤ 6 include: (a) (6,0) (b) (6,6) (c) (-1,0) (d) (3,4). **Answer: (a)** — (6,0) is a vertex; the others are infeasible or interior/exterior.
6. Z = 2x + 3y at (4,1) equals: (a) 9 (b) 11 (c) 14 (d) 7. **Answer: (b)** — 8 + 3 = 11.
7. Iso-profit lines for one objective are: (a) perpendicular (b) circles (c) parallel (d) vertical only. **Answer: (c)** — they share the same gradient.
8. Maximising Z = 3x + y with x + y ≤ 4, x ≥ 0, y ≥ 0 gives maximum: (a) 4 (b) 8 (c) 16 (d) 12. **Answer: (d)** — corners give 0, 12 at (4,0), 4 at (0,4).
9. Minimising Z = x + 2y with x + y ≥ 4, x ≥ 0, y ≥ 0 gives minimum: (a) 4 (b) 8 (c) 0 (d) 2. **Answer: (a)** — corner (4,0) gives 4, corner (0,4) gives 8.
10. A problem with an empty feasible region is: (a) unbounded (b) infeasible (c) optimal (d) bounded. **Answer: (b)** — no point satisfies all constraints.
11. Maximise Z = x + y subject to x ≥ 0, y ≥ 0 is: (a) maximum 0 (b) infeasible (c) unbounded (d) maximum 1. **Answer: (c)** — Z grows without limit.
12. If two corners give the same maximum Z, then: (a) no solution (b) infeasible (c) unbounded (d) multiple optima on the edge. **Answer: (d)** — every point on the joining edge is optimal.
13. The intersection of x = 3 and x + y = 7 is: (a) (3,4) (b) (3,7) (c) (4,3) (d) (0,7). **Answer: (a)** — y = 7 - 3 = 4.
14. Non-negativity constraints are: (a) x ≤ 0, y ≤ 0 (b) x ≥ 0, y ≥ 0 (c) x = y (d) x + y = 0. **Answer: (b)** — quantities are not negative.
15. A binding constraint at the optimum holds with: (a) strict inequality (b) no relation (c) equality (d) opposite sign. **Answer: (c)** — binding means the boundary is reached.

## Short Questions

1. What are the three parts of a linear programming model? **Answer:** Decision variables, constraints and an objective function.
2. Why include x ≥ 0 and y ≥ 0? **Answer:** Real quantities such as items, hours or units cannot be negative.
3. How do you decide which side of a boundary line to shade? **Answer:** Test a point not on the line, often (0,0); shade its side if it satisfies the inequality.
4. Why is checking corners enough? **Answer:** Iso-profit lines shift parallel to themselves, so the last feasible point touched is a corner, when an optimum exists.
5. Distinguish unbounded from infeasible. **Answer:** Unbounded has feasible points but Z improves forever; infeasible has no feasible point at all.
6. When do multiple optimal solutions occur? **Answer:** When an iso-profit line coincides with an edge of the feasible region, giving the same best Z along that edge.
7. What is a binding constraint? **Answer:** A constraint satisfied with equality at the point considered.
8. Why must the final answer be interpreted? **Answer:** The context gives units and meaning, for example how many items to make and the resulting profit.

## Creative Questions

**Creative Question 1 (fictional practice):** A fictional workshop makes x stools and y benches. Profit is Z = 300x + 500y taka, with x + y ≤ 20, x ≤ 12, x ≥ 0, y ≥ 0.
ক) State the objective and constraints. **Answer:** Maximise Z = 300x + 500y subject to x + y ≤ 20, x ≤ 12, x ≥ 0, y ≥ 0.
খ) List the corner points. **Answer:** (0,0), (12,0), (12,8), (0,20).
গ) Evaluate Z at each corner. **Answer:** (0,0): 0; (12,0): 3600; (12,8): 3600 + 4000 = 7600; (0,20): 10000.
ঘ) State the best plan and profit. **Answer:** Make x = 0 stools and y = 20 benches for a fictional profit of 10000 taka; benches give more profit per unit of the shared limit.

**Creative Question 2 (fictional practice):** A fictional diet costs Z = 20x + 30y taka with x + y ≥ 8, x ≥ 2, y ≥ 1.
ক) Is this maximisation or minimisation? **Answer:** Minimisation of cost subject to minimum requirements.
খ) Find the corner points. **Answer:** x = 2 with x + y = 8 gives (2,6); y = 1 with x + y = 8 gives (7,1).
গ) Evaluate Z at the corners. **Answer:** At (2,6): 40 + 180 = 220. At (7,1): 140 + 30 = 170.
ঘ) Give the minimum cost plan. **Answer:** x = 7, y = 1 with fictional cost 170 taka.

**Creative Question 3 (fictional practice):** Consider maximising Z = x + y subject to x + y ≤ 5, x ≥ 0, y ≥ 0, and separately the constraints x + y ≤ 2, x + y ≥ 6.
ক) Find the corners of the first region. **Answer:** (0,0), (5,0), (0,5).
খ) Find the maximum Z and where it occurs. **Answer:** Z = 5 at both (5,0) and (0,5), and on the whole edge x + y = 5 between them.
গ) What special case is this? **Answer:** Multiple optimal solutions.
ঘ) Explain the second pair of constraints. **Answer:** x + y cannot be at most 2 and at least 6, so the region is empty and the problem is infeasible.
