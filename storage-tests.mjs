import assert from "node:assert/strict";
const data = new Map();
globalThis.localStorage = {
  getItem: key => data.has(key) ? data.get(key) : null,
  setItem: (key, value) => data.set(key, String(value))
};
const storage = await import("./storage.js");
assert.deepEqual(storage.getEvents(), []);
const sample = [{ id: "event-1", title: "Exam", gregorian: "2026-12-23", ethiopian: "2019-4-14", inputType: "ethiopian" }];
storage.saveEvents(sample);
assert.deepEqual(storage.getEvents(), sample);
assert.throws(() => storage.saveEvents([{ id: 4 }]), TypeError);
data.set("ethcal.events.v1", "not-json");
assert.deepEqual(storage.getEvents(), []);
storage.saveSettings({ language: "am", theme: "dark" });
assert.deepEqual(storage.getSettings(), { language: "am", theme: "dark", geez: false, showGregorian: true });
data.set("ethcal.settings.v1", "broken");
assert.deepEqual(storage.getSettings(), { language: "en", theme: "light", geez: false, showGregorian: true });
console.log("Storage tests passed.");
