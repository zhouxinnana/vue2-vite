<template>
  <el-dialog
    :title="title || parent.title"
    :width="width"
    :top="top"
    :visible="parent.visible"
    @close="parent.handleClose"
    :close-on-click-modal="false"
    :class="{ 'has-foot': useFooter }"
    class="imc-dialog"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <slot />
    <template v-if="useFooter" #footer>
      <slot v-if="$slots.footer" name="footer" />
      <template v-else>
        <imc-button plain size="small" @click="parent.handleClose">
          取消
        </imc-button>
        <imc-button
          type="primary"
          size="small"
          @click="parent.handleSure"
          :loading="parent.formLoading"
          style="margin-left: 12px"
        >
          确定
        </imc-button>
      </template>
    </template>
  </el-dialog>
</template>

<script>
export default {
  name: "ImcDialog",
  props: {
    width: { type: String, default: "440px" },
    top: { type: String },
    title: { type: String },
    useFooter: { type: Boolean, default: true },
  },
  inject: {
    baseDialog: { default: null },
  },
  computed: {
    parent() {
      return this.baseDialog || this.$parent;
    },
  },
};
</script>