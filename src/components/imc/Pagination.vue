<template>
  <el-pagination
    background
    small
    layout="total, sizes, prev, pager, next, jumper"
    :page-sizes="pageSizes"
    :pager-count="5"
    :current-page="parent.pageNum"
    :page-size="parent.pageSize"
    :total="parent.total"
    @current-change="parent.$handleCurrentChange"
    @size-change="parent.$handleSizeChange"
    :disabled="disabled"
  />
</template>

<script>
export default {
  name: "ImcPagination",
  props: {
    pageSizes: { type: Array, default: () => [10, 20, 50, 100] },
    disabled: { type: Boolean, default: false },
  },
  inject: {
    basePager: { default: null },
  },
  computed: {
    parent() {
      return this.basePager || this.$parent;
    },
  },
};
</script>