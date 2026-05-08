<template>
  <imc-dialog
    width="960px"
    :title="dialogTitle"
    class="maintenance-dialog"
    destroy-on-close
  >
    <el-form
      ref="form"
      :model="form"
      :rules="rules"
      label-width="90px"
      size="small"
      class="maintenance-form"
      v-loading="detailLoading"
    >
      <el-row :gutter="16">
        <el-col
          v-for="column in topColumns"
          :key="column.fieldEnName"
          :span="column.span || 12"
        >
          <el-form-item
            :label="column.fieldName"
            :prop="column.fieldEnName"
            :required="column.required"
          >
            <template v-if="column.type === 'select'">
              <el-select
                v-model="form[column.fieldEnName]"
                style="width: 100%"
                :multiple="!!column.attrs.multiple"
                :collapse-tags="!!column.attrs['collapse-tags']"
                :filterable="!!column.attrs.filterable"
                :clearable="column.attrs.clearable !== false"
                :placeholder="column.attrs.placeholder"
                :popper-append-to-body="false"
                @change="handleTopFieldChange(column, $event)"
              >
                <el-option
                  v-for="item in column.attrs.options || []"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </template>
            <template v-else>
              <el-input
                v-model.trim="form[column.fieldEnName]"
                style="width: 100%"
                :placeholder="column.attrs.placeholder"
                :type="column.attrs.type || 'text'"
                :rows="column.attrs.rows"
                :disabled="column.attrs.disabled"
                :clearable="column.attrs.clearable !== false"
                :resize="column.attrs.resize"
              />
            </template>
          </el-form-item>
        </el-col>

        <el-col :span="24">
          <div class="detail-section">
            <div class="section-title">偏差维护信息</div>

            <el-table
              ref="detailTable"
              :data="detailRows"
              border
              size="small"
              class="detail-table"
            >
              <el-table-column
                v-for="column in detailColumns"
                :key="column.fieldEnName"
                :prop="column.fieldEnName"
                :label="column.fieldName"
                :align="column.align || 'center'"
                :min-width="column.columnWidth || 140"
              >
                <template slot-scope="{ row }">
                  <template v-if="column.fieldEnName === 'itemCode'">
                    <el-select
                      v-model="row.itemCode"
                      style="width: 100%"
                      :filterable="!!column.attrs.filterable"
                      :clearable="column.attrs.clearable !== false"
                      :placeholder="column.attrs.placeholder"
                      :popper-append-to-body="false"
                      @change="handleProjectChange(row, $event)"
                    >
                      <el-option
                        v-for="item in projectOptions"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      />
                    </el-select>
                  </template>

                  <template v-else>
                    <el-input
                      v-model.trim="row[column.fieldEnName]"
                      style="width: 100%"
                      :placeholder="column.attrs.placeholder"
                      :disabled="column.attrs.disabled"
                      :clearable="column.attrs.clearable !== false"
                    />
                  </template>
                </template>
              </el-table-column>

              <el-table-column label="操作" width="140" align="center" fixed="right">
                <template slot-scope="{ $index }">
                  <el-button type="text" size="small" @click.stop="handleInsertRow($index)">
                    追加
                  </el-button>
                  <span class="action-split">|</span>
                  <el-button
                    type="text"
                    size="small"
                    class="danger-action"
                    @click.stop="handleRemoveRow($index)"
                  >
                    删除
                  </el-button>
                </template>
              </el-table-column>

              <template slot="append">
                <div class="detail-append-row" @click="handleAppendRow">
                  +
                </div>
              </template>
            </el-table>
          </div>
        </el-col>

        <el-col :span="24">
          <el-form-item label="备注" prop="remark" class="remark-item">
            <el-input
              v-model.trim="form.remark"
              type="textarea"
              :rows="3"
              resize="none"
              placeholder="请输入"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseDialog, BaseForm } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import {
  createDefaultDialogForm,
  createDialogDetailColumns,
  createDialogTopColumns,
  createEmptyDetailRow,
} from "./data.js";
import {
  ComparisonMethodEnum,
  formatToleranceText,
} from "@/constants/qualityControlManagementCompositionAllowableDeviation";
import {
  getCompositionAllowableDeviationItemApi,
  saveCompositionAllowableDeviationApi,
} from "@/api/qualityControlManagement/compositionAllowableDeviation";

function clonePlain(value) {
  return JSON.parse(JSON.stringify(value ?? {}));
}

function splitTextList(value) {
  return String(value || "")
    .split(/[、,，]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default {
  name: "CompositionAllowableDeviationMaintenanceDialog",
  mixins: [BaseDialog, BaseForm],
  props: {
    mode: {
      type: String,
      default: "add",
    },
    record: {
      type: Object,
      default: () => null,
    },
    materialOptions: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      form: createDefaultDialogForm(),
      detailRows: [createEmptyDetailRow()],
      detailLoading: false,
      rowSeq: 0,
      rules: makeRequiredRules({
        comparisonMethod: "请选择比对类型",
        materialCode: "请选择物料名称",
        comparisonLabCodes: "请选择实验室",
        testEquipmentCode: "请选择设备",
      }),
    };
  },
  computed: {
    dialogTitle() {
      return this.mode === "edit" ? "编辑成分允许偏差" : "新增成分允许偏差";
    },
    topColumns() {
      return createDialogTopColumns(this.materialOptions);
    },
    detailColumns() {
      return createDialogDetailColumns();
    },
    projectOptions() {
      const firstColumn = this.detailColumns[0];
      return Array.isArray(firstColumn?.attrs?.options) ? firstColumn.attrs.options : [];
    },
  },
  methods: {
    nextRowKey() {
      this.rowSeq += 1;
      return `detail-row-${Date.now()}-${this.rowSeq}`;
    },
    createDetailRow(seed = {}) {
      return {
        __rowKey: seed.__rowKey || this.nextRowKey(),
        ...createEmptyDetailRow(seed),
      };
    },
    resetForm() {
      const nextForm = createDefaultDialogForm();
      const record = this.record ? clonePlain(this.record) : {};

      if (record.materialCode) {
        nextForm.materialCode = record.materialCode;
        nextForm.materialName = this.resolveMaterialLabel(record.materialCode) || record.materialName || "";
      }

      if (record.comparisonMethod) {
        nextForm.comparisonMethod = record.comparisonMethod;
      }

      if (record.comparisonLab) {
        nextForm.comparisonLabCodes = splitTextList(record.comparisonLab);
        nextForm.comparisonLab = record.comparisonLab || "";
      }

      if (record.testEquipment) {
        nextForm.testEquipmentCode = record.testEquipment;
        nextForm.testEquipment = record.testEquipment;
      }

      if (record.remark) {
        nextForm.remark = record.remark;
      }

      if (this.mode === "edit" && this.record) {
        nextForm.id = this.record.id || "";
        nextForm.comparisonMethod = this.record.comparisonMethod || ComparisonMethodEnum.LABORATORY_IN;
        nextForm.materialCode = this.record.materialCode || "";
        nextForm.materialName = this.resolveMaterialLabel(nextForm.materialCode) || this.record.materialName || "";
        nextForm.comparisonLabCodes = splitTextList(this.record.comparisonLab);
        nextForm.comparisonLab = this.record.comparisonLab || "";
        nextForm.testEquipmentCode = this.record.testEquipment || "";
        nextForm.testEquipment = this.record.testEquipment || "";
        nextForm.remark = this.record.remark || "";
      }

      this.form = nextForm;
      this.detailRows = [this.createDetailRow()];
    },
    resolveMaterialLabel(code) {
      const matched = this.materialOptions.find((item) => String(item.value) === String(code));
      return matched ? matched.label : "";
    },
    normalizeDetailRow(row = {}, index = 0) {
      return this.createDetailRow({
        ...clonePlain(row),
        __rowKey: row.id ? `detail-row-${row.id}` : `detail-row-${index + 1}`,
        tolerance: row.tolerance || formatToleranceText(row),
      });
    },
    async loadDetailRows() {
      if (!this.record?.id) {
        return;
      }

      this.detailLoading = true;
      try {
        await callWithErrorMsg(getCompositionAllowableDeviationItemApi, this.record.id, (data) => {
          const rows = Array.isArray(data) ? data : [];
          const normalizedRows = rows.map((row, index) => this.normalizeDetailRow(row, index));
          this.detailRows = normalizedRows.length ? normalizedRows : [this.createDetailRow()];
        });
      } finally {
        this.detailLoading = false;
      }
    },
    onShow() {
      this.resetForm();
      this.$nextTick(() => {
        this.$refs.form && this.$refs.form.clearValidate();
      });

      if (this.mode === "edit") {
        this.loadDetailRows();
      }
    },
    handleTopFieldChange(column, value) {
      if (column.fieldEnName === "materialCode") {
        this.form.materialName = this.resolveMaterialLabel(value) || "";
      }

      if (column.fieldEnName === "comparisonLabCodes") {
        this.form.comparisonLab = Array.isArray(value) ? value.join("、") : "";
      }

      if (column.fieldEnName === "testEquipmentCode") {
        this.form.testEquipment = value || "";
      }
    },
    handleProjectChange(row, value) {
      const matched = this.projectOptions.find((item) => String(item.value) === String(value));

      if (!matched) {
        row.itemName = "";
        row.minValue = "";
        row.maxValue = "";
        row.upperDeviation = "";
        row.lowerDeviation = "";
        row.tolerance = "";
        return;
      }

      row.itemName = matched.itemName || matched.label || "";
      row.minValue = matched.minValue || "";
      row.maxValue = matched.maxValue || "";
      row.upperDeviation = matched.upperDeviation || "";
      row.lowerDeviation = matched.lowerDeviation || "";
      row.tolerance = formatToleranceText(matched);
    },
    handleInsertRow(index) {
      const nextRows = this.detailRows.slice();
      nextRows.splice(index + 1, 0, this.createDetailRow());
      this.detailRows = nextRows;
    },
    handleRemoveRow(index) {
      const nextRows = this.detailRows.slice();
      nextRows.splice(index, 1);
      this.detailRows = nextRows.length ? nextRows : [this.createDetailRow()];
    },
    handleAppendRow() {
      this.detailRows = this.detailRows.concat(this.createDetailRow());
    },
    validateDetailRows() {
      if (!Array.isArray(this.detailRows) || !this.detailRows.length) {
        this.$message.warning("请至少维护一条检验项目");
        return false;
      }

      for (let index = 0; index < this.detailRows.length; index += 1) {
        const row = this.detailRows[index];
        const rowLabel = `第${index + 1}条`;

        if (!row.itemCode) {
          this.$message.warning(`${rowLabel}请选择检验项目`);
          return false;
        }
        if (row.minValue === "" || row.minValue === null || row.minValue === undefined) {
          this.$message.warning(`${rowLabel}请确认Min值`);
          return false;
        }
        if (row.maxValue === "" || row.maxValue === null || row.maxValue === undefined) {
          this.$message.warning(`${rowLabel}请确认Max值`);
          return false;
        }
        if (row.upperDeviation === "" || row.upperDeviation === null || row.upperDeviation === undefined) {
          this.$message.warning(`${rowLabel}请填写上偏差`);
          return false;
        }
        if (row.lowerDeviation === "" || row.lowerDeviation === null || row.lowerDeviation === undefined) {
          this.$message.warning(`${rowLabel}请填写下偏差`);
          return false;
        }
      }

      return true;
    },
    buildSavePayload() {
      const materialName = this.resolveMaterialLabel(this.form.materialCode) || this.form.materialName || "";
      const detailRows = this.detailRows.map((row) => ({
        itemCode: row.itemCode,
        itemName: row.itemName,
        minValue: row.minValue,
        maxValue: row.maxValue,
        upperDeviation: row.upperDeviation,
        lowerDeviation: row.lowerDeviation,
        tolerance: row.tolerance || formatToleranceText(row),
      }));

      return {
        ...clonePlain(this.form),
        materialName,
        comparisonLab: Array.isArray(this.form.comparisonLabCodes)
          ? this.form.comparisonLabCodes.join("、")
          : this.form.comparisonLab || "",
        testEquipment: this.form.testEquipmentCode || this.form.testEquipment || "",
        item: detailRows,
      };
    },
    async doSave() {
      if (!this.validateDetailRows()) {
        return;
      }

      const payload = this.buildSavePayload();
      await callWithErrorMsg(saveCompositionAllowableDeviationApi, payload, () => {
        this.$message.success(this.mode === "edit" ? "编辑成功" : "新增成功");
        this.$emit("success");
        this.handleClose();
      });
    },
  },
};
</script>

<style scoped lang="scss">
.maintenance-form {
  min-width: 0;
}

.detail-section {
  margin-bottom: 16px;
}

.section-title {
  margin: 2px 0 10px;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

.detail-table {
  width: 100%;
}

.detail-append-row {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 34px;
  border-top: 1px solid #ebeef5;
  color: #409eff;
  cursor: pointer;
  user-select: none;
}

.detail-append-row:hover {
  background: #f5f7fa;
}

.action-split {
  margin: 0 8px;
  color: #dcdfe6;
}

.danger-action {
  color: #f56c6c;
}

.remark-item {
  margin-bottom: 0;
}

::v-deep .el-form-item__label {
  line-height: 32px;
}

::v-deep .el-table__body-wrapper {
  overflow-x: auto;
}
</style>
