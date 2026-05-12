<template>
  <div class="sub-inspection-work">
    <div v-if="tableData.length" class="sub-inspection-work__table">
      <vxe-table
        border
        resizable
        keep-source
        show-overflow
        :data="tableData"
        :span-method="spanMethod"
        :row-class-name="rowClassName"
      >
        <vxe-table-column
          field="sampleInfo"
          title=""
          width="180"
          fixed="left"
          align="center"
          header-align="center"
        >
          <template #default="{ row, rowIndex }">
            <div v-if="rowIndex === 0" class="sample-info-card">
              <div class="sample-info-card__title">{{ sampleTitle }}</div>
              <div v-for="item in row.sampleInfoLines" :key="item.label" class="sample-info-card__line">
                <span class="sample-info-card__label">{{ item.label }}:</span>
                <span class="sample-info-card__value">{{ item.value }}</span>
              </div>
            </div>
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="rowLabel"
          title=""
          width="120"
          fixed="left"
          align="center"
          header-align="center"
        >
          <template #default="{ row }">
            <span class="row-label" :class="row.rowKey === 'standard' ? 'row-label--standard' : ''">
              {{ row.rowLabel }}
            </span>
          </template>
        </vxe-table-column>

        <template v-for="column in flatColumns">
          <vxe-table-column
            :key="column.field"
            :field="column.field"
            :title="column.title"
            :width="column.width"
            :min-width="column.minWidth"
            align="center"
            header-align="center"
          >
            <template #default="{ row }">
              <div v-if="isEditable(row, column)" class="cell-editor">
                <el-input
                  v-model="row[column.field]"
                  class="cell-editor__control"
                  :placeholder="placeholderText"
                  clearable
                />
              </div>
              <span v-else class="cell-text">{{ getCellValue(row, column) }}</span>
            </template>
          </vxe-table-column>
        </template>

        <template v-for="group in groupColumns">
          <vxe-table-colgroup :key="group.title" :title="group.title" align="center" header-align="center">
            <template v-for="column in group.children">
              <vxe-table-column
                :key="column.field"
                :field="column.field"
                :title="column.title"
                :width="column.width"
                :min-width="column.minWidth"
                align="center"
                header-align="center"
              >
                <template #default="{ row }">
                  <div v-if="isEditable(row, column)" class="cell-editor">
                    <el-input
                      v-model="row[column.field]"
                      class="cell-editor__control"
                      :placeholder="placeholderText"
                      clearable
                    />
                  </div>
                  <span v-else class="cell-text">{{ getCellValue(row, column) }}</span>
                </template>
              </vxe-table-column>
            </template>
          </vxe-table-colgroup>
        </template>
      </vxe-table>
    </div>

    <div v-else class="sub-inspection-work__empty">{{ emptyText }}</div>

    <div v-if="inspectType === '1'" class="upload-section">
      <el-form :model="uploadForm" label-width="120px">
        <el-form-item label="金相检验报告" class="upload-form-item">
          <el-upload
            action="#"
            accept=".pdf,.jpg"
            :auto-upload="false"
            :file-list="metallographicReportFileList"
            :on-change="handleMetallographicReportChange"
            :on-remove="handleMetallographicReportRemove"
            class="upload-component"
          >
            <el-button size="small" type="primary">上传文件</el-button>
            <span class="upload-hint">支持 pdf、jpg 格式</span>
          </el-upload>
        </el-form-item>

        <el-form-item label="照片上传" class="upload-form-item">
          <el-upload
            action="#"
            accept=".jpg"
            :auto-upload="false"
            :file-list="photoFileList"
            :on-change="handlePhotoChange"
            :on-remove="handlePhotoRemove"
            list-type="picture-card"
            class="upload-component"
          >
            <i class="el-icon-plus"></i>
          </el-upload>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
import { transformSubInspectionWorkRow } from "./SubInspectionWorkData";

export default {
  name: "SubInspectionWork",
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
    inspectType: {
      type: [String, Number],
      default: "",
    },
  },
  data() {
    return {
      tableData: [],
      flatColumns: [],
      groupColumns: [],
      sampleTitle: "",
      emptyText: "暂无子表数据",
      placeholderText: "请输入",
      metallographicReportFileList: [],
      photoFileList: [],
      uploadForm: {},
    };
  },
  watch: {
    data: {
      immediate: true,
      deep: false,
      handler(value) {
        const transformed = transformSubInspectionWorkRow(value);
        this.tableData = transformed.rows;
        this.flatColumns = transformed.flatColumns;
        this.groupColumns = transformed.groupColumns;
        this.sampleTitle = transformed.sampleTitle;
      },
    },
  },
  methods: {
    spanMethod({ rowIndex, columnIndex }) {
      if (columnIndex !== 0) {
        return [1, 1];
      }
      return rowIndex === 0 ? [this.tableData.length, 1] : [0, 0];
    },
    isEditable(row, column) {
      if (!column || !column.editable) return false;
      if (column.isCalculated) return false;
      return row.rowKey === "result";
    },
    getCellValue(row, column) {
      const value = row[column.field];
      return value === null || value === undefined ? "" : String(value);
    },
    rowClassName({ row }) {
      if (row.rowKey === "sampleCode") return "is-sample-code-row";
      if (row.rowKey === "standard") return "is-standard-row";
      if (row.rowKey === "result") return "is-result-row";
      return "is-revision-row";
    },
    handleMetallographicReportChange(file, fileList) {
      this.metallographicReportFileList = fileList;
    },
    handleMetallographicReportRemove(file, fileList) {
      this.metallographicReportFileList = fileList;
    },
    handlePhotoChange(file, fileList) {
      this.photoFileList = fileList;
    },
    handlePhotoRemove(file, fileList) {
      this.photoFileList = fileList;
    },
  },
};
</script>

<style lang="scss" scoped>
.sub-inspection-work {
  padding-top: 16px;
}

.sub-inspection-work__table {
  width: 100%;
  overflow: auto;
}

.sub-inspection-work__empty {
  margin-top: 12px;
  padding: 16px;
  color: #909399;
  border: 1px dashed #dcdfe6;
  border-radius: 8px;
  background: #fafafa;
}

.sample-info-card {
  min-height: 100%;
  padding: 6px 8px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  text-align: left;
  line-height: 1.2;
}

.sample-info-card__title {
  font-size: 13px;
  font-weight: 600;
  color: #303133;
  text-align: left;
  line-height: 1.2;
}

.sample-info-card__line {
  display: flex;
  align-items: flex-start;
  font-size: 12px;
  line-height: 1.2;
  color: #606266;
  word-break: break-all;
}

.sample-info-card__label {
  flex: none;
}

.sample-info-card__value {
  flex: 1;
  min-width: 0;
}

.row-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 100%;
  padding: 6px 4px;
  box-sizing: border-box;
  color: #303133;
  font-weight: 600;
}

.row-label--standard {
  color: #606266;
}

.cell-text {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 100%;
  padding: 6px 4px;
  box-sizing: border-box;
  color: #606266;
  word-break: break-all;
}

.cell-editor {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  padding: 6px 4px;
  box-sizing: border-box;
}

.cell-editor__control {
  width: 100%;
}

:deep(.vxe-body--row.is-standard-row .vxe-cell) {
  background: #f5f7fa;
}

:deep(.vxe-body--row.is-sample-code-row .vxe-cell) {
  background: #f5f7fa;
}

:deep(.vxe-body--row.is-result-row .vxe-cell) {
  background: #fff;
}

:deep(.vxe-body--row.is-revision-row .vxe-cell) {
  background: #fafafa;
}

:deep(.vxe-body--row .vxe-cell) {
  padding-top: 0;
  padding-bottom: 0;
}

:deep(.vxe-header--column .vxe-cell) {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

:deep(.vxe-header--column .vxe-cell .vxe-cell--title) {
  text-align: center;
}

.upload-section {
  margin-top: 16px;
  padding: 16px;
  background: #f5f7fa;
  border-radius: 8px;
}

.upload-form-item {
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
}

.upload-component {
  display: flex;
  align-items: center;
  gap: 12px;
}

.upload-hint {
  color: #909399;
  font-size: 12px;
}
</style>
