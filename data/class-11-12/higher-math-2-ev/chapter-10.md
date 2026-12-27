# Class 11-12 Higher Mathematics Second Paper (English Version) — Chapter 10: Measures of Dispersion and Probability

## Editorial Note

আসসালামু আলাইকুম। This is an original English explanation with বাংলা সহায়তা, written for practice and understanding. It is not a copy or translation of any textbook. Every data set, game, bag, box and trial in this chapter is invented fictional practice material, not real statistics. The author, edition and page numbers of any source book are unverified here, so no such claim is made.

## Introduction

Two classes may have the same mean mark, yet one class's marks may be tightly clustered while the other's are widely spread. Measures of dispersion describe that spread. Probability then helps us reason about uncertain outcomes: drawing a card, tossing a coin, or observing a result after choosing one of several boxes. Together, dispersion and probability teach careful reading of data and uncertainty.

All learners—girls and boys equally—should handle data respectfully, avoid labelling people from small samples, and remember that a fictional practice data set proves nothing about a real group.

## Learning Outcomes

1. Calculate range and quartile deviation for suitable data.
2. Calculate mean deviation about mean and median.
3. Calculate variance and standard deviation.
4. Use coefficient of variation to compare consistency.
5. Apply addition and multiplication rules of probability.
6. Calculate conditional probability.
7. Use Bayes' theorem in simple two-cause situations.
8. Recognise binomial settings and calculate simple binomial probabilities.

## Lesson 1: Range and Quartile Deviation

**Objective:** To measure spread using extreme values and the middle half of ordered data.

### Key Words

- Dispersion — বিস্তার
- Range — পরিসর
- Quartile — চতুর্থক
- Median — মধ্যক
- Ordered data — সাজানো উপাত্ত

### Explanation

Range is quick but sensitive to one extreme value. Quartiles split ordered data into quarters. In this chapter, for ungrouped data we use positions \((n+1)/4\) for \(Q_1\) and \(3(n+1)/4\) for \(Q_3\), interpolating when needed; always follow the method required by your examination board if it specifies another convention.

| Measure | Formula | Strength | Limitation |
|---|---|---|---|
| Range | maximum \(-\) minimum | very simple | affected by outliers |
| Interquartile range | \(Q_3-Q_1\) | focuses on middle half | ignores extremes |
| Quartile deviation | \((Q_3-Q_1)/2\) | semi-interquartile range | less common in reports |

> বাংলা টিপস: চতুর্থক বের করার আগে উপাত্ত ছোট থেকে বড় সাজাও; না সাজালে অবস্থান ভুল হবে।

### Definition / Formula Box

\[
\text{Range}=x_{\max}-x_{\min},\qquad 
\text{Quartile deviation}=\frac{Q_3-Q_1}{2}.
\]

### Worked Examples

1. **Fictional practice data:** \(4,7,9,12,18\). Find range.  
   **Answer:** \(18-4=14\).
2. **Fictional practice data:** \(2,4,6,8,10,12,14\). Find quartile deviation.  
   **Answer:** \(n=7\); \(Q_1\) is 2nd value \(=4\), \(Q_3\) is 6th value \(=12\). Quartile deviation \(=(12-4)/2=4\).
3. **Fictional practice:** Grouped classes run from \(10\)–\(20\) up to \(40\)–\(50\). Estimate range from class boundaries.  
   **Answer:** \(50-10=40\) units, approximately, because exact extreme values are not known from grouped data.

### Diagram

```svg-spec
Canvas 640x360. Draw a horizontal number line from 0 to 16. Mark points at 2,4,6,8,10,12,14. Draw a box from Q1=4 to Q3=12, a line at median 8, and whiskers to 2 and 14. Label range and interquartile range. Symbolic diagram only.
```

বাংলা caption: বক্স-প্লটে মধ্যক, চতুর্থক ও পরিসরের অবস্থান।

### Safe Practical Task

Invent ten fictional study times, order them, and find range and quartile deviation. Do not collect or publish classmates' personal information.

### ⚠ Common Mistakes

- Finding quartiles from unsorted data.
- Calling \(Q_3-Q_1\) itself quartile deviation; divide by 2.
- Treating grouped-data range as exact.

### Try Yourself

Fictional data: \(3,5,7,9,11\). Find range and quartile deviation using the stated position method.  
**Answer:** Range \(=8\); \(Q_1\) position \(1.5\Rightarrow4\), \(Q_3\) position \(4.5\Rightarrow10\); quartile deviation \(=(10-4)/2=3\).

## Lesson 2: Mean Deviation

**Objective:** To calculate average absolute distance from the mean or median.

### Key Words

- Mean deviation — গড় বিচ্যুতি
- Absolute value — পরম মান
- Deviation — বিচ্যুতি
- Frequency — গণসংখ্যা
- Centre — কেন্দ্র

### Explanation

Deviations \(x_i-\bar x\) sum to zero, so signs must be removed before averaging. Mean deviation about the mean is

\[
\frac{\sum |x_i-\bar x|}{n}.
\]

About the median \(M\), replace \(\bar x\) by \(M\). With frequencies, weight each absolute deviation by its frequency.

| Centre | Formula |
|---|---|
| Mean \(\bar x\) | \(\sum f_i|x_i-\bar x|/\sum f_i\) |
| Median \(M\) | \(\sum f_i|x_i-M|/\sum f_i\) |

> বাংলা টিপস: পরম মান না নিলে ধনাত্মক ও ঋণাত্মক বিচ্যুতি কেটে গিয়ে শূন্য হয়ে যাবে।

### Definition / Formula Box

\[
\text{Mean deviation about }A=\frac{\sum f_i|x_i-A|}{\sum f_i},
\]
where \(A\) is usually the mean or median.

### Worked Examples

1. **Fictional practice data:** \(2,4,6,8\). Find mean deviation about mean.  
   **Answer:** Mean \(=5\); absolute deviations \(3,1,1,3\); mean deviation \(=8/4=2\).
2. **Fictional practice data:** \(1,3,4,9\). Find mean deviation about median.  
   **Answer:** Median \(=(3+4)/2=3.5\); absolute deviations \(2.5,0.5,0.5,5.5\); sum \(=9\); mean deviation \(=9/4=2.25\).
3. **Fictional practice frequency data:** value 10 with frequency 2, value 20 with frequency 3. Find mean deviation about mean.  
   **Answer:** Mean \(=(20+60)/5=16\); weighted absolute deviations \(=2(6)+3(4)=24\); mean deviation \(=24/5=4.8\).

### Diagram

```svg-spec
Canvas 640x360. Draw number line with points 2,4,6,8 and a vertical marker at mean 5. Draw double-headed arrows from each point to 5 labelled 3,1,1,3. Symbolic only.
```

বাংলা caption: গড় থেকে প্রতিটি মানের পরম দূরত্বের গড়ই গড় বিচ্যুতি।

### Safe Practical Task

Create a fictional frequency table for number of books read in a month. Calculate mean deviation and write one sentence interpreting it. Label the table fictional.

### ⚠ Common Mistakes

- Averaging signed deviations.
- Forgetting frequencies in weighted data.
- Reporting mean deviation without the unit of the data.

### Try Yourself

Fictional data \(5,7,9\): find mean deviation about mean.  
**Answer:** Mean \(=7\); deviations \(2,0,2\); mean deviation \(=4/3\approx1.33\).

## Lesson 3: Variance and Standard Deviation

**Objective:** To calculate variance and standard deviation and explain their units and meaning.

### Key Words

- Variance — ভেদাঙ্ক
- Standard deviation — পরিমিত ব্যবধান
- Squared deviation — বিচ্যুতির বর্গ
- Population — সমগ্রক
- Sample — নমুনা

### Explanation

Variance averages squared deviations from the mean. Squaring emphasises large deviations and removes signs. Standard deviation is the square root of variance, returning to the original unit.

For a complete population of \(N\) values:

\[
\sigma^2=\frac{\sum (x_i-\mu)^2}{N},\qquad \sigma=\sqrt{\sigma^2}.
\]

For a sample used to estimate population variance, many courses use denominator \(n-1\). Read the question carefully: HSC-style descriptive problems often treat the given set as the complete data set unless sample variance is explicitly requested.

| Measure | Unit | Interpretation |
|---|---|---|
| Variance | square of data unit | average squared spread |
| Standard deviation | same as data | typical distance scale from mean |

> বাংলা টিপস: variance-এর একক বর্গ হয়; বর্গমূল নিলে standard deviation মূল এককে ফিরে আসে।

### Definition / Formula Box

\[
\sigma^2=\frac{\sum x_i^2}{N}-\bar x^2,\qquad \sigma=\sqrt{\sigma^2}.
\]

### Worked Examples

1. **Fictional practice data:** \(2,4,6\). Find population variance and standard deviation.  
   **Answer:** Mean \(=4\); squared deviations \(4,0,4\); variance \(=8/3\approx2.67\); SD \(=\sqrt{8/3}\approx1.63\).
2. **Fictional practice data:** \(5,5,5\). Find variance and SD.  
   **Answer:** All deviations are zero, so variance \(=0\), SD \(=0\).
3. **Fictional practice data:** \(0,10\). Find population variance and SD.  
   **Answer:** Mean \(=5\); squared deviations \(25,25\); variance \(=25\); SD \(=5\).

### Diagram

```svg-spec
Canvas 640x360. Draw two dot plots on parallel number lines: top cluster tightly around mean 10, bottom spread widely around mean 10. Label small SD and large SD. Symbolic dots only.
```

বাংলা caption: একই গড় থাকলেও ছড়ানো বেশি হলে পরিমিত ব্যবধান বড় হয়।

### Safe Practical Task

Invent two fictional sets of five quiz scores with the same mean but different spreads. Calculate SD for each and state which is more consistent.

### ⚠ Common Mistakes

- Forgetting the square root for standard deviation.
- Using sample denominator when the question asks for the given complete set, or vice versa.
- Thinking a larger mean automatically means larger SD.

### Try Yourself

Fictional data \(1,3,5,7\): find population variance.  
**Answer:** Mean \(=4\); squared deviations \(9,1,1,9\); variance \(=20/4=5\).

## Lesson 4: Coefficient of Variation and Consistency

**Objective:** To compare relative spread when means or units differ.

### Key Words

- Coefficient of variation — ভেদাঙ্কের সহগ / আপেক্ষিক বিস্তার
- Consistency — ধারাবাহিকতা
- Relative spread — আপেক্ষিক ছড়ানো
- Percentage — শতকরা
- Comparison — তুলনা

### Explanation

Standard deviation alone may mislead when means differ greatly. Coefficient of variation expresses SD as a percentage of the mean:

\[
CV=\frac{\sigma}{\bar x}\times100\%.
\]

For positive means, smaller CV generally indicates greater consistency. CV is unit-free, so it can compare measurements in different units, provided the mean is meaningful and not near zero.

| Case | Mean | SD | CV | Interpretation |
|---|---:|---:|---:|---|
| A | 50 | 5 | 10% | more consistent |
| B | 40 | 6 | 15% | less consistent |

> বাংলা টিপস: শুধু SD নয়, গড়ের তুলনায় SD কত বড়—CV সেটাই দেখায়।

### Definition / Formula Box

\[
CV=\frac{\text{standard deviation}}{\text{mean}}\times100\%.
\]

### Worked Examples

1. **Fictional practice:** Mean 50, SD 5. Find CV.  
   **Answer:** \(5/50\times100\%=10\%\).
2. **Fictional practice:** A: mean 50, SD 5. B: mean 40, SD 6. Which is more consistent?  
   **Answer:** \(CV_A=10\%\), \(CV_B=15\%\); A is more consistent.
3. **Fictional practice:** Mean 80, SD 4. Find CV.  
   **Answer:** \(4/80\times100\%=5\%\).

### Diagram

```svg-spec
Canvas 640x360. Draw two horizontal bars labelled A CV 10 percent and B CV 15 percent, with axis 0 to 20 percent. Add note smaller CV means more consistent. Symbolic bar chart only.
```

বাংলা caption: CV ছোট হলে আপেক্ষিক ছড়ানো কম এবং ধারাবাহিকতা বেশি।

### Safe Practical Task

Invent fictional mean and SD values for two machines or two study routines. Compute CV and justify a choice. Do not present invented values as real measurements.

### ⚠ Common Mistakes

- Comparing SDs directly when means differ greatly.
- Using CV when mean is zero or negative without caution.
- Forgetting to multiply by \(100\%\) when percentage form is requested.

### Try Yourself

Mean 25, SD 5. Find CV.  
**Answer:** \(20\%\).

## Lesson 5: Probability Rules, Conditional Probability and Bayes' Idea

**Objective:** To apply addition, multiplication and conditional probability, and understand Bayes' theorem as updating a probability after evidence.

### Key Words

- Probability — সম্ভাবনা
- Event — ঘটনা
- Independent — স্বাধীন
- Conditional probability — শর্তাধীন সম্ভাবনা
- Evidence — প্রমাণ / পর্যবেক্ষণ

### Explanation

For events \(A\) and \(B\):

\[
P(A\cup B)=P(A)+P(B)-P(A\cap B),
\]
\[
P(A\mid B)=\frac{P(A\cap B)}{P(B)}\quad (P(B)>0).
\]

If independent, \(P(A\cap B)=P(A)P(B)\). Bayes' theorem reverses a conditional probability:

\[
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}.
\]

| Idea | Question it answers |
|---|---|
| \(P(A\cup B)\) | A or B or both |
| \(P(A\cap B)\) | both A and B |
| \(P(A\mid B)\) | A, given B has occurred |
| Bayes | cause probability after seeing evidence |

> বাংলা টিপস: “given” থাকলে নমুনা ক্ষেত্র ছোট হয়ে যায়; হরে সেই শর্তের সম্ভাবনা বসে।

### Definition / Formula Box

\[
P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B\mid A)P(A)+P(B\mid A')P(A')}.
\]

### Worked Examples

1. **Fictional practice:** Independent events have \(P(A)=0.6\), \(P(B)=0.5\). Find \(P(A\cap B)\) and \(P(A\cup B)\).  
   **Answer:** Intersection \(=0.6(0.5)=0.3\); union \(=0.6+0.5-0.3=0.8\).
2. **Fictional practice:** A bag has 3 red and 2 blue counters. One red is drawn and not replaced. Find probability the second is red given the first was red.  
   **Answer:** Remaining red \(=2\), total \(=4\), probability \(=2/4=1/2\).
3. **Fictional practice Bayes:** Two boxes are equally likely to be chosen. Box 1 gives red with probability \(3/4\); Box 2 gives red with probability \(1/4\). A red counter is observed. Find probability Box 1 was chosen.  
   **Answer:** \(\frac{(1/2)(3/4)}{(1/2)(3/4)+(1/2)(1/4)}=\frac{3/8}{4/8}=3/4\).

### Diagram

```svg-spec
Canvas 640x360. Draw a tree diagram: first branch Box 1 probability 1/2 and Box 2 probability 1/2; from Box 1 branches Red 3/4 and Not red 1/4; from Box 2 branches Red 1/4 and Not red 3/4. Highlight the two red paths. Symbolic only.
```

বাংলা caption: বৃক্ষচিত্রে লাল পাওয়ার দুটি পথ তুলনা করে Bayes-এর ধারণা বোঝা যায়।

### Safe Practical Task

Design a fictional two-box probability question on paper and solve it with a tree diagram. Do not use gambling or money in the activity.

### ⚠ Common Mistakes

- Adding probabilities for “or” without subtracting overlap.
- Assuming independence when drawing without replacement.
- Reversing \(P(A\mid B)\) and \(P(B\mid A)\) without Bayes' theorem.

### Try Yourself

\(P(A)=0.4\), \(P(B)=0.3\), \(P(A\cap B)=0.1\). Find \(P(A\cup B)\) and \(P(A\mid B)\).  
**Answer:** Union \(=0.6\); conditional \(=0.1/0.3=1/3\).

## Lesson 6: Binomial Distribution, Whole-Book Revision and HSC Strategy

**Objective:** To recognise binomial trials, calculate simple probabilities, and revise all ten chapters with an examination strategy.

### Key Words

- Binomial distribution — দ্বিপদ বিন্যাস
- Trial — প্রচেষ্টা / পরীক্ষা
- Success — সাফল্য
- Revision — পুনরাবৃত্তি অনুশীলন
- Strategy — কৌশল

### Explanation

A binomial setting has a fixed number \(n\) of independent trials, each with two outcomes and the same success probability \(p\). If \(X\) counts successes,

\[
P(X=r)=\binom nr p^r(1-p)^{n-r},\qquad E(X)=np,\qquad \operatorname{Var}(X)=np(1-p).
\]

“Success” is just the outcome being counted; it need not be desirable.

#### Whole-book revision map: Higher Mathematics Second Paper

| Chapter | Core revision focus | One self-check |
|---|---|---|
| 1. Real Numbers and Inequalities | intervals, absolute value, inequality solving | Can I write solution sets in interval form? |
| 2. Linear Programming | feasible region, objective function, corner points | Did I test every corner point? |
| 3. Complex Numbers | modulus, argument, roots, locus ideas | Can I convert between forms accurately? |
| 4. Polynomials and Polynomial Equations | roots, coefficients, remainder/factor ideas | Can I relate roots and coefficients? |
| 5. Binomial Expansions | general term, coefficient, validity where relevant | Can I find a specified term quickly? |
| 6. Conics | parabola, ellipse, hyperbola: focus, vertex, eccentricity | Can I identify the conic from its equation? |
| 7. Inverse Trigonometric Functions and Trigonometric Equations | principal values, identities, general solutions | Did I respect domains and ranges? |
| 8. Statics | resultant, equilibrium, moments, friction ideas | Did I draw a clear force diagram? |
| 9. Motion of a Particle in a Plane | components, projectile, relative velocity, Newton's laws | Did I state direction and \(g\)? |
| 10. Measures of Dispersion and Probability | spread, CV, conditional probability, Bayes, binomial | Did I label fictional data and check denominators? |

#### HSC preparation strategy

1. **Formula notebook:** one page per chapter, written from memory, then corrected.
2. **Timed mixed practice:** short questions first for accuracy, then creative questions with full steps.
3. **Error log:** record the exact mistake—sign, domain, denominator, unit, or misread condition—and redo a similar question after two days.
4. **Chapter rotation:** revisit weak chapters in short daily sessions rather than only reading solutions.
5. **Exam conduct:** read all parts, choose questions deliberately, show method, keep exact values, and reserve final minutes for checking units, ranges and probability values between 0 and 1.

> বাংলা টিপস: শুধু সমাধান পড়লে হবে না; সময় ধরে নিজে লিখে ভুলের খাতায় কারণ লিখতে হবে।

### Definition / Formula Box

\[
P(X=r)=\binom nr p^r q^{\,n-r},\quad q=1-p,\quad E(X)=np,\quad \operatorname{Var}(X)=npq.
\]

### Worked Examples

1. **Fictional practice:** \(n=4\), \(p=1/2\). Find \(P(X=2)\).  
   **Answer:** \(\binom42(1/2)^2(1/2)^2=6/16=3/8\).
2. **Fictional practice:** \(n=10\), \(p=0.3\). Find mean and variance.  
   **Answer:** Mean \(=10(0.3)=3\); variance \(=10(0.3)(0.7)=2.1\).
3. **Fictional practice:** \(n=3\), \(p=0.2\). Find \(P(X\ge1)\).  
   **Answer:** \(1-P(X=0)=1-(0.8)^3=1-0.512=0.488\).

### Diagram

```svg-spec
Canvas 640x360. Draw bar chart for binomial n=4 p=0.5 with bars at r=0,1,2,3,4 heights proportional to 1,4,6,4,1 over 16. Label axes r and P(X=r). Symbolic chart only.
```

বাংলা caption: \(n=4,p=\tfrac12\) হলে দ্বিপদ সম্ভাবনার স্তম্ভচিত্র প্রতিসম হয়।

### Safe Practical Task

Make a one-page revision timetable covering all ten chapters over two weeks, with rest time included. Tick off only work you have written yourself under time, not pages merely read.

### ⚠ Common Mistakes

- Using binomial formula when trials are not independent or \(p\) changes.
- Forgetting \(\binom nr\).
- Revising only favourite chapters and leaving weak chapters untouched.

### Try Yourself

\(n=5\), \(p=0.4\). Find \(E(X)\) and \(\operatorname{Var}(X)\).  
**Answer:** Mean \(=2\); variance \(=5(0.4)(0.6)=1.2\).

## Summary

Range and quartile deviation summarise spread from order statistics. Mean deviation averages absolute distances. Variance and standard deviation use squared distances, with SD in original units. Coefficient of variation compares relative consistency. Probability rules handle union, intersection and conditions; Bayes' theorem updates cause probabilities after evidence. Binomial distribution models repeated independent two-outcome trials.

## Revision

- Practise ordering data before quartiles.
- Build a table of \(x_i\), deviation, absolute deviation and squared deviation.
- Compare consistency with CV, not SD alone, when means differ.
- Draw tree diagrams for conditional and Bayes questions.
- Check every probability lies between 0 and 1.
- Rotate through all ten chapters using the revision map in Lesson 6.

## Key Terms

Range, quartile deviation, mean deviation, variance, standard deviation, coefficient of variation, independent events, conditional probability, Bayes' theorem, binomial distribution.

## Exam Tips

- State whether variance is population or sample if the question makes that distinction.
- Keep fractions exact in probability answers where possible.
- For Bayes questions, define events clearly before substituting.
- In binomial questions, identify \(n,p,q,r\) first.
- Interpret consistency in words; a number alone may not earn the final mark.

## Practice

All data and trials are fictional practice material.

1. Data \(6,9,15,20\): find range. **Answer:** \(14\).
2. Data \(1,2,3,4,5,6,7\): find quartile deviation. **Answer:** \(Q_1=2,Q_3=6\), so \(2\).
3. Data \(4,6,8\): mean deviation about mean. **Answer:** Mean \(6\); \((2+0+2)/3=4/3\).
4. Data \(3,3,7,7\): population variance. **Answer:** Mean \(5\); squared deviations \(4,4,4,4\); variance \(4\).
5. Mean 60, SD 9: find CV. **Answer:** \(15\%\).
6. \(P(A)=0.5,P(B)=0.4,P(A\cap B)=0.2\): find \(P(A\cup B)\). **Answer:** \(0.7\).
7. \(P(A\cap B)=0.12,P(B)=0.3\): find \(P(A\mid B)\). **Answer:** \(0.4\).
8. Bag with 4 green, 6 yellow counters: probability green. **Answer:** \(4/10=2/5\).
9. Binomial \(n=6,p=1/2\): find \(P(X=3)\). **Answer:** \(\binom63/64=20/64=5/16\).
10. Binomial \(n=8,p=0.25\): find mean. **Answer:** \(2\).

## MCQ

1. Range of fictional data \(5,9,14,20\) is: (a) 15 (b) 14 (c) 25 (d) 9. **Answer: (a).** \(20-5=15\).
2. Quartile deviation equals: (a) \(Q_3-Q_1\) (b) \((Q_3-Q_1)/2\) (c) \(Q_3+Q_1\) (d) median/2. **Answer: (b).** It is semi-interquartile range.
3. Mean deviation uses: (a) signed deviations (b) squared deviations only (c) absolute deviations (d) maximum only. **Answer: (c).** Absolute values prevent cancellation.
4. If all values are equal, standard deviation is: (a) 1 (b) mean (c) range (d) 0. **Answer: (d).** There is no spread.
5. Variance of fictional data \(0,10\) as a complete set is: (a) 25 (b) 5 (c) 10 (d) 50. **Answer: (a).** Mean 5; average squared deviation 25.
6. Standard deviation is: (a) variance squared (b) square root of variance (c) mean deviation always (d) range/2 always. **Answer: (b).** SD returns to original units.
7. Mean 40, SD 4 gives CV: (a) 1% (b) 4% (c) 10% (d) 40%. **Answer: (c).** \(4/40\times100\%=10\%\).
8. Smaller CV generally means: (a) larger mean (b) no data (c) negative spread (d) greater consistency. **Answer: (d).** Relative spread is smaller.
9. \(P(A\cup B)\) equals: (a) \(P(A)+P(B)-P(A\cap B)\) (b) \(P(A)P(B)\) always (c) \(P(A)-P(B)\) (d) \(1-P(A)\). **Answer: (a).** Subtract overlap once.
10. Independent events satisfy: (a) \(P(A\cap B)=0\) (b) \(P(A\cap B)=P(A)P(B)\) (c) \(P(A\mid B)=0\) (d) \(P(A)+P(B)=1\). **Answer: (b).** This is the independence condition.
11. If \(P(A\cap B)=0.2\) and \(P(B)=0.5\), \(P(A\mid B)\) is: (a) 0.1 (b) 0.7 (c) 0.4 (d) 2.5. **Answer: (c).** \(0.2/0.5=0.4\).
12. Bayes' theorem is used to: (a) sort data (b) find range (c) square deviations (d) update probability after evidence. **Answer: (d).** It reverses conditioning using prior probabilities.
13. A binomial trial must have: (a) two outcomes with constant \(p\) (b) changing \(p\) (c) unlimited trials (d) three outcomes. **Answer: (a).** Fixed \(n\), independence and constant \(p\) are also required.
14. For binomial \(n=10,p=0.3\), mean is: (a) 0.3 (b) 3 (c) 7 (d) 10. **Answer: (b).** \(np=3\).
15. For \(n=4,p=1/2\), \(P(X=2)\) is: (a) \(1/16\) (b) \(1/4\) (c) \(3/8\) (d) \(1/2\). **Answer: (c).** \(\binom42/16=6/16=3/8\).

## Short Questions

1. Why is range sensitive to outliers? **Answer:** It uses only maximum and minimum.
2. Define quartile deviation. **Answer:** \((Q_3-Q_1)/2\).
3. Why are absolute values used in mean deviation? **Answer:** Signed deviations from the mean cancel to zero.
4. State the unit of variance. **Answer:** Square of the data unit.
5. When is CV useful? **Answer:** Comparing relative spread when means or units differ.
6. State \(P(A\mid B)\). **Answer:** \(P(A\cap B)/P(B)\), for \(P(B)>0\).
7. What does Bayes' theorem update? **Answer:** Probability of a cause/hypothesis after observing evidence.
8. State binomial mean and variance. **Answer:** \(np\) and \(np(1-p)\).

## Creative Questions

### Creative Question 1

Fictional practice marks of seven learners are \(4,6,8,10,12,14,16\).

ক. Find the mean and median.  
খ. Find range and quartile deviation.  
গ. Find mean deviation about the mean.  
ঘ. Find population variance and standard deviation, and comment on spread.

**Answer:**  
ক. Mean \(=70/7=10\); median \(=10\).  
খ. Range \(=12\); \(Q_1=6\), \(Q_3=14\); quartile deviation \(=(14-6)/2=4\).  
গ. Absolute deviations: \(6,4,2,0,2,4,6\), sum \(24\); mean deviation \(=24/7\approx3.43\).  
ঘ. Squared deviations sum \(=36+16+4+0+4+16+36=112\); variance \(=112/7=16\); SD \(=4\). The marks are symmetrically spread around 10 with typical deviation scale 4 marks.

### Creative Question 2

Two fictional routines have summary values: Routine A mean 50, SD 5; Routine B mean 80, SD 10.

ক. Find CV of A.  
খ. Find CV of B.  
গ. Which routine is more consistent?  
ঘ. Explain why comparing SD alone could mislead here.

**Answer:**  
ক. \(CV_A=5/50\times100\%=10\%\).  
খ. \(CV_B=10/80\times100\%=12.5\%\).  
গ. A is more consistent because its CV is smaller.  
ঘ. B has larger SD, but also a much larger mean; CV measures spread relative to mean, giving a fairer comparison.

### Creative Question 3

A fictional experiment chooses Box 1 or Box 2 with equal probability. Box 1 contains 3 red and 1 blue counter; Box 2 contains 1 red and 3 blue counters. One counter is drawn.

ক. Find \(P(\text{red}\mid\text{Box 1})\) and \(P(\text{red}\mid\text{Box 2})\).  
খ. Find overall \(P(\text{red})\).  
গ. Given red is drawn, find \(P(\text{Box 1}\mid\text{red})\).  
ঘ. Interpret the result in words.

**Answer:**  
ক. \(3/4\) and \(1/4\).  
খ. \(P(\text{red})=\frac12\cdot\frac34+\frac12\cdot\frac14=\frac12\).  
গ. By Bayes, \(P(\text{Box 1}\mid\text{red})=\frac{(1/2)(3/4)}{1/2}=3/4\).  
ঘ. After seeing red, Box 1 is three times as likely as Box 2, because red is much more probable from Box 1.
