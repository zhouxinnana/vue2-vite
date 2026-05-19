<template>
  <el-table-column
    v-if="!column.isHide"
    :label="column.fieldName"
    :prop="leafProp"
    :width="column.width"
    :min-width="column.minWidth"
    :align="column.align || 'center'"
    :fixed="column.fixed"
    :show-overflow-tooltip="leafOverflowTooltip"
    :formatter="leafFormatter"
  >
    <template v-if="column.children && column.children.length">
      <TableColumnItem
        v-for="child in column.children"
        :key="child.fieldEnName"
        :column="child"
        :get-result-label="getResultLabel"
        :get-entrust-type-label="getEntrustTypeLabel"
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
      required: true,
    },
    getResultLabel: {
      type: Function,
      required: true,
    },
    getEntrustTypeLabel: {
      type: Function,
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
      return !this.hasChildren;
    },
  },
  methods: {
    leafFormatter(row) {
      if (this.hasChildren) return "";

      const field = this.column.fieldEnName;
      const value = row?.[field];

      if (field === "inspectResult") {
        return this.getResultLabel(value);
      }
      if (field === "recheckFlag") {
        return value === "YES" ? "是" : "否";
      }
      if (field === "entrustType") {
        return this.getEntrustTypeLabel(value);
      }

      return value ?? "-";
    },
  },
};
</script>
