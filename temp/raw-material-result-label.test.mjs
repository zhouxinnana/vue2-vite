import assert from "node:assert/strict";
import { getInspectResultLabel } from "../src/views/inspectionResultTracking/comprehensiveQuery/resultLabel.js";

assert.equal(getInspectResultLabel("1"), "合格");
assert.equal(getInspectResultLabel("0"), "不合格");
assert.equal(getInspectResultLabel("QUALIFIED"), "合格");
assert.equal(getInspectResultLabel("UNQUALIFIED"), "不合格");
assert.equal(getInspectResultLabel("PENDING"), "待检");
assert.equal(getInspectResultLabel("UNKNOWN"), "UNKNOWN");

console.log("raw material result label tests passed");
