<template>
  <imc-main-container class="test-page">
    <h1>测试页面</h1>
    <p>如果看到这个页面，说明基本路由正常工作。</p>
    <el-button @click="$router.push('/demo/home')">返回首页</el-button>
  </imc-main-container>
</template>

<script>
export default {
  name: 'TestGlobe'
}
</script>

<style scoped lang="scss">
.test-page {
  padding: 20px;
  text-align: center;
}
</style>
