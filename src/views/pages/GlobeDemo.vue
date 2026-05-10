<template>
  <imc-main-container class="globe-demo-container">
    <div class="globe-header">
      <h1 class="globe-title">全球分公司分布可视化</h1>
      <p class="globe-subtitle">展示全球范围内分公司的地理分布与业务布局</p>
    </div>

    <div class="globe-content">
      <div class="globe-wrapper" ref="globeRef"></div>

      <transition name="slide-fade">
        <div v-if="selectedCountry" class="country-detail-panel">
          <div class="panel-header">
            <h3>{{ selectedCountry.name }}</h3>
            <el-button type="text" icon="el-icon-close" @click="closePanel"></el-button>
          </div>
          <div class="panel-stats">
            <div class="stat-card">
              <div class="stat-value">{{ selectedCountry.companyCount }}</div>
              <div class="stat-label">分公司总数</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ selectedCountry.cityCount }}</div>
              <div class="stat-label">覆盖城市</div>
            </div>
          </div>
          <div class="city-list">
            <h4>城市分布</h4>
            <div class="city-item" v-for="city in selectedCountry.cities" :key="city.name">
              <div class="city-info">
                <span class="city-name">{{ city.name }}</span>
                <span class="city-count">{{ city.companyCount }} 家分公司</span>
              </div>
              <div class="city-bars">
                <div
                  class="city-bar"
                  :style="{ width: (city.companyCount / maxCityCompanyCount * 100) + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>

    <div class="globe-legend">
      <div class="legend-title">图例</div>
      <div class="legend-items">
        <div class="legend-item">
          <span class="legend-dot" style="background: #3b82f6;"></span>
          <span class="legend-text">分公司标记点</span>
        </div>
        <div class="legend-item">
          <span class="legend-gradient"></span>
          <span class="legend-text">覆盖密度</span>
        </div>
      </div>
    </div>

    <div class="globe-controls">
      <el-button-group>
        <el-button size="small" @click="resetView" icon="el-icon-refresh">重置视角</el-button>
        <el-button size="small" @click="toggleAnimation" :icon="isAnimating ? 'el-icon-video-pause' : 'el-icon-video-play'">
          {{ isAnimating ? '暂停旋转' : '自动旋转' }}
        </el-button>
      </el-button-group>
    </div>
  </imc-main-container>
</template>

<script>
import * as echarts from 'echarts';
import 'echarts-gl';

export default {
  name: 'GlobeDemo',
  data() {
    return {
      chart: null,
      selectedCountry: null,
      isAnimating: false,
      maxCityCompanyCount: 0,
      globeData: {
        countries: [
          {
            name: '中国',
            code: 'CN',
            location: [116.20, 39.55],
            cities: [
              { name: '北京', location: [116.407394, 39.904241], companyCount: 15, address: '朝阳区建国路88号', business: '总部与研发中心' },
              { name: '上海', location: [121.473701, 31.230416], companyCount: 12, address: '浦东新区世纪大道100号', business: '金融服务中心' },
              { name: '深圳', location: [114.057868, 22.543099], companyCount: 8, address: '南山区科技园南区', business: '科技创新中心' },
              { name: '广州', location: [113.264385, 23.129163], companyCount: 6, address: '天河区珠江新城', business: '华南区域中心' },
              { name: '成都', location: [104.065735, 30.659842], companyCount: 4, address: '高新区天府大道', business: '西部运营中心' },
              { name: '杭州', location: [120.155070, 30.274084], companyCount: 5, address: '西湖区文三路', business: '电商服务中心' },
            ]
          },
          {
            name: '美国',
            code: 'US',
            location: [-95.71, 37.09],
            cities: [
              { name: '纽约', location: [-74.005974, 40.712776], companyCount: 10, address: '曼哈顿第五大道350号', business: '北美总部' },
              { name: '洛杉矶', location: [-118.243683, 34.052235], companyCount: 7, address: '好莱坞大道1000号', business: '西海岸运营中心' },
              { name: '旧金山', location: [-122.419418, 37.774929], companyCount: 9, address: '硅谷帕洛阿尔托', business: '技术研发中心' },
              { name: '芝加哥', location: [-87.629799, 41.878113], companyCount: 4, address: '密歇根大道333号', business: '中西部服务中心' },
            ]
          },
          {
            name: '日本',
            code: 'JP',
            location: [138.25, 36.20],
            cities: [
              { name: '东京', location: [139.691711, 35.689487], companyCount: 8, address: '千代田区内幸町', business: '亚太区域总部' },
              { name: '大阪', location: [135.502182, 34.693738], companyCount: 4, address: '北区梅田', business: '关西运营中心' },
              { name: '横滨', location: [139.638016, 35.443951], companyCount: 3, address: '神奈川县厅', business: '港口物流中心' },
            ]
          },
          {
            name: '德国',
            code: 'DE',
            location: [10.45, 51.16],
            cities: [
              { name: '法兰克福', location: [8.682123, 50.110924], companyCount: 6, address: '金融区美因塔', business: '欧洲总部' },
              { name: '慕尼黑', location: [11.581981, 48.135125], companyCount: 4, address: '马克西米利安街', business: '制造研发中心' },
              { name: '柏林', location: [13.405022, 52.520008], companyCount: 3, address: '菩提树下大街', business: '东欧运营中心' },
            ]
          },
          {
            name: '英国',
            code: 'GB',
            location: [-3.43, 55.37],
            cities: [
              { name: '伦敦', location: [-0.127758, 51.507351], companyCount: 7, address: '金融城金丝雀码头', business: '英国及爱尔兰总部' },
              { name: '曼彻斯特', location: [-2.242630, 53.479590], companyCount: 2, address: '帝国工业区', business: '北部运营中心' },
            ]
          },
          {
            name: '法国',
            code: 'FR',
            location: [2.21, 46.22],
            cities: [
              { name: '巴黎', location: [2.348800, 48.853410], companyCount: 5, address: '香榭丽舍大道88号', business: '法国及北非总部' },
              { name: '里昂', location: [4.835659, 45.764043], companyCount: 2, address: '白莱果广场', business: '东南运营中心' },
            ]
          },
          {
            name: '澳大利亚',
            code: 'AU',
            location: [133.77, -25.27],
            cities: [
              { name: '悉尼', location: [151.209290, -33.868820], companyCount: 5, address: '环形码头', business: '大洋洲总部' },
              { name: '墨尔本', location: [144.963058, -37.813629], companyCount: 3, address: '柯林斯街', business: '南部运营中心' },
            ]
          },
          {
            name: '巴西',
            code: 'BR',
            location: [-51.92, -14.23],
            cities: [
              { name: '圣保罗', location: [-46.633308, -23.550520], companyCount: 4, address: '保林斯塔金融区', business: '南美总部' },
              { name: '里约热内卢', location: [-43.172890, -22.906840], companyCount: 2, address: '阿普多港区', business: '港口物流中心' },
            ]
          },
          {
            name: '印度',
            code: 'IN',
            location: [78.96, 20.59],
            cities: [
              { name: '孟买', location: [72.877655, 19.076090], companyCount: 6, address: '班德拉金融区', business: '南亚总部' },
              { name: '新德里', location: [77.102493, 28.704060], companyCount: 4, address: '康诺特广场', business: '北部运营中心' },
              { name: '班加罗尔', location: [77.594242, 12.971598], companyCount: 5, address: '电子城', business: '技术服务中心' },
            ]
          },
          {
            name: '俄罗斯',
            code: 'RU',
            location: [99.74, 61.52],
            cities: [
              { name: '莫斯科', location: [37.617298, 55.755820], companyCount: 5, address: '红场附近', business: '俄罗斯及独联体总部' },
              { name: '圣彼得堡', location: [30.315018, 59.931050], companyCount: 2, address: '涅瓦大街', business: '西北运营中心' },
            ]
          },
          {
            name: '韩国',
            code: 'KR',
            location: [127.97, 37.56],
            cities: [
              { name: '首尔', location: [126.977969, 37.566535], companyCount: 6, address: '江南区三成洞', business: '韩国总部' },
              { name: '釜山', location: [129.075641, 35.179554], companyCount: 2, address: '海云台区', business: '港口物流中心' },
            ]
          },
          {
            name: '新加坡',
            code: 'SG',
            location: [103.81, 1.35],
            cities: [
              { name: '新加坡', location: [103.819840, 1.352080], companyCount: 8, address: '滨海湾金融中心', business: '东南亚总部' },
            ]
          },
          {
            name: '加拿大',
            code: 'CA',
            location: [-106.34, 56.13],
            cities: [
              { name: '多伦多', location: [-79.383186, 43.653192], companyCount: 4, address: '金融区国王街', business: '北美东部总部' },
              { name: '温哥华', location: [-123.120737, 49.282730], companyCount: 3, address: '煤气镇', business: '太平洋运营中心' },
            ]
          },
          {
            name: '墨西哥',
            code: 'MX',
            location: [-102.55, 23.63],
            cities: [
              { name: '墨西哥城', location: [-99.133178, 19.432608], companyCount: 3, address: '改革大道', business: '拉丁美洲总部' },
              { name: '蒙特雷', location: [-100.316351, 25.671506], companyCount: 2, address: '圣彼得区', business: '北部运营中心' },
            ]
          },
          {
            name: '意大利',
            code: 'IT',
            location: [12.56, 42.50],
            cities: [
              { name: '罗马', location: [12.496365, 41.902782], companyCount: 3, address: '威尼斯广场', business: '意大利及地中海总部' },
              { name: '米兰', location: [9.190010, 45.464210], companyCount: 4, address: '大教堂广场', business: '北部运营中心' },
            ]
          },
        ]
      }
    };
  },
  mounted() {
    this.loadMapAndInitChart();
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.dispose();
    }
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    async loadMapAndInitChart() {
      try {
        const response = await fetch('/maps/world.json');
        if (!response.ok) {
          throw new Error('Failed to fetch map data');
        }
        const worldMapData = await response.json();
        echarts.registerMap('world', worldMapData);
        this.initChart();
      } catch (error) {
        console.error('Failed to load world map:', error);
        this.$message.error('地图数据加载失败');
      }
    },
    
    initChart() {
      const chartDom = this.$refs.globeRef;
      this.chart = echarts.init(chartDom, 'dark');

      const option = this.getChartOption();
      this.chart.setOption(option);

      this.chart.on('click', (params) => {
        if (params.componentType === 'series') {
          const country = this.globeData.countries.find(c => c.name === params.name);
          if (country) {
            this.selectCountry(country);
          }
        }
      });

      this.chart.on('click', 'scatter', (params) => {
        if (params.data && params.data.cityInfo) {
          this.showCityTooltip(params.data.cityInfo);
        }
      });
    },

    getChartOption() {
      const scatterData = [];
      const countryRegions = [];

      this.globeData.countries.forEach(country => {
        countryRegions.push({
          name: country.name,
          itemStyle: {
            areaColor: this.getCountryColor(country.companyCount),
            borderColor: 'rgba(59, 130, 246, 0.6)',
            borderWidth: 1.5,
          }
        });

        country.cities.forEach(city => {
          scatterData.push({
            name: city.name,
            value: [...city.location, city.companyCount],
            cityInfo: city,
            countryName: country.name,
            itemStyle: {
              color: this.getMarkerColor(city.companyCount),
              borderColor: '#fff',
              borderWidth: 1,
              shadowBlur: 10,
              shadowColor: 'rgba(59, 130, 246, 0.5)',
            },
            symbolSize: Math.max(8, city.companyCount * 1.5),
          });
        });
      });

      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(15, 23, 42, 0.95)',
          borderColor: 'rgba(59, 130, 246, 0.3)',
          borderWidth: 1,
          padding: [12, 16],
          textStyle: {
            color: '#f8fafc',
            fontSize: 13,
          },
          formatter: (params) => {
            if (params.seriesType === 'scatter' && params.data.cityInfo) {
              const city = params.data.cityInfo;
              return `
                <div style="font-weight: 600; margin-bottom: 8px; color: #3b82f6; font-size: 14px;">
                  ${city.name}
                </div>
                <div style="line-height: 1.8;">
                  <div><span style="color: #94a3b8;">所在国家：</span>${params.data.countryName}</div>
                  <div><span style="color: #94a3b8;">公司数量：</span><span style="color: #10b981; font-weight: 600;">${city.companyCount} 家</span></div>
                  <div><span style="color: #94a3b8;">详细地址：</span>${city.address}</div>
                  <div><span style="color: #94a3b8;">业务类型：</span><span style="color: #f59e0b;">${city.business}</span></div>
                </div>
              `;
            }
            if (params.name) {
              return `<div style="font-weight: 600;">${params.name}</div><div style="color: #94a3b8; margin-top: 4px;">点击查看详情</div>`;
            }
            return '';
          }
        },
        geo3D: {
          map: 'world',
          shading: 'realistic',
          realisticMaterial: {
            roughness: 0.8,
            metalness: 0.2
          },
          postEffect: {
            enable: true,
            bloom: {
              enable: true,
              bloomIntensity: 0.1
            },
            SSAO: {
              enable: true,
              radius: 2,
              intensity: 1
            }
          },
          light: {
            main: {
              intensity: 1.5,
              shadow: true,
              shadowQuality: 'high',
              alpha: 40,
              beta: 30
            },
            ambient: {
              intensity: 0.4
            },
            ambientCubemap: {
              exposure: 1,
              diffuseIntensity: 0.5
            }
          },
          viewControl: {
            autoRotate: false,
            distance: 80,
            alpha: 40,
            beta: 0,
            center: [0, 0, 0],
            minDistance: 40,
            maxDistance: 200,
            animation: true,
            animationDurationUpdate: 1000
          },
          regionHeight: 0.5,
          itemStyle: {
            color: '#1e3a5f',
            borderWidth: 0.5,
            borderColor: '#4a90e2'
          },
          emphasis: {
            itemStyle: {
              color: '#2d5a87'
            },
            label: {
              show: true,
              formatter: '{b}',
              textStyle: {
                color: '#fff',
                fontSize: 12,
                backgroundColor: 'rgba(0,0,0,0.6)',
                padding: [4, 8],
                borderRadius: 4
              }
            }
          },
          regions: countryRegions
        },
        series: [
          {
            type: 'scatter3D',
            coordinateSystem: 'geo3D',
            data: scatterData,
            symbol: 'circle',
            itemStyle: {
              opacity: 1
            },
            label: {
              show: false,
              formatter: '{b}',
              textStyle: {
                color: '#fff',
                fontSize: 10,
                backgroundColor: 'rgba(0,0,0,0.7)',
                padding: [2, 4],
                borderRadius: 2
              }
            },
            emphasis: {
              scale: 1.5,
              label: {
                show: true
              }
            }
          },
          {
            type: 'lines3D',
            coordinateSystem: 'geo3D',
            effect: {
              show: true,
              period: 4,
              trailWidth: 2,
              trailLength: 0.3,
              trailOpacity: 0.6,
              trailColor: 'gradient'
            },
            lineStyle: {
              width: 1,
              color: '#3b82f6',
              opacity: 0.6
            },
            blendMode: 'lighter',
            data: this.generateFlightRoutes()
          }
        ]
      };

      return option;
    },

    getCountryColor(companyCount) {
      const colors = {
        low: 'rgba(59, 130, 246, 0.3)',
        medium: 'rgba(59, 130, 246, 0.5)',
        high: 'rgba(59, 130, 246, 0.7)',
        veryHigh: 'rgba(59, 130, 246, 0.9)'
      };

      if (companyCount >= 15) return colors.veryHigh;
      if (companyCount >= 8) return colors.high;
      if (companyCount >= 4) return colors.medium;
      return colors.low;
    },

    getMarkerColor(companyCount) {
      if (companyCount >= 10) return '#ef4444';
      if (companyCount >= 6) return '#f59e0b';
      if (companyCount >= 3) return '#10b981';
      return '#3b82f6';
    },

    generateFlightRoutes() {
      const routes = [];
      const china = this.globeData.countries.find(c => c.name === '中国');
      if (!china || !china.cities.length) return routes;

      const beijing = china.cities.find(c => c.name === '北京');
      if (!beijing) return routes;

      this.globeData.countries.forEach(country => {
        if (country.name === '中国') return;

        country.cities.forEach(city => {
          routes.push({
            coords: [beijing.location, city.location],
            value: Math.random() * 50 + 10
          });
        });
      });

      return routes.slice(0, 8);
    },

    selectCountry(country) {
      this.maxCityCompanyCount = Math.max(...country.cities.map(c => c.companyCount));
      this.selectedCountry = {
        name: country.name,
        code: country.code,
        location: country.location,
        companyCount: country.cities.reduce((sum, city) => sum + city.companyCount, 0),
        cityCount: country.cities.length,
        cities: country.cities
      };

      this.chart.dispatchAction({
        type: 'geo3DRoam',
        target: 'geo3D',
        zoom: 1.5,
        center: country.location
      });
    },

    closePanel() {
      this.selectedCountry = null;
      this.resetView();
    },

    resetView() {
      this.chart.dispatchAction({
        type: 'geo3DRoam',
        target: 'geo3D',
        zoom: 1,
        center: [0, 0, 0],
        alpha: 40,
        beta: 0
      });
    },

    toggleAnimation() {
      this.isAnimating = !this.isAnimating;
      this.chart.dispatchAction({
        type: 'geo3DRoam',
        target: 'geo3D',
        autoRotate: this.isAnimating
      });
    },

    showCityTooltip(city) {
      this.$message({
        message: `${city.name} - ${city.business} (${city.companyCount}家分公司)`,
        type: 'info',
        duration: 3000
      });
    },

    handleResize() {
      if (this.chart) {
        this.chart.resize();
      }
    }
  }
};
</script>

<style scoped lang="scss">
.globe-demo-container {
  min-width: 0;
  padding: 20px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
  min-height: calc(100vh - 120px);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
  }
}

.globe-header {
  text-align: center;
  margin-bottom: 30px;
  position: relative;
  z-index: 1;
}

.globe-title {
  font-size: 32px;
  font-weight: 700;
  color: #f8fafc;
  margin: 0 0 12px 0;
  background: linear-gradient(135deg, #60a5fa, #3b82f6, #2563eb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 40px rgba(59, 130, 246, 0.3);
}

.globe-subtitle {
  font-size: 16px;
  color: #94a3b8;
  margin: 0;
  letter-spacing: 1px;
}

.globe-content {
  position: relative;
  display: flex;
  gap: 24px;
  min-height: 600px;
  z-index: 1;
}

.globe-wrapper {
  flex: 1;
  min-height: 600px;
  background: radial-gradient(ellipse at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
  border-radius: 16px;
  border: 1px solid rgba(59, 130, 246, 0.2);
  box-shadow: 0 0 60px rgba(59, 130, 246, 0.15);
}

.country-detail-panel {
  width: 360px;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%);
  border-radius: 16px;
  border: 1px solid rgba(59, 130, 246, 0.3);
  padding: 24px;
  box-shadow: 0 0 40px rgba(59, 130, 246, 0.2);
  backdrop-filter: blur(10px);
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(59, 130, 246, 0.2);

  h3 {
    margin: 0;
    font-size: 20px;
    color: #f8fafc;
    font-weight: 600;
  }

  .el-button {
    color: #94a3b8;
    &:hover {
      color: #ef4444;
    }
  }
}

.panel-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: rgba(59, 130, 246, 0.1);
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  border: 1px solid rgba(59, 130, 246, 0.2);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(59, 130, 246, 0.15);
    transform: translateY(-2px);
  }
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #3b82f6;
  margin-bottom: 4px;
  text-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
}

.stat-label {
  font-size: 13px;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.city-list {
  h4 {
    margin: 0 0 16px 0;
    font-size: 14px;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 600;
  }
}

.city-item {
  margin-bottom: 16px;
  padding: 12px;
  background: rgba(59, 130, 246, 0.05);
  border-radius: 8px;
  border: 1px solid rgba(59, 130, 246, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(59, 130, 246, 0.1);
    border-color: rgba(59, 130, 246, 0.3);
  }
}

.city-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.city-name {
  font-size: 14px;
  font-weight: 600;
  color: #f8fafc;
}

.city-count {
  font-size: 13px;
  color: #10b981;
  font-weight: 600;
}

.city-bars {
  height: 4px;
  background: rgba(59, 130, 246, 0.2);
  border-radius: 2px;
  overflow: hidden;
}

.city-bar {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #10b981);
  border-radius: 2px;
  transition: width 0.5s ease;
}

.globe-legend {
  position: absolute;
  bottom: 30px;
  left: 30px;
  background: rgba(15, 23, 42, 0.9);
  border-radius: 12px;
  border: 1px solid rgba(59, 130, 246, 0.3);
  padding: 16px;
  backdrop-filter: blur(10px);
  z-index: 10;
}

.legend-title {
  font-size: 12px;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 12px;
  font-weight: 600;
}

.legend-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  box-shadow: 0 0 8px currentColor;
}

.legend-gradient {
  width: 40px;
  height: 12px;
  background: linear-gradient(90deg, rgba(59, 130, 246, 0.3), rgba(59, 130, 246, 0.9));
  border-radius: 2px;
}

.legend-text {
  font-size: 12px;
  color: #cbd5e1;
}

.globe-controls {
  position: absolute;
  bottom: 30px;
  right: 30px;
  z-index: 10;

  .el-button-group {
    .el-button {
      background: rgba(15, 23, 42, 0.9);
      border-color: rgba(59, 130, 246, 0.3);
      color: #94a3b8;

      &:hover {
        background: rgba(59, 130, 246, 0.2);
        border-color: rgba(59, 130, 246, 0.5);
        color: #f8fafc;
      }
    }
  }
}

.slide-fade-enter-active {
  transition: all 0.4s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(30px);
  opacity: 0;
}

@media (max-width: 1024px) {
  .globe-content {
    flex-direction: column;
  }

  .country-detail-panel {
    width: 100%;
    margin-top: 20px;
  }

  .globe-wrapper {
    min-height: 500px;
  }
}

@media (max-width: 768px) {
  .globe-title {
    font-size: 24px;
  }

  .globe-subtitle {
    font-size: 14px;
  }

  .globe-wrapper {
    min-height: 400px;
  }

  .country-detail-panel {
    padding: 16px;
  }

  .stat-value {
    font-size: 24px;
  }

  .globe-legend,
  .globe-controls {
    position: static;
    margin-top: 16px;
  }

  .globe-controls {
    .el-button-group {
      display: flex;
      flex-direction: column;

      .el-button {
        margin: 4px 0;
      }
    }
  }
}
</style>
