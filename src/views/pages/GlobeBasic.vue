<template>
  <div style="padding: 20px; background: #0f172a; min-height: 100vh; color: white;">
    <h1>Globe Basic Test</h1>
    <p>Page loaded successfully!</p>
    <div ref="chartRef" style="width: 100%; height: 400px; background: #1e293b;"></div>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import 'echarts-gl';

export default {
  name: 'GlobeBasic',
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {
      const chart = echarts.init(this.$refs.chartRef);
      chart.setOption({
        geo3D: {
          map: 'world',
          roam: true,
        }
      });
    }
  }
};
</script>
