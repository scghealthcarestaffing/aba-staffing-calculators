/*!
 * SCG staffing calculators
 * (c) S.C. Group LLC (SCG Healthcare Staffing Solutions). MIT License.
 * https://scghealthcarestaffing.com
 *
 * Pure functions with no dependencies. Works in the browser (window.SCGCalc)
 * and in Node (module.exports). All results are hypothetical estimates.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SCGCalc = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function n(x) { x = Number(x); return isFinite(x) ? x : 0; }

  /**
   * Lost revenue from unfilled billable positions.
   * @param {object} i
   * @param {number} i.positions        Number of vacant positions
   * @param {number} i.ratePerHour      Average reimbursement rate per billable hour ($)
   * @param {number} i.weeklyHours      Expected weekly billable hours per position
   * @param {number} i.weeksVacant      Weeks the position stays vacant
   * @param {number} [i.collectionRate=0.95] Expected collection rate (0 to 1)
   * @param {number} [i.compPerHour]    Optional clinician compensation per hour ($)
   * @param {number} [i.otherCostPct=0] Optional other variable employment costs, % of compensation (e.g. 20)
   */
  function lostRevenue(i) {
    var p = n(i.positions), r = n(i.ratePerHour), h = n(i.weeklyHours), w = n(i.weeksVacant);
    var cr = i.collectionRate == null ? 0.95 : n(i.collectionRate);
    var gross = p * r * h * w;
    var collectible = gross * cr;
    var weekly = w > 0 ? collectible / w : 0;
    var out = {
      grossRevenue: gross,
      collectibleRevenue: collectible,
      weeklyRevenue: weekly,
      monthlyRevenue: weekly * 52 / 12,
      contributionMargin: null,
      weeklyMargin: null,
      monthlyMargin: null
    };
    var comp = n(i.compPerHour);
    if (comp > 0) {
      var cost = p * w * h * comp * (1 + Math.max(0, n(i.otherCostPct)) / 100);
      out.variableCost = cost;
      out.contributionMargin = collectible - cost;
      out.weeklyMargin = w > 0 ? out.contributionMargin / w : 0;
      out.monthlyMargin = out.weeklyMargin * 52 / 12;
    }
    return out;
  }

  /**
   * Direct-hire placement fee at a market fee percentage.
   * @param {object} i
   * @param {number} i.salary     Annual base salary ($)
   * @param {number} i.feePct     Fee as % of first-year salary (market range commonly 15 to 30)
   * @param {number} [i.positions=1]
   */
  function directHireFee(i) {
    var s = n(i.salary), f = n(i.feePct), p = Math.max(1, Math.round(n(i.positions || 1)));
    var per = s * f / 100;
    return { feePerHire: per, totalFees: per * p, positions: p };
  }

  /**
   * Contract staffing bill rate from pay rate and markup.
   * @param {object} i
   * @param {number} i.payRate    Clinician hourly pay ($)
   * @param {number} i.markupPct  Markup on pay (market range roughly 20 to 75)
   * @param {number} i.weeklyHours
   * @param {number} i.weeks
   * @param {number} [i.positions=1]
   */
  function contractCost(i) {
    var bill = n(i.payRate) * (1 + n(i.markupPct) / 100);
    var p = Math.max(1, Math.round(n(i.positions || 1)));
    var week = bill * n(i.weeklyHours) * p;
    return { billRate: bill, weeklyCost: week, totalCost: week * n(i.weeks), positions: p };
  }

  return { lostRevenue: lostRevenue, directHireFee: directHireFee, contractCost: contractCost };
});
