export function getAddisTimeParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone:"Africa/Addis_Ababa", hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23"
  }).formatToParts(date);
  return Object.fromEntries(parts.map(p => [p.type, p.value]));
}
export function getTraditionalTime(date = new Date()) {
  const p = getAddisTimeParts(date);
  const hour = Number(p.hour), minute = Number(p.minute), second = Number(p.second);
  const traditionalHour = ((hour + 6 - 1) % 12) + 1;
  const period = hour >= 6 && hour < 18 ? "Day" : "Night";
  return { standard:`${p.hour}:${p.minute}:${p.second}`, traditional:`${String(traditionalHour).padStart(2,"0")}:${p.minute}:${p.second}`, period };
}
