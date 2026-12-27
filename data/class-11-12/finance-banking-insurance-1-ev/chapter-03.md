# Class 11-12 Finance, Banking and Insurance First Paper (English Version) — Chapter 3: Time Value of Money

## Editorial Note — আসসালামু আলাইকুম। এই অধ্যায়টি সম্পূর্ণ মৌলিক (original) লেখা, NCTB সিলেবাসভিত্তিক অনুমোদিত লেখকের বইয়ের বিষয়ক্রম অনুসরণে তৈরি; কোনো নির্দিষ্ট লেখক, সংস্করণ বা পৃষ্ঠা নম্বর যাচাই করা হয়নি (unverified)। সব নাম, ব্যবসা ও সংখ্যা কল্পিত অনুশীলনী (fictional practice)। এখানে ব্যবহৃত সুদের হার/রিটার্নের হার সবই কল্পিত চিহ্নিত — এগুলো কোনো বাস্তব ব্যাংক বা প্রতিষ্ঠানের হার নয়। সব ধর্মের প্রতি শ্রদ্ধা রাখা হয়েছে এবং ছেলে-মেয়ে সমান মর্যাদায় উপস্থাপিত। সতর্কতা: বাস্তব বিনিয়োগে ঝুঁকি থাকে; হিসাব শেখা মানেই লাভের নিশ্চয়তা নয়, সিদ্ধান্তের আগে যাচাই ও পরামর্শ জরুরি।

## Introduction
A taka today is not the same as a taka next year. Money received today can be used, saved or invested, so it can grow; money promised in the future must wait, and waiting has a cost. This idea is the **time value of money (TVM)** — অর্থের সময়মূল্য। Almost every finance decision — saving for education, comparing bank offers, taking a loan, judging a project — depends on moving money correctly across time. In this chapter you will learn simple and compound interest, future value, present value, annuities, mixed cash flows, effective annual rate, doubling rules, loan amortisation, and the effect of inflation. All rates and amounts are fictional practice figures, not real bank rates.

## Learning Outcomes
After studying this chapter, students will be able to:
1. Explain why money has time value and distinguish simple from compound interest.
2. Calculate future value (FV) for single sums with annual and more frequent compounding.
3. Calculate present value (PV) by discounting future amounts.
4. Compute FV and PV of ordinary annuities and annuities due, and tell them apart.
5. Value mixed (uneven) cash-flow streams at a chosen date.
6. Convert a nominal rate into the effective annual rate (EAR).
7. Estimate doubling time with the Rule of 72 and Rule of 69.
8. Prepare a loan amortisation schedule and explain inflation's effect on purchasing power and real return.

## Lesson 1: Interest — Simple and Compound
**Objective:** To define interest, principal and rate, and compare simple interest with compound interest.

### Key Words
| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| Principal | মূলধন/আসল | The original amount deposited or borrowed |
| Interest | সুদ | Payment for using money over time |
| Simple interest | সরল সুদ | Interest calculated only on the original principal |
| Compound interest | চক্রবৃদ্ধি সুদ | Interest calculated on principal plus past interest |
| Rate | হার | Interest per period, usually per year (%) |

### Explanation
Interest is the price of using someone else's money, or the reward for letting someone use yours. With **simple interest**, each period's interest is based only on the original principal, so interest is equal every year. With **compound interest**, unpaid interest is added to the principal, so next period earns "interest on interest" and growth speeds up.

| Feature | Simple interest | Compound interest |
|---|---|---|
| Base each period | Original principal only | Principal + accumulated interest |
| Yearly interest | Same | Increases |
| Growth pattern | Straight line | Curved upward |
| Typical use (illustrative) | Some short-term loans | Savings, long-term deposits |

> **বাংলা টিপস:** সরল সুদে প্রতি বছর সুদ সমান; চক্রবৃদ্ধিতে সুদের ওপরও সুদ হয় — তাই সময় যত বাড়ে, পার্থক্য তত বড় হয়।

### Definition / Formula Box
- Simple interest: **I = P × r × t**; Amount **A = P(1 + rt)**, where P = principal, r = annual rate (decimal), t = years.
- Compound amount: **A = P(1 + r)ⁿ**, where n = number of compounding periods.

### Worked Examples
*(All amounts and rates are fictional practice figures.)*
1. **Simple:** P = Tk 10,000, r = 8%, t = 3 years. I = 10,000 × 0.08 × 3 = Tk 2,400. Amount = 10,000 + 2,400 = **Tk 12,400**.
2. **Compound:** Same Tk 10,000 at 8% compounded yearly for 3 years. A = 10,000 × (1.08)³ = 10,000 × 1.259712 = **Tk 12,597.12**. Extra over simple = 12,597.12 − 12,400 = Tk 197.12 (interest on interest).
3. **Compare:** Tk 5,000 at 10% for 2 years. Simple: 5,000 + 5,000×0.10×2 = Tk 6,000. Compound: 5,000 × (1.10)² = 5,000 × 1.21 = **Tk 6,050**. Difference = Tk 50.

### Diagram (svg-spec)
```svg-spec
Two rising lines from the same starting point labelled "Tk 10,000 (fictional)": a straight line "Simple interest" ending at 12,400 and a gently curving line "Compound interest" ending higher at 12,597.12; x-axis "Years 0-3", y-axis "Amount (Tk)". Symbolic chart only, no human faces.
```

### Safe Practical Task
Using fictional figures only, make a table for Tk 1,000 at a made-up 5% for 5 years under simple and compound interest. Do not use any real account or real bank rate.

### Common Mistakes
- ⚠ Using r = 8 instead of 0.08 in the formula.
- ⚠ Adding simple interest repeatedly and calling it compound.
- ⚠ Forgetting that compound interest needs the exponent n, not multiplication by n.

### Try Yourself
Tk 20,000 (fictional) at 5% simple interest for 4 years — find interest and amount. **Answer:** I = 20,000 × 0.05 × 4 = Tk 4,000; Amount = Tk 24,000.

## Lesson 2: Future Value of a Single Sum
**Objective:** To compute FV with annual, semi-annual, quarterly and monthly compounding.

### Key Words
| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| Future value (FV) | ভবিষ্যৎ মূল্য | Value of money at a future date |
| Compounding | চক্রবৃদ্ধিকরণ | Adding interest to principal each period |
| Nominal rate | নামমাত্র হার | Stated annual rate before compounding effect |
| Period rate | পর্যায়ের হার | Nominal rate ÷ periods per year |
| Maturity | মেয়াদপূর্তি | End of the deposit/loan term |

### Explanation
Future value answers: "If I put money aside today, how much will it become?" More frequent compounding means interest is added sooner, so FV rises slightly even at the same nominal rate.

| Compounding | Periods/year (m) | Period rate if nominal 12% |
|---|---|---|
| Annual | 1 | 12% |
| Semi-annual | 2 | 6% |
| Quarterly | 4 | 3% |
| Monthly | 12 | 1% |

> **বাংলা টিপস:** হারকে m দিয়ে ভাগ, আর সময়কে m দিয়ে গুণ — এই দুই বদল একসঙ্গে করতে হয়।

### Definition / Formula Box
**FV = PV(1 + r/m)^(m×t)** where r = nominal annual rate, m = compounding periods per year, t = years. For annual compounding m = 1: FV = PV(1 + r)ᵗ.

### Worked Examples
*(Fictional practice figures throughout.)*
1. **Annual:** PV = Tk 20,000, r = 6%, t = 5. FV = 20,000 × (1.06)⁵ = 20,000 × 1.3382256 = **Tk 26,764.51**.
2. **Semi-annual:** PV = Tk 10,000, nominal 8%, t = 2, m = 2. Period rate 4%, periods 4. FV = 10,000 × (1.04)⁴ = 10,000 × 1.1698586 = **Tk 11,698.59**. (Annual compounding would give 10,000 × 1.08² = Tk 11,664 — slightly less.)
3. **Quarterly:** PV = Tk 8,000, nominal 12%, t = 1, m = 4. Period rate 3%, periods 4. FV = 8,000 × (1.03)⁴ = 8,000 × 1.1255088 = **Tk 9,004.07**.

### Diagram (svg-spec)
```svg-spec
Timeline arrow from "Today: PV" to "Year 5: FV" with growing coin-stack symbols at each year, each stack taller than the last; label "interest added each period". Symbolic only, no faces.
```

### Safe Practical Task
With invented numbers, compute FV of Tk 3,000 at a fictional 10% for 3 years, annual vs semi-annual, and state which is larger and why.

### Common Mistakes
- ⚠ Dividing the rate by m but forgetting to multiply the periods by m.
- ⚠ Comparing offers by nominal rate alone when compounding frequency differs.
- ⚠ Rounding intermediate factors too early, causing large errors.

### Try Yourself
FV of Tk 15,000 at 10% compounded annually for 2 years (fictional). **Answer:** 15,000 × 1.21 = Tk 18,150.

## Lesson 3: Present Value and Discounting
**Objective:** To find today's equivalent of a future amount and use it for fair comparison.

### Key Words
| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| Present value (PV) | বর্তমান মূল্য | Today's value of a future amount |
| Discounting | বাট্টাকরণ/ছাড়করণ | Moving money backward in time |
| Discount rate | বাট্টার হার | Rate used to discount future money |
| Opportunity cost | সুযোগ ব্যয় | Value of the best alternative given up |
| Equivalent value | সমতুল্য মূল্য | Amounts at different dates with equal worth |

### Explanation
Discounting is compounding in reverse. If Tk 12,597.12 in 3 years at 8% equals Tk 10,000 today, then 10,000 is the present value. PV lets us compare options that pay at different times on one common date — today.

| Question | Tool | Direction |
|---|---|---|
| "What will it grow to?" | Compounding → FV | Forward |
| "What is it worth now?" | Discounting → PV | Backward |

> **বাংলা টিপস:** FV বের করতে গুণ, PV বের করতে ভাগ — একই (1+r)ⁿ দিয়ে। হার বা সময় বাড়লে PV কমে।

### Definition / Formula Box
**PV = FV ÷ (1 + r)ⁿ**. With m compounding periods per year: PV = FV ÷ (1 + r/m)^(m×t).

### Worked Examples
*(Fictional practice figures.)*
1. FV = Tk 15,000 in 5 years, r = 7%. PV = 15,000 ÷ (1.07)⁵ = 15,000 ÷ 1.4025517 = **Tk 10,694.79**.
2. FV = Tk 100,000 in 10 years, r = 10%. PV = 100,000 ÷ (1.10)¹⁰ = 100,000 ÷ 2.5937425 = **Tk 38,554.33**. Long waits shrink today's value greatly.
3. **Choice:** Option A: Tk 11,000 today. Option B: Tk 12,597.12 after 3 years at 8% (fictional). PV of B = 12,597.12 ÷ 1.259712 = Tk 10,000. Since 11,000 > 10,000, **A is better** in today's terms (ignoring risk).

### Diagram (svg-spec)
```svg-spec
Timeline with a large coin symbol at "Year 5: Tk 15,000" and a smaller coin at "Today: Tk 10,694.79", arrow pointing left labelled "discount at 7% (fictional)". Symbolic only, no faces.
```

### Safe Practical Task
Invent two fictional offers paying at different dates; discount both to today at a made-up rate and write which you would choose and why. No real money involved.

### Common Mistakes
- ⚠ Subtracting simple interest instead of dividing by (1+r)ⁿ.
- ⚠ Comparing a future amount directly with a present amount without discounting.
- ⚠ Using a discount rate that does not match the period (e.g., annual rate for months).

### Try Yourself
PV of Tk 12,100 due in 2 years at 10% (fictional). **Answer:** 12,100 ÷ 1.21 = Tk 10,000.

## Lesson 4: Annuities — Ordinary and Due
**Objective:** To value equal periodic payments (annuities) and distinguish ordinary annuity from annuity due.

### Key Words
| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| Annuity | বার্ষিক/নিয়মিত কিস্তি | Equal payments at equal intervals |
| Ordinary annuity | সাধারণ অ্যানুইটি | Payments at the end of each period |
| Annuity due | অগ্রিম অ্যানুইটি | Payments at the beginning of each period |
| Instalment | কিস্তি | One periodic payment |
| Payment (PMT) | পরিশোধের পরিমাণ | Fixed amount paid each period |

### Explanation
Rent, loan instalments and regular savings are annuities. Timing matters: in an **ordinary annuity** each payment comes at period-end; in an **annuity due** at period-beginning, so every payment earns one extra period of interest. Hence annuity due = ordinary annuity × (1 + r).

| Feature | Ordinary annuity | Annuity due |
|---|---|---|
| Payment timing | End of period | Beginning of period |
| First payment | After 1 period | Immediately |
| Example type | Loan instalment | Rent paid in advance |
| Value | Base | Base × (1 + r), always higher |

> **বাংলা টিপস:** "Due" মানে আগেই দেওয়া — তাই প্রতিটি কিস্তি এক পর্যায় বেশি সুদ পায়, মূল্যও বেশি।

### Definition / Formula Box
- FV (ordinary) = **PMT × [((1+r)ⁿ − 1) ÷ r]**
- PV (ordinary) = **PMT × [(1 − (1+r)^−n) ÷ r]**
- Annuity due value = ordinary value × **(1 + r)**

### Worked Examples
*(Fictional practice figures.)*
1. **FV ordinary:** Save Tk 2,000 at each year-end for 5 years at 8%. Factor = ((1.08)⁵ − 1)/0.08 = (1.4693281 − 1)/0.08 = 5.866601. FV = 2,000 × 5.866601 = **Tk 11,733.20**. (Total saved 10,000; interest 1,733.20.)
2. **FV due:** Same payments at each year-beginning. FV = 11,733.20 × 1.08 = **Tk 12,671.86**.
3. **PV ordinary:** Receive Tk 3,000 at each year-end for 4 years, discount 10%. Factor = (1 − 1.10^−4)/0.10 = (1 − 0.6830135)/0.10 = 3.169865. PV = 3,000 × 3.169865 = **Tk 9,509.60** (rounded).

### Diagram (svg-spec)
```svg-spec
Two timelines 0-5: upper with payment ticks at ends of years 1-5 labelled "Ordinary annuity"; lower with ticks at beginnings 0-4 labelled "Annuity due"; equal coin symbols at each tick. Symbolic only, no faces.
```

### Safe Practical Task
Draw both timelines for 4 fictional payments of Tk 500 and mark which payment earns interest longest in each case.

### Common Mistakes
- ⚠ Treating rent-in-advance as an ordinary annuity.
- ⚠ Using n = number of years when payments are monthly (n must count payments).
- ⚠ Mixing FV and PV annuity formulas.

### Try Yourself
FV of Tk 1,000 at each year-end for 3 years at 10% (fictional). **Answer:** Factor = (1.331 − 1)/0.10 = 3.31; FV = Tk 3,310.

## Lesson 5: Mixed Cash Flows, Effective Annual Rate and Doubling Rules
**Objective:** To value uneven cash flows, compute EAR, and estimate doubling time.

### Key Words
| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| Mixed cash flow | মিশ্র নগদ প্রবাহ | Uneven amounts at different dates |
| Effective annual rate (EAR) | কার্যকর বার্ষিক হার | True yearly rate after compounding |
| Nominal rate | নামমাত্র হার | Stated rate before compounding effect |
| Doubling time | দ্বিগুণ হওয়ার সময় | Time for money to become twice |
| Cash-flow timeline | নগদ প্রবাহের সময়রেখা | Diagram of amounts by date |

### Explanation
Real life rarely pays equal amounts. For a **mixed stream**, value each cash flow separately to the chosen date, then add. To compare deposit offers fairly, convert each nominal rate to **EAR** — the actual growth in one year. The **Rule of 72** (doubling years ≈ 72 ÷ rate%) and the more precise **Rule of 69** (≈ 69 ÷ rate% + 0.35) give quick estimates.

| Nominal 12% compounded | EAR (fictional illustration) |
|---|---|
| Annually | 12.00% |
| Semi-annually | (1.06)² − 1 = 12.36% |
| Monthly | (1.01)¹² − 1 = 12.68% |

> **বাংলা টিপস:** অফার তুলনা করতে নামমাত্র হার নয়, EAR দেখো; আর মিশ্র প্রবাহে প্রতিটি টাকাকে আলাদা করে একই তারিখে আনো।

### Definition / Formula Box
- Value of mixed stream = sum of each cash flow compounded/discounted to the target date.
- **EAR = (1 + r/m)^m − 1**
- Doubling time ≈ **72 ÷ rate%**; refined ≈ **69 ÷ rate% + 0.35**.

### Worked Examples
*(Fictional practice figures.)*
1. **PV of mixed stream:** Receive Tk 1,000 (yr 1), Tk 2,000 (yr 2), Tk 3,000 (yr 3); r = 10%. PV = 1,000/1.10 + 2,000/1.21 + 3,000/1.331 = 909.09 + 1,652.89 + 2,253.94 = **Tk 4,815.93** (rounded).
2. **FV of same stream at year 3:** 1,000×1.21 + 2,000×1.10 + 3,000 = 1,210 + 2,200 + 3,000 = **Tk 6,410**. Check: 4,815.93 × 1.331 ≈ 6,410 ✓.
3. **EAR & doubling:** Nominal 12% monthly → EAR = (1.01)¹² − 1 = **12.68%**. At 8% growth, doubling ≈ 72/8 = **9 years** (Rule of 69: 69/8 + 0.35 = 8.97 years).

### Diagram (svg-spec)
```svg-spec
Timeline years 0-3 with unequal bars labelled 1,000 / 2,000 / 3,000 (fictional) and arrows converging to "PV today 4,815.93"; side box "EAR converts nominal to true yearly rate". Symbolic only, no faces.
```

### Safe Practical Task
Invent a 3-year mixed stream, value it today and at year 3 at a fictional rate, and verify FV = PV × (1+r)³.

### Common Mistakes
- ⚠ Adding cash flows from different dates without moving them to one date.
- ⚠ Comparing nominal rates with different compounding as if equal.
- ⚠ Treating Rule of 72 as exact for every rate (it is an approximation).

### Try Yourself
EAR of nominal 10% compounded semi-annually (fictional). **Answer:** (1.05)² − 1 = 10.25%.

## Lesson 6: Loan Amortisation, Inflation and Purchasing Power
**Objective:** To split loan instalments into interest and principal, and adjust returns for inflation.

### Key Words
| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| Amortisation | কিস্তিতে পরিশোধের হিসাব | Repaying a loan in equal instalments |
| Outstanding balance | বকেয়া স্থিতি | Loan amount still unpaid |
| Inflation | মূল্যস্ফীতি | General rise in prices over time |
| Purchasing power | ক্রয়ক্ষমতা | What money can actually buy |
| Real rate | প্রকৃত হার | Return after removing inflation |

### Explanation
In an amortising loan each equal instalment first pays interest on the outstanding balance; the rest reduces principal. Early instalments are interest-heavy; later ones principal-heavy. Separately, inflation erodes purchasing power: even if money grows nominally, what it buys may grow less. The **real rate** shows true growth.

| Instalment part | Early years | Later years |
|---|---|---|
| Interest part | Large | Small |
| Principal part | Small | Large |
| Total instalment | Equal | Equal |

> **বাংলা টিপস:** নামমাত্র লাভ থেকে মূল্যস্ফীতি বাদ দিলেই আসল লাভের ধারণা মেলে; ঋণের প্রথম কিস্তিতে সুদের ভাগ বেশি থাকে।

### Definition / Formula Box
- Instalment: **PMT = P × r ÷ [1 − (1+r)^−n]**
- Interest part = opening balance × r; Principal part = PMT − interest; Closing balance = opening − principal part.
- Real rate (exact) = **(1 + nominal) ÷ (1 + inflation) − 1**; approximation ≈ nominal − inflation.

### Worked Examples
*(Fictional practice figures; not real loan terms.)*
1. **Instalment:** Loan Tk 100,000, 10% yearly, 5 equal annual instalments. PMT = 100,000 × 0.10 ÷ [1 − 1.10^−5] = 10,000 ÷ 0.3790787 = **Tk 26,379.75** per year.
2. **First year split:** Interest = 100,000 × 10% = Tk 10,000. Principal = 26,379.75 − 10,000 = Tk 16,379.75. Closing balance = 100,000 − 16,379.75 = **Tk 83,620.25**. (Year 2 interest = 83,620.25 × 10% = Tk 8,362.03, so principal part rises.)
3. **Inflation:** Nominal return 10%, inflation 6% (fictional). Real rate = 1.10/1.06 − 1 = **3.77%** (approx. 4%). Also, Tk 1,000 of today's purchasing power after 5 years at 6% inflation equals 1,000 ÷ 1.06⁵ = **Tk 747.26** in today's terms — money kept idle loses buying power.

### Diagram (svg-spec)
```svg-spec
Stacked bars for 5 instalments, each same height: lower segment "principal" growing year by year, upper segment "interest" shrinking; labels fictional. Symbolic only, no faces.
```

### Safe Practical Task
Build a 3-row amortisation table for a fictional Tk 30,000 loan at a made-up rate; check the final balance reaches zero. Never use a real loan document.

### Common Mistakes
- ⚠ Thinking the whole instalment reduces principal.
- ⚠ Calling nominal return the real gain while ignoring inflation.
- ⚠ Using monthly rate with annual n (periods must match).

### Try Yourself
Nominal return 9%, inflation 5% (fictional): approximate and exact real rate? **Answer:** Approx. 4%; exact = 1.09/1.05 − 1 = 3.81%.

## Summary and Revision
**সারসংক্ষেপ:** টাকার মূল্য সময়ের সঙ্গে বদলায়। Compounding টাকাকে ভবিষ্যতে নেয় (FV), discounting বর্তমানে আনে (PV)। Annuity হলো সমান কিস্তির ধারা — due হলে মূল্য (1+r) গুণ বেশি। Mixed stream-এর প্রতিটি প্রবাহ আলাদা করে এক তারিখে আনতে হয়। EAR প্রকৃত বার্ষিক হার দেখায়, Rule of 72/69 দ্বিগুণ হওয়ার সময় অনুমান করে, amortisation কিস্তিকে সুদ ও আসলে ভাগ করে, আর মূল্যস্ফীতি ক্রয়ক্ষমতা কমিয়ে প্রকৃত রিটার্ন নির্ধারণ করে।

**Revision points:**
- Simple interest: base never changes; compound: interest earns interest.
- FV and PV are inverses: PV × (1+r)ⁿ = FV.
- Annuity due = ordinary annuity × (1+r).
- EAR rises with compounding frequency at the same nominal rate.
- Early loan instalments carry more interest; real rate removes inflation.

**Key terms:** principal, compound interest, FV, PV, discounting, annuity, annuity due, mixed cash flow, EAR, amortisation, inflation, purchasing power, real rate.

**Exam tips:** Draw a timeline first; match rate period with payment period; write the formula before substituting; keep factors to at least 4 decimals; state "fictional practice rate" where relevant; check FV > PV for positive rates.

**সূত্রের ছক (Formula table):**
| Concept | Formula |
|---|---|
| Simple interest | I = Prt; A = P(1+rt) |
| Future value | FV = PV(1+r/m)^(mt) |
| Present value | PV = FV ÷ (1+r)ⁿ |
| FV ordinary annuity | PMT × [((1+r)ⁿ−1)/r] |
| PV ordinary annuity | PMT × [(1−(1+r)^−n)/r] |
| Annuity due | Ordinary value × (1+r) |
| EAR | (1+r/m)^m − 1 |
| Doubling time | ≈ 72 ÷ rate% (69 ÷ rate% + 0.35) |
| Loan instalment | P×r ÷ [1−(1+r)^−n] |
| Real rate | (1+nominal)/(1+inflation) − 1 |

## Practice Exercises
*(All figures fictional practice.)*
1. Simple interest on Tk 15,000 at 6% for 4 years. **Answer:** I = 15,000×0.06×4 = Tk 3,600; amount Tk 18,600.
2. Compound amount of Tk 15,000 at 6% for 2 years. **Answer:** 15,000×1.1236 = Tk 16,854.
3. FV of Tk 25,000 at 8% for 3 years. **Answer:** 25,000×1.259712 = Tk 31,492.80.
4. PV of Tk 20,000 due in 4 years at 10%. **Answer:** 20,000÷1.4641 = Tk 13,660.27.
5. FV of Tk 1,500 yearly (year-end) for 4 years at 10%. **Answer:** factor 4.641; FV = Tk 6,961.50.
6. PV of Tk 4,000 yearly (year-end) for 3 years at 8%. **Answer:** factor 2.5771; PV ≈ Tk 10,308.39.
7. EAR of nominal 8% compounded quarterly. **Answer:** (1.02)⁴−1 = 8.24%.
8. Doubling time at 6% by Rule of 72. **Answer:** 72÷6 = 12 years (approx.).
9. PV of Tk 500 after 1 year and Tk 500 after 2 years at 10%. **Answer:** 454.55+413.22 = Tk 867.77.
10. Annual instalment for a Tk 50,000 loan, 10%, 2 years. **Answer:** 50,000×0.10÷[1−1.10^−2] = Tk 28,809.52.

## MCQ
*(Rates/amounts fictional practice.)*
1. Compound interest means interest is calculated on— a) principal only b) principal plus past interest c) last year's interest only d) no base. **Answer: b** — Interest earns interest.
2. Simple interest formula is— a) I = Prt b) I = P(1+r)ⁿ c) I = P÷rt d) I = r÷Pt. **Answer: a** — Principal × rate × time.
3. FV of Tk 1,000 at 10% for 2 years is— a) Tk 1,100 b) Tk 1,200 c) Tk 1,210 d) Tk 1,331. **Answer: c** — 1,000×1.21.
4. Present value becomes higher when the discount rate is— a) higher b) doubled c) irrelevant d) lower. **Answer: d** — Less discounting, higher PV.
5. In an annuity due, payments occur at the— a) beginning of each period b) end of each period c) middle d) maturity only. **Answer: a** — Due = paid in advance.
6. EAR of a nominal rate compounded monthly is— a) below nominal b) above nominal c) always zero d) equal to monthly rate. **Answer: b** — Compounding adds growth.
7. By Rule of 72, money at 9% doubles in about— a) 6 years b) 7 years c) 8 years d) 9 years. **Answer: c** — 72÷9 = 8.
8. In loan amortisation, early instalments contain— a) no interest b) only principal c) equal parts always d) a larger interest part. **Answer: d** — Balance is highest at first.
9. Approximate real rate equals— a) nominal − inflation b) nominal + inflation c) inflation − nominal d) nominal × inflation. **Answer: a** — Inflation is removed.
10. A mixed cash-flow stream is valued by— a) adding raw amounts b) moving each flow to one date, then adding c) using the largest flow only d) ignoring timing. **Answer: b** — Common-date principle.
11. PV of Tk 1,210 due in 2 years at 10% is— a) Tk 1,100 b) Tk 1,089 c) Tk 1,000 d) Tk 990. **Answer: c** — 1,210÷1.21.
12. Annuity due value compared with ordinary annuity is— a) lower b) equal c) half d) higher by factor (1+r). **Answer: d** — One extra period of interest.
13. Discounting is— a) reverse of compounding b) same as compounding c) adding interest d) ignoring time. **Answer: a** — It moves money backward.
14. Inflation generally causes purchasing power of idle money to— a) rise b) fall c) stay fixed forever d) double. **Answer: b** — Prices rise, money buys less.
15. Nominal 12% compounded quarterly gives a period rate of— a) 12% b) 6% c) 3% d) 1%. **Answer: c** — 12÷4 = 3%.

## Short Questions
1. Why does money have time value? **Answer:** Money today can be used/invested and avoids waiting and inflation loss, so it is worth more than the same amount later.
2. Distinguish simple and compound interest. **Answer:** Simple is on principal only (equal each period); compound is on principal plus accumulated interest (growing).
3. What is discounting? **Answer:** Finding present value of a future amount by dividing by (1+r)ⁿ.
4. Ordinary annuity vs annuity due? **Answer:** End-of-period vs beginning-of-period payments; due is worth (1+r) times more.
5. Why use EAR? **Answer:** It shows the true yearly growth, allowing fair comparison across compounding frequencies.
6. State Rule of 72 and its limit. **Answer:** Doubling years ≈ 72÷rate%; it is an approximation, best at moderate rates.
7. How is an instalment split in amortisation? **Answer:** Interest = balance × rate; remainder reduces principal; interest share falls over time.
8. Nominal vs real rate? **Answer:** Nominal is stated growth; real removes inflation: (1+nominal)/(1+inflation)−1.

## Creative Questions
*(All names, amounts and rates are fictional practice.)*

**CQ1.** Rina and Karim (fictional students) each save Tk 2,000 a year for 5 years at a fictional 8%. Rina saves at each year-end; Karim at each year-beginning.
- ক) What is an annuity? **Answer:** Equal payments at equal time intervals.
- খ) Why does Karim end with more? **Answer:** Each of his payments earns one extra year of interest (annuity due).
- গ) Calculate Rina's accumulated amount. **Answer:** FV = 2,000×[((1.08)⁵−1)/0.08] = 2,000×5.866601 = Tk 11,733.20.
- ঘ) Calculate Karim's amount and the difference, and comment. **Answer:** 11,733.20×1.08 = Tk 12,671.86; difference Tk 938.66. Earlier saving is rewarded — timing matters as much as amount.

**CQ2.** A fictional small shop borrows Tk 100,000 at a fictional 10% yearly, repaid in 5 equal annual instalments.
- ক) What is amortisation? **Answer:** Repaying a loan through equal instalments split into interest and principal.
- খ) Why does the interest part fall each year? **Answer:** Interest is charged on the shrinking outstanding balance.
- গ) Find the annual instalment. **Answer:** PMT = 100,000×0.10÷[1−1.10^−5] = Tk 26,379.75.
- ঘ) Split the first instalment and find the balance; evaluate the burden. **Answer:** Interest Tk 10,000; principal Tk 16,379.75; balance Tk 83,620.25. Total paid = 5×26,379.75 = Tk 131,898.75, so borrowing costs Tk 31,898.75 — the shop must earn more than this cost to benefit, and repayment risk must be considered.

**CQ3.** Two fictional offers: Offer X nominal 12% compounded semi-annually; Offer Y nominal 12% compounded monthly. Inflation is a fictional 6%.
- ক) What is EAR? **Answer:** The true annual rate after compounding within the year.
- খ) Why can nominal rates mislead? **Answer:** Different compounding frequencies produce different actual growth.
- গ) Compute both EARs. **Answer:** X: (1.06)²−1 = 12.36%. Y: (1.01)¹²−1 = 12.68%. Y is higher.
- ঘ) Using Offer Y, find the real rate and judge. **Answer:** Real = 1.1268/1.06−1 ≈ 6.30%. Purchasing power grows about 6.3% yearly in this fictional case, but real decisions must also weigh risk, fees and safety — a higher rate alone is not a guarantee.
