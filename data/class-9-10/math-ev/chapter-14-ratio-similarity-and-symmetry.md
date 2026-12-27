# Class 9-10 — Mathematics (English Version)
## Chapter 14: Ratio, Similarity and Symmetry

### Editorial Note
আসসালামু আলাইকুম। This chapter follows the NCTB 2026 curriculum sequence; the English Version table of contents has been checked for chapter order and title, while printed page numbers remain **unverified**. All explanations, examples and exercises are original editorial writing, not a translation-copy of the Bangla Version. Fictional practice contexts are marked as such. **Status: qc**

### Chapter Introduction
Two figures may have the same shape but different sizes — a passport photo and its enlargement, a map and the land it represents. **Similarity** is the mathematics of "same shape": corresponding angles equal, corresponding sides in the same **ratio**. **Symmetry** is the mathematics of balance: a figure that can be folded, flipped or rotated onto itself. Together they explain why a small model predicts a large structure, and why patterns in art, nature and engineering look harmonious.

A ratio $a:b$ compares two quantities of the same kind; it has no unit. The **scale factor** $k$ tells how lengths change from one figure to a similar one: $k>1$ enlargement, $k<1$ reduction, $k=1$ congruence.

| Idea | Test | Key quantity |
|---|---|---|
| Similar triangles | AA, SSS or SAS | scale factor $k$ |
| Areas of similar figures | — | ratio $k^2$ |
| Perimeters of similar figures | — | ratio $k$ |
| Line symmetry | fold onto itself | mirror line |
| Rotational symmetry | turn onto itself | order of rotation |

### Learning Outcomes
After this chapter, the learner will be able to —
1. Use ratios and proportions to compare lengths and divide a segment in a given ratio.
2. State and apply the basic proportionality (intercept) theorem and its converse.
3. Prove triangles similar by AA, SSS and SAS criteria.
4. Find unknown sides and angles of similar triangles.
5. Relate perimeters and areas of similar figures through the scale factor.
6. Identify lines of symmetry in plane figures and letters.
7. Determine the order of rotational symmetry and centre of symmetry.
8. Apply similarity to maps, models, shadows and scale drawings.

---

## Lesson 1: Ratio, Proportion and the Intercept Theorem

**Objective:** Divide segments in a ratio and use a line parallel to a triangle's side.

**Key Words**
1. **Ratio** — অনুপাত: comparison $a:b=a/b$.
2. **Proportion** — সমানুপাত: equality of two ratios.
3. **Corresponding** — অনুরূপ: matching parts.
4. **Parallel** — সমান্তরাল.
5. **Intercept** — ছেদাংশ: segment cut off on a side.

**Detailed Explanation**
If $a:b=3:5$, then $a=3t$, $b=5t$ for some $t>0$. In $\triangle ABC$, a line through $D$ on $AB$ and $E$ on $AC$ parallel to $BC$ cuts the sides proportionally: $\frac{AD}{DB}=\frac{AE}{EC}$, equivalently $\frac{AD}{AB}=\frac{AE}{AC}=\frac{DE}{BC}$. The converse also holds: if the ratios are equal, $DE\parallel BC$.

| Given | Conclusion |
|---|---|
| $DE\parallel BC$ | $\frac{AD}{AB}=\frac{AE}{AC}=\frac{DE}{BC}$ |
| $\frac{AD}{DB}=\frac{AE}{EC}$ | $DE\parallel BC$ |
| $D,E$ midpoints | $DE=\frac12 BC$, $DE\parallel BC$ (midpoint theorem) |

**বাংলা সহায়তা:** ত্রিভুজের এক বাহুর সমান্তরাল রেখা অন্য দুই বাহুকে একই অনুপাতে ভাগ করে। অনুপাত $3:5$ মানে অংশগুলো $3t$ ও $5t$। মধ্যবিন্দু যুক্ত রেখা তৃতীয় বাহুর অর্ধেক ও সমান্তরাল।

> **Definition/Formula Box**
> Basic proportionality: $DE\parallel BC \iff \dfrac{AD}{DB}=\dfrac{AE}{EC}$.

**Worked Examples**

*Example 1.* In $\triangle ABC$, $DE\parallel BC$, $AD=4$, $DB=6$, $AE=6$. Find $EC$.
$\frac{4}{6}=\frac{6}{EC}\Rightarrow EC=9$. Check: $AD/AB=4/10=0.4$; $AE/AC=6/15=0.4$ ✓.

*Example 2.* Divide a 35 cm segment internally in ratio $3:4$.
Parts $=35\times\frac37=15$ cm and $35\times\frac47=20$ cm. Check: $15+20=35$, $15:20=3:4$ ✓.

*Example 3.* $AD=8$, $AB=12$, $AE=10$, $AC=15$. Is $DE\parallel BC$?
$AD/AB=2/3$, $AE/AC=2/3$; equal, so yes by the converse ✓.

**svg-spec:** Triangle $ABC$ with $A$ at top, segment $DE$ parallel to base $BC$, tick marks and labels $AD, DB, AE, EC$.

**Safe Practical Task:** On squared paper draw a triangle, mark points dividing two sides in ratio $1:2$, join them, and measure whether the joining line is parallel to the third side.

**⚠ Common Mistakes**
- Mixing $\frac{AD}{DB}$ with $\frac{AD}{AB}$ in one equation.
- Matching non-corresponding sides.
- Forgetting units must match before forming a ratio.

**Try Yourself**
1. $DE\parallel BC$, $AD=5$, $AB=15$, $DE=7$. Find $BC$. **Ans:** ratio $1/3$, so $BC=21$.
2. Divide 48 in ratio $5:7$. **Ans:** 20 and 28.

---

## Lesson 2: Criteria for Similar Triangles

**Objective:** Prove similarity by AA, SSS and SAS, and use it to find unknowns.

**Key Words**
1. **Similar ($\sim$)** — সদৃশ: same shape.
2. **Criterion** — শর্ত/মানদণ্ড.
3. **Included angle** — অন্তর্ভুক্ত কোণ: angle between two sides.
4. **Scale factor ($k$)** — স্কেল গুণক.
5. **Congruent** — সর্বসম: similar with $k=1$.

**Detailed Explanation**
Two triangles are similar if any one criterion holds:

| Criterion | Requirement |
|---|---|
| AA | two pairs of corresponding angles equal |
| SSS | all three pairs of sides in same ratio |
| SAS | two pairs of sides in same ratio and included angles equal |

Once similar, **all** corresponding angles are equal and **all** sides share one ratio. Write vertices in corresponding order: $\triangle ABC\sim\triangle PQR$ means $A\leftrightarrow P$, etc. All equilateral triangles are similar; all squares are similar; two rectangles need not be (angles equal but sides may not be proportional).

**বাংলা সহায়তা:** দুটি ত্রিভুজ সদৃশ প্রমাণে AA, SSS বা SAS—যেকোনো একটি শর্তই যথেষ্ট। সদৃশ হলে সব অনুরূপ কোণ সমান এবং সব বাহুর অনুপাত একই। শীর্ষবিন্দু অনুরূপ ক্রমে লিখতে হয়।

> **Definition/Formula Box**
> $\triangle ABC\sim\triangle PQR \Rightarrow \angle A=\angle P,\ \angle B=\angle Q,\ \angle C=\angle R$ and $\frac{AB}{PQ}=\frac{BC}{QR}=\frac{CA}{RP}=k$.

**Worked Examples**

*Example 1.* $\triangle ABC$ has sides 6, 8, 10; $\triangle PQR$ has sides 9, 12, 15. Similar?
Ratios: $6/9=8/12=10/15=2/3$. Yes, by SSS, $k=2/3$ (small to large $3/2$) ✓.

*Example 2.* In $\triangle ABC$, $\angle A=50^\circ$, $\angle B=60^\circ$; in $\triangle PQR$, $\angle P=50^\circ$, $\angle R=70^\circ$. Similar?
$\angle C=180-50-60=70^\circ=\angle R$, and $\angle A=\angle P$; AA gives similarity ✓.

*Example 3.* $\triangle ABC\sim\triangle DEF$ with $AB=8$, $DE=12$, $BC=10$. Find $EF$.
$k=12/8=1.5$; $EF=10\times1.5=15$. Check ratio $10/15=2/3=8/12$ ✓.

**svg-spec:** Two triangles, small with sides 6-8-10 and large 9-12-15, matching angle arcs in same colours, arrow labelled $k=1.5$.

**Safe Practical Task:** Draw two triangles with angles $40^\circ,60^\circ,80^\circ$ but different sizes; measure sides and compare ratios.

**⚠ Common Mistakes**
- Using SAS with a non-included angle (SSA does not guarantee similarity).
- Pairing sides in the wrong order.
- Assuming all rectangles/rhombuses are similar.

**Try Yourself**
1. Sides 5, 12, 13 and 10, 24, 26: similar? **Ans:** Yes, SSS with ratio $1:2$.
2. $\triangle ABC\sim\triangle PQR$, $k=3$ (ABC→PQR), $AC=7$. Find $PR$. **Ans:** 21.

---

## Lesson 3: Perimeters and Areas of Similar Figures

**Objective:** Use $k$ for lengths/perimeters and $k^2$ for areas.

**Key Words**
1. **Perimeter** — পরিসীমা.
2. **Area** — ক্ষেত্রফল.
3. **Square of ratio** — অনুপাতের বর্গ.
4. **Enlargement** — বিবর্ধন.
5. **Reduction** — সংকোচন.

**Detailed Explanation**
Every length scales by $k$, so perimeter (a sum of lengths) scales by $k$. Area involves two length dimensions, so it scales by $k^2$. This holds for any similar figures, not only triangles.

| $k$ (lengths) | Perimeter ratio | Area ratio |
|---|---|---|
| $2$ | $2$ | $4$ |
| $3$ | $3$ | $9$ |
| $\frac12$ | $\frac12$ | $\frac14$ |
| $\frac23$ | $\frac23$ | $\frac49$ |

Conversely, from an area ratio take the square root to get $k$: areas $25:64$ give $k=5:8$.

**বাংলা সহায়তা:** দৈর্ঘ্য ও পরিসীমা বদলায় $k$ গুণ, কিন্তু ক্ষেত্রফল বদলায় $k^2$ গুণ। ক্ষেত্রফলের অনুপাত থেকে বাহুর অনুপাত পেতে বর্গমূল নিতে হয়।

> **Definition/Formula Box**
> $\dfrac{\text{perimeter}_2}{\text{perimeter}_1}=k$, $\qquad \dfrac{\text{area}_2}{\text{area}_1}=k^2$.

**Worked Examples**

*Example 1.* Similar triangles have sides in ratio $3:5$; smaller area $27\text{ cm}^2$. Larger area?
Area ratio $9:25$; larger $=27\times25/9=75\text{ cm}^2$ ✓.

*Example 2.* Areas of two similar figures are $49$ and $121$. Perimeter ratio?
$k=\sqrt{49/121}=7/11$; perimeters also $7:11$ ✓.

*Example 3 (fictional practice).* A model boat is $1:20$ scale; model sail area $30\text{ cm}^2$. Real sail area?
$k=20$, area factor $400$; real $=30\times400=12{,}000\text{ cm}^2=1.2\text{ m}^2$ ✓.

**svg-spec:** Square of side 1 beside square of side 2 divided into 4 unit squares; caption "length ×2, area ×4".

**Safe Practical Task:** Draw squares of side 2 cm and 6 cm on grid paper; count unit squares (4 and 36) and verify the $1:9$ area ratio.

**⚠ Common Mistakes**
- Applying $k$ (not $k^2$) to areas.
- Taking square root in the wrong direction (large to small).
- Comparing areas of non-similar figures with this rule.

**Try Yourself**
1. $k=4$, small area $5\text{ cm}^2$. Large area? **Ans:** $5\times16=80\text{ cm}^2$.
2. Area ratio $16:81$; side ratio? **Ans:** $4:9$.

---

## Lesson 4: Line Symmetry (Reflection)

**Objective:** Find mirror lines of common figures and describe reflection.

**Key Words**
1. **Line symmetry** — রেখা প্রতিসাম্য.
2. **Mirror line / axis** — প্রতিসাম্য অক্ষ.
3. **Reflection** — প্রতিবিম্ব/প্রতিফলন.
4. **Image** — প্রতিচ্ছবি.
5. **Equidistant** — সমদূরবর্তী.

**Detailed Explanation**
A figure has line symmetry if folding along a line maps it exactly onto itself. Each point and its image are equidistant from the mirror line, on opposite sides, and the joining segment is perpendicular to the line.

| Figure | Lines of symmetry |
|---|---|
| Equilateral triangle | 3 |
| Isosceles (non-equilateral) triangle | 1 |
| Scalene triangle | 0 |
| Square | 4 |
| Rectangle (non-square) | 2 |
| Rhombus (non-square) | 2 (the diagonals) |
| Regular pentagon | 5 |
| Circle | infinitely many |
| Regular $n$-gon | $n$ |

**বাংলা সহায়তা:** ভাঁজ করলে দুই অংশ হুবহু মিলে গেলে সেই ভাঁজের রেখাই প্রতিসাম্য অক্ষ। সুষম $n$-ভুজের অক্ষ $n$টি; বৃত্তের অক্ষ অসীম।

> **Definition/Formula Box**
> Reflection in a line: image point is the same perpendicular distance on the other side; size and shape unchanged, orientation reversed.

**Worked Examples**

*Example 1.* How many symmetry lines has a regular hexagon? **Ans:** 6 (3 through opposite vertices, 3 through opposite sides) ✓.

*Example 2.* Point $P(3,5)$ reflected in the $x$-axis; then in the $y$-axis.
$x$-axis: $(3,-5)$; $y$-axis: $(-3,5)$. Check distances from axes unchanged ✓.

*Example 3.* Which capital letters have vertical symmetry: A, B, C, H, M, T? **Ans:** A, H, M, T (B and C have horizontal symmetry instead) — font-dependent; state assumption.

**svg-spec:** Isosceles triangle with dashed vertical axis, paired points joined by a horizontal dashed segment bisected by the axis.

**Safe Practical Task:** Fold paper shapes (triangle, rectangle, pentagon cut-outs) to find all fold lines; record counts in a table.

**⚠ Common Mistakes**
- Counting diagonals of a non-square rectangle as symmetry lines (they are not).
- Confusing line symmetry with rotational symmetry.
- Forgetting the circle's infinite axes.

**Try Yourself**
1. Lines of symmetry of a regular octagon? **Ans:** 8.
2. Reflect $(-2,4)$ in the $y$-axis. **Ans:** $(2,4)$.

---

## Lesson 5: Rotational and Point Symmetry

**Objective:** Determine order of rotational symmetry and centre of symmetry.

**Key Words**
1. **Rotational symmetry** — ঘূর্ণন প্রতিসাম্য.
2. **Order** — ক্রম: number of times it fits in $360^\circ$.
3. **Centre** — কেন্দ্র.
4. **Point symmetry** — বিন্দু প্রতিসাম্য: order 2 rotation.
5. **Angle of rotation** — ঘূর্ণন কোণ $=360^\circ/\text{order}$.

**Detailed Explanation**
A figure has rotational symmetry of order $m$ if rotating about its centre by $360^\circ/m$ maps it onto itself, and $m$ is the count of such fits in a full turn. Order 1 means no (non-trivial) rotational symmetry.

| Figure | Order | Smallest angle |
|---|---|---|
| Equilateral triangle | 3 | $120^\circ$ |
| Square | 4 | $90^\circ$ |
| Rectangle (non-square) | 2 | $180^\circ$ |
| Regular pentagon | 5 | $72^\circ$ |
| Parallelogram (general) | 2 | $180^\circ$ |
| Isosceles triangle | 1 | $360^\circ$ only |

Point symmetry = rotational symmetry of order 2 (e.g. parallelogram, letter S, Z, N, H).

**বাংলা সহায়তা:** কেন্দ্রের চারদিকে ঘোরালে আকৃতি নিজের উপর মিলে গেলে তা ঘূর্ণন প্রতিসাম্য। পূর্ণ $360^\circ$-তে যতবার মেলে, ততই এর ক্রম। ক্রম ২ মানেই বিন্দু প্রতিসাম্য।

> **Definition/Formula Box**
> Smallest rotation angle $=\dfrac{360^\circ}{\text{order}}$. Regular $n$-gon: order $n$.

**Worked Examples**

*Example 1.* Order and smallest angle for a regular hexagon. **Ans:** order 6; $360/6=60^\circ$ ✓.

*Example 2.* A windmill has 4 identical blades equally spaced. Order? **Ans:** 4; fits every $90^\circ$ ✓.

*Example 3.* Does a general parallelogram have line symmetry? Rotational? **Ans:** No line symmetry (unless rhombus/rectangle); rotational order 2 about diagonal intersection ✓.

**svg-spec:** Square with centre dot and curved arrow labelled $90^\circ$; beside it a parallelogram with $180^\circ$ arrow.

**Safe Practical Task:** Trace a regular pentagon on tracing paper, pin the centre, rotate and count fits in one full turn.

**⚠ Common Mistakes**
- Counting order 1 as "rotational symmetry" without qualification.
- Using a vertex instead of the centre as rotation centre.
- Assuming line symmetry implies rotational symmetry (isosceles triangle: no).

**Try Yourself**
1. Smallest rotation angle of a regular decagon. **Ans:** $36^\circ$.
2. Order of rotational symmetry of letter H (idealised). **Ans:** 2.

---

## Lesson 6: Applications — Maps, Shadows and Models

**Objective:** Solve indirect-measurement problems with similar triangles and scales.

**Key Words**
1. **Scale** — স্কেল: map length : real length.
2. **Shadow** — ছায়া.
3. **Indirect measurement** — পরোক্ষ পরিমাপ.
4. **Model** — মডেল/নমুনা.
5. **Same time** — একই সময়ে (sun angle equal).

**Detailed Explanation**
At the same time, sun rays make equal angles, so a stick and a tree with their shadows form similar right triangles: height ratio = shadow ratio. Map scale $1:50{,}000$ means 1 cm represents 50,000 cm = 500 m.

| Tool | Similar pair | Equation |
|---|---|---|
| Shadows | stick–shadow, tree–shadow | $\frac{h_1}{s_1}=\frac{h_2}{s_2}$ |
| Mirror method | eye–mirror, top–mirror | same form |
| Map | map length, real length | real = map × scale denominator |
| Photo enlargement | small print, large print | lengths × $k$, area × $k^2$ |

**বাংলা সহায়তা:** একই সময়ে সূর্যের রশ্মির কোণ সমান, তাই লাঠি ও গাছের ছায়া সদৃশ ত্রিভুজ তৈরি করে। মানচিত্রের স্কেল দিয়ে প্রকৃত দূরত্ব বের করা যায়।

> **Definition/Formula Box**
> $\dfrac{\text{height}_1}{\text{shadow}_1}=\dfrac{\text{height}_2}{\text{shadow}_2}$ (same time); real length = map length × scale factor denominator.

**Worked Examples**

*Example 1 (fictional practice).* A 1.5 m stick casts a 2 m shadow; a tree casts a 14 m shadow at the same time. Tree height?
$\frac{1.5}{2}=\frac{h}{14}\Rightarrow h=10.5$ m. Check ratio $0.75$ both ✓.

*Example 2.* Map scale $1:25{,}000$; two villages are 6 cm apart on the map. Real distance?
$6\times25{,}000=150{,}000$ cm $=1.5$ km ✓.

*Example 3 (fictional practice).* A photo 10 cm × 15 cm is enlarged with $k=2.4$. New dimensions and area factor?
$24\text{ cm}\times36\text{ cm}$; area factor $2.4^2=5.76$. Check: $150\times5.76=864=24\times36$ ✓.

**svg-spec:** Sun rays slanting onto a stick and a taller tree, right triangles outlined, equal angle marks at shadow tips.

**Safe Practical Task:** On a sunny day (without looking at the sun), measure your shadow and a friend's height/shadow; estimate a building's shadow ratio — record method and assumptions.

**⚠ Common Mistakes**
- Comparing shadows measured at different times.
- Forgetting cm → m → km conversion in map scale.
- Scaling area by $k$ instead of $k^2$ in enlargements.

**Try Yourself**
1. Stick 2 m, shadow 3 m; pole shadow 18 m. Pole height? **Ans:** 12 m.
2. Scale $1:100{,}000$, map distance 4.5 cm. Real? **Ans:** 4.5 km.

---

### Chapter Summary
- Parallel line cuts triangle sides proportionally (and converse); midpoint segment is half the third side.
- Similarity criteria: AA, SSS, SAS (included angle).
- Lengths/perimeters scale by $k$; areas by $k^2$.
- Regular $n$-gon: $n$ symmetry lines, rotational order $n$; circle: infinite lines.
- Shadows, maps and models are similarity in action.

### Revision Points
1. Write similar triangles in corresponding vertex order.
2. SSA is not a similarity criterion.
3. Area ratio → square root → length ratio.
4. Rectangle diagonals are not mirror lines.
5. Smallest rotation angle $=360^\circ/$order.

### Terminology
| English | বাংলা | Meaning |
|---|---|---|
| ratio | অনুপাত | comparison of quantities |
| similar | সদৃশ | same shape |
| scale factor | স্কেল গুণক | length multiplier $k$ |
| symmetry | প্রতিসাম্য | exact self-mapping |
| reflection | প্রতিফলন | mirror image |
| rotation | ঘূর্ণন | turning about a centre |
| corresponding | অনুরূপ | matching parts |

### Exam Strategy
Mark equal angles and parallel lines on the diagram first; state the criterion by name; write the proportion with corresponding sides in the same order; for area questions square (or root) the ratio explicitly; in symmetry questions test each candidate line by folding mentally.

---

### Practice (10) — with answers
1. $DE\parallel BC$, $AD=6$, $DB=9$, $AE=8$. Find $EC$. **Ans:** $6/9=8/EC\Rightarrow EC=12$.
2. Sides 8, 15, 17 and 16, 30, 34: similar? **Ans:** Yes, SSS, ratio $1:2$.
3. $\triangle ABC\sim\triangle PQR$, $AB=9$, $PQ=6$, $QR=10$. Find $BC$. **Ans:** $BC=10\times9/6=15$.
4. Area ratio $36:49$; perimeter ratio? **Ans:** $6:7$.
5. $k=5$, small perimeter 18 cm. Large perimeter? **Ans:** 90 cm.
6. Lines of symmetry: regular heptagon. **Ans:** 7.
7. Rotational order of a square; smallest angle. **Ans:** 4; $90^\circ$.
8. Reflect $(4,-1)$ in the $x$-axis. **Ans:** $(4,1)$.
9. (Fictional practice) 1.2 m stick, 1.8 m shadow; building shadow 27 m. Height? **Ans:** $1.2/1.8\times27=18$ m.
10. Map $1:200{,}000$, distance 3 cm. Real distance? **Ans:** 6 km.

### MCQ (15) — answers with explanation
1. $DE\parallel BC$ implies — (a) $\frac{AD}{DB}=\frac{AE}{EC}$ (b) $AD=AE$ (c) $DE=BC$ (d) $DB=EC$. **Ans: (a)** intercept theorem.
2. Midpoint segment equals — (a) $\frac12BC$ (b) $BC$ (c) $2BC$ (d) $\frac13BC$. **Ans: (a)** midpoint theorem.
3. Which is not a similarity criterion? — (a) AA (b) SSS (c) SAS (d) SSA. **Ans: (d)** SSA ambiguous.
4. All ___ are similar. — (a) rectangles (b) rhombuses (c) squares (d) trapeziums. **Ans: (c)** angles and side ratios fixed.
5. $k=3$ gives area ratio — (a) 3 (b) 6 (c) 9 (d) 27. **Ans: (c)** $k^2$.
6. Area ratio $25:36$ gives side ratio — (a) 5:6 (b) 25:36 (c) 5:36 (d) 6:5. **Ans: (a)** square roots.
7. Symmetry lines of equilateral triangle — (a) 1 (b) 2 (c) 3 (d) 6. **Ans: (c)** regular 3-gon.
8. Symmetry lines of non-square rectangle — (a) 4 (b) 0 (c) 1 (d) 2. **Ans: (d)** midlines only.
9. Rotational order of regular pentagon — (a) 5 (b) 10 (c) 72 (d) 1. **Ans: (a)** order = sides.
10. Smallest rotation angle, regular octagon — (a) $40^\circ$ (b) $45^\circ$ (c) $60^\circ$ (d) $90^\circ$. **Ans: (b)** $360/8$.
11. Reflect $(2,7)$ in $y$-axis — (a) $(2,-7)$ (b) $(-2,-7)$ (c) $(7,2)$ (d) $(-2,7)$. **Ans: (d)** $x$ changes sign.
12. Scale $1:10{,}000$, 5 cm on map = — (a) 50 m (b) 500 m (c) 5 km (d) 50 km. **Ans: (b)** $50{,}000$ cm.
13. Similar triangles, sides $2:7$, perimeters ratio — (a) 4:49 (b) 2:7 (c) 7:2 (d) 1:7. **Ans: (b)** perimeter scales by $k$.
14. Letter with point symmetry — (a) A (b) S (c) E (d) F. **Ans: (b)** order-2 rotation.
15. $AD/AB=AE/AC$ implies — (a) $DE=BC$ (b) $D=E$ (c) $DE\parallel BC$ (d) $AB=AC$. **Ans: (c)** converse of intercept theorem.

### Short Questions (8) — with answers
1. State AA criterion. **Ans:** Two pairs of corresponding angles equal ⇒ similar.
2. Why are all circles similar? **Ans:** Same shape; radii give scale factor.
3. $k=0.5$: area becomes what fraction? **Ans:** $0.25$, one quarter.
4. Lines of symmetry of an isosceles trapezium (non-parallelogram)? **Ans:** 1.
5. Order of rotational symmetry of a general parallelogram? **Ans:** 2.
6. Divide 56 in ratio $3:5$. **Ans:** 21 and 35.
7. In $\triangle ABC$, $D,E$ midpoints of $AB,AC$, $BC=18$. $DE$? **Ans:** 9.
8. Give a figure with line symmetry but no rotational symmetry (order 1). **Ans:** Isosceles (non-equilateral) triangle.

### Creative Questions (3)

**Creative 1 (fictional practice stimulus).** In $\triangle PQR$, $S$ on $PQ$ and $T$ on $PR$ with $ST\parallel QR$. $PS=6$, $SQ=4$, $PT=9$, $ST=8$.
(a) Find $TR$. **Ans:** $6/4=9/TR\Rightarrow TR=6$.
(b) Find $QR$. **Ans:** $PS/PQ=6/10=3/5$; $QR=8\times5/3=40/3\approx13.33$.
(c) Ratio of areas $\triangle PST:\triangle PQR$? **Ans:** $(3/5)^2=9:25$.
(d) If area of $\triangle PST$ is $36$, find area of trapezium $SQRT$. **Ans:** $\triangle PQR=36\times25/9=100$; trapezium $=100-36=64$ sq units.

**Creative 2 (fictional practice stimulus).** At noon a 1.6 m student casts a 1.2 m shadow; a school building casts a 15 m shadow.
(a) Why are the triangles similar? **Ans:** Both right-angled; sun angle equal at same time (AA).
(b) Building height? **Ans:** $1.6/1.2\times15=20$ m.
(c) A flagpole 8 m tall: its shadow? **Ans:** $8\times1.2/1.6=6$ m.
(d) Later the student's shadow is 2.4 m. Can the noon building shadow be reused? **Ans:** No — sun angle changed; both shadows must be measured at the same time. New building shadow would be $20\times2.4/1.6=30$ m.

**Creative 3.** A regular hexagon tile and a square tile are used in a pattern.
(a) Symmetry lines of each? **Ans:** Hexagon 6; square 4.
(b) Rotational order and smallest angle of each? **Ans:** Hexagon order 6, $60^\circ$; square order 4, $90^\circ$.
(c) The hexagon side is doubled to make a similar hexagon. Area factor? **Ans:** $2^2=4$.
(d) A square's area is $50\text{ cm}^2$; a similar square has side ratio $3:5$ (small:large) and the given one is the small. Large area and perimeter ratio? **Ans:** Area $=50\times25/9\approx138.9\text{ cm}^2$; perimeter ratio $3:5$.
