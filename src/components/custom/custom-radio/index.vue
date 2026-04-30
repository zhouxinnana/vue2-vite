<template>
  <el-radio-group
    v-model="currentValue"
    class="custom-radio"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <el-radio
      v-for="(item, index) in optionsList"
      :key="index"
      :label="item.value"
      :disabled="item.disabled"
    >
      {{ item.label }}
    </el-radio>
  </el-radio-group>
</template>

<script>
import { callWithErrorMsg } from "@/utils";
import { getDictApi } from "@/api/index";

export default {
  name: "CustomRadio",
  props: {
    value: [Number, String, Boolean],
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
