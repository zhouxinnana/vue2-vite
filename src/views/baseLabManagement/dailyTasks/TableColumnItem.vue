<template>
  <el-table-column
    v-if="!column.isHide"
    :label="column.fieldName"
    :prop="leafProp"
    :min-width="column.columnWidth || column.columnwidth"
    :align="column.align || 'center'"
    :show-overflow-tooltip="leafOverflowTooltip"
    :formatter="leafFormatter"
    :fixed="
      column.fixColumn === 'unFixed'
        ? null
        : column.fixColumn === 'leftFixed'
        ? 'left'
        : column.fixColumn === 'rightFixed'
        ? 'right'
        : null
    "
  >
    <template v-if="column.children && column.children.length">
      <TableColumnItem
        v-for="child in column.children"
        :key="child.fieldEnName"
        :column="child"
        :dict="dict"
      />
    </template>
  </el-table-column>
</template>

<script>
export default {
  name: "TableColumnItem",
  props: {
    column: {
      type: Object,
      default: () => ({}),
    },
    dict: {
      type: Object,
      required: true,
    },
  },
  computed: {
    hasChildren() {
      return Array.isArray(this.column.children) && this.column.children.length > 0;
    },
    leafProp() {
      return this.hasChildren ? undefined : this.column.fieldEnName;
    },
    leafOverflowTooltip() {
      return this.hasChildren ? false : this.column.showOverflowTooltip;
    },
    leafFormatter() {
      if (this.hasChildren) return undefined;

      return (row) => {
        const value = row ? row[this.column.fieldEnName] : "";

        if (typeof this.column.formatter === "function") {
          return this.column.formatter(value, row);
        }

        if (this.column.fieldEnName === "planRemindHours") {
          if (value === "" || value === null || value === undefined) {
            return "";
          }

          return `提前${value}h`;
        }

        if (this.column.options) {
          return this.dict.getLabel(this.column.options, value);
        }
        return value ?? "";
      };
    },
  },
};
</script>
