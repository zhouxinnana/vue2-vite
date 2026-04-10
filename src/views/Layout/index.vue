<template>
  <div class="layout">
    <!-- 提交或发版注释menu -->
    <div style="width: 200px">
      <el-menu
        class="el-menu-vertical-demo"
        router
        :unique-opened="true"
      >
        <submenu
          v-for="(route, index) in routers"
          :key="route.path"
          :route="route"
          :index="index + 1"
        />
      </el-menu>
    </div>
    <div class="counter">
      <keep-alive :include="keepNames">
        <router-view>
          <template #default="{ Component, route }">
            <component :is="Component" :key="route.fullPath" />
          </template>
        </router-view>
      </keep-alive>
    </div>
  </div>
</template>

<script>
import submenu from './components/submenu.vue';
import { routes } from '@/router/index.js';
import { cloneDeep } from 'lodash';

export default {
  components: {
    submenu
  },
  data() {
    return {
      keepNames: [],
      defaultOpeneds: [],
    };
  },
  methods: {
    getRouteNames() {
      this.keepNames = this.extractMetaName(this.$router.options.routes);
    },
    extractMetaName(routes) {
      let result = [];

      routes.forEach((route) => {
        if (route.meta && route.meta.keepAlive && route.meta.aliveName) {
          result.push(route.meta.aliveName);
        }

        // 如果有子路由，则递归调用
        if (route.children && route.children.length > 0) {
          result = result.concat(this.extractMetaName(route.children));
        }
      });

      return result;
    },
  },
  mounted() {
    this.getRouteNames();
  },
  computed: {
    routers() {
      const filter = routes.filter(f => f.path != '/');
      return cloneDeep(filter);
    }
  },
};
</script>

<style lang="scss" scoped>
.layout {
  width: 100%;
  height: 100%;
  display: flex;
  .counter {
    flex: 1;
    min-width: 0;
    overflow: visible;
    position: relative;
  }
}
</style>