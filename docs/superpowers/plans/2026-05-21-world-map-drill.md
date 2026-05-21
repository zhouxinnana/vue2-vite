# ECharts 世界地图下钻实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 superpowers:subagent-driven-development（推荐）或 superpowers:executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 新增一个科技深色系 2D 世界地图下钻页面，支持双击国家加载在线 GeoJSON、切换国家地图、叠加业务散点并返回世界地图。

**架构：** 以 `src/views/pages/WorldMapDrill.vue` 作为独立页面实现，避免影响现有 `GlobeDemo.vue`。GeoJSON 加载、国家映射、业务点位和 ECharts 配置先放在页面内，保持首期实现集中且易验证。通过 `src/router/index.js` 增加 Demo 路由入口。

**技术栈：** Vue 2.7 选项式 API、Vite 3、Element UI、Apache ECharts 5.5、echarts-gl 2.0、浏览器 Fetch API。

---

## 文件结构

- 创建：`src/views/pages/WorldMapDrill.vue`
  - 职责：世界地图和国家地图渲染、GeoJSON 加载缓存、业务散点数据、双击下钻、返回世界、详情面板和深色科技风格。
- 修改：`src/router/index.js`
  - 职责：在 `demoPageRoutes` 中新增 `demo/world-map-drill` 路由，便于通过菜单和 URL 访问。
- 修改：`changelog/2026-05-21-session.md`
  - 职责：追加实现变更日志，记录新增页面和路由。

---

### 任务 1：新增 WorldMapDrill 页面骨架

**文件：**
- 创建：`src/views/pages/WorldMapDrill.vue`

- [ ] **步骤 1：创建页面模板、生命周期和基础状态**

创建 `src/views/pages/WorldMapDrill.vue`，写入以下基础结构：

```vue
<template>
  <imc-main-container class="world-map-drill">
    <div class="map-header">
      <div>
        <h1 class="map-title">全球业务地图</h1>
        <p class="map-subtitle">双击国家查看区域业务分布</p>
      </div>
      <el-button
        v-if="currentMapName !== 'world'"
        size="small"
        icon="el-icon-back"
        class="back-button"
        @click="resetToWorld"
      >返回世界</el-button>
    </div>

    <div class="map-shell">
      <div ref="chartRef" class="map-chart"></div>

      <div v-if="loading" class="map-loading">
        <i class="el-icon-loading"></i>
        <span>{{ loadingText }}</span>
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
import * as echarts from 'echarts';
import 'echarts-gl';

export default {
  name: 'WorldMapDrill',
  data() {
    return {
      chart: null,
      currentMapName: 'world',
      currentCountryCode: '',
      currentCountryName: '世界',
      geoJsonCache: new Map(),
      loading: false,
      loadingText: '地图加载中...',
      selectedPoint: null,
    };
  },
  mounted() {
    this.initWorldMap();
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
    if (this.chart) {
      this.chart.dispose();
      this.chart = null;
    }
  },
  methods: {
    async initWorldMap() {
      this.loading = true;
      this.loadingText = '世界地图加载中...';
      try {
        const response = await fetch('/maps/world.json');
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const worldGeoJson = await response.json();
        echarts.registerMap('world', worldGeoJson);
        this.initChart();
        this.renderMap('world');
      } catch (error) {
        console.error('世界地图加载失败:', error);
        this.$message.error('世界地图加载失败，请检查 /maps/world.json');
      } finally {
        this.loading = false;
      }
    },
    initChart() {
      if (!this.$refs.chartRef) return;
      this.chart = echarts.init(this.$refs.chartRef, 'dark');
      this.bindChartEvents();
    },
    bindChartEvents() {},
    renderMap() {},
    resetToWorld() {},
    handleResize() {
      if (this.chart) {
        this.chart.resize();
      }
    },
  },
};
</script>
```

- [ ] **步骤 2：添加基础样式**

在同一文件底部追加：

```vue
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

.legend-dot.low { background: #3b82f6; color: #3b82f6; }
.legend-dot.medium { background: #10b981; color: #10b981; }
.legend-dot.high { background: #f59e0b; color: #f59e0b; }
.legend-dot.very-high { background: #ef4444; color: #ef4444; }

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
  .world-map-drill { padding: 12px; }
  .map-header { align-items: flex-start; flex-direction: column; gap: 12px; }
  .map-title { font-size: 24px; }
  .map-shell { min-height: 520px; }
  .map-chart { height: 520px; }
  .detail-panel { left: 12px; right: 12px; top: 12px; width: auto; }
  .map-legend { left: 12px; bottom: 12px; }
}
</style>
```

- [ ] **步骤 3：运行构建验证语法**

运行：`pnpm run build`

预期：构建通过；如果失败，错误应只与未实现空方法无关，Vue 文件语法不能报错。

---

### 任务 2：实现 GeoJSON 加载、国家映射和业务数据

**文件：**
- 修改：`src/views/pages/WorldMapDrill.vue`

- [ ] **步骤 1：在 data 中加入国家映射、业务点位和 CDN 配置**

将 `data()` 返回值扩展为：

```js
return {
  chart: null,
  currentMapName: 'world',
  currentCountryCode: '',
  currentCountryName: '世界',
  geoJsonCache: new Map(),
  loading: false,
  loadingText: '地图加载中...',
  selectedPoint: null,
  countryCodeMap: {
    China: 'CN', 中国: 'CN',
    'United States': 'US', 美国: 'US',
    Japan: 'JP', 日本: 'JP',
    Germany: 'DE', 德国: 'DE',
    'United Kingdom': 'GB', 英国: 'GB',
    France: 'FR', 法国: 'FR',
    Australia: 'AU', 澳大利亚: 'AU',
    Brazil: 'BR', 巴西: 'BR',
    India: 'IN', 印度: 'IN',
    Russia: 'RU', 俄罗斯: 'RU',
    Korea: 'KR', 韩国: 'KR',
    Singapore: 'SG', 新加坡: 'SG',
    Canada: 'CA', 加拿大: 'CA',
    Mexico: 'MX', 墨西哥: 'MX',
    Italy: 'IT', 意大利: 'IT',
  },
  businessPoints: [
    { countryName: '中国', countryCode: 'CN', cityName: '北京', value: [116.407394, 39.904211, 15], companyCount: 15, address: '北京市朝阳区', business: '总部与研发中心' },
    { countryName: '中国', countryCode: 'CN', cityName: '上海', value: [121.473701, 31.230416, 12], companyCount: 12, address: '上海市浦东新区', business: '金融服务中心' },
    { countryName: '美国', countryCode: 'US', cityName: '纽约', value: [-74.005974, 40.712776, 10], companyCount: 10, address: 'New York Manhattan', business: '北美总部' },
    { countryName: '美国', countryCode: 'US', cityName: '旧金山', value: [-122.419418, 37.774929, 9], companyCount: 9, address: 'San Francisco Bay Area', business: '技术研发中心' },
    { countryName: '日本', countryCode: 'JP', cityName: '东京', value: [139.691711, 35.689487, 8], companyCount: 8, address: '东京都千代田区', business: '亚太区域总部' },
    { countryName: '德国', countryCode: 'DE', cityName: '法兰克福', value: [8.682127, 50.110924, 6], companyCount: 6, address: 'Frankfurt Finance District', business: '欧洲总部' },
    { countryName: '英国', countryCode: 'GB', cityName: '伦敦', value: [-0.127758, 51.507351, 7], companyCount: 7, address: 'London City', business: '英国及爱尔兰总部' },
    { countryName: '法国', countryCode: 'FR', cityName: '巴黎', value: [2.352222, 48.856613, 5], companyCount: 5, address: 'Paris CBD', business: '法国及北非总部' },
    { countryName: '澳大利亚', countryCode: 'AU', cityName: '悉尼', value: [151.20929, -33.86882, 5], companyCount: 5, address: 'Sydney Harbour', business: '大洋洲总部' },
    { countryName: '巴西', countryCode: 'BR', cityName: '圣保罗', value: [-46.633308, -23.55052, 4], companyCount: 4, address: 'Sao Paulo Paulista', business: '南美总部' },
    { countryName: '印度', countryCode: 'IN', cityName: '孟买', value: [72.877655, 19.07609, 6], companyCount: 6, address: 'Mumbai Bandra', business: '南亚总部' },
    { countryName: '新加坡', countryCode: 'SG', cityName: '新加坡', value: [103.81984, 1.35208, 8], companyCount: 8, address: 'Marina Bay', business: '东南亚总部' },
  ],
};
```

- [ ] **步骤 2：添加 GeoJSON 加载方法**

在 `methods` 中添加：

```js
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

      const geoJson = { type: "FeatureCollection", features: [feature] };
      this.geoJsonCache.set(countryCode, geoJson);
      return geoJson;
},
```

- [ ] **步骤 3：添加点位筛选和视觉工具方法**

在 `methods` 中添加：

```js
getVisiblePoints() {
  if (this.currentMapName === 'world') {
    return this.businessPoints;
  }
  return this.businessPoints.filter((point) => point.countryCode === this.currentCountryCode);
},
getPointColor(count) {
  if (count >= 10) return '#ef4444';
  if (count >= 7) return '#f59e0b';
  if (count >= 4) return '#10b981';
  return '#3b82f6';
},
getPointSize(count) {
  return Math.max(10, Math.min(28, count * 1.8));
},
normalizeCountryCode(countryName) {
  return this.countryCodeMap[countryName] || '';
},
```

- [ ] **步骤 4：运行构建验证**

运行：`pnpm run build`

预期：构建通过；若网络 CDN URL 不可访问，不影响构建。

---

### 任务 3：实现地图配置、渲染和事件

**文件：**
- 修改：`src/views/pages/WorldMapDrill.vue`

- [ ] **步骤 1：实现 renderMap**

替换空 `renderMap() {}`：

```js
renderMap(mapName) {
  if (!this.chart) return;

  const visiblePoints = this.getVisiblePoints();
  const highlightPoints = visiblePoints.filter((point) => point.companyCount >= 8);
  const normalPoints = visiblePoints.filter((point) => point.companyCount < 8);

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(15, 23, 42, 0.95)',
      borderColor: 'rgba(96, 165, 250, 0.35)',
      borderWidth: 1,
      textStyle: { color: '#f8fafc' },
      formatter: (params) => this.formatTooltip(params),
    },
    geo: {
      map: mapName,
      roam: true,
      zoom: mapName === 'world' ? 1.15 : 1,
      scaleLimit: { min: 0.8, max: 8 },
      label: { show: false, color: '#e2e8f0' },
      itemStyle: {
        areaColor: '#1e3a5f',
        borderColor: 'rgba(96, 165, 250, 0.78)',
        borderWidth: 1,
        shadowBlur: 14,
        shadowColor: 'rgba(59, 130, 246, 0.22)',
      },
      emphasis: {
        label: { show: true, color: '#fff' },
        itemStyle: { areaColor: '#2d5a87' },
      },
    },
    series: [
      {
        name: '业务点位',
        type: 'scatter',
        coordinateSystem: 'geo',
        data: normalPoints.map((point) => ({
          ...point,
          symbolSize: this.getPointSize(point.companyCount),
          itemStyle: { color: this.getPointColor(point.companyCount) },
        })),
      },
      {
        name: '重点业务点位',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        showEffectOn: 'render',
        rippleEffect: { brushType: 'stroke', scale: 3.6 },
        data: highlightPoints.map((point) => ({
          ...point,
          symbolSize: this.getPointSize(point.companyCount),
          itemStyle: { color: this.getPointColor(point.companyCount), shadowBlur: 16, shadowColor: this.getPointColor(point.companyCount) },
        })),
      },
    ],
  };

  this.chart.clear();
  this.chart.setOption(option, true);
},
```

- [ ] **步骤 2：实现 tooltip 格式化**

在 `methods` 中添加：

```js
formatTooltip(params) {
  if (params.componentSubType === 'scatter' || params.componentSubType === 'effectScatter') {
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
  if (this.currentMapName === 'world' && params.name) {
    return `<div style="font-weight: 600;">${params.name}</div><div style="color: #93c5fd; margin-top: 4px;">双击下钻到国家地图</div>`;
  }
  return params.name || '';
},
```

- [ ] **步骤 3：实现事件绑定**

替换空 `bindChartEvents() {}`：

```js
bindChartEvents() {
  if (!this.chart) return;

  this.chart.on('dblclick', async (params) => {
    if (this.currentMapName !== 'world' || !params.name || this.loading) return;
    await this.drillToCountry(params.name);
  });

  this.chart.on('click', (params) => {
    if (params.componentSubType === 'scatter' || params.componentSubType === 'effectScatter') {
      this.selectedPoint = params.data;
    }
  });
},
```

- [ ] **步骤 4：实现下钻和返回**

替换空 `resetToWorld() {}`，并添加 `drillToCountry`：

```js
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
  this.currentMapName = 'world';
  this.currentCountryCode = '';
  this.currentCountryName = '世界';
  this.selectedPoint = null;
  this.renderMap('world');
},
```

- [ ] **步骤 5：运行构建验证**

运行：`pnpm run build`

预期：构建通过，无 Vue 模板或 ECharts 配置语法错误。

---

### 任务 4：注册 Demo 路由

**文件：**
- 修改：`src/router/index.js`

- [ ] **步骤 1：添加路由项**

在 `demoPageRoutes` 中 `demo/globe-demo` 路由之后插入：

```js
  {
    path: "demo/world-map-drill",
    name: "WorldMapDrill",
    component: () => import("../views/pages/WorldMapDrill.vue"),
    meta: {
      title: "世界地图下钻",
    },
  },
```

- [ ] **步骤 2：运行构建验证路由导入**

运行：`pnpm run build`

预期：构建通过，动态导入路径正确。

---

### 任务 5：运行浏览器验证并补充变更日志

**文件：**
- 修改：`changelog/2026-05-21-session.md`

- [ ] **步骤 1：启动开发服务器**

运行：`pnpm run dev`

预期：Vite 开发服务器启动在 `http://localhost:5174/`。

- [ ] **步骤 2：浏览器打开页面**

访问：`http://localhost:5174/demo/world-map-drill`

预期：页面显示科技深色世界地图，左下角显示图例，顶部显示标题。

- [ ] **步骤 3：验证交互**

操作：双击中国、美国或日本。

预期：出现加载状态；如果 GeoJSON CDN 可访问，地图切换到国家层级；如果 CDN 不可访问，页面停留世界地图并提示“地图暂不可用”，不白屏。

- [ ] **步骤 4：验证返回和点位详情**

操作：点击业务散点、点击“返回世界”。

预期：点击散点显示详情面板；返回按钮恢复世界地图。

- [ ] **步骤 5：追加变更日志**

在 `changelog/2026-05-21-session.md` 末尾追加：

```markdown

## 变更日志: 世界地图下钻页面实现

**[修改位置]**
- `src/views/pages/WorldMapDrill.vue`
- `src/router/index.js`

**[修改原因和背景]**
根据已通过的设计规格，新增独立 2D 世界地图下钻页面，用于展示全球业务分布，支持双击国家加载在线 GeoJSON 并切换到国家地图。

**[代码变化]**

### 1. 新增 WorldMapDrill 页面
**修改前：**
```text
项目只有 3D Globe 示例，缺少 2D 世界地图下钻页面。
```

**修改后：**
```text
新增 WorldMapDrill.vue，包含世界地图、业务散点、双击下钻、GeoJSON 缓存、返回世界、详情面板和科技深色系样式。
```

### 2. 新增 Demo 路由
**修改前：**
```text
Demo 菜单中没有世界地图下钻入口。
```

**修改后：**
```text
新增 /demo/world-map-drill 路由，标题为“世界地图下钻”。
```

**[功能影响范围]**
- ✅ 新增独立地图演示页面，不影响现有 GlobeDemo
- ✅ 支持世界地图业务点位展示
- ✅ 支持双击国家下钻和返回世界
- ✅ 支持 GeoJSON 动态加载失败提示
```

- [ ] **步骤 6：最终构建验证**

运行：`pnpm run build`

预期：构建通过。

---

## 计划自检

- 规格覆盖：已覆盖独立新组件、2D 世界地图、业务散点、在线 GeoJSON、双击下钻、返回世界、科技深色风格、错误处理和验证要求。
- 范围控制：首期只实现世界到国家一级下钻，不做省市二级下钻、不接后端接口、不引入地图瓦片 SDK。
- 文件边界：新增页面独立承载首期功能，只修改路由和变更日志，不影响现有 `GlobeDemo.vue`。
- 占位符扫描：计划中无待定项，每个代码步骤提供具体片段和命令。
