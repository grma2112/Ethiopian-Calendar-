import {formatGregorian, ethiopianToGregorian} from "./ethiopian-date.js";
export function ethiopianLabel(d, monthNames){const g=ethiopianToGregorian(d.year,d.month,d.day);return `${d.day} ${monthNames[d.month-1]} ${d.year} (${formatGregorian(g)})`;}
export function pad(n){return String(n).padStart(2,"0");}
