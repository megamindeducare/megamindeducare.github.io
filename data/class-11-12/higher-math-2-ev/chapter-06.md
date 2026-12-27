# Class 11-12 Higher Mathematics Second Paper (English Version) — Chapter 6: Conics

## Editorial Note
আসসালামু আলাইকুম। This chapter is an original English explanation with Bengali support, written for learning. It is not copied or translated from any textbook. All examples, numbers and practice items are fictional practice created for this chapter. The author, edition and page numbers of any source book are unverified here, so no such claim is made.

## Introduction
A cone cut by a plane gives curves called conics: parabola, ellipse and hyperbola (and the circle as a special ellipse). Each can also be defined by distances from a focus and a directrix. Their standard equations make it easy to read off the vertex, foci, eccentricity and other features.

## Learning Outcomes
1. Define a conic using focus, directrix and eccentricity.
2. Write standard equations of a parabola.
3. Find focus, directrix, vertex and latus rectum of a parabola.
4. Write the standard equation of an ellipse and find its foci.
5. Compute eccentricity of an ellipse.
6. Write the standard equation of a hyperbola and its asymptotes.
7. Compute eccentricity of a hyperbola.
8. State tangent and normal ideas for conics, especially the parabola.

## Lesson 1: Conics and the Parabola
**Objective:** Define conics by eccentricity and recognise standard parabolas.

### Key Words
- conic — কণিক
- parabola — পরাবৃত্ত
- focus — উপকেন্দ্র
- directrix — নিয়ামক
- eccentricity — উৎকেন্দ্রিকতা

### Explanation
For a point $P$, let $S$ be a fixed focus and $ZM$ its perpendicular distance to a fixed directrix. If $\frac{PS}{PM}=e$ (eccentricity), then:

| $e$ | Curve |
|---|---|
| $e=1$ | parabola |
| $e<1$ | ellipse |
| $e>1$ | hyperbola |

Standard parabolas with vertex at origin: $y^2=4ax$, $y^2=-4ax$, $x^2=4ay$, $x^2=-4ay$ ($a>0$).

> বাংলা টিপস: $e=1$ হলে পরাবৃত্ত — এই একটি লাইন অনেক MCQ সহজ করে দেয়।

### Definition / Formula Box
Parabola: locus of points equidistant from focus and directrix ($e=1$). For $y^2=4ax$, focus is $(a,0)$, directrix $x=-a$.

### Worked Examples
1. For $y^2=12x$, find $a$ and focus. **Answer:** $4a=12$, $a=3$, focus $(3,0)$.
2. Parabola with focus $(0,2)$, vertex origin, opening upward. **Answer:** $x^2=8y$.
3. Identify $x^2=-16y$. **Answer:** Downward parabola, $a=4$, focus $(0,-4)$.

### Diagram
```svg-spec
Right-opening parabola y^2=4ax with vertex at origin, focus point (a,0), vertical directrix line x=-a.
```
বাংলা caption: $y^2=4ax$ পরাবৃত্তের শীর্ষ, উপকেন্দ্র ও নিয়ামক।

### Safe Practical Task
Sketch $y^2=4x$ using points $(0,0),(1,\pm2),(4,\pm4)$ on graph paper.

### ⚠ Common Mistakes
- Confusing $4a$ with $a$.
- Putting the focus on the wrong axis.
- Forgetting the opening direction from the sign.

### Try Yourself
Find focus and directrix of $y^2=20x$. **Answer:** $a=5$, focus $(5,0)$, directrix $x=-5$.

## Lesson 2: Parabola — Vertex, Latus Rectum, Focal Distance
**Objective:** Find vertex, axis, latus rectum and focal distance, including shifted parabolas.

### Key Words
- vertex — শীর্ষবিন্দু
- axis — অক্ষ
- latus rectum — উপকেন্দ্রিক লম্ব
- focal distance — উপকেন্দ্রিক দূরত্ব
- shifted — স্থানান্তরিত

### Explanation
For $y^2=4ax$: vertex $(0,0)$, axis $y=0$, latus rectum length $4a$, ends $(a,\pm2a)$. For point $(x_1,y_1)$ on it, focal distance $=x_1+a$.

| Form | Vertex | Focus | Directrix |
|---|---|---|---|
| $(y-k)^2=4a(x-h)$ | $(h,k)$ | $(h+a,k)$ | $x=h-a$ |
| $(x-h)^2=4a(y-k)$ | $(h,k)$ | $(h,k+a)$ | $y=k-a$ |

> বাংলা টিপস: স্থানান্তরিত পরাবৃত্তে আগে শীর্ষ $(h,k)$ বের করো, বাকি সব সেখান থেকে।

### Definition / Formula Box
Latus rectum is the chord through the focus perpendicular to the axis; length $4a$ for $y^2=4ax$.

### Worked Examples
1. Latus rectum of $y^2=8x$. **Answer:** $4a=8$, length $8$, ends $(2,\pm4)$.
2. $(y-1)^2=12(x-2)$: vertex, focus, directrix. **Answer:** Vertex $(2,1)$, $a=3$, focus $(5,1)$, directrix $x=-1$.
3. Focal distance of point $(4,4)$ on $y^2=4x$ (check $16=16$). **Answer:** $x_1+a=4+1=5$.

### Diagram
```svg-spec
Parabola with vertical chord through focus labelled latus rectum, ends marked.
```
বাংলা caption: উপকেন্দ্র দিয়ে অক্ষের লম্ব জ্যা-ই উপকেন্দ্রিক লম্ব।

### Safe Practical Task
For $x^2=12y$, list vertex, focus, directrix, latus rectum. Answer check: $(0,0)$, $(0,3)$, $y=-3$, $12$.

### ⚠ Common Mistakes
- Giving latus rectum as $2a$ instead of $4a$.
- Shifting focus in the wrong direction.
- Using focal distance formula for a point not on the parabola.

### Try Yourself
Find vertex and focus of $(x+1)^2=8(y-3)$. **Answer:** Vertex $(-1,3)$, $a=2$, focus $(-1,5)$.

## Lesson 3: Ellipse — Standard Equation
**Objective:** Recognise ellipses, semi-axes, vertices and foci.

### Key Words
- ellipse — উপবৃত্ত
- major axis — বৃহৎ অক্ষ
- minor axis — ক্ষুদ্র অক্ষ
- centre — কেন্দ্র
- semi-axis — অর্ধ-অক্ষ

### Explanation
$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\quad a>b>0$$
Centre $(0,0)$, vertices $(\pm a,0)$, co-vertices $(0,\pm b)$, foci $(\pm c,0)$ where $c^2=a^2-b^2$. Major axis length $2a$, minor $2b$. If $b>a$, the major axis is vertical.

| Quantity | Formula ($a>b$) |
|---|---|
| Foci | $(\pm c,0)$, $c=\sqrt{a^2-b^2}$ |
| Directrices | $x=\pm a/e$ |
| Latus rectum | $2b^2/a$ |

> বাংলা টিপস: বড় হর যেদিকে, বৃহৎ অক্ষ সেদিকে — আগে এটা দেখো।

### Definition / Formula Box
Ellipse: $PS+PS'=2a$ for two foci $S,S'$, with $2a$ greater than distance between foci.

### Worked Examples
1. $\frac{x^2}{25}+\frac{y^2}{9}=1$: $a=5,b=3,c=4$. **Answer:** Vertices $(\pm5,0)$, foci $(\pm4,0)$.
2. $\frac{x^2}{9}+\frac{y^2}{16}=1$: major axis vertical. **Answer:** $b=4$ semi-major, vertices $(0,\pm4)$, $c=\sqrt7$, foci $(0,\pm\sqrt7)$.
3. Ellipse with vertices $(\pm6,0)$ and $b=4$. **Answer:** $\frac{x^2}{36}+\frac{y^2}{16}=1$, $c=\sqrt{20}=2\sqrt5$.

### Diagram
```svg-spec
Ellipse centred at origin wider horizontally, foci marked inside on x-axis, vertices labelled.
```
বাংলা caption: উপবৃত্তের কেন্দ্র, শীর্ষ ও দুটি উপকেন্দ্র।

### Safe Practical Task
Sketch $\frac{x^2}{16}+\frac{y^2}{4}=1$ marking intercepts $(\pm4,0),(0,\pm2)$.

### ⚠ Common Mistakes
- Taking $a$ as the denominator itself instead of its square root.
- Placing foci on the minor axis.
- Using $c^2=a^2+b^2$ (that is hyperbola).

### Try Yourself
Find foci of $\frac{x^2}{49}+\frac{y^2}{24}=1$. **Answer:** $c=\sqrt{25}=5$, foci $(\pm5,0)$.

## Lesson 4: Ellipse — Eccentricity and Latus Rectum
**Objective:** Compute $e$, directrices and latus rectum of an ellipse.

### Key Words
- eccentricity — উৎকেন্দ্রিকতা
- directrix — নিয়ামক
- chord — জ্যা
- ratio — অনুপাত
- bounded — সীমাবদ্ধ

### Explanation
For $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ ($a>b$): $e=c/a<1$, $b^2=a^2(1-e^2)$, directrices $x=\pm a/e$, latus rectum $2b^2/a$.

| $e$ near 0 | $e$ near 1 |
|---|---|
| almost circular | very flat ellipse |

> বাংলা টিপস: উপবৃত্তে $e$ সবসময় ১-এর ছোট; উত্তর বড় হলে হিসাব ভুল।

### Definition / Formula Box
$e=\sqrt{1-\frac{b^2}{a^2}}$ ($a>b$). Latus rectum length $=\frac{2b^2}{a}$.

### Worked Examples
1. $\frac{x^2}{25}+\frac{y^2}{9}=1$: $e=4/5$, latus rectum $18/5$. **Answer:** $e=0.8$, LR $=3.6$.
2. $a=10$, $e=3/5$: find $b$ and foci. **Answer:** $c=6$, $b=\sqrt{100-36}=8$, foci $(\pm6,0)$.
3. Directrices of $\frac{x^2}{36}+\frac{y^2}{20}=1$: $c=4$, $e=2/3$, $a/e=9$. **Answer:** $x=\pm9$.

### Diagram
```svg-spec
Two ellipses side by side: near-circle with small e, flat ellipse with e close to 1.
```
বাংলা caption: $e$ বাড়লে উপবৃত্ত বেশি চ্যাপ্টা হয়।

### Safe Practical Task
Compute $e$ for $\frac{x^2}{16}+\frac{y^2}{12}=1$. Answer check: $c=2$, $e=1/2$.

### ⚠ Common Mistakes
- Reporting $e>1$ for an ellipse.
- Using $2a^2/b$ for latus rectum.
- Swapping $a$ and $b$ when major axis is vertical.

### Try Yourself
Find latus rectum of $\frac{x^2}{9}+\frac{y^2}{5}=1$. **Answer:** $2\cdot5/3=10/3$.

## Lesson 5: Hyperbola and Asymptotes
**Objective:** Write hyperbola equations, foci, eccentricity and asymptotes.

### Key Words
- hyperbola — অধিবৃত্ত
- asymptote — অসীমস্পর্শী রেখা
- transverse axis — আড় অক্ষ
- conjugate axis — অনুবন্ধী অক্ষ
- branch — শাখা

### Explanation
$$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$$
Vertices $(\pm a,0)$, foci $(\pm c,0)$, $c^2=a^2+b^2$, $e=c/a>1$, asymptotes $y=\pm\frac{b}{a}x$, latus rectum $2b^2/a$. The conjugate form $\frac{y^2}{a^2}-\frac{x^2}{b^2}=1$ opens vertically.

| Quantity | Formula |
|---|---|
| $c$ | $\sqrt{a^2+b^2}$ |
| $e$ | $c/a>1$ |
| Asymptotes | $y=\pm(b/a)x$ |
| Directrices | $x=\pm a/e$ |

> বাংলা টিপস: অধিবৃত্তে $c^2=a^2+b^2$ যোগ হয়, উপবৃত্তে বিয়োগ — গুলিয়ে ফেলো না।

### Definition / Formula Box
Hyperbola: $|PS-PS'|=2a$ for two foci. Rectangular hyperbola $x^2-y^2=a^2$ has $e=\sqrt2$.

### Worked Examples
1. $\frac{x^2}{9}-\frac{y^2}{16}=1$: $a=3,b=4,c=5$. **Answer:** Foci $(\pm5,0)$, $e=5/3$, asymptotes $y=\pm\frac43x$.
2. $\frac{x^2}{16}-\frac{y^2}{9}=1$: vertices and LR. **Answer:** $(\pm4,0)$, LR $=18/4=9/2$.
3. Hyperbola with vertices $(\pm2,0)$, $e=2$. **Answer:** $a=2,c=4,b=\sqrt{12}=2\sqrt3$, equation $\frac{x^2}{4}-\frac{y^2}{12}=1$.

### Diagram
```svg-spec
Two hyperbola branches left and right approaching dashed asymptote lines through origin.
```
বাংলা caption: অধিবৃত্তের শাখা দুটি অসীমস্পর্শী রেখার কাছে এগিয়ে যায়।

### Safe Practical Task
List vertices, foci, asymptotes of $\frac{x^2}{25}-\frac{y^2}{144}=1$. Answer check: $(\pm5,0)$, $(\pm13,0)$, $y=\pm\frac{12}{5}x$.

### ⚠ Common Mistakes
- Using $c^2=a^2-b^2$ for hyperbola.
- Writing asymptotes $y=\pm(a/b)x$ inverted.
- Reporting $e<1$.

### Try Yourself
Find $e$ for $\frac{x^2}{4}-\frac{y^2}{5}=1$. **Answer:** $c=3$, $e=3/2$.

## Lesson 6: Tangent and Normal to Conics
**Objective:** State tangent/normal equations, mainly for the parabola, and their meaning.

### Key Words
- tangent — স্পর্শক
- normal — অভিলম্ব
- slope — ঢাল
- perpendicular — লম্ব
- point of contact — স্পর্শবিন্দু

### Explanation
The tangent touches the curve at one point; the normal is perpendicular to the tangent there. For $y^2=4ax$ at $(x_1,y_1)$:
$$\text{tangent: } yy_1=2a(x+x_1),\qquad \text{normal slope } -\frac{y_1}{2a}.$$
For ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ at $(x_1,y_1)$: tangent $\frac{xx_1}{a^2}+\frac{yy_1}{b^2}=1$. For hyperbola $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$: tangent $\frac{xx_1}{a^2}-\frac{yy_1}{b^2}=1$. Rule: replace $x^2\to xx_1$, $y^2\to yy_1$, $2x\to x+x_1$ style (T = S1 idea).

| Curve | Tangent at $(x_1,y_1)$ |
|---|---|
| $y^2=4ax$ | $yy_1=2a(x+x_1)$ |
| Ellipse | $xx_1/a^2+yy_1/b^2=1$ |
| Hyperbola | $xx_1/a^2-yy_1/b^2=1$ |

> বাংলা টিপস: স্পর্শকের সমীকরণে $x^2$ বদলে $xx_1$ — এই বদলটাই মূল কৌশল।

### Definition / Formula Box
Normal at $(x_1,y_1)$ is the line through $(x_1,y_1)$ perpendicular to the tangent; slopes multiply to $-1$ (when neither is vertical/horizontal).

### Worked Examples
1. Tangent to $y^2=8x$ at $(2,4)$ (check $16=16$): $a=2$, $4y=4(x+2)$. **Answer:** $y=x+2$.
2. Normal to $y^2=8x$ at $(2,4)$: tangent slope $1$, normal slope $-1$. **Answer:** $y-4=-(x-2)$, i.e. $x+y=6$.
3. Tangent to $\frac{x^2}{25}+\frac{y^2}{9}=1$ at $(5,0)$. **Answer:** $\frac{5x}{25}=1$, i.e. $x=5$.

### Diagram
```svg-spec
Parabola with a tangent line touching at one point and a perpendicular normal line through same point.
```
বাংলা caption: স্পর্শবিন্দুতে স্পর্শক ও অভিলম্ব পরস্পর লম্ব।

### Safe Practical Task
Find tangent to $y^2=4x$ at $(1,2)$. Answer check: $2y=2(x+1)$, $y=x+1$.

### ⚠ Common Mistakes
- Using a point not on the curve in T = S1.
- Giving normal slope equal to tangent slope.
- Forgetting $2a$ factor in parabola tangent.

### Try Yourself
Tangent to $\frac{x^2}{9}-\frac{y^2}{16}=1$ at $(3,0)$. **Answer:** $x=3$.

## Summary
Conics are classified by eccentricity: $e=1$ parabola, $e<1$ ellipse, $e>1$ hyperbola. Standard equations reveal vertex, foci, directrices and latus rectum. Ellipse uses $c^2=a^2-b^2$; hyperbola uses $c^2=a^2+b^2$ and has asymptotes. Tangents follow the T = S1 replacement rule, with the normal perpendicular to the tangent.

## Revision
- $y^2=4ax$: focus $(a,0)$, directrix $x=-a$, LR $4a$.
- Ellipse $x^2/a^2+y^2/b^2=1$: $c^2=a^2-b^2$, $e=c/a<1$, LR $2b^2/a$.
- Hyperbola $x^2/a^2-y^2/b^2=1$: $c^2=a^2+b^2$, $e>1$, asymptotes $y=\pm(b/a)x$.
- Tangent to $y^2=4ax$ at $(x_1,y_1)$: $yy_1=2a(x+x_1)$.

## Key Terms
Conic, parabola, ellipse, hyperbola, focus, directrix, eccentricity, vertex, latus rectum, asymptote, tangent, normal.

## Exam Tips
- First identify the conic and which axis is major/transverse.
- Write $a,b,c$ explicitly before answering.
- Check $e$ range: ellipse $<1$, hyperbola $>1$.
- Verify the point lies on the curve before tangent questions.

## Practice
1. Focus of $y^2=16x$. **Answer:** $(4,0)$.
2. Directrix of $x^2=12y$. **Answer:** $y=-3$.
3. Latus rectum of $y^2=6x$. **Answer:** $6$.
4. Foci of $\frac{x^2}{36}+\frac{y^2}{11}=1$. **Answer:** $c=5$, $(\pm5,0)$.
5. Eccentricity of $\frac{x^2}{25}+\frac{y^2}{16}=1$. **Answer:** $c=3$, $e=3/5$.
6. Asymptotes of $\frac{x^2}{4}-\frac{y^2}{9}=1$. **Answer:** $y=\pm\frac32x$.
7. Foci of $\frac{x^2}{9}-\frac{y^2}{7}=1$. **Answer:** $c=4$, $(\pm4,0)$.
8. Vertex and focus of $(y+2)^2=8(x-1)$. **Answer:** Vertex $(1,-2)$, focus $(3,-2)$.
9. Tangent to $y^2=12x$ at $(3,6)$. **Answer:** $a=3$: $6y=6(x+3)$, $y=x+3$.
10. Equation of ellipse with $a=5$, $c=3$, centre origin, major axis horizontal. **Answer:** $b=4$, $\frac{x^2}{25}+\frac{y^2}{16}=1$.

## MCQ
1. Focus of $y^2=12x$ is: a) $(12,0)$ b) $(3,0)$ c) $(0,3)$ d) $(6,0)$. **Answer: b** — $4a=12$, $a=3$.
2. Latus rectum of $y^2=8x$ is: a) $8$ b) $4$ c) $2$ d) $16$. **Answer: a** — length $4a=8$.
3. For $\frac{x^2}{25}+\frac{y^2}{9}=1$, $a$ equals: a) $25$ b) $3$ c) $5$ d) $4$. **Answer: c** — $\sqrt{25}=5$.
4. Eccentricity of $\frac{x^2}{25}+\frac{y^2}{9}=1$ is: a) $5/4$ b) $3/5$ c) $5/3$ d) $4/5$. **Answer: d** — $c=4$, $e=4/5$.
5. Asymptotes of $\frac{x^2}{9}-\frac{y^2}{16}=1$ are: a) $y=\pm\frac43x$ b) $y=\pm\frac34x$ c) $y=\pm\frac53x$ d) $y=\pm x$. **Answer: a** — $b/a=4/3$.
6. Focus of $x^2=16y$ is: a) $(4,0)$ b) $(0,4)$ c) $(0,16)$ d) $(0,-4)$. **Answer: b** — $a=4$ upward.
7. Foci of $\frac{x^2}{25}+\frac{y^2}{9}=1$ are: a) $(\pm5,0)$ b) $(\pm3,0)$ c) $(\pm4,0)$ d) $(0,\pm4)$. **Answer: c** — $c=\sqrt{25-9}=4$.
8. Eccentricity of $\frac{x^2}{9}-\frac{y^2}{16}=1$ is: a) $3/5$ b) $4/5$ c) $4/3$ d) $5/3$. **Answer: d** — $c=5$, $e=5/3$.
9. Directrix of $y^2=20x$ is: a) $x=-5$ b) $x=5$ c) $y=-5$ d) $x=-20$. **Answer: a** — $a=5$.
10. Latus rectum of $\frac{x^2}{25}+\frac{y^2}{9}=1$ is: a) $10$ b) $18/5$ c) $6$ d) $25/9$. **Answer: b** — $2b^2/a=18/5$.
11. Vertices of $\frac{x^2}{16}-\frac{y^2}{9}=1$ are: a) $(\pm3,0)$ b) $(0,\pm4)$ c) $(\pm4,0)$ d) $(\pm5,0)$. **Answer: c** — $a=4$.
12. Tangent to $y^2=4ax$ at $(x_1,y_1)$ is: a) $yy_1=2a(x+x_1)$ b) $yy_1=2a(x-x_1)$ c) $xx_1=2a(y+y_1)$ d) $y=mx+a$. **Answer: a** — T = S1 form.
13. If $e=1$, the conic is a: a) ellipse b) parabola c) hyperbola d) circle only. **Answer: b** — definition.
14. If $e<1$, the conic is a: a) parabola b) hyperbola c) ellipse d) line. **Answer: c** — ellipse range.
15. If $e>1$, the conic is a: a) ellipse b) parabola c) circle d) hyperbola. **Answer: d** — hyperbola range.

## Short Questions
1. Define eccentricity. **Answer:** Ratio $PS/PM$ of distance to focus over distance to directrix.
2. Axis of $x^2=4ay$? **Answer:** The $y$-axis ($x=0$).
3. Relation between $a,b,c$ for ellipse? **Answer:** $c^2=a^2-b^2$ ($a$ semi-major).
4. Relation for hyperbola? **Answer:** $c^2=a^2+b^2$.
5. Latus rectum of ellipse formula? **Answer:** $2b^2/a$ ($a$ semi-major).
6. Asymptotes meaning? **Answer:** Lines the hyperbola approaches but does not meet (in finite plane).
7. Normal definition? **Answer:** Line through point of contact perpendicular to tangent.
8. Rectangular hyperbola eccentricity? **Answer:** $\sqrt2$.

## Creative Questions
1. A parabola has equation $y^2=16x$ (fictional practice).
   - ক) Find $a$. **Answer:** $4a=16$, $a=4$.
   - খ) Focus and directrix. **Answer:** $(4,0)$ and $x=-4$.
   - গ) Latus rectum ends. **Answer:** $(4,\pm8)$, length $16$.
   - ঘ) Tangent at $(4,8)$ and its slope. **Answer:** $8y=8(x+4)$, $y=x+4$, slope $1$; point check $64=64$.
2. An ellipse is $\frac{x^2}{49}+\frac{y^2}{24}=1$ (fictional practice).
   - ক) Values of $a,b$. **Answer:** $a=7$, $b=\sqrt{24}=2\sqrt6$.
   - খ) Foci. **Answer:** $c=\sqrt{49-24}=5$, $(\pm5,0)$.
   - গ) Eccentricity and directrices. **Answer:** $e=5/7$, $x=\pm a/e=\pm49/5$.
   - ঘ) Latus rectum length. **Answer:** $2b^2/a=48/7$.
3. A hyperbola is $\frac{x^2}{16}-\frac{y^2}{9}=1$ (fictional practice).
   - ক) Values of $a,b,c$. **Answer:** $a=4,b=3,c=5$.
   - খ) Vertices and foci. **Answer:** $(\pm4,0)$ and $(\pm5,0)$.
   - গ) Eccentricity and asymptotes. **Answer:** $e=5/4$, $y=\pm\frac34x$.
   - ঘ) Tangent at $(4,0)$ and normal there. **Answer:** Tangent $x=4$ (vertical); normal is the $x$-axis, $y=0$.
