import assert from 'node:assert/strict';
import { ethiopianToGregorian, gregorianToEthiopian, daysInEthiopianMonth, isValidEthiopianDate } from './ethiopian-date.js';

// Exercise every date in a broad supported historical/future window.
let checked = 0;
for (let year = 1900; year <= 2200; year++) {
  for (let month = 1; month <= 13; month++) {
    const max = daysInEthiopianMonth(year, month);
    for (let day = 1; day <= max; day++) {
      const gregorian = ethiopianToGregorian(year, month, day);
      const back = gregorianToEthiopian(gregorian.year, gregorian.month, gregorian.day);
      assert.deepEqual(back, {year, month, day}, `Round-trip failed for ${year}-${month}-${day}`);
      assert.ok(isValidEthiopianDate(year, month, day));
      checked++;
    }
  }
}
assert.ok(checked > 100000);
console.log(`Date coverage tests passed: ${checked.toLocaleString()} Ethiopian dates round-tripped (1900–2200).`);
