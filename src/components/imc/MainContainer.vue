<template>
  <main
    class="imc-main"
    :class="{
      padding: usePadding,
      background: useBackground,
      paddingTop: curTitle && !usePadding,
    }"
  >
    <imc-title
      size="large"
      v-if="curTitle"
      :title="curTitle"
      :class="{ titlePadding: !usePadding }"
    />
    <slot />
  </main>
</template>

<script>
import ImcTitle from "./Title.vue";
export default {
  name: "ImcMainContainer",
  components: { ImcTitle },
  props: {
    useTitle: { type: Boolean, default: false },
    title: { type: String, required: false },
    usePadding: { type: Boolean, default: true },
    useBackground: { type: Boolean, default: true },
  },
  computed: {
    curTitle() {
      if (this.useTitle) {
        if (this.title) {
          return this.title;
        }
        return this.$router.options.routes.find(
          (d) => d.path === this.$route.path
        ).name;
      }
      return "";
    },
  },
};
</script>

<style lang="scss">
.imc-main {
  min-height: calc(100vh - var(--safe-area-vertical));
  width: 100%;
  box-sizing: border-box;
  min-width: 0;
  &.paddingTop {
    padding-top: 20px;
  }
  &.padding {
    padding: 20px;
  }
  &.background {
    background: #fff;
  }
  .titlePadding {
    margin: 0 20px;
  }
}
</style>
