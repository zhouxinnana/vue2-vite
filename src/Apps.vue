<template>
  <div id="app">
    <div class="header">
      <h1>Vue 2 + Vite 项目</h1>
      <nav>
        <router-link to="/">首页</router-link>
        <router-link to="/vxe-table">VXE Table 演示</router-link>
        <router-link to="/api-test">API 测试工具</router-link>
        <router-link to="/print-test">打印测试</router-link>
      </nav></div>
    <div class="content">
      <router-view></router-view>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

.header {
  background: #42b983;
  padding: 20px;
  color: white;
}

.header h1 {
  margin-bottom: 15px;
}

.header nav {
  display: flex;
  gap: 20px;
}

.header nav a {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background 0.3s;
}

.header nav a:hover {
  background: rgba(255, 255, 255, 0.2);
}

.header nav a.router-link-active {
  background: rgba(255, 255, 255, 0.3);
}

.content {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>