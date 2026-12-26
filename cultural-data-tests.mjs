import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const root=new URL("./",import.meta.url);
const holidays=JSON.parse(await readFile(new URL("holidays.json",root),"utf8"));
assert.equal(holidays.schemaVersion,1);
assert.ok(Array.isArray(holidays.observances));
for(const h of holidays.observances){
  assert.ok(h.nameEn && h.nameAm);
  assert.ok(Number.isInteger(h.ethiopianMonth) && h.ethiopianMonth>=1 && h.ethiopianMonth<=13);
  assert.ok(Number.isInteger(h.ethiopianDay) && h.ethiopianDay>=1 && h.ethiopianDay<=30);
  assert.equal(h.status,"needs-source-review");
  assert.equal(h.sourceUrl,null);
}
console.log("Holiday data integrity tests passed.");
