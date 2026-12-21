# Methodology and sources

Every result these calculators produce is a **hypothetical estimate** based only on the inputs you provide. They are planning aids, not financial, legal or billing advice, and not a quote from SCG Healthcare Staffing Solutions.

## 1. Cost of unfilled positions (lost revenue)

| Output | Formula |
| --- | --- |
| Potential gross revenue | positions × reimbursement rate per billable hour × weekly billable hours × weeks vacant |
| Estimated collectible revenue | gross revenue × expected collection rate |
| Weekly impact | collectible revenue ÷ weeks vacant |
| Monthly impact | weekly impact × 52 ÷ 12 |
| Variable employment cost *(optional)* | positions × weeks vacant × weekly hours × compensation per hour × (1 + other variable costs %) |
| Estimated contribution margin lost *(optional)* | collectible revenue − variable employment cost |

**What the model leaves out:** payer authorization limits, client cancellations and no-shows, time for a new hire to build a full caseload, supervision ratios, recruiting and onboarding costs, and fixed overhead. Treat the result as an upper-bound view of the revenue at stake, and plug in your own historical figures wherever you can.

**Worked example (illustrative numbers only):** 1 RBT position, $50 per billable hour, 25 billable hours per week, vacant 8 weeks, 95% collection rate.
Gross = 1 × 50 × 25 × 8 = **$10,000**. Collectible = $10,000 × 0.95 = **$9,500**. Weekly = **$1,187.50**. Monthly ≈ **$5,146**.
Adding compensation of $24/hour and 10% other variable costs: cost = 1 × 8 × 25 × 24 × 1.10 = $5,280, so the contribution margin lost is **$4,220** (about $527.50 per week, or $2,286 per month).

## 2. Direct-hire fee estimator

`fee per hire = annual base salary × fee %` and `total = fee per hire × positions`.

The slider runs from 15% to 30%, the range commonly quoted for direct-hire (permanent placement) fees in the US. In a 2021 survey of North American staffing firms, 20% was the most common fee, reported by 42% of firms.
Source: [Staffing Industry Analysts, April 2022 (2021 survey data)](https://www.staffingindustry.com/editorial/cws-30-contingent-workforce-strategies/benchmarks-how-much-do-staffing-firms-typically).

Example salaries in the web version (RBT $40,000, BCaBA $65,000, BCBA $90,000, QSP $100,000, Clinical Director $120,000) are round illustrative figures for the math, not salary benchmarks. Use the salary you actually plan to offer.

## 3. Contract staffing estimator

`bill rate = hourly pay × (1 + markup %)`, `weekly cost = bill rate × weekly hours × positions`, `total = weekly cost × weeks`.

Contract and temporary staffing markups on pay are often cited in a range of roughly 20% to 75%, depending on whether the worker is a W-2 employee or an independent contractor, the role and the market. The slider runs from 20% to 80%.
Source: [Advance Partners, staffing firm profitability](https://www.advancepartners.com/blog/staffing-firm-profitability).

## More context

The full market guide, with temp-to-hire, RPO, payroll administration and PEO ranges, is at
[Healthcare Staffing Costs: Typical US Market Ranges](https://scghealthcarestaffing.com/healthcare-staffing-costs?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=methodology).

These ranges describe the general US market. **They are not SCG's rates.** For pricing on your own roles, [send a hiring request](https://scghealthcarestaffing.com/become-a-client?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=methodology#inquiry).
