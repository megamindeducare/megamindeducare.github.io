# Class 11-12 Higher Mathematics Second Paper (English Version) — Chapter 3: Complex Numbers

## Editorial Note

আসসালামু আলাইকুম। This chapter is an original English explanation with Bengali support, written for learning and revision. It is not a copy or translation of any textbook. All worked examples, practice questions and numbers are fictional practice material created for this chapter. The author, edition and page numbers of any source book are unverified here, so no such claim is made.

## Introduction

Real numbers cannot solve every equation. The equation $x^2+1=0$ has no real solution, because the square of a real number is never negative. Complex numbers extend the number system so that such equations gain solutions. A complex number combines a real part and an imaginary part, and it can also be pictured as a point or vector in a plane. This chapter builds the algebra, geometry and polar form of complex numbers, then uses them for powers, roots, cube roots of unity and loci.

বাংলা সহায়তা: জটিল সংখ্যা বাস্তব সংখ্যার জগৎকে বড় করে। এতে এমন সমীকরণেরও সমাধান পাওয়া যায় যেগুলোর বাস্তব সমাধান নেই।

## Learning Outcomes

By the end of this chapter, learners will be able to:

- Write a complex number in the form $a+bi$ and identify its real and imaginary parts.
- Add, subtract, multiply and divide complex numbers accurately.
- Find the conjugate and modulus of a complex number and use their properties.
- Represent complex numbers on the Argand plane and find the principal argument.
- Convert between rectangular form $a+bi$ and polar form $r(\cos\theta+i\sin\theta)$.
- Apply De Moivre's theorem to powers and roots of complex numbers.
- Use cube roots of unity, especially $\omega$, to simplify expressions.
- Describe and sketch simple loci such as circles, lines and rays in the complex plane.

## Lesson 1: The Form $a+bi$ and Basic Operations

**Objective:** To recognise complex numbers and perform addition, subtraction and multiplication.

### Key Words

- Complex number — জটিল সংখ্যা
- Real part — বাস্তব অংশ
- Imaginary part — কাল্পনিক অংশ
- Imaginary unit — কাল্পনিক একক
- Equality — সমতা

### Explanation

We define $i$ by $i^2=-1$. A complex number is $z=a+bi$, where $a,b$ are real. Here $a=\operatorname{Re}(z)$ and $b=\operatorname{Im}(z)$. Note that $\operatorname{Im}(z)$ is the real number $b$, not $bi$.

Two complex numbers are equal exactly when their real parts are equal and their imaginary parts are equal: $a+bi=c+di \iff a=c$ and $b=d$.

| Operation | Rule | Note |
|---|---|---|
| Addition | $(a+bi)+(c+di)=(a+c)+(b+d)i$ | Add matching parts |
| Subtraction | $(a+bi)-(c+di)=(a-c)+(b-d)i$ | Subtract matching parts |
| Multiplication | $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$ | Use $i^2=-1$ |
| Powers of $i$ | $i, -1, -i, 1$ repeat every 4 | $i^{4k+r}=i^r$ |

> বাংলা টিপস: গুণের সময় সাধারণ বীজগণিতের মতো বিস্তার করো, তারপর $i^2$ দেখলেই $-1$ বসাও।

### Definition / Formula Box

$$z=a+bi,\quad i^2=-1,\quad \operatorname{Re}(z)=a,\quad \operatorname{Im}(z)=b$$

### Worked Examples

**Example 1.** If $z=3-4i$, find $\operatorname{Re}(z)$ and $\operatorname{Im}(z)$.
**Answer:** $\operatorname{Re}(z)=3$, $\operatorname{Im}(z)=-4$.

**Example 2.** Compute $(2+3i)+(5-7i)$ and $(2+3i)-(5-7i)$.
**Answer:** Sum $=7-4i$. Difference $=(2-5)+(3+7)i=-3+10i$.

**Example 3.** Compute $(1+2i)(3-i)$.
**Answer:** $3-i+6i-2i^2=3+5i+2=5+5i$.

### Diagram

```svg-spec
canvas: 600x360, white background
axes: horizontal real axis, vertical imaginary axis, origin O
point: P at (3,2) labelled "z = 3 + 2i"
dashed lines from P to (3,0) labelled 3 and to (0,2) labelled 2
labels: Re, Im
```

বাংলা caption: চিত্রে $z=3+2i$ বিন্দুটি দেখানো হয়েছে; অনুভূমিক দূরত্ব বাস্তব অংশ ও উল্লম্ব দূরত্ব কাল্পনিক অংশ নির্দেশ করে।

### Safe Practical Task

On graph paper, plot $2+i$, $-1+3i$, $-2-2i$ and $4- i$. Label each point with its real and imaginary parts. This is a paper-only task; no equipment is needed.

### ⚠ Common Mistakes

- Writing $\operatorname{Im}(3-4i)=-4i$ instead of $-4$.
- Forgetting that $i^2=-1$ during multiplication.
- Equating only the real parts when two complex numbers are equal.

### Try Yourself

1. Compute $(4-5i)(2+i)$. **Answer:** $8+4i-10i-5i^2=13-6i$.
2. Find $i^{2027}$. **Answer:** $2027=4\times506+3$, so $i^{2027}=i^3=-i$.

## Lesson 2: Conjugate, Modulus and Division

**Objective:** To use conjugates for division and modulus for size.

### Key Words

- Conjugate — অনুবন্ধী
- Modulus — মডুলাস / পরম মান
- Reciprocal — বিপরীত সংখ্যা
- Denominator — হর
- Rationalising — হরকে বাস্তব করা

### Explanation

The conjugate of $z=a+bi$ is $\bar z=a-bi$: only the sign of the imaginary part changes. The modulus $|z|=\sqrt{a^2+b^2}$ is the distance from the origin to the point $z$, so it is never negative.

| Property | Formula |
|---|---|
| Sum with conjugate | $z+\bar z=2a=2\operatorname{Re}(z)$ |
| Difference | $z-\bar z=2bi=2i\operatorname{Im}(z)$ |
| Product | $z\bar z=a^2+b^2=|z|^2$ |
| Conjugate of product | $\overline{zw}=\bar z\,\bar w$ |
| Modulus of product | $|zw|=|z|\,|w|$ |
| Modulus of quotient | $|z/w|=|z|/|w|$, $w\ne0$ |

To divide, multiply numerator and denominator by the conjugate of the denominator. The new denominator becomes real.

> বাংলা টিপস: ভাগের ক্ষেত্রে হরের অনুবন্ধী দিয়ে উপরে-নিচে গুণ করলেই হর বাস্তব সংখ্যা হয়ে যায়।

### Definition / Formula Box

$$\bar z=a-bi,\qquad |z|=\sqrt{a^2+b^2},\qquad z\bar z=|z|^2,\qquad \frac1z=\frac{\bar z}{|z|^2}\ (z\ne0)$$

### Worked Examples

**Example 1.** For $z=3-4i$, find $\bar z$, $|z|$ and $z\bar z$.
**Answer:** $\bar z=3+4i$, $|z|=\sqrt{9+16}=5$, $z\bar z=25$.

**Example 2.** Express $\dfrac{2+i}{1-i}$ in the form $a+bi$.
**Answer:** Multiply by $\frac{1+i}{1+i}$: $\frac{(2+i)(1+i)}{2}=\frac{2+3i+i^2}{2}=\frac{1+3i}{2}=\frac12+\frac32i$.

**Example 3.** If $|z|=5$ and $\operatorname{Re}(z)=3$ with $\operatorname{Im}(z)>0$, find $z$.
**Answer:** $9+b^2=25$, so $b^2=16$, $b=4$ (positive). Hence $z=3+4i$.

### Diagram

```svg-spec
canvas: 600x360, white background
axes: real and imaginary axes through origin O
point P at (3,4) labelled z = 3 + 4i
point Q at (3,-4) labelled conjugate of z
segment O-P labelled |z| = 5
dashed vertical segment P-Q crossing real axis at (3,0)
```

বাংলা caption: অনুবন্ধী সংখ্যা বাস্তব অক্ষের সাপেক্ষে প্রতিফলন; মূলবিন্দু থেকে দূরত্বই মডুলাস।

### Safe Practical Task

Choose any three points on graph paper, write their complex numbers, then compute each modulus with a ruler measurement to check the formula approximately.

### ⚠ Common Mistakes

- Changing the sign of the real part for the conjugate.
- Giving a negative modulus.
- Multiplying only the denominator by its conjugate during division.

### Try Yourself

1. Find $\left|\dfrac{6+8i}{2}\right|$. **Answer:** $|3+4i|=5$.
2. Express $\dfrac1{1+i}$ in $a+bi$ form. **Answer:** $\frac{1-i}{2}=\frac12-\frac12i$.

## Lesson 3: Argand Plane and Argument

**Objective:** To picture complex numbers geometrically and find principal arguments.

### Key Words

- Argand plane — আর্গান্ড তল
- Argument — আর্গুমেন্ট / কোণ
- Principal value — মুখ্য মান
- Quadrant — চতুর্থাংশ / পাদ
- Vector — ভেক্টর

### Explanation

In the Argand plane, $a+bi$ is the point $(a,b)$. Addition follows the parallelogram rule for vectors. The argument $\arg z$ is the angle from the positive real axis to the line joining the origin to $z$, measured anticlockwise. The principal argument $\operatorname{Arg}z$ is chosen in $(-\pi,\pi]$.

| Location of $z=a+bi$ | Principal argument |
|---|---|
| $a>0,\ b>0$ (Quadrant I) | $\tan^{-1}(b/a)$, between $0$ and $\pi/2$ |
| $a<0,\ b>0$ (Quadrant II) | $\pi-\tan^{-1}\lvert b/a\rvert$ |
| $a<0,\ b<0$ (Quadrant III) | $-\pi+\tan^{-1}\lvert b/a\rvert$ |
| $a>0,\ b<0$ (Quadrant IV) | $-\tan^{-1}\lvert b/a\rvert$ |
| Positive imaginary axis | $\pi/2$ |
| Negative real axis | $\pi$ |

The calculator value $\tan^{-1}(b/a)$ alone is not enough; the quadrant decides the correction.

> বাংলা টিপস: কোণ বের করার আগে বিন্দুটি কোন পাদে আছে তা দেখো; শুধু $\tan^{-1}$ চাপলেই উত্তর ঠিক হয় না।

### Definition / Formula Box

$$z=a+bi,\quad r=|z|=\sqrt{a^2+b^2},\quad \cos\theta=\frac{a}{r},\quad \sin\theta=\frac{b}{r},\quad \operatorname{Arg}z\in(-\pi,\pi]$$

### Worked Examples

**Example 1.** Find $\operatorname{Arg}(1+i)$.
**Answer:** $r=\sqrt2$, $\cos\theta=\sin\theta=1/\sqrt2$, Quadrant I, so $\theta=\pi/4$.

**Example 2.** Find $\operatorname{Arg}(-1+\sqrt3\,i)$.
**Answer:** $r=2$, $\cos\theta=-1/2$, $\sin\theta=\sqrt3/2$, Quadrant II, so $\theta=2\pi/3$.

**Example 3.** Find $\operatorname{Arg}(-2-2i)$.
**Answer:** $r=2\sqrt2$, direction is equally negative in both parts, Quadrant III. Principal value $=-3\pi/4$.

### Diagram

```svg-spec
canvas: 600x400, white background
axes: real horizontal, imaginary vertical, origin O
ray from O to point P in Quadrant II
arc from positive real axis anticlockwise to OP labelled theta
segment OP labelled r
dashed projections of P onto both axes
```

বাংলা caption: আর্গুমেন্ট হলো ধনাত্মক বাস্তব অক্ষ থেকে ঘড়ির কাঁটার বিপরীতে মাপা কোণ।

### Safe Practical Task

Draw points for $1+\sqrt3 i$, $-3$, $-2i$ and $2-2i$ on graph paper and estimate each principal argument with a protractor, then compare with exact values.

### ⚠ Common Mistakes

- Reporting $\tan^{-1}(b/a)$ without quadrant correction.
- Giving principal arguments outside $(-\pi,\pi]$.
- Confusing argument (an angle) with modulus (a length).

### Try Yourself

1. Find $\operatorname{Arg}(-5)$. **Answer:** $\pi$.
2. Find $\operatorname{Arg}(3-3i)$. **Answer:** $-\pi/4$.

## Lesson 4: Polar Form, Multiplication and Division

**Objective:** To convert to polar form and multiply or divide using modulus and argument.

### Key Words

- Polar form — পোলার আকার
- Rectangular form — আয়তাকার আকার
- Rotation — ঘূর্ণন
- Scaling — স্কেল পরিবর্তন
- Euler's form — অয়লারের আকার

### Explanation

With $r=|z|$ and $\theta=\arg z$, we have $a=r\cos\theta$, $b=r\sin\theta$, so

$$z=r(\cos\theta+i\sin\theta)=re^{i\theta}.$$

Multiplication multiplies moduli and adds arguments; division divides moduli and subtracts arguments. Geometrically, multiplying by a complex number rotates and scales.

| Operation | Modulus | Argument |
|---|---|---|
| $z_1z_2$ | $r_1r_2$ | $\theta_1+\theta_2$ |
| $z_1/z_2$ | $r_1/r_2$ | $\theta_1-\theta_2$ |
| $\bar z$ | $r$ | $-\theta$ |
| $1/z$ | $1/r$ | $-\theta$ |

Arguments may need adjustment by multiples of $2\pi$ to return to principal range.

> বাংলা টিপস: পোলার আকারে গুণ মানে মডুলাস গুণ ও কোণ যোগ; ভাগ মানে মডুলাস ভাগ ও কোণ বিয়োগ।

### Definition / Formula Box

$$z=r(\cos\theta+i\sin\theta),\qquad z_1z_2=r_1r_2\big(\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\big)$$

### Worked Examples

**Example 1.** Write $1+\sqrt3\,i$ in polar form.
**Answer:** $r=2$, $\theta=\pi/3$, so $z=2(\cos\frac\pi3+i\sin\frac\pi3)$.

**Example 2.** If $z_1=2(\cos30^\circ+i\sin30^\circ)$ and $z_2=3(\cos45^\circ+i\sin45^\circ)$, find $z_1z_2$ in polar form.
**Answer:** Modulus $6$, argument $75^\circ$: $6(\cos75^\circ+i\sin75^\circ)$.

**Example 3.** Convert $4(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3})$ to $a+bi$ form.
**Answer:** $\cos\frac{2\pi}{3}=-\frac12$, $\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$, so $z=-2+2\sqrt3\,i$.

### Diagram

```svg-spec
canvas: 600x400, white background
axes with origin O
two rays at 30 degrees and 75 degrees, labelled z1 direction and z1 z2 direction
arc showing angle addition 30 + 45 = 75 degrees
points marked on each ray with lengths 2 and 6 (not to scale note)
```

বাংলা caption: গুণে কোণ যোগ হয় বলে দিক ঘুরে যায় এবং মডুলাস গুণ হয়ে দৈর্ঘ্য বদলায়।

### Safe Practical Task

Using a protractor and ruler on paper, draw $z=2(\cos60^\circ+i\sin60^\circ)$, read off approximate $a,b$, and compare with $1+\sqrt3 i\approx1+1.73i$.

### ⚠ Common Mistakes

- Adding moduli instead of multiplying them.
- Mixing degrees and radians in one calculation.
- Forgetting to adjust the final argument to principal range when asked.

### Try Yourself

1. Write $-2i$ in polar form. **Answer:** $2(\cos(-\pi/2)+i\sin(-\pi/2))$.
2. If $|z_1|=4$, $|z_2|=2$, $\arg z_1=50^\circ$, $\arg z_2=20^\circ$, find $|z_1/z_2|$ and $\arg(z_1/z_2)$. **Answer:** $2$ and $30^\circ$.

## Lesson 5: De Moivre's Theorem, Powers and Roots

**Objective:** To raise complex numbers to powers and find all $n$-th roots.

### Key Words

- De Moivre's theorem — দ্য মোয়াভরের উপপাদ্য
- Power — ঘাত
- Root — মূল
- Integer — পূর্ণসংখ্যা
- Equally spaced — সমান ব্যবধানে

### Explanation

De Moivre's theorem states that for integer $n$,

$$\big(\cos\theta+i\sin\theta\big)^n=\cos n\theta+i\sin n\theta.$$

Hence $(r(\cos\theta+i\sin\theta))^n=r^n(\cos n\theta+i\sin n\theta)$. For roots, $z^n=w$ has $n$ distinct solutions, equally spaced by angle $2\pi/n$ on a circle of radius $|w|^{1/n}$.

| Task | Method |
|---|---|
| Power $z^n$ | Raise modulus to $n$, multiply argument by $n$ |
| $n$-th roots of $w=R(\cos\phi+i\sin\phi)$ | $R^{1/n}\big(\cos\frac{\phi+2k\pi}{n}+i\sin\frac{\phi+2k\pi}{n}\big)$, $k=0,\dots,n-1$ |
| Check roots | Raise one root to power $n$; count exactly $n$ roots |

> বাংলা টিপস: ঘাতের ক্ষেত্রে কোণকে ঘাত দিয়ে গুণ করো; মূলের ক্ষেত্রে কোণকে ভাগ করে $2\pi$ যোগ করে সবগুলো মূল নাও।

### Definition / Formula Box

$$\big(r(\cos\theta+i\sin\theta)\big)^n=r^n(\cos n\theta+i\sin n\theta)$$

### Worked Examples

**Example 1.** Compute $(1+i)^4$.
**Answer:** $1+i=\sqrt2(\cos\frac\pi4+i\sin\frac\pi4)$. Fourth power: $(\sqrt2)^4(\cos\pi+i\sin\pi)=4(-1)=-4$.

**Example 2.** Find all square roots of $i$.
**Answer:** $i=\cos\frac\pi2+i\sin\frac\pi2$. Roots: $\cos\frac\pi4+i\sin\frac\pi4=\frac{1+i}{\sqrt2}$ and $\cos\frac{5\pi}{4}+i\sin\frac{5\pi}{4}=-\frac{1+i}{\sqrt2}$.

**Example 3.** Find the cube roots of $8$ in polar form.
**Answer:** $8=8(\cos0+i\sin0)$, radius $2$. Roots: $2(\cos0+i\sin0)=2$, $2(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3})=-1+\sqrt3 i$, $2(\cos\frac{4\pi}{3}+i\sin\frac{4\pi}{3})=-1-\sqrt3 i$.

### Diagram

```svg-spec
canvas: 600x420, white background
axes with origin O, circle radius 2 centred at O
three points on circle at angles 0, 120, 240 degrees labelled cube roots of 8
equilateral triangle joining the three points (dashed)
```

বাংলা caption: $8$-এর তিনটি ঘনমূল একটি বৃত্তের ওপর সমান কোণ-ব্যবধানে থাকে।

### Safe Practical Task

Draw a circle on graph paper and mark the four fourth roots of $1$ ($1,i,-1,-i$). Verify each raised to power 4 gives 1 by hand.

### ⚠ Common Mistakes

- Giving only one root when $n$ roots exist.
- Multiplying the modulus by $n$ instead of raising it to power $n$.
- Using $k$ values that repeat the same root.

### Try Yourself

1. Compute $(\cos20^\circ+i\sin20^\circ)^3$. **Answer:** $\cos60^\circ+i\sin60^\circ=\frac12+\frac{\sqrt3}{2}i$.
2. How many distinct fifth roots does $32$ have, and what is their common modulus? **Answer:** 5 roots, modulus $2$.

## Lesson 6: Cube Roots of Unity and Loci

**Objective:** To use $\omega$ and describe loci defined by modulus or argument conditions.

### Key Words

- Unity — একক / ১
- Locus — সঞ্চারপথ
- Circle — বৃত্ত
- Perpendicular bisector — লম্ব সমদ্বিখণ্ডক
- Ray — রশ্মি

### Explanation

The cube roots of unity are $1$, $\omega=\frac{-1+\sqrt3 i}{2}$ and $\omega^2=\frac{-1-\sqrt3 i}{2}$, where $\omega=e^{2\pi i/3}$. Key facts: $\omega^3=1$, $1+\omega+\omega^2=0$, $\omega^2=\bar\omega$, and $\omega^2+\omega+1=0$.

A locus is the set of points satisfying a condition.

| Condition | Locus |
|---|---|
| $|z-a|=r$ | Circle centre $a$, radius $r$ |
| $|z-a|=|z-b|$ | Perpendicular bisector of segment joining $a$ and $b$ |
| $\arg(z-a)=\theta$ | Ray from $a$ at angle $\theta$ (excluding $a$) |
| $|z|\le r$ | Disc including interior |
| $\operatorname{Re}(z)=c$ | Vertical line $x=c$ |

> বাংলা টিপস: $|z-a|$ মানে $a$ বিন্দু থেকে দূরত্ব; দূরত্ব ধ্রুবক হলে সঞ্চারপথ বৃত্ত।

### Definition / Formula Box

$$\omega=\frac{-1+\sqrt3 i}{2},\qquad 1+\omega+\omega^2=0,\qquad \omega^3=1$$

### Worked Examples

**Example 1.** Simplify $1+\omega^2+\omega^4$.
**Answer:** $\omega^4=\omega^3\cdot\omega=\omega$. So expression $=1+\omega^2+\omega=0$.

**Example 2.** Describe $|z-(2+3i)|=4$.
**Answer:** Circle with centre $(2,3)$ and radius $4$.

**Example 3.** Find the locus $|z-1|=|z+1|$.
**Answer:** Points equidistant from $(1,0)$ and $(-1,0)$: the perpendicular bisector, i.e. the imaginary axis $x=0$ ($\operatorname{Re}(z)=0$).

### Diagram

```svg-spec
canvas: 600x420, white background
axes with origin O
circle centred at (2,3) radius 4 (schematic) labelled |z - (2+3i)| = 4
centre point marked (2,3)
vertical dashed line x=0 labelled Re(z)=0 for comparison in inset note
```

বাংলা caption: নির্দিষ্ট বিন্দু থেকে নির্দিষ্ট দূরত্বের সঞ্চারপথ একটি বৃত্ত।

### Safe Practical Task

With compass and ruler on paper, draw $|z|=3$ and mark $3$, $3i$, $-3$, $-3i$. Check each has modulus 3.

### ⚠ Common Mistakes

- Writing $1+\omega+\omega^2=1$ instead of $0$.
- Including the starting point in an argument ray locus.
- Giving centre coordinates in the wrong order.

### Try Yourself

1. Simplify $\omega^{10}$. **Answer:** $\omega^{9}\cdot\omega=\omega$.
2. Describe $|z+2i|=1$. **Answer:** Circle centre $(0,-2)$, radius $1$.

## Summary

A complex number $z=a+bi$ has real part $a$, imaginary part $b$, conjugate $a-bi$ and modulus $\sqrt{a^2+b^2}$. On the Argand plane it is a point with argument measured from the positive real axis. Polar form $r(\cos\theta+i\sin\theta)$ makes multiplication, division, powers and roots simple through De Moivre's theorem. Cube roots of unity satisfy $1+\omega+\omega^2=0$, and modulus or argument conditions describe circles, lines and rays.

## Revision

- Practise $a+bi$ arithmetic and division by conjugate until automatic.
- For every argument, first name the quadrant, then compute.
- Convert one number both ways between rectangular and polar forms daily.
- For roots, list $k=0,\dots,n-1$ and count the roots.
- Memorise $\omega$ facts and the five locus types in Lesson 6.

## Key Terms

- **Complex number:** $a+bi$ with $a,b$ real and $i^2=-1$.
- **Conjugate:** $a-bi$, reflection in the real axis.
- **Modulus:** distance from origin, $\sqrt{a^2+b^2}$.
- **Argument:** angle from positive real axis; principal value in $(-\pi,\pi]$.
- **Polar form:** $r(\cos\theta+i\sin\theta)$.
- **De Moivre's theorem:** powers multiply the argument.
- **Cube roots of unity:** $1,\omega,\omega^2$ with sum zero.
- **Locus:** set of points satisfying a geometric condition.

## Exam Tips

- Show the conjugate step explicitly in division questions.
- State quadrant reasoning for arguments; do not rely on calculator angle alone.
- In root questions, give all roots and note equal spacing.
- Sketch loci with centre, radius or ray direction labelled.
- Check modulus answers are non-negative and argument answers are in range.

## Practice

1. Compute $(3+2i)(1-4i)$. **Answer:** $3-12i+2i-8i^2=11-10i$.
2. Express $\dfrac{3+i}{2-i}$ in $a+bi$ form. **Answer:** $\frac{(3+i)(2+i)}{5}=\frac{5+5i}{5}=1+i$.
3. Find $|5-12i|$. **Answer:** $\sqrt{25+144}=13$.
4. Find $\operatorname{Arg}(-\sqrt3+i)$. **Answer:** $r=2$, Quadrant II, $5\pi/6$.
5. Write $2-2i$ in polar form. **Answer:** $2\sqrt2(\cos(-\pi/4)+i\sin(-\pi/4))$.
6. Compute $(1-i)^2$. **Answer:** $1-2i+i^2=-2i$.
7. Simplify $1+\omega+\omega^2+\omega^3$. **Answer:** $0+1=1$.
8. Describe $|z-(-1+2i)|=3$. **Answer:** Circle centre $(-1,2)$, radius $3$.
9. If $z=4(\cos60^\circ+i\sin60^\circ)$, write $z$ as $a+bi$. **Answer:** $2+2\sqrt3 i$.
10. Find $i^{50}$. **Answer:** $50=4\times12+2$, so $i^{50}=-1$.

## MCQ

1. $\operatorname{Im}(7-3i)$ equals: a) $-3i$ b) $-3$ c) $7$ d) $3$. **Answer: b.** Imaginary part is the real coefficient $-3$.
2. $(2+i)+(3-5i)$ equals: a) $5-4i$ b) $5+6i$ c) $-1-4i$ d) $5-6i$. **Answer: a.** Add matching parts: $5-4i$.
3. $i^{2026}$ equals: a) $i$ b) $1$ c) $-1$ d) $-i$. **Answer: c.** $2026=4\times506+2$, so $i^2=-1$.
4. The conjugate of $-2+5i$ is: a) $2-5i$ b) $-2-5i$ c) $2+5i$ d) $-2+5i$. **Answer: b.** Only the imaginary sign changes.
5. $|6-8i|$ equals: a) $14$ b) $2$ c) $100$ d) $10$. **Answer: d.** $\sqrt{36+64}=10$.
6. $\dfrac1{i}$ equals: a) $i$ b) $1$ c) $-i$ d) $-1$. **Answer: c.** $1/i=-i$ since $i\times(-i)=1$.
7. $\operatorname{Arg}(-1-i)$ equals: a) $-3\pi/4$ b) $3\pi/4$ c) $-\pi/4$ d) $\pi/4$. **Answer: a.** Quadrant III, principal value $-3\pi/4$.
8. Polar form of $i$ is: a) $\cos\pi+i\sin\pi$ b) $\cos\frac\pi2+i\sin\frac\pi2$ c) $2(\cos\frac\pi2+i\sin\frac\pi2)$ d) $\cos(-\frac\pi2)+i\sin(-\frac\pi2)$. **Answer: b.** Modulus 1, argument $\pi/2$.
9. If $|z_1|=3$, $|z_2|=4$, then $|z_1z_2|$ is: a) $7$ b) $1$ c) $12$ d) $3/4$. **Answer: c.** Moduli multiply.
10. $(\cos\theta+i\sin\theta)^5$ equals: a) $\cos5\theta+i\sin5\theta$ b) $5\cos\theta+5i\sin\theta$ c) $\cos\theta^5+i\sin\theta^5$ d) $\cos(\theta/5)+i\sin(\theta/5)$. **Answer: a.** De Moivre's theorem.
11. Number of distinct cube roots of $-8$ is: a) $1$ b) $2$ c) $4$ d) $3$. **Answer: d.** A non-zero number has exactly $n$ distinct $n$-th roots.
12. $1+\omega+\omega^2$ equals: a) $1$ b) $0$ c) $\omega$ d) $-1$. **Answer: b.** Standard cube-roots-of-unity identity.
13. $\omega^3$ equals: a) $1$ b) $\omega$ c) $0$ d) $-1$. **Answer: a.** $\omega$ is a cube root of unity.
14. Locus $|z-3|=2$ is a circle with centre: a) $(0,3)$ b) $(-3,0)$ c) $(3,0)$ d) $(2,0)$. **Answer: c.** Centre is the point $3+0i$.
15. $\arg(z_1/z_2)$ equals (up to $2\pi$): a) $\arg z_1+\arg z_2$ b) $\arg z_1\times\arg z_2$ c) $\arg z_2-\arg z_1$ d) $\arg z_1-\arg z_2$. **Answer: d.** Division subtracts arguments.

## Short Questions

1. Why does $x^2+1=0$ need complex numbers? **Answer:** No real square is $-1$; with $i^2=-1$, solutions are $x=\pm i$.
2. State when $a+bi=c+di$. **Answer:** Exactly when $a=c$ and $b=d$.
3. Prove $z\bar z=|z|^2$ for $z=a+bi$. **Answer:** $(a+bi)(a-bi)=a^2+b^2=|z|^2$.
4. What is the geometric meaning of $|z-a|$? **Answer:** Distance between points $z$ and $a$ in the Argand plane.
5. Give principal argument range. **Answer:** $(-\pi,\pi]$.
6. How are roots of $z^n=w$ arranged? **Answer:** $n$ points equally spaced on a circle centred at origin.
7. Write $\omega$ and $\omega^2$ in $a+bi$ form. **Answer:** $\omega=\frac{-1+\sqrt3 i}{2}$, $\omega^2=\frac{-1-\sqrt3 i}{2}$.
8. Describe $\arg z=\pi/3$. **Answer:** Ray from origin at $60^\circ$ to positive real axis, excluding origin.

## Creative Questions

**Creative Question 1.** Let $z=1+\sqrt3 i$.
ক) Find $|z|$ and $\operatorname{Arg}z$. **Answer:** $|z|=2$, $\operatorname{Arg}z=\pi/3$.
খ) Write $z$ in polar form and find $z^3$. **Answer:** $z=2(\cos\frac\pi3+i\sin\frac\pi3)$; $z^3=8(\cos\pi+i\sin\pi)=-8$.
গ) Find $\dfrac{z}{\bar z}$ in $a+bi$ form. **Answer:** $\bar z=1-\sqrt3 i$; $\frac{(1+\sqrt3 i)^2}{4}=\frac{1+2\sqrt3 i-3}{4}=\frac{-1+\sqrt3 i}{2}$.
ঘ) Describe locus $|w-z|=2$ and state whether origin lies on it. **Answer:** Circle centre $(1,\sqrt3)$, radius 2. Distance from origin to centre is $|z|=2$, so origin lies on the circle.

**Creative Question 2.** Let $\omega=\frac{-1+\sqrt3 i}{2}$.
ক) Show $\omega^2=\frac{-1-\sqrt3 i}{2}$. **Answer:** Squaring: $\frac{1-2\sqrt3 i+3i^2}{4}=\frac{-2-2\sqrt3 i}{4}=\frac{-1-\sqrt3 i}{2}$.
খ) Verify $1+\omega+\omega^2=0$. **Answer:** $1+\frac{-1+\sqrt3 i-1-\sqrt3 i}{2}=1-1=0$.
গ) Simplify $(1-\omega)(1-\omega^2)$. **Answer:** $1-(\omega+\omega^2)+\omega^3=1-(-1)+1=3$.
ঘ) Find all cube roots of unity and their sum and product. **Answer:** $1,\omega,\omega^2$; sum $0$; product $1\cdot\omega\cdot\omega^2=\omega^3=1$.

**Creative Question 3.** Points $A$ and $B$ represent $z_1=3+4i$ and $z_2=-1+2i$.
ক) Find $|z_1|$ and $|z_2|$. **Answer:** $|z_1|=5$, $|z_2|=\sqrt5$.
খ) Find $z_1-z_2$ and distance $AB$. **Answer:** $z_1-z_2=4+2i$; $AB=|4+2i|=\sqrt{20}=2\sqrt5$.
গ) Find midpoint of $AB$ as a complex number. **Answer:** $\frac{(3-1)+(4+2)i}{2}=1+3i$.
ঘ) Describe locus $|z-z_1|=|z-z_2|$ and check midpoint lies on it. **Answer:** Perpendicular bisector of $AB$. Midpoint is equidistant from $A$ and $B$ by definition, so it lies on the locus.
