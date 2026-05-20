import assert from "node:assert/strict";
import { buildSampleDetail } from "../src/views/inspectionResultTracking/comprehensiveQuery/sampleDetail.js";

const detail = buildSampleDetail({
  sampleRecordVOMap: {
    "WT-001": [
      {
        inspectorName: "张三",
        inspectionGroup: "甲班",
        inspectionTime: "2026-05-06 10:30:00",
        projectVOList: [
          { inspectionProjectCode: "C", inspectionProjectName: "碳含量", inspectionResult: "1.00%" },
          { inspectionProjectCode: "SI", inspectionProjectName: "硅含量", inspectionResult: "2.00%" },
        ],
      },
      {
        inspectorName: "李四",
        inspectionGroup: "甲班",
        inspectionTime: "2026-05-06 11:00:00",
        projectVOList: [
          { inspectionProjectCode: "C", inspectionProjectName: "碳含量", inspectionResult: "0.95%" },
          { inspectionProjectCode: "SI", inspectionProjectName: "硅含量", inspectionResult: "1.90%" },
        ],
      },
      {
        inspectorName: "王五",
        inspectionGroup: "乙班",
        inspectionTime: "2026-05-06 11:30:00",
        projectVOList: [
          { inspectionProjectCode: "C", inspectionProjectName: "碳含量", inspectionResult: "0.98%" },
          { inspectionProjectCode: "SI", inspectionProjectName: "硅含量", inspectionResult: "1.95%" },
        ],
      },
      {
        inspectorName: "赵六",
        inspectionGroup: "丙班",
        inspectionTime: "2026-05-06 12:00:00",
        projectVOList: [
          { inspectionProjectCode: "C", inspectionProjectName: "碳含量", inspectionResult: "0.97%" },
          { inspectionProjectCode: "SI", inspectionProjectName: "硅含量", inspectionResult: "1.92%" },
        ],
      },
    ],
  },
});

assert.deepEqual(
  detail.rows.map((row) => row.rowLabel),
  ["原始数据", "一次复检原始数据", "二次复检原始数据", "审核通过数据"],
);
assert.deepEqual(
  detail.rows.map((row) => row.entrustCode),
  ["WT-001", "WT-001", "WT-001", "WT-001"],
);
assert.equal(detail.rows[0].project_C, "1.00%");
assert.equal(detail.rows[1].project_SI, "1.90%");
assert.equal(detail.rows[3].inspector, "赵六");
assert.deepEqual(
  detail.columns.map((column) => column.prop),
  ["rowLabel", "project_C", "project_SI", "inspector", "inspectTeam", "inspectTime"],
);

console.log("raw material sample detail tests passed");
