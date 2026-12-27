# Class 11-12 Higher Mathematics Second Paper (English Version) — Chapter 9: Motion of a Particle in a Plane

## Editorial Note

আসসালামু আলাইকুম। This is an original English explanation with বাংলা সহায়তা, written for practice and understanding. It is not a copy or translation of any textbook. All numerical examples are invented fictional practice examples. The author, edition and page numbers of any source book are unverified here, so no such claim is made. Use \(g=10\text{ m s}^{-2}\) only where a question states this approximation; otherwise keep \(g\) symbolic or use the value given in the examination question.

## Introduction

Motion in a plane means that a particle changes position in two directions. A ball rolling across a field, a boat crossing a river and a stone thrown into the air can all be modelled in a plane. We describe position with coordinates or vectors, velocity as the rate of change of position, and acceleration as the rate of change of velocity. Resolving motion into horizontal and vertical components turns many difficult-looking problems into two simpler one-dimensional problems.

Safety is part of the mathematics: any throwing, rolling or speed experiment must be done in an open place under a teacher's supervision, away from people, roads, glass and electrical lines. Never throw objects towards another person.

## Learning Outcomes

1. Represent position, displacement, velocity and acceleration as vectors.
2. Differentiate position to obtain velocity and acceleration.
3. Apply the equations of motion for constant acceleration.
4. Interpret speed, direction and components of velocity.
5. Calculate relative velocity and closing speed.
6. Resolve projectile motion into horizontal and vertical parts.
7. Find time of flight, maximum height and range of a projectile.
8. Apply Newton's laws to simple particles, including friction.

## Lesson 1: Position, Velocity and Acceleration

**Objective:** To obtain velocity and acceleration from a position function and interpret their magnitudes and directions.

### Key Words

- Position — অবস্থান
- Displacement — সরণ
- Velocity — বেগ
- Acceleration — ত্বরণ
- Magnitude — মান

### Explanation

If the position vector is \(\mathbf r(t)=x(t)\mathbf i+y(t)\mathbf j\), then

\[
\mathbf v=\frac{d\mathbf r}{dt},\qquad 
\mathbf a=\frac{d\mathbf v}{dt}=\frac{d^2\mathbf r}{dt^2}.
\]

Speed is \(|\mathbf v|\), a scalar. Velocity also carries direction, so two particles may have equal speeds but different velocities.

| Quantity | Meaning | SI unit |
|---|---|---|
| \(\mathbf r\) | position from origin | m |
| \(\mathbf v=d\mathbf r/dt\) | rate of change of position | m s\(^{-1}\) |
| \(\mathbf a=d\mathbf v/dt\) | rate of change of velocity | m s\(^{-2}\) |
| \(|\mathbf v|\) | speed | m s\(^{-1}\) |

> বাংলা টিপস: বেগের মানই গতি (speed); দিকসহ বললে velocity। অন্তরীকরণের পর একক যাচাই করো।

### Definition / Formula Box

\[
\mathbf v=\dot{\mathbf r},\quad \mathbf a=\dot{\mathbf v}=\ddot{\mathbf r},\quad
\text{speed}=|\mathbf v|=\sqrt{v_x^2+v_y^2}.
\]

### Worked Examples

1. **Fictional practice:** \(\mathbf r=3t\mathbf i+t^2\mathbf j\). Find velocity and speed at \(t=2\).  
   **Answer:** \(\mathbf v=3\mathbf i+2t\mathbf j=3\mathbf i+4\mathbf j\); speed \(=\sqrt{3^2+4^2}=5\text{ m s}^{-1}\). Also \(\mathbf a=2\mathbf j\text{ m s}^{-2}\).
2. **Fictional practice:** Distance along a path is \(s=2t^2+3t\) metres. Find velocity and acceleration at \(t=2\).  
   **Answer:** \(v=4t+3=11\text{ m s}^{-1}\); \(a=4\text{ m s}^{-2}\).
3. **Fictional practice:** A particle moves from \((1,2)\) to \((4,6)\). Find displacement magnitude.  
   **Answer:** Displacement \(=3\mathbf i+4\mathbf j\), magnitude \(=5\) m.

### Diagram

```svg-spec
Canvas 640x360. Draw x and y axes from origin O. Draw a smooth curve through points labelled r(t1) and r(t2), a chord arrow labelled displacement, and a tangent arrow at r(t2) labelled v. Use simple geometric shapes only; no person's face.
```

বাংলা caption: অবস্থান ভেক্টর, সরণ এবং স্পর্শক বরাবর বেগের প্রতীকী চিত্র।

### Safe Practical Task

In an open supervised area, mark a straight 10 m line with cones. Walk—do not run—between marks while a partner records time. Calculate average speed. Keep the path clear and stop if anyone enters it.

### ⚠ Common Mistakes

- Calling speed a vector.
- Differentiating position once and calling it acceleration.
- Forgetting that displacement can be smaller than distance travelled.

### Try Yourself

If \(\mathbf r=(t^2)\mathbf i+(6t)\mathbf j\), find \(\mathbf v\) at \(t=3\).  
**Answer:** \(\mathbf v=6\mathbf i+6\mathbf j\text{ m s}^{-1}\); speed \(=6\sqrt2\text{ m s}^{-1}\).

## Lesson 2: Equations of Motion with Constant Acceleration

**Objective:** To select and apply \(v=u+at\), \(s=ut+\tfrac12at^2\), \(v^2=u^2+2as\) and \(s=\tfrac12(u+v)t\).

### Key Words

- Initial velocity — প্রাথমিক বেগ
- Final velocity — শেষ বেগ
- Uniform acceleration — সুষম ত্বরণ
- Deceleration — মন্দন
- Interval — সময়ের ব্যবধান

### Explanation

These equations require constant acceleration in the chosen direction. Choose a positive direction first; then signs carry physical meaning. A negative acceleration may mean slowing down if velocity is positive.

| Known quantities | Useful equation |
|---|---|
| \(u,a,t\), find \(v\) | \(v=u+at\) |
| \(u,a,t\), find \(s\) | \(s=ut+\frac12at^2\) |
| \(u,v,a\), find \(s\) | \(v^2=u^2+2as\) |
| \(u,v,t\), find \(s\) | \(s=\frac12(u+v)t\) |

> বাংলা টিপস: প্রথমে ধনাত্মক দিক ঠিক করো; তারপর \(u,v,a,s\)-এর চিহ্ন বসাও।

### Definition / Formula Box

\[
v=u+at,\qquad s=ut+\frac12at^2,\qquad v^2=u^2+2as,\qquad s=\frac12(u+v)t.
\]

### Worked Examples

1. **Fictional practice:** \(u=10\text{ m s}^{-1}\), \(a=2\text{ m s}^{-2}\), \(t=5\) s. Find \(v\) and \(s\).  
   **Answer:** \(v=10+2(5)=20\text{ m s}^{-1}\); \(s=10(5)+\frac12(2)(25)=75\) m.
2. **Fictional practice:** A particle starts from rest with \(a=3\text{ m s}^{-2}\) and travels 24 m. Find \(t\) and \(v\).  
   **Answer:** \(24=\frac12(3)t^2\Rightarrow t=4\) s (positive time); \(v=0+3(4)=12\text{ m s}^{-1}\).
3. **Fictional practice:** A trolley moving at \(20\text{ m s}^{-1}\) decelerates uniformly at \(4\text{ m s}^{-2}\). Find stopping time and distance.  
   **Answer:** \(0=20-4t\Rightarrow t=5\) s; \(s=\frac12(20+0)(5)=50\) m.

### Diagram

```svg-spec
Canvas 640x360. Draw a velocity-time graph: horizontal axis t, vertical axis v, a straight rising line from u to v, dashed vertical line at t, and shade the trapezium under the line labelled s. Symbolic graph only.
```

বাংলা caption: বেগ–সময় লেখচিত্রের নিচের ক্ষেত্রফল সরণ নির্দেশ করে।

### Safe Practical Task

Using a toy car on a clear floor under teacher supervision, record positions every second with floor markers. Compare average speeds in successive intervals. Do not use stairs, roads or crowded corridors.

### ⚠ Common Mistakes

- Using these equations when acceleration is not constant.
- Mixing km h\(^{-1}\) with metres and seconds without conversion.
- Taking a negative time root without physical interpretation.

### Try Yourself

\(u=5\text{ m s}^{-1}\), \(a=2\text{ m s}^{-2}\), \(t=3\) s. Find \(s\).  
**Answer:** \(s=5(3)+\frac12(2)(9)=24\) m.

## Lesson 3: Relative Velocity

**Objective:** To calculate the velocity of one particle relative to another and interpret approaching or separating motion.

### Key Words

- Relative velocity — আপেক্ষিক বেগ
- Observer — পর্যবেক্ষক
- Resultant — লব্ধি
- Component — উপাংশ
- Closing speed — কাছাকাছি আসার গতি

### Explanation

The velocity of A relative to B is

\[
\mathbf v_{A/B}=\mathbf v_A-\mathbf v_B.
\]

The order matters: \(\mathbf v_{B/A}=-\mathbf v_{A/B}\). For motion along one line, subtract signed velocities. For perpendicular motion, subtract components.

| Situation | Relative speed |
|---|---|
| Same direction, speeds \(p>q\) | \(p-q\) |
| Opposite directions, speeds \(p,q\) | \(p+q\) closing speed |
| Perpendicular velocities \(p,q\) | \(\sqrt{p^2+q^2}\) for relative velocity magnitude |

> বাংলা টিপস: “A-এর বেগ B-এর সাপেক্ষে” মানে \(\mathbf v_A-\mathbf v_B\); ক্রম উল্টালে চিহ্ন উল্টে যায়।

### Definition / Formula Box

\[
\mathbf v_{A/B}=\mathbf v_A-\mathbf v_B,\qquad 
\mathbf v_{B/A}=\mathbf v_B-\mathbf v_A=-\mathbf v_{A/B}.
\]

### Worked Examples

1. **Fictional practice:** A moves east at \(6\text{ m s}^{-1}\); B moves north at \(8\text{ m s}^{-1}\). Find \(\mathbf v_{A/B}\).  
   **Answer:** Taking east as \(\mathbf i\), north as \(\mathbf j\): \(\mathbf v_{A/B}=6\mathbf i-8\mathbf j\); magnitude \(10\text{ m s}^{-1}\).
2. **Fictional practice:** Two cyclists move east at 12 and \(5\text{ m s}^{-1}\). Find the faster cyclist's velocity relative to the slower.  
   **Answer:** \(12-5=7\text{ m s}^{-1}\) east.
3. **Fictional practice:** Two walkers approach each other at 6 and \(4\text{ m s}^{-1}\). Find closing speed and time to meet if initially 100 m apart at constant speeds.  
   **Answer:** Closing speed \(=10\text{ m s}^{-1}\); time \(=100/10=10\) s.

### Diagram

```svg-spec
Canvas 640x360. Draw two points A and B on a plane. From A draw arrow vA east; from B draw arrow vB north. In a separate vector triangle show vA minus vB as a diagonal arrow labelled v(A/B). Symbolic arrows only.
```

বাংলা caption: দুটি বেগ ভেক্টরের বিয়োগে আপেক্ষিক বেগ পাওয়া যায়।

### Safe Practical Task

On paper, plot two fictional boat velocities on graph paper and construct the relative-velocity vector. This is a drawing task; no water experiment is needed.

### ⚠ Common Mistakes

- Adding velocities when relative velocity requires subtraction.
- Ignoring direction in perpendicular motion.
- Confusing relative velocity with the velocity needed to reach a target in a current.

### Try Yourself

A moves east at \(9\text{ m s}^{-1}\), B east at \(4\text{ m s}^{-1}\). Find \(\mathbf v_{B/A}\).  
**Answer:** \(4-9=-5\), so \(5\text{ m s}^{-1}\) west.

## Lesson 4: Projectile Motion — Components

**Objective:** To resolve initial velocity and describe horizontal and vertical motion separately.

### Key Words

- Projectile — প্রক্ষেপক
- Launch angle — নিক্ষেপ কোণ
- Trajectory — গতিপথ
- Gravity — অভিকর্ষ
- Apex — সর্বোচ্চ বিন্দু

### Explanation

Neglecting air resistance, horizontal acceleration is zero and vertical acceleration is \(-g\) when upward is positive. If launch speed is \(u\) at angle \(\theta\) above horizontal:

\[
u_x=u\cos\theta,\qquad u_y=u\sin\theta,
\]
\[
x=u\cos\theta\,t,\qquad y=u\sin\theta\,t-\frac12gt^2.
\]

At the apex, vertical velocity is zero, but horizontal velocity remains \(u\cos\theta\) unless the launch is vertical.

| Direction | Acceleration | Velocity |
|---|---:|---|
| Horizontal | \(0\) | \(u\cos\theta\) constant |
| Vertical | \(-g\) | \(u\sin\theta-gt\) |

> বাংলা টিপস: অনুভূমিক বেগ ধ্রুব থাকে; উল্লম্ব বেগ প্রতি সেকেন্ডে \(g\) করে কমে, তারপর নিচের দিকে বাড়ে।

### Definition / Formula Box

\[
x=u\cos\theta\,t,\qquad y=u\sin\theta\,t-\frac12gt^2,\qquad 
v_y=u\sin\theta-gt.
\]

### Worked Examples

1. **Fictional practice:** \(u=20\text{ m s}^{-1}\), \(\theta=30^\circ\), \(g=10\). Resolve \(u\).  
   **Answer:** \(u_x=20\cos30^\circ=10\sqrt3\approx17.32\text{ m s}^{-1}\); \(u_y=20\sin30^\circ=10\text{ m s}^{-1}\).
2. **Fictional practice:** For the same launch, find time to apex and maximum height.  
   **Answer:** \(0=10-10t\Rightarrow t=1\) s; \(y=10(1)-5(1)^2=5\) m.
3. **Fictional practice:** For the same launch, find position at \(t=1\) s.  
   **Answer:** \(x=10\sqrt3\approx17.32\) m, \(y=5\) m.

### Diagram

```svg-spec
Canvas 640x360. Draw ground line, launch point O, dashed horizontal, initial velocity arrow at angle theta, dashed horizontal and vertical component arrows, and a parabolic trajectory to landing point. Label apex. No person.
```

বাংলা caption: প্রক্ষেপকের প্রাথমিক বেগের অনুভূমিক ও উল্লম্ব উপাংশ এবং পরাবৃত্তাকার পথ।

### Safe Practical Task

Only in an open field under a teacher's supervision, use a soft foam ball thrown gently into a marked empty zone. Observers stand behind the thrower. Never throw towards people, buildings or roads; stop immediately if the zone is not clear.

### ⚠ Common Mistakes

- Saying velocity is zero at the apex; only vertical component is zero.
- Applying gravity to horizontal motion.
- Using degrees and radians inconsistently in a calculator.

### Try Yourself

\(u=10\text{ m s}^{-1}\), \(\theta=60^\circ\). Find \(u_x,u_y\).  
**Answer:** \(u_x=5\text{ m s}^{-1}\), \(u_y=5\sqrt3\approx8.66\text{ m s}^{-1}\).

## Lesson 5: Time of Flight, Maximum Height and Range

**Objective:** To derive and apply standard projectile results for launch and landing at the same level.

### Key Words

- Range — পাল্লা
- Time of flight — উড্ডয়নকাল
- Maximum height — সর্বোচ্চ উচ্চতা
- Complementary angles — পূরক কোণ
- Level ground — সমতল ভূমি

### Explanation

For launch and landing at the same height, \(y=0\) again when

\[
T=\frac{2u\sin\theta}{g}.
\]

Maximum height and range are

\[
H=\frac{u^2\sin^2\theta}{2g},\qquad 
R=\frac{u^2\sin2\theta}{g}.
\]

Range is maximum at \(\theta=45^\circ\) for fixed \(u\) under these ideal conditions. Complementary angles \(\theta\) and \(90^\circ-\theta\) give the same range but different heights and flight times.

| Quantity | Formula | Depends mainly on |
|---|---|---|
| \(T\) | \(2u\sin\theta/g\) | vertical component |
| \(H\) | \(u^2\sin^2\theta/(2g)\) | vertical component |
| \(R\) | \(u^2\sin2\theta/g\) | both components |

> বাংলা টিপস: এই সূত্রগুলো একই উচ্চতা থেকে ছুড়ে একই উচ্চতায় পড়ার ক্ষেত্রে; উঁচু জায়গা থেকে ছুড়লে \(y\)-এর সমীকরণ থেকে শুরু করো।

### Definition / Formula Box

\[
T=\frac{2u\sin\theta}{g},\quad H=\frac{u^2\sin^2\theta}{2g},\quad R=\frac{u^2\sin2\theta}{g}.
\]

### Worked Examples

1. **Fictional practice:** \(u=20\text{ m s}^{-1}\), \(\theta=45^\circ\), \(g=10\). Find \(R,H,T\).  
   **Answer:** \(R=400(1)/10=40\) m; \(H=400(1/2)/20=10\) m; \(T=2(20)(\sqrt2/2)/10=2\sqrt2\approx2.83\) s.
2. **Fictional practice:** \(u=30\text{ m s}^{-1}\), \(\theta=30^\circ\), \(g=10\). Find \(R,H,T\).  
   **Answer:** \(R=900\sin60^\circ/10=45\sqrt3\approx77.94\) m; \(H=900(1/4)/20=11.25\) m; \(T=2(30)(1/2)/10=3\) s.
3. **Fictional practice:** Show that \(30^\circ\) and \(60^\circ\) give equal ranges for the same \(u\).  
   **Answer:** \(\sin60^\circ=\sin120^\circ=\sqrt3/2\), so both ranges equal \(u^2\sqrt3/(2g)\).

### Diagram

```svg-spec
Canvas 640x360. Draw two parabolic trajectories from same origin with same range: a low curve labelled 30 degrees and a higher curve labelled 60 degrees, both ending at same landing point R. Mark H1 and H2. Symbolic only.
```

বাংলা caption: পূরক কোণে পাল্লা সমান হলেও সর্বোচ্চ উচ্চতা ভিন্ন হয়।

### Safe Practical Task

Use a spreadsheet or graph paper to plot \(R\) against \(\theta\) for a fictional \(u\). Do not test throws indoors. Any outdoor soft-ball activity needs an open supervised area and a clear landing zone.

### ⚠ Common Mistakes

- Using range formula when landing height differs from launch height.
- Writing \(\sin2\theta\) as \(2\sin\theta\).
- Assuming \(45^\circ\) is best even with air resistance or different landing height.

### Try Yourself

\(u=10\text{ m s}^{-1}\), \(\theta=45^\circ\), \(g=10\). Find range.  
**Answer:** \(R=100/10=10\) m.

## Lesson 6: Newton's Laws in Plane Motion

**Objective:** To apply Newton's second law component-wise, including weight, normal reaction and friction.

### Key Words

- Force — বল
- Mass — ভর
- Weight — ওজন
- Friction — ঘর্ষণ
- Normal reaction — লম্ব প্রতিক্রিয়া

### Explanation

Newton's second law is vectorial:

\[
\sum\mathbf F=m\mathbf a.
\]

Resolve forces along chosen axes. Weight is \(mg\) downward. On a horizontal surface with no other vertical force, normal reaction \(N=mg\). Limiting friction is often modelled as \(F\le\mu N\); kinetic friction is approximated by \(\mu_kN\) opposite motion.

| Force | Direction | Simple model |
|---|---|---|
| Weight | vertically down | \(mg\) |
| Normal reaction | perpendicular to surface | found from vertical equilibrium |
| Friction | opposes slipping/motion | up to \(\mu N\) |
| Applied force | as stated | resolve if angled |

> বাংলা টিপস: আগে মুক্ত-বস্তু চিত্র আঁকো, তারপর \(x\) ও \(y\) দিকে আলাদা সমীকরণ লেখো।

### Definition / Formula Box

\[
\sum F_x=ma_x,\qquad \sum F_y=ma_y,\qquad W=mg,\qquad F_{\text{friction}}\le\mu N.
\]

### Worked Examples

1. **Fictional practice:** A \(2\) kg particle accelerates at \(3\text{ m s}^{-2}\). Find resultant force.  
   **Answer:** \(F=ma=2(3)=6\) N in the direction of acceleration.
2. **Fictional practice:** Find weight of a \(5\) kg mass using \(g=10\).  
   **Answer:** \(W=5(10)=50\) N downward.
3. **Fictional practice:** A \(5\) kg box on horizontal ground has \(\mu_k=0.2\), \(g=10\), and is pushed horizontally with 30 N. Find acceleration.  
   **Answer:** \(N=50\) N, friction \(=0.2(50)=10\) N. Net force \(=20\) N, so \(a=20/5=4\text{ m s}^{-2}\).

### Diagram

```svg-spec
Canvas 640x360. Draw a rectangle block on a horizontal line. Arrows: weight mg downward from centre, normal N upward, applied force P to right, friction F to left. Label axes x right and y up. No person.
```

বাংলা caption: অনুভূমিক তলে বাক্সের ওপর ক্রিয়াশীল বলসমূহের মুক্ত-বস্তু চিত্র।

### Safe Practical Task

With teacher supervision, pull a light box slowly across a clear floor using a spring balance if available. Keep feet away from the path and do not pull heavy loads. Record the reading and discuss why it changes at start.

### ⚠ Common Mistakes

- Confusing mass in kg with weight in newtons.
- Putting friction in the direction of motion.
- Forgetting to resolve an angled applied force.

### Try Yourself

A resultant force of 24 N acts on a 6 kg particle. Find acceleration.  
**Answer:** \(a=24/6=4\text{ m s}^{-2}\).

## Summary

Plane motion is handled by components. Differentiation connects position, velocity and acceleration. Constant-acceleration equations need a sign convention. Relative velocity is a vector subtraction. In ideal projectile motion, horizontal velocity is constant and vertical motion is uniformly accelerated. Newton's second law links resultant force and acceleration in each direction.

## Revision

- Write \(\mathbf v=\dot{\mathbf r}\) and \(\mathbf a=\dot{\mathbf v}\) from memory.
- Practise choosing equations from known quantities.
- Draw vector subtraction before calculating relative velocity.
- For projectiles, list \(u_x,u_y,a_x,a_y\) before substituting.
- Check whether launch and landing heights are equal before using range formula.
- Draw a free-body diagram for every force problem.

## Key Terms

Position, displacement, velocity, speed, acceleration, relative velocity, projectile, trajectory, range, resultant force, friction, normal reaction.

## Exam Tips

- State the positive direction and value of \(g\) used.
- Keep exact forms such as \(10\sqrt3\) until the final step.
- Give units and direction where required.
- If a quadratic gives two times, explain which root fits the situation.
- In creative questions, identify components first; marks often follow method.

## Practice

All are fictional practice questions. Use \(g=10\text{ m s}^{-2}\) where needed.

1. \(\mathbf r=2t\mathbf i+3t^2\mathbf j\). Find \(\mathbf v\) at \(t=1\). **Answer:** \(2\mathbf i+6\mathbf j\text{ m s}^{-1}\).
2. \(u=8\), \(a=2\), \(t=4\) in SI units. Find \(v\). **Answer:** \(16\text{ m s}^{-1}\).
3. \(u=0\), \(a=5\), \(s=40\). Find \(t\). **Answer:** \(4\) s.
4. A east \(10\), B east \(6\) m s\(^{-1}\). Find A relative to B. **Answer:** \(4\text{ m s}^{-1}\) east.
5. \(u=40\text{ m s}^{-1}\), \(\theta=30^\circ\). Find \(u_y\). **Answer:** \(20\text{ m s}^{-1}\).
6. \(u=20\), \(\theta=30^\circ\), \(g=10\). Find time of flight. **Answer:** \(2\) s.
7. \(u=20\), \(\theta=45^\circ\), \(g=10\). Find maximum height. **Answer:** \(10\) m.
8. Resultant force 30 N on 5 kg. Find \(a\). **Answer:** \(6\text{ m s}^{-2}\).
9. Mass 4 kg, \(g=10\). Find weight. **Answer:** \(40\) N.
10. A particle slows from 18 to \(6\text{ m s}^{-1}\) in 3 s uniformly. Find acceleration. **Answer:** \((6-18)/3=-4\text{ m s}^{-2}\).

## MCQ

1. If \(\mathbf r=t^2\mathbf i+2t\mathbf j\), then \(\mathbf v\) at \(t=2\) is: (a) \(4\mathbf i+2\mathbf j\) (b) \(2\mathbf i+2\mathbf j\) (c) \(4\mathbf i\) (d) \(2\mathbf j\). **Answer: (a).** Differentiate component-wise.
2. Speed is: (a) always negative (b) magnitude of velocity (c) a vector (d) acceleration. **Answer: (b).** Speed is scalar magnitude.
3. For \(u=5,a=3,t=2\), \(v\) equals: (a) 8 (b) 10 (c) 11 (d) 13 m s\(^{-1}\). **Answer: (c).** \(5+3(2)=11\).
4. The equation \(v^2=u^2+2as\) requires: (a) zero velocity (b) circular motion (c) no mass (d) constant acceleration. **Answer: (d).** It is a constant-acceleration equation.
5. Velocity of A relative to B is: (a) \(\mathbf v_A-\mathbf v_B\) (b) \(\mathbf v_B-\mathbf v_A\) (c) \(\mathbf v_A+\mathbf v_B\) always (d) \(|\mathbf v_A|-|\mathbf v_B|\) always. **Answer: (a).** Relative velocity is vector subtraction in that order.
6. Two particles approach at 7 and \(5\text{ m s}^{-1}\). Closing speed is: (a) 2 (b) 12 (c) 35 (d) \(\sqrt{74}\) m s\(^{-1}\). **Answer: (b).** Opposite directions add for closing.
7. In ideal projectile motion, horizontal acceleration is: (a) \(g\) (b) \(-g\) (c) 0 (d) \(u\cos\theta\). **Answer: (c).** Gravity acts vertically.
8. At apex of a non-vertical projectile: (a) speed is zero (b) horizontal velocity is zero (c) acceleration is zero (d) vertical velocity is zero. **Answer: (d).** Horizontal component remains.
9. For \(u=20,\theta=30^\circ\), \(u_y\) is: (a) 10 (b) \(10\sqrt3\) (c) 20 (d) 5 m s\(^{-1}\). **Answer: (a).** \(20\sin30^\circ=10\).
10. Range on level ground is maximum at: (a) \(30^\circ\) (b) \(45^\circ\) (c) \(60^\circ\) (d) \(90^\circ\). **Answer: (b).** \(\sin2\theta\) is maximum at \(45^\circ\).
11. If \(u=10,\theta=45^\circ,g=10\), range is: (a) 5 m (b) \(5\sqrt2\) m (c) 10 m (d) 20 m. **Answer: (c).** \(R=u^2/g=10\) m.
12. Newton's second law is: (a) \(F=m/a\) (b) \(F=a/m\) (c) \(F=mv\) (d) \(\sum\mathbf F=m\mathbf a\). **Answer: (d).** Resultant force equals mass times acceleration.
13. Weight of 3 kg with \(g=10\) is: (a) 30 N (b) 3 N (c) 13 N (d) 0.3 N. **Answer: (a).** \(W=mg\).
14. Friction on a sliding box acts: (a) with motion (b) opposite motion (c) downward always (d) upward always. **Answer: (b).** Kinetic friction opposes sliding.
15. A particle moves from rest with \(a=2\) for 3 s. Distance is: (a) 3 m (b) 6 m (c) 9 m (d) 18 m. **Answer: (c).** \(s=\frac12(2)(9)=9\) m.

## Short Questions

1. Distinguish speed and velocity. **Answer:** Speed is magnitude only; velocity has magnitude and direction.
2. Why is acceleration at projectile apex not zero? **Answer:** Gravity still acts downward, so \(\mathbf a=-g\mathbf j\).
3. State \(\mathbf v_{A/B}\). **Answer:** \(\mathbf v_A-\mathbf v_B\).
4. When can \(R=u^2\sin2\theta/g\) be used? **Answer:** Ideal projectile landing at launch level.
5. A car slows uniformly from 20 to \(0\text{ m s}^{-1}\) in 5 s. Find acceleration. **Answer:** \(-4\text{ m s}^{-2}\).
6. What does area under a velocity–time graph represent? **Answer:** Displacement.
7. Why resolve forces? **Answer:** Newton's law applies independently along perpendicular axes.
8. If \(\mathbf v=3\mathbf i-4\mathbf j\), find speed. **Answer:** \(5\) units per second.

## Creative Questions

### Creative Question 1

A fictional particle has \(\mathbf r=(2t)\mathbf i+(t^2-4t)\mathbf j\) metres.

ক. Find \(\mathbf v(t)\).  
খ. Find velocity and speed at \(t=3\).  
গ. Find acceleration and state whether it is constant.  
ঘ. Find when the vertical component of velocity is zero and interpret it.

**Answer:**  
ক. \(\mathbf v=2\mathbf i+(2t-4)\mathbf j\).  
খ. At \(t=3\), \(\mathbf v=2\mathbf i+2\mathbf j\); speed \(=2\sqrt2\text{ m s}^{-1}\).  
গ. \(\mathbf a=2\mathbf j\text{ m s}^{-2}\), constant.  
ঘ. \(2t-4=0\Rightarrow t=2\) s; vertical motion momentarily stops and changes direction.

### Creative Question 2

A fictional soft ball is launched at \(20\text{ m s}^{-1}\) at \(30^\circ\) above level ground. Use \(g=10\). This is a calculation only; any real activity needs an open supervised area.

ক. Resolve initial velocity.  
খ. Find time of flight.  
গ. Find maximum height and range.  
ঘ. Compare with launch at \(60^\circ\) at the same speed.

**Answer:**  
ক. \(u_x=10\sqrt3\), \(u_y=10\text{ m s}^{-1}\).  
খ. \(T=2(10)/10=2\) s.  
গ. \(H=10^2/(20)=5\) m; \(R=(10\sqrt3)(2)=20\sqrt3\approx34.64\) m.  
ঘ. Range is the same, but \(H=15\) m and \(T=2\sqrt3\approx3.46\) s, so it flies higher and longer.

### Creative Question 3

A fictional 4 kg box on horizontal ground is pushed with 28 N. Kinetic friction coefficient is \(0.2\), \(g=10\).

ক. Find weight and normal reaction.  
খ. Find kinetic friction.  
গ. Find acceleration.  
ঘ. If it starts from rest, find speed and distance after 3 s, assuming forces remain unchanged.

**Answer:**  
ক. \(W=N=40\) N.  
খ. Friction \(=0.2(40)=8\) N opposite motion.  
গ. Net force \(=20\) N; \(a=20/4=5\text{ m s}^{-2}\).  
ঘ. \(v=0+5(3)=15\text{ m s}^{-1}\); \(s=\frac12(5)(9)=22.5\) m.
