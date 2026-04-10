<template>
  <div>
    <el-table
      v-loading="parent.tableLoading"
      :style="{ marginTop: top }"
      :data="data || parent.tableData"
      :rowKey="rowKey"
      :height="height === 'auto' ? undefined : height"
      v-bind="$attrs"
      v-on="$listeners"
      ref="table"
    >
      <el-table-column
        v-if="useSelection"
        type="selection"
        align="center"
        width="50"
        :selectable="selectable"
        :reserve-selection="reserveSelection"
      />
      <imc-table-column-index
        v-if="useIndex"
        :index="parent.makeIndex"
        :total="data ? data.length : parent.total || parent.tableData.length"
      />
      <slot></slot>
      <template #append>
        <slot name="append"></slot>
      </template>
    </el-table>
  </div>
</template>

<script>
import ImcTableColumnIndex from "@/components/imc/TableColumnIndex.vue";
import { isString } from "@/utils/helpers";

export default {
  name: "ImcTable",
  components: { ImcTableColumnIndex },
  inheritAttrs: false,
  props: {
    data: { type: Array },
    rowKey: { type: [String, Function] },
    top: { type: String, default: "20px" },
    height: {
      type: String,
      default: "calc(100vh - var(--safe-area-vertical) - 200px)", //138
    },
    useIndex: { type: Boolean },
    useSelection: { type: Boolean },
    selectable: { type: Function },
    reserveSelection: { type: Boolean, default: false },
  },
  inject: {
    basePager: { default: null },
  },
  data() {
    return {
      ref: null,
    };
  },
  mounted() {
    const tableRef = (this.parent.tableRef = this.$refs.table);
    this.ref = this.$refs.table;
    if (this.useSelection) {
      this.parent.useSelection = true;
      tableRef.$on("select", this.parent.$handleSelectTable);
      tableRef.$on("select-all", this.parent.$handleSelectAllTable);
      this.parent.$syncSelection?.();
    }
    this.parent.tableRowKey = isString(this.rowKey) ? this.rowKey : "id";
  },
  computed: {
    parent() {
      return this.basePager || this.$parent;
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-table__fixed-right {
  padding-bottom: 9px !important;
  box-sizing: content-box;
}
</style>