# Class 11-12 Higher Mathematics First Paper (English Version) — Chapter 6: Trigonometric Ratios

## Editorial Note

আসসালামু আলাইকুম। This chapter is original writing prepared for Megamind learners. It is not copied or translated from any textbook. All examples, numbers and practice situations are invented for learning and are marked as *fictional practice* where they describe a situation. English is the main language of explanation, with বাংলা সহায়তা in every lesson through Bangla tips and Bangla meanings of key words, so that English Version students can connect each term with its familiar meaning. Every learner has equal dignity, and all religions and communities are treated with respect in the examples. This chapter follows the general NCTB syllabus area for Higher Mathematics First Paper, which is taught from approved-author textbooks; the specific author, edition and page numbers are unverified here, so no author, edition or page claim is made.

## Introduction

Trigonometry links angles with lengths. A single ratio such as $\tan\theta$ can give the height of a building from a shadow or a distance on the ground. This chapter measures angles in degrees and radians, defines the six trigonometric ratios, tabulates standard angles, studies signs by quadrant and allied angles, proves the basic identities, and applies ratios to heights and distances, simple equations and graphs.

## Learning Outcomes

1. Convert angles between degrees and radians.
2. Use arc length and sector area formulas with radian measure.
3. Define the six trigonometric ratios and their reciprocals.
4. Recall exact values for standard angles $0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$.
5. Determine the sign of each ratio in each quadrant.
6. Reduce allied angles such as $90^\circ-\theta$ and $180^\circ-\theta$ to ratios of $\theta$.
7. Prove and apply the identities $\sin^2\theta+\cos^2\theta=1$, $1+\tan^2\theta=\sec^2\theta$, $1+\cot^2\theta=\operatorname{cosec}^2\theta$.
8. Solve heights-and-distances problems and simple trigonometric equations, and sketch basic sine and cosine graphs.

## Lesson 1: Angle Measurement — Degrees, Radians, Arc Length and Sector Area

**Objective:** To convert between degrees and radians and use $s = r\theta$ and sector area.

### Key Words

- Degree (ডিগ্রি) — angle unit, $360^\circ$ in a full turn
- Radian (রেডিয়ান) — angle whose arc length equals the radius
- Arc length (চাপের দৈর্ঘ্য) — length along a circular arc
- Sector (বৃত্তকলা) — region bounded by two radii and an arc
- Radius (ব্যাসার্ধ) — distance from centre to circumference

### Explanation

A full turn is $360^\circ$ and also $2\pi$ radians, so $180^\circ = \pi$ radians. To convert degrees to radians multiply by $\frac{\pi}{180}$; to convert radians to degrees multiply by $\frac{180}{\pi}$. When $\theta$ is in radians, arc length is $s = r\theta$ and sector area is $\frac{1}{2}r^2\theta$. These two formulas require radians, not degrees.

| Angle | Degrees | Radians |
|---|---|---|
| Quarter turn | $90^\circ$ | $\pi/2$ |
| Third of half turn | $60^\circ$ | $\pi/3$ |
| Half turn | $180^\circ$ | $\pi$ |
| Full turn | $360^\circ$ | $2\pi$ |

> বাংলা টিপস: $180^\circ = \pi$ রেডিয়ান মনে রাখো; চাপ ও বৃত্তকলার সূত্রে কোণ অবশ্যই রেডিয়ানে নিতে হয়।

### Definition / Formula Box

> $180^\circ = \pi$ radians. Arc length $s = r\theta$; sector area $A = \frac{1}{2}r^2\theta$, with $\theta$ in radians.

### Worked Examples

1. Convert $150^\circ$ to radians.
   **Answer:** $150 \times \frac{\pi}{180} = \frac{5\pi}{6}$ radians.
2. *Fictional practice:* A circle has radius $7$ cm. Find the arc length for a central angle of $60^\circ$.
   **Answer:** $60^\circ = \frac{\pi}{3}$ rad, so $s = r\theta = 7\times\frac{\pi}{3} = \frac{7\pi}{3}$ cm $\approx 7.33$ cm.
3. *Fictional practice:* Find the area of a sector of radius $6$ cm with angle $\frac{\pi}{2}$ radians.
   **Answer:** $A = \frac{1}{2}r^2\theta = \frac{1}{2}\times36\times\frac{\pi}{2} = 9\pi$ cm² $\approx 28.27$ cm².

### Diagram

```svg-spec
Canvas 640x340. Draw a circle centre O, two radii OA and OB with angle theta marked between them, arc AB highlighted and labelled s = r theta, sector shaded lightly. Geometric figure only.
```

*চিত্র: কেন্দ্রীয় কোণ $\theta$ রেডিয়ানে হলে চাপের দৈর্ঘ্য $s = r\theta$ এবং বৃত্তকলার ক্ষেত্রফল $\frac{1}{2}r^2\theta$।*

### Safe Practical Task

Draw a circle of radius $5$ cm on paper, mark a $90^\circ$ sector with a protractor, measure the arc with a thread, and compare with $\frac{5\pi}{2} \approx 7.85$ cm.

### ⚠ Common Mistakes

- Putting degrees directly into $s = r\theta$.
- Converting with the wrong factor ($\pi/180$ versus $180/\pi$).
- Forgetting the $\frac{1}{2}$ in sector area.

### Try Yourself

Convert $\frac{2\pi}{3}$ radians to degrees. **Answer:** $\frac{2\pi}{3}\times\frac{180}{\pi} = 120^\circ$.

## Lesson 2: Trigonometric Ratios, Reciprocals and Standard Angles

**Objective:** To define sine, cosine, tangent and their reciprocals and recall standard-angle values.

### Key Words

- Hypotenuse (অতিভুজ) — longest side of a right-angled triangle, opposite the right angle
- Opposite (বিপরীত বাহু) — side facing the chosen angle
- Adjacent (সন্নিহিত বাহু) — side beside the chosen angle, not the hypotenuse
- Reciprocal (বিপরীত অনুপাত) — $1$ divided by the ratio
- Standard angle (মানক কোণ) — an angle with exact known ratio values

### Explanation

In a right-angled triangle with acute angle $\theta$: $\sin\theta = \frac{\text{opposite}}{\text{hypotenuse}}$, $\cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}}$, $\tan\theta = \frac{\text{opposite}}{\text{adjacent}} = \frac{\sin\theta}{\cos\theta}$. The reciprocals are $\operatorname{cosec}\theta = \frac{1}{\sin\theta}$, $\sec\theta = \frac{1}{\cos\theta}$, $\cot\theta = \frac{1}{\tan\theta}$. Exact values for standard angles come from two special triangles and should be memorised.

| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $1/2$ | $1/\sqrt2$ | $\sqrt3/2$ | $1$ |
| $\cos\theta$ | $1$ | $\sqrt3/2$ | $1/\sqrt2$ | $1/2$ | $0$ |
| $\tan\theta$ | $0$ | $1/\sqrt3$ | $1$ | $\sqrt3$ | undefined |

> বাংলা টিপস: "সাইন = বিপরীত/অতিভুজ, কস = সন্নিহিত/অতিভুজ, ট্যান = বিপরীত/সন্নিহিত" — ছকটা মুখস্থ রাখো।

### Definition / Formula Box

> $\sin\theta = \dfrac{\text{opp}}{\text{hyp}}$, $\cos\theta = \dfrac{\text{adj}}{\text{hyp}}$, $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$; $\operatorname{cosec}\theta = \dfrac{1}{\sin\theta}$, $\sec\theta = \dfrac{1}{\cos\theta}$, $\cot\theta = \dfrac{1}{\tan\theta}$.

### Worked Examples

1. *Fictional practice:* In a right-angled triangle the sides around angle $\theta$ are opposite $3$, adjacent $4$, hypotenuse $5$. Find $\sin\theta$, $\cos\theta$, $\tan\theta$.
   **Answer:** $\sin\theta = 3/5$, $\cos\theta = 4/5$, $\tan\theta = 3/4$.
2. Evaluate $\sin 30^\circ + \cos 60^\circ$.
   **Answer:** $\frac{1}{2} + \frac{1}{2} = 1$.
3. Evaluate $\tan 45^\circ + \cot 45^\circ$.
   **Answer:** $1 + 1 = 2$, since $\cot 45^\circ = 1/\tan 45^\circ = 1$.

### Diagram

```svg-spec
Canvas 640x340. Draw a right-angled triangle, right angle marked, angle theta at left vertex, sides labelled opposite, adjacent, hypotenuse. Geometric figure only, no people.
```

*চিত্র: সমকোণী ত্রিভুজে $\theta$ কোণের বিপরীত, সন্নিহিত ও অতিভুজ বাহু থেকে তিনটি অনুপাত পাওয়া যায়।*

### Safe Practical Task

Draw a $3$-$4$-$5$ triangle on graph paper, measure the acute angles with a protractor, and check $\sin\theta \approx 3/5 = 0.6$ for the angle opposite the side of length $3$.

### ⚠ Common Mistakes

- Swapping opposite and adjacent when the chosen angle changes.
- Writing $\tan 90^\circ = 0$; it is undefined because $\cos 90^\circ = 0$.
- Confusing $\sec\theta$ with $\operatorname{cosec}\theta$.

### Try Yourself

Evaluate $\cot 30^\circ$. **Answer:** $\cot 30^\circ = \sqrt3$.

## Lesson 3: Signs by Quadrant and Allied Angles

**Objective:** To state the sign of each ratio in each quadrant and reduce allied angles.

### Key Words

- Quadrant (চতুর্ভাগ) — one of four regions formed by the coordinate axes
- Allied angle (সম্পর্কিত কোণ) — angle related to $\theta$ such as $90^\circ-\theta$ or $180^\circ+\theta$
- Positive (ধনাত্মক) — greater than zero
- Negative (ঋণাত্মক) — less than zero
- Reference angle (নির্দেশ কোণ) — acute angle between the terminal side and the x-axis

### Explanation

On the unit circle, $\cos\theta$ is the x-coordinate and $\sin\theta$ is the y-coordinate, so their signs follow the quadrant. Only sine (and cosecant) is positive in quadrant II, only tangent (and cotangent) in quadrant III, and only cosine (and secant) in quadrant IV; all are positive in quadrant I. Allied-angle reductions combine a sign with possibly swapping sine and cosine: $\sin(90^\circ-\theta) = \cos\theta$, $\cos(90^\circ-\theta) = \sin\theta$, $\sin(180^\circ-\theta) = \sin\theta$, $\cos(180^\circ-\theta) = -\cos\theta$.

| Quadrant | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|
| I ($0^\circ$–$90^\circ$) | $+$ | $+$ | $+$ |
| II ($90^\circ$–$180^\circ$) | $+$ | $-$ | $-$ |
| III ($180^\circ$–$270^\circ$) | $-$ | $-$ | $+$ |
| IV ($270^\circ$–$360^\circ$) | $-$ | $+$ | $-$ |

> বাংলা টিপস: মনে রাখো "সবাই, সাইন, ট্যান, কস" — প্রথম, দ্বিতীয়, তৃতীয়, চতুর্থ চতুর্ভাগে যথাক্রমে এরা ধনাত্মক।

### Definition / Formula Box

> $\sin(90^\circ-\theta) = \cos\theta$, $\cos(90^\circ-\theta) = \sin\theta$, $\sin(180^\circ-\theta) = \sin\theta$, $\cos(180^\circ-\theta) = -\cos\theta$, $\tan(180^\circ+\theta) = \tan\theta$.

### Worked Examples

1. Find $\sin 150^\circ$.
   **Answer:** $\sin 150^\circ = \sin(180^\circ-30^\circ) = \sin 30^\circ = \frac{1}{2}$.
2. Find $\cos 120^\circ$.
   **Answer:** $\cos 120^\circ = \cos(180^\circ-60^\circ) = -\cos 60^\circ = -\frac{1}{2}$.
3. State the sign of $\tan 200^\circ$ and find its value in terms of $\tan 20^\circ$.
   **Answer:** $200^\circ$ is in quadrant III, where tangent is positive; $\tan 200^\circ = \tan(180^\circ+20^\circ) = \tan 20^\circ$.

### Diagram

```svg-spec
Canvas 640x400. Draw coordinate axes and a unit circle divided into four quadrants labelled I II III IV, with "+sin", "+tan", "+cos" annotations in quadrants II, III, IV and "all +" in I. Geometric diagram only.
```

*চিত্র: একক বৃত্তের চার চতুর্ভাগে কোন অনুপাত ধনাত্মক তা এই চিত্রে দেখানো হয়েছে।*

### Safe Practical Task

On graph paper draw the unit circle roughly, mark angles $30^\circ$, $150^\circ$, $210^\circ$, $330^\circ$, and read off the signs of the x- and y-coordinates to confirm the sign table.

### ⚠ Common Mistakes

- Giving $\cos 120^\circ$ a positive value.
- Swapping sine and cosine for $180^\circ-\theta$ (no swap; swap happens with $90^\circ$).
- Forgetting that tangent is positive in quadrant III.

### Try Yourself

Find $\sin 210^\circ$. **Answer:** $\sin(180^\circ+30^\circ) = -\sin 30^\circ = -\frac{1}{2}$.

## Lesson 4: Trigonometric Identities

**Objective:** To prove and apply the three Pythagorean identities.

### Key Words

- Identity (অভেদ) — an equation true for all allowed values of the angle
- Prove (প্রমাণ করা) — show a statement is true by logical steps
- Simplify (সরল করা) — rewrite an expression in a shorter equivalent form
- Square (বর্গ) — a quantity multiplied by itself
- Allowed value (গ্রহণযোগ্য মান) — a value for which every ratio is defined

### Explanation

From Pythagoras in a right-angled triangle, or from $x^2+y^2=1$ on the unit circle, $\sin^2\theta + \cos^2\theta = 1$. Dividing by $\cos^2\theta$ gives $1 + \tan^2\theta = \sec^2\theta$; dividing by $\sin^2\theta$ gives $1 + \cot^2\theta = \operatorname{cosec}^2\theta$. Identities are used to simplify expressions and to find one ratio from another, with the quadrant fixing the sign.

| Identity | Obtained by | Check at $\theta=30^\circ$ |
|---|---|---|
| $\sin^2\theta+\cos^2\theta=1$ | Pythagoras / unit circle | $1/4+3/4=1$ |
| $1+\tan^2\theta=\sec^2\theta$ | divide by $\cos^2\theta$ | $1+1/3=4/3$ |
| $1+\cot^2\theta=\operatorname{cosec}^2\theta$ | divide by $\sin^2\theta$ | $1+3=4$ |

> বাংলা টিপস: মূল অভেদ $\sin^2\theta+\cos^2\theta=1$; বাকি দুটি এটাকে ভাগ করেই পাওয়া যায়।

### Definition / Formula Box

> $\sin^2\theta + \cos^2\theta = 1$; $\quad 1 + \tan^2\theta = \sec^2\theta$; $\quad 1 + \cot^2\theta = \operatorname{cosec}^2\theta$.

### Worked Examples

1. Verify $\sin^2 60^\circ + \cos^2 60^\circ = 1$.
   **Answer:** $\left(\frac{\sqrt3}{2}\right)^2 + \left(\frac{1}{2}\right)^2 = \frac{3}{4} + \frac{1}{4} = 1$.
2. *Fictional practice:* If $\sin\theta = \frac{3}{5}$ and $\theta$ is acute, find $\cos\theta$ and $\tan\theta$.
   **Answer:** $\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25}$, so $\cos\theta = \frac{4}{5}$ (acute, positive). Then $\tan\theta = \frac{3/5}{4/5} = \frac{3}{4}$.
3. Simplify $\frac{1-\cos^2\theta}{\sin\theta}$ for $\sin\theta \ne 0$.
   **Answer:** $1-\cos^2\theta = \sin^2\theta$, so the expression equals $\frac{\sin^2\theta}{\sin\theta} = \sin\theta$.

### Diagram

```svg-spec
Canvas 640x400. Draw unit circle with a point P at angle theta, dashed vertical and horizontal lines to axes labelled sin theta and cos theta, radius labelled 1. Geometric diagram only.
```

*চিত্র: একক বৃত্তে বিন্দুর স্থানাঙ্ক $(\cos\theta, \sin\theta)$ হওয়ায় $\sin^2\theta+\cos^2\theta=1$ পাওয়া যায়।*

### Safe Practical Task

Pick $\theta = 45^\circ$ and verify all three identities numerically on paper using the standard-angle table.

### ⚠ Common Mistakes

- Writing $\sin^2\theta$ as $\sin\theta^2$ or as $2\sin\theta$.
- Taking a square root without checking the quadrant for the sign.
- Dividing by $\sin\theta$ or $\cos\theta$ when it could be zero.

### Try Yourself

If $\cos\theta = \frac{5}{13}$ and $\theta$ is acute, find $\sin\theta$. **Answer:** $\sin^2\theta = 1-\frac{25}{169}=\frac{144}{169}$, so $\sin\theta = \frac{12}{13}$.

## Lesson 5: Heights and Distances

**Objective:** To use angles of elevation and depression to find heights and distances.

### Key Words

- Angle of elevation (উন্নতি কোণ) — angle upward from the horizontal to a line of sight
- Angle of depression (অবনতি কোণ) — angle downward from the horizontal to a line of sight
- Line of sight (দৃষ্টিরেখা) — straight line from eye to the observed point
- Horizontal (অনুভূমিক) — parallel to the ground surface
- Shadow (ছায়া) — dark region where light is blocked, used as a ground distance

### Explanation

Heights-and-distances problems form a right-angled triangle: the vertical height, the horizontal distance and the line of sight. Usually $\tan(\text{angle}) = \frac{\text{height}}{\text{distance}}$. Draw the diagram first, mark the known side and angle, then choose sine, cosine or tangent accordingly. The angle of depression from a top equals the angle of elevation from the ground point (alternate angles).

| Known | Wanted | Ratio to use |
|---|---|---|
| distance, elevation angle | height | $\tan$ |
| height, elevation angle | distance | $\tan$ rearranged |
| line of sight, angle | height | $\sin$ |
| line of sight, angle | distance | $\cos$ |

> বাংলা টিপস: আগে ছবি আঁকো, তারপর দেখো কোন বাহু জানা আর কোনটা বের করতে হবে — সেই অনুযায়ী অনুপাত বাছো।

### Definition / Formula Box

> $\tan(\text{angle of elevation}) = \dfrac{\text{vertical height}}{\text{horizontal distance}}$.

### Worked Examples

1. *Fictional practice:* From a point $40$ m from the foot of a tower, the angle of elevation of the top is $45^\circ$. Find the height.
   **Answer:** $\tan 45^\circ = \frac{h}{40}$, so $h = 40\times1 = 40$ m.
2. *Fictional practice:* From a point $50$ m from a building, the angle of elevation of its top is $30^\circ$. Find the height.
   **Answer:** $h = 50\tan 30^\circ = \frac{50}{\sqrt3} \approx 28.87$ m.
3. *Fictional practice:* A ladder $10$ m long leans against a wall making $60^\circ$ with the ground. How high up the wall does it reach?
   **Answer:** $\sin 60^\circ = \frac{h}{10}$, so $h = 10\times\frac{\sqrt3}{2} = 5\sqrt3 \approx 8.66$ m.

### Diagram

```svg-spec
Canvas 640x340. Draw a vertical tower on ground line, a point on ground 40 m away, dashed horizontal and line of sight to tower top, angle of elevation marked. Buildings and lines only, no people or faces.
```

*চিত্র: টাওয়ারের উচ্চতা, ভূমির দূরত্ব ও দৃষ্টিরেখা মিলে সমকোণী ত্রিভুজ তৈরি করে।*

### Safe Practical Task

On a sunny day, measure the shadow of a stick of known height on flat ground (without looking at the sun) and estimate the sun's angle of elevation using $\tan\theta = \frac{\text{height}}{\text{shadow}}$.

### ⚠ Common Mistakes

- Measuring the angle from the vertical instead of the horizontal.
- Using sine where tangent is needed because the hypotenuse is unknown.
- Forgetting units and reasonable rounding in the final answer.

### Try Yourself

*Fictional practice:* The angle of elevation of a pole top from $30$ m away is $45^\circ$. Find its height. **Answer:** $30\tan45^\circ = 30$ m.

## Lesson 6: Trigonometric Equations and Graphs — First Ideas

**Objective:** To solve simple trigonometric equations in a stated range and recognise sine and cosine graphs.

### Key Words

- Equation (সমীকরণ) — a statement that two expressions are equal
- Solution (সমাধান) — a value of the angle satisfying the equation
- Range (পরিসর) — the interval in which solutions are sought
- Period (পর্যায়কাল) — angle after which a graph repeats
- Amplitude (বিস্তার) — maximum distance of a graph from its centre line

### Explanation

A trigonometric equation such as $\sin\theta = \frac{1}{2}$ has infinitely many solutions, so a range such as $0^\circ \le \theta < 360^\circ$ is stated. Use the standard-angle value, then the quadrant signs to find all solutions in the range: sine is positive in quadrants I and II, cosine in I and IV, tangent in I and III. The graphs of $y=\sin\theta$ and $y=\cos\theta$ wave between $-1$ and $1$ with period $360^\circ$ ($2\pi$ radians); cosine starts at its maximum, sine starts at zero.

| Function | Value at $0^\circ$ | Maximum | Period |
|---|---|---|---|
| $\sin\theta$ | $0$ | $1$ at $90^\circ$ | $360^\circ$ |
| $\cos\theta$ | $1$ | $1$ at $0^\circ$ | $360^\circ$ |
| $\tan\theta$ | $0$ | unbounded | $180^\circ$ |

> বাংলা টিপস: সমীকরণে পরিসর দেওয়া থাকলে চতুর্ভাগের চিহ্ন দেখে সব সমাধান খুঁজো, শুধু একটি নয়।

### Definition / Formula Box

> For $0^\circ \le \theta < 360^\circ$: $\sin\theta = \sin\alpha$ gives $\theta = \alpha$ or $180^\circ-\alpha$; $\cos\theta = \cos\alpha$ gives $\theta = \alpha$ or $360^\circ-\alpha$.

### Worked Examples

1. Solve $\sin\theta = \frac{1}{2}$ for $0^\circ \le \theta < 360^\circ$.
   **Answer:** $\sin 30^\circ = \frac{1}{2}$ and sine is positive in quadrants I and II, so $\theta = 30^\circ$ or $\theta = 180^\circ-30^\circ = 150^\circ$.
2. Solve $\cos\theta = \frac{1}{2}$ for $0^\circ \le \theta < 360^\circ$.
   **Answer:** $\cos 60^\circ = \frac{1}{2}$ and cosine is positive in quadrants I and IV, so $\theta = 60^\circ$ or $\theta = 360^\circ-60^\circ = 300^\circ$.
3. Solve $\tan\theta = 1$ for $0^\circ \le \theta < 360^\circ$.
   **Answer:** $\tan 45^\circ = 1$ and tangent is positive in quadrants I and III, so $\theta = 45^\circ$ or $\theta = 180^\circ+45^\circ = 225^\circ$.

### Diagram

```svg-spec
Canvas 680x360. Draw axes, plot y = sin theta from 0 to 360 degrees as a smooth wave through (0,0),(90,1),(180,0),(270,-1),(360,0), and y = cos theta dashed through (0,1),(90,0),(180,-1),(270,0),(360,1). Graph only.
```

*চিত্র: সাইন ও কসের লেখচিত্র $-1$ থেকে $1$-এর মধ্যে ঢেউ খেলে এবং প্রতি $360^\circ$-তে পুনরাবৃত্তি হয়।*

### Safe Practical Task

Make a table of $\sin\theta$ for $\theta = 0^\circ, 30^\circ, \ldots, 360^\circ$ from known values and signs, plot the points on graph paper, and join them with a smooth curve.

### ⚠ Common Mistakes

- Giving only one solution when the range contains two.
- Using degrees and radians mixed in one answer.
- Drawing sine starting at $1$ (that is cosine).

### Try Yourself

Solve $\sin\theta = 0$ for $0^\circ \le \theta < 360^\circ$. **Answer:** $\theta = 0^\circ$ or $\theta = 180^\circ$.

## Summary

Angles convert by $180^\circ = \pi$ radians; arc length $s=r\theta$ and sector area $\frac{1}{2}r^2\theta$ need radians. The six ratios come from a right-angled triangle and the unit circle, with exact standard-angle values, quadrant signs and allied-angle reductions. The Pythagorean identities connect the ratios, tangent solves most height problems, and simple equations are solved by standard values plus quadrant signs, matching the sine and cosine waves of period $360^\circ$.

## Revision

- $180^\circ = \pi$ rad; degrees to radians multiply by $\pi/180$.
- $s = r\theta$, $A = \frac{1}{2}r^2\theta$ with $\theta$ in radians.
- Standard table for sine, cosine, tangent at $0^\circ,30^\circ,45^\circ,60^\circ,90^\circ$.
- Signs: all, sine, tangent, cosine positive in quadrants I–IV respectively.
- Allied: $\sin(90^\circ-\theta)=\cos\theta$, $\sin(180^\circ-\theta)=\sin\theta$, $\cos(180^\circ-\theta)=-\cos\theta$.
- Identities: $\sin^2\theta+\cos^2\theta=1$ and its two divided forms.
- Heights: draw first, then $\tan = \frac{\text{height}}{\text{distance}}$.
- Equations: standard value plus quadrant signs, all solutions in range.

## Key Terms

- Radian, arc length, sector, hypotenuse, reciprocal ratios, standard angle, quadrant, allied angle, identity, angle of elevation, angle of depression, period, amplitude.

## Exam Tips

- Check whether the angle must be in radians before using arc or sector formulas.
- Keep exact forms such as $\frac{50}{\sqrt3}$ until the final line, then approximate if asked.
- In equation questions, state the range and list every solution in it.
- Draw the triangle or unit circle; most sign errors disappear with a diagram.

## Practice

*All situations below are fictional practice.*

1. Convert $90^\circ$ to radians. **Answer:** $\frac{\pi}{2}$ radians.
2. Convert $\pi$ radians to degrees. **Answer:** $180^\circ$.
3. Evaluate $\sin 90^\circ + \cos 0^\circ$. **Answer:** $1+1 = 2$.
4. Evaluate $\tan 60^\circ$. **Answer:** $\sqrt3$.
5. Find $\cos 180^\circ$. **Answer:** $-1$.
6. Arc length for $r = 10$ cm, $\theta = \frac{\pi}{2}$. **Answer:** $s = 10\times\frac{\pi}{2} = 5\pi$ cm $\approx 15.71$ cm.
7. If $\sin\theta = \frac{5}{13}$, $\theta$ acute, find $\cos\theta$. **Answer:** $\cos\theta = \frac{12}{13}$.
8. Height of a tower seen at $45^\circ$ elevation from $25$ m away. **Answer:** $25$ m.
9. Solve $\cos\theta = 0$ for $0^\circ \le \theta < 360^\circ$. **Answer:** $\theta = 90^\circ$ or $270^\circ$.
10. Simplify $\sin^2\theta + \cos^2\theta + \tan^2\theta - \sec^2\theta + 1$. **Answer:** $1 + (-1) + 1 = 1$, using both identities.

## MCQ

1. $180^\circ$ in radians is —
   a) $\pi$
   b) $2\pi$
   c) $\pi/2$
   d) $180\pi$
   **Answer: a)** A half turn is $\pi$ radians.

2. The arc length for $r = 7$ cm and $\theta = \frac{\pi}{3}$ is —
   a) $21\pi$ cm
   b) $\frac{7\pi}{3}$ cm
   c) $\frac{7}{3}$ cm
   d) $7\pi$ cm
   **Answer: b)** $s = r\theta = 7\times\frac{\pi}{3} = \frac{7\pi}{3}$ cm.

3. The value of $\sin 30^\circ$ is —
   a) $\sqrt3/2$
   b) $1$
   c) $1/2$
   d) $0$
   **Answer: c)** From the standard-angle table.

4. The value of $\tan 45^\circ$ is —
   a) $0$
   b) $\sqrt3$
   c) $1/\sqrt3$
   d) $1$
   **Answer: d)** Opposite and adjacent sides are equal at $45^\circ$.

5. The value of $\cos 60^\circ$ is —
   a) $1/2$
   b) $\sqrt3/2$
   c) $1$
   d) $0$
   **Answer: a)** From the standard-angle table.

6. In quadrant II, $\cos\theta$ is —
   a) positive
   b) negative
   c) always zero
   d) always $1$
   **Answer: b)** The x-coordinate is negative in quadrant II.

7. $\sin^2\theta + \cos^2\theta$ equals —
   a) $0$
   b) $2$
   c) $1$
   d) $\tan\theta$
   **Answer: c)** This is the basic Pythagorean identity.

8. $\sec\theta$ equals —
   a) $1/\sin\theta$
   b) $1/\tan\theta$
   c) $\sin\theta/\cos\theta$
   d) $1/\cos\theta$
   **Answer: d)** Secant is the reciprocal of cosine.

9. *Fictional practice:* A tower seen at $45^\circ$ elevation from $40$ m away has height —
   a) $40$ m
   b) $20$ m
   c) $80$ m
   d) $40\sqrt3$ m
   **Answer: a)** $h = 40\tan45^\circ = 40$ m.

10. $150^\circ$ in radians is —
    a) $5\pi/3$
    b) $5\pi/6$
    c) $2\pi/3$
    d) $3\pi/4$
    **Answer: b)** $150\times\frac{\pi}{180} = \frac{5\pi}{6}$.

11. The value of $\cot 30^\circ$ is —
    a) $1/\sqrt3$
    b) $1$
    c) $\sqrt3$
    d) $2$
    **Answer: c)** $\cot30^\circ = 1/\tan30^\circ = \sqrt3$.

12. The period of $y = \sin\theta$ is —
    a) $90^\circ$
    b) $180^\circ$
    c) $270^\circ$
    d) $360^\circ$
    **Answer: d)** The sine wave repeats every full turn.

13. $\sin(90^\circ-\theta)$ equals —
    a) $\cos\theta$
    b) $-\cos\theta$
    c) $\sin\theta$
    d) $-\sin\theta$
    **Answer: a)** Allied angles with $90^\circ$ swap sine and cosine.

14. The value of $\tan 60^\circ$ is —
    a) $1/\sqrt3$
    b) $\sqrt3$
    c) $1$
    d) $1/2$
    **Answer: b)** From the standard-angle table.

15. The sector area for $r = 6$ cm and $\theta = \frac{\pi}{2}$ is —
    a) $6\pi$ cm²
    b) $18\pi$ cm²
    c) $9\pi$ cm²
    d) $36\pi$ cm²
    **Answer: c)** $A = \frac{1}{2}\times36\times\frac{\pi}{2} = 9\pi$ cm².

## Short Questions

1. Convert $60^\circ$ to radians. **Answer:** $60\times\frac{\pi}{180} = \frac{\pi}{3}$ radians.
2. State the reciprocal of $\sin\theta$, $\cos\theta$ and $\tan\theta$. **Answer:** $\operatorname{cosec}\theta$, $\sec\theta$ and $\cot\theta$ respectively.
3. Evaluate $\sin^2 45^\circ + \cos^2 45^\circ$. **Answer:** $\frac{1}{2}+\frac{1}{2} = 1$.
4. In which quadrants is $\tan\theta$ positive? **Answer:** Quadrants I and III.
5. Find $\sin 120^\circ$. **Answer:** $\sin(180^\circ-60^\circ) = \sin60^\circ = \frac{\sqrt3}{2}$.
6. *Fictional practice:* A sector has $r = 4$ cm and $\theta = \frac{\pi}{2}$. Find its area. **Answer:** $\frac{1}{2}\times16\times\frac{\pi}{2} = 4\pi$ cm².
7. Why is $\tan 90^\circ$ undefined? **Answer:** $\tan\theta = \frac{\sin\theta}{\cos\theta}$ and $\cos90^\circ = 0$, so division by zero is undefined.
8. Solve $\tan\theta = 0$ for $0^\circ \le \theta < 360^\circ$. **Answer:** $\theta = 0^\circ$ or $180^\circ$.

## Creative Questions

### Creative Question 1

*Fictional practice উদ্দীপক:* From a point $60$ m from the foot of a tower, the angle of elevation of the top is $30^\circ$. A second point on the same line, closer to the tower, gives an angle of elevation of $45^\circ$.

ক) What is $\tan 30^\circ$? **Answer:** $\tan30^\circ = \frac{1}{\sqrt3}$.

খ) Find the height of the tower. **Answer:** $h = 60\tan30^\circ = \frac{60}{\sqrt3} = 20\sqrt3 \approx 34.64$ m.

গ) Find the distance of the second point from the foot of the tower. **Answer:** With elevation $45^\circ$, distance $= \frac{h}{\tan45^\circ} = h = 20\sqrt3 \approx 34.64$ m.

ঘ) How far apart are the two observation points? **Answer:** $60 - 20\sqrt3 \approx 60 - 34.64 = 25.36$ m.

### Creative Question 2

*Fictional practice উদ্দীপক:* A circular garden bed has radius $14$ m. A sector of it with central angle $90^\circ$ is marked for flowers, and its arc is to be edged with bricks.

ক) Express $90^\circ$ in radians. **Answer:** $\frac{\pi}{2}$ radians.

খ) Find the length of the arc of the sector. **Answer:** $s = r\theta = 14\times\frac{\pi}{2} = 7\pi \approx 21.99$ m.

গ) Find the area of the sector. **Answer:** $A = \frac{1}{2}r^2\theta = \frac{1}{2}\times196\times\frac{\pi}{2} = 49\pi \approx 153.94$ m².

ঘ) If the central angle were doubled to $180^\circ$ with the same radius, what would the arc length and sector area become? **Answer:** $\theta = \pi$; arc $= 14\pi \approx 43.98$ m and area $= \frac{1}{2}\times196\times\pi = 98\pi \approx 307.88$ m², exactly double the values in খ and গ.

### Creative Question 3

*Fictional practice উদ্দীপক:* For an acute angle $\theta$, $\sin\theta = \frac{3}{5}$. The equation $\sin x = \frac{1}{2}$ is also considered for $0^\circ \le x < 360^\circ$.

ক) State the identity connecting $\sin\theta$ and $\cos\theta$. **Answer:** $\sin^2\theta + \cos^2\theta = 1$.

খ) Find $\cos\theta$ and $\tan\theta$. **Answer:** $\cos^2\theta = 1-\frac{9}{25} = \frac{16}{25}$, so $\cos\theta = \frac{4}{5}$ (acute); $\tan\theta = \frac{3}{4}$.

গ) Verify $1 + \tan^2\theta = \sec^2\theta$ for this $\theta$. **Answer:** $1 + \frac{9}{16} = \frac{25}{16}$ and $\sec^2\theta = \left(\frac{5}{4}\right)^2 = \frac{25}{16}$, so the identity holds.

ঘ) Solve $\sin x = \frac{1}{2}$ for $0^\circ \le x < 360^\circ$, explaining the quadrant reasoning. **Answer:** $\sin30^\circ = \frac{1}{2}$ and sine is positive in quadrants I and II, so $x = 30^\circ$ or $x = 180^\circ-30^\circ = 150^\circ$.
