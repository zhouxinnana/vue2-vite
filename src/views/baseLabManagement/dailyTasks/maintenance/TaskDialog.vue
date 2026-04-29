<template>
  <imc-dialog :visible="visible" :title="title" width="880px" class="task-dialog">
    <customForm
      ref="form"
      v-model="form"
      :columns="formColumns"
      :span="12"
      :gutter="20"
      label-width="150px"
      @change="handleFormChange"
    >
      <template #cycleRule>
        <div class="cycle-rule-editor">
          <el-select
            v-model="form.cycleType"
            class="cycle-type-select"
            placeholder="请选择"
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
            @change="syncCycleRule"
          />

          <span class="rule-text">{{ cycleFrequencyUnitLabel }}</span>

          <template v-if="form.cycleType !== 'DAY'">
            <el-select
              v-if="form.cycleType === 'WEEK'"
              v-model="form.cycleDate"
              class="cycle-date-select"
              multiple
              collapse-tags
              placeholder="请选择周几"
              @change="syncCycleRule"
            >
              <el-option
                v-for="item in weekDayOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>

            <el-date-picker
              v-else
              v-model="form.cycleDate"
              class="cycle-date-picker"
              type="date"
              value-format="yyyy-MM-dd"
              format="yyyy-MM-dd"
              placeholder="请选择日期"
              @change="syncCycleRule"
            />
          </template>

          <span class="rule-text">频次</span>

          <el-input-number
            v-model="form.cycleCount"
            class="cycle-number"
            :min="1"
            :controls="false"
            @change="syncCycleRule"
          />

          <span class="rule-text">次</span>
        </div>

        <div class="cycle-summary" :class="{ empty: !cycleRuleSummary }">
          {{ cycleRuleSummary || cycleRulePlaceholder }}
        </div>

        <div class="cycle-hint">
          {{ cycleTypeHint }}
        </div>
      </template>

      <template #executionDuration>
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
      </template>

      <template #planRemindHours>
        <div class="inline-unit-field">
          <el-input-number
            v-model="form.planRemindHours"
            :min="0"
            :controls="false"
            class="inline-number"
          />
          <span class="unit-text">h</span>
        </div>
      </template>

      <template #taskRemindHours>
        <div class="inline-unit-field">
          <el-input-number
            v-model="form.taskRemindHours"
            :min="0"
            :controls="false"
            class="inline-number"
          />
          <span class="unit-text">h</span>
        </div>
      </template>
    </customForm>
  </imc-dialog>
</template>

<script>
import { BaseDialog } from "@/mixins";
import customForm from "@/components/custom/custom-form/index.vue";
import { cycleTypeOptions, weekDayOptions } from "@/constants/dailyTasks";
import { taskFormColumns } from "./data";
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

function cloneColumns(columns) {
  return columns.map((column) => ({
    ...column,
    attrs: column.attrs ? { ...column.attrs } : column.attrs,
    rules: Array.isArray(column.rules)
      ? column.rules.map((rule) => ({ ...rule }))
      : column.rules,
  }));
}

export default {
  name: "TaskDialog",
  components: {
    customForm,
  },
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
      formLoading: false,
    };
  },
  computed: {
    formColumns() {
      return cloneColumns(taskFormColumns);
    },
    cycleRuleSummary() {
      return buildCycleRuleSummary(this.form);
    },
    cycleFrequencyUnitLabel() {
      const unitMap = {
        DAY: "天/次",
        WEEK: "周/次",
        MONTH: "月/次",
        YEAR: "年/次",
      };
      return unitMap[this.form.cycleType] || "次";
    },
    cycleRulePlaceholder() {
      return "请完善周期类型、频率、执行日期和频次规则配置";
    },
    cycleTypeHint() {
      const hintMap = {
        DAY: "每天模式不需要选择执行日期，填写频率和频次后会自动生成规则描述。",
        WEEK: "每周模式支持多选周几，适合周一到周日中的多个执行日。",
        MONTH: "每月模式请选择月内的执行日期，例如每月最后一天或具体日期。",
        YEAR: "每年模式请选择对应的执行日期，保存后会生成周期规则。",
      };
      return hintMap[this.form.cycleType] || "";
    },
  },
  methods: {
    onShow() {
      this.title = this.data && this.data.id ? "编辑日常任务" : "新增日常任务";
      this.form = normalizeTaskForm(this.data || {});
      this.$nextTick(() => {
        if (this.$refs.form && this.$refs.form.$refs && this.$refs.form.$refs.formRef) {
          this.$refs.form.$refs.formRef.clearValidate();
        }
      });
    },
    handleFormChange({ column, value }) {
      if (column.fieldEnName === "cycleType") {
        this.handleCycleTypeChange(value);
      }
    },
    handleCycleTypeChange(nextType) {
      if (nextType === "WEEK") {
        this.form.cycleDate = Array.isArray(this.form.cycleDate)
          ? this.form.cycleDate
          : [];
      } else if (nextType === "DAY") {
        this.form.cycleDate = "";
      } else if (Array.isArray(this.form.cycleDate)) {
        this.form.cycleDate = this.form.cycleDate[0] || "";
      }

      this.syncCycleRule();
    },
    syncCycleRule() {
      this.form.cycleRule = buildCycleRuleSummary(this.form);
    },
    async handleSure() {
      if (this.formLoading) return;

      this.syncCycleRule();

      let formState;
      try {
        formState = await this.$refs.form.validate();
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
  }
}

.cycle-rule-editor {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.cycle-type-select {
  width: 120px;
}

.cycle-number {
  width: 110px;
}

.cycle-date-select {
  width: 220px;
}

.cycle-date-picker {
  width: 220px;
}

.rule-text {
  color: #606266;
  white-space: nowrap;
}

.cycle-summary {
  margin-top: 12px;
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

.cycle-hint {
  margin-top: 8px;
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
