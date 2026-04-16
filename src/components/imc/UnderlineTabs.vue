<template>
  <div :class="rootClass">
    <div
      v-for="item in options"
      :key="getItemKey(item)"
      :class="[
        'imc-underline-tabs__item',
        {
          'is-active': isActive(item),
          'is-disabled': isDisabled(item),
        },
      ]"
      :style="itemStyle"
      :role="'tab'"
      :aria-selected="isActive(item)"
      :aria-disabled="isDisabled(item)"
      @click="handleSelect(item)"
    >
      <span class="imc-underline-tabs__prefix">
        <slot
          name="prefix"
          :item="item"
          :value="getItemValue(item)"
          :label="getItemLabel(item)"
          :active="isActive(item)"
          :disabled="isDisabled(item)"
        />
      </span>

      <span class="imc-underline-tabs__label">
        <slot name="label" :item="item" :value="getItemValue(item)" :label="getItemLabel(item)">
          {{ getItemLabel(item) }}
        </slot>
      </span>

      <span class="imc-underline-tabs__suffix">
        <slot
          name="suffix"
          :item="item"
          :value="getItemValue(item)"
          :label="getItemLabel(item)"
          :active="isActive(item)"
          :disabled="isDisabled(item)"
        />
      </span>

      <span class="imc-underline-tabs__extra">
        <slot
          name="extra"
          :item="item"
          :value="getItemValue(item)"
          :label="getItemLabel(item)"
          :active="isActive(item)"
          :disabled="isDisabled(item)"
        />
      </span>
    </div>
  </div>
</template>

<script>
/**
 * 下划线切换组件
 *
 * 适用于筛选栏、左侧项目列表、紧凑型导航等场景。
 *
 * 支持能力：
 * - 横向 / 纵向布局
 * - 纵向下划线可放在左侧或底部
 * - 三种尺寸：compact / default / large
 * - 支持单项禁用或整组禁用
 * - 支持 prefix / label / suffix / extra 插槽
 * - 支持非标准字段映射
 *
 * 基础用法：
 * <ImcUnderlineTabs
 *   v-model="value"
 *   :options="[{ label: '热轧', value: 'HOT_ROLLING' }]"
 *   direction="horizontal"
 *   size="default"
 * />
 *
 * 纵向用法：
 * <ImcUnderlineTabs
 *   v-model="value"
 *   :options="tabs"
 *   direction="vertical"
 *   indicator-position="left"
 * />
 *
 * 字段映射用法：
 * <ImcUnderlineTabs
 *   v-model="value"
 *   :options="[{ id: 1, code: 'A', name: 'Tab A' }]"
 *   item-key="id"
 *   value-key="code"
 *   label-key="name"
 * />
 *
 * 插槽说明：
 * - prefix：标题前内容，比如图标、小圆点、状态标识
 * - label：主标题文本
 * - suffix：标题后内容，比如数量、尾部图标
 * - extra：额外补充信息或状态标签
 */
export default {
  name: "ImcUnderlineTabs",
  props: {
    /**
     * Disable the whole tab group when true.
     */
    disabled: {
      type: Boolean,
      default: false,
    },
    /**
     * v-for 使用的唯一键字段名。
     */
    itemKey: {
      type: String,
      default: "value",
    },
    /**
     * 作为选中值的字段名。
     */
    valueKey: {
      type: String,
      default: "value",
    },
    /**
     * 作为显示文本的字段名。
     */
    labelKey: {
      type: String,
      default: "label",
    },
    /**
     * 当前选中值，配合 v-model 使用。
     */
    value: {
      type: [String, Number],
      default: "",
    },
    /**
     * 选项列表。
     */
    options: {
      type: Array,
      default: () => [],
    },
    /**
     * 布局方向。
     */
    direction: {
      type: String,
      default: "horizontal",
      validator: (value) => ["horizontal", "vertical"].includes(value),
    },
    /**
     * 纵向模式下，下划线位置。
     */
    indicatorPosition: {
      type: String,
      default: "bottom",
      validator: (value) => ["bottom", "left"].includes(value),
    },
    /**
     * 视觉密度预设。
     */
    size: {
      type: String,
      default: "default",
      validator: (value) => ["default", "compact", "large"].includes(value),
    },
    /**
     * 单项固定宽度，可选。
     */
    itemWidth: {
      type: [String, Number],
      default: "",
    },
  },
  computed: {
    /**
     * 根据布局、下划线位置和尺寸生成根节点 class。
     */
    rootClass() {
      return [
        "imc-underline-tabs",
        `is-${this.direction}`,
        this.direction === "vertical" ? `is-indicator-${this.indicatorPosition}` : "",
        `is-size-${this.size}`,
      ].filter(Boolean);
    },
    /**
     * 单项的行内宽度样式。
     */
    itemStyle() {
      if (!this.itemWidth) return null;
      return {
        width: typeof this.itemWidth === "number" ? `${this.itemWidth}px` : this.itemWidth,
      };
    },
  },
  methods: {
    /**
     * 解析每一项的渲染 key。
     */
    getItemKey(item) {
      const key = item?.[this.itemKey];
      return key !== undefined && key !== null ? key : this.getItemValue(item);
    },
    /**
     * 根据配置的 value 字段取值。
     */
    getItemValue(item) {
      if (!item || typeof item !== "object") return item;
      const value = item[this.valueKey];
      return value !== undefined && value !== null ? value : item.value;
    },
    /**
     * 根据配置的 label 字段取显示文本。
     */
    getItemLabel(item) {
      if (!item || typeof item !== "object") return item;
      const label = item[this.labelKey];
      return label !== undefined && label !== null ? label : item.label;
    },
    /**
     * 判断当前项是否选中。
     */
    isActive(item) {
      return this.getItemValue(item) === this.value;
    },
    /**
     * 判断当前项是否禁用。
     */
    isDisabled(item) {
      return this.disabled || !!item.disabled;
    },
    /**
     * 点击后发出选中值。
     */
    handleSelect(item) {
      const value = this.getItemValue(item);
      if (this.isDisabled(item) || value === this.value) return;
      this.$emit("input", value);
      this.$emit("change", value, item);
    },
  },
};
</script>

<style lang="scss" scoped>
.imc-underline-tabs {
  --imc-primary: #409eff;
  --imc-tab-font-size: 14px;
  --imc-tab-line-height: 1.4;
  --imc-tab-gap: 24px;
  --imc-tab-item-padding-x: 2px;
  --imc-tab-item-padding-y: 10px;
  --imc-tab-underline-width: 120%;
  --imc-tab-underline-left: -10%;
  --imc-tab-underline-height: 2px;
  --imc-tab-vertical-padding-x: 24px;
  --imc-tab-vertical-padding-y: 16px;
  --imc-tab-vertical-min-width: 64px;
  --imc-tab-vertical-bottom-min-width: 88px;

  display: flex;
  color: #606266;
  font-size: var(--imc-tab-font-size);
  user-select: none;

  .imc-underline-tabs__item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .imc-underline-tabs__prefix,
  .imc-underline-tabs__suffix,
  .imc-underline-tabs__extra {
    display: inline-flex;
    align-items: center;
  }

  &.is-size-compact {
    --imc-tab-font-size: 13px;
    --imc-tab-gap: 20px;
    --imc-tab-item-padding-y: 8px;
    --imc-tab-vertical-padding-x: 18px;
    --imc-tab-vertical-padding-y: 14px;
    --imc-tab-vertical-min-width: 56px;
    --imc-tab-vertical-bottom-min-width: 80px;
  }

  &.is-size-large {
    --imc-tab-font-size: 15px;
    --imc-tab-gap: 28px;
    --imc-tab-item-padding-y: 12px;
    --imc-tab-vertical-padding-x: 28px;
    --imc-tab-vertical-padding-y: 18px;
    --imc-tab-vertical-min-width: 72px;
    --imc-tab-vertical-bottom-min-width: 96px;
  }

  &.is-horizontal {
    display: inline-flex;
    align-items: flex-end;
    gap: var(--imc-tab-gap);
    width: fit-content;
    max-width: 100%;
    border-bottom: 1px solid #ebeef5;

    .imc-underline-tabs__item {
      position: relative;
      padding: 0 var(--imc-tab-item-padding-x) var(--imc-tab-item-padding-y);
      cursor: pointer;
      line-height: var(--imc-tab-line-height);
      transition: color 0.2s ease, background 0.2s ease;

      &::after {
        content: "";
        position: absolute;
        left: var(--imc-tab-underline-left);
        bottom: -2px;
        width: var(--imc-tab-underline-width);
        height: var(--imc-tab-underline-height);
        border-radius: 2px;
        background: transparent;
        transition: background 0.2s ease;
      }

      &:hover {
        color: var(--imc-primary);
      }

      &.is-active {
        color: var(--imc-primary);
        font-weight: 500;

        &::after {
          background: var(--imc-primary);
        }
      }

      &.is-disabled {
        color: #c0c4cc;
        cursor: not-allowed;
        pointer-events: none;

        &::after {
          background: transparent !important;
        }
      }
    }
  }

  &.is-vertical {
    flex-direction: column;
    width: auto;

    &.is-indicator-left {
      border-right: 1px solid #ebeef5;

      .imc-underline-tabs__item {
        position: relative;
        padding: var(--imc-tab-vertical-padding-y) var(--imc-tab-vertical-padding-x);
        min-width: var(--imc-tab-vertical-min-width);
        cursor: pointer;
        text-align: center;
        line-height: var(--imc-tab-line-height);
        border-bottom: 1px solid #f2f3f5;
        transition: color 0.2s ease, background 0.2s ease;

        &::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: transparent;
          transition: background 0.2s ease;
        }

        &:hover {
          color: var(--imc-primary);
          background: rgba(64, 158, 255, 0.08);
        }

        &.is-active {
          color: var(--imc-primary);
          background: rgba(64, 158, 255, 0.08);
          font-weight: 500;

          &::before {
            background: var(--imc-primary);
          }
        }

        &.is-disabled {
          color: #c0c4cc;
          background: transparent;
          cursor: not-allowed;
          pointer-events: none;

          &::before {
            background: transparent !important;
          }
        }
      }
    }

    &.is-indicator-bottom {
      .imc-underline-tabs__item {
        position: relative;
        padding: var(--imc-tab-vertical-padding-y) var(--imc-tab-vertical-padding-x)
          calc(var(--imc-tab-vertical-padding-y) + 2px);
        min-width: var(--imc-tab-vertical-bottom-min-width);
        cursor: pointer;
        text-align: center;
        line-height: var(--imc-tab-line-height);
        border-bottom: 1px solid #f2f3f5;
        transition: color 0.2s ease, background 0.2s ease;

        &::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -1px;
          width: 100%;
          height: var(--imc-tab-underline-height);
          border-radius: 2px;
          background: transparent;
          transition: background 0.2s ease;
        }

        &:hover {
          color: var(--imc-primary);
          background: rgba(64, 158, 255, 0.08);
        }

        &.is-active {
          color: var(--imc-primary);
          background: rgba(64, 158, 255, 0.08);
          font-weight: 500;

          &::after {
            background: var(--imc-primary);
          }
        }

        &.is-disabled {
          color: #c0c4cc;
          background: transparent;
          cursor: not-allowed;
          pointer-events: none;

          &::after {
            background: transparent !important;
          }
        }
      }
    }
  }
}
</style>
