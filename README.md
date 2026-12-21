<p align="center">
  <a href="https://scghealthcarestaffing.com/?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=logo"><img src="https://scghealthcarestaffing.com/storage/scg-logo-transparent.png" alt="SCG Healthcare Staffing Solutions" width="170"></a>
</p>

# ABA Staffing Calculators

**Free calculators for ABA and behavioral health practices:** estimate the revenue lost to unfilled BCBA and RBT positions, and compare typical market costs of direct-hire placement and contract staffing.

<sub>**Published:** December 21, 2026 · **Last reviewed:** December 21, 2026 · **Next review:** January 2027 · Maintained by SCG Healthcare Staffing Solutions</sub>

[**▶ Open the web calculators**](https://scghealthcarestaffing.github.io/aba-staffing-calculators/) · [Download the Excel workbook](spreadsheets/scg-aba-staffing-calculators.xlsx) · [Methodology and sources](docs/METHODOLOGY.md)

Built and maintained by [SCG Healthcare Staffing Solutions](https://scghealthcarestaffing.com/?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=intro), a nationwide healthcare, ABA and behavioral health recruitment and workforce solutions agency.

---

## What's included

| Calculator | Answers the question | Inputs | Outputs |
| --- | --- | --- | --- |
| **Cost of unfilled positions** | "What does an open BCBA or RBT role cost us each week?" | Vacant positions, reimbursement rate per billable hour, weekly billable hours, weeks vacant, collection rate, optional compensation and other variable costs | Gross revenue, collectible revenue, contribution margin lost, weekly and monthly impact |
| **Direct-hire fee estimator** | "What would a placement fee typically be for this salary?" | Annual base salary, market fee % (15% to 30%), number of positions | Fee per hire, total |
| **Contract bill-rate estimator** | "What would a contract clinician typically cost per week?" | Hourly pay, market markup % (20% to 80%), weekly hours, weeks | Bill rate, weekly cost, total |

Each calculator comes in three formats:

1. **Web**: [`index.html`](index.html), a single page. The numbers you type stay in your browser; anonymous calculator-use events are counted with Google Analytics.
2. **Excel**: [`spreadsheets/scg-aba-staffing-calculators.xlsx`](spreadsheets/scg-aba-staffing-calculators.xlsx), with editable inputs and live formulas. Opens in Excel, Google Sheets, Numbers and LibreOffice.
3. **JavaScript**: [`calculators.js`](calculators.js), dependency-free functions you can drop into your own intranet or dashboard.

```js
const { lostRevenue } = require('./calculators.js');
lostRevenue({ positions: 1, ratePerHour: 50, weeklyHours: 25, weeksVacant: 8, collectionRate: 0.95 });
// → { grossRevenue: 10000, collectibleRevenue: 9500, weeklyRevenue: 1187.5, monthlyRevenue: 5145.83, ... }
```

## Important

- These resources are provided for **educational and planning purposes only**. They are not legal, tax, billing, coding, credentialing or regulatory advice, and they do not create a client relationship with SCG. Calculator results are hypothetical estimates.
- All results are **hypothetical estimates**, not guaranteed revenue, profit or pricing.
- The fee and markup ranges are **general US market ranges** from published staffing industry sources. They are not SCG Healthcare Staffing Solutions' rates. See [methodology and sources](docs/METHODOLOGY.md).
- The lost-revenue model does not account for authorization limits, cancellations, caseload ramp-up or fixed overhead. Use your own historical data wherever possible.

## Who this is for

ABA clinic owners, clinical directors, practice administrators and finance leads who need a quick, defensible number for a hiring decision, a budget conversation or a board update.

## Related guides on our website

- [Cost of Unfilled ABA Positions](https://scghealthcarestaffing.com/cost-of-unfilled-aba-positions?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=related)
- [ABA Recruitment Costs: Typical US Market Ranges](https://scghealthcarestaffing.com/aba-staffing-costs?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=related)
- [Healthcare Staffing Costs: Typical US Market Ranges](https://scghealthcarestaffing.com/healthcare-staffing-costs?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=related)
- [Direct Hire vs. Contract Staffing](https://scghealthcarestaffing.com/direct-hire-vs-contract-staffing?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=related)
- [The Hidden Cost of BCBA Turnover](https://scghealthcarestaffing.com/hidden-cost-of-bcba-turnover?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=related)

## Need to fill the role?

SCG recruits BCBAs, RBTs, BCaBAs, QSPs, clinical directors, speech-language pathologists, occupational therapists, nurses and allied health professionals for care providers across the United States.

- **Employers:** [send a hiring request](https://scghealthcarestaffing.com/become-a-client?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=cta#inquiry) or [book a 30-minute discovery call](https://calendly.com/scghealthcarestaffing/30min?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=cta)
- **Practice owners:** [ABA practice startup and consulting](https://scghealthcarestaffing.com/aba-practice-consulting?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=cta)
- **Clinicians:** [browse open roles](https://scghealthcarestaffing.com/careers?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=cta)

## Contributing

Found a bug or have an idea for another calculator? [Open an issue](../../issues). Please do not include patient, client or employee information in issues.

## About SCG Healthcare Staffing Solutions

**SCG Healthcare Staffing Solutions** is a nationwide healthcare staffing, recruitment and workforce solutions agency specializing in behavioral health, ABA, nursing, allied health and healthcare technology. We provide permanent placement, temporary and contract staffing, temp-to-hire, payroll administration and customized workforce solutions to employers across the United States, along with clinical, workforce and technology consulting for practices that are starting, growing or improving.

**SCG service for this resource:** [ABA recruitment](https://scghealthcarestaffing.com/aba-recruitment?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=service): we recruit BCBAs, RBTs, BCaBAs, QSPs and clinical directors nationwide, by direct hire, contract or temp-to-hire.

[All free resources](https://scghealthcarestaffing.com/free-resources?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=about) · [Website](https://scghealthcarestaffing.com/?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=about) · [Send a hiring request](https://scghealthcarestaffing.com/become-a-client?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=about#inquiry) · [Book a 30-minute discovery call](https://calendly.com/scghealthcarestaffing/30min?utm_source=github&utm_medium=referral&utm_campaign=aba-staffing-calculators&utm_content=about)

## License

- Code (`calculators.js`, `index.html`): [MIT](LICENSE)
- Documentation and spreadsheet: [CC BY 4.0](LICENSE-CC-BY-4.0.md). You may share and adapt them with attribution to SCG Healthcare Staffing Solutions.
- The SCG name and logo are trademarks of S.C. Group LLC and are not licensed for reuse.

<sub>Keywords: ABA staffing calculator, BCBA recruitment cost, RBT turnover cost, lost revenue unfilled positions, applied behavior analysis practice management, healthcare staffing cost, direct hire fee, contract staffing bill rate, behavioral health workforce.</sub>
