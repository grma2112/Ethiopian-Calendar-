import assert from "node:assert/strict";
import {createRenderGuard} from "./render-guard.js";

const guard=createRenderGuard();
const holidaysRequest=guard.begin();
const eventsRender=guard.begin();
assert.equal(guard.isCurrent(eventsRender),true);
assert.equal(guard.isCurrent(holidaysRequest),false,"A late holiday response must not overwrite the newer page.");
const saintsRequest=guard.begin();
const settingsRender=guard.begin();
assert.equal(guard.isCurrent(saintsRequest),false,"A late saints response must not overwrite the settings page.");
assert.equal(guard.isCurrent(settingsRender),true);
console.log("Async page render guard tests passed: stale data responses cannot replace the active page.");
