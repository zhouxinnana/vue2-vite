<template>
  <div class="table-export-demo">
    <div class="page-header">
      <div>
        <h2>Excel 表格导入导出测试</h2>
        <p>基于 ExcelJS 生成一二级中文表头、字段 code 行和下拉选项限制，并支持导入后回填页面表格。</p>
      </div>
      <div class="toolbar">
        <el-button type="primary" icon="el-icon-download" @click="handleExportData">
          导出当前数据
        </el-button>
        <el-button icon="el-icon-document" @click="handleExportTemplate">
          导出空模板
        </el-button>
        <el-upload
          class="upload-button"
          action=""
          accept=".xlsx"
          :show-file-list="false"
          :before-upload="handleImportFile"
        >
          <el-button type="success" icon="el-icon-upload2">导入 Excel</el-button>
        </el-upload>
      </div>
    </div>

    <el-alert
      title="导入说明：第 1 行为一级表头，第 2 行为中文字段名，第 3 行为 code 编码，导入解析以 code 行为准。"
      type="info"
      show-icon
      :closable="false"
      class="notice"
    />

    <el-table :data="tableData" border stripe style="width: 100%">
      <el-table-column type="index" label="序号" width="70" align="center" />
      <el-table-column
        v-for="group in tableColumns"
        :key="group.label"
        :label="group.label"
        align="center"
      >
        <el-table-column
          v-for="column in group.children"
          :key="column.prop"
          :prop="column.prop"
          :label="column.label"
          :min-width="column.minWidth || column.width * 8"
          :align="column.align || 'center'"
        />
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import {
  createTableWorkbook,
  downloadWorkbook,
  parseTableWorkbook,
  readWorkbookFromFile,
} from "@/utils/excelTableTransfer";

const SHEET_NAME = "导入导出测试";

export default {
  name: "TableExportDemo",
  data() {
    return {
      tableColumns: [
        {
          label: "基础信息",
          children: [
            { label: "物料名称", code: "materialName", prop: "materialName", width: 18, required: true },
            { label: "批号", code: "batchNo", prop: "batchNo", width: 18 },
            {
              label: "判定结果",
              code: "judgementResult",
              prop: "judgementResult",
              width: 16,
              required: true,
              options: ["合格", "不合格", "待判定"],
            },
          ],
        },
        {
          label: "检验信息",
          children: [
            { label: "检验项目", code: "inspectionItem", prop: "inspectionItem", width: 18, required: true },
            { label: "检验值", code: "inspectionValue", prop: "inspectionValue", width: 14 },
            {
              label: "检验状态",
              code: "inspectionStatus",
              prop: "inspectionStatus",
              width: 16,
              options: ["未开始", "检验中", "已完成"],
            },
          ],
        },
      ],
      tableData: [
        {
          materialName: "PB粉",
          batchNo: "B20260520001",
          judgementResult: "合格",
          inspectionItem: "碳含量",
          inspectionValue: "0.35",
          inspectionStatus: "已完成",
        },
        {
          materialName: "麦克粉",
          batchNo: "B20260520002",
          judgementResult: "待判定",
          inspectionItem: "硅含量",
          inspectionValue: "0.20",
          inspectionStatus: "检验中",
        },
      ],
    };
  },
  methods: {
    async handleExportData() {
      const workbook = createTableWorkbook(this.tableColumns, this.tableData, { sheetName: SHEET_NAME });
      await downloadWorkbook(workbook, "Excel表格导出测试.xlsx");
      this.$message.success("当前数据导出成功");
    },
    async handleExportTemplate() {
      const workbook = createTableWorkbook(this.tableColumns, [], { sheetName: SHEET_NAME });
      await downloadWorkbook(workbook, "Excel表格导入模板.xlsx");
      this.$message.success("空模板导出成功");
    },
    async handleImportFile(file) {
      try {
        const workbook = await readWorkbookFromFile(file);
        const { data, errors } = parseTableWorkbook(workbook, this.tableColumns, { sheetName: SHEET_NAME });

        if (errors.length > 0) {
          this.$alert(this.formatImportErrors(errors), "导入校验失败", {
            type: "error",
            dangerouslyUseHTMLString: true,
          });
          return false;
        }

        this.tableData = data;
        this.$message.success(`导入成功，共 ${data.length} 条数据`);
      } catch (error) {
        this.$message.error(`导入失败：${error.message || "文件解析异常"}`);
      }

      return false;
    },
    formatImportErrors(errors) {
      return errors
        .slice(0, 10)
        .map((error) => `第 ${error.rowNumber} 行 ${error.label || ""}：${error.message}`)
        .join("<br>");
    },
  },
};
</script>

<style scoped>
.table-export-demo {
  padding: 24px;
}

.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
  padding: 20px;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  background: #fff;
}

.page-header h2 {
  margin: 0 0 8px;
  color: #303133;
  font-size: 22px;
}

.page-header p {
  margin: 0;
  color: #606266;
  line-height: 1.6;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

.toolbar .el-button + .el-button,
.toolbar .upload-button {
  margin-left: 0;
}

.notice {
  margin-bottom: 16px;
}

@media (max-width: 768px) {
  .table-export-demo {
    padding: 12px;
  }

  .page-header {
    display: block;
  }

  .toolbar {
    display: block;
    margin-top: 14px;
  }

  .toolbar .el-button,
  .toolbar .upload-button {
    width: 100%;
    margin-top: 10px;
  }

  .toolbar .upload-button ::v-deep .el-upload,
  .toolbar .upload-button ::v-deep .el-button {
    width: 100%;
  }
}
</style>
