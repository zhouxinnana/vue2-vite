<template>
  <imc-main-container class="globe-demo-container">
    <div class="globe-header">
      <h1 class="globe-title">全球分公司分布可视化</h1>
      <p class="globe-subtitle">展示全球范围内分公司的地理分布与业务布局</p>
    </div>

    <div class="globe-content">
      <div class="globe-wrapper" ref="globeRef"></div>
    </div>

    <div class="loading-overlay" v-if="loading">
      <el-spinner size="large"></el-spinner>
      <p>加载地图数据中...</p>
    </div>

    <div class="error-message" v-if="error">
      <el-alert
        :title="error"
        type="error"
        :closable="false"
        show-icon>
      </el-alert>
    </div>
  </imc-main-container>
</template>

<script>
import * as echarts from 'echarts';
import 'echarts-gl';

export default {
  name: 'GlobeDemoSimple',
  data() {
    return {
      chart: null,
      loading: false,
      error: null
    };
  },
  mounted() {
    this.init();
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.dispose();
    }
  },
  methods: {
    async init() {
      this.loading = true;
      try {
        const response = await fetch('/maps/world.json');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const worldMapData = await response.json();
        
        echarts.registerMap('world', worldMapData);
        
        this.initChart();
      } catch (error) {
        console.error('Error loading map:', error);
        this.error = '地图数据加载失败: ' + error.message;
      } finally {
        this.loading = false;
      }
    },
    
    initChart() {
      const chartDom = this.$refs.globeRef;
      if (!chartDom) {
        console.error('Chart DOM not found');
        return;
      }
      
      this.chart = echarts.init(chartDom, 'dark');
      
      const option = {
        backgroundColor: 'transparent',
        geo3D: {
          map: 'world',
          shading: 'realistic',
          realisticMaterial: {
            roughness: 0.8,
            metalness: 0.2
          },
          viewControl: {
            autoRotate: false,
            distance: 100,
            alpha: 40,
            beta: 0
          }
        },
        series: []
      };
      
      this.chart.setOption(option);
    }
  }
};
</script>

<style scoped lang="scss">
.globe-demo-container {
  min-width: 0;
  padding: 20px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  min-height: calc(100vh - 120px);
  position: relative;
}

.globe-header {
  text-align: center;
  margin-bottom: 30px;
  
  .globe-title {
    font-size: 32px;
    font-weight: 700;
    color: #f8fafc;
    margin: 0 0 12px 0;
  }
  
  .globe-subtitle {
    font-size: 16px;
    color: #94a3b8;
    margin: 0;
  }
}

.globe-content {
  position: relative;
  
  .globe-wrapper {
    width: 100%;
    height: 600px;
    background: radial-gradient(ellipse at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
    border-radius: 16px;
  }
}

.loading-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: #94a3b8;
  
  p {
    margin-top: 16px;
  }
}

.error-message {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
}
</style>
