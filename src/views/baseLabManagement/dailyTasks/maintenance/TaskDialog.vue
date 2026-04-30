<template>
  <imc-dialog :visible="visible" :title="title" width="1100px" class="task-dialog">
    <el-form
      ref="form"
      :model="form"
      :rules="formRules"
      label-width="150px"
      class="task-form"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="任务名称" prop="taskName">
            <el-input
              v-model="form.taskName"
              placeholder="请输入任务名称"
              clearable
            />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="指派人" prop="assignee">
            <el-select
              v-model="form.assignee"
              placeholder="请选择指派人"
              clearable
              :popper-append-to-body="false"
            >
              <el-option
                v-for="item in assigneeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="所属实验室" prop="laboratory">
            <el-select
              v-model="form.laboratory"
              placeholder="请选择所属实验室"
              clearable
              :popper-append-to-body="false"
            >
              <el-option
                v-for="item in laboratoryOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="任务类别" prop="taskType">
            <el-select
              v-model="form.taskType"
              placeholder="请选择任务类别"
              clearable
              :popper-append-to-body="false"
            >
              <el-option
                v-for="item in taskTypeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="24">
          <el-form-item label="周期规则配置" prop="cycleRule" class="cycle-rule-item">
            <div class="cycle-rule-body">
              <div class="cycle-rule-editor">
                <el-select
                  v-model="form.cycleType"
                  class="cycle-type-select"
                  placeholder="请选择"
                  :popper-append-to-body="false"
                  @change="handleCycleTypeChange"
                >
                  <el-option
                    v-for="item in cycleTypeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>

                <span class="rule-text">每</span>

                <el-input-number
                  v-model="form.cycleFrequency"
                  class="cycle-number"
                  :min="1"
                  :controls="false"
                  placeholder="1"
                  @change="syncCycleRule"
                />

                <span class="rule-text">{{ cycleFrequencySuffixLabel }}</span>

                <template v-if="form.cycleType && form.cycleType !== 'DAY'">
                  <span class="rule-text">{{ cycleDateLabel }}</span>

                  <el-select
                    v-if="form.cycleType === 'WEEK'"
                    v-model="form.cycleDate"
                    class="cycle-date-select"
                    multiple
                    collapse-tags
                    placeholder="请选择周几"
                    clearable
                    :popper-append-to-body="false"
                    @change="syncCycleRule"
                  >
                    <el-option
                      v-for="item in weekDayOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>

                  <el-select
                    v-else-if="form.cycleType === 'MONTH'"
                    v-model="form.cycleDate"
                    class="cycle-date-select"
                    multiple
                    collapse-tags
                    placeholder="请选择日期"
                    clearable
                    :popper-append-to-body="false"
                    @change="syncCycleRule"
                  >
                    <el-option
                      v-for="item in monthDateOptions"
                      :key="`month-${item.value}`"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>

                  <el-date-picker
                    v-else
                    v-model="form.cycleDate"
                    class="cycle-date-picker"
                    type="dates"
                    value-format="yyyy-MM-dd"
                    format="M月d日"
                    placeholder="请选择日期"
                    clearable
                    :popper-append-to-body="false"
                    :picker-options="yearPickerOptions"
                    :default-value="yearPickerDefaultValue"
                    @change="syncCycleRule"
                  />
                </template>

                <el-input-number
                  v-model="form.cycleCount"
                  class="cycle-number"
                  :min="1"
                  :controls="false"
                  placeholder="1"
                  @change="syncCycleRule"
                />

                <span class="rule-text">频次</span>
              </div>

              <div class="cycle-summary" :class="{ empty: !cycleRuleSummary }">
                {{ cycleRuleSummary || cycleRulePlaceholder }}
              </div>

              <div v-if="showMonthWarning" class="cycle-warning">
                提示：31 日在部分月份中不存在，请确认实际生效日期。
              </div>

              <div class="cycle-hint">
                {{ cycleTypeHint }}
              </div>
            </div>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="单次任务执行时长" prop="executionDuration">
            <div class="inline-unit-field">
              <el-input-number
                v-model="form.executionDuration"
                :min="1"
                :controls="false"
                class="inline-number"
                @change="syncCycleRule"
              />
              <span class="unit-text">h</span>
            </div>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="单次任务开始时间" prop="startTime">
            <el-time-picker
              v-model="form.startTime"
              placeholder="请选择开始时间"
              format="HH:mm:ss"
              value-format="HH:mm:ss"
              clearable
              :editable="false"
              :popper-append-to-body="false"
            />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="计划到期提醒" prop="planRemindHours">
            <div class="inline-unit-field">
              <el-input-number
                v-model="form.planRemindHours"
                :min="0"
                :controls="false"
                class="inline-number"
              />
              <span class="unit-text">h</span>
            </div>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="任务到期提醒" prop="taskRemindHours">
            <div class="inline-unit-field">
              <el-input-number
                v-model="form.taskRemindHours"
                :min="0"
                :controls="false"
                class="inline-number"
              />
              <span class="unit-text">h</span>
            </div>
          </el-form-item>
        </el-col>

        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <el-input
              v-model="form.remark"
              type="textarea"
              :rows="3"
              resize="none"
              placeholder="请输入备注"
              clearable
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseDialog } from "@/mixins";
import {
  assigneeOptions,
  laboratoryOptions,
  taskTypeOptions,
  cycleTypeOptions,
  weekDayOptions,
} from "@/constants/dailyTasks";
import {
  buildCycleRuleSummary,
  buildTaskPayload,
  createEmptyTaskForm,
  normalizeTaskForm,
} from "../shared";
import {
  addDailyTaskApi,
  updateDailyTaskApi,
} from "@/api/baseLabManagement/dailyTasks";
import { callWithErrorMsg } from "@/utils";

function createFormRules() {
  return {
    taskName: [{ required: true, message: "请输入任务名称", trigger: "blur" }],
    assignee: [{ required: true, message: "请选择指派人", trigger: "change" }],
    laboratory: [{ required: true, message: "请选择所属实验室", trigger: "change" }],
    taskType: [{ required: true, message: "请选择任务类别", trigger: "change" }],
    cycleRule: [
      {
        required: true,
        message: "请完善周期类型、频率、执行日期和频次规则配置",
        trigger: "change",
      },
    ],
    executionDuration: [
      { required: true, message: "请输入单次任务执行时长", trigger: "change" },
    ],
    startTime: [
      { required: true, message: "请选择单次任务开始时间", trigger: "change" },
    ],
    planRemindHours: [
      { required: true, message: "请输入计划到期提醒", trigger: "change" },
    ],
    taskRemindHours: [
      { required: true, message: "请输入任务到期提醒", trigger: "change" },
    ],
  };
}

function createMonthDateOptions(selectedValues = []) {
  const options = Array.from({ length: 31 }, (_, index) => {
    const value = index + 1;
    return {
      label: String(value),
      value,
    };
  });

  selectedValues.forEach((value) => {
    const exists = options.some((item) => String(item.value) === String(value));
    if (!exists && value !== null && value !== undefined && String(value).trim()) {
      options.push({
        label: String(value),
        value,
      });
    }
  });

  return options;
}

function createYearPickerOptions() {
  const currentYear = new Date().getFullYear();

  return {
    disabledDate(date) {
      return date.getFullYear() !== currentYear;
    },
  };
}

function createYearPickerDefaultValue() {
  const currentYear = new Date().getFullYear();
  return new Date(currentYear, 0, 1);
}

export default {
  name: "TaskDialog",
  mixins: [BaseDialog],
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      form: createEmptyTaskForm(),
      formRules: createFormRules(),
      formLoading: false,
      assigneeOptions,
      laboratoryOptions,
      taskTypeOptions,
      cycleTypeOptions,
      weekDayOptions,
      yearPickerOptions: createYearPickerOptions(),
      yearPickerDefaultValue: createYearPickerDefaultValue(),
    };
  },
  computed: {
    cycleRuleSummary() {
      return buildCycleRuleSummary(this.form);
    },
    cycleFrequencySuffixLabel() {
      if (!this.form.cycleType) {
        return "";
      }

      const unitMap = {
        DAY: "天/次",
        WEEK: "周/次",
        MONTH: "月/次",
        YEAR: "年/次",
      };
      return unitMap[this.form.cycleType] || "次";
    },
    cycleDateLabel() {
      const labelMap = {
        WEEK: "每周",
        MONTH: "每月",
        YEAR: "每年",
      };
      return labelMap[this.form.cycleType] || "";
    },
    monthDateOptions() {
      return createMonthDateOptions(this.form.cycleDate);
    },
    showMonthWarning() {
      if (this.form.cycleType !== "MONTH") {
        return false;
      }

      const values = Array.isArray(this.form.cycleDate) ? this.form.cycleDate : [];
      return values.some((value) => String(value) === "31");
    },
    cycleRulePlaceholder() {
      return "请完善周期类型、频率、执行日期和频次规则配置";
    },
    cycleTypeHint() {
      const hintMap = {
        DAY: "每天模式只需配置间隔和频次，执行日期不展示。",
        WEEK: "每周模式支持多选周一到周日，至少选择一个执行日。",
        MONTH: "每月模式支持选择 1~31 的多个日期，选择 31 日时会提示部分月份可能不存在该日期。",
        YEAR: "每年模式可不选日期，也可以选择多个当前年日期，日期选择器仅限当前年。",
      };
      return hintMap[this.form.cycleType] || "";
    },
  },
  methods: {
    onShow() {
      const isEdit = Boolean(this.data && this.data.id !== undefined && this.data.id !== null && this.data.id !== "");
      this.title = isEdit ? "编辑日常任务" : "新增日常任务";
      this.form = isEdit ? normalizeTaskForm(this.data || {}) : createEmptyTaskForm();

      this.$nextTick(() => {
        if (this.$refs.form) {
          this.$refs.form.clearValidate();
        }
      });
    },
    handleCycleTypeChange(value) {
      if (!value) {
        this.form.cycleFrequency = undefined;
        this.form.cycleDate = [];
        this.form.cycleCount = undefined;
        this.form.cycleRule = "";

        this.$nextTick(() => {
          if (this.$refs.form && this.$refs.form.clearValidate) {
            this.$refs.form.clearValidate("cycleRule");
          }
        });
        return;
      }

      this.form.cycleFrequency = 1;
      this.form.cycleDate = [];
      this.form.cycleCount = 1;
      this.syncCycleRule(false);

      this.$nextTick(() => {
        if (this.$refs.form && this.$refs.form.clearValidate) {
          this.$refs.form.clearValidate("cycleRule");
        }
      });
    },
    syncCycleRule(validate = true) {
      this.form.cycleRule = buildCycleRuleSummary(this.form);

      if (!validate) {
        return;
      }

      this.$nextTick(() => {
        if (this.$refs.form && this.$refs.form.validateField) {
          this.$refs.form.validateField("cycleRule");
        }
      });
    },
    validateForm() {
      return new Promise((resolve, reject) => {
        if (!this.$refs.form) {
          reject(new Error("form not ready"));
          return;
        }

        this.$refs.form.validate((valid) => {
          if (valid) {
            resolve(this.form);
            return;
          }

          reject(new Error("validation failed"));
        });
      });
    },
    async handleSure() {
      if (this.formLoading) return;

      this.syncCycleRule();

      let formState;
      try {
        formState = await this.validateForm();
      } catch (error) {
        return;
      }

      this.formLoading = true;
      try {
        const payload = buildTaskPayload(formState);
        await callWithErrorMsg(
          this.data && this.data.id ? updateDailyTaskApi : addDailyTaskApi,
          payload,
          () => {
            this.$message.success(this.data && this.data.id ? "编辑成功" : "新增成功");
            this.$emit("success", payload);
            this.handleClose();
          },
        );
      } finally {
        this.formLoading = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.task-dialog {
  ::v-deep {
    .el-dialog__body {
      padding-top: 12px;
    }

    .task-form {
      .el-col,
      .el-form-item,
      .el-form-item__content {
        min-width: 0;
      }

      .el-input,
      .el-select,
      .el-date-editor {
        width: 100%;
        min-width: 0;
      }

      .cycle-rule-editor {
        .cycle-type-select {
          width: 96px;
          flex: 0 0 96px;
        }
      }
    }
  }
}

.cycle-rule-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cycle-rule-editor {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 8px;
}

.cycle-number {
  width: 110px;
}

.cycle-date-select {
  width: 220px;
}

.cycle-date-picker {
  width: 240px;
}

.rule-text {
  color: #606266;
  white-space: nowrap;
}

.cycle-summary {
  min-height: 40px;
  border: 1px solid #8bc34a;
  border-radius: 4px;
  background: #eff9e8;
  color: #5f8e23;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  font-weight: 600;
  text-align: center;
  line-height: 1.5;

  &.empty {
    color: #999;
    border-style: dashed;
    background: #fafafa;
  }
}

.cycle-warning {
  color: #e6a23c;
  font-size: 12px;
  line-height: 1.6;
}

.cycle-hint {
  color: #909399;
  font-size: 12px;
  line-height: 1.6;
}

.inline-unit-field {
  display: flex;
  align-items: center;
  gap: 8px;
}

.inline-number {
  width: 180px;
}

.unit-text {
  color: #909399;
  white-space: nowrap;
}
</style>
