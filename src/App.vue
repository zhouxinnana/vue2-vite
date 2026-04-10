<script>
import Vue from 'vue';
import { useDictStore } from "@/stores/dict";

export default {
  name: 'App',
  mounted() {
    const DictStore = useDictStore();
    DictStore.setDictList();
  },
  provide() {
    return {
      userInfo: {
        userName: "zx",
      }
    };
  }
};
</script>

<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<style scoped>
#app {
  width: 100%;
  min-height: 100vh;
  margin: 0px !important;
  padding: 16px;
  box-sizing: border-box;
}
</style>
