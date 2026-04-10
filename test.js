let originalData = {
  pageData: {
    list: [
      {
        id: "2026020101",
        inspectionMaterialCode: "IM01",
        inspectionMaterialName: "铁矿粉(一级)",
        smallSampleCode: "S260201A",
        smallSampleName: "铁矿粉小样",
        batchTime: null,
        smallSampleReceiptTime: "2026-02-03T10:40:22",
        hasUrgent: null,
        timeout: null,
        sampleInspectionProjectVo: [],
        fileUrls: null,
        sampleInspectionProjectVO: [
          {
            id: "1000000000000015003",
            rawInspectionSampleId: "2026020101",
            inspectionResultVersion: 0,
            isFinalResult: null,
            inspectionProjectCode: "P-Si02",
            inspectionProjectName: "二氧化硅(SiO2)",
            inspectionProjectType: "1",
            submitInAdvanceFlag: "0",
            inspectionResult: "1",
            inspectionRoundingResult: null,
            inspectionMethodCode: "MET-02",
            inspectionMethodName: "重量法",
            judgmentResult: "",
            inspectionStatus: "TEMP_SAVED",
            inspectionAuditStatus: null,
            inspectionRejectReason: "不太能好",
            isEditable: true,
          },
          {
            id: "100000000000039000",
            rawInspectionSampleId: "2026020101",
            inspectionResultVersion: 1,
            isFinalResult: null,
            inspectionProjectCode: "P-TFe",
            inspectionProjectName: "全铁(TFe)",
            inspectionProjectType: "1",
            submitInAdvanceFlag: "1",
            inspectionResult: null,
            inspectionRoundingResult: null,
            inspectionMethodCode: "MET-01",
            inspectionMethodName: "滴定法",
            judgmentResult: null,
            inspectionStatus: "PENDING",
            inspectionAuditStatus: null,
            inspectionRejectReason: null,
            isEditable: false,
          },
        ],
      },
    ],
    count: 1,
  },
  dynamicHeaders: [
    {
      projectCode: "P-SiO2",
      projectName: "二氧化硅(SiO2)",
    },
    {
      projectCode: "P-TFe",
      projectName: "全铁(TFe)",
    },
    {
      projectCode: "H-Iuw",
      projectName: "全局水分(H-Iuw)",
    },
  ],
};

let originalData1 = [
  {
    id: "2026020101",
    inspectionMaterialCode: "IM01",
    inspectionMaterialName: "铁矿粉(一级)",
    smallSampleCode: "S260201A",
    smallSampleName: "铁矿粉小样",
    batchTime: null,
    smallSampleReceiptTime: "2026-02-03T10:40:22",
    hasUrgent: null,
    timeout: null,
    sampleInspectionProjectVo: [],
    fileUrls: null,
    "P-Si02": "",
    "P-TFe": "",
    "H-Iuw": "",
    sampleInspectionProjectVO: [
      {
        id: "1000000000000015003",
        rawInspectionSampleId: "2026020101",
        inspectionResultVersion: 0,
        isFinalResult: null,
        inspectionProjectCode: "P-Si02",
        inspectionProjectName: "二氧化硅(SiO2)",
        inspectionProjectType: "1",
        submitInAdvanceFlag: "0",
        inspectionResult: "1",
        inspectionRoundingResult: null,
        inspectionMethodCode: "MET-02",
        inspectionMethodName: "重量法",
        judgmentResult: "",
        inspectionStatus: "TEMP_SAVED",
        inspectionAuditStatus: null,
        inspectionRejectReason: "不太能好",
        isEditable: true,
      },
      {
        id: "100000000000039000",
        rawInspectionSampleId: "2026020101",
        inspectionResultVersion: 1,
        isFinalResult: null,
        inspectionProjectCode: "P-TFe",
        inspectionProjectName: "全铁(TFe)",
        inspectionProjectType: "1",
        submitInAdvanceFlag: "1",
        inspectionResult: null,
        inspectionRoundingResult: null,
        inspectionMethodCode: "MET-01",
        inspectionMethodName: "滴定法",
        judgmentResult: null,
        inspectionStatus: "PENDING",
        inspectionAuditStatus: null,
        inspectionRejectReason: null,
        isEditable: false,
      },
    ],
  },
];
/**
 * 将 originalData 转换为指定格式
 * 1. 以 dynamicHeaders 为准生成 Key
 * 2. 如果 VO 中不存在对应项目，记录到 missingCodes 字段
 */
function transformWithMissingRegistry(data) {
  const { list } = data.pageData;
  const { dynamicHeaders } = data;

  return list.map(item => {
    // 1. 浅拷贝原始数据
    const newItem = { ...item };
    
    // 2. 初始化一个用于存放“缺失项目”的数组字段
    const missingCodes = [];

    // 3. 遍历动态表头，确保每个 projectCode 都在对象中
    dynamicHeaders.forEach(header => {
      const code = header.projectCode;

      // 在当前行的 VO 数组中查找匹配的 code
      // 注意：此处为精确匹配，'P-SiO2' (字母O) 和 'P-Si02' (数字0) 会被视为不匹配
      const voMatch = item.sampleInspectionProjectVO.find(
        vo => vo.inspectionProjectCode === code
      );

      if (voMatch) {
        // 如果匹配到了，赋值（优先取结果，无结果则为空字符串）
        newItem[code] = voMatch.inspectionResult ?? "";
      } else {
        // 如果没匹配到：
        // a. 依然创建该 Key，赋值为空字符串
        newItem[code] = "";
        // b. 将这个缺失的 code 收集起来
        missingCodes.push(code);
      }
    });

    // 4. 将收集到的缺失项数组赋值给新字段
    newItem.missingCodes = missingCodes;

    return newItem;
  });
}

// 执行转换
const result = transformWithMissingRegistry(originalData);

// 打印查看结果
console.log(result);