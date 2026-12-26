// Calendar date-grid helpers.
import {ethiopianToJdn,daysInEthiopianMonth,weekdayFromJdn} from "./ethiopian-date.js";
export function getMonthGrid(year,month){const first=weekdayFromJdn(ethiopianToJdn(year,month,1));const count=daysInEthiopianMonth(year,month);return {first,count};}