<template>
  <div class="sub-inspection-work">
    <div v-if="tableData.length" class="sub-inspection-work__table">
      <vxe-table
        border
        resizable
        keep-source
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
          <template #default="{ row }">
            <div class="sample-info-card">
              <div
                v-if="row.sampleInfoLines && row.sampleInfoLines.length"
                class="sample-info-card"
              >
                <div class="sample-info-card__title">{{ sampleTitle }}</div>
                <div
                  v-for="item in row.sampleInfoLines"
                  :key="item.label"
                >
                  <span v-if="item.label" class="sample-info-card__label"
                    >{{ item.label }}:</span
                  >
                  <div v-for="e in item._fullValue" :key="e.label">
                    <span>{{ e.label }}:</span>
                    <span>{{ e.value }}</span>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </vxe-table-column>
        
        <vxe-table-column
          field="fixedA07-01"
          title="试验机编号"
          width="150"
          fixed="left"
          align="center"
          header-align="center"
        >
          <template #default="{ row }">
            <el-input
              :value="machineCodeValue"
              placeholder="请输入"
              clearable
              @input="handleMachineCodeInput"
            />
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="rowLabel"
          title=""
          width="150"
          fixed="left"
          align="center"
          header-align="center"
        >
          <template #default="{ row }">
            <span
              class="row-label"
              :class="row.rowKey === 'standard' ? 'row-label--standard' : ''"
            >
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
              <span v-if="row.rowKey === 'standard'" class="cell-text">
                {{ getStandardDisplayValue(row, column) }}
              </span>
              <div v-else-if="isEditable(row, column)" class="cell-editor">
                <el-select
                  v-if="isPassFailResult(row)"
                  :value="row[column.field]"
                  class="cell-editor__control"
                  placeholder="请选择"
                  @input="handleCellInput(row, column, $event)"
                >
                  <el-option
                    v-for="option in passFailOptions"
                    :key="option.value"
                    :label="option.label"
                    :value="option.value"
                  />
                </el-select>
                <el-input-number
                  v-else-if="isNumberInput(column)"
                  :value="row[column.field]"
                  :controls="false"
                  class="cell-editor__control"
                  placeholder="请输入"
                  @input="handleCellInput(row, column, $event)"
                />
                <el-select
                  v-else-if="getValueType(column) === 2"
                  :value="row[column.field]"
                  class="cell-editor__control"
                  placeholder="请选择"
                  @input="handleCellInput(row, column, $event)"
                >
                  <el-option
                    v-for="option in getPassOptions(column)"
                    :key="option.value"
                    :label="option.name"
                    :value="option.value"
                  />
                </el-select>
                <el-select
                  v-else-if="getValueType(column) === 3"
                  :value="row[column.field]"
                  class="cell-editor__control"
                  multiple
                  placeholder="请选择"
                  @input="handleCellInput(row, column, $event)"
                >
                  <el-option
                    v-for="option in getPassOptions(column)"
                    :key="option.value"
                    :label="option.name"
                    :value="option.value"
                  />
                </el-select>
                <el-input
                  v-else
                  :value="row[column.field]"
                  class="cell-editor__control"
                  :placeholder="placeholderText"
                  clearable
                  @input="handleCellInput(row, column, $event)"
                />
              </div>
              <span v-else class="cell-text">{{
                getCellValue(row, column)
              }}</span>
            </template>
          </vxe-table-column>
        </template>

        <template v-for="group in groupColumns">
          <vxe-table-colgroup
            :key="group.title"
            :title="group.title"
            align="center"
            header-align="center"
          >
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
                  <span v-if="row.rowKey === 'standard'" class="cell-text">
                    {{ getStandardDisplayValue(row, column) }}
                  </span>
<div v-else-if="isEditable(row, column)" class="cell-editor">
                     <el-select
                       v-if="isPassFailResult(row)"
                       :value="row[column.field]"
                       class="cell-editor__control"
                       placeholder="请选择"
                       @input="handleCellInput(row, column, $event)"
                     >
                       <el-option
                         v-for="option in passFailOptions"
                         :key="option.value"
                         :label="option.label"
                         :value="option.value"
                       />
                     </el-select>
                     <el-input-number
                       v-else-if="isNumberInput(column)"
                       :value="row[column.field]"
                       :controls="false"
                       class="cell-editor__control"
                       placeholder="请输入"
                       @input="handleCellInput(row, column, $event)"
                     />
                     <el-select
                       v-else-if="getValueType(column) === 2"
                       :value="row[column.field]"
                       class="cell-editor__control"
                       placeholder="请选择"
                       @input="handleCellInput(row, column, $event)"
                     >
                       <el-option
                         v-for="option in getPassOptions(column)"
                         :key="option.value"
                         :label="option.name"
                         :value="option.value"
                       />
                     </el-select>
                     <el-select
                       v-else-if="getValueType(column) === 3"
                       :value="row[column.field]"
                       class="cell-editor__control"
                       multiple
                       placeholder="请选择"
                       @input="handleCellInput(row, column, $event)"
                     >
                       <el-option
                         v-for="option in getPassOptions(column)"
                         :key="option.value"
                         :label="option.name"
                         :value="option.value"
                       />
                     </el-select>
                     <el-input
                       v-else
                       :value="row[column.field]"
                       class="cell-editor__control"
                       :placeholder="placeholderText"
                       clearable
                       @input="handleCellInput(row, column, $event)"
                     />
                   </div>
                  <span v-else class="cell-text">{{
                    getCellValue(row, column)
                  }}</span>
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
import { transformSubInspectionWorkRow, buildInitialResultValues } from "./SubInspectionWorkData";
import { uploadInspectionWorkFileApi } from "@/api/inspectWorkSetting/fnalProductInspection/physics/heatRollInspectionWork";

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
    rowId: {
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
      metallographicReportFileIds: [],
      photoFileList: [],
      photoFileIds: [],
      uploadForm: {},
      rangeTypeMap: {
        0: '<',
        1: '≤',
        2: '='
      },
      passFailOptions: [
        { label: "合格", value: "1" },
        { label: "不合格", value: "0" },
      ],
      isBendTest: false,
    };
  },
  computed: {
    machineCodeValue() {
      const resultRow = this.tableData.find((item) => item.rowKey === "result");
      return resultRow?.["fixedA07-01"] ?? "";
    },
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
        this.isBendTest = transformed.isBendTest || false;

        const initValues = buildInitialResultValues(value);
        if (Object.keys(initValues).length > 0) {
          this.$emit('init-data', { rowId: this.rowId, values: initValues });
        }
      },
    },
  },
  methods: {
    handleCellInput(row, column, value) {
      row[column.field] = value;
      this.$emit('data-change', {
        rowId: this.rowId,
        projectCode: column.field,
        resultValue: value,
      });
    },
    handleMachineCodeInput(value) {
      const resultRow = this.tableData.find((item) => item.rowKey === "result");
      if (resultRow) {
        resultRow["fixedA07-01"] = value;
      }

      this.$emit("data-change", {
        rowId: this.rowId,
        projectCode: "fixedA07-01",
        resultValue: value,
      });
    },
    spanMethod({ rowIndex, row, column }) {
      if (column.field === 'sampleInfo') {
        if (rowIndex === 0) {
          return { rowspan: 4, colspan: 1 };
        }
        return { rowspan: 0, colspan: 0 };
      }
      if (column.field === "fixedA07-01") {
        if (rowIndex === 0) {
          return { rowspan: this.tableData.length, colspan: 1 };
        }
        return { rowspan: 0, colspan: 0 };
      }
      return { rowspan: 1, colspan: 1 };
    },
    isEditable(row, column) {
      if (!column || !column.editable) return false;
      if (column.isCalculated) return false;
      if (this.isPassFailResult(row)) return true;
      return row.rowKey === "result";
    },
    isPassFailResult(row) {
      return row.rowKey === "result" && row.isPassFail === true;
    },
    getCellValue(row, column) {
      const value = row[column.field];
      return value === null || value === undefined ? "" : String(value);
    },
    getColumnSource(column) {
      return column.source || {};
    },
    getValueType(column) {
      const source = this.getColumnSource(column);
      return source.valueType || 0;
    },
    getPassOptions(column) {
      const source = this.getColumnSource(column);
      const passOptions = source.passOptions;
      if (!passOptions) return [];
      try {
        return JSON.parse(passOptions);
      } catch {
        return [];
      }
    },
    isNumberInput(column) {
      const valueType = this.getValueType(column);
      return valueType === 0 || valueType === 4;
    },
    formatStandardRange(column) {
      const source = this.getColumnSource(column);
      const lowOpsType = this.rangeTypeMap[source.lowOpsType] || '<';
      const upOpsType = this.rangeTypeMap[source.upOpsType] || '<';
      return `${source.lowOpsValue}${lowOpsType}xx${upOpsType}${source.upOpsValue}`;
    },
    getStandardDisplayValue(row, column) {
      const source = this.getColumnSource(column);
      const valueType = source.valueType || 0;

      if (valueType === 4) {
        return this.formatStandardRange(column);
      }

      if (valueType === 2 || valueType === 3) {
        return source.valueText || '';
      }

      const value = row[column.field];
      return value === null || value === undefined ? '' : String(value);
    },
    rowClassName({ row }) {
      if (row.rowKey === "sampleCode") return "is-sample-code-row";
      if (row.rowKey === "standard") return "is-standard-row";
      if (row.rowKey === "result") return "is-result-row";
      return "is-revision-row";
    },
    handleMetallographicReportChange(file, fileList) {
      this.doUploadFile(
        file.raw,
        this.metallographicReportFileIds,
        (uploadedId, url) => {
          file.__fileId = uploadedId;
          const idx = fileList.findIndex((f) => f.uid === file.uid);
          if (idx > -1) {
            fileList[idx].url = url;
          }
          this.$emit("file-change", {
            rowId: this.rowId,
            type: "metallographic",
            fileIds: [...this.metallographicReportFileIds],
          });
        },
      );
      this.metallographicReportFileList = fileList;
    },
    handleMetallographicReportRemove(file, fileList) {
      const fileId = file.__fileId || file.raw?.__fileId;
      if (fileId !== null && fileId !== undefined) {
        const idx = this.metallographicReportFileIds.indexOf(fileId);
        if (idx > -1) {
          this.metallographicReportFileIds.splice(idx, 1);
        }
      }
      this.metallographicReportFileList = fileList;
      this.$emit("file-change", {
        rowId: this.rowId,
        type: "metallographic",
        fileIds: [...this.metallographicReportFileIds],
      });
    },
    handlePhotoChange(file, fileList) {
      this.doUploadFile(file.raw, this.photoFileIds, (uploadedId, url) => {
        file.__fileId = uploadedId;
        const idx = fileList.findIndex((f) => f.uid === file.uid);
        if (idx > -1) {
          fileList[idx].url = url;
        }
        this.$emit("file-change", {
          rowId: this.rowId,
          type: "photo",
          fileIds: [...this.photoFileIds],
        });
      });
      this.photoFileList = fileList;
    },
    handlePhotoRemove(file, fileList) {
      const fileId = file.__fileId || file.raw?.__fileId;
      if (fileId !== null && fileId !== undefined) {
        const idx = this.photoFileIds.indexOf(fileId);
        if (idx > -1) {
          this.photoFileIds.splice(idx, 1);
        }
      }
      this.photoFileList = fileList;
      this.$emit("file-change", {
        rowId: this.rowId,
        type: "photo",
        fileIds: [...this.photoFileIds],
      });
    },
    doUploadFile(fileRaw, fileIdsArray, onSuccess) {
      uploadInspectionWorkFileApi(fileRaw)
        .then((res) => {
          if (res.data.data?.id) {
            fileIdsArray.push(res.data.data.id);
            if (onSuccess) {
              onSuccess(res.data.data.id, res.data.data.url);
            }
          }
        })
        .catch((err) => {
          console.error("文件上传失败", err);
        });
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

.sample-info-card__merged-text {
  margin: 0;
  padding: 0;
  font-family: inherit;
  font-size: 12px;
  line-height: 1.4;
  white-space: pre-wrap;
  word-break: break-all;
  color: #606266;
}

.sample-info-card--merged {
  display: block;
  justify-content: flex-start;
}

.sample-info-card--merged .sample-info-card__merged-text {
  display: block;
  width: 100%;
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

// :deep(.vxe-body--row.is-standard-row .vxe-cell) {
//   background: #f5f7fa;
// }

// :deep(.vxe-body--row.is-sample-code-row .vxe-cell) {
//   background: #f5f7fa;
// }

// :deep(.vxe-body--row.is-result-row .vxe-cell) {
//   background: #fff;
// }

// :deep(.vxe-body--row.is-revision-row .vxe-cell) {
//   background: #fafafa;
// }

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
