import assert from "node:assert/strict";
import { buildCompareDetail } from "../src/views/inspectionResultTracking/comprehensiveQuery/compareDetail.js";

const groups = [
  {
    label: "成分",
    children: [
      { prop: "itemB", label: "检验项目B" },
      { prop: "itemD", label: "检验项目D" },
      { prop: "itemE", label: "检验项目E" },
    ],
  },
  {
    label: "水分",
    children: [
      { prop: "itemF", label: "检验项目F" },
      { prop: "itemG", label: "检验项目G" },
    ],
  },
];

const entrustDetail = {
  groups,
  rows: [
    {
      __rowKey: "primary",
      entrustCode: "123644",
      sampleType: "正样",
      sampleCode: "CY01230430054、xxx",
      judgeResult: "合格",
      itemB: "1.00%",
      itemD: "2",
      itemE: "3",
      itemF: "2.5",
      itemG: "3",
    },
    {
      __rowKey: "duplicate",
      entrustCode: "123644",
      sampleType: "复样",
      sampleCode: "CY01230430054、xxx",
      judgeResult: "合格",
      itemB: "1.00%",
      itemD: "2",
      itemE: "3",
      itemF: "2.5",
      itemG: "3",
    },
    {
      __rowKey: "re-sample",
      entrustCode: "122644",
      sampleType: "再复样",
      sampleCode: "CY01230430016、xxx",
      judgeResult: "合格",
      itemB: "1.10%",
      itemD: "2",
      itemE: "3",
      itemF: "2.6",
      itemG: "3",
    },
  ],
};

const compareDetail = buildCompareDetail(entrustDetail);

assert.equal(compareDetail.rows.length, 6, "生成两组对比，每组两行样品加一行偏差值");
assert.deepEqual(
  compareDetail.rows.map((row) => row.sampleType),
  ["正样", "再复样", "", "复样", "再复样", ""],
);
assert.deepEqual(
  compareDetail.rows.map((row) => row.__compareGroupIndex),
  [1, 1, 1, 2, 2, 2],
);
assert.equal(compareDetail.rows[2].__isCompareDeviation, true);
assert.equal(compareDetail.rows[2].entrustCode, "偏差值");
assert.equal(compareDetail.rows[2].itemF, "0.1");
assert.equal(compareDetail.rows[2].itemB, "0.1");
assert.equal(compareDetail.rows[5].__isCompareDeviation, true);
assert.equal(compareDetail.rows[5].entrustCode, "偏差值");
assert.equal(compareDetail.rows[5].itemF, "0.1");
assert.deepEqual(compareDetail.groups, groups);

const noReSampleDetail = buildCompareDetail({
  groups,
  rows: entrustDetail.rows.filter((row) => row.sampleType !== "再复样"),
});

assert.equal(noReSampleDetail.rows.length, 0, "缺少再复样时不生成比对详情");

console.log("raw material compare detail tests passed");
