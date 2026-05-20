import assert from "node:assert/strict";
import {
  buildBasicInfoItems,
  rawMaterialBasicInfoFields,
} from "../src/views/inspectionResultTracking/comprehensiveQuery/basicInfo.js";

const items = buildBasicInfoItems(rawMaterialBasicInfoFields, {
  baseInfo: {
    batchNo: "BATCH-001",
    entrustSource: "进厂",
    materialName: "PB粉",
    materialCode: "MAT-001",
    entrustQuantity: "10",
    samplingPoint: "取样点A",
    reportTime: "2026-05-20 10:00:00",
  },
  rowData: {},
});

assert.deepEqual(
  items.map((item) => item.label),
  ["批次号", "委托来源", "物料名称", "物料编码", "委托数量", "取样点", "报出时间"],
);
assert.equal(items[0].value, "BATCH-001");
assert.equal(items[6].span, 3);

const fallbackItems = buildBasicInfoItems(rawMaterialBasicInfoFields, {
  baseInfo: {},
  rowData: {
    batchNo: "ROW-BATCH",
    materialName: "行物料",
  },
});

assert.equal(fallbackItems[0].value, "ROW-BATCH");
assert.equal(fallbackItems[2].value, "行物料");
assert.equal(fallbackItems[4].value, "-");

console.log("raw material basic info tests passed");
