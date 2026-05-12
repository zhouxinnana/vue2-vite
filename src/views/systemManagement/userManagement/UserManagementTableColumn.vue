<template>
  <el-table-column
    v-if="!column.isHide"
    :prop="column.prop"
    :label="column.label"
    :min-width="column.minWidth || column.width"
    :width="column.width"
    :align="column.align || 'center'"
    :show-overflow-tooltip="column.showOverflowTooltip !== false"
  >
    <template slot-scope="{ row }">
      {{ formatCellValue(row) }}
    </template>
  </el-table-column>
</template>

<script>
export default {
  name: "UserManagementTableColumn",
  props: {
    column: {
      type: Object,
      default: () => ({}),
    },
  },
  methods: {
    formatCellValue(row) {
      const value = row ? row[this.column.prop] : "";

      if (value === null || value === undefined || value === "") {
        return "-";
      }

      if (this.column.type === "select" && Array.isArray(this.column.options)) {
        const matched = this.column.options.find(
          (item) => String(item.value) === String(value)
        );
        return matched ? matched.label : value;
      }

      return value;
    },
  },
};
</script>
