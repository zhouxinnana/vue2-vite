
<template>
  <div>
    <h1>我是子组件</h1>
    <el-button type="primary" @click="handleClick">迪纳基</el-button>
  </div>
</template>

<script>
export default {
  name: 'Test-first',
  mounted() {
    console.log(123)
  },
   
  methods: {
    handleClick() {
      console.log('就卡还是尽快订货啊手机客户端昂是哈说的话')
    }
  }
}
</script>