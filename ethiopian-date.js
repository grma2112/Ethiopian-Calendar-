// Ethiopian civil calendar calculations using integer Julian Day Numbers.
// Epoch: Ethiopian 1 Meskerem 1 = JDN 1724221. Leap years are Ethiopian years congruent to 3 mod 4.
const ETHIOPIAN_EPOCH = 1724221;
const DAY_MS = 86400000;

export function isLeapEthiopianYear(year) {
  return Number.isInteger(year) && year > 0 && year % 4 === 3;
}
export function daysInEthiopianMonth(year, month) {
  if (!Number.isInteger(year) || year < 1 || !Number.isInteger(month) || month < 1 || month > 13) return 0;
  if (month <= 12) return 30;
  return isLeapEthiopianYear(year) ? 6 : 5;
}
export function isValidEthiopianDate(year, month, day) {
  return Number.isInteger(year) && year > 0 && Number.isInteger(month) && month >= 1 && month <= 13 &&
    Number.isInteger(day) && day >= 1 && day <= daysInEthiopianMonth(year, month);
}
export function ethiopianToJdn(year, month, day) {
  if (!isValidEthiopianDate(year, month, day)) throw new RangeError("Invalid Ethiopian date.");
  return ETHIOPIAN_EPOCH + 365 * (year - 1) + Math.floor(year / 4) + 30 * (month - 1) + day - 1;
}
export function jdnToGregorian(jdn) {
  // Fliegel–Van Flandern integer algorithm.
  let l = jdn + 68569;
  const n = Math.floor(4 * l / 146097);
  l -= Math.floor((146097 * n + 3) / 4);
  const i = Math.floor(4000 * (l + 1) / 1461001);
  l = l - Math.floor(1461 * i / 4) + 31;
  const j = Math.floor(80 * l / 2447);
  const day = l - Math.floor(2447 * j / 80);
  l = Math.floor(j / 11);
  const month = j + 2 - 12 * l;
  const year = 100 * (n - 49) + i + l;
  return { year, month, day };
}
export function gregorianToJdn(year, month, day) {
  // Validate explicitly: Date.UTC treats years 0–99 as 1900–1999.
  if (!Number.isInteger(year) || year < 1 || year > 9999 ||
      !Number.isInteger(month) || month < 1 || month > 12 ||
      !Number.isInteger(day) || day < 1) {
    throw new RangeError("Invalid Gregorian date.");
  }
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const monthLengths = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (day > monthLengths[month - 1]) throw new RangeError("Invalid Gregorian date.");
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) -
    Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}
export function jdnToEthiopian(jdn) {
  if (!Number.isInteger(jdn)) throw new RangeError("JDN must be an integer.");
  // Estimate year then adjust against exact year starts.
  let year = Math.max(1, Math.floor((jdn - ETHIOPIAN_EPOCH) / 365.2425) + 1);
  const start = y => ETHIOPIAN_EPOCH + 365 * (y - 1) + Math.floor(y / 4);
  while (jdn < start(year)) year--;
  while (jdn >= start(year + 1)) year++;
  const offset = jdn - start(year);
  const month = Math.floor(offset / 30) + 1;
  const day = offset % 30 + 1;
  return { year, month, day };
}
export function ethiopianToGregorian(year, month, day) {
  return jdnToGregorian(ethiopianToJdn(year, month, day));
}
export function gregorianToEthiopian(year, month, day) {
  return jdnToEthiopian(gregorianToJdn(year, month, day));
}
export function todayEthiopian() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Addis_Ababa", year: "numeric", month: "numeric", day: "numeric"
  }).formatToParts(new Date());
  const p = Object.fromEntries(parts.map(x => [x.type, x.value]));
  return gregorianToEthiopian(Number(p.year), Number(p.month), Number(p.day));
}
export function formatGregorian(date) {
  return `${String(date.year).padStart(4,"0")}-${String(date.month).padStart(2,"0")}-${String(date.day).padStart(2,"0")}`;
}
export function weekdayFromJdn(jdn) { return ((jdn + 1) % 7 + 7) % 7; } // Sunday=0
