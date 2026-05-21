<template>
  <el-table-column
    v-if="!column.isHide && column.fieldEnName === 'action'"
    :label="column.fieldName"
    :prop="leafProp"
    :width="columnWidth"
    :min-width="columnMinWidth"
    :align="column.align || 'center'"
    :fixed="column.fixed"
  >
    <template slot-scope="{ row }">
      <el-button type="text" size="small" @click.stop="$emit('view-detail', row)">
        详情
      </el-button>
    </template>
  </el-table-column>

  <el-table-column
    v-else-if="!column.isHide"
    :label="column.fieldName"
    :prop="leafProp"
    :width="columnWidth"
    :min-width="columnMinWidth"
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
        :get-entrust-source-label="getEntrustSourceLabel"
        @view-detail="$emit('view-detail', $event)"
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
    getEntrustSourceLabel: {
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
    columnWidth() {
      if (this.column.fixed) return this.column.width;
      if (this.column.isDynamicProject) return this.column.width;
      return undefined;
    },
    columnMinWidth() {
      return this.column.minWidth || this.column.width || 100;
    },
  },
  methods: {
    leafFormatter(row) {
      if (this.hasChildren) return "";

      const field = this.column.fieldEnName;
      const value = row?.[field];

      if (this.column.isDynamicProject) {
        return value ?? "";
      }

      if (field === "judgementResult") {
        return this.getResultLabel(value);
      }
      if (field === "inspectResult") {
        return this.getResultLabel(value);
      }
      if (field === "reInspectionFlag") {
        return value === "1" ? "是" : "否";
      }
      if (field === "recheckFlag") {
        return value === "YES" ? "是" : "否";
      }
      if (field === "entrustmentType" || field === "entrustType") {
        return this.getEntrustTypeLabel(value);
      }
      if (field === "entrustSource") {
        return this.getEntrustSourceLabel(value);
      }

      return value ?? "-";
    },
  },
};
</script>
