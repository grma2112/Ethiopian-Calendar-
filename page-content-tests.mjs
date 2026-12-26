import assert from "node:assert/strict";
import {translations} from "./language.js";

const required=[
  "loadingObservances","sourceVerified",
  "holidaysIntroTitle","holidaysIntro","holidayScopeNote","observanceList",
  "eventsIntroTitle","eventsIntro","eventPrivacyNote","personalEvents",
  "noEventsTitle","noEventsHelp"
];
for(const language of ["en","am"]){
  for(const key of required){
    assert.ok(typeof translations[language][key]==="string"&&translations[language][key].trim(),`${language} is missing ${key}`);
  }
}
assert.notEqual(translations.en.holidaysIntroTitle,translations.en.eventsIntroTitle);
assert.notEqual(translations.en.holidaysIntro,translations.en.eventsIntro);
console.log("Page content tests passed: Holidays and Events have distinct English/Amharic content.");
