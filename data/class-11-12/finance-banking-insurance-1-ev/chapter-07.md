# Class 11-12 Finance, Banking and Insurance First Paper (English Version) — Chapter 7: Cost of Capital

## Editorial Note

আসসালামু আলাইকুম। Welcome to this chapter. This is original writing prepared for learning, based on the NCTB syllabus for Finance, Banking and Insurance First Paper and the scope of approved-author books. The specific author, edition and page numbers of any source book have not been verified here, so no page reference is claimed. All names, businesses and numbers in examples are fictional practice material created for calculation practice; they are not real companies or real market data. Any tax rate, interest rate, dividend rate or growth rate used below is an assumed, fictional practice rate, clearly marked as such — it is not a statement of the real current rate in Bangladesh or anywhere else. This chapter respects all religions and treats boys and girls, men and women, with equal dignity. **Investment risk warning:** cost of capital calculations help compare alternatives, but they do not guarantee profit. Real investment decisions carry risk of loss and should be made carefully, with verified information.

## Introduction

Every business needs money — to buy machinery, build a factory, or expand a shop. That money comes from somewhere: a bank loan, shares sold to the public, or profit kept inside the business. None of these sources is free. Lenders charge interest, shareholders expect dividends and growth, and even retained profit could have been paid out to owners. The **cost of capital** is the price a business pays, expressed as a percentage, for using these funds.

Understanding this cost matters because it becomes the minimum return a project must earn. If a project earns less than the cost of the money used to finance it, the owners become poorer even though the project shows a profit on paper. In this chapter we learn to measure the cost of each source — debt, preference shares, ordinary shares and retained earnings — and then combine them into the weighted average cost of capital (WACC).

> **বাংলা টিপস:** মূলধনের ব্যয় মানে টাকা ব্যবহারের দাম। প্রকল্পের আয় এই দামের চেয়ে বেশি না হলে মালিকের সম্পদ বাড়ে না।

## Learning Outcomes

After studying this chapter, learners will be able to:

1. Explain the meaning and importance of cost of capital.
2. Identify the main sources of long-term capital and their costs.
3. Calculate the after-tax cost of debt.
4. Calculate the cost of preference shares.
5. Calculate the cost of ordinary shares using the dividend growth (Gordon) model.
6. Explain the idea of CAPM and the cost of retained earnings.
7. Calculate the weighted average cost of capital (WACC).
8. Explain marginal cost of capital and the basic idea of capital structure.

## Lesson 1: Meaning and Importance of Cost of Capital

**Objective:** Learners will define cost of capital and explain why it is used as a minimum required rate of return.

### Key Words

| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| Cost of capital | মূলধনের ব্যয় | The percentage price paid for using funds |
| Source of finance | অর্থায়নের উৎস | Where long-term money comes from |
| Required return | প্রত্যাশিত ন্যূনতম আয় | Minimum return investors demand |
| Opportunity cost | সুযোগ ব্যয় | Value of the best alternative given up |
| Hurdle rate | ন্যূনতম গ্রহণযোগ্য হার | Cut-off rate for accepting a project |

### Explanation

Cost of capital is the rate of return a firm must earn on its investments to keep its investors satisfied. Each investor group demands compensation for time and risk. Lenders are paid first and bear less risk, so debt is usually cheaper. Ordinary shareholders are paid last and bear the most risk, so equity is usually the most expensive source.

| Source | What investors receive | Relative risk | Relative cost |
|---|---|---|---|
| Debt (loan/bond) | Fixed interest | Lowest | Lowest |
| Preference shares | Fixed dividend | Medium | Medium |
| Ordinary shares | Dividend + price growth | Highest | Highest |
| Retained earnings | Forgone dividend | Same as ordinary shares | Same as ordinary shares |

The cost of capital serves three main purposes: (1) it is the hurdle rate in capital budgeting, (2) it helps choose the cheapest financing mix, and (3) it helps judge whether the firm is creating value for owners.

> **বাংলা টিপস:** ঋণ সস্তা কারণ ঋণদাতা আগে টাকা পায়; সাধারণ শেয়ার দামি কারণ মালিক সবচেয়ে বেশি ঝুঁকি নেয়।

### Definition / Formula Box

> **Cost of capital** = the minimum percentage return a firm must earn on funds invested, equal to the weighted price paid to all providers of long-term finance.
>
> Simple rate = (Annual cost of funds ÷ Amount of funds) × 100

### Worked Examples

*All examples are fictional practice with assumed rates.*

**Example 1.** A fictional firm raises Tk 10,00,000 and pays Tk 80,000 per year to its fund providers. Cost rate = 80,000 ÷ 10,00,000 × 100 = **8%**.

**Example 2.** A fictional project needs Tk 5,00,000 and is expected to earn 12% per year, while the firm's cost of capital is 9%. Since 12% > 9%, the project earns above the hurdle rate and is acceptable in principle.

**Example 3.** Another fictional project earns 7% while the cost of capital is 9%. Since 7% < 9%, accepting it would reduce owners' wealth, so it should be rejected on this criterion.

### Diagram (svg-spec)

```svg-spec
canvas: 640x300
title: "Cost of Capital as a Hurdle"
elements:
  - bar: label "Project return 12%", height high, colour green
  - bar: label "Cost of capital 9%", height medium, colour orange, dashed line across
  - bar: label "Project return 7%", height low, colour red
  - annotation: "Above the hurdle: creates value. Below: destroys value."
note: symbolic bars only, no human faces
```

### Safe Practical Task

Using only classroom practice numbers, list three ways a small shop could raise Tk 2,00,000 and write one cost or obligation for each. Do not contact any real lender or share any personal financial information.

### Common Mistakes

- ⚠ Thinking retained earnings are free — they have an opportunity cost.
- ⚠ Comparing project profit in taka with cost in percent without converting to the same basis.
- ⚠ Assuming the cheapest source should finance everything, ignoring risk.

### Try Yourself

**Q.** A fictional firm uses Tk 8,00,000 of funds costing Tk 72,000 a year. Find the cost rate.
**Answer:** 72,000 ÷ 8,00,000 × 100 = **9%**.

## Lesson 2: Cost of Debt

**Objective:** Learners will calculate the after-tax cost of debt from loans and bonds.

### Key Words

| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| Debt | ঋণ | Borrowed money that must be repaid |
| Interest | সুদ | Price paid for borrowing |
| Tax shield | কর সুবিধা | Tax saved because interest is deductible |
| Net proceeds | নিট প্রাপ্তি | Amount actually received after issue costs |
| Coupon | কুপন সুদ | Fixed interest stated on a bond |

### Explanation

Interest on debt is usually a tax-deductible expense, so the government effectively shares part of the interest cost through lower tax. Therefore the true cost of debt is measured **after tax**. This is why debt often looks cheaper than equity.

| Item | Before tax | After tax (assumed 30% fictional tax) |
|---|---|---|
| Interest rate | 10% | 10% × (1 − 0.30) = 7% |
| Meaning | Stated price of loan | Real burden on the firm |

If a bond is issued at a discount or with flotation cost, the firm receives less than face value, so the effective cost rises: annual after-tax interest is divided by net proceeds.

> **বাংলা টিপস:** সুদ করযোগ্য আয় থেকে বাদ যায় বলে ঋণের আসল খরচ কর-পরবর্তী হিসাবেই ধরতে হয়।

### Definition / Formula Box

> **After-tax cost of debt:** Kd = Ki × (1 − T), where Ki = before-tax interest rate, T = tax rate (assumed practice rate).
>
> **With net proceeds:** Kd = [I × (1 − T)] ÷ Np, where I = annual interest, Np = net proceeds per bond.

### Worked Examples

*Fictional practice; tax rates are assumed, not real rates.*

**Example 1.** Loan interest 10%, assumed tax 30%. Kd = 10% × (1 − 0.30) = 10% × 0.70 = **7%**.

**Example 2.** Bond coupon 9%, assumed tax 25%. Kd = 9% × (1 − 0.25) = 9% × 0.75 = **6.75%**.

**Example 3.** A fictional bond pays annual interest Tk 120, net proceeds are Tk 950, assumed tax 30%. After-tax interest = 120 × 0.70 = Tk 84. Kd = 84 ÷ 950 × 100 = **8.84%** (approximately).

### Diagram (svg-spec)

```svg-spec
canvas: 640x300
title: "From Interest Rate to After-Tax Cost"
elements:
  - box: "Interest 10%"
  - arrow: label "tax shield saves 3%"
  - box: "After-tax cost 7%"
  - scale: balance comparing interest paid vs tax saved
note: symbolic boxes and arrows only, no human faces
```

### Safe Practical Task

With fictional numbers only, compute the after-tax cost for interest rates 8%, 11% and 14% at an assumed tax rate of 20%, and arrange them from cheapest to costliest.

### Common Mistakes

- ⚠ Forgetting the (1 − T) adjustment and using the stated interest rate as the cost.
- ⚠ Applying the tax adjustment to preference or ordinary dividends — dividends are not tax-deductible.
- ⚠ Dividing by face value instead of net proceeds when issue costs exist.

### Try Yourself

**Q.** Interest rate 12%, assumed tax 30%. Find Kd.
**Answer:** 12% × 0.70 = **8.4%**.

## Lesson 3: Cost of Preference Shares

**Objective:** Learners will calculate the cost of preference shares with and without flotation cost.

### Key Words

| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| Preference share | অগ্রাধিকার শেয়ার | Share with fixed dividend paid before ordinary shares |
| Fixed dividend | নির্দিষ্ট লভ্যাংশ | Dividend stated as a fixed amount or rate |
| Flotation cost | ইস্যু ব্যয় | Cost of issuing new shares |
| Face value | অভিহিত মূল্য | Nominal value printed on the share |
| Irredeemable | অপরিশোধযোগ্য | Not repayable during the firm's life |

### Explanation

Preference shareholders receive a fixed dividend before ordinary shareholders, but after lenders. Because dividends are paid from after-tax profit, there is **no tax adjustment** for preference shares. The cost is simply the fixed dividend divided by the price (or net proceeds) per share.

| Feature | Debt | Preference shares |
|---|---|---|
| Payment | Interest | Fixed dividend |
| Tax deductible | Yes | No |
| Paid before ordinary shares | Yes | Yes |
| Voting right | No | Usually no |

> **বাংলা টিপস:** অগ্রাধিকার শেয়ারের লভ্যাংশে কর ছাড় নেই, তাই (1 − T) গুণ করা যাবে না।

### Definition / Formula Box

> **Cost of preference shares:** Kp = Dp ÷ Pp, where Dp = annual preference dividend per share, Pp = price per share.
>
> **New issue:** Kp = Dp ÷ (Pp − F), where F = flotation cost per share.

### Worked Examples

*Fictional practice numbers.*

**Example 1.** Dividend Tk 10 per share, price Tk 100. Kp = 10 ÷ 100 × 100 = **10%**.

**Example 2.** Dividend Tk 12, issue price Tk 96, flotation cost Tk 4, so net proceeds = 96 − 4 = Tk 92. Kp = 12 ÷ 92 × 100 = **13.04%** (approximately).

**Example 3.** A fictional firm has preference capital of Tk 5,00,000 with an 8% dividend rate. Annual dividend = 5,00,000 × 8% = Tk 40,000. If shares trade at face value, Kp = **8%**.

### Diagram (svg-spec)

```svg-spec
canvas: 640x300
title: "Order of Payment"
elements:
  - steps: three ascending steps labelled "1 Lenders: interest", "2 Preference: fixed dividend", "3 Ordinary: remaining profit"
  - arrow: "paid first" at bottom step, "paid last" at top step
note: symbolic steps only, no human faces
```

### Safe Practical Task

Invent a fictional preference share (dividend and price of your choice) and calculate its cost twice: without flotation cost and with Tk 5 flotation cost. Note which is higher and why.

### Common Mistakes

- ⚠ Applying a tax adjustment to preference dividends.
- ⚠ Using face value when the market or issue price is different.
- ⚠ Forgetting to subtract flotation cost from the price for new issues.

### Try Yourself

**Q.** Preference dividend Tk 9, price Tk 90. Find Kp.
**Answer:** 9 ÷ 90 × 100 = **10%**.

## Lesson 4: Cost of Ordinary Shares — Dividend Growth Model

**Objective:** Learners will calculate the cost of ordinary shares using the Gordon dividend growth model.

### Key Words

| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| Ordinary share | সাধারণ শেয়ার | Ownership share with residual claim |
| Dividend growth | লভ্যাংশ বৃদ্ধি | Expected yearly rise in dividend |
| Gordon model | গর্ডন মডেল | Model linking price, dividend and growth |
| Expected dividend (D1) | প্রত্যাশিত লভ্যাংশ | Dividend expected next year |
| Market price (P0) | বাজার মূল্য | Current price of the share |

### Explanation

Ordinary shareholders expect two rewards: dividends and growth in the share price as dividends grow. The Gordon model assumes dividends grow at a constant rate forever. Rearranging the valuation formula gives the cost of equity: dividend yield plus growth rate.

| Component | Meaning | Example |
|---|---|---|
| D1 ÷ P0 | Dividend yield | 5 ÷ 50 = 10% |
| g | Growth rate | 4% |
| Ke | Total expected return | 10% + 4% = 14% |

If only the current dividend D0 is given, first grow it: D1 = D0 × (1 + g).

> **বাংলা টিপস:** সাধারণ শেয়ারের খরচ = লভ্যাংশের হার + বৃদ্ধির হার। D0 দেওয়া থাকলে আগে D1 বের করো।

### Definition / Formula Box

> **Gordon model:** Ke = (D1 ÷ P0) + g, where D1 = expected dividend next year, P0 = current market price, g = constant dividend growth rate.
>
> D1 = D0 × (1 + g)

### Worked Examples

*Fictional practice numbers.*

**Example 1.** D1 = Tk 5, P0 = Tk 50, g = 4%. Ke = 5 ÷ 50 + 0.04 = 0.10 + 0.04 = **14%**.

**Example 2.** D0 = Tk 4, g = 5%, P0 = Tk 60. D1 = 4 × 1.05 = Tk 4.20. Ke = 4.20 ÷ 60 + 0.05 = 0.07 + 0.05 = **12%**.

**Example 3.** D1 = Tk 6, P0 = Tk 75, g = 3%. Ke = 6 ÷ 75 + 0.03 = 0.08 + 0.03 = **11%**.

### Diagram (svg-spec)

```svg-spec
canvas: 640x320
title: "Dividend Growing Each Year"
elements:
  - bars: five rising bars labelled D1, D2, D3, D4, D5 with upward arrow "growth g"
  - label: "Ke = dividend yield + g"
note: symbolic rising bars only, no human faces
```

### Safe Practical Task

Using invented numbers, test how Ke changes when P0 rises from Tk 40 to Tk 80 while D1 and g stay the same. Write one sentence explaining the result.

### Common Mistakes

- ⚠ Using D0 instead of D1 in the formula.
- ⚠ Forgetting to add the growth rate g.
- ⚠ Mixing percent and decimal forms, e.g. adding 4 instead of 0.04.

### Try Yourself

**Q.** D1 = Tk 3, P0 = Tk 30, g = 6%. Find Ke.
**Answer:** 3 ÷ 30 + 0.06 = 0.10 + 0.06 = **16%**.

## Lesson 5: CAPM Idea and Cost of Retained Earnings

**Objective:** Learners will explain the CAPM idea and why retained earnings have a cost equal to the cost of ordinary shares.

### Key Words

| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| CAPM | মূলধন সম্পদ মূল্যায়ন মডেল | Model pricing risk in share returns |
| Risk-free rate | ঝুঁকিমুক্ত হার | Return on a nearly riskless investment |
| Beta | বিটা | Measure of a share's sensitivity to market movement |
| Market return | বাজার আয় | Average return of the whole market |
| Retained earnings | সংরক্ষিত মুনাফা | Profit kept in the business instead of paid out |

### Explanation

The Capital Asset Pricing Model (CAPM) says investors demand the risk-free rate plus a premium for risk. Beta measures how strongly a share moves with the market: beta above 1 means more volatile than the market, below 1 means less.

| Beta | Meaning | Required return |
|---|---|---|
| 0.8 | Less risky than market | Lower premium |
| 1.0 | Same as market | Market premium |
| 1.2 | More risky than market | Higher premium |

Retained earnings belong to ordinary shareholders. If the profit were paid as dividend, shareholders could invest it elsewhere and earn Ke. Keeping it inside the firm therefore costs the same Ke — it is not free money. (In practice, personal tax and issue costs can create small differences, ignored at this level.)

> **বাংলা টিপস:** সংরক্ষিত মুনাফা মালিকের টাকা; বাইরে খাটালে যে আয় হতো, সেটাই এর খরচ।

### Definition / Formula Box

> **CAPM:** Ke = Rf + β × (Rm − Rf), where Rf = risk-free rate, β = beta, Rm = expected market return. (Rates in examples are assumed fictional practice rates.)
>
> **Cost of retained earnings:** Kr = Ke (same as cost of ordinary shares).

### Worked Examples

*Fictional practice; all rates assumed.*

**Example 1.** Rf = 5%, β = 1.2, Rm = 12%. Ke = 5 + 1.2 × (12 − 5) = 5 + 1.2 × 7 = 5 + 8.4 = **13.4%**.

**Example 2.** Rf = 6%, β = 0.8, Rm = 14%. Ke = 6 + 0.8 × (14 − 6) = 6 + 0.8 × 8 = 6 + 6.4 = **12.4%**.

**Example 3.** Retained earnings: D1 = Tk 4.50, P0 = Tk 45, g = 5%. Kr = Ke = 4.50 ÷ 45 + 0.05 = 0.10 + 0.05 = **15%**.

### Diagram (svg-spec)

```svg-spec
canvas: 640x320
title: "CAPM: Return Rises with Beta"
elements:
  - axes: x "Beta", y "Required return"
  - line: rising line starting at "Rf" on y-axis, passing through beta 1.0
  - points: beta 0.8 lower, beta 1.2 higher
note: symbolic graph only, no human faces
```

### Safe Practical Task

With assumed practice rates Rf = 5% and Rm = 13%, calculate Ke for beta values 0.5, 1.0 and 1.5, and describe the pattern in one sentence.

### Common Mistakes

- ⚠ Treating retained earnings as cost-free.
- ⚠ Using Rm alone as the risk premium instead of (Rm − Rf).
- ⚠ Thinking a high beta means a guaranteed high return — it means higher required return for higher risk.

### Try Yourself

**Q.** Rf = 4%, β = 1.0, Rm = 11%. Find Ke by CAPM.
**Answer:** 4 + 1.0 × (11 − 4) = **11%** (equal to the market return, as expected when beta = 1).

## Lesson 6: WACC, Marginal Cost and Capital Structure

**Objective:** Learners will calculate WACC and explain marginal cost of capital and capital structure.

### Key Words

| Word | বাংলা অর্থ | Meaning |
|---|---|---|
| WACC | ভারযুক্ত গড় মূলধন ব্যয় | Weighted average cost of all sources |
| Weight | ভার / অনুপাত | Proportion of each source in total capital |
| Marginal cost | প্রান্তিক ব্যয় | Cost of the next taka of new capital |
| Capital structure | মূলধন কাঠামো | Mix of debt and equity financing |
| Financial risk | আর্থিক ঝুঁকি | Extra risk from using debt |

### Explanation

A firm rarely uses one source only. WACC weights each source's cost by its proportion in total capital. Weights should ideally reflect market values and the firm's target mix.

| Source | Weight | Cost | Contribution |
|---|---|---|---|
| Debt (after tax) | 40% | 7% | 2.80% |
| Ordinary shares | 60% | 15% | 9.00% |
| **WACC** | 100% | — | **11.80%** |

**Marginal cost of capital** is the cost of raising one more unit of funds. As a firm raises more, cheaper sources run out and investors demand more, so marginal cost usually rises in steps. **Capital structure** is the debt–equity mix: more debt lowers WACC at first (debt is cheaper) but raises financial risk, because interest must be paid even in bad years. A balanced structure keeps both cost and risk reasonable.

> **বাংলা টিপস:** WACC হলো সব উৎসের খরচের ভারযুক্ত গড়; ঋণ বাড়ালে খরচ কমে কিন্তু ঝুঁকি বাড়ে।

### Definition / Formula Box

> **WACC** = (Wd × Kd) + (Wp × Kp) + (We × Ke), where W = weight of each source, K = its cost. Weights must sum to 1 (100%).

### Worked Examples

*Fictional practice numbers.*

**Example 1.** Debt 40% at after-tax 7%, equity 60% at 15%. WACC = 0.40 × 7 + 0.60 × 15 = 2.8 + 9.0 = **11.8%**.

**Example 2.** Debt 30% at 6.3%, preference 20% at 10%, equity 50% at 14%. WACC = 0.30 × 6.3 + 0.20 × 10 + 0.50 × 14 = 1.89 + 2.00 + 7.00 = **10.89%**.

**Example 3.** A fictional firm raises Tk 20,00,000: Tk 8,00,000 debt (40%) and Tk 12,00,000 equity (60%). Using Example 1 costs, WACC is again **11.8%**, so a new project must earn more than 11.8% to create value. If the next Tk 5,00,000 can only be raised at a marginal cost of 13%, projects financed by that new money must clear 13%, not 11.8%.

### Diagram (svg-spec)

```svg-spec
canvas: 640x320
title: "WACC as a Weighted Balance"
elements:
  - pie: slices labelled "Debt 40% cost 7%", "Equity 60% cost 15%"
  - label: "WACC = 11.8%"
  - steps: rising steps labelled "marginal cost rises as more is raised"
note: symbolic pie and steps only, no human faces
```

### Safe Practical Task

Invent a fictional capital mix of three sources whose weights sum to 100%, assign practice costs, and calculate WACC. Check that your weights really sum to 100%.

### Common Mistakes

- ⚠ Weights that do not sum to 100%.
- ⚠ Using before-tax cost of debt inside WACC.
- ⚠ Using historical average cost for a new project when marginal cost has risen.

### Try Yourself

**Q.** Debt 50% at 6% after tax, equity 50% at 16%. Find WACC.
**Answer:** 0.50 × 6 + 0.50 × 16 = 3 + 8 = **11%**.

## Summary and Revision

- Cost of capital is the minimum return needed to satisfy fund providers; it is the hurdle rate for projects.
- Debt cost is measured after tax; preference and ordinary dividends get no tax adjustment.
- Ordinary share cost can be estimated by the Gordon model or CAPM.
- Retained earnings cost the same as ordinary shares.
- WACC combines all sources by weight; marginal cost applies to new funds.

| Formula | Expression |
|---|---|
| After-tax cost of debt | Kd = Ki × (1 − T) |
| Cost of debt (net proceeds) | Kd = I(1 − T) ÷ Np |
| Cost of preference shares | Kp = Dp ÷ Pp |
| Cost of ordinary shares (Gordon) | Ke = (D1 ÷ P0) + g |
| Cost of ordinary shares (CAPM) | Ke = Rf + β(Rm − Rf) |
| Cost of retained earnings | Kr = Ke |
| WACC | WdKd + WpKp + WeKe |

## Practice Exercises

*Fictional practice; tax and interest rates are assumed.*

1. Interest 11%, assumed tax 30%. Find Kd. **Answer:** 11 × 0.70 = **7.7%**.
2. Interest 8%, assumed tax 25%. Find Kd. **Answer:** 8 × 0.75 = **6%**.
3. Preference dividend Tk 7.50, price Tk 75. Find Kp. **Answer:** 7.50 ÷ 75 = **10%**.
4. Preference dividend Tk 11, price Tk 100, flotation Tk 2. Find Kp. **Answer:** 11 ÷ 98 = **11.22%** approx.
5. D1 = Tk 4, P0 = Tk 40, g = 5%. Find Ke. **Answer:** 0.10 + 0.05 = **15%**.
6. D0 = Tk 5, g = 4%, P0 = Tk 65. Find Ke. **Answer:** D1 = 5.20; 5.20 ÷ 65 = 0.08; + 0.04 = **12%**.
7. CAPM: Rf = 5%, β = 1.5, Rm = 13%. Find Ke. **Answer:** 5 + 1.5 × 8 = **17%**.
8. CAPM: Rf = 6%, β = 0.6, Rm = 11%. Find Ke. **Answer:** 6 + 0.6 × 5 = **9%**.
9. WACC: debt 25% at 6%, equity 75% at 14%. **Answer:** 1.5 + 10.5 = **12%**.
10. WACC: debt 40% at 7%, preference 10% at 10%, equity 50% at 15%. **Answer:** 2.8 + 1.0 + 7.5 = **11.3%**.

## MCQ

*Choose the correct answer. Practice rates are assumed and fictional.*

**1.** Cost of capital is best described as:
a) total profit of the firm  b) minimum return required by fund providers  c) price of one share  d) yearly tax paid
**Answer: b** — It is the hurdle return investors demand for supplying funds.

**2.** Which source is usually the cheapest?
a) Debt  b) Ordinary shares  c) Retained earnings  d) Preference shares
**Answer: a** — Lenders are paid first and interest is tax-deductible.

**3.** Interest 10%, assumed tax 30%. After-tax cost of debt is:
a) 10%  b) 3%  c) 7%  d) 13%
**Answer: c** — 10% × (1 − 0.30) = 7%.

**4.** No tax adjustment is made for:
a) bank loan interest  b) bond interest  c) overdraft interest  d) preference dividend
**Answer: d** — Dividends are paid from after-tax profit and are not deductible.

**5.** Preference dividend Tk 8, price Tk 80. Kp equals:
a) 10%  b) 8%  c) 6.4%  d) 12%
**Answer: a** — 8 ÷ 80 = 10%.

**6.** In the Gordon model, Ke equals:
a) D0 ÷ P0  b) (D1 ÷ P0) + g  c) g − (D1 ÷ P0)  d) D1 × g
**Answer: b** — Dividend yield plus constant growth rate.

**7.** D0 = Tk 4, g = 5%. D1 equals:
a) Tk 4.00  b) Tk 4.50  c) Tk 4.20  d) Tk 3.80
**Answer: c** — 4 × 1.05 = 4.20.

**8.** In CAPM, beta measures:
a) dividend size  b) tax rate  c) face value  d) sensitivity to market movement
**Answer: d** — Beta shows how strongly a share moves with the market.

**9.** Rf = 5%, β = 1.2, Rm = 10%. Ke by CAPM is:
a) 11%  b) 10%  c) 12%  d) 6%
**Answer: a** — 5 + 1.2 × (10 − 5) = 5 + 6 = 11%.

**10.** Cost of retained earnings is generally:
a) zero  b) equal to cost of ordinary shares  c) equal to cost of debt  d) equal to tax rate
**Answer: b** — Shareholders give up dividends they could invest at Ke.

**11.** WACC weights should ideally be based on:
a) number of investors  b) face values only  c) market-value proportions of capital  d) last year's profit
**Answer: c** — Market proportions reflect the true financing mix.

**12.** Debt 40% at 7% after tax, equity 60% at 12%. WACC is:
a) 9.5%  b) 19%  c) 8.2%  d) 10%
**Answer: d** — 0.4 × 7 + 0.6 × 12 = 2.8 + 7.2 = 10%.

**13.** Marginal cost of capital means:
a) cost of the next unit of new capital  b) average past cost  c) cost of selling goods  d) minimum wage cost
**Answer: a** — It prices additional funds, which may cost more than existing funds.

**14.** Capital structure refers to:
a) factory layout  b) mix of debt and equity financing  c) list of employees  d) product design
**Answer: b** — It is the proportion of debt and equity in total capital.

**15.** A project earning 8% when WACC is 11% should normally be:
a) accepted  b) expanded  c) rejected  d) financed only by debt
**Answer: c** — Return below the hurdle rate destroys owners' wealth.

## Short Questions

1. **What is cost of capital?** It is the minimum percentage return a firm must earn on invested funds to satisfy the providers of long-term finance.
2. **Why is debt cost calculated after tax?** Because interest is tax-deductible; the tax saved reduces the real burden of interest.
3. **Why is there no tax adjustment for preference shares?** Preference dividends are paid from after-tax profit, so they create no tax saving.
4. **Write the Gordon model and name its parts.** Ke = (D1 ÷ P0) + g; D1 expected dividend, P0 current price, g constant growth rate.
5. **What does beta = 1.5 mean?** The share is expected to move about 1.5 times as much as the market; it is more risky than average.
6. **Why are retained earnings not free?** They belong to shareholders, who could earn Ke by investing the dividend elsewhere; that forgone return is the cost.
7. **What is WACC?** The weighted average of the costs of all capital sources, weighted by their proportions in total capital.
8. **What is marginal cost of capital?** The cost of raising one additional unit of capital, which often rises as more funds are raised.

## Creative Questions

### Creative Question 1

A fictional company, Padma Textiles Ltd., finances itself with 40% debt at an after-tax cost of 7% and 60% ordinary shares costing 14%. It is considering a project expected to earn 13%.

ক) What is WACC? খ) Explain why debt is cheaper than equity here. গ) Calculate the WACC. ঘ) Should the project be accepted? Justify.

**Answers:** ক) WACC is the weighted average cost of all sources of capital. খ) Lenders are paid before shareholders and interest is tax-deductible, so debt bears less risk and cost. গ) WACC = 0.40 × 7 + 0.60 × 14 = 2.8 + 8.4 = **11.2%**. ঘ) Yes, in principle: the expected return 13% exceeds the hurdle rate 11.2%, so the project is expected to create value, subject to risk checking.

### Creative Question 2

A fictional firm pays a current dividend D0 of Tk 6 per share. Dividends are expected to grow at 5% yearly and the share price is Tk 84. Assumed practice tax rate is 30% and its loan interest rate is 10%.

ক) What is D1? খ) Why must D0 be grown before using the Gordon model? গ) Calculate the cost of ordinary shares. ঘ) Compare the cost of equity with the after-tax cost of debt and comment.

**Answers:** ক) D1 = 6 × 1.05 = Tk 6.30. খ) The model values next year's expected dividend, not the dividend already paid. গ) Ke = 6.30 ÷ 84 + 0.05 = 0.075 + 0.05 = **12.5%**. ঘ) After-tax debt cost = 10% × 0.70 = 7%, well below Ke of 12.5%, because shareholders bear residual risk while lenders have priority and a tax shield.

### Creative Question 3

Two fictional firms, A and B, each need Tk 10,00,000. Firm A uses 20% debt (after-tax 6%) and 80% equity (15%). Firm B uses 60% debt (after-tax 6%) and 40% equity (16%, higher because of greater financial risk).

ক) What is capital structure? খ) Explain financial risk. গ) Calculate each firm's WACC. ঘ) Which structure looks cheaper, and what caution applies?

**Answers:** ক) Capital structure is the mix of debt and equity used to finance the firm. খ) Financial risk is the extra risk to shareholders from fixed interest obligations that must be paid even when profit falls. গ) A: 0.20 × 6 + 0.80 × 15 = 1.2 + 12 = **13.2%**. B: 0.60 × 6 + 0.40 × 16 = 3.6 + 6.4 = **10%**. ঘ) B's WACC is lower, but heavy debt raises fixed obligations and bankruptcy risk; the cheapest structure on paper is not automatically the safest.
