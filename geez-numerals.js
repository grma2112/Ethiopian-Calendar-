const units = ["","፩","፪","፫","፬","፭","፮","፯","፰","፱"];
const tens = ["","፲","፳","፴","፵","፶","፷","፸","፹","፺"];
function twoDigits(n) { return tens[Math.floor(n / 10)] + units[n % 10]; }
export function toGeez(number) {
  if (!Number.isInteger(number) || number < 1 || number > 9999) return String(number);
  const hundreds = Math.floor(number / 100);
  const remainder = number % 100;
  return (hundreds ? twoDigits(hundreds) + "፻" : "") + (remainder ? twoDigits(remainder) : "") || "፩";
}
