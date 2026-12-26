import assert from "node:assert/strict";
import {
  isValidEthiopianDate, daysInEthiopianMonth, isLeapEthiopianYear,
  ethiopianToGregorian, gregorianToEthiopian, gregorianToJdn,
  jdnToGregorian, jdnToEthiopian, weekdayFromJdn
} from "./ethiopian-date.js";

// Ethiopian leap-year and Pagume rules.
assert.equal(isLeapEthiopianYear(2015), true);
assert.equal(isLeapEthiopianYear(2016), false);
assert.equal(isLeapEthiopianYear(2019), true);
assert.equal(daysInEthiopianMonth(2015, 13), 6);
assert.equal(daysInEthiopianMonth(2016, 13), 5);
assert.equal(isValidEthiopianDate(2015, 13, 6), true);
assert.equal(isValidEthiopianDate(2016, 13, 6), false);
assert.equal(isValidEthiopianDate(2015, 14, 1), false);

// Independent calendar reference anchors (Ethiopian Calendar reference pages).
const anchors = [
  [{ year: 2015, month: 13, day: 6 }, { year: 2023, month: 9, day: 11 }],
  [{ year: 2016, month: 1, day: 1 }, { year: 2023, month: 9, day: 12 }],
  [{ year: 2017, month: 1, day: 1 }, { year: 2024, month: 9, day: 11 }],
  [{ year: 2018, month: 1, day: 1 }, { year: 2025, month: 9, day: 11 }],
  [{ year: 2019, month: 1, day: 1 }, { year: 2026, month: 9, day: 11 }],
  [{ year: 2020, month: 1, day: 1 }, { year: 2027, month: 9, day: 12 }]
];
for (const [ethiopian, gregorian] of anchors) {
  assert.deepEqual(ethiopianToGregorian(ethiopian.year, ethiopian.month, ethiopian.day), gregorian);
  assert.deepEqual(gregorianToEthiopian(gregorian.year, gregorian.month, gregorian.day), ethiopian);
}

// Ethiopian/Gregorian year boundaries and round-trip coverage.
for (const d of [
  { year: 2015, month: 1, day: 1 }, { year: 2015, month: 13, day: 6 },
  { year: 2016, month: 1, day: 1 }, { year: 2016, month: 13, day: 5 },
  { year: 2019, month: 13, day: 6 }, { year: 2020, month: 1, day: 1 }
]) {
  const g = ethiopianToGregorian(d.year, d.month, d.day);
  assert.deepEqual(gregorianToEthiopian(g.year, g.month, g.day), d);
}

// Gregorian validation, including leap days and the 1–99 year Date.UTC edge case.
assert.doesNotThrow(() => gregorianToJdn(2000, 2, 29));
assert.throws(() => gregorianToJdn(1900, 2, 29), RangeError);
assert.throws(() => gregorianToJdn(2023, 2, 29), RangeError);
assert.throws(() => gregorianToJdn(2024, 13, 1), RangeError);
assert.doesNotThrow(() => gregorianToJdn(99, 1, 1));

// Gregorian JDN conversion and weekday anchor: 12 Sep 2023 was Tuesday (2; Sunday=0).
const jdn = gregorianToJdn(2023, 9, 12);
assert.deepEqual(jdnToGregorian(jdn), { year: 2023, month: 9, day: 12 });
assert.deepEqual(jdnToEthiopian(jdn), { year: 2016, month: 1, day: 1 });
assert.equal(weekdayFromJdn(jdn), 2);

console.log("Calendar engine tests passed: leap rules, reference dates, boundaries, validation, JDN and weekday.");
