# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 3: Geometry

### Editorial Note
আসসালামু আলাইকুম। This chapter is an original explanation written for Megamind learners. It is not copied or translated from any textbook or from the Bangla Version material. The main language is English, with Bangla support notes to help understanding. Status: **qc** (quality-check draft), **not verified** as a final published edition. Printed textbook page numbers are **unverified** and are therefore not cited. All examples respect all religions and every person with equal dignity; there is no bullying, mockery, or discrimination in names, stories, or activities. Numbers marked "Fictional practice" are invented for learning.

### Chapter Introduction
Geometry in this chapter studies exact relationships that do not change when a figure is enlarged, moved, or drawn more carefully. A circle looks simple, yet angles standing on the same arc are equal, an angle in a semicircle is always a right angle, and a tangent always meets the radius at ninety degrees. Triangles also hide fixed relations: a median balances the squares of the sides, an angle bisector divides the opposite side in the ratio of the adjacent sides, and similar triangles keep the same shape while area grows with the square of the scale factor. The main skill is not memorising isolated statements. It is learning to see which theorem fits a diagram, naming the equal angles or lengths, and writing a short chain of reasons that another learner can follow.

> Bangla support: এই অধ্যায়ে বৃত্ত ও ত্রিভুজের এমন সম্পর্ক শেখা হবে যা আকার বদলালেও বদলায় না। উপপাদ্য মুখস্থের চেয়ে কোন ছবিতে কোন উপপাদ্য লাগবে তা চেনা ও যুক্তি সাজানোই মূল দক্ষতা।

### Learning Outcomes
1. State and apply the central angle and inscribed angle theorem.
2. Use angles in the same segment and the angle in a semicircle.
3. Prove and use properties of a cyclic quadrilateral.
4. Apply tangent-radius, tangent-length, chord, and perpendicular-from-centre properties.
5. Describe and construct simple loci with equal distance conditions.
6. Apply Apollonius' theorem for a median and the angle bisector theorem.
7. Recognise similar triangles and use corresponding side ratios.
8. Calculate area ratios of similar triangles and of triangles with a common altitude.

### Lesson 1: Central Angle and Inscribed Angle
**Objective:** Relate an angle at the centre to an angle on the circle standing on the same arc.

**Key Words**
- Central angle — কেন্দ্রস্থ কোণ — angle with vertex at the centre.
- Inscribed angle — পরিধিস্থ কোণ — angle with vertex on the circle.
- Arc — চাপ — part of the circumference.
- Chord — জ্যা — segment joining two points on a circle.
- Subtend — সম্মুখে থাকা — an arc or chord forms an angle at a point.

**Explanation**
Let O be the centre and A, B points on a circle. The angle AOB is central. If P is another point on the major arc AB, angle APB is inscribed. Both stand on arc AB, but from different positions. The central angle is twice the inscribed angle. This is true whether the centre lies inside angle APB, on one side, or outside it; the proof adds or subtracts two isosceles-triangle angles. Radii OA, OB and OP are equal, so base angles in triangles OAP and OBP are equal, and each exterior angle at O equals twice an inscribed part.

| Element | Vertex | Relation on same arc |
|---|---|---|
| Central angle AOB | Centre O | 2 × inscribed angle |
| Inscribed angle APB | On circle at P | ½ × central angle |
| Reflex central angle | Centre O | 2 × angle in opposite segment |

> Bangla support: একই চাপের ওপর কেন্দ্রস্থ কোণ পরিধিস্থ কোণের দ্বিগুণ। ব্যাসার্ধ সমান বলে সমদ্বিবাহু ত্রিভুজ থেকে এই সম্পর্ক প্রমাণ হয়।

> **Theorem Box:** The angle subtended by an arc at the centre is double the angle subtended by it at any point on the remaining part of the circle.

**Worked Examples**
1. Fictional practice: Central angle AOB = 110°. Find inscribed angle APB on the major arc.
   - Step 1: Both angles stand on arc AB.
   - Step 2: APB = ½ × 110° = 55°.
   - **Answer:** 55°.
2. Fictional practice: Inscribed angle on minor arc AB is 128°. Find reflex angle AOB.
   - Step 1: Reflex central angle = 2 × 128° = 256°.
   - Step 2: Check: minor central angle = 360° − 256° = 104°.
   - **Answer:** Reflex angle 256°; minor angle 104°.
3. Proof sketch: P is on the circle and line PO meets the circle again at D. Prove angle AOD = 2 angle APD.
   - Step 1: OA = OP, so angle OAP = angle OPA.
   - Step 2: Exterior angle AOD = angle OAP + angle OPA = 2 angle OPA.
   - Step 3: Angle OPA is angle APD, so AOD = 2 APD. Similarly for B, then add or subtract.
   - **Answer:** Proved by the isosceles triangle exterior-angle relation.

**svg-spec:** Circle centre O, points A left-up, B right-up, P bottom; radii OA, OB; chords PA, PB; mark angle AOB as 2x and APB as x; arc AB highlighted; no person or face.

**Safe Practical Activity:** Draw a circle with a compass on paper, mark centre and three points, measure angles with a protractor. Keep compass point on the desk mat, close it after use, and never wave sharp points.

**⚠ Common Mistakes**
- Halving the inscribed angle instead of the central angle.
- Using the reflex angle when the point is on the major arc, or the reverse.
- Assuming angles are equal when they stand on different arcs.

**Try Yourself**
Fictional practice: Central angle is 84°. Find the inscribed angle on the same arc.
**Answer:** 42°.

### Lesson 2: Same Segment, Semicircle and Cyclic Quadrilateral
**Objective:** Use equal angles in the same segment and opposite-angle properties.

**Key Words**
- Segment — বৃত্তাংশ — region between a chord and an arc.
- Semicircle — অর্ধবৃত্ত — half of a circle cut by a diameter.
- Cyclic quadrilateral — বৃত্তস্থ চতুর্ভুজ — quadrilateral with all vertices on a circle.
- Supplementary — সম্পূরক — two angles summing to 180°.
- Diameter — ব্যাস — chord through the centre, twice the radius.

**Explanation**
Angles in the same segment stand on the same chord and on the same side of it, so each is half the same central angle; hence they are equal. If the chord is a diameter, the central angle is 180°, so any angle in the semicircle is 90°. In a cyclic quadrilateral, opposite angles stand on arcs that together make the whole circle. Their central angles sum to 360°, so the inscribed opposite angles sum to 180°. An exterior angle of a cyclic quadrilateral equals the interior opposite angle.

| Situation | Conclusion |
|---|---|
| Two angles, same segment | Equal |
| Angle in a semicircle | 90° |
| Opposite angles, cyclic quadrilateral | Sum 180° |
| Exterior angle, cyclic quadrilateral | Equals interior opposite angle |

> Bangla support: একই বৃত্তাংশের কোণ সমান, অর্ধবৃত্তস্থ কোণ সমকোণ, আর বৃত্তস্থ চতুর্ভুজের বিপরীত কোণদ্বয়ের যোগফল ১৮০°।

> **Theorem Box:** Opposite angles of a cyclic quadrilateral are supplementary.

**Worked Examples**
1. Fictional practice: Points C and D are in the same segment on chord AB. Angle ACB = 37°. Find angle ADB.
   - Step 1: Same segment angles are equal.
   - Step 2: Angle ADB = 37°.
   - **Answer:** 37°.
2. Fictional practice: AB is a diameter, P on the circle, angle PAB = 28°. Find angle APB and angle PBA.
   - Step 1: Angle in semicircle APB = 90°.
   - Step 2: Triangle angle sum: PBA = 180° − 90° − 28° = 62°.
   - **Answer:** APB = 90°, PBA = 62°.
3. Fictional practice: Cyclic quadrilateral ABCD has angle A = 95° and angle B = 72°. Find C and D.
   - Step 1: C = 180° − A = 85°.
   - Step 2: D = 180° − B = 108°.
   - Step 3: Check sum: 95 + 72 + 85 + 108 = 360°.
   - **Answer:** C = 85°, D = 108°.

**svg-spec:** Two panels: diameter AB with P above and right-angle mark at P; cyclic quadrilateral ABCD on a circle with opposite angles coloured in pairs; no person or face.

**Safe Practical Activity:** Draw a diameter and several points on one semicircle; measure each angle. Use a ruler flat on paper and store the compass closed.

**⚠ Common Mistakes**
- Calling angles equal when they are in opposite segments; those are supplementary.
- Forgetting that the semicircle result needs a diameter, not any chord.
- Adding adjacent angles of a cyclic quadrilateral to 180° without proof.

**Try Yourself**
Fictional practice: In cyclic quadrilateral PQRS, angle P = 101°. Find angle R.
**Answer:** 79°.

### Lesson 3: Tangents and Chords
**Objective:** Apply perpendicular tangent-radius, equal tangents, and chord bisection.

**Key Words**
- Tangent — স্পর্শক — line touching a circle at exactly one point.
- Point of contact — স্পর্শবিন্দু — point where tangent touches.
- Secant — ছেদক — line cutting a circle at two points.
- Perpendicular — লম্ব — meeting at 90°.
- Bisect — সমদ্বিখণ্ডিত করা — divide into two equal parts.

**Explanation**
A tangent touches at one point T. Radius OT is perpendicular to the tangent; if it were not, a shorter perpendicular distance from O to the line would cut the circle at two points. From an external point P, the two tangents PA and PB are equal because right triangles OAP and OBP share hypotenuse OP and have equal radii OA = OB, so they are congruent. A line from the centre perpendicular to a chord bisects the chord. Equal chords are equidistant from the centre, and chords equidistant from the centre are equal.

| Property | Statement |
|---|---|
| Radius to tangent | Perpendicular at contact |
| Two tangents from one external point | Equal length |
| Centre perpendicular to chord | Bisects chord |
| Equal chords | Equal distance from centre |

> Bangla support: স্পর্শবিন্দুতে ব্যাসার্ধ স্পর্শকের ওপর লম্ব। বহিঃস্থ বিন্দু থেকে টানা দুটি স্পর্শক সমান। কেন্দ্র থেকে জ্যার ওপর লম্ব জ্যাকে সমদ্বিখণ্ডিত করে।

> **Definition Box:** A tangent is a line that meets a circle at exactly one point, called the point of contact.

**Worked Examples**
1. Fictional practice: Radius OT = 6 cm, external point P with OP = 10 cm, tangent PT. Find PT.
   - Step 1: Angle OTP = 90°, so PT² = OP² − OT² = 100 − 36 = 64.
   - Step 2: PT = 8 cm.
   - **Answer:** 8 cm.
2. Fictional practice: Chord AB = 16 cm, distance from centre O to chord is 6 cm. Find radius.
   - Step 1: Perpendicular from O bisects AB, so half-chord = 8 cm.
   - Step 2: Radius² = 8² + 6² = 64 + 36 = 100.
   - Step 3: Radius = 10 cm.
   - **Answer:** 10 cm.
3. Fictional practice: From P, tangents PA = 13 cm. Find PB and angle OAP if OA is radius to A.
   - Step 1: Tangents from same external point are equal, so PB = 13 cm.
   - Step 2: Radius to tangent is perpendicular, so angle OAP = 90°.
   - **Answer:** PB = 13 cm; angle OAP = 90°.

**svg-spec:** Circle centre O, external point P right, tangents to A top and B bottom, radii OA OB with right-angle marks, dashed OP; second small chord with perpendicular bisector; no person or face.

**Safe Practical Activity:** Draw a circle and a tangent using a set square against a radius. Keep ruler edges away from fingers when drawing and cap compass points.

**⚠ Common Mistakes**
- Drawing radius to a point on tangent that is not the contact point and claiming 90°.
- Using the whole chord instead of half after bisection.
- Assuming tangents from different external points are equal.

**Try Yourself**
Fictional practice: Radius 5 cm, OP = 13 cm. Find tangent length.
**Answer:** √(169 − 25) = √144 = 12 cm.

### Lesson 4: Loci — Paths with a Fixed Condition
**Objective:** Describe sets of points satisfying distance or angle conditions.

**Key Words**
- Locus — সঞ্চারপথ — set of all points satisfying a condition.
- Equidistant — সমদূরবর্তী — at equal distance.
- Perpendicular bisector — লম্ব সমদ্বিখণ্ডক — locus equidistant from two points.
- Angle bisector — কোণ সমদ্বিখণ্ডক — locus equidistant from angle arms.
- Parallel lines — সমান্তরাল রেখা — lines at fixed distance apart.

**Explanation**
A locus is not one point; it is every point that obeys a rule. Points at fixed distance r from a fixed point O form a circle radius r. Points equidistant from A and B form the perpendicular bisector of AB. Points equidistant from two intersecting lines form the bisectors of the angles between them. Points at fixed distance from a line form two parallel lines, one on each side. Intersection of two loci gives points satisfying both conditions, which is the idea behind many constructions.

| Condition | Locus |
|---|---|
| Fixed distance from a point | Circle |
| Equidistant from two points | Perpendicular bisector |
| Equidistant from two intersecting lines | Angle bisectors |
| Fixed distance from a line | Pair of parallel lines |
| Fixed distance from segment endpoints region | Combined straight and semicircular parts |

> Bangla support: সঞ্চারপথ মানে শর্ত মানা সব বিন্দুর সমষ্টি। দুই বিন্দু থেকে সমদূরবর্তী বিন্দুর সঞ্চারপথ লম্ব সমদ্বিখণ্ডক।

> **Definition Box:** The locus of a point is the set of all points satisfying a given geometric condition.

**Worked Examples**
1. Fictional practice: Describe points 4 cm from point O.
   - Step 1: Distance from O is fixed.
   - Step 2: All such points lie on a circle centre O radius 4 cm.
   - **Answer:** Circle with centre O and radius 4 cm.
2. Fictional practice: P is equidistant from A and B, and also 3 cm from A. Describe possible P.
   - Step 1: Equidistant condition gives perpendicular bisector of AB.
   - Step 2: Distance 3 cm from A gives circle centre A radius 3 cm.
   - Step 3: P is at intersection(s) of that line and circle, if they meet.
   - **Answer:** Intersection points of perpendicular bisector of AB with circle centre A radius 3 cm.
3. Fictional practice: A point moves so distance from line l is always 2 cm, on one specified side only.
   - Step 1: Fixed distance from a line gives a parallel line.
   - Step 2: One side only selects one of the pair.
   - **Answer:** The line parallel to l at distance 2 cm on the specified side.

**svg-spec:** Left: point O with dashed circle radius r. Right: segment AB with perpendicular bisector and equal distance marks to a point P; no person or face.

**Safe Practical Activity:** With compass fixed at 4 cm, draw a locus circle around a marked point. Hold compass by its top knob, keep the needle point down on paper only.

**⚠ Common Mistakes**
- Drawing only a few points and calling that the locus.
- Forgetting the second parallel line when both sides are allowed.
- Confusing equidistant from points with equidistant from lines.

**Try Yourself**
What is the locus of points equidistant from the sides of angle XYZ?
**Answer:** The bisector of angle XYZ (within the angle; full lines give both bisectors).

### Lesson 5: Median and Angle Bisector Theorems
**Objective:** Use Apollonius' theorem and the internal angle bisector ratio.

**Key Words**
- Median — মধ্যমা — segment from vertex to midpoint of opposite side.
- Apollonius' theorem — অ্যাপোলোনিয়াসের উপপাদ্য — relation for median length.
- Angle bisector theorem — কোণ সমদ্বিখণ্ডক উপপাদ্য — division ratio of opposite side.
- Midpoint — মধ্যবিন্দু — point dividing a segment equally.
- Ratio — অনুপাত — comparison by division.

**Explanation**
In triangle ABC, if M is midpoint of BC, Apollonius' theorem states AB² + AC² = 2AM² + 2BM². It follows by applying Pythagoras or cosine rule to the two halves and adding. If AD bisects angle A and meets BC at D, then BD/DC = AB/AC. The bisector divides the opposite side in the ratio of adjacent sides. This is proved by comparing areas of triangles ABD and ACD in two ways: same altitude to BC, and equal distances from D to AB and AC.

| Theorem | Formula |
|---|---|
| Apollonius, M midpoint of BC | AB² + AC² = 2AM² + 2BM² |
| Angle bisector, D on BC | BD / DC = AB / AC |
| External bisector (extension) | Divides externally in same ratio magnitude |

> Bangla support: মধ্যমার জন্য অ্যাপোলোনিয়াসের সূত্র, আর কোণ সমদ্বিখণ্ডক বিপরীত বাহুকে পার্শ্ববাহুদ্বয়ের অনুপাতে ভাগ করে।

> **Theorem Box:** The internal bisector of an angle of a triangle divides the opposite side in the ratio of the sides containing the angle.

**Worked Examples**
1. Fictional practice: Triangle sides AB = 5 cm, AC = 7 cm, BC = 8 cm, M midpoint of BC. Find median AM.
   - Step 1: BM = 4 cm.
   - Step 2: 5² + 7² = 2AM² + 2(4²); 25 + 49 = 2AM² + 32.
   - Step 3: 74 − 32 = 42 = 2AM², so AM² = 21.
   - Step 4: AM = √21 ≈ 4.58 cm.
   - **Answer:** √21 cm ≈ 4.58 cm.
2. Fictional practice: AB = 6 cm, AC = 9 cm, BC = 10 cm, bisector from A meets BC at D. Find BD and DC.
   - Step 1: BD/DC = 6/9 = 2/3.
   - Step 2: BD + DC = 10, parts total 5, each part 2 cm.
   - Step 3: BD = 4 cm, DC = 6 cm.
   - **Answer:** BD = 4 cm, DC = 6 cm.
3. Fictional practice: AB = 10 cm, AC = 15 cm, BD = 8 cm where D is on bisector. Find DC.
   - Step 1: BD/DC = AB/AC = 10/15 = 2/3.
   - Step 2: 8/DC = 2/3, so DC = 12 cm.
   - **Answer:** 12 cm.

**svg-spec:** Triangle ABC, M midpoint of BC with equal marks, median AM dashed; second triangle with bisector AD and ratio labels AB:AC = BD:DC; no person or face.

**Safe Practical Activity:** Draw a triangle, find midpoint by measuring with a ruler, draw median and measure sides to test Apollonius approximately. Keep ruler flat and pencil points away from hands.

**⚠ Common Mistakes**
- Using BM as whole BC in Apollonius' formula.
- Reversing BD/DC ratio.
- Applying bisector theorem to a median, or median theorem to a bisector.

**Try Yourself**
Fictional practice: AB = 8, AC = 12, BC = 15, bisector meets BC at D. Find BD.
**Answer:** Ratio 2:3, BD = 6.

### Lesson 6: Similar Triangles and Area Ratios
**Objective:** Prove similarity and connect side ratio to area ratio.

**Key Words**
- Similar triangles — সদৃশ ত্রিভুজ — same angles, sides in proportion.
- Scale factor — স্কেল গুণক — ratio of corresponding lengths.
- Corresponding sides — অনুরূপ বাহু — sides opposite equal angles.
- Area ratio — ক্ষেত্রফলের অনুপাত — ratio of areas.
- Altitude — উচ্চতা — perpendicular distance from vertex to base line.

**Explanation**
Triangles are similar if two angles match (AA), if sides are proportional (SSS similarity), or if two sides around an equal angle are proportional (SAS similarity). Corresponding lengths — sides, medians, altitudes, perimeters — share one ratio k. Areas share ratio k² because both base and height scale by k. Triangles with the same altitude have areas in ratio of their bases; triangles on the same base between same parallels have equal area.

| Comparison | Ratio |
|---|---|
| Corresponding sides | k |
| Perimeters, altitudes, medians | k |
| Areas of similar triangles | k² |
| Same altitude, bases b₁, b₂ | Areas ratio b₁ : b₂ |

> Bangla support: সদৃশ ত্রিভুজের বাহুর অনুপাত k হলে ক্ষেত্রফলের অনুপাত k²। একই উচ্চতার ত্রিভুজের ক্ষেত্রফল ভূমির অনুপাতে থাকে।

> **Theorem Box:** Areas of similar triangles are in the ratio of the squares of corresponding sides.

**Worked Examples**
1. Fictional practice: Triangle ABC ~ DEF, AB = 4 cm, DE = 6 cm, area ABC = 20 cm². Find area DEF.
   - Step 1: Scale factor from ABC to DEF = 6/4 = 3/2.
   - Step 2: Area ratio = (3/2)² = 9/4.
   - Step 3: Area DEF = 20 × 9/4 = 45 cm².
   - **Answer:** 45 cm².
2. Fictional practice: In triangle ABC, D on AB, E on AC, DE ∥ BC, AD = 3, DB = 6, DE = 4. Find BC.
   - Step 1: AD/AB = 3/(3+6) = 1/3, so triangle ADE ~ ABC.
   - Step 2: DE/BC = 1/3, so BC = 12.
   - **Answer:** 12 units.
3. Fictional practice: Triangles share altitude 5 cm, bases 6 cm and 9 cm. Find areas and ratio.
   - Step 1: Areas = ½×6×5 = 15 cm² and ½×9×5 = 22.5 cm².
   - Step 2: Ratio = 15 : 22.5 = 2 : 3, equal to base ratio 6:9.
   - **Answer:** 15 cm² and 22.5 cm²; ratio 2:3.

**svg-spec:** Small triangle inside larger sharing vertex A, DE parallel BC with parallel marks, side labels 3, 6, 4, 12; area shading light and dark; no person or face.

**Safe Practical Activity:** Draw two similar triangles on squared paper with scale factor 2 and count squares to compare area. Use a ruler for straight edges and keep compass closed if unused.

**⚠ Common Mistakes**
- Using side ratio directly for area instead of squaring it.
- Matching sides in wrong order when writing similarity.
- Assuming equal area means congruent triangles.

**Try Yourself**
Fictional practice: Similar triangles have side ratio 2:5. Small area 12 cm². Find large area.
**Answer:** 12 × 25/4 = 75 cm².

### Chapter Summary
Central angle is double inscribed angle on same arc.
Same-segment angles are equal.
The angle in a semicircle is 90°.
Cyclic opposite angles sum to 180°.
Radius to tangent is perpendicular at the point of contact.
Tangents from one external point are equal.
A line from the centre perpendicular to a chord bisects the chord.
Loci turn conditions into circles, perpendicular bisectors, angle bisectors, and parallels.
Apollonius relates a median to the sides of a triangle.
An angle bisector divides the opposite side in the ratio of adjacent sides.
Similar triangles scale lengths by k and areas by k².
Triangles with the same altitude have areas in the ratio of their bases.
The unifying method is to mark equal lengths and equal angles first.
Then choose the theorem whose conditions are exactly satisfied.
Finally, write the conclusion with its reason, not as a guess from the drawing.
A neat diagram is a tool for thinking, never a substitute for proof.
Measurements can suggest a result, but a theorem establishes it for every case.
Check every numerical answer against angle sums, triangle inequality, and sensible size.
If a length is longer than a hypotenuse in its right triangle, an error has occurred.
If an acute angle is reported above 90° in a right triangle, recheck the subtraction.

### Revision Notes
- Always name the arc or chord an angle stands on.
- Decide whether the central angle needed is minor or reflex.
- Mark equal radii on the diagram before using isosceles triangles.
- Mark equal tangents from the same external point.
- Mark midpoints before applying Apollonius' theorem.
- Mark parallel lines before claiming similar triangles.
- For area, square the linear ratio.
- For same altitude, compare bases directly.
- Write each proof step with a reason in brackets.
- Keep units with lengths and square units with areas.
- Round only at the final step when an approximate value is requested.
- Re-read the question to confirm which angle or side was requested.
- In cyclic quadrilaterals, pair opposite vertices, not adjacent ones.
- In locus questions, state the whole set, not a single example point.
- In construction-linked questions, intersections must satisfy both conditions.
- A diameter is the signal to look for a right angle.
- A tangent is the signal to draw the radius to the contact point.
- A chord with centre distance is the signal to halve the chord.
- A bisector is the signal to write a side ratio.
- A median is the signal to consider squares of sides.

### Key Terms
| Term | Meaning |
|---|---|
| Central angle | Angle at circle centre |
| Inscribed angle | Angle on circle |
| Cyclic quadrilateral | All vertices on a circle |
| Tangent | Line touching at one point |
| Locus | Set of points satisfying a condition |
| Median | Vertex to midpoint of opposite side |
| Similar triangles | Equal angles, proportional sides |
| Scale factor | Ratio of corresponding lengths |

### Exam Tips
- Redraw the diagram large and label given equal lengths before calculating.
- In circle proofs, look first for diameter, tangent contact, and same segment.
- Check arithmetic by angle sums 180° and 360°.
- State theorem name beside each key step; marks are given for reasons.
- For ratio questions, write parts clearly before substituting numbers.

### Practice Exercises
1. Fictional practice: Central angle 126°, find inscribed angle. **Answer:** 63°.
2. Fictional practice: Inscribed angle 41°, find central angle on same arc. **Answer:** 82°.
3. Fictional practice: Cyclic quadrilateral angles 88° and 104° adjacent; find opposite angles. **Answer:** 92° and 76°.
4. Fictional practice: Diameter AB, P on circle, angle PBA = 35°. Find angle PAB. **Answer:** 55°.
5. Fictional practice: Radius 9 cm, OP = 15 cm, find tangent length. **Answer:** 12 cm.
6. Fictional practice: Chord 24 cm, distance from centre 5 cm, find radius. **Answer:** 13 cm.
7. Describe locus equidistant from two intersecting lines. **Answer:** Their angle bisectors.
8. Fictional practice: AB=6, AC=8, BC=10, median to BC. Find median. **Answer:** BM=5; 36+64=2AM²+50, AM²=25, AM=5 cm.
9. Fictional practice: AB=9, AC=12, BC=14, bisector divides BC. Find parts. **Answer:** Ratio 3:4, parts 6 cm and 8 cm.
10. Fictional practice: Similar triangles side ratio 3:4, small area 27 cm². Find large area. **Answer:** 48 cm².

### MCQ
1. Central angle on an arc is 100°. Inscribed angle on same arc is: a) 200° b) 50° c) 100° d) 25° **Answer: b** — Half of central angle.
2. Angle in a semicircle is: a) 90° b) 45° c) 180° d) 60° **Answer: a** — Half of 180° central angle.
3. Opposite angles of cyclic quadrilateral sum to: a) 90° b) 270° c) 180° d) 360° **Answer: c** — Supplementary.
4. Radius to a tangent at contact is: a) parallel b) equal c) bisector d) perpendicular **Answer: d** — Tangent-radius theorem.
5. Tangents from same external point are: a) equal b) perpendicular c) parallel d) double radius **Answer: a** — Congruent right triangles.
6. Angles in same segment are: a) supplementary b) equal c) complementary d) reflex **Answer: b** — Same chord, same side.
7. Locus equidistant from two points is: a) circle b) parallel line c) perpendicular bisector d) angle bisector **Answer: c** — Equal distances to endpoints.
8. Chord length 16, distance from centre 6, radius is: a) 10 b) 8 c) 22 d) 14 **Answer: a** — Half-chord 8, 8-6-10 triangle.
9. Angle bisector divides opposite side in ratio of: a) areas b) altitudes c) medians d) adjacent sides **Answer: d** — Bisector theorem.
10. Similar triangles side ratio 2:3, area ratio is: a) 2:3 b) 4:9 c) 3:2 d) 8:27 **Answer: b** — Square linear ratio.
11. Apollonius uses M as: a) foot of altitude b) circumcentre c) midpoint of BC d) contact point **Answer: c** — Median to midpoint.
12. Locus at fixed distance from a point is: a) circle b) straight line c) semicircle only d) pair of lines **Answer: a** — Constant radius.
13. If inscribed angle is 130° on minor arc, reflex central angle is: a) 65° b) 260° c) 130° d) 230° **Answer: b** — Double inscribed angle.
14. Same altitude triangles areas ratio equals: a) height ratio b) square of bases c) base ratio d) perimeter ratio **Answer: c** — Area = ½ base × same height.
15. Centre perpendicular to chord: a) doubles chord b) is tangent c) equals radius d) bisects chord **Answer: d** — Chord bisection property.

### Short Questions
1. State central-inscribed angle theorem. **Answer:** Central angle is double inscribed angle on same arc.
2. Why is angle in semicircle 90°? **Answer:** Diameter gives central angle 180°, half is 90°.
3. Fictional practice: Cyclic angle 117°, find opposite. **Answer:** 63°.
4. Why are tangents from one point equal? **Answer:** Congruent right triangles with equal radii and common hypotenuse.
5. What is locus equidistant from sides of an angle? **Answer:** Angle bisector.
6. Write Apollonius' theorem. **Answer:** AB² + AC² = 2AM² + 2BM², M midpoint of BC.
7. Fictional practice: AB:AC = 5:7, BC = 24, bisector parts? **Answer:** 10 and 14.
8. Side ratio 1:4, area ratio? **Answer:** 1:16.

### Creative Questions
1. Stimulus: Fictional practice: Circle centre O, diameter AB, P on circle, angle PAB = 32°, Q in same segment as P on chord AB side, cyclic quadrilateral APBQ.
   a) Find angle APB. **Answer:** 90°, angle in semicircle.
   b) Find angle PBA. **Answer:** 180 − 90 − 32 = 58°.
   c) If angle AQB stands in same segment as APB, find it. **Answer:** 90°, equal same-segment angles.
   d) If angle PAQ = 70° in cyclic quadrilateral, find angle PBQ opposite it. **Answer:** 110°, supplementary.
2. Stimulus: Fictional practice: External point P, tangents PA and PB to a circle centre O, OA = 7 cm, OP = 25 cm. Separately, in another circle, chord CD = 48 cm is at distance 7 cm from its centre.
   a) Angle OAP? **Answer:** 90°, radius perpendicular to tangent.
   b) Find PA. **Answer:** √(625 − 49) = √576 = 24 cm.
   c) Find PB. **Answer:** 24 cm, equal tangents.
   d) Find radius from chord CD data. **Answer:** Half-chord 24, radius = √(24² + 7²) = √625 = 25 cm.
3. Stimulus: Fictional practice: Triangle ABC, AB = 12 cm, AC = 18 cm, BC = 20 cm. AD is angle bisector, M is midpoint of BC. Triangle DEF similar to ABC with scale factor 1/2 from ABC to DEF, area ABC = 80 cm².
   a) Find BD:DC. **Answer:** AB:AC = 12:18 = 2:3.
   b) Find BD and DC. **Answer:** Parts total 5, each 4 cm; BD = 8 cm, DC = 12 cm.
   c) Find median AM. **Answer:** BM = 10; 144 + 324 = 2AM² + 200; 468 − 200 = 268 = 2AM²; AM² = 134; AM = √134 ≈ 11.58 cm.
   d) Find area DEF. **Answer:** Area ratio (1/2)² = 1/4; area = 20 cm².
