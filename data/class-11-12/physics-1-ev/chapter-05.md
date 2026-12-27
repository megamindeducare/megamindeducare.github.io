# Class 11-12 Physics First Paper (English Version, Science)
## Chapter 5: Work, Energy and Power

> **Editorial Note:** আসসালামু আলাইকুম। This chapter is original Megamind learning material written in English with Bangla support for English Version students. It is not a copy or translation of any textbook. All numerical examples are original practice examples created for learning; where a situation is imaginary, it is marked as *fictional practice*. Standard values used: $g = 9.8\ \text{m s}^{-2}$ unless stated otherwise. Try to understand the idea first, then practise the calculation.

## Introduction

Pushing a rickshaw, lifting a school bag, stretching a spring, and running a motor all involve transferring energy. Physics gives this everyday idea a precise meaning. **Work** measures energy transferred by a force acting through a displacement. **Energy** is the capacity to do work. **Power** tells us how fast work is done or energy is transferred. In this chapter we connect force, motion, kinetic energy, potential energy, conservation of mechanical energy, and power — ideas used in machines, vehicles, sports, and power stations.

## Learning Outcomes

After studying this chapter, you will be able to:

1. Define work done by a constant force and explain positive, negative, and zero work.
2. Calculate work when force and displacement are at an angle.
3. Find work from a force–displacement graph and for a spring.
4. Define kinetic energy and apply the work–energy theorem.
5. Explain gravitational and elastic potential energy and conservative forces.
6. Apply conservation of mechanical energy to falling bodies and pendulums.
7. Define average and instantaneous power and calculate efficiency.
8. Solve exam-style numerical and creative questions with correct units.

---

## Lesson 5.1: Work Done by a Constant Force

### Objective
To define work mathematically and decide its sign from the angle between force and displacement.

### Key Words
| Word | Bangla meaning |
|---|---|
| Work | কাজ (বলের দ্বারা শক্তি স্থানান্তর) |
| Displacement | সরণ |
| Component | উপাংশ |
| Perpendicular | লম্ব |
| Joule | জুল (কাজ/শক্তির একক) |

### Explanation

In daily language, holding a heavy bag still feels like "work", but in physics no displacement means no mechanical work by that force. Work is done only when a force acts **and** the point of application moves, with a component of displacement along the force.

For a constant force $\vec F$ producing displacement $\vec s$:

$$W = \vec F \cdot \vec s = Fs\cos\theta$$

where $\theta$ is the angle between $\vec F$ and $\vec s$. Only the component $F\cos\theta$ along the displacement does work.

| Angle $\theta$ | $\cos\theta$ | Sign of work | Example |
|---|---|---|---|
| $0^\circ$ | $1$ | Maximum positive | Pushing a box forward |
| $0^\circ<\theta<90^\circ$ | positive | Positive | Pulling a suitcase with a tilted handle |
| $90^\circ$ | $0$ | Zero | Normal reaction on a sliding box |
| $90^\circ<\theta<180^\circ$ | negative | Negative | Friction opposing motion |
| $180^\circ$ | $-1$ | Maximum negative | Gravity while lifting an object |

Work is a **scalar** quantity. Its SI unit is the joule: $1\ \text{J} = 1\ \text{N m}$. Dimensional formula: $[ML^2T^{-2}]$.

**Bangla Tips:** কাজ ধনাত্মক না ঋণাত্মক, তা ঠিক হয় বল ও সরণের মাঝের কোণ দিয়ে। কোণ $90^\circ$ হলে কাজ শূন্য — বল যত বড়ই হোক।

### Formula Box
> $W = Fs\cos\theta$  |  $1\ \text{J}=1\ \text{N m}=1\ \text{kg m}^2\text{s}^{-2}$

### Worked Examples
1. *(Fictional practice)* A force of $50\ \text{N}$ pulls a trolley $4.0\ \text{m}$ at $60^\circ$ to the displacement. Find the work.
   **Solution:** $W = 50 \times 4.0 \times \cos60^\circ = 200 \times 0.5 = 100\ \text{J}$. ✔ Unit: N·m = J.
2. A student lifts a $5.0\ \text{kg}$ bag vertically upward by $2.0\ \text{m}$ at constant speed. Find work done by gravity.
   **Solution:** Gravity $mg = 49\ \text{N}$ acts downward, displacement upward, $\theta=180^\circ$. $W_g = 49 \times 2.0 \times (-1) = -98\ \text{J}$. The student does $+98\ \text{J}$ (neglecting other forces). ✔
3. A box is pushed horizontally with $30\ \text{N}$ over $10\ \text{m}$. Friction is $10\ \text{N}$. Find net work.
   **Solution:** $W_{\text{push}} = 300\ \text{J}$; $W_{\text{friction}} = -10\times10 = -100\ \text{J}$; $W_{\text{net}} = 200\ \text{J}$. ✔

### Diagram (svg-spec)
```svg-spec
Canvas 640x300, white background. Ground line at bottom. A rectangle (box) centre-left. Arrow from box up-right at 60 degrees labelled "F". Horizontal arrow below box labelled "s (displacement)". Dashed horizontal projection of F labelled "F cosθ". Angle arc labelled "θ". No human figures or faces.
```

### Safe Practical Task
Slide a book slowly across a table with a spring balance (if available) and note the force and distance. Do **not** lift heavy objects for this task; keep loads light, use both hands, and stop if anything feels unsafe. Estimate the work done.

### ⚠ Common Mistakes
- Using distance travelled instead of displacement component along the force.
- Forgetting $\cos\theta$, or using the angle with the vertical by mistake.
- Saying work is a vector — it is a scalar, though it can be negative.

### Try Yourself
A force of $20\ \text{N}$ acts at $90^\circ$ to a displacement of $5\ \text{m}$. How much work is done?
**Answer:** $W = 20\times5\times\cos90^\circ = 0\ \text{J}$.

---

## Lesson 5.2: Work by a Variable Force and a Spring

### Objective
To calculate work from a force–displacement graph and for stretching a spring.

### Key Words
| Word | Bangla meaning |
|---|---|
| Variable force | পরিবর্তনশীল বল |
| Spring constant | স্প্রিং ধ্রুবক |
| Extension | প্রসারণ |
| Area under graph | লেখচিত্রের নিচের ক্ষেত্রফল |
| Elastic | স্থিতিস্থাপক |

### Explanation

Many forces change during motion — for example, the force needed to stretch a spring grows as you pull. For a variable force, work equals the **area under the force–displacement ($F$–$x$) graph**:

$$W = \int_{x_1}^{x_2} F\,dx$$

For an ideal spring obeying Hooke's law, $F = kx$, where $k$ is the spring constant (N m$^{-1}$) and $x$ is extension from natural length. The $F$–$x$ graph is a straight line through the origin, so the work to stretch it from $0$ to $x$ is the triangular area:

$$W = \tfrac{1}{2}kx^2$$

| Graph shape | Area formula | Work |
|---|---|---|
| Rectangle (constant $F$) | $F \times s$ | $Fs$ |
| Triangle (spring from rest) | $\tfrac12 \times$ base $\times$ height | $\tfrac12 kx^2$ |
| Trapezoid | $\tfrac12(F_1+F_2)\times s$ | average force $\times s$ |

**Bangla Tips:** $F$–$x$ লেখের নিচের ক্ষেত্রফলই কাজ। একক দেখো: $\text{N} \times \text{m} = \text{J}$ — ক্ষেত্রফলের এককও জুল।

### Formula Box
> $W=\int F\,dx$ = area under $F$–$x$ graph  |  Spring: $F=kx$, $W=\tfrac12 kx^2$

### Worked Examples
1. A spring with $k = 200\ \text{N m}^{-1}$ is stretched by $0.10\ \text{m}$. Find the work done.
   **Solution:** $W = \tfrac12 \times 200 \times (0.10)^2 = 100 \times 0.01 = 1.0\ \text{J}$. ✔
2. *(Fictional practice)* An $F$–$x$ graph is a triangle with maximum force $20\ \text{N}$ at $x = 0.50\ \text{m}$. Find the work.
   **Solution:** $W = \tfrac12 \times 0.50 \times 20 = 5.0\ \text{J}$. ✔
3. A variable force rises uniformly from $10\ \text{N}$ to $30\ \text{N}$ over a displacement of $4.0\ \text{m}$ in its own direction. Find the work.
   **Solution:** Average force $= 20\ \text{N}$; $W = 20 \times 4.0 = 80\ \text{J}$. ✔

### Diagram (svg-spec)
```svg-spec
Canvas 640x360. Axes: x-axis "extension x (m)", y-axis "force F (N)". Straight line from origin rising to point (x, kx). Shaded triangle under line labelled "Area = ½kx² = work". Small spring coil sketch in corner. No human figures or faces.
```

### Safe Practical Task
Gently stretch a rubber band or a light spring by a few centimetres and feel the force increase. Do not overstretch, do not aim it at anyone, and wear eye protection if available. Note qualitatively how force grows with extension.

### ⚠ Common Mistakes
- Using $W = kx^2$ and forgetting the factor $\tfrac12$.
- Mixing centimetres with metres — convert $x$ to metres before squaring.
- Reading area from an $F$–$t$ graph; work needs $F$–$x$.

### Try Yourself
A spring ($k=100\ \text{N m}^{-1}$) is stretched $0.20\ \text{m}$. Work done?
**Answer:** $W=\tfrac12(100)(0.20)^2 = 2.0\ \text{J}$.

---

## Lesson 5.3: Kinetic Energy and the Work–Energy Theorem

### Objective
To define kinetic energy and relate net work to change in kinetic energy.

### Key Words
| Word | Bangla meaning |
|---|---|
| Kinetic energy | গতিশক্তি |
| Theorem | উপপাদ্য |
| Net work | লব্ধি কাজ |
| Initial / final | আদি / শেষ |
| Speed | দ্রুতি |

### Explanation

A moving body can do work because of its motion. Its **kinetic energy** is

$$E_k = \tfrac{1}{2}mv^2$$

Kinetic energy depends on mass and on the **square** of speed: doubling speed makes kinetic energy four times larger. This is why vehicle braking distances grow rapidly with speed.

The **work–energy theorem** states that net work done on a body equals its change in kinetic energy:

$$W_{\text{net}} = \Delta E_k = \tfrac{1}{2}mv^2 - \tfrac{1}{2}mu^2$$

| Situation | Net work | Kinetic energy |
|---|---|---|
| Speeding up | Positive | Increases |
| Constant speed | Zero | Unchanged |
| Slowing down | Negative | Decreases |

**Bangla Tips:** লব্ধি কাজ = গতিশক্তির পরিবর্তন। সব বলের কাজ যোগ করে লব্ধি কাজ বের করো — ঘর্ষণের ঋণাত্মক কাজ বাদ দিও না।

### Formula Box
> $E_k=\tfrac12 mv^2$  |  $W_{\text{net}}=\tfrac12 mv^2-\tfrac12 mu^2$

### Worked Examples
1. Find the kinetic energy of a $2.0\ \text{kg}$ ball moving at $3.0\ \text{m s}^{-1}$.
   **Solution:** $E_k = \tfrac12 \times 2.0 \times 9.0 = 9.0\ \text{J}$. ✔
2. *(Fictional practice)* A $4.0\ \text{kg}$ cart speeds up from $2.0$ to $5.0\ \text{m s}^{-1}$. Find net work done.
   **Solution:** $W = \tfrac12(4.0)(25-4) = 2.0 \times 21 = 42\ \text{J}$. ✔
3. A $2.0\ \text{kg}$ object has kinetic energy $100\ \text{J}$. Find its speed.
   **Solution:** $v = \sqrt{2E_k/m} = \sqrt{200/2} = 10\ \text{m s}^{-1}$. ✔ Unit check: $\sqrt{\text{J/kg}}=\text{m s}^{-1}$.

### Diagram (svg-spec)
```svg-spec
Canvas 640x300. Two panels: left ball labelled "u" with small arrow, right ball labelled "v > u" with longer arrow. Curved arrow between panels labelled "W_net = ΔE_k". Bar chart below showing E_k growing with v². No human figures or faces.
```

### Safe Practical Task
Roll a ball gently on a flat floor and observe it slow down due to friction. Keep the area clear of people and breakable objects; do not throw the ball. Describe where its kinetic energy goes (heat, sound).

### ⚠ Common Mistakes
- Forgetting to square the speed, or squaring only part of the expression.
- Using weight ($mg$) instead of mass $m$ in $\tfrac12 mv^2$.
- Ignoring friction when finding net work.

### Try Yourself
A $1.0\ \text{kg}$ object moves at $4.0\ \text{m s}^{-1}$. Its kinetic energy?
**Answer:** $E_k=\tfrac12(1.0)(16)=8.0\ \text{J}$.

---

## Lesson 5.4: Potential Energy and Conservative Forces

### Objective
To explain gravitational and elastic potential energy and identify conservative forces.

### Key Words
| Word | Bangla meaning |
|---|---|
| Potential energy | বিভব শক্তি |
| Conservative force | সংরক্ষণশীল বল |
| Reference level | প্রসঙ্গ তল / নির্দেশ তল |
| Height | উচ্চতা |
| Stored energy | সঞ্চিত শক্তি |

### Explanation

**Potential energy** is energy stored due to position or configuration. Near Earth's surface, gravitational potential energy relative to a chosen reference level is

$$E_p = mgh$$

Only **changes** in potential energy matter; the zero level is our choice (ground, table top, etc.). Work done by gravity equals the negative of the change in potential energy: $W_g = -\Delta E_p$.

A stretched or compressed spring stores elastic potential energy $E_p = \tfrac12 kx^2$.

A **conservative force** (gravity, spring force, electrostatic force) does work that depends only on start and end points, not on the path; work around a closed loop is zero. **Non-conservative forces** such as friction depend on path and convert mechanical energy into heat.

| Force | Conservative? | Path dependence |
|---|---|---|
| Gravity | Yes | No |
| Spring force | Yes | No |
| Friction | No | Yes |
| Air resistance | No | Yes |

**Bangla Tips:** বিভব শক্তির শূন্য তল নিজে বেছে নাও, কিন্তু পুরো অঙ্কে একই তল ব্যবহার করো।

### Formula Box
> $E_p = mgh$  |  Elastic: $E_p=\tfrac12 kx^2$  |  $W_g=-\Delta E_p$

### Worked Examples
1. Find the gravitational potential energy of a $3.0\ \text{kg}$ book $5.0\ \text{m}$ above the ground (ground = zero).
   **Solution:** $E_p = 3.0 \times 9.8 \times 5.0 = 147\ \text{J}$. ✔
2. A spring ($k=100\ \text{N m}^{-1}$) is compressed $0.20\ \text{m}$. Stored energy?
   **Solution:** $E_p=\tfrac12(100)(0.04)=2.0\ \text{J}$. ✔
3. *(Fictional practice)* A $2.0\ \text{kg}$ stone is lowered from $4.0\ \text{m}$ to $1.0\ \text{m}$. Find $\Delta E_p$ and work done by gravity.
   **Solution:** $\Delta E_p = mg(1.0-4.0)=2.0\times9.8\times(-3.0)=-58.8\ \text{J}$; $W_g=+58.8\ \text{J}$. ✔ Signs opposite, as expected.

### Diagram (svg-spec)
```svg-spec
Canvas 640x360. Dashed horizontal line at bottom labelled "reference level (E_p = 0)". Box on a shelf above, vertical double arrow labelled "h", label "E_p = mgh". Second small panel: compressed spring against wall labelled "½kx²". No human figures or faces.
```

### Safe Practical Task
Place a light book on a low shelf and then on the table. Compare heights and discuss which position has more potential energy. Never climb on furniture or lift heavy loads overhead; ask an adult for anything high or heavy.

### ⚠ Common Mistakes
- Changing the reference level in the middle of a problem.
- Writing $E_p = mgh$ with $h$ as distance travelled along a slope instead of vertical height.
- Calling friction conservative.

### Try Yourself
A $10\ \text{kg}$ mass is $2.0\ \text{m}$ above the reference level. $E_p$?
**Answer:** $E_p=10\times9.8\times2.0=196\ \text{J}$.

---

## Lesson 5.5: Conservation of Mechanical Energy

### Objective
To apply conservation of mechanical energy where only conservative forces do work.

### Key Words
| Word | Bangla meaning |
|---|---|
| Conservation | সংরক্ষণ |
| Mechanical energy | যান্ত্রিক শক্তি |
| Free fall | মুক্ত পতন |
| Pendulum | দোলক |
| Dissipated | অপচয়িত / ছড়িয়ে পড়া |

### Explanation

Total mechanical energy is $E = E_k + E_p$. If only conservative forces do work (no friction or air resistance), mechanical energy stays constant:

$$E_{k1}+E_{p1} = E_{k2}+E_{p2}$$

For a body falling from rest through height $h$: $mgh = \tfrac12 mv^2$, so $v=\sqrt{2gh}$ — independent of mass. In real life, friction and air resistance convert some mechanical energy into heat and sound, so total energy is still conserved, but mechanical energy decreases.

| System | Energy conversion |
|---|---|
| Falling stone | $E_p \rightarrow E_k$ |
| Stone thrown upward | $E_k \rightarrow E_p$ |
| Pendulum swing | $E_p \rightleftharpoons E_k$ repeatedly |
| Roller coaster (ideal) | $E_p \rightleftharpoons E_k$, total constant |

**Bangla Tips:** ঘর্ষণ থাকলে যান্ত্রিক শক্তি কমে, কিন্তু মোট শক্তি কখনো হারায় না — তাপ/শব্দে রূপ নেয়।

### Formula Box
> $E_k+E_p=\text{constant}$ (no friction)  |  Fall from rest: $v=\sqrt{2gh}$

### Worked Examples
1. A ball falls from rest from $5.0\ \text{m}$. Find its speed just before hitting the ground (ignore air resistance).
   **Solution:** $v=\sqrt{2\times9.8\times5.0}=\sqrt{98}\approx9.9\ \text{m s}^{-1}$. ✔
2. *(Fictional practice)* A $0.50\ \text{kg}$ pendulum bob is released from rest $0.20\ \text{m}$ above its lowest point. Find its maximum speed.
   **Solution:** $v=\sqrt{2(9.8)(0.20)}=\sqrt{3.92}\approx1.98\ \text{m s}^{-1}$. Mass cancels. ✔
3. A $2.0\ \text{kg}$ object slides from rest down a smooth slope of height $3.0\ \text{m}$. Find $E_k$ at the bottom.
   **Solution:** $E_k = mgh = 2.0\times9.8\times3.0 = 58.8\ \text{J}$. ✔

### Diagram (svg-spec)
```svg-spec
Canvas 640x360. Pendulum: pivot at top, string to bob at left raised position labelled "E_p max, E_k = 0", dashed arc to bottom position labelled "E_k max, E_p = 0 (reference)", and right raised position. Energy bar chart beside. No human figures or faces.
```

### Safe Practical Task
Make a simple pendulum with string and a small light bob (e.g., an eraser). Swing it gently in a clear space, away from faces and fragile items. Observe speed being greatest at the bottom. Do not use heavy or sharp bobs.

### ⚠ Common Mistakes
- Applying conservation of mechanical energy when friction does significant work, without accounting for it.
- Using slope length instead of vertical height.
- Forgetting initial kinetic energy when the body is not starting from rest.

### Try Yourself
From what height must a body fall from rest to reach $14\ \text{m s}^{-1}$? ($g=9.8$)
**Answer:** $h=v^2/(2g)=196/19.6=10\ \text{m}$.

---

## Lesson 5.6: Power and Efficiency

### Objective
To define power, relate it to force and velocity, and calculate efficiency.

### Key Words
| Word | Bangla meaning |
|---|---|
| Power | ক্ষমতা |
| Watt | ওয়াট |
| Efficiency | দক্ষতা |
| Instantaneous | তাৎক্ষণিক |
| Horsepower | অশ্বক্ষমতা |

### Explanation

**Power** is the rate of doing work or transferring energy:

$$P_{\text{avg}}=\frac{W}{t}=\frac{\Delta E}{t}, \qquad P = \vec F\cdot\vec v = Fv\cos\theta$$

The SI unit is the watt: $1\ \text{W}=1\ \text{J s}^{-1}$. Also $1\ \text{hp}\approx746\ \text{W}$ and $1\ \text{kWh}=3.6\times10^6\ \text{J}$ (a unit of energy, not power).

No real machine converts all input energy into useful output. **Efficiency**:

$$\eta = \frac{\text{useful output energy (or power)}}{\text{input energy (or power)}}\times100\%$$

| Quantity | Symbol | Unit | Meaning |
|---|---|---|---|
| Work / Energy | $W$, $E$ | J | Amount transferred |
| Power | $P$ | W | Rate of transfer |
| Efficiency | $\eta$ | % (no unit) | Useful fraction |

**Bangla Tips:** ক্ষমতা মানে কত দ্রুত কাজ হচ্ছে। একই কাজ কম সময়ে করলে ক্ষমতা বেশি। kWh শক্তির একক, ক্ষমতার নয়।

### Formula Box
> $P=W/t$  |  $P=Fv\cos\theta$  |  $\eta=\dfrac{P_{\text{out}}}{P_{\text{in}}}\times100\%$

### Worked Examples
1. A motor lifts a $10\ \text{kg}$ load $3.0\ \text{m}$ in $2.0\ \text{s}$ at constant speed. Find its useful power.
   **Solution:** $W=mgh=10\times9.8\times3.0=294\ \text{J}$; $P=294/2.0=147\ \text{W}$. ✔
2. *(Fictional practice)* A vehicle engine exerts $200\ \text{N}$ of tractive force at $5.0\ \text{m s}^{-1}$. Find power.
   **Solution:** $P=Fv=200\times5.0=1000\ \text{W}=1.0\ \text{kW}$. ✔
3. A machine takes $500\ \text{W}$ input and delivers $400\ \text{W}$ useful output. Efficiency?
   **Solution:** $\eta=(400/500)\times100\%=80\%$. The remaining $100\ \text{W}$ is wasted, mainly as heat. ✔

### Diagram (svg-spec)
```svg-spec
Canvas 640x320. Left box "Input power P_in" with wide arrow into a machine rectangle labelled "Machine", right arrow narrower labelled "Useful output P_out", downward wavy arrow labelled "Wasted (heat, sound)". No human figures or faces.
```

### Safe Practical Task
Time yourself walking (not running) up a short flight of stairs at a safe pace, holding the rail. Estimate your power using $P=mgh/t$ with your mass and stair height. Stop if you feel unwell; never race on stairs or carry heavy loads.

### ⚠ Common Mistakes
- Confusing energy (J, kWh) with power (W, kW).
- Using $P=Fv$ when force and velocity are not parallel (need $\cos\theta$).
- Reporting efficiency above 100% — impossible for a real machine.

### Try Yourself
A bulb uses $60\ \text{W}$. How much energy does it use in $10\ \text{s}$?
**Answer:** $E=Pt=60\times10=600\ \text{J}$.

---

## Chapter Summary
- Work $W=Fs\cos\theta$; sign depends on $\theta$; unit joule.
- Work by variable force = area under $F$–$x$ graph; spring work $=\tfrac12 kx^2$.
- Kinetic energy $\tfrac12 mv^2$; net work $=\Delta E_k$.
- Potential energy $mgh$ (gravitational) and $\tfrac12 kx^2$ (elastic); conservative forces are path-independent.
- Without friction, $E_k+E_p$ is constant; falling speed $v=\sqrt{2gh}$.
- Power $P=W/t=Fv\cos\theta$; efficiency $=$ useful output/input.

## Revision Checklist
- [ ] Can I decide the sign of work from the angle?
- [ ] Can I read work from an $F$–$x$ graph?
- [ ] Can I apply $W_{\text{net}}=\Delta E_k$ including friction?
- [ ] Can I choose a reference level and keep it fixed?
- [ ] Can I use energy conservation and state its condition?
- [ ] Can I distinguish power from energy and compute efficiency?

## Key Terms
Work, joule, kinetic energy, potential energy, conservative force, mechanical energy, power, watt, efficiency, spring constant.

## Exam Tips
- Draw a diagram, mark $\theta$, and write the formula before substituting numbers.
- Convert cm to m, minutes to seconds, kW to W.
- Check units at the end: work/energy in J, power in W.
- In creative questions, state the condition (e.g., "ignoring friction") explicitly.

---

## Practice Problems
*(All are original fictional practice problems. $g=9.8\ \text{m s}^{-2}$.)*
1. A $40\ \text{N}$ force moves a box $6.0\ \text{m}$ in its own direction. Find work. **Ans:** $240\ \text{J}$.
2. A force of $100\ \text{N}$ at $30^\circ$ to displacement $2.0\ \text{m}$. Find work. **Ans:** $100\times2\times\cos30^\circ\approx173\ \text{J}$.
3. Spring $k=300\ \text{N m}^{-1}$ stretched $0.10\ \text{m}$. Work? **Ans:** $1.5\ \text{J}$.
4. Kinetic energy of $5.0\ \text{kg}$ at $4.0\ \text{m s}^{-1}$? **Ans:** $40\ \text{J}$.
5. Net work to stop a $2.0\ \text{kg}$ ball moving at $6.0\ \text{m s}^{-1}$? **Ans:** $-36\ \text{J}$.
6. Potential energy of $8.0\ \text{kg}$ at height $2.5\ \text{m}$? **Ans:** $196\ \text{J}$.
7. Speed after falling $20\ \text{m}$ from rest (no air resistance)? **Ans:** $\sqrt{392}\approx19.8\ \text{m s}^{-1}$.
8. Power when $600\ \text{J}$ work is done in $3.0\ \text{s}$? **Ans:** $200\ \text{W}$.
9. Force $150\ \text{N}$, velocity $4.0\ \text{m s}^{-1}$ parallel. Power? **Ans:** $600\ \text{W}$.
10. Efficiency: input $800\ \text{W}$, useful output $600\ \text{W}$. **Ans:** $75\%$.

## MCQ (15)
Choose the correct answer. *(Fictional practice set.)*

1. SI unit of work is — (a) joule (b) watt (c) newton (d) pascal
2. Work is zero when angle between force and displacement is — (a) $0^\circ$ (b) $90^\circ$ (c) $180^\circ$ (d) $45^\circ$
3. Kinetic energy of mass $m$, speed $v$ is — (a) $mv$ (b) $mv^2$ (c) $\tfrac12 mv^2$ (d) $\tfrac12 mv$
4. Doubling speed multiplies kinetic energy by — (a) 2 (b) $\sqrt2$ (c) 8 (d) 4
5. Area under $F$–$x$ graph gives — (a) work (b) power (c) momentum (d) acceleration
6. Spring potential energy is — (a) $kx$ (b) $\tfrac12 kx^2$ (c) $kx^2$ (d) $\tfrac12 kx$
7. Which force is non-conservative? (a) gravity (b) spring force (c) friction (d) electrostatic
8. $1\ \text{kWh}$ equals — (a) $1000\ \text{J}$ (b) $3600\ \text{J}$ (c) $3.6\times10^5\ \text{J}$ (d) $3.6\times10^6\ \text{J}$
9. Net work equals — (a) $\Delta E_k$ (b) $E_p$ only (c) $mv$ (d) $P/t$
10. Power $P$ in terms of force and velocity (parallel) is — (a) $F/v$ (b) $Fv$ (c) $Fv^2$ (d) $v/F$
11. A body falls from rest height $h$; speed at ground (no friction) is — (a) $gh$ (b) $\sqrt{gh}$ (c) $\sqrt{2gh}$ (d) $2gh$
12. Efficiency of a real machine is always — (a) $>100\%$ (b) $=100\%$ (c) negative (d) $<100\%$
13. Work done by gravity when lifting a mass slowly is — (a) negative (b) positive (c) zero (d) infinite
14. Dimensional formula of power is — (a) $[ML^2T^{-2}]$ (b) $[ML^2T^{-3}]$ (c) $[MLT^{-2}]$ (d) $[ML^2T^{-1}]$
15. If $W=200\ \text{J}$ in $4\ \text{s}$, power is — (a) $800\ \text{W}$ (b) $25\ \text{W}$ (c) $50\ \text{W}$ (d) $204\ \text{W}$

### MCQ Answers with Explanation
1. **(a)** Work/energy unit is joule. 2. **(b)** $\cos90^\circ=0$. 3. **(c)** Definition $E_k=\tfrac12mv^2$. 4. **(d)** $E_k\propto v^2$. 5. **(a)** $W=\int Fdx$. 6. **(b)** Triangular area $\tfrac12kx^2$. 7. **(c)** Friction is path-dependent. 8. **(d)** $1000\times3600=3.6\times10^6\ \text{J}$. 9. **(a)** Work–energy theorem. 10. **(b)** $P=Fv\cos\theta$, $\theta=0$. 11. **(c)** From $mgh=\tfrac12mv^2$. 12. **(d)** Some energy is always wasted. 13. **(a)** Force opposite displacement. 14. **(b)** Energy/time: $[ML^2T^{-2}]/[T]$. 15. **(c)** $200/4=50\ \text{W}$.

## Short Questions (8) with Answers
1. **Why is holding a heavy bag still not work in physics?** No displacement, so $W=Fs\cos\theta=0$ for that force.
2. **Work is scalar yet can be negative — explain.** Sign shows energy gain/loss direction relative to displacement, not a spatial direction.
3. **State the work–energy theorem.** Net work equals change in kinetic energy.
4. **What is a conservative force?** Work depends only on endpoints; closed-loop work is zero (e.g., gravity).
5. **Why does mechanical energy decrease with friction?** Friction converts it to heat/sound; total energy remains conserved.
6. **Distinguish power and energy.** Energy is amount (J); power is rate (W = J/s).
7. **Why is efficiency never 100% in practice?** Friction, heat, sound and other losses always occur.
8. **Does falling speed depend on mass (no air resistance)?** No; $v=\sqrt{2gh}$, mass cancels.

## Creative Questions (3)

### Creative 1
*(Fictional practice)* Rafi pulls a crate with a force of $80\ \text{N}$ at $60^\circ$ above the horizontal. The crate moves $5.0\ \text{m}$ horizontally. Friction is $15\ \text{N}$.
a) What is the SI unit of work? **Ans:** Joule (J).
b) Why is work by the normal reaction zero? **Ans:** Normal reaction is perpendicular ($90^\circ$) to horizontal displacement, $\cos90^\circ=0$.
c) Calculate work done by Rafi's force and by friction. **Ans:** $W_F=80\times5.0\times\cos60^\circ=200\ \text{J}$; $W_f=-15\times5.0=-75\ \text{J}$.
d) If the crate (mass $10\ \text{kg}$) starts from rest, find its final speed using net work. **Ans:** $W_{\text{net}}=125\ \text{J}=\tfrac12(10)v^2\Rightarrow v^2=25\Rightarrow v=5.0\ \text{m s}^{-1}$. (Assuming no other horizontal forces.)

### Creative 2
*(Fictional practice)* A $0.40\ \text{kg}$ ball is dropped from rest from a height of $10\ \text{m}$. Ignore air resistance. $g=9.8\ \text{m s}^{-2}$.
a) Define potential energy. **Ans:** Energy stored due to position/configuration, e.g., $E_p=mgh$.
b) Why is mechanical energy conserved here? **Ans:** Only gravity (conservative) does work; no friction/air resistance assumed.
c) Calculate $E_p$ at the top (ground = zero) and speed at the ground. **Ans:** $E_p=0.40\times9.8\times10=39.2\ \text{J}$; $v=\sqrt{2gh}=\sqrt{196}=14\ \text{m s}^{-1}$.
d) In reality the measured speed is slightly less. Analyse why, with energy accounting. **Ans:** Air resistance does negative work, converting part of $E_p$ into heat/sound and kinetic energy of air; mechanical energy decreases but total energy is conserved, so $E_k$ at ground $<39.2\ \text{J}$ and $v<14\ \text{m s}^{-1}$.

### Creative 3
*(Fictional practice)* A pump lifts $100\ \text{kg}$ of water through $6.0\ \text{m}$ in $30\ \text{s}$. Its electrical input power is $300\ \text{W}$. $g=9.8\ \text{m s}^{-2}$.
a) What is power? **Ans:** Rate of doing work/transferring energy, $P=W/t$.
b) Why is $P=Fv$ useful for vehicles? **Ans:** It links required engine power directly to tractive force and speed.
c) Calculate useful output power of the pump. **Ans:** $W=mgh=100\times9.8\times6.0=5880\ \text{J}$; $P_{\text{out}}=5880/30=196\ \text{W}$.
d) Calculate efficiency and comment on the lost power. **Ans:** $\eta=(196/300)\times100\%\approx65\%$. About $104\ \text{W}$ is wasted as heat, sound, vibration and friction in pipes/motor; it is not destroyed, only not converted into useful potential energy of water.

---
*End of Chapter 5. Safety reminder: never lift heavy loads or climb to high places for practice activities; keep experiments light, low, and supervised where needed.*
