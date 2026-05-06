export const reviewFieldMap = {
  entrustmentCode: "entrustCode",
  steelGrade: "grade",
  testCategory: "experimentType",
  samplePreparationCode: "makeupCode",
  coilNumber: "coilNo",
  batchNo: "batchNo",
  productionLine: "productionLine",
  testCode: "testCode",
  thickness: "thickness",
  retentionFlag: "retentionFlag",
  testStatus: "testStatus",
  testResult: "testResult",
};

export const reviewFieldAliasMap = Object.entries(reviewFieldMap).reduce((aliasMap, [sourceField, targetField]) => {
  aliasMap[targetField] = sourceField;
  return aliasMap;
}, {});

export const reviewProjectValues = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

export const reviewAuditStatus = {
  PENDING: "0",
  APPROVED: "1",
  REJECTED: "2",
};

export default {
  reviewFieldMap,
  reviewFieldAliasMap,
  reviewProjectValues,
  reviewAuditStatus,
};
