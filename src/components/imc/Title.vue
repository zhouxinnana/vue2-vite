<template>
  <div :class="'imc-title ' + size" :style="{ marginTop: top }">
    <span class="title">{{ title }}</span>
    <slot name="unit">
      <span class="unit" v-if="unit">({{ unit }})</span>
    </slot>
    <!-- 插槽内容显示在右侧 -->
    <div class="right" v-if="$slots.default">
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: "ImcTitle",
  props: {
    /**
     * @description 标题主内容
     **/
    title: { type: String, required: true },
    /**
     * @description title附属的小文字 如：产量（吨）
     **/
    unit: { type: String, required: false },
    /**
     * @description marginTop的值
     **/
    top: { type: String, required: false },
    size: { type: String, default: "small" },
  },
};
</script>

<style lang="scss">
.imc-title {
  display: flex;
  align-items: center;
  position: relative;
  &:before {
    margin-right: 8px;
    content: "";
    width: 4px;
    background: var(--color-primary);
    display: inline-block;
    vertical-align: middle;
  }
  &.large {
    height: 20px;
    .title {
      font-size: 20px;
    }
    .unit {
      font-size: 16px;
    }
    &:before {
      content: none;
    }
  }
  &.small {
    height: 18px;
    .title {
      font-size: 18px;
    }
    .unit {
      font-size: 14px;
    }
    &:before {
      height: 16px;
    }
  }
  &.mini {
    height: 16px;
    .title {
      font-size: 16px;
    }
    .unit {
      font-size: 12px;
    }
    &:before {
      height: 14px;
    }
  }

  .title {
    font-weight: bold;
    color: var(--text-color-1);
  }
  .unit {
    margin-left: 8px;
    color: var(--text-color-2);
    white-space: nowrap;
  }
  .right {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
  }
}
</style>