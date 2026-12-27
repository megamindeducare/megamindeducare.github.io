# Chapter 5: Risk and Uncertainty

**Class 9–10 Finance and Banking (English Version, Business Studies)**

## Editorial Note

আসসালামু আলাইকুম। Welcome to this chapter. All rates, amounts, returns and project figures in this chapter are **fictional practice numbers** created only for learning calculation methods; they are not real market rates, statistics, or promises of profit. This chapter is **not financial advice** — do not make real investment, borrowing, or business decisions from these examples alone; real decisions need verified information and, where needed, a qualified professional. We respect people of all religions and beliefs, and girls and boys are equal learners who can both excel in finance. Examples use neutral names and situations so every student can see themselves in the subject.

## Introduction
Every financial decision looks toward an unknown future. A shop may sell more or less than expected; prices, weather, health, and demand can change. This chapter separates measurable risk from deep uncertainty, names common sources of risk, and introduces expected return, range, variance, standard deviation, and coefficient of variation. All probabilities and returns are fictional practice numbers for learning, not forecasts or financial advice.

## Learning Outcomes
After studying this chapter, students will be able to:

1. Distinguish risk from uncertainty.
2. Classify common sources and types of financial risk.
3. Calculate expected return from probabilities.
4. Measure spread using range, variance, and standard deviation.
5. Use coefficient of variation to compare relative risk.
6. Explain the risk–return trade-off.
7. Describe diversification and other risk-management responses.
8. State the limits of numerical risk measures.

## Lesson 1: Risk Versus Uncertainty

**Objective:** Distinguish measurable risk from uncertainty that cannot be reliably measured.

### Key Words

- **Risk** — ঝুঁকি
- **Uncertainty** — অনিশ্চয়তা
- **Probability** — সম্ভাবনা
- **Outcome** — সম্ভাব্য ফলাফল
- **Expected value** — প্রত্যাশিত মান

### Detailed Explanation
**Risk** describes situations where possible outcomes can be listed and probabilities can be estimated, even if imperfectly. **Uncertainty** is deeper: outcomes or probabilities cannot be reliably known, as with a completely new product or an unprecedented event. The distinction matters because formulas need probabilities; inventing precise probabilities for a truly uncertain situation creates false confidence.

| Situation | Better label | Reason |
|---|---|---|
| A fair coin toss in a maths problem | Risk | Outcomes and probabilities are known |
| Sales of a brand-new invention | Uncertainty | No reliable history exists |
| Past return pattern used in a practice exercise | Risk (estimated) | Probabilities are assumed for learning |

**বাংলা টিপস:** সম্ভাবনা মাপা গেলে risk, মাপা না গেলে uncertainty। বানানো সম্ভাবনা দিয়ে নিশ্চিত ভাব দেখানো ঠিক নয়।

> **Formula Box**
>

> Expected value = Σ (probability of each outcome × value of that outcome)
> Probabilities of all listed outcomes should add up to 1 (or 100%).

### Worked Examples *(fictional practice numbers)*

**Example 1: Coin-style practice**

A fictional game pays Tk 100 with probability 0.5 and Tk 0 with probability 0.5. Expected value = 0.5×100 + 0.5×0 = Tk 50.

**Answer:** Expected value Tk 50 (an average over many plays, not a guaranteed result).

**Example 2: Two outcomes**

A fictional project returns Tk 20,000 with probability 0.6 and Tk 5,000 with probability 0.4. Expected value = 12,000 + 2,000 = Tk 14,000.

**Answer:** Expected value Tk 14,000.

**Example 3: Checking probabilities**

Probabilities 0.3, 0.5, and 0.2 add to 1.0, so the list is complete within the practice problem.

**Answer:** The probabilities are consistent; if they added to 1.2, something would be wrong.

### Visual

```svg-spec
Symbolic fork in a road with three signposts showing question marks and percentage badges, beside a cloud icon for uncertainty. No human faces. Alt text: branching possible outcomes.
```

### Safe Practical Task
Write three everyday situations and label each risk or uncertainty, giving one reason. Use invented examples, not personal financial details.

### Common Mistakes

- Treating an expected value as a guaranteed outcome.
- Using probabilities that do not add up to 1.
- Calling every unknown a precisely measurable risk.

### Try Yourself
A fictional outcome pays Tk 200 with probability 0.25 and Tk 0 otherwise. Find its expected value.

**Answer:** 0.25 × 200 + 0.75 × 0 = Tk 50.

## Lesson 2: Sources and Types of Risk

**Objective:** Classify business, financial, market, and other common risks.

### Key Words

- **Business risk** — ব্যবসায়িক ঝুঁকি
- **Financial risk** — আর্থিক ঝুঁকি
- **Market risk** — বাজার ঝুঁকি
- **Liquidity risk** — তারল্য ঝুঁকি
- **Inflation risk** — মূল্যস্ফীতি ঝুঁকি

### Detailed Explanation
Risk has many sources. **Business risk** comes from operations — demand, costs, competition, or supply problems. **Financial risk** rises when a firm uses borrowed money that must be repaid regardless of sales. **Market risk** affects many assets together, such as broad price or interest-rate movements. **Liquidity risk** is difficulty converting an asset to cash quickly without a large loss. **Inflation risk** is loss of purchasing power. Other examples include credit risk (a borrower not paying), operational risk (errors or system failures), and legal or regulatory change.

| Example (fictional) | Main risk type |
|---|---|
| A café's ingredient prices jump | Business risk |
| Heavy loan repayments during low sales | Financial risk |
| All share prices fall in a market-wide drop | Market risk |
| A specialised machine is hard to resell | Liquidity risk |

**বাংলা টিপস:** ঝুঁকির উৎস চিনলে প্রতিকার ভাবা সহজ হয় — সব ঝুঁকির সমাধান এক নয়।

> **Formula Box**
>

> Classification guide: ask (1) What could go wrong? (2) Does it affect one firm or the whole market? (3) Is borrowed money involved? (4) Can the asset be sold quickly?

### Worked Examples *(fictional practice numbers)*

**Example 1: Classifying a loan burden**

A fictional firm must pay fixed loan instalments even when sales fall. The added danger from borrowing is financial risk.

**Answer:** Financial risk.

**Example 2: Classifying unsold stock**

A fictional shop cannot quickly sell specialised stock without a deep discount. This is liquidity risk (and also business risk from demand).

**Answer:** Mainly liquidity risk.

**Example 3: Comparing two firms**

Firm A and B have the same operations, but B uses much more borrowed money. B faces greater financial risk because repayments are fixed while income varies.

**Answer:** Firm B is financially riskier, other things equal.

### Visual

```svg-spec
Symbolic umbrella diagram with labelled raindrops: demand, costs, loans, prices, and liquidity falling toward a simple shop icon. No human faces. Alt text: different risks affecting a business.
```

### Safe Practical Task
For a fictional lemonade stall, list one example each of business, liquidity, and inflation risk.

### Common Mistakes

- Calling all risk 'market risk'.
- Forgetting that fixed repayments magnify bad years.
- Assuming a valuable asset is automatically liquid.

### Try Yourself
A borrower may fail to repay a loan. Which risk is this?

**Answer:** Credit risk (default risk).

## Lesson 3: Measuring Spread: Range, Variance, Standard Deviation

**Objective:** Measure how widely outcomes spread around their average.

### Key Words

- **Range** — পরিসর
- **Mean** — গড়
- **Variance** — ভেদাঙ্ক
- **Standard deviation** — পরিমিত ব্যবধান
- **Dispersion** — বিস্তার / ছড়িয়ে থাকা

### Detailed Explanation
Two projects can share the same average return while one swings wildly and the other stays steady. Spread measures capture that difference. The **range** is simply highest minus lowest. **Variance** averages squared distances from the mean, and **standard deviation** is its square root, returning the measure to the original units (for example, percentage points). Larger standard deviation means wider spread and, in this context, greater risk.

| Fictional returns | Mean | Range | Interpretation |
|---|---|---|---|
| 10%, 20%, 30% | 20% | 20 points | Wide spread |
| 18%, 20%, 22% | 20% | 4 points | Narrow spread |

**বাংলা টিপস:** গড় এক হলেও ছড়ানো (spread) আলাদা হতে পারে। Standard deviation যত বড়, ওঠানামা তত বেশি।

> **Formula Box**
>

> Range = highest value − lowest value
> Variance = average of (value − mean)^2
> Standard deviation = √variance

### Worked Examples *(fictional practice numbers)*

**Example 1: Range and deviation**

Fictional returns 10%, 20%, 30%: mean 20%. Range = 30 − 10 = 20 points. Variance = [(−10)^2 + 0^2 + 10^2] ÷ 3 = 200 ÷ 3 ≈ 66.67. SD = √66.67 ≈ 8.16 points.

**Answer:** Range 20 points; SD about 8.16 percentage points.

**Example 2: Same mean, different risk**

Project A fictional returns 5% and 15%: mean 10%, range 10. Project B: −10% and 30%: mean 10%, range 40.

**Answer:** Same mean, but B is far more spread out and riskier.

**Example 3: A steadier set**

Fictional returns 8%, 12%, 16%: mean 12%. Variance = [(−4)^2 + 0 + 4^2] ÷ 3 = 32 ÷ 3 ≈ 10.67. SD ≈ 3.27 points.

**Answer:** SD about 3.27 percentage points.

### Visual

```svg-spec
Symbolic dot plot on a number line: one cluster of dots tightly grouped and another spread widely, both centred at the same mean marker. No human faces. Alt text: narrow versus wide spread around a mean.
```

### Safe Practical Task
Calculate the range and mean of fictional returns 4%, 9%, and 14% (mean 9%, range 10 points).

### Common Mistakes

- Reporting variance in percentage points instead of squared units.
- Judging risk by the mean alone.
- Forgetting negative returns when finding the range.

### Try Yourself
Find the range of fictional returns −5%, 10%, and 25%.

**Answer:** 25 − (−5) = 30 percentage points.

## Lesson 4: Expected Return and Probability

**Objective:** Calculate expected return from a probability distribution.

### Key Words

- **Expected return** — প্রত্যাশিত মুনাফা / আয়
- **Probability distribution** — সম্ভাবনা বণ্টন
- **State of economy** — অর্থনীতির অবস্থা
- **Weight** — ওজন (সম্ভাবনা)
- **Scenario** — পরিস্থিতি / দৃশ্যকল্প

### Detailed Explanation
Expected return weights each possible return by its probability. It summarises the centre of a distribution, but says nothing by itself about spread: a safe 10% and a coin-flip between 30% and −10% can share an expected return near 10% while feeling very different. Always report expected return together with a risk measure.

| Fictional state | Probability | Return | Contribution |
|---|---|---|---|
| Good | 0.20 | 30% | 6.0% |
| Normal | 0.50 | 10% | 5.0% |
| Bad | 0.30 | −10% | −3.0% |
| **Expected return** | **1.00** | | **8.0%** |

**বাংলা টিপস:** প্রতিটি return-কে তার probability দিয়ে গুণ করে যোগ করলেই expected return পাওয়া যায়।

> **Formula Box**
>

> Expected return E(R) = Σ [probability × return]
> Check: probabilities must sum to 1.

### Worked Examples *(fictional practice numbers)*

**Example 1: Two states**

Fictional: 50% chance of 20%, 50% chance of 0%. E(R) = 0.5×20 + 0.5×0 = 10%.

**Answer:** Expected return 10%.

**Example 2: Three states**

From the table: 0.20×30 + 0.50×10 + 0.30×(−10) = 6 + 5 − 3 = 8%.

**Answer:** Expected return 8%.

**Example 3: A steadier case**

Fictional: 60% chance of 15%, 40% chance of 5%. E(R) = 9 + 2 = 11%.

**Answer:** Expected return 11%.

### Visual

```svg-spec
Symbolic bar chart with three bars of different heights labelled good, normal, bad, and a dashed line marking expected return. No human faces. Alt text: scenario returns and their expected value.
```

### Safe Practical Task
Invent a two-state fictional distribution whose probabilities sum to 1 and calculate its expected return; show the check.

### Common Mistakes

- Averaging returns without probability weights.
- Dropping the negative sign on a loss scenario.
- Treating expected return as a promise.

### Try Yourself
Fictional: 70% chance of 10% and 30% chance of 0%. Find E(R).

**Answer:** 0.7×10 + 0.3×0 = 7%.

## Lesson 5: Relative Risk and the Risk–Return Trade-Off

**Objective:** Compare risk per unit of return using coefficient of variation.

### Key Words

- **Coefficient of variation (CV)** — ভেদাঙ্ক সহগ / আপেক্ষিক ঝুঁকি
- **Risk–return trade-off** — ঝুঁকি–মুনাফা বিনিময়
- **Risk premium** — ঝুঁকি প্রিমিয়াম
- **Risk averse** — ঝুঁকি-বিমুখ
- **Relative risk** — আপেক্ষিক ঝুঁকি

### Detailed Explanation
Standard deviation alone can mislead when expected returns differ greatly. The coefficient of variation divides standard deviation by expected return, giving risk per unit of expected return; lower is generally preferred when comparing similar options. More broadly, investors usually demand a **risk premium** — extra expected return — for bearing extra risk. That is the risk–return trade-off: higher expected return is normally compensation for higher risk, not a free gift. A risk-averse person prefers certainty and needs more compensation to accept spread.

| Fictional project | Expected return | SD | CV |
|---|---|---|---|
| P | 20% | 8% | 0.40 |
| Q | 20% | 12% | 0.60 |

**বাংলা টিপস:** CV = SD ÷ expected return। CV কম মানে প্রতি একক মুনাফায় ঝুঁকি কম।

> **Formula Box**
>

> Coefficient of variation: CV = standard deviation ÷ expected return
> Risk premium = expected return − return on a lower-risk alternative (conceptual)

### Worked Examples *(fictional practice numbers)*

**Example 1: Project P**

CV = 8 ÷ 20 = 0.40.

**Answer:** CV 0.40.

**Example 2: Project Q**

CV = 12 ÷ 20 = 0.60. Same expected return as P but more spread.

**Answer:** CV 0.60; Q has higher relative risk.

**Example 3: Different returns**

Fictional A: mean 10%, SD 5%, CV 0.50. Fictional B: mean 30%, SD 9%, CV 0.30. Although B's SD is larger, its risk per unit of expected return is lower.

**Answer:** B has lower relative risk by CV, though its absolute swings are larger.

### Visual

```svg-spec
Symbolic upward sloping line graph labelled expected return against risk, with two dots P and Q at the same height but different risk positions. No human faces. Alt text: risk and return trade-off graph.
```

### Safe Practical Task
Calculate CV for a fictional project with expected return 25% and SD 10% (CV = 0.40) and interpret it in one sentence.

### Common Mistakes

- Comparing SD alone when expected returns differ greatly.
- Believing high expected return means low risk.
- Using CV when expected return is zero or negative without caution.

### Try Yourself
Expected return 16%, SD 4% (fictional). Find CV.

**Answer:** 4 ÷ 16 = 0.25.

## Lesson 6: Managing Risk: Diversification and Responses

**Objective:** Describe practical responses to risk and their limits.

### Key Words

- **Diversification** — বৈচিত্র্যকরণ / ঝুঁকি ছড়িয়ে দেওয়া
- **Portfolio** — বিনিয়োগ সমষ্টি
- **Insurance** — বিমা
- **Hedging** — ঝুঁকি প্রতিরোধমূলক ব্যবস্থা
- **Contingency** — আকস্মিক পরিস্থিতির প্রস্তুতি

### Detailed Explanation
Risk cannot always be removed, but it can be managed. **Diversification** spreads exposure across different activities so one failure does not destroy everything; it reduces firm-specific risk but not market-wide risk. **Insurance** transfers certain defined losses to an insurer in exchange for a premium. Other responses include keeping a contingency reserve, avoiding excessive borrowing, checking information before deciding, and sharing risk through partnerships or contracts. Each response has a cost, and none turns uncertainty into certainty.

| Response | What it does | Limit |
|---|---|---|
| Diversification | Spreads exposure | Market-wide falls still hurt |
| Insurance | Transfers defined loss | Premium cost; exclusions apply |
| Contingency reserve | Provides a buffer | Cash held back from other uses |

**বাংলা টিপস:** সব ডিম এক ঝুড়িতে নয় — ঝুঁকি ছড়িয়ে দিলে এক ধাক্কায় সব শেষ হয় না। তবে কোনো ব্যবস্থাই ঝুঁকি শূন্য করে না।

> **Formula Box**
>

> Portfolio expected return = Σ (weight of each part × its expected return)
> Weights should sum to 1.

### Worked Examples *(fictional practice numbers)*

**Example 1: Two-part portfolio**

Fictional weights 50% and 50%, expected returns 12% and 6%. Portfolio E(R) = 0.5×12 + 0.5×6 = 9%.

**Answer:** Expected return 9% in this practice example.

**Example 2: Insurance premium idea**

A fictional premium is 2% of a Tk 50,000 insured value: 0.02 × 50,000 = Tk 1,000.

**Answer:** Premium Tk 1,000 (fictional; real premiums depend on the policy).

**Example 3: Contingency reserve**

A fictional club spends Tk 15,000 per month and keeps a 3-month buffer: 3 × 15,000 = Tk 45,000.

**Answer:** Buffer Tk 45,000 in this practice example.

### Visual

```svg-spec
Symbolic diagram of several small baskets each holding one egg icon, contrasted with one basket holding all eggs, plus a shield icon. No human faces. Alt text: diversification across baskets.
```

### Safe Practical Task
For a fictional school fair stall, suggest one diversification idea and one contingency idea, noting a cost of each.

### Common Mistakes

- Believing diversification removes all risk.
- Buying insurance without reading what it covers.
- Keeping no buffer while taking on fixed repayments.

### Try Yourself
Weights 60% and 40% with fictional expected returns 10% and 5%: find portfolio E(R).

**Answer:** 0.6×10 + 0.4×5 = 8%.

## Chapter Summary
Risk can be described with outcomes and probabilities; uncertainty cannot be measured reliably. Risks arise from business operations, borrowing, markets, illiquidity, inflation, credit, and more. Expected return summarises the centre of a distribution, while range, variance, and standard deviation measure spread, and CV compares relative risk. Higher expected return usually compensates for higher risk. Diversification, insurance, buffers, and careful borrowing manage risk but never abolish it.

## Revision Points

- Risk: probabilities can be estimated. Uncertainty: they cannot.
- Expected return = Σ(probability × return); probabilities sum to 1.
- Range, variance, and SD measure spread; larger SD means more spread.
- CV = SD ÷ expected return; lower relative risk is generally preferred.
- Diversification reduces firm-specific risk, not market-wide risk.
- All figures here are fictional practice numbers, not forecasts.

## Glossary

- **Risk** — ঝুঁকি
- **Uncertainty** — অনিশ্চয়তা
- **Expected return** — প্রত্যাশিত মুনাফা
- **Standard deviation** — পরিমিত ব্যবধান
- **Variance** — ভেদাঙ্ক
- **Coefficient of variation** — আপেক্ষিক ঝুঁকির মাপ
- **Diversification** — ঝুঁকি ছড়িয়ে দেওয়া
- **Liquidity** — তারল্য
- **Risk premium** — ঝুঁকি প্রিমিয়াম
- **Portfolio** — বিনিয়োগ সমষ্টি

## Exam Tips

- Check probabilities sum to 1 before calculating.
- Keep negative signs on loss outcomes.
- State units: SD in percentage points, variance in squared points.
- Interpret the number, do not just calculate it.
- Never present fictional probabilities as real forecasts.

## Practice Questions

1. Expected value: Tk 500 with prob. 0.4, else 0?  
   *Answer guide: Tk 200.*
2. E(R): 50% of 12%, 50% of 4%?  
   *Answer guide: 8%.*
3. Range of fictional returns 2%, 9%, 17%?  
   *Answer guide: 15 points.*
4. Mean of 6%, 10%, 14%?  
   *Answer guide: 10%.*
5. CV if SD 6% and E(R) 12%?  
   *Answer guide: 0.50.*
6. CV if SD 9% and E(R) 30%?  
   *Answer guide: 0.30.*
7. Portfolio E(R): weights 0.5/0.5, returns 14%/6%?  
   *Answer guide: 10%.*
8. Classify: fixed loan payments in a bad year.  
   *Answer guide: Financial risk.*
9. Classify: asset hard to sell quickly.  
   *Answer guide: Liquidity risk.*
10. SD of returns 10%, 20%, 30%?  
   *Answer guide: About 8.16 points.*

## Multiple Choice Questions (MCQ)

**1. Risk differs from uncertainty because in risk:**
- (a) nothing can happen
- (b) probabilities can be estimated
- (c) loss is impossible
- (d) return is guaranteed

**Answer: (b)** — Risk allows estimated probabilities; uncertainty does not.

**2. Probabilities in a distribution should sum to:**
- (a) 0
- (b) 0.5
- (c) 1
- (d) 10

**Answer: (c)** — All listed outcomes together must have probability 1.

**3. E(R) with 50% chance of 20% and 50% of 0% is:**
- (a) 10%
- (b) 20%
- (c) 0%
- (d) 40%

**Answer: (a)** — 0.5×20 + 0.5×0 = 10%.

**4. Range of fictional returns −10% and 30% is:**
- (a) 20 points
- (b) 30 points
- (c) 10 points
- (d) 40 points

**Answer: (d)** — 30 − (−10) = 40 points.

**5. A larger standard deviation means:**
- (a) less spread
- (b) higher mean always
- (c) more spread
- (d) no risk

**Answer: (c)** — SD measures dispersion around the mean.

**6. Financial risk increases mainly with:**
- (a) more cash
- (b) more borrowing
- (c) fewer loans
- (d) lower costs only

**Answer: (b)** — Fixed repayments magnify the effect of weak income.

**7. Liquidity risk is difficulty in:**
- (a) selling quickly without big loss
- (b) naming an asset
- (c) calculating mean
- (d) paying tax only

**Answer: (a)** — Liquidity concerns quick conversion to cash.

**8. CV equals:**
- (a) mean ÷ SD
- (b) range ÷ mean
- (c) SD ÷ expected return
- (d) probability × return

**Answer: (c)** — CV measures risk per unit of expected return.

**9. CV with SD 8% and E(R) 20% is:**
- (a) 2.50
- (b) 12
- (c) 28
- (d) 0.40

**Answer: (d)** — 8 ÷ 20 = 0.40.

**10. Diversification mainly reduces:**
- (a) market-wide risk
- (b) firm-specific risk
- (c) all risk
- (d) inflation to zero

**Answer: (b)** — Spreading exposure softens single-firm failures.

**11. The risk–return trade-off means higher expected return usually:**
- (a) compensates for higher risk
- (b) needs no risk
- (c) is guaranteed
- (d) removes uncertainty

**Answer: (a)** — Extra expected return is payment for bearing risk.

**12. Insurance works by:**
- (a) removing all loss
- (b) guaranteeing profit
- (c) transferring defined loss for a premium
- (d) ending uncertainty

**Answer: (c)** — The insurer bears specified losses in exchange for premium.

**13. Expected return alone does not show:**
- (a) the centre
- (b) spread of outcomes
- (c) probability weights
- (d) scenario returns

**Answer: (b)** — Two distributions can share a mean with very different spread.

**14. A risk-averse person prefers:**
- (a) more spread for same return
- (b) guaranteed losses
- (c) no information
- (d) certainty and needs compensation for risk

**Answer: (d)** — Risk aversion means preferring a certain outcome.

**15. Variance is the square of:**
- (a) standard deviation
- (b) the mean
- (c) the range
- (d) probability

**Answer: (a)** — SD = √variance, so variance = SD^2.

## Short Questions

**1. Distinguish risk and uncertainty.**

Risk allows outcomes and probabilities to be estimated; uncertainty is deeper, where outcomes or probabilities cannot be reliably known. Formulas need probabilities, so uncertainty should not be given false precision.

**2. What is expected return?**

The probability-weighted average of possible returns, E(R) = Σ(probability × return). It describes the centre, not the spread or a guarantee.

**3. Why measure spread as well as mean?**

Projects with the same mean can swing very differently. Spread measures such as SD show how far outcomes typically lie from the mean.

**4. Define standard deviation.**

The square root of variance, where variance averages squared deviations from the mean. It is expressed in the original units, such as percentage points.

**5. What does coefficient of variation add?**

It expresses risk per unit of expected return (SD ÷ E(R)), helping compare options whose expected returns differ. Lower CV means lower relative risk.

**6. Explain the risk–return trade-off.**

Investors generally require extra expected return (a risk premium) to accept extra risk; higher expected return is compensation, not a free benefit.

**7. How does diversification help, and what are its limits?**

Spreading exposure means one failure hurts less, reducing firm-specific risk. Market-wide falls still affect the whole portfolio, so risk is reduced, not removed.

**8. Name two non-diversification responses to risk.**

Insurance transfers defined losses for a premium, and a contingency reserve provides a cash buffer. Avoiding excessive borrowing and verifying information also help.

## Creative Questions

### Creative Question 1

**Stimulus:** Two fictional projects both have expected return 10%. Project A's returns are 5% and 15%; Project B's are −10% and 30%, each pair equally likely.

**(a) What is expected return?**

The probability-weighted average of possible returns.

**(b) Why can the same expected return hide different risk?**

The mean shows the centre only; outcomes may be tightly clustered or widely spread around it.

**(c) Calculate each range and compare.**

A: 15 − 5 = 10 points. B: 30 − (−10) = 40 points. B is far more spread out.

**(d) Which would a risk-averse person prefer, and why?**

Project A, because it offers the same expected return with much less spread and no loss outcome in this fictional example.

### Creative Question 2

**Stimulus:** A fictional firm faces three states: good (probability 0.2, return 30%), normal (0.5, 10%), and bad (0.3, −10%). Its SD is given as 8% for practice.

**(a) What must the probabilities sum to?**

1 (100%), covering all listed states.

**(b) Explain the contribution of the bad state.**

Its contribution is 0.3 × (−10%) = −3%, pulling the expected return down; ignoring losses would overstate it.

**(c) Calculate expected return and CV.**

E(R) = 6 + 5 − 3 = 8%. CV = 8 ÷ 8 = 1.00.

**(d) Interpret CV = 1.00 for a decision-maker.**

Risk per unit of expected return is high: the SD equals the whole expected return, so outcomes vary widely relative to the average. This is a practice figure, not a forecast.

### Creative Question 3

**Stimulus:** A fictional family shop sells only one seasonal product, has a large loan, and keeps no cash buffer. A student suggests diversifying products and building a small reserve.

**(a) What is diversification?**

Spreading exposure across different activities or assets so one failure does not cause total loss.

**(b) Identify two risks in the shop's situation.**

Business risk from dependence on one seasonal product, and financial risk from large fixed loan repayments; no buffer adds liquidity risk.

**(c) Show a fictional reserve calculation.**

If monthly essential costs are a fictional Tk 20,000, a 2-month buffer is 2 × 20,000 = Tk 40,000.

**(d) Evaluate the student's suggestions.**

Diversification and a reserve reduce vulnerability, but they cost money and cannot remove market-wide or seasonal downturns. Decisions need verified figures, not fictional examples.

