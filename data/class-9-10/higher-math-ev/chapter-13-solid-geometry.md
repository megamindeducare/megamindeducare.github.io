# Class 9-10 — Higher Mathematics (English Version, Science Group)
## Chapter 13: Solid Geometry

### Editorial Note
আসসালামু আলাইকুম। This chapter is original writing prepared for learning; it is not copied or translated from any textbook. Explanations are in English with Bangla support so that English Version learners can build both mathematical and language confidence. Status: qc (quality-checked draft), not verified against a printed edition; printed pages unverified. All examples are fictional practice unless stated otherwise. We respect all religions, treat every learner with equal dignity, and allow no bullying, mockery, or exclusion in classroom discussion.

### Chapter Introduction
Plane geometry studies flat shapes with length and width. Solid geometry studies three-dimensional objects — objects that also have height or depth and occupy space. A book, a water tank, a cone-shaped funnel, and a ball are solids. For each solid we ask two practical questions: how much material is needed to cover its surface, and how much space or liquid it can hold. The first is surface area, measured in square units; the second is volume, measured in cubic units. This chapter builds formulas for prisms, pyramids, cylinders, cones, spheres, and frustums, sketches why the formulas work, and combines solids to solve practical problems.
> Bangla support: সমতল জ্যামিতি দ্বিমাত্রিক আকৃতি নিয়ে, আর ঘন জ্যামিতি ত্রিমাত্রিক বস্তু নিয়ে আলোচনা করে। পৃষ্ঠের ক্ষেত্রফল বর্গ এককে এবং আয়তন ঘন এককে মাপা হয়।

### Learning Outcomes
By the end of this chapter, learners will be able to:
1. Identify faces, edges, vertices, bases, and lateral surfaces of common solids.
2. Calculate surface area and volume of prisms, including cubes and cuboids.
3. Calculate surface area and volume of pyramids using slant height.
4. Calculate curved and total surface area and volume of cylinders and cones.
5. Calculate surface area and volume of spheres and hemispheres.
6. Calculate volume and surface area of a frustum of a cone or pyramid.
7. Solve problems on composite solids by adding or subtracting parts.
8. Convert units correctly and apply formulas to practical fictional problems.

### Lesson 1: Solids, Prisms, Cubes and Cuboids
**Objective:** Recognise solids and calculate surface area and volume of prisms, cubes, and cuboids.
**Key Words**
- Solid — ঘনবস্তু — a three-dimensional object occupying space.
- Prism — প্রিজম — a solid with two congruent parallel polygonal bases joined by rectangles.
- Face — তল — a flat surface of a solid.
- Edge — ধার — where two faces meet.
- Vertex — শীর্ষবিন্দু — a corner where edges meet.

**Explanation**
A prism keeps the same cross-section all along its length. If the base area is B and the distance between the two bases (the length or height of the prism) is h, then slicing the prism into thin layers shows volume = B × h. The lateral surface unfolds into rectangles, so lateral area = perimeter of base × h. Total surface area = lateral area + 2B.

A cuboid with length l, width w, height h is a rectangular prism. Its six faces form three pairs. A cube is a cuboid with all edges equal to a.

| Solid | Volume | Total surface area | Lateral area |
|---|---|---|---|
| Prism (base B, perimeter P, height h) | Bh | Ph + 2B | Ph |
| Cuboid l × w × h | lwh | 2(lw + wh + hl) | 2h(l + w) |
| Cube, edge a | a³ | 6a² | 4a² |
| Triangular prism (triangle base b, height t, length L) | (1/2 bt)L | bt + (sum of 3 sides)L | (sum of 3 sides)L |

Euler's relation for many polyhedra: Faces + Vertices = Edges + 2. A cube: 6 + 8 = 12 + 2 ✓. A square pyramid: 5 + 5 = 8 + 2 ✓.
> Bangla support: প্রিজমের আয়তন = ভূমির ক্ষেত্রফল × উচ্চতা। ঘনক ও আয়তঘন প্রিজমের বিশেষ রূপ।
> **Formula Box:** Prism V = Bh, lateral area = Ph; cuboid V = lwh, TSA = 2(lw+wh+hl); cube V = a³, TSA = 6a².

**Derivation sketch — why V=Bh:** Slice a prism parallel to its base into many thin slabs of thickness Δh.
Each slab has volume approximately B×Δh, whatever the base shape.
Adding all slabs gives B×(sum of thicknesses)=Bh exactly in the limit.
This is why triangular, pentagonal, and circular (cylinder) prisms share one idea.
**Reading a net:** A net is the surface unfolded flat without overlap.
Counting net faces helps avoid missing a base in total surface area.
For a cuboid net, opposite rectangles are congruent in pairs.
Mark equal lengths with the same tick marks on your sketch.
Diagonal of a cuboid (space diagonal) is √(l²+w²+h²), by Pythagoras twice.
Example check: 3-4-12 cuboid diagonal = √(9+16+144)=√169=13.
Longest rod fitting inside a box is this space diagonal (fictional practice idea).
Face diagonal of l×w face is √(l²+w²), a common first step.
Always decide: is the question about covering (area), filling (volume), or fitting (length)?
That one decision selects the correct family of formulas.
Units then confirm the choice: cm, cm², or cm³ respectively.

**Worked Examples**
1. Fictional practice: A cuboid tank is 5 m × 3 m × 2 m. Find volume and total surface area.
Step 1: V = 5×3×2 = 30 m³. Step 2: TSA = 2(15+6+10)=2×31=62 m². **Answer: 30 m³; 62 m².**
2. Fictional practice: A triangular prism has right-triangle base legs 6 cm, 8 cm, hypotenuse 10 cm, length 12 cm. Find volume and TSA.
Base area = ½×6×8=24 cm². V=24×12=288 cm³. Lateral = (6+8+10)×12=288 cm². TSA=288+2×24=336 cm². **Answer: 288 cm³; 336 cm².**
3. Fictional practice: A cube has TSA 150 cm². Find its volume.
6a²=150 ⇒ a²=25 ⇒ a=5 cm. V=125 cm³. **Answer: 125 cm³.**

**svg-spec:** Isometric cuboid and triangular prism outlines with labelled l, w, h and base shading; symbolic diagram, no person.
**Safe Practical Activity:** Measure a classroom book box with a ruler, compute its volume and surface area, and compare with a partner respectfully.
**⚠ Common Mistakes**
- Using perimeter instead of base area for volume.
- Forgetting the two bases in total surface area.
- Mixing cm² and cm³.
**Try Yourself:** A cuboid 4 cm × 4 cm × 9 cm: find volume. **Answer: 144 cm³.**

### Lesson 2: Pyramids
**Objective:** Calculate surface area and volume of pyramids using vertical height and slant height.
**Key Words**
- Pyramid — পিরামিড — solid with polygonal base and triangular faces meeting at an apex.
- Apex — শীর্ষ — top point of a pyramid or cone.
- Slant height — তির্যক উচ্চতা — height of a triangular face from apex to base edge midpoint.
- Regular pyramid — সুষম পিরামিড — base is regular polygon and apex is above centre.
- Lateral face — পার্শ্বতল — triangular side face.

**Explanation**
A pyramid tapers to a point. Experiments with filling show three pyramids of the same base and height fill the corresponding prism, suggesting V = (1/3)Bh, where h is vertical height. For surface area we need slant height l, the altitude of each triangular face. For a regular pyramid, lateral area = ½ × perimeter of base × slant height, because it is the sum of congruent triangles: each ½ × side × l.

If base is a square of side a and vertical height h, distance from centre to midpoint of a side is a/2, so by Pythagoras l = √(h² + (a/2)²).

| Pyramid | Volume | Lateral area | Total area |
|---|---|---|---|
| General, base B, height h | (1/3)Bh | sum of triangle areas | lateral + B |
| Regular, perimeter P, slant l | (1/3)Bh | ½Pl | ½Pl + B |
| Square base a, height h | (1/3)a²h | 2al where l=√(h²+a²/4) | 2al + a² |

> Bangla support: পিরামিডের আয়তন একই ভূমি ও উচ্চতার প্রিজমের এক-তৃতীয়াংশ। আয়তনে লম্ব উচ্চতা, ক্ষেত্রফলে তির্যক উচ্চতা লাগে।
> **Definition Box:** Slant height is measured along the sloping face; vertical height is measured straight down inside the solid. They are not interchangeable.

**Derivation sketch — why one-third:** Take a cube and join its centre to all faces, forming six pyramids.
Each pyramid has base a face of the cube and height half the cube edge.
Six equal pyramids fill the cube, so each is one-sixth of cube volume.
Writing cube edge 2h gives pyramid volume (1/6)(2h)³=(4/3)h³.
Its base area is (2h)²=4h², so (1/3)Bh=(1/3)(4h²)(h)=(4/3)h³, matching.
Similarity/slicing extends the result to any pyramid shape.
**Tent and roof problems:** Cloth usually covers lateral faces only, not the floor.
Painting a pyramid model usually includes the base unless it sits on a table.
Read wording for 'open', 'closed', 'without base', or 'including base'.
Edge length (apex to base corner) differs from slant height (apex to side midpoint).
For square base a, half-diagonal is a/√2, used for edge length via Pythagoras.
Do not substitute edge length into lateral-area formula.
Label the right triangle h–(a/2)–l on every pyramid sketch.

**Worked Examples**
1. Fictional practice: Square pyramid base side 10 cm, vertical height 12 cm. Find volume and TSA.
B=100, V=⅓×100×12=400 cm³. l=√(144+25)=13 cm. Lateral=½×40×13=260. TSA=260+100=360 cm². **Answer: 400 cm³; 360 cm².**
2. Fictional practice: Regular hexagonal pyramid, base side 6 cm, slant height 10 cm, vertical height 8 cm. Base area given as 93.53 cm² (approx). Find lateral area and volume approx.
P=36, lateral=½×36×10=180 cm². V=⅓×93.53×8≈249.41 cm³. **Answer: 180 cm²; ≈249.41 cm³.**
3. Fictional practice: A pyramid volume is 192 cm³, base area 48 cm². Find height.
192=⅓×48×h=16h ⇒ h=12 cm. **Answer: 12 cm.**

**svg-spec:** Square pyramid wireframe with vertical height dashed inside and slant height on one face; symbolic, no person.
**Safe Practical Activity:** Fold a paper net of a square pyramid, label base, apex, and slant height before folding.
**⚠ Common Mistakes**
- Using slant height in the volume formula.
- Forgetting the factor 1/3.
- Adding base area when only lateral area is asked (e.g., tent cloth without floor).
**Try Yourself:** Square pyramid base 6 cm, height 4 cm: volume? **Answer: 48 cm³ (⅓×36×4).**

### Lesson 3: Cylinders and Cones
**Objective:** Derive and apply surface area and volume formulas for cylinders and cones.
**Key Words**
- Cylinder — বেলন — solid with two congruent circular bases.
- Cone — শঙ্কু — solid with circular base tapering to apex.
- Curved surface — বক্রতল — the rounded side surface.
- Radius — ব্যাসার্ধ — distance from centre to circle edge.
- Generator / slant height — তির্যক ধার — line from cone apex to base rim.

**Explanation**
A cylinder is like a prism with circular base: V = πr²h. Its curved surface unrolls into a rectangle of width 2πr (circumference) and height h, so curved area = 2πrh. Total area adds two circles: 2πr(h+r).

A cone is like a pyramid with circular base: V = (1/3)πr²h. Its curved surface unrolls into a sector of a circle of radius l (slant height) whose arc is 2πr. Sector area = ½ × arc × radius = ½ × 2πr × l = πrl. Total area = πr(l+r). Also l = √(r²+h²).

| Solid | Volume | Curved area | Total area |
|---|---|---|---|
| Cylinder r, h | πr²h | 2πrh | 2πr(h+r) |
| Cone r, h, slant l | (1/3)πr²h | πrl | πr(l+r) |
| Hollow/open cylinder (one end open) | πr²h | 2πrh | 2πrh + πr² |

Use π ≈ 3.1416 or 22/7 as instructed; state which you used.
> Bangla support: বেলনের বক্রতল খুললে আয়তক্ষেত্র হয়; শঙ্কুর বক্রতল খুললে বৃত্তকলা হয়।
> **Formula Box:** Cylinder V=πr²h, CSA=2πrh; Cone V=⅓πr²h, CSA=πrl, l=√(r²+h²).

**Derivation sketch — sector area:** A full circle radius l has area πl² and circumference 2πl.
Cone net sector arc is 2πr, which is fraction r/l of full circumference.
So sector area is fraction r/l of πl², giving πrl.
This elegant argument is worth reproducing in exams when asked to derive.
**Rolling and pipes:** A rolled sheet forms curved surface only; ends may be open.
A pipe is a hollow cylinder: material volume = π(R²−r²)h for outer R, inner r.
Painting outside of pipe uses outer curved area 2πRh.
Water flowing through pipe uses inner radius for capacity.
Distinguish these radii carefully in wording.
**Cone from sector:** If sector radius is l and arc 2πr, base radius is determined by arc.
Increasing h with fixed r increases l and therefore curved area.
Volume grows linearly with h, area roughly with l.
Check whether height or slant height is given before choosing formula.

**Worked Examples**
1. Fictional practice: Cylinder r=7 cm, h=10 cm, π=22/7. Find V and TSA.
V=(22/7)×49×10=1540 cm³. TSA=2×(22/7)×7×17=748 cm². **Answer: 1540 cm³; 748 cm².**
2. Fictional practice: Cone r=3 cm, h=4 cm, π=3.1416. Find V and CSA.
l=5 cm. V=⅓×3.1416×9×4=37.6992 cm³. CSA=3.1416×3×5=47.124 cm². **Answer: ≈37.70 cm³; ≈47.12 cm².**
3. Fictional practice: A conical cup holds 154 cm³, r=7 cm, π=22/7. Find height.
154=⅓×(22/7)×49×h=(154/3)h ⇒ h=3 cm. **Answer: 3 cm.**

**svg-spec:** Cylinder beside its unrolled rectangle and cone beside its sector net, arrows showing 2πr; symbolic, no person.
**Safe Practical Activity:** Wrap paper around a clean tin can, unroll it, and measure the rectangle to verify width equals circumference.
**⚠ Common Mistakes**
- Using diameter as radius.
- Using h instead of l for cone curved area.
- Forgetting to state π approximation.
**Try Yourself:** Cylinder r=2, h=5, π=3.1416: volume? **Answer: ≈62.83 cubic units (3.1416×4×5).**

### Lesson 4: Spheres and Hemispheres
**Objective:** Calculate surface area and volume of spheres and hemispheres and relate them to cylinders.
**Key Words**
- Sphere — গোলক — set of points at fixed distance r from centre.
- Hemisphere — অর্ধগোলক — half of a sphere.
- Great circle — মহাবৃত্ত — largest circle on sphere, radius r.
- Diameter — ব্যাস — 2r through centre.
- Shell — খোলক — hollow sphere between two radii.

**Explanation**
Archimedes showed a sphere of radius r fits in a cylinder of radius r and height 2r, and the sphere's volume is two-thirds of that cylinder: V = (2/3)π r²(2r) = (4/3)πr³. Its surface area equals the cylinder's curved area: 2πr(2r)=4πr². A hemisphere is half: volume (2/3)πr³; curved area 2πr²; total area including flat circular base 3πr².

For a hollow spherical shell with outer radius R and inner radius r, volume of material = (4/3)π(R³−r³).

| Solid | Volume | Curved area | Total area |
|---|---|---|---|
| Sphere r | (4/3)πr³ | 4πr² | 4πr² |
| Hemisphere r | (2/3)πr³ | 2πr² | 3πr² |
| Spherical shell R, r | (4/3)π(R³−r³) | outer 4πR² | as asked |

> Bangla support: গোলকের পৃষ্ঠের ক্ষেত্রফল 4πr² এবং আয়তন (4/3)πr³। অর্ধগোলকের সমতল ভূমি যোগ করলে মোট ক্ষেত্রফল 3πr²।
> **Formula Box:** Sphere V=(4/3)πr³, A=4πr²; Hemisphere V=(2/3)πr³, TSA=3πr².

**Derivation sketch — surface area idea:** Wrap string around a sphere in close bands (classroom model).
Bands cover area equal to curved surface of circumscribing cylinder, 4πr².
Formal proof needs calculus, but Archimedes' result can be quoted at SSC level.
**Scaling:** Doubling radius multiplies area by 4 and volume by 8.
Tripling radius multiplies area by 9 and volume by 27.
This explains why large tanks hold much more per unit material.
**Melting and recasting:** Volume is conserved when a solid is melted and recast (idealised).
Set old volume equal to new volume and solve for unknown dimension.
Surface area is not conserved in recasting; it usually changes.
Number of small spheres from a big sphere = ratio of volumes = (R/r)³.
Always check the count is a whole number in such fictional problems.
Hemispherical bowl capacity uses inner radius if thickness is given.

**Worked Examples**
1. Fictional practice: Sphere r=7 cm, π=22/7. Find area and volume.
A=4×(22/7)×49=616 cm². V=(4/3)×(22/7)×343=4312/3≈1437.33 cm³. **Answer: 616 cm²; ≈1437.33 cm³.**
2. Fictional practice: Hemisphere bowl r=6 cm, π=3.1416. Capacity and total area (including rim disc for a lid calculation)?
V=(2/3)×3.1416×216=452.3904 cm³. TSA=3×3.1416×36=339.2928 cm². **Answer: ≈452.39 cm³; ≈339.29 cm².**
3. Fictional practice: Sphere volume equals cylinder volume; cylinder r=3, h=8 (π cancels). Find sphere radius.
(4/3)πr³=π×9×8=72π ⇒ r³=54 ⇒ r≈3.78. **Answer: ≈3.78 units.**

**svg-spec:** Sphere inside transparent cylinder of height 2r with radius lines; symbolic, no person.
**Safe Practical Activity:** Measure a ball's circumference with string, estimate r = C/(2π), then estimate volume.
**⚠ Common Mistakes**
- Writing (4/3)πr² for volume (power must be 3).
- For hemisphere total area, forgetting flat base when it is included.
- Cubing incorrectly: (2r)³ = 8r³, not 2r³.
**Try Yourself:** Sphere r=3, π=3.1416: surface area? **Answer: ≈113.10 square units (4×3.1416×9).**


### Lesson 5: Frustums
**Objective:** Calculate volume and surface area of frustums of cones and pyramids.
**Key Words**
- Frustum — ছিন্নক / ফ্রাস্টাম — part of cone/pyramid left after cutting off top by parallel plane.
- Lower base — নিচের ভূমি — larger base.
- Upper base — উপরের ভূমি — smaller cut face.
- Similar — সদৃশ — same shape, proportional lengths.
- Truncated — ছিন্ন — cut off.

**Explanation**
A frustum is a big cone minus a smaller similar cone on top. For a conical frustum with lower radius R, upper radius r, vertical height h, and slant height l = √(h²+(R−r)²):
Volume = (1/3)πh(R² + Rr + r²). This comes from subtracting cone volumes and simplifying using similarity.
Curved area = π(R+r)l (big cone πR L minus small cone πr(L−l), simplified). Total area = π(R+r)l + πR² + πr².

For a pyramidal frustum with base areas B₁, B₂ and height h: V = (h/3)(B₁ + B₂ + √(B₁B₂)).

| Frustum | Volume | Curved/lateral area |
|---|---|---|
| Conical R, r, h, l | (1/3)πh(R²+Rr+r²) | π(R+r)l |
| Pyramidal B₁, B₂, h | (h/3)(B₁+B₂+√(B₁B₂)) | sum of trapezium faces |

Check special cases: if r=0, conical formula gives (1/3)πhR², a cone ✓. If r=R, gives πhR², a cylinder ✓. Such checks build confidence.
> Bangla support: ফ্রাস্টাম হলো বড় শঙ্কু থেকে ছোট শঙ্কু বাদ দেওয়ার পরের অংশ। r=0 হলে শঙ্কু, r=R হলে বেলন পাওয়া যায়।
> **Formula Box:** Conical frustum V=(1/3)πh(R²+Rr+r²), CSA=π(R+r)l, l=√(h²+(R−r)²).

**Derivation sketch — frustum volume:** Let small removed cone height be x, big cone height x+h.
Similarity gives r/R = x/(x+h), so x = rh/(R−r) when R≠r.
Subtract volumes: (1/3)πR²(x+h) − (1/3)π r²x.
Substituting x and simplifying yields (1/3)πh(R²+Rr+r²).
You may quote final formula; derivation sketch earns understanding marks.
**Buckets and lampshades:** Bucket sheet includes curved area plus bottom disc, not top opening.
Lampshade (open both ends) is curved area only.
Plant pot frustum may need both discs excluded for soil surface.
Underline 'open' ends in the question statement.
**Similar frustum sections:** Radius changes linearly with height along frustum.
At mid-height, radius is average (R+r)/2.
This helps estimate volume by average-area methods as a check.
Exact formula remains the required method in exams.

**Worked Examples**
1. Fictional practice: Bucket frustum R=14 cm, r=7 cm, h=12 cm, π=22/7. Capacity?
V=⅓×(22/7)×12×(196+98+49)=⅓×(22/7)×12×343=4312 cm³. **Answer: 4312 cm³ = 4.312 litres.**
2. Fictional practice: Same bucket, curved area (sheet metal side only), π=22/7.
l=√(144+49)=√193≈13.89 cm. CSA=(22/7)×21×13.89≈66×13.89≈916.74 cm². **Answer: ≈916.7 cm².**
3. Fictional practice: Pyramidal frustum B₁=100 cm², B₂=36 cm², h=9 cm. Volume?
V=(9/3)(100+36+√3600)=3×(136+60)=588 cm³. **Answer: 588 cm³.**

**svg-spec:** Conical frustum with R, r, h, l labelled and dashed extension to apex; symbolic, no person.
**Safe Practical Activity:** Measure top and bottom diameters and height of a clean bucket; estimate capacity and compare with litre marks if available.
**⚠ Common Mistakes**
- Using R−r instead of R+r in curved area.
- Forgetting Rr middle term in volume.
- Using diameter instead of radius for both bases.
**Try Yourself:** Frustum R=6, r=3, h=4, π=3.1416: volume? **Answer: ≈263.89 (⅓×3.1416×4×(36+18+9)=⅓×3.1416×4×63).**

### Lesson 6: Composite Solids, Unit Conversion and Practical Problems
**Objective:** Combine solids, convert units, and solve multi-step practical fictional problems.
**Key Words**
- Composite solid — যৌগিক ঘনবস্তু — solid made by joining or removing parts.
- Capacity — ধারণক্ষমতা — volume a container holds, often in litres.
- Conversion — রূপান্তর — changing units, e.g., cm³ to litres.
- Density (intro) — ঘনত্ব — mass per unit volume.
- Estimate — আসন্ন মান — approximate value with stated rounding.

**Explanation**
Strategy: sketch, split into known solids, decide add or subtract, keep units consistent, then convert at the end. For surface area of joined solids, joined faces are internal and must not be counted twice — or at all.

Unit conversion: 1 m = 100 cm, so 1 m² = 10,000 cm² and 1 m³ = 1,000,000 cm³. 1 litre = 1000 cm³ = 0.001 m³. 1 m³ = 1000 litres.

| Conversion | Relation |
|---|---|
| Length | 1 m = 100 cm = 1000 mm |
| Area | 1 m² = 10⁴ cm² |
| Volume | 1 m³ = 10⁶ cm³ = 1000 L |
| Capacity | 1 L = 1000 cm³; 1 mL = 1 cm³ |

> Bangla support: যৌগিক বস্তুকে পরিচিত অংশে ভাগ করো। ক্ষেত্রফলের রূপান্তরে বর্গ এবং আয়তনে ঘন করতে হয়।
> **Definition Box:** 1 litre is exactly the volume of a cube of side 10 cm: 10×10×10 = 1000 cm³.

**Composite strategy in detail:** Step 1: sketch and label every dimension.
Step 2: list component solids with their r, h, l values in a small table.
Step 3: mark add (+) or subtract (−) for volume.
Step 4: for area, list exposed surfaces only, crossing out internal faces.
Step 5: calculate with exact π form, round only at end.
Step 6: sanity-check magnitude against a bounding box or cylinder.
**Cost problems:** Cost = area × rate per unit area, or volume × rate per unit volume.
Convert area to m² if rate is per m², even if lengths were in cm.
Wastage percentage, if given, increases material needed: multiply by (1+wastage/100).
**Capacity vs volume:** Capacity is inner volume; outer dimensions include wall thickness.
Subtract twice thickness from outer length/width for inner size of a box.
For a tank open at top, subtract thickness once from height.
These reading details decide many practical marks.

**Worked Examples**
1. Fictional practice: A toy is a cylinder (r=3 cm, h=8 cm) with a hemisphere (r=3 cm) on top. π=3.1416. Total volume?
Cylinder: 3.1416×9×8=226.1952. Hemisphere: (2/3)×3.1416×27=56.5488. Total=282.744 cm³. **Answer: ≈282.74 cm³.**
2. Fictional practice: A water tank cuboid 2 m × 1.5 m × 1 m is filled to 80%. How many litres?
Full V=3 m³=3000 L. 80% = 2400 L. **Answer: 2400 litres.**
3. Fictional practice: A solid cone (r=6, h=8) is removed from a cylinder (r=6, h=8), π=3.1416. Remaining volume?
Cylinder=3.1416×36×8=904.7808. Cone=⅓ of that=301.5936. Remainder=603.1872 cm³. **Answer: ≈603.19 cm³.**

**svg-spec:** Cylinder with hemisphere cap and a cuboid tank with water level line; symbolic, no person.
**Safe Practical Activity:** Design a fictional rainwater tank on paper for a school garden; calculate capacity in litres and present respectfully.
**⚠ Common Mistakes**
- Converting m³ to cm³ by multiplying by 100 instead of 1,000,000.
- Counting internal joined faces in surface area.
- Rounding too early in multi-step problems.
**Try Yourself:** Convert 2.5 m³ to litres and cm³. **Answer: 2500 L; 2,500,000 cm³.**

**Formula map for quick revision**

| Solid | Volume | Curved/lateral | Total |
|---|---|---|---|
| Cuboid | lwh | 2h(l+w) | 2(lw+wh+hl) |
| Cube | a³ | 4a² | 6a² |
| Prism | Bh | Ph | Ph+2B |
| Pyramid | ⅓Bh | ½Pl (regular) | lateral+B |
| Cylinder | πr²h | 2πrh | 2πr(h+r) |
| Cone | ⅓πr²h | πrl | πr(l+r) |
| Sphere | (4/3)πr³ | 4πr² | 4πr² |
| Hemisphere | (2/3)πr³ | 2πr² | 3πr² |
| Frustum (cone) | (1/3)πh(R²+Rr+r²) | π(R+r)l | CSA+πR²+πr² |

Memorise this map by families: prism-like, pyramid-like, sphere family.
Notice pyramid-like volumes all carry factor one-third.
Notice curved areas of cylinder, cone, frustum share pattern π×(radius sum)×(slant/height).
For cylinder radius sum is 2r and slant is h, giving 2πrh.
For cone radius sum is r+0, giving πrl.
For frustum radius sum is R+r, giving π(R+r)l.
Seeing one pattern reduces memory load and errors.
Similarly volumes: prism Bh, pyramid ⅓Bh, frustum between them.
Sphere stands alone but links to its circumscribing cylinder.
Practise writing the map from memory in under three minutes.
Then solve one mixed problem from each row.
Errors usually come from r/h/l confusion, not arithmetic.
Slow down at substitution stage; speed up at recall stage.

### Chapter Summary
Prisms and cylinders: V = base area × height. Pyramids and cones: V = one-third of that. Sphere V=(4/3)πr³, A=4πr². Curved areas come from unrolling: cylinder 2πrh, cone πrl, frustum π(R+r)l. Frustum volume (1/3)πh(R²+Rr+r²) contains cone and cylinder as special cases. Composite problems need careful splitting, internal-face care, and correct unit conversion (1 m³=1000 L).

### Revision Notes
- Always label r, h, l separately; l²=r²+h² for cone, l²=h²+(a/2)² for square pyramid.
- State π value used; keep exact form until final step when possible.
- Check dimensions: area answers square units, volume cubic units.
- Sanity-check with special cases (frustum r=0, r=R).
- Sketch every composite solid before calculating.

### Key Terms
| Term | বাংলা | Meaning |
|---|---|---|
| Prism | প্রিজম | Same cross-section throughout |
| Pyramid | পিরামিড | Polygonal base to apex |
| Cylinder | বেলন | Circular prism |
| Cone | শঙ্কু | Circular base to apex |
| Sphere | গোলক | All points distance r from centre |
| Frustum | ছিন্নক | Truncated cone/pyramid |
| Slant height | তির্যক উচ্চতা | Length along sloping face |
| Capacity | ধারণক্ষমতা | Holding volume, litres |

### Exam Tips
- Write formula first, substitute second, calculate third; markers award method marks.
- Underline whether question asks lateral, curved, or total area.
- Convert all lengths to one unit before substituting.
- For joined solids, draw and shade internal faces to exclude.
- Give final answer with unit and sensible rounding.

### Practice Exercises
1. Cuboid 7×4×3 cm volume and TSA. **Answer: 84 cm³; 2(28+12+21)=122 cm².**
2. Cube edge 9 cm TSA. **Answer: 486 cm².**
3. Square pyramid base 12 cm, height 8 cm volume. **Answer: 384 cm³.**
4. Cylinder r=5, h=14, π=22/7 volume. **Answer: 1100 cm³.**
5. Cone r=7, h=24, π=22/7 CSA (l=25). **Answer: 550 cm².**
6. Sphere r=21 cm, π=22/7 surface area. **Answer: 5544 cm².**
7. Hemisphere r=10, π=3.1416 volume. **Answer: ≈2094.40 cm³.**
8. Frustum R=10, r=4, h=6, π=3.1416 volume. **Answer: ≈979.68 cm³ (⅓×3.1416×6×156).**
9. Convert 7500 cm³ to litres. **Answer: 7.5 L.**
10. Triangular prism base area 30 cm², length 11 cm volume. **Answer: 330 cm³.**

### MCQ
1. Volume of prism base 20 cm², height 9 cm? a) 180 cm³ b) 90 cm³ c) 29 cm³ d) 360 cm³ **Answer: a** — 20×9=180.
2. TSA of cube edge 4 cm? a) 64 cm² b) 96 cm² c) 48 cm² d) 16 cm² **Answer: b** — 6×16=96.
3. Pyramid V formula? a) Bh b) ½Bh c) ⅓Bh d) 2Bh **Answer: c** — one-third of prism.
4. Cylinder CSA? a) 2πrh b) πrh c) πr²h d) 4πr² **Answer: a** — unrolls to 2πr by h.
5. Cone slant l if r=6, h=8? a) 10 b) 14 c) 48 d) 7 **Answer: a** — √(36+64)=10.
6. Sphere surface area? a) πr² b) 2πr² c) (4/3)πr³ d) 4πr² **Answer: d** — Archimedes result.
7. Hemisphere TSA including base? a) 3πr² b) 2πr² c) 4πr² d) πr² **Answer: a** — 2πr²+πr².
8. 1 m³ equals? a) 100 L b) 1000 L c) 10 L d) 10000 L **Answer: b** — standard conversion.
9. Frustum volume middle term? a) R²r² b) (R−r)² c) Rr d) R+r **Answer: c** — R²+Rr+r².
10. Cone volume r=3,h=7,π=22/7? a) 198 b) 99 c) 462 d) 66 **Answer: d** — ⅓×(22/7)×9×7=66.
11. Euler: cube F+V−E =? a) 0 b) 4 c) 6 d) 2 **Answer: d** — 6+8−12=2.
12. Cuboid 2×3×4 TSA? a) 24 b) 36 c) 52 d) 48 **Answer: c** — 2(6+12+8)=52.
13. Which is lateral area of regular pyramid? a) Pl b) ½Pl c) ⅓Pl d) P+l **Answer: b** — sum of triangles.
14. Cylinder r doubled, h same: volume multiplies by? a) 2 b) 3 c) 4 d) 8 **Answer: c** — r² factor.
15. Open-top cylinder total area? a) 2πr(h+r) b) 2πrh+πr² c) πrl d) 4πr² **Answer: b** — curved plus one base.
Distribution check: a=4 (1,4,5,7), b=4 (2,8,13,15), c=4 (3,9,12,14), d=3 (6,10,11).

### Short Questions
1. Why is pyramid volume one-third of prism volume? **Answer: Filling experiments and slicing/similarity arguments show three equal-base, equal-height pyramids fill the prism; formula V=⅓Bh.**
2. Distinguish slant and vertical height. **Answer: Slant lies on sloping face; vertical is perpendicular inside; area uses slant, volume uses vertical.**
3. Derive cylinder CSA. **Answer: Unroll to rectangle width 2πr, height h, area 2πrh.**
4. State sphere formulas. **Answer: A=4πr², V=(4/3)πr³.**
5. When is frustum a cone/cylinder? **Answer: Upper radius 0 gives cone; equal radii give cylinder.**
6. Convert 3.2 m² to cm². **Answer: 32,000 cm².**
7. Why exclude joined faces? **Answer: They are internal, not exposed surface.**
8. Capacity of 1 m cube in litres? **Answer: 1000 litres.**

### Creative Questions
**Creative 1 (Fictional practice):** A school model tent is a square pyramid, base 6 m, vertical height 4 m, cloth covers lateral faces only, plus a cuboid base platform 6×6×0.5 m.
a) Slant height? **Answer: √(16+9)=5 m.**
b) Cloth area? **Answer: ½×24×5=60 m².**
c) Pyramid volume? **Answer: ⅓×36×4=48 m³.**
d) Platform volume and total solid volume if platform is solid? **Answer: 18 m³; total 66 m³.**

**Creative 2 (Fictional practice):** A fictional water container is a cylinder r=35 cm, h=60 cm with hemispherical lid r=35 cm, π=22/7.
a) Cylinder capacity litres? **Answer: (22/7)×1225×60=231,000 cm³=231 L.**
b) Hemisphere volume? **Answer: (2/3)×(22/7)×42875≈89,833.33 cm³≈89.83 L.**
c) Total capacity? **Answer: ≈320.83 L.**
d) Curved area of cylinder? **Answer: 2×(22/7)×35×60=13,200 cm²=1.32 m².**

**Creative 3 (Fictional practice):** A fictional bucket frustum R=21 cm, r=14 cm, h=24 cm, π=22/7.
a) Slant height? **Answer: √(576+49)=25 cm.**
b) Capacity? **Answer: ⅓×(22/7)×24×(441+294+196)=⅓×(22/7)×24×931=23,408 cm³=23.408 L.**
c) Curved area? **Answer: (22/7)×35×25=2750 cm².**
d) Sheet needed including bottom circle (ignore overlap)? **Answer: 2750+(22/7)×196=2750+616=3366 cm².**
