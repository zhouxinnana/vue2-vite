<template>
  <imc-main-container class="world-map-drill">
    <div class="map-header">
      <div>
        <h1 class="map-title">全球业务地图</h1>
        <p class="map-subtitle">双击国家进入 3D 区域沙盘，点击分公司光标查看详情</p>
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

    <div class="map-shell" :class="{ 'is-drilling': drilling }">
      <div class="map-grid"></div>
      <div class="map-orbit orbit-one"></div>
      <div class="map-orbit orbit-two"></div>
      <div class="energy-core"></div>
      <div class="scan-layer"></div>
      <div class="map-hud hud-left">
        <span>GLOBAL BUSINESS NETWORK</span>
        <strong>{{ visiblePointCount }}</strong>
      </div>
      <div class="map-hud hud-right">
        <span>ACTIVE REGION</span>
        <strong>{{ currentCountryName }}</strong>
      </div>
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
      drilling: false,
      drillTimer: null,
      lastDrillClick: {
        name: "",
        time: 0,
      },
      countryDetailMap: {
        CN: "/maps/countries/CN.json",
      },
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
    if (this.drillTimer) {
      clearTimeout(this.drillTimer);
      this.drillTimer = null;
    }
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

      this.chart.on("dblclick", this.handleDrillEvent);

      this.chart.on("click", (params) => {
        if (params.componentSubType === "scatter3D" && params.seriesName !== "重点业务光晕") {
          this.selectedPoint = params.data;
        }
        this.handleDrillClickFallback(params);
      });
    },
    async handleDrillEvent(params) {
      const countryName = this.getDrillCountryName(params);
      if (!countryName || this.currentMapName !== "world" || this.loading) return;
      await this.drillToCountry(countryName);
    },
    async handleDrillClickFallback(params) {
      const countryName = this.getDrillCountryName(params);
      if (!countryName || this.currentMapName !== "world" || this.loading) return;

      const now = Date.now();
      const isDoubleClick = this.lastDrillClick.name === countryName && now - this.lastDrillClick.time <= 420;
      this.lastDrillClick = { name: countryName, time: now };
      if (isDoubleClick) {
        await this.drillToCountry(countryName);
      }
    },
    getDrillCountryName(params) {
      if (!params) return "";
      if (params.componentSubType === "scatter3D" && params.data) {
        return params.data.countryName || "";
      }
      return params.name || "";
    },
    async loadCountryGeoJson(countryCode) {
      if (this.geoJsonCache.has(countryCode)) {
        return this.geoJsonCache.get(countryCode);
      }

      const detailGeoJson = await this.loadLocalCountryDetailGeoJson(countryCode);
      if (detailGeoJson) {
        this.geoJsonCache.set(countryCode, detailGeoJson);
        return detailGeoJson;
      }

      const outlineGeoJson = await this.loadCountryOutlineGeoJson(countryCode);
      this.geoJsonCache.set(countryCode, outlineGeoJson);
      return outlineGeoJson;
    },
    async loadLocalCountryDetailGeoJson(countryCode) {
      const detailPath = this.countryDetailMap[String(countryCode || "").toUpperCase()];
      if (!detailPath) return null;

      try {
        const response = await fetch(detailPath);
        if (!response.ok) return null;
        return await response.json();
      } catch (error) {
        console.warn(`${countryCode} 本地细分地图加载失败，回退国家轮廓:`, error);
        return null;
      }
    },
    async loadCountryOutlineGeoJson(countryCode) {
      const upperCode = String(countryCode || "").toUpperCase();

      if (!this.allCountriesGeoJson) {
        const response = await fetch("https://cdn.jsdelivr.net/gh/datasets/geo-countries@master/data/countries.geojson");
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        this.allCountriesGeoJson = await response.json();
      }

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
      return geoJson;
    },
    renderMap(mapName) {
      if (!this.chart) return;

      const visiblePoints = this.getVisiblePoints();
      const highlightPoints = visiblePoints.filter((point) => point.companyCount >= 8);
      const normalPoints = visiblePoints.filter((point) => point.companyCount < 8);
      const flightLines = this.getFlightLines(visiblePoints);
      const isWorld = mapName === "world";
      const option = {
        backgroundColor: "transparent",
        tooltip: {
          trigger: "item",
          backgroundColor: "rgba(15, 23, 42, 0.95)",
          borderColor: "rgba(56, 189, 248, 0.45)",
          borderWidth: 1,
          padding: [10, 14],
          textStyle: { color: "#f8fafc" },
          formatter: (params) => this.formatTooltip(params),
        },
        geo3D: {
          map: mapName,
          roam: true,
          boxWidth: isWorld ? 160 : 96,
          boxDepth: isWorld ? 70 : 54,
          regionHeight: isWorld ? 2.8 : 6.2,
          shading: "realistic",
          realisticMaterial: {
            roughness: 0.72,
            metalness: 0.22,
          },
          postEffect: {
            enable: true,
            bloom: {
              enable: true,
              bloomIntensity: 0.28,
            },
            SSAO: {
              enable: true,
              radius: 2,
              intensity: 1.35,
            },
          },
          temporalSuperSampling: { enable: true },
          light: {
            main: {
              color: "#dff7ff",
              intensity: 1.35,
              shadow: true,
              alpha: 42,
              beta: 18,
            },
            ambient: {
              color: "#7dd3fc",
              intensity: 0.5,
            },
            ambientCubemap: {
              exposure: 0.9,
              diffuseIntensity: 0.55,
              specularIntensity: 0.8,
            },
          },
          viewControl: {
            projection: "perspective",
            autoRotate: false,
            distance: isWorld ? 118 : 42,
            minDistance: 24,
            maxDistance: 180,
            alpha: isWorld ? 46 : 58,
            beta: 0,
            center: [0, 0, 0],
            rotateSensitivity: 1.1,
            zoomSensitivity: 1.2,
            panSensitivity: 0.75,
            animation: true,
            animationDurationUpdate: 920,
            animationEasingUpdate: "cubicOut",
          },
          label: {
            show: false,
            color: "#dff7ff",
            fontSize: 13,
            distance: 5,
          },
          itemStyle: {
            color: "rgba(10, 78, 125, 0.94)",
            borderColor: "rgba(125, 211, 252, 1)",
            borderWidth: 1.45,
            opacity: 0.96,
          },
          emphasis: {
            label: {
              show: true,
              color: "#f8fafc",
              fontWeight: 600,
            },
            itemStyle: {
              color: "rgba(14, 165, 233, 0.98)",
              borderColor: "#e0f2fe",
              borderWidth: 1.8,
            },
          },
        },
        series: [
          {
            name: "城市能量柱",
            type: "bar3D",
            coordinateSystem: "geo3D",
            data: visiblePoints.map((point) => ({
              ...point,
              value: [point.value[0], point.value[1], Math.max(4, point.companyCount * 1.6)],
              itemStyle: {
                color: this.getColumnColor(point.companyCount),
                opacity: 0.86,
              },
            })),
            bevelSize: 0.25,
            bevelSmoothness: 3,
            minHeight: 2,
            shading: "lambert",
            barSize: isWorld ? 1.2 : 0.75,
            silent: true,
          },
          {
            name: "业务能量链路",
            type: "lines3D",
            coordinateSystem: "geo3D",
            data: flightLines,
            effect: {
              show: true,
              trailWidth: 3,
              trailLength: 0.22,
              trailOpacity: 0.9,
              trailColor: "#7dd3fc",
              constantSpeed: isWorld ? 18 : 12,
            },
            lineStyle: {
              color: "rgba(56, 189, 248, 0.5)",
              width: isWorld ? 1.2 : 1,
              opacity: 0.38,
            },
            blendMode: "lighter",
            silent: true,
          },
          {
            name: "业务点位",
            type: "scatter3D",
            coordinateSystem: "geo3D",
            data: normalPoints.map((point) => ({
              ...point,
              value: [point.value[0], point.value[1], point.companyCount],
              itemStyle: {
                color: this.getPointColor(point.companyCount),
                opacity: 0.96,
                borderColor: "#e0f2fe",
                borderWidth: 1,
              },
            })),
            symbol: "circle",
            symbolSize: (value) => this.getPointSize(value[2]),
            blendMode: "lighter",
            emphasis: {
              itemStyle: {
                color: "#e0f2fe",
              },
            },
          },
          {
            name: "重点业务光晕",
            type: "scatter3D",
            coordinateSystem: "geo3D",
            data: highlightPoints.map((point) => ({
              ...point,
              value: [point.value[0], point.value[1], point.companyCount],
              itemStyle: {
                color: "rgba(56, 189, 248, 0.32)",
                opacity: 0.7,
                borderColor: "rgba(224, 242, 254, 0.65)",
                borderWidth: 1,
              },
            })),
            symbol: "circle",
            symbolSize: (value) => this.getPointSize(value[2]) + 14,
            blendMode: "lighter",
            silent: true,
          },
          {
            name: "重点业务点位",
            type: "scatter3D",
            coordinateSystem: "geo3D",
            data: highlightPoints.map((point) => ({
              ...point,
              value: [point.value[0], point.value[1], point.companyCount],
              itemStyle: {
                color: this.getPointColor(point.companyCount),
                opacity: 1,
                borderColor: "#f8fafc",
                borderWidth: 1.4,
              },
            })),
            symbol: "circle",
            symbolSize: (value) => this.getPointSize(value[2]),
            blendMode: "lighter",
            emphasis: {
              itemStyle: {
                color: "#f8fafc",
              },
            },
          },
        ],
      };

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
      this.startDrillEffect();
      try {
        await this.sleep(260);
        const geoJson = await this.loadCountryGeoJson(countryCode);
        echarts.registerMap(countryCode, geoJson);
        this.currentMapName = countryCode;
        this.currentCountryCode = countryCode;
        this.currentCountryName = countryName;
        this.selectedPoint = null;
        this.renderMap(countryCode);
        await this.sleep(420);
      } catch (error) {
        console.error(`${countryName} GeoJSON 加载失败:`, error);
        this.$message.error(`${countryName} 地图暂不可用`);
      } finally {
        this.loading = false;
        this.finishDrillEffect();
      }
    },
    async resetToWorld() {
      this.startDrillEffect();
      await this.sleep(220);
      this.currentMapName = "world";
      this.currentCountryCode = "";
      this.currentCountryName = "世界";
      this.selectedPoint = null;
      this.renderMap("world");
      this.drillTimer = setTimeout(() => {
        this.finishDrillEffect();
      }, 520);
    },
    startDrillEffect() {
      if (this.drillTimer) {
        clearTimeout(this.drillTimer);
        this.drillTimer = null;
      }
      this.drilling = true;
    },
    finishDrillEffect() {
      this.drilling = false;
      if (this.drillTimer) {
        clearTimeout(this.drillTimer);
        this.drillTimer = null;
      }
    },
    sleep(duration) {
      return new Promise((resolve) => {
        setTimeout(resolve, duration);
      });
    },
    formatTooltip(params) {
      if (params.componentSubType === "scatter3D") {
        const point = params.data;
        return `
          <div style="font-weight: 600; color: #93c5fd; margin-bottom: 8px;">${point.cityName}</div>
          <div style="line-height: 1.8;">
            <div>国家：${point.countryName}</div>
            <div>公司数量：${point.companyCount} 家</div>
            <div>业务：${point.business}</div>
            ${this.currentMapName === "world" ? '<div style="color: #7dd3fc; margin-top: 4px;">双击该点下钻到国家地图</div>' : ""}
          </div>
        `;
      }
      if (this.currentMapName === "world" && params.name) {
        return `<div style="font-weight: 600;">${params.name}</div><div style="color: #93c5fd; margin-top: 4px;">双击国家区域下钻</div>`;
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
    getColumnColor(count) {
      if (count >= 10) return "rgba(251, 113, 133, 0.92)";
      if (count >= 7) return "rgba(251, 191, 36, 0.9)";
      if (count >= 4) return "rgba(34, 197, 94, 0.86)";
      return "rgba(56, 189, 248, 0.84)";
    },
    getFlightLines(points) {
      if (!points.length) return [];
      const hubPoint = this.currentMapName === "world"
        ? points.find((point) => point.cityName === "北京") || points[0]
        : points.reduce((maxPoint, point) => (point.companyCount > maxPoint.companyCount ? point : maxPoint), points[0]);

      return points
        .filter((point) => point.cityName !== hubPoint.cityName)
        .map((point) => ({
          coords: [
            [hubPoint.value[0], hubPoint.value[1], Math.max(8, hubPoint.companyCount * 1.8)],
            [point.value[0], point.value[1], Math.max(6, point.companyCount * 1.8)],
          ],
          value: point.companyCount,
        }));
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
  computed: {
    visiblePointCount() {
      return this.getVisiblePoints().length;
    },
  },
};
</script>

<style scoped lang="scss">
.world-map-drill {
  min-width: 0;
  min-height: calc(100vh - 120px);
  padding: 20px;
  color: #e0f2fe;
  background:
    radial-gradient(circle at 50% 22%, rgba(14, 165, 233, 0.2), transparent 30%),
    radial-gradient(circle at 50% 70%, rgba(30, 64, 175, 0.24), transparent 36%),
    linear-gradient(135deg, #021027 0%, #06294a 48%, #020617 100%);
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
  color: #f8fafc;
  font-size: 32px;
  font-weight: 800;
  letter-spacing: 1px;
  text-shadow: 0 0 18px rgba(56, 189, 248, 0.46);
  background: linear-gradient(135deg, #f8fafc 0%, #7dd3fc 48%, #38bdf8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.map-subtitle {
  margin: 0;
  color: #8ecae6;
  font-size: 14px;
  letter-spacing: 0.5px;
}

.map-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.level-tag {
  position: relative;
  padding: 9px 14px;
  color: #dff7ff;
  background: linear-gradient(135deg, rgba(14, 116, 144, 0.42), rgba(8, 47, 73, 0.72));
  border: 1px solid rgba(56, 189, 248, 0.42);
  border-radius: 999px;
  box-shadow: inset 0 0 18px rgba(56, 189, 248, 0.12), 0 0 22px rgba(14, 165, 233, 0.12);
}

.back-button {
  min-height: 36px;
  color: #dff7ff;
  background: linear-gradient(135deg, rgba(12, 74, 110, 0.88), rgba(3, 24, 47, 0.9));
  border-color: rgba(56, 189, 248, 0.55);
  box-shadow: 0 0 18px rgba(56, 189, 248, 0.16);
}

.map-shell {
  position: relative;
  min-height: 650px;
  border: 1px solid rgba(56, 189, 248, 0.26);
  border-radius: 20px;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.16), transparent 34%),
    radial-gradient(circle at 50% 76%, rgba(37, 99, 235, 0.18), transparent 42%),
    linear-gradient(180deg, rgba(3, 24, 47, 0.94), rgba(2, 12, 30, 0.98));
  box-shadow: inset 0 0 72px rgba(56, 189, 248, 0.08), 0 0 70px rgba(14, 165, 233, 0.16);
  transform: translateZ(0);
  transition: filter 0.36s ease, transform 0.42s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.42s ease;
}

.map-shell::before,
.map-shell::after {
  position: absolute;
  z-index: 3;
  width: 90px;
  height: 90px;
  content: "";
  pointer-events: none;
}

.map-shell::before {
  top: 16px;
  left: 16px;
  border-top: 2px solid rgba(125, 211, 252, 0.75);
  border-left: 2px solid rgba(125, 211, 252, 0.75);
  filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.8));
}

.map-shell::after {
  right: 16px;
  bottom: 16px;
  border-right: 2px solid rgba(125, 211, 252, 0.75);
  border-bottom: 2px solid rgba(125, 211, 252, 0.75);
  filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.8));
}

.map-grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(56, 189, 248, 0.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 189, 248, 0.09) 1px, transparent 1px);
  background-size: 46px 46px;
  mask-image: radial-gradient(circle at 50% 48%, rgba(0, 0, 0, 0.92), transparent 72%);
  animation: gridDrift 12s linear infinite;
}

.map-orbit {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 1;
  pointer-events: none;
  border: 1px solid rgba(56, 189, 248, 0.18);
  border-radius: 50%;
  transform: translate(-50%, -50%) rotateX(68deg);
  box-shadow: 0 0 34px rgba(56, 189, 248, 0.08);
}

.orbit-one {
  width: min(76vw, 940px);
  height: min(76vw, 940px);
}

.orbit-two {
  width: min(54vw, 680px);
  height: min(54vw, 680px);
  border-style: dashed;
  animation: orbitPulse 5.2s ease-in-out infinite;
}

.energy-core {
  position: absolute;
  left: 50%;
  bottom: 28px;
  z-index: 1;
  width: min(68vw, 860px);
  height: 150px;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 50% 50%, rgba(125, 211, 252, 0.3), rgba(56, 189, 248, 0.1) 42%, transparent 72%),
    linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.18), transparent);
  border-top: 1px solid rgba(125, 211, 252, 0.34);
  border-radius: 50%;
  filter: blur(0.2px) drop-shadow(0 0 28px rgba(56, 189, 248, 0.28));
  transform: translateX(-50%) perspective(800px) rotateX(68deg);
  animation: corePulse 3.8s ease-in-out infinite;
}

.scan-layer {
  position: absolute;
  inset: 0;
  z-index: 6;
  pointer-events: none;
  opacity: 0;
  background:
    linear-gradient(180deg, transparent 0%, rgba(56, 189, 248, 0.08) 45%, rgba(125, 211, 252, 0.42) 50%, rgba(56, 189, 248, 0.08) 55%, transparent 100%),
    radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.2), transparent 34%);
  transform: translateY(-100%);
}

.is-drilling {
  filter: saturate(1.2) brightness(1.12);
  transform: scale(0.985);
  box-shadow: inset 0 0 100px rgba(56, 189, 248, 0.14), 0 0 96px rgba(14, 165, 233, 0.24);
}

.is-drilling .scan-layer {
  animation: scanDown 0.86s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.is-drilling .map-chart {
  transform: scale(1.02);
}

.map-hud {
  position: absolute;
  top: 20px;
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 38px;
  padding: 8px 14px;
  color: #8ecae6;
  font-size: 12px;
  letter-spacing: 1px;
  background: linear-gradient(135deg, rgba(6, 78, 118, 0.34), rgba(2, 12, 30, 0.68));
  border: 1px solid rgba(56, 189, 248, 0.28);
  border-radius: 10px;
  box-shadow: inset 0 0 18px rgba(56, 189, 248, 0.08), 0 0 22px rgba(14, 165, 233, 0.12);
  backdrop-filter: blur(8px);
}

.map-hud strong {
  color: #f8fafc;
  font-size: 16px;
  font-family: DIN Alternate, Arial, sans-serif;
}

.hud-left {
  left: 22px;
}

.hud-right {
  right: 22px;
}

.map-chart {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 650px;
  transition: transform 0.52s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.map-loading {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #dff7ff;
  background: rgba(2, 12, 30, 0.5);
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
  background: linear-gradient(135deg, rgba(5, 31, 58, 0.82), rgba(2, 12, 30, 0.9));
  border: 1px solid rgba(56, 189, 248, 0.32);
  border-radius: 16px;
  box-shadow: inset 0 0 22px rgba(56, 189, 248, 0.08), 0 18px 42px rgba(2, 12, 30, 0.42);
  backdrop-filter: blur(12px);
}

.map-legend {
  left: 22px;
  bottom: 22px;
  padding: 14px 16px;
  color: #c7e9ff;
  font-size: 12px;
}

.legend-title {
  margin-bottom: 10px;
  color: #7dd3fc;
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

.detail-panel::before {
  position: absolute;
  top: 0;
  left: 16px;
  right: 16px;
  height: 1px;
  content: "";
  background: linear-gradient(90deg, transparent, rgba(125, 211, 252, 0.9), transparent);
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(56, 189, 248, 0.22);

  h3 {
    margin: 0;
    color: #f8fafc;
    font-size: 18px;
  }
}

.detail-panel p {
  margin: 10px 0;
  color: #dff7ff;
  line-height: 1.7;

  span {
    color: #7dd3fc;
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

@keyframes scanDown {
  0% {
    opacity: 0;
    transform: translateY(-100%);
  }

  18% {
    opacity: 1;
  }

  100% {
    opacity: 0;
    transform: translateY(100%);
  }
}

@keyframes orbitPulse {
  0%,
  100% {
    opacity: 0.35;
    transform: translate(-50%, -50%) rotateX(68deg) scale(1);
  }

  50% {
    opacity: 0.68;
    transform: translate(-50%, -50%) rotateX(68deg) scale(1.04);
  }
}

@keyframes gridDrift {
  0% {
    background-position: 0 0, 0 0;
  }

  100% {
    background-position: 46px 46px, 46px 46px;
  }
}

@keyframes corePulse {
  0%,
  100% {
    opacity: 0.52;
    transform: translateX(-50%) perspective(800px) rotateX(68deg) scale(0.98);
  }

  50% {
    opacity: 0.88;
    transform: translateX(-50%) perspective(800px) rotateX(68deg) scale(1.04);
  }
}

@media (prefers-reduced-motion: reduce) {
  .map-shell,
  .map-chart,
  .map-grid,
  .energy-core,
  .orbit-two,
  .scan-layer {
    animation: none !important;
    transition: none !important;
  }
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

  .map-hud {
    display: none;
  }

  .map-orbit,
  .energy-core {
    display: none;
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
