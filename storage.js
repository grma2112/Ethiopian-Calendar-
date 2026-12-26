const EVENTS_KEY = "ethcal.events.v1";
const SETTINGS_KEY = "ethcal.settings.v1";
const DEFAULT_SETTINGS = { language: "en", theme: "light", geez: false, showGregorian: true };

export function getEvents() {
  try {
    const value = JSON.parse(localStorage.getItem(EVENTS_KEY) || "[]");
    return Array.isArray(value) ? value.filter(isStoredEvent) : [];
  } catch {
    return [];
  }
}

function isStoredEvent(event) {
  return event && typeof event.id === "string" && typeof event.title === "string" &&
    typeof event.gregorian === "string" && /^\d{4}-\d{2}-\d{2}$/.test(event.gregorian);
}

export function saveEvents(events) {
  if (!Array.isArray(events) || !events.every(isStoredEvent)) {
    throw new TypeError("Events must be an array of valid event records.");
  }
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
}

export function getSettings() {
  try {
    const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
    return { ...DEFAULT_SETTINGS, ...(stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {}) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...DEFAULT_SETTINGS, ...settings }));
}

export { ethiopianToGregorian, gregorianToEthiopian, isValidEthiopianDate, isLeapEthiopianYear, daysInEthiopianMonth } from "./ethiopian-date.js";
