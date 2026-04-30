<template>
  <el-select
    v-model="currentValue"
    class="custom-select"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <el-option
      v-for="(item, index) in optionsList"
      :key="index"
      :value="item.value"
      :label="item.label"
      :disabled="item.disabled"
    />
  </el-select>
</template>

<script>
import { callWithErrorMsg } from "@/utils";
import { getDictApi } from "@/api/index";

export default {
  name: "CustomSelect",
  props: {
    value: [Number, String, Array],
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
        return this.value;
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
