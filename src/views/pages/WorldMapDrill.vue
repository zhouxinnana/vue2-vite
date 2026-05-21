<template>
  <imc-main-container class="world-map-drill">
    <div class="map-header">
      <div>
        <h1 class="map-title">全球业务地图</h1>
        <p class="map-subtitle">双击国家查看区域业务分布，点击业务点查看详情</p>
      </div>
      <div class="map-actions">
        <span class="level-tag">当前：{{ currentCountryName }}</span>
        <el-button
          v-if="currentMapName !== 'world'"
          size="small"
          icon="el-icon-back"
          class="back-button"
          @click="resetToWorld"
        >返回世界</el-button>
      </div>
    </div>

    <div class="map-shell">
      <div ref="chartRef" class="map-chart"></div>

      <div v-if="loading" class="map-loading">
        <i class="el-icon-loading"></i>
        <span>{{ loadingText }}</span>
      </div>

      <div v-if="errorMessage" class="map-error">
        <el-alert :title="errorMessage" type="error" :closable="false" show-icon></el-alert>
      </div>

      <div class="map-legend">
        <div class="legend-title">业务规模</div>
        <div class="legend-item"><span class="legend-dot low"></span>1-3 家</div>
        <div class="legend-item"><span class="legend-dot medium"></span>4-6 家</div>
        <div class="legend-item"><span class="legend-dot high"></span>7-9 家</div>
        <div class="legend-item"><span class="legend-dot very-high"></span>10 家以上</div>
      </div>

      <transition name="panel-fade">
        <div v-if="selectedPoint" class="detail-panel">
          <div class="panel-header">
            <h3>{{ selectedPoint.cityName }}</h3>
            <el-button type="text" icon="el-icon-close" @click="selectedPoint = null"></el-button>
          </div>
          <p><span>国家：</span>{{ selectedPoint.countryName }}</p>
          <p><span>公司数量：</span>{{ selectedPoint.companyCount }} 家</p>
          <p><span>地址：</span>{{ selectedPoint.address }}</p>
          <p><span>业务：</span>{{ selectedPoint.business }}</p>
        </div>
      </transition>
    </div>
  </imc-main-container>
</template>

<script>
import * as echarts from "echarts";
import "echarts-gl";

export default {
  name: "WorldMapDrill",
  data() {
    return {
      chart: null,
      currentMapName: "world",
      currentCountryCode: "",
      currentCountryName: "世界",
      geoJsonCache: new Map(),
      allCountriesGeoJson: null,
      loading: false,
      loadingText: "地图加载中...",
      errorMessage: "",
      selectedPoint: null,
      countryCodeMap: {
        China: "CN",
        中国: "CN",
        "United States": "US",
        "United States of America": "US",
        美国: "US",
        Japan: "JP",
        日本: "JP",
        Germany: "DE",
        德国: "DE",
        "United Kingdom": "GB",
        英国: "GB",
        France: "FR",
        法国: "FR",
        Australia: "AU",
        澳大利亚: "AU",
        Brazil: "BR",
        巴西: "BR",
        India: "IN",
        印度: "IN",
        Russia: "RU",
        俄罗斯: "RU",
        Korea: "KR",
        "South Korea": "KR",
        韩国: "KR",
        Singapore: "SG",
        新加坡: "SG",
        Canada: "CA",
        加拿大: "CA",
        Mexico: "MX",
        墨西哥: "MX",
        Italy: "IT",
        意大利: "IT",
      },
      businessPoints: [
        { countryName: "中国", countryCode: "CN", cityName: "北京", value: [116.407394, 39.904211, 15], companyCount: 15, address: "北京市朝阳区", business: "总部与研发中心" },
        { countryName: "中国", countryCode: "CN", cityName: "上海", value: [121.473701, 31.230416, 12], companyCount: 12, address: "上海市浦东新区", business: "金融服务中心" },
        { countryName: "中国", countryCode: "CN", cityName: "深圳", value: [114.057868, 22.543099, 8], companyCount: 8, address: "深圳市南山区", business: "科技创新中心" },
        { countryName: "美国", countryCode: "US", cityName: "纽约", value: [-74.005974, 40.712776, 10], companyCount: 10, address: "New York Manhattan", business: "北美总部" },
        { countryName: "美国", countryCode: "US", cityName: "旧金山", value: [-122.419418, 37.774929, 9], companyCount: 9, address: "San Francisco Bay Area", business: "技术研发中心" },
        { countryName: "日本", countryCode: "JP", cityName: "东京", value: [139.691711, 35.689487, 8], companyCount: 8, address: "东京都千代田区", business: "亚太区域总部" },
        { countryName: "德国", countryCode: "DE", cityName: "法兰克福", value: [8.682127, 50.110924, 6], companyCount: 6, address: "Frankfurt Finance District", business: "欧洲总部" },
        { countryName: "英国", countryCode: "GB", cityName: "伦敦", value: [-0.127758, 51.507351, 7], companyCount: 7, address: "London City", business: "英国及爱尔兰总部" },
        { countryName: "法国", countryCode: "FR", cityName: "巴黎", value: [2.352222, 48.856613, 5], companyCount: 5, address: "Paris CBD", business: "法国及北非总部" },
        { countryName: "澳大利亚", countryCode: "AU", cityName: "悉尼", value: [151.20929, -33.86882, 5], companyCount: 5, address: "Sydney Harbour", business: "大洋洲总部" },
        { countryName: "巴西", countryCode: "BR", cityName: "圣保罗", value: [-46.633308, -23.55052, 4], companyCount: 4, address: "Sao Paulo Paulista", business: "南美总部" },
        { countryName: "印度", countryCode: "IN", cityName: "孟买", value: [72.877655, 19.07609, 6], companyCount: 6, address: "Mumbai Bandra", business: "南亚总部" },
        { countryName: "新加坡", countryCode: "SG", cityName: "新加坡", value: [103.81984, 1.35208, 8], companyCount: 8, address: "Marina Bay", business: "东南亚总部" },
      ],
    };
  },
  mounted() {
    this.initWorldMap();
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    if (this.chart) {
      this.chart.dispose();
      this.chart = null;
    }
  },
  methods: {
    async initWorldMap() {
      this.loading = true;
      this.loadingText = "世界地图加载中...";
      this.errorMessage = "";
      try {
        const response = await fetch("/maps/world.json");
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const worldGeoJson = await response.json();
        echarts.registerMap("world", worldGeoJson);
        this.initChart();
        this.renderMap("world");
      } catch (error) {
        console.error("世界地图加载失败:", error);
        this.errorMessage = "世界地图加载失败，请检查 /maps/world.json";
      } finally {
        this.loading = false;
      }
    },
    initChart() {
      if (!this.$refs.chartRef) return;
      if (this.chart) {
        this.chart.dispose();
      }
      this.chart = echarts.init(this.$refs.chartRef, "dark");
      this.bindChartEvents();
    },
    bindChartEvents() {
      if (!this.chart) return;

      this.chart.on("dblclick", async (params) => {
        if (this.currentMapName !== "world" || !params.name || this.loading) return;
        await this.drillToCountry(params.name);
      });

      this.chart.on("click", (params) => {
        if (params.componentSubType === "scatter" || params.componentSubType === "effectScatter") {
          this.selectedPoint = params.data;
        }
      });
    },
    async loadCountryGeoJson(countryCode) {
      if (this.geoJsonCache.has(countryCode)) {
        return this.geoJsonCache.get(countryCode);
      }

      if (!this.allCountriesGeoJson) {
        const response = await fetch("https://cdn.jsdelivr.net/gh/datasets/geo-countries@master/data/countries.geojson");
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        this.allCountriesGeoJson = await response.json();
      }

      const upperCode = String(countryCode || "").toUpperCase();
      const feature = (this.allCountriesGeoJson.features || []).find((item) => {
        const props = item.properties || {};
        return [
          props.ISO_A2,
          props.iso_a2,
          props.WB_A2,
          props.ADM0_A3,
          props.ISO_A3,
          props["ISO3166-1-Alpha-2"],
          props["ISO3166-1-Alpha-3"],
        ]
          .filter(Boolean)
          .map((code) => String(code).toUpperCase())
          .includes(upperCode);
      });

      if (!feature) {
        throw new Error(`未找到 ${countryCode} 对应的 GeoJSON`);
      }

      const geoJson = {
        type: "FeatureCollection",
        features: [feature],
      };
      this.geoJsonCache.set(countryCode, geoJson);
      return geoJson;
    },
    renderMap(mapName) {
      if (!this.chart) return;

      const visiblePoints = this.getVisiblePoints();
      const highlightPoints = visiblePoints.filter((point) => point.companyCount >= 8);
      const normalPoints = visiblePoints.filter((point) => point.companyCount < 8);
      const option = {
        backgroundColor: "transparent",
        tooltip: {
          trigger: "item",
          backgroundColor: "rgba(15, 23, 42, 0.95)",
          borderColor: "rgba(96, 165, 250, 0.35)",
          borderWidth: 1,
          padding: [10, 14],
          textStyle: { color: "#f8fafc" },
          formatter: (params) => this.formatTooltip(params),
        },
        geo: {
          map: mapName,
          roam: true,
          zoom: mapName === "world" ? 1.15 : 1,
          scaleLimit: { min: 0.8, max: 8 },
          label: { show: false, color: "#e2e8f0" },
          itemStyle: {
            areaColor: "#1e3a5f",
            borderColor: "rgba(96, 165, 250, 0.78)",
            borderWidth: 1,
            shadowBlur: 14,
            shadowColor: "rgba(59, 130, 246, 0.22)",
          },
          emphasis: {
            label: { show: true, color: "#fff" },
            itemStyle: { areaColor: "#2d5a87" },
          },
        },
        series: [
          {
            name: "业务点位",
            type: "scatter",
            coordinateSystem: "geo",
            data: normalPoints.map((point) => ({
              ...point,
              symbolSize: this.getPointSize(point.companyCount),
              itemStyle: { color: this.getPointColor(point.companyCount) },
            })),
          },
          {
            name: "重点业务点位",
            type: "effectScatter",
            coordinateSystem: "geo",
            showEffectOn: "render",
            rippleEffect: { brushType: "stroke", scale: 3.6 },
            data: highlightPoints.map((point) => ({
              ...point,
              symbolSize: this.getPointSize(point.companyCount),
              itemStyle: {
                color: this.getPointColor(point.companyCount),
                shadowBlur: 16,
                shadowColor: this.getPointColor(point.companyCount),
              },
            })),
          },
        ],
      };

      this.chart.clear();
      this.chart.setOption(option, true);
    },
    async drillToCountry(countryName) {
      const countryCode = this.normalizeCountryCode(countryName);
      if (!countryCode) {
        this.$message.warning(`暂不支持 ${countryName} 下钻`);
        return;
      }

      this.loading = true;
      this.loadingText = `${countryName} 地图加载中...`;
      try {
        const geoJson = await this.loadCountryGeoJson(countryCode);
        echarts.registerMap(countryCode, geoJson);
        this.currentMapName = countryCode;
        this.currentCountryCode = countryCode;
        this.currentCountryName = countryName;
        this.selectedPoint = null;
        this.renderMap(countryCode);
      } catch (error) {
        console.error(`${countryName} GeoJSON 加载失败:`, error);
        this.$message.error(`${countryName} 地图暂不可用`);
      } finally {
        this.loading = false;
      }
    },
    resetToWorld() {
      this.currentMapName = "world";
      this.currentCountryCode = "";
      this.currentCountryName = "世界";
      this.selectedPoint = null;
      this.renderMap("world");
    },
    formatTooltip(params) {
      if (params.componentSubType === "scatter" || params.componentSubType === "effectScatter") {
        const point = params.data;
        return `
          <div style="font-weight: 600; color: #93c5fd; margin-bottom: 8px;">${point.cityName}</div>
          <div style="line-height: 1.8;">
            <div>国家：${point.countryName}</div>
            <div>公司数量：${point.companyCount} 家</div>
            <div>业务：${point.business}</div>
          </div>
        `;
      }
      if (this.currentMapName === "world" && params.name) {
        return `<div style="font-weight: 600;">${params.name}</div><div style="color: #93c5fd; margin-top: 4px;">双击下钻到国家地图</div>`;
      }
      return params.name || "";
    },
    getVisiblePoints() {
      if (this.currentMapName === "world") {
        return this.businessPoints;
      }
      return this.businessPoints.filter((point) => point.countryCode === this.currentCountryCode);
    },
    getPointColor(count) {
      if (count >= 10) return "#ef4444";
      if (count >= 7) return "#f59e0b";
      if (count >= 4) return "#10b981";
      return "#3b82f6";
    },
    getPointSize(count) {
      return Math.max(10, Math.min(28, count * 1.8));
    },
    normalizeCountryCode(countryName) {
      return this.countryCodeMap[countryName] || "";
    },
    handleResize() {
      if (this.chart) {
        this.chart.resize();
      }
    },
  },
};
</script>

<style scoped lang="scss">
.world-map-drill {
  min-width: 0;
  min-height: calc(100vh - 120px);
  padding: 20px;
  color: #f8fafc;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
}

.map-header {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.map-title {
  margin: 0 0 8px;
  font-size: 30px;
  font-weight: 700;
  background: linear-gradient(135deg, #60a5fa, #3b82f6, #2563eb);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.map-subtitle {
  margin: 0;
  color: #94a3b8;
  font-size: 14px;
}

.map-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.level-tag {
  padding: 8px 12px;
  color: #bfdbfe;
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid rgba(96, 165, 250, 0.28);
  border-radius: 999px;
}

.back-button {
  color: #bfdbfe;
  background: rgba(15, 23, 42, 0.82);
  border-color: rgba(96, 165, 250, 0.45);
}

.map-shell {
  position: relative;
  min-height: 650px;
  border: 1px solid rgba(96, 165, 250, 0.18);
  border-radius: 18px;
  overflow: hidden;
  background: radial-gradient(circle at 50% 45%, rgba(59, 130, 246, 0.16), rgba(15, 23, 42, 0.15) 62%);
  box-shadow: 0 0 60px rgba(37, 99, 235, 0.18);
}

.map-chart {
  width: 100%;
  height: 650px;
}

.map-loading {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #bfdbfe;
  background: rgba(15, 23, 42, 0.48);
  backdrop-filter: blur(4px);
}

.map-error {
  position: absolute;
  top: 22px;
  left: 50%;
  z-index: 6;
  width: min(460px, calc(100% - 32px));
  transform: translateX(-50%);
}

.map-legend,
.detail-panel {
  position: absolute;
  z-index: 4;
  background: rgba(15, 23, 42, 0.86);
  border: 1px solid rgba(96, 165, 250, 0.28);
  border-radius: 14px;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.32);
  backdrop-filter: blur(10px);
}

.map-legend {
  left: 22px;
  bottom: 22px;
  padding: 14px 16px;
  color: #cbd5e1;
  font-size: 12px;
}

.legend-title {
  margin-bottom: 10px;
  color: #93c5fd;
  font-weight: 600;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  box-shadow: 0 0 10px currentColor;
}

.legend-dot.low {
  background: #3b82f6;
  color: #3b82f6;
}

.legend-dot.medium {
  background: #10b981;
  color: #10b981;
}

.legend-dot.high {
  background: #f59e0b;
  color: #f59e0b;
}

.legend-dot.very-high {
  background: #ef4444;
  color: #ef4444;
}

.detail-panel {
  right: 22px;
  top: 22px;
  width: 320px;
  padding: 18px;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(96, 165, 250, 0.2);

  h3 {
    margin: 0;
    color: #f8fafc;
    font-size: 18px;
  }
}

.detail-panel p {
  margin: 10px 0;
  color: #e2e8f0;
  line-height: 1.7;

  span {
    color: #93c5fd;
  }
}

.panel-fade-enter-active,
.panel-fade-leave-active {
  transition: all 0.25s ease;
}

.panel-fade-enter,
.panel-fade-leave-to {
  transform: translateX(18px);
  opacity: 0;
}

@media (max-width: 768px) {
  .world-map-drill {
    padding: 12px;
  }

  .map-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .map-actions {
    align-items: flex-start;
    flex-direction: column;
  }

  .map-title {
    font-size: 24px;
  }

  .map-shell {
    min-height: 520px;
  }

  .map-chart {
    height: 520px;
  }

  .detail-panel {
    left: 12px;
    right: 12px;
    top: 12px;
    width: auto;
  }

  .map-legend {
    left: 12px;
    bottom: 12px;
  }
}
</style>
