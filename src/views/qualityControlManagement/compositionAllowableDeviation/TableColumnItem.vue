<template>
  <el-table-column
    v-if="!column.isHide"
    :label="column.fieldName"
    :prop="leafProp"
    :min-width="column.columnWidth || column.columnwidth"
    :align="column.align || 'center'"
    :show-overflow-tooltip="leafOverflowTooltip"
    :formatter="leafFormatter"
    :fixed="resolveFixed(column.fixColumn)"
  >
    <template v-if="hasChildren">
      <TableColumnItem
        v-for="child in column.children"
        :key="child.fieldEnName"
        :column="child"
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
      return (row) => this.formatCellValue(row);
    },
  },
  methods: {
    resolveFixed(fixColumn) {
      if (fixColumn === "leftFixed") return "left";
      if (fixColumn === "rightFixed") return "right";
      return null;
    },
    formatCellValue(row) {
      const value = row ? row[this.column.fieldEnName] : "";
      if (value === null || value === undefined || value === "") {
        return "-";
      }

      const options = Array.isArray(this.column.options)
        ? this.column.options
        : Array.isArray(this.column.options?.options)
        ? this.column.options.options
        : [];

      if (!options.length) {
        return value;
      }

      const matched = options.find((item) => String(item.value) === String(value));
      return matched ? matched.label : value;
    },
  },
};
</script>
