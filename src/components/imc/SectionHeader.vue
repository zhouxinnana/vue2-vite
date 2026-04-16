<template>
  <div class="imc-section-header">
    <span class="mark"></span>
    <span class="title">{{ title }}</span>

    <div class="right" v-if="$slots.default">
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: "ImcSectionHeader",
  props: {
    title: { type: String, required: true },
  },
};
</script>

<style lang="scss">
.imc-section-header {
  display: flex;
  align-items: center;
  width: 100%;
  margin-bottom: 16px;

  .mark {
    flex: none;
    width: 4px;
    display: inline-block;
    border-radius: 2px;
    background: #2f6bff;
    margin-right: 8px;
    height: 16px;
  }

  .title {
    font-weight: bold;
    color: var(--text-color-1);
    white-space: nowrap;
  }

  .right {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-left: 16px;
  }
}
</style>
