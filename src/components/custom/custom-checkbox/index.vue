<template>
  <el-checkbox-group
    v-model="currentValue"
    class="custom-checkbox"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <el-checkbox
      v-for="(item, index) in optionsList"
      :key="index"
      :label="item.value"
      :disabled="item.disabled"
    >
      {{ item.label }}
    </el-checkbox>
  </el-checkbox-group>
</template>

<script>
import { callWithErrorMsg } from "@/utils";
import { getDictApi } from "@/api/index";

export default {
  name: "CustomCheckbox",
  props: {
    value: [Array, String, Number, Boolean],
    options: [String, Array],
    props: Object,
  },
  data() {
    return {
      optionsList: [],
    };
  },
  computed: {
    currentValue: {
      get() {
        return Array.isArray(this.value) ? this.value : [];
      },
      set(val) {
        this.$emit("input", val);
      },
    },
  },
  methods: {
    getDict() {
      if (typeof this.options === "string") {
        callWithErrorMsg(getDictApi, this.options, (data) => {
          this.optionsList = data.map((item) => {
            return {
              label: item.dictName,
              value: item.dictValue,
            };
          });
        });
      }
    },
  },
  mounted() {
    if (typeof this.options === "string") {
      this.getDict();
    }
    if (Array.isArray(this.options)) {
      this.optionsList = this.options;
    }
  },
};
</script>

<style scoped lang="scss"></style>
