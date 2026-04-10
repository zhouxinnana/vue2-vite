<!-- 
 * @Author: 邓涵
 * @LastEditors: 最后更新作者
 * @FileDescription: 菜单
-->
<template>
  <el-submenu :index="index">
    <template slot="title">
      <i class="el-icon-location"></i>
      <span>{{ route.meta?.title || route.name }}</span>
    </template>

    <template v-for="(child, index) in route.children">
      <submenu
        v-if="child.children"
        :key="index"
        :route="child"
        :path="`${route.path}/${child.path}`"
      />
      <el-menu-item
        v-else
        :key="index"
        :index="`${path || ''}${route.path}/${child.path}`"
      >
        {{ child.meta?.title || child.name }}
      </el-menu-item>
    </template>
  </el-submenu>
</template>

<script>
export default {
  name: 'submenu',
  props: {
    index: [String, Number],
    path: String,
    route: Object,
  },
}
</script>