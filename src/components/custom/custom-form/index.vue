<template>
  <div class="custom-form">
    <el-form
      ref="formRef"
      :model="formState"
      :label-width="labelWidth"
      :label-suffix="labelSuffix"
      v-bind="$attrs"
    >
      <el-row :gutter="gutter">
        <el-col
          v-for="column in computedColumns"
          :key="column.key"
          :span="column.span || span"
        >
          <el-form-item v-bind="column" :label="column.fieldName">
            <template v-if="column.slotName">
              <slot :name="column.slotName" />
            </template>
            <template v-else>
              <slot :name="column.valueSlot" :column="column">
                <component
                  :is="componentMapping[column.type || 'input']"
                  v-model="formState[column.fieldEnName]"
                  :value="formState[column.fieldEnName]"
                  style="width: 100%"
                  v-bind="column.attrs"
                  @input="
                    !column.type || column.type === 'input'
                      ? handleChange($event, column)
                      : null
                  "
                  @change="
                    column.type && column.type !== 'input'
                      ? handleChange($event, column)
                      : null
                  "
                  @selection="
                    column.type && column.type !== 'input'
                      ? $emit('selection', { selection: $event, column })
                      : null
                  "
                />
              </slot>
            </template>
          </el-form-item>
        </el-col>
        <el-col :span="lastSpan">
          <slot name="last" />
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import customSelect from "@/components/custom/custom-select/index.vue";
import customRadio from "@/components/custom/custom-radio/index.vue";
import customCheckbox from "@/components/custom/custom-checkbox/index.vue";
import customSwitch from "@/components/custom/custom-switch/index.vue";
import { isValue, setColumnDefault } from "@/utils/index.js";

const setRules = (column) => {
  if (!column.rules) {
    if (column.attrs.multiple) {
      column.rules = {
        required: column.required,
        validator: (rule, value, callback) => {
          if (!Array.isArray(value) || value.length === 0) {
            callback(new Error(column.attrs.placeholder));
          } else {
            callback();
          }
        },
      };
    } else {
      column.rules = {
        required: column.required,
        validator: (rule, value, callback) => {
          if (value === "" || value === undefined || value === null) {
            callback(new Error(column.attrs.placeholder));
          } else {
            callback();
          }
        },
      };
    }
  }
};

const selectTypes = ["select", "radio", "checkbox", "switch"];
const inputTypes = [undefined, "input", "number"];

export default {
  name: "CustomForm",
  props: {
    value: {
      type: Object,
      default: () => ({}),
    },
    gutter: {
      type: Number,
      default: 20,
    },
    span: {
      type: Number,
      default: 6,
    },
    columns: {
      type: Array,
      default: () => [],
    },
    labelWidth: {
      type: String,
      default: "80px",
    },
    isSearch: {
      type: Boolean,
      default: false,
    },
    labelSuffix: {
      type: String,
      default: ":",
    },
    props: {
      type: Object,
      default: () => ({
        value: "id",
        label: "name",
      }),
    },
  },
  data() {
    return {
      componentMapping: {
        input: "el-input",
        select: customSelect,
        radio: customRadio,
        checkbox: customCheckbox,
        switch: customSwitch,
        number: "el-input-number",
        datePicker: "el-date-picker",
        timePicker: "el-time-picker",
      },
      formKey: 0,
      lastSpan: 0,
    };
  },
  computed: {
    computedColumns() {
      const showColumns = this.columns.filter((column) => {
        return column.isHide === false || column.isHide === undefined;
      });

      showColumns.forEach((column) => {
        column.key = `custom_${column.id || column.fieldEnName}`;

        if (!column.attrs) column.attrs = { clearable: true };
        if (column.attrs.props && this.props) {
          column.attrs.props = this.props;
        }

        if (column.fieldName) {
          let prev = "";
          if (selectTypes.includes(column.type)) {
            prev = "请选择";
          } else if (inputTypes.includes(column.type)) {
            prev = "请输入";
          }
          column.attrs.placeholder = `${prev}${column.fieldName}`;
        }

        if (column.required && !column.rules) setRules(column);
        column.attrs.clearable = true;

        this.$set(
          this.formState,
          column.fieldEnName,
          isValue(this.formState[column.fieldEnName])
            ? this.formState[column.fieldEnName]
            : setColumnDefault(column),
        );

        if (column.type === "select") column.attrs.filterable = true;
        if (column.type === "number") column.attrs.controls = false;
      });

      return showColumns;
    },
    formState: {
      get() {
        return this.value;
      },
      set(val) {
        this.$emit("update:value", val);
      },
    },
  },
  methods: {
    handleChange(value, column) {
      const nextValue =
        value !== undefined && value !== null && value !== ""
          ? value
          : setColumnDefault(column);
      this.$set(this.formState, column.fieldEnName, nextValue);
      this.$emit("change", { column, value: nextValue });
    },
    validate() {
      return new Promise((resolve, reject) => {
        this.$refs.formRef.validate((valid) => {
          if (valid) {
            resolve(this.formState);
          } else {
            reject(valid);
          }
        });
      });
    },
  },
};
</script>

<style scoped lang="scss">
.custom-form {
  .el-row {
    display: flex;
    flex-wrap: wrap;
  }

  ::v-deep {
    .el-form-item__content {
      display: flex;
      align-items: center;

      .el-input,
      .el-select {
        width: 100%;
      }
    }
  }
}
</style>
