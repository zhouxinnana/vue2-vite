<template>
  <el-button
    @click="handleClick"
    @focus.native="handleFocus"
    v-bind="$attrs"
    :type="type === 'danger-text' || type === 'success-text' ? 'text' : type"
    :class="{
      'danger-text-button': type === 'danger-text',
      'success-text-button': type === 'success-text',
    }"
  >
    <template v-if="!!text">{{ text }}</template>
    <slot v-else></slot>
  </el-button>
</template>

<script>
import { throttle } from "@/utils/helpers";

export default {
  name: "imc-button",
  props: {
    throttle: { type: Number, default: 0 },
    type: { type: String, required: false },
    text: { type: String, required: false },
  },
  created() {
    if (this.throttle) {
      this.handleClick = throttle((e) => {
        this.$emit("click", e);
      }, this.throttle);
    }
  },
  methods: {
    handleClick(e) {
      this.$emit("click", e);
    },
    // 禁止按钮 focus，focus会导致空格和回车触发click事件
    handleFocus(e) {
      e.target.blur();
    },
  },
};
</script>

<style lang="scss">
.danger-text-button {
  color: var(--color-danger);
  &:hover,
  &:focus {
    color: var(--color-danger);
  }
}

.success-text-button {
  color: var(--color-success);
  &:hover,
  &:focus {
    color: var(--color-success);
  }
}
</style>