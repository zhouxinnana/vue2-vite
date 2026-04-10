<template>
  <el-select
    v-model="currentValue"
    class="custom-select"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <el-option
      v-for="(option, o_i) in option"
      :key="o_i"
      :value="option.value"
      :label="option.label"
      :disabled="option.disabled"
    />
  </el-select>
</template>

<script>
import { callWithErrorMsg, makePagerQuery } from "@/utils";
import { getDictApi } from "@/api/index";

export default {
  name: "customSelect",
  props: {
    value: [Number, String, Array],
    options: [String, Array],
    props: Object,
  },
  data() {
    return {
      option: [],
    };
  },
  methods: {
    getDict() {
      if (typeof this.options == "string") {
        callWithErrorMsg(getDictApi, this.options, (data) => {
          this.option = data.map((item) => {
            return {
              label: item.dictName,
              value: item.dictValue,
            };
          });
        });
      }
    },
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
  mounted() {
    if (typeof this.options === "string") {
      this.getDict();
    }
    if (Array.isArray(this.options)) {
      this.option = this.options;
    }
  },
};
</script>

<style scoped lang="scss"></style>