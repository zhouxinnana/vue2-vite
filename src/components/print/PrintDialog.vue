<template>
  <BasePrintDialog v-bind="$attrs" v-on="$listeners" />
</template>

<script>
/**
 * 历史实现备份：
 * src/components/print/PrintDialog.legacy.backup.vue
 *
 * 当前先用包装层兜底，避免一次性大改导致更多回归问题。
 * 后续修复将按“分段注释/分段恢复”方式进行，不做直接删除式处理。
 */
import BasePrintDialog from '../PrintDialog.vue'

export default {
  name: 'PrintDialog',
  components: { BasePrintDialog }
}
</script>
