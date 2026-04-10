<template>
  <el-table-column
    v-bind="$attrs"
    v-on="$listeners"
    type="index"
    label="序号"
    :width="Math.max(54, String(total).length * 14)"
  />
</template>

<script>
export default {
  name: "ImcTableColumnIndex",
  props: {
    total: { type: Number, required: true },
  },
};
</script>