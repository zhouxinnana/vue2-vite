<template>
  <el-popover
    v-model="popoverVisible"
    placement="bottom-start"
    trigger="click"
    :disabled="disabled"
    :width="computedDropdownWidth"
    popper-class="imc-tree-select-popper"
    @show="handleVisibleChange(true)"
    @hide="handleVisibleChange(false)"
  >
    <div class="imc-tree-select-dropdown" @click.stop>
      <el-input
        v-if="filterable"
        v-model="filterText"
        size="small"
        clearable
        class="imc-tree-select-search"
        placeholder="请输入关键字"
      />

      <el-tree
        ref="tree"
        class="imc-tree-select-tree"
        :data="data"
        :props="treeProps"
        :node-key="valueKey"
        :show-checkbox="multiple"
        :check-strictly="checkStrictly"
        :default-expand-all="defaultExpandAll"
        :expand-on-click-node="!multiple"
        :highlight-current="!multiple"
        :empty-text="emptyText"
        :filter-node-method="filterNode"
        @node-click="handleNodeClick"
        @check="handleCheck"
      >
        <span slot-scope="{ data }" class="imc-tree-select-node" :title="data[labelKey]">
          {{ data[labelKey] }}
        </span>
      </el-tree>

      <div v-if="multiple" class="imc-tree-select-footer">
        <el-button type="text" size="mini" @click="clearValue">清空</el-button>
        <el-button type="primary" size="mini" @click="closePopover">确定</el-button>
      </div>
    </div>

    <el-input
      slot="reference"
      ref="reference"
      class="imc-tree-select"
      :class="{ 'is-disabled': disabled }"
      :style="{ width }"
      :value="displayText"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="true"
      :clearable="clearable && hasValue && !disabled"
      suffix-icon="el-icon-arrow-down"
      @clear="clearValue"
    />
  </el-popover>
</template>

<script>
export default {
  name: "ImcTreeSelect",
  props: {
    value: { type: [String, Number, Array], default: "" },
    data: { type: Array, default: () => [] },
    props: {
      type: Object,
      default: () => ({
        label: "label",
        value: "value",
        children: "children",
      }),
    },
    multiple: { type: Boolean, default: false },
    placeholder: { type: String, default: "请选择" },
    filterable: { type: Boolean, default: true },
    clearable: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
    checkStrictly: { type: Boolean, default: false },
    defaultExpandAll: { type: Boolean, default: false },
    collapseTags: { type: Boolean, default: true },
    width: { type: String, default: "240px" },
    dropdownWidth: { type: [String, Number], default: "" },
    minDropdownWidth: { type: Number, default: 320 },
    emptyText: { type: String, default: "暂无数据" },
  },
  data() {
    return {
      popoverVisible: false,
      filterText: "",
      referenceWidth: 0,
    };
  },
  computed: {
    mergedProps() {
      return {
        label: "label",
        value: "value",
        children: "children",
        ...this.props,
      };
    },
    labelKey() {
      return this.mergedProps.label;
    },
    valueKey() {
      return this.mergedProps.value;
    },
    childrenKey() {
      return this.mergedProps.children;
    },
    treeProps() {
      return {
        label: this.labelKey,
        children: this.childrenKey,
      };
    },
    computedDropdownWidth() {
      if (this.dropdownWidth) {
        return this.dropdownWidth;
      }

      return Math.max(this.referenceWidth, this.minDropdownWidth);
    },
    selectedNodes() {
      const keys = this.multiple
        ? Array.isArray(this.value)
          ? this.value
          : []
        : this.value === "" || this.value === null || this.value === undefined
          ? []
          : [this.value];

      return keys.map((key) => this.findNodeByKey(this.data, key)).filter(Boolean);
    },
    displayText() {
      const labels = this.selectedNodes.map((node) => node[this.labelKey]);

      if (!labels.length) {
        return "";
      }

      if (this.multiple && this.collapseTags && labels.length > 2) {
        return `${labels.slice(0, 2).join("、")} 等 ${labels.length} 项`;
      }

      return labels.join("、");
    },
    hasValue() {
      return this.multiple
        ? Array.isArray(this.value) && this.value.length > 0
        : this.value !== "" && this.value !== null && this.value !== undefined;
    },
  },
  watch: {
    filterText(value) {
      this.$refs.tree && this.$refs.tree.filter(value);
    },
    value: {
      handler() {
        this.$nextTick(() => {
          this.syncTreeState();
        });
      },
      deep: true,
    },
    data: {
      handler() {
        this.$nextTick(() => {
          this.syncTreeState();
        });
      },
      deep: true,
    },
    width() {
      this.$nextTick(() => {
        this.updateReferenceWidth();
      });
    },
  },
  mounted() {
    this.syncTreeState();
    this.$nextTick(() => {
      this.updateReferenceWidth();
    });
    window.addEventListener("resize", this.updateReferenceWidth);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.updateReferenceWidth);
  },
  methods: {
    updateReferenceWidth() {
      const reference = this.$refs.reference;
      const el = reference && reference.$el;

      if (!el) {
        return;
      }

      const { width } = el.getBoundingClientRect();
      if (width) {
        this.referenceWidth = Math.ceil(width);
      }
    },
    findNodeByKey(nodes, key) {
      if (!Array.isArray(nodes)) {
        return null;
      }

      for (const node of nodes) {
        if (node[this.valueKey] === key) {
          return node;
        }

        const found = this.findNodeByKey(node[this.childrenKey], key);
        if (found) {
          return found;
        }
      }

      return null;
    },
    filterNode(keyword, data) {
      if (!keyword) {
        return true;
      }

      const label = data[this.labelKey];
      return String(label || "").toLowerCase().includes(keyword.toLowerCase());
    },
    handleNodeClick(data) {
      if (this.multiple || this.disabled) {
        return;
      }

      const key = data[this.valueKey];
      this.$emit("input", key);
      this.$emit("change", key, data);
      this.closePopover();
    },
    handleCheck() {
      if (!this.multiple || this.disabled || !this.$refs.tree) {
        return;
      }

      const checkedKeys = this.$refs.tree.getCheckedKeys();
      const checkedNodes = this.$refs.tree.getCheckedNodes();
      this.$emit("input", checkedKeys);
      this.$emit("change", checkedKeys, checkedNodes);
    },
    clearValue() {
      const nextValue = this.multiple ? [] : "";
      const nextSelected = this.multiple ? [] : null;

      if (this.$refs.tree) {
        this.$refs.tree.setCheckedKeys([]);
        this.$refs.tree.setCurrentKey(null);
      }

      this.$emit("input", nextValue);
      this.$emit("change", nextValue, nextSelected);
      this.$emit("clear");
    },
    closePopover() {
      this.popoverVisible = false;
    },
    handleVisibleChange(visible) {
      this.$emit("visible-change", visible);

      if (visible) {
        this.$nextTick(() => {
          this.updateReferenceWidth();
          this.syncTreeState();
        });
        return;
      }

      this.filterText = "";
    },
    syncTreeState() {
      if (!this.$refs.tree) {
        return;
      }

      if (this.multiple) {
        this.$refs.tree.setCheckedKeys(Array.isArray(this.value) ? this.value : []);
        return;
      }

      this.$refs.tree.setCurrentKey(this.hasValue ? this.value : null);
    },
  },
};
</script>

<style lang="scss" scoped>
.imc-tree-select {
  cursor: pointer;

  ::v-deep .el-input__inner {
    cursor: pointer;
  }

  &.is-disabled {
    cursor: not-allowed;

    ::v-deep .el-input__inner {
      cursor: not-allowed;
    }
  }
}

.imc-tree-select-dropdown {
  display: flex;
  flex-direction: column;
  max-height: 320px;
  overflow: hidden;
}

.imc-tree-select-search {
  margin-bottom: 8px;
}

.imc-tree-select-tree {
  max-height: 260px;
  overflow: auto;
}

.imc-tree-select-node {
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.imc-tree-select-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 8px;
  margin-top: 8px;
  border-top: 1px solid #ebeef5;
}
</style>

<style lang="scss">
.imc-tree-select-popper {
  box-sizing: border-box;
}
</style>
