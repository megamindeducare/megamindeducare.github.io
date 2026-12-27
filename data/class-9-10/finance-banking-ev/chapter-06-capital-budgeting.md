# Chapter 6: Capital Budgeting

**Class 9–10 Finance and Banking (English Version, Business Studies)**

## Editorial Note

আসসালামু আলাইকুম। Welcome to this chapter. All rates, amounts, returns and project figures in this chapter are **fictional practice numbers** created only for learning calculation methods; they are not real market rates, statistics, or promises of profit. This chapter is **not financial advice** — do not make real investment, borrowing, or business decisions from these examples alone; real decisions need verified information and, where needed, a qualified professional. We respect people of all religions and beliefs, and girls and boys are equal learners who can both excel in finance. Examples use neutral names and situations so every student can see themselves in the subject.

## Introduction
Businesses must choose where to commit large sums for many years: a new machine, a delivery vehicle, or a bigger shop. Capital budgeting is the set of methods for judging such long-term projects. This chapter covers relevant cash flows, payback period, accounting rate of return, net present value, internal rate of return, and profitability index. All project figures are fictional practice numbers; real projects need verified costs, taxes, and professional judgement.

## Learning Outcomes
After studying this chapter, students will be able to:

1. Explain the purpose of capital budgeting.
2. Identify relevant incremental cash flows.
3. Calculate payback period for even and uneven flows.
4. Calculate accounting rate of return.
5. Calculate net present value and apply its decision rule.
6. Explain and estimate internal rate of return.
7. Calculate profitability index under limited capital.
8. Compare methods and state their limitations.

## Lesson 1: What Capital Budgeting Decides

**Objective:** Identify relevant cash flows for a long-term project.

### Key Words

- **Capital budgeting** — মূলধন বাজেটিং
- **Cash flow** — নগদ প্রবাহ
- **Initial outlay** — প্রাথমিক বিনিয়োগ
- **Incremental** — অতিরিক্ত / প্রান্তিক
- **Salvage value** — ভগ্নাবশেষ মূল্য

### Detailed Explanation
Capital budgeting evaluates long-term investments whose benefits arrive over several years. Decisions use **cash flows**, not accounting profit, because cash pays bills. Only **incremental** flows count: cash that changes if the project is accepted. Money already spent and unrecoverable (a sunk cost) is ignored. Depreciation is not itself a cash flow, though it may affect tax in real appraisals. At the end, salvage value and recovered working capital are inflows.

| Item (fictional) | Cash flow? | Treatment |
|---|---|---|
| Machine purchase | Yes | Initial outflow |
| Yearly operating receipts minus payments | Yes | Annual inflow |
| Depreciation charge | No (non-cash) | Exclude directly |
| Past feasibility study already paid | Sunk | Exclude |

**বাংলা টিপস:** প্রকল্প নিলে যে নগদ টাকা বদলাবে, শুধু সেটাই ধরো। পুরনো খরচ (sunk cost) ধরবে না।

> **Formula Box**
>

> Net cash flow in a year = cash inflows − cash outflows in that year
> Project cash-flow line: −Initial outlay, then yearly net inflows, plus salvage at the end.

### Worked Examples *(fictional practice numbers)*

**Example 1: Simple project line**

Fictional machine costs Tk 100,000 and returns net cash Tk 40,000 a year for 3 years. Cash flows: −100,000; +40,000; +40,000; +40,000. Undiscounted net = Tk 20,000.

**Answer:** Total inflows Tk 120,000; undiscounted surplus Tk 20,000 (time value not yet considered).

**Example 2: Adding back depreciation**

Fictional accounting profit Tk 20,000 includes a Tk 10,000 depreciation charge. Operating cash flow ≈ 20,000 + 10,000 = Tk 30,000 (ignoring tax for practice).

**Answer:** Cash flow about Tk 30,000.

**Example 3: Salvage value**

A fictional asset costing Tk 80,000 is sold for Tk 10,000 at the end of year 4. The Tk 10,000 is an inflow in year 4, added to that year's operating flow.

**Answer:** Salvage adds Tk 10,000 inflow in the final year.

### Visual

```svg-spec
Symbolic timeline with a large downward arrow at time 0 for initial outlay and smaller upward arrows in years 1 to 3, plus a small salvage arrow. No human faces. Alt text: project cash-flow timeline.
```

### Safe Practical Task
For a fictional school canteen fridge, list two cash outflows, two inflows, and one sunk cost to exclude.

### Common Mistakes

- Using accounting profit instead of cash flow.
- Including sunk costs in the decision.
- Forgetting salvage value or working-capital recovery.

### Try Yourself
Profit Tk 15,000 after Tk 5,000 depreciation (fictional, ignore tax): estimate operating cash flow.

**Answer:** 15,000 + 5,000 = Tk 20,000.

## Lesson 2: Payback Period

**Objective:** Calculate how long a project takes to recover its initial outlay.

### Key Words

- **Payback period** — বিনিয়োগ ফেরতের সময়কাল
- **Cumulative cash flow** — ক্রমযোজিত নগদ প্রবাহ
- **Cut-off period** — সর্বোচ্চ গ্রহণযোগ্য মেয়াদ
- **Liquidity** — তারল্য
- **Even cash flows** — সমান নগদ প্রবাহ

### Detailed Explanation
The payback period is the time needed for cumulative net cash inflows to equal the initial outlay. It is simple and focuses on liquidity and risk: money recovered sooner is exposed for less time. Its weaknesses are serious, though — it ignores cash flows after payback and, in its basic form, ignores the time value of money. A discounted payback version discounts flows first.

| Year | Fictional inflow | Cumulative |
|---|---|---|
| 1 | Tk 50,000 | Tk 50,000 |
| 2 | Tk 50,000 | Tk 100,000 |
| 3 | Tk 40,000 | Tk 140,000 |

With an outlay of Tk 120,000, payback falls in year 3.

**বাংলা টিপস:** Payback মানে আসল টাকা ফেরত আসতে কত সময় লাগে। এর পরের আয় এই পদ্ধতিতে ধরা হয় না।

> **Formula Box**
>

> Even flows: Payback = initial outlay ÷ annual net cash inflow
> Uneven flows: full years before recovery + (amount still needed ÷ next year's inflow)

### Worked Examples *(fictional practice numbers)*

**Example 1: Even flows**

Outlay Tk 100,000; inflow Tk 40,000 yearly. Payback = 100,000 ÷ 40,000 = 2.5 years.

**Answer:** Payback 2.5 years.

**Example 2: Exact recovery**

Outlay Tk 90,000; inflow Tk 30,000 yearly. Payback = 90,000 ÷ 30,000 = 3 years.

**Answer:** Payback exactly 3 years.

**Example 3: Uneven flows**

Outlay Tk 120,000; inflows 50,000, 50,000, 40,000. After 2 years Tk 100,000 recovered; need Tk 20,000 more from year 3: 20,000 ÷ 40,000 = 0.5. Payback = 2.5 years.

**Answer:** Payback 2.5 years.

### Visual

```svg-spec
Symbolic cumulative step graph rising and crossing a horizontal dashed line labelled initial outlay, with the crossing marked payback. No human faces. Alt text: cumulative cash flow reaching the outlay.
```

### Safe Practical Task
Calculate payback for a fictional Tk 60,000 outlay returning Tk 20,000 a year (3 years), then state one weakness of the method.

### Common Mistakes

- Using profit instead of net cash inflow.
- Stopping at whole years when a fraction is needed.
- Ignoring that basic payback ignores time value and later flows.

### Try Yourself
Outlay Tk 75,000, yearly inflow Tk 25,000 (fictional): payback?

**Answer:** 75,000 ÷ 25,000 = 3 years.

## Lesson 3: Accounting Rate of Return (ARR)

**Objective:** Calculate ARR and recognise its accounting basis.

### Key Words

- **Accounting rate of return** — হিসাবরক্ষণ মুনাফার হার
- **Average profit** — গড় মুনাফা
- **Average investment** — গড় বিনিয়োগ
- **Depreciation** — অবচয়
- **Book value** — বই মূল্য

### Detailed Explanation
ARR compares average annual accounting profit with investment, expressed as a percentage. Because profit is after depreciation, ARR uses accounting figures rather than cash. It is easy to understand and links to reported performance, but it ignores the time value of money and depends on depreciation choices. Always state whether the denominator is initial or average investment, as results differ.

| Fictional item | Amount |
|---|---|
| Initial investment | Tk 100,000 |
| Salvage value | Tk 0 |
| Average investment | Tk 50,000 |
| Average annual profit | Tk 15,000 |

**বাংলা টিপস:** ARR-এ নগদ প্রবাহ নয়, অবচয়ের পরের গড় মুনাফা ব্যবহার হয়। কোন investment ধরেছ, তা লিখে দেবে।

> **Formula Box**
>

> ARR = (average annual profit ÷ average investment) × 100%
> Average investment ≈ (initial investment + salvage value) ÷ 2

### Worked Examples *(fictional practice numbers)*

**Example 1: Average investment basis**

Average profit Tk 15,000; average investment Tk 50,000. ARR = 15,000 ÷ 50,000 × 100% = 30%.

**Answer:** ARR 30%.

**Example 2: With salvage value**

Initial Tk 120,000, salvage Tk 20,000: average investment = (120,000 + 20,000) ÷ 2 = Tk 70,000. Average profit Tk 14,000: ARR = 14,000 ÷ 70,000 × 100% = 20%.

**Answer:** ARR 20%.

**Example 3: Initial investment basis**

Average profit Tk 12,000 on initial Tk 80,000: ARR = 12,000 ÷ 80,000 × 100% = 15% (state the basis clearly).

**Answer:** ARR 15% on initial investment.

### Visual

```svg-spec
Symbolic percentage gauge beside a ledger-book icon and a straight declining book-value line. No human faces. Alt text: accounting return gauge.
```

### Safe Practical Task
A fictional project has average profit Tk 9,000 and average investment Tk 45,000. Calculate ARR (20%) and name one limitation.

### Common Mistakes

- Using cash flow instead of profit after depreciation.
- Not stating initial versus average investment basis.
- Treating ARR as if it considered time value.

### Try Yourself
Average profit Tk 10,000, average investment Tk 40,000 (fictional): ARR?

**Answer:** 10,000 ÷ 40,000 × 100% = 25%.

## Lesson 4: Net Present Value (NPV)

**Objective:** Discount project cash flows and apply the NPV decision rule.

### Key Words

- **Net present value (NPV)** — নিট বর্তমান মূল্য
- **Cost of capital** — মূলধনের ব্যয়
- **Discount rate** — বাট্টার হার
- **Accept / reject rule** — গ্রহণ / বর্জন নিয়ম
- **Value creation** — মূল্য সৃষ্টি

### Detailed Explanation
NPV discounts every project cash flow to today at the cost of capital and subtracts the initial outlay. A positive NPV means the project is expected to create value above the required return; negative means it falls short; zero means it exactly meets the requirement. NPV respects time value and includes all cash flows, which is why it is the benchmark method — though its answer depends on the discount rate and forecast accuracy.

| Fictional flow | Discount factor at 10% | Present value |
|---|---|---|
| Year 1: Tk 30,000 | 0.9091 | Tk 27,272.73 |
| Year 2: Tk 30,000 | 0.8264 | Tk 24,793.39 |

**বাংলা টিপস:** NPV ধনাত্মক হলে প্রকল্প গ্রহণযোগ্য (practice নিয়মে), ঋণাত্মক হলে নয়।

> **Formula Box**
>

> NPV = PV of future net cash inflows − initial outlay
> Decision (practice rule): NPV > 0 accept; NPV < 0 reject; NPV = 0 indifferent.

### Worked Examples *(fictional practice numbers)*

**Example 1: A marginal project**

Outlay Tk 100,000; Tk 40,000 yearly for 3 years at fictional 10%. PV inflows = 40,000 × 2.486852 ≈ Tk 99,474.08. NPV ≈ 99,474.08 − 100,000 = −Tk 525.92.

**Answer:** NPV about −Tk 526: reject under the practice rule.

**Example 2: A positive NPV**

Outlay Tk 50,000; inflows Tk 30,000 in years 1 and 2 at 10%. PV = 27,272.73 + 24,793.39 = Tk 52,066.12. NPV = Tk 2,066.12.

**Answer:** NPV about Tk 2,066: accept under the practice rule.

**Example 3: A larger project**

Outlay Tk 200,000; Tk 100,000 yearly for 3 years at 10%. PV = 100,000 × 2.486852 ≈ Tk 248,685.20. NPV ≈ Tk 48,685.20.

**Answer:** NPV about Tk 48,685: accept under the practice rule.

### Visual

```svg-spec
Symbolic balance scale: discounted inflow coin icons on one side, initial outlay block on the other, with a plus badge for positive NPV. No human faces. Alt text: present value of inflows compared with outlay.
```

### Safe Practical Task
Discount a fictional single inflow of Tk 11,000 in one year at 10% (PV Tk 10,000) and compare with a Tk 9,500 outlay to find NPV (Tk 500).

### Common Mistakes

- Forgetting to subtract the initial outlay.
- Discounting the initial outlay (it is already at time 0).
- Accepting a negative-NPV project without other justified reasons.

### Try Yourself
PV of inflows Tk 65,000, outlay Tk 60,000 (fictional): NPV and decision?

**Answer:** NPV = Tk 5,000; accept under the practice rule.

## Lesson 5: Internal Rate of Return (IRR)

**Objective:** Explain IRR and estimate it by trial and interpolation.

### Key Words

- **Internal rate of return (IRR)** — অভ্যন্তরীণ মুনাফার হার
- **Trial and error** — পরীক্ষা-নিরীক্ষা পদ্ধতি
- **Interpolation** — অন্তঃক্ষেপণ
- **Hurdle rate** — ন্যূনতম গ্রহণযোগ্য হার
- **Break-even rate** — সাম্য হার

### Detailed Explanation
IRR is the discount rate at which NPV equals zero — the project's own break-even rate of return. If IRR exceeds the cost of capital (hurdle rate), the project is acceptable under the practice rule. For a single future inflow, IRR can be solved directly; for several flows, trial rates bracket the answer and interpolation estimates it. IRR is intuitive as a percentage, but it can mislead when comparing projects of very different size or with unusual cash-flow patterns.

| Trial rate (fictional project −100, +70, +70) | NPV |
|---|---|
| 10% | about +Tk 21.49 (thousand-taka units) |
| 25% | about +Tk 0.80 |
| 26% | about −Tk 0.35 |

The IRR lies between 25% and 26%.

**বাংলা টিপস:** যে হারে NPV = 0, সেটাই IRR। Hurdle rate-এর চেয়ে IRR বেশি হলে প্রকল্প ভালো (practice নিয়মে)।

> **Formula Box**
>

> IRR: the rate r where NPV = 0
> One inflow: FV = PV(1 + r)^n  →  solve for r
> Interpolation: IRR ≈ lower rate + [NPV_low ÷ (NPV_low − NPV_high)] × (higher − lower rate)

### Worked Examples *(fictional practice numbers)*

**Example 1: One year**

Outlay Tk 100,000, inflow Tk 110,000 in 1 year. 110,000 = 100,000(1+r), so r = 10%.

**Answer:** IRR 10%.

**Example 2: Two years, single inflow**

Outlay Tk 1,000, inflow Tk 1,210 in 2 years. (1+r)^2 = 1.21, so 1+r = 1.10 and r = 10%.

**Answer:** IRR 10%.

**Example 3: Interpolation**

Project (thousand taka): −100, +70, +70. NPV at 25% ≈ +0.80; at 26% ≈ −0.35. IRR ≈ 25% + [0.80 ÷ (0.80 + 0.35)] × 1% ≈ 25% + 0.70% ≈ 25.7%.

**Answer:** IRR approximately 25.7%.

### Visual

```svg-spec
Symbolic line graph of NPV falling as discount rate rises, crossing zero at a point labelled IRR. No human faces. Alt text: NPV curve crossing zero at IRR.
```

### Safe Practical Task
Find IRR for a fictional Tk 50,000 outlay returning Tk 55,000 in one year (10%) and compare with a fictional hurdle rate of 8%.

### Common Mistakes

- Confusing IRR with the discount rate chosen for NPV.
- Reporting an interpolated IRR as exact.
- Ignoring project size when comparing IRRs.

### Try Yourself
Outlay Tk 200,000, inflow Tk 220,000 in 1 year (fictional): IRR?

**Answer:** 220,000 ÷ 200,000 − 1 = 10%.

## Lesson 6: Profitability Index and Choosing Between Projects

**Objective:** Use profitability index when capital is limited and compare all methods.

### Key Words

- **Profitability index (PI)** — মুনাফা সূচক
- **Capital rationing** — মূলধন সীমাবদ্ধতা
- **Mutually exclusive** — পরস্পর বর্জনীয়
- **Ranking conflict** — ক্রম-বিরোধ
- **Sensitivity** — সংবেদনশীলতা

### Detailed Explanation
The profitability index divides the PV of inflows by the initial outlay. PI above 1 matches positive NPV. When capital is limited (capital rationing), PI helps rank projects by value created per taka invested. Methods can rank projects differently: payback favours speed, IRR favours percentage return, and NPV measures total value added. For mutually exclusive projects, NPV is generally the most reliable guide, supported by sensitivity checks asking what happens if forecasts are wrong.

| Method | Strength | Weakness |
|---|---|---|
| Payback | Simple; liquidity focus | Ignores later flows and time value |
| ARR | Uses familiar profit | Ignores time value and cash |
| NPV | All flows; time value; value added | Needs discount rate and forecasts |
| IRR | Clear percentage | Size and pattern can mislead |
| PI | Value per taka; rationing | Can favour small projects |

**বাংলা টিপস:** PI > 1 মানে NPV ধনাত্মক। টাকা সীমিত হলে প্রতি টাকায় কত মূল্য তৈরি হয়, PI তা দেখায়।

> **Formula Box**
>

> PI = PV of future net cash inflows ÷ initial outlay
> PI > 1 accept; PI < 1 reject (practice rule). NPV = (PI − 1) × initial outlay.

### Worked Examples *(fictional practice numbers)*

**Example 1: Basic PI**

PV of inflows Tk 120,000; outlay Tk 100,000. PI = 120,000 ÷ 100,000 = 1.20. NPV = Tk 20,000.

**Answer:** PI 1.20; accept under the practice rule.

**Example 2: Below one**

PV of inflows Tk 95,000; outlay Tk 100,000. PI = 0.95; NPV = −Tk 5,000.

**Answer:** PI 0.95; reject under the practice rule.

**Example 3: Ranking under rationing**

Fictional Project X: PI 1.30 on Tk 50,000 (NPV Tk 15,000). Project Y: PI 1.20 on Tk 100,000 (NPV Tk 20,000). Per taka, X ranks first; total value favours Y if capital allows.

**Answer:** PI ranks X first under tight capital; NPV total favours Y when affordable.

### Visual

```svg-spec
Symbolic podium with three project bars of different heights labelled NPV, IRR, and payback, and a magnifying glass for sensitivity checking. No human faces. Alt text: comparing project ranking methods.
```

### Safe Practical Task
For two fictional projects with PI 1.10 and 1.25, state which creates more value per taka and one question a sensitivity check would ask.

### Common Mistakes

- Choosing by PI alone when total value matters and capital is available.
- Forgetting PI and NPV give the same accept/reject signal for one project.
- Presenting forecasts as certain instead of testing sensitivity.

### Try Yourself
PV of inflows Tk 88,000, outlay Tk 80,000 (fictional): PI?

**Answer:** 88,000 ÷ 80,000 = 1.10.

## Chapter Summary
Capital budgeting judges long-term projects using incremental cash flows. Payback shows recovery speed but ignores later flows and time value; ARR uses accounting profit; NPV discounts all flows and measures value created; IRR is the break-even discount rate; PI shows value per taka and helps under capital rationing. Sound decisions combine calculation with sensitivity checks and verified real-world information.

## Revision Points

- Use incremental cash flows; exclude sunk costs and non-cash depreciation.
- Payback = outlay ÷ annual inflow for even flows.
- ARR = average profit ÷ average investment × 100%.
- NPV > 0 accept; IRR > hurdle rate accept; PI > 1 accept (practice rules).
- NPV is the benchmark for mutually exclusive projects.
- All figures are fictional practice numbers.

## Glossary

- **Capital budgeting** — মূলধন বাজেটিং
- **Cash flow** — নগদ প্রবাহ
- **Payback period** — বিনিয়োগ ফেরতের সময়কাল
- **ARR** — হিসাবরক্ষণ মুনাফার হার
- **NPV** — নিট বর্তমান মূল্য
- **IRR** — অভ্যন্তরীণ মুনাফার হার
- **Profitability index** — মুনাফা সূচক
- **Sunk cost** — অপুনরুদ্ধারযোগ্য পুরনো ব্যয়
- **Salvage value** — ভগ্নাবশেষ মূল্য
- **Cost of capital** — মূলধনের ব্যয়

## Exam Tips

- Draw the cash-flow timeline before calculating.
- Label outflows negative and inflows positive.
- State the decision rule after each calculation.
- Keep discount factors to at least four decimals.
- Mention limitations, not only the numerical answer.

## Practice Questions

1. Payback: Tk 80,000 outlay, Tk 20,000 yearly?  
   *Answer guide: 4 years.*
2. Payback: Tk 100,000; inflows 60,000 then 60,000?  
   *Answer guide: About 1.67 years.*
3. ARR: avg profit Tk 18,000, avg investment Tk 60,000?  
   *Answer guide: 30%.*
4. NPV: PV inflows Tk 112,000, outlay Tk 100,000?  
   *Answer guide: Tk 12,000.*
5. PI: PV inflows Tk 112,000, outlay Tk 100,000?  
   *Answer guide: 1.12.*
6. IRR: Tk 100,000 to Tk 121,000 in 2 years?  
   *Answer guide: 10%.*
7. Cash flow: profit Tk 25,000, depreciation Tk 7,000?  
   *Answer guide: About Tk 32,000.*
8. Average investment: initial Tk 90,000, salvage Tk 10,000?  
   *Answer guide: Tk 50,000.*
9. NPV sign if PI is 0.90?  
   *Answer guide: Negative.*
10. Which method ignores flows after recovery?  
   *Answer guide: Payback.*

## Multiple Choice Questions (MCQ)

**1. Capital budgeting mainly evaluates:**
- (a) daily expenses
- (b) long-term investment projects
- (c) staff leave
- (d) advertising slogans

**Answer: (b)** — It appraises large, long-lived commitments.

**2. Project appraisal should use:**
- (a) accounting profit only
- (b) sunk costs
- (c) incremental cash flows
- (d) depreciation as cash

**Answer: (c)** — Only cash that changes with the decision counts.

**3. A sunk cost should be:**
- (a) ignored in the decision
- (b) added to outlay
- (c) discounted twice
- (d) treated as inflow

**Answer: (a)** — Unrecoverable past spending cannot be changed.

**4. Payback for Tk 100,000 outlay and Tk 40,000 yearly inflow is:**
- (a) 2 years
- (b) 4 years
- (c) 0.4 years
- (d) 2.5 years

**Answer: (d)** — 100,000 ÷ 40,000 = 2.5 years.

**5. Basic payback ignores:**
- (a) initial outlay
- (b) early inflows
- (c) flows after payback and time value
- (d) recovery time

**Answer: (c)** — Those are its main weaknesses.

**6. ARR uses:**
- (a) cash flows
- (b) average accounting profit
- (c) discount factors
- (d) probabilities

**Answer: (b)** — ARR is based on profit after depreciation.

**7. ARR with avg profit Tk 15,000 and avg investment Tk 50,000 is:**
- (a) 30%
- (b) 15%
- (c) 50%
- (d) 3%

**Answer: (a)** — 15,000 ÷ 50,000 × 100% = 30%.

**8. Positive NPV means the project:**
- (a) exactly breaks even
- (b) must be rejected
- (c) creates value above required return
- (d) has no cash flows

**Answer: (c)** — PV of inflows exceeds the outlay.

**9. NPV when PV inflows are Tk 52,066 and outlay Tk 50,000 is about:**
- (a) −Tk 2,066
- (b) Tk 102,066
- (c) Tk 0
- (d) Tk 2,066

**Answer: (d)** — 52,066 − 50,000 = Tk 2,066.

**10. IRR is the rate at which:**
- (a) payback is shortest
- (b) NPV equals zero
- (c) profit is highest
- (d) PI equals zero

**Answer: (b)** — IRR is the break-even discount rate.

**11. IRR for Tk 100,000 growing to Tk 110,000 in one year is:**
- (a) 10%
- (b) 5%
- (c) 20%
- (d) 110%

**Answer: (a)** — 110,000 ÷ 100,000 − 1 = 10%.

**12. PI above 1 corresponds to:**
- (a) negative NPV
- (b) zero cash flow
- (c) positive NPV
- (d) payback of zero

**Answer: (c)** — PV of inflows exceeds outlay.

**13. PI with PV inflows Tk 120,000 and outlay Tk 100,000 is:**
- (a) 0.83
- (b) 1.20
- (c) 20
- (d) 120

**Answer: (b)** — 120,000 ÷ 100,000 = 1.20.

**14. Under capital rationing, PI helps rank by:**
- (a) project age
- (b) number of workers
- (c) depreciation method
- (d) value per taka invested

**Answer: (d)** — PI measures efficiency of scarce capital.

**15. For mutually exclusive projects, the benchmark method is generally:**
- (a) NPV
- (b) payback
- (c) ARR
- (d) range

**Answer: (a)** — NPV measures total value added with time value.

## Short Questions

**1. What is capital budgeting?**

The process of evaluating and selecting long-term investment projects, such as machinery or premises, whose cash flows extend over several years.

**2. Why use cash flow rather than profit?**

Cash pays obligations and reflects timing; profit includes non-cash charges such as depreciation and accrual adjustments.

**3. Define payback period and one weakness.**

The time for cumulative net cash inflows to recover the initial outlay. Basic payback ignores time value and cash flows after recovery.

**4. How is ARR calculated?**

Average annual accounting profit divided by average (or initial) investment, multiplied by 100%. The basis must be stated.

**5. State the NPV decision rule.**

Accept if NPV is positive, reject if negative, and be indifferent at zero, under the practice rule using the cost of capital as discount rate.

**6. What is IRR?**

The discount rate that makes NPV zero. If it exceeds the hurdle rate or cost of capital, the project is acceptable under the practice rule.

**7. What does profitability index show?**

PV of inflows per taka of outlay. PI above 1 matches positive NPV and helps rank projects when capital is limited.

**8. Why test sensitivity?**

Forecasts are uncertain. Sensitivity checks show how NPV changes if sales, costs, or rates differ, revealing how fragile the decision is.

## Creative Questions

### Creative Question 1

**Stimulus:** A fictional machine costs Tk 100,000 and returns net cash Tk 40,000 a year for 3 years. The practice discount rate is 10%.

**(a) What is the initial outlay?**

The cash spent at time 0 to start the project, here Tk 100,000.

**(b) Explain why depreciation is not a cash flow.**

Depreciation spreads an asset's cost in accounts but no cash leaves the business when it is charged.

**(c) Calculate payback and NPV.**

Payback = 100,000 ÷ 40,000 = 2.5 years. PV inflows = 40,000 × 2.486852 ≈ Tk 99,474; NPV ≈ −Tk 526.

**(d) Evaluate the project using both methods.**

Payback looks quick, but NPV is slightly negative at 10%, so the project fails the value test in this fictional case. NPV, which includes time value, should carry more weight.

### Creative Question 2

**Stimulus:** Two fictional projects each cost Tk 50,000. Project X returns Tk 30,000 in years 1 and 2. Project Y returns Tk 10,000 in year 1 and Tk 55,000 in year 2. Discount rate 10%.

**(a) What does mutually exclusive mean?**

Choosing one project prevents choosing the other.

**(b) Why might payback favour X?**

X recovers Tk 50,000 during year 2 sooner in cumulative terms (30,000 + 20,000 of year 2), while Y depends heavily on its large year-2 flow.

**(c) Calculate both NPVs.**

X: PV = 27,272.73 + 24,793.39 = Tk 52,066.12; NPV Tk 2,066.12. Y: PV = 9,090.91 + 45,454.55 = Tk 54,545.46; NPV Tk 4,545.46.

**(d) Which should be chosen and what caution applies?**

Y, with higher NPV, under the practice rule. Caution: Y's value depends on a large later forecast, so sensitivity checking is important before any real decision.

### Creative Question 3

**Stimulus:** A fictional firm has Tk 100,000 to invest. Project P costs Tk 50,000 with PV of inflows Tk 65,000. Project Q costs Tk 100,000 with PV of inflows Tk 120,000.

**(a) What is capital rationing?**

A limit on funds available for investment, forcing choice among projects.

**(b) Explain PI's role under rationing.**

PI shows value created per taka, helping select the most efficient use of scarce capital.

**(c) Calculate PI and NPV for both.**

P: PI = 65,000 ÷ 50,000 = 1.30; NPV Tk 15,000. Q: PI = 120,000 ÷ 100,000 = 1.20; NPV Tk 20,000.

**(d) Discuss the choice.**

Per taka, P is more efficient and leaves Tk 50,000 for other uses; Q creates more total NPV if the whole budget must go to one project. The best choice depends on other available projects — a real decision needs verified data.

