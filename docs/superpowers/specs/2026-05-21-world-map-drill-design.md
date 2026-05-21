# ECharts 世界地图下钻设计规格

## 背景

当前项目已经安装 `echarts` 和 `echarts-gl`，并已有 `src/views/pages/GlobeDemo.vue`、`GlobeDemoSimple.vue`、`GlobeBasic.vue` 等示例页面。现有 `GlobeDemo.vue` 能展示 3D 地球、城市散点和国家详情侧栏，但点击国家后只是展示侧栏信息，不会真正切换到国家级地图。

本规格定义一个独立的 2D 世界地图下钻组件，用于展示全球业务分布，并支持以缩放式交互进入国家地图。

## 目标

- 新增一个独立 2D 世界地图下钻页面或组件，不改造现有 3D Globe 示例。
- 使用 ECharts 的 2D `geo` / `map` 能力，保留项目已安装的 `echarts-gl` 作为增强依赖。
- 支持业务数据叠加，重点展示分公司或城市点位分布。
- 支持双击国家后下钻到该国家地图。
- 支持动态在线获取国家 GeoJSON，并在前端缓存，避免重复请求。
- 采用科技深色系视觉风格，与现有 `GlobeDemo.vue` 保持一致。

## 非目标

- 不实现完整在线地图瓦片能力，不对标 Google Maps 的底图瓦片系统。
- 不实现所有国家的省市多级下钻，首期只实现世界到国家一级下钻。
- 不替换 `GlobeDemo.vue`，不重构现有 3D 地球页面。
- 不引入新的大型地图 SDK，如 Mapbox、Leaflet、OpenLayers。

## 用户确认的设计选择

| 项目 | 选择 |
| --- | --- |
| 地图形态 | 2D 世界地图 |
| 下钻内容 | 业务数据叠加 |
| GeoJSON 来源 | 在线实时获取 |
| 交互方式 | 类 Google Maps 的缩放式交互 |
| 实现方式 | 独立新组件 |
| 视觉风格 | 科技深色系 |

## 推荐方案

采用独立 2D 地图组件：

- `src/views/pages/WorldMapDrill.vue` 作为页面入口。
- 在组件内部封装 GeoJSON 加载、地图状态、业务点位渲染和交互逻辑。
- 首期避免过度抽象，只有当后续确实有多页面复用需求时，再拆出通用组件或工具模块。

该方案比直接扩展 `GlobeDemo.vue` 风险更低，不影响现有演示页面；也比一次性搭建完整地图基础设施更符合 YAGNI。

## 页面布局

页面采用科技深色系大屏布局：

- 顶部：标题、当前地图层级、返回世界按钮。
- 中间：ECharts 地图容器，占据主要空间。
- 左下角：图例，说明散点颜色、大小和业务含义。
- 右侧或右下角：当前选中国家或点位详情面板。
- 加载时：居中显示半透明 loading 蒙层。
- 失败时：使用 Element UI `el-alert` 或 `$message` 提示。

## 视觉风格

主视觉与现有 `GlobeDemo.vue` 保持一致：

- 背景：深蓝渐变，建议 `#0f172a` 到 `#1e293b`。
- 地图区域：深蓝土地块，蓝色半透明边界线。
- 高亮：国家 hover 使用更亮的蓝色区域填充。
- 散点：业务点位使用蓝、绿、橙、红四档颜色，数值越高颜色越暖、尺寸越大。
- 动效：重点点位使用 `effectScatter` 涟漪效果，普通点位使用 `scatter`。
- 控件：按钮采用半透明深色背景和科技蓝边框。

## 数据模型

业务点位数据首期在组件内以 mock 数据形式维护，结构如下：

```js
{
  countryName: '中国',
  countryCode: 'CN',
  cityName: '北京',
  value: [116.407394, 39.904211, 15],
  companyCount: 15,
  address: '北京市朝阳区',
  business: '总部与研发中心'
}
```

后续如接入真实接口，只需把该结构替换为接口返回的规范化结果。

## GeoJSON 加载策略

世界地图：

- 优先复用现有 `public/maps/world.json`。
- 页面初始化时加载并注册为 `world`。

国家地图：

- 双击国家后，根据国家代码动态加载对应 GeoJSON。
- 首选在线服务：`https://cdn.jsdelivr.net/gh/datasets/geo-countries@master/data/countries.geojson`。
- 国家下钻时从聚合 GeoJSON 中按 ISO 3166-1 Alpha-2 国家代码提取单个国家边界。
- 如果选定 CDN 不可用，实现中保留统一加载函数，便于替换为其它源。
- 加载成功后调用 `echarts.registerMap(countryCode, geoJSON)`。
- 使用 `Map` 对已加载的 GeoJSON 进行内存缓存。

GeoJSON 加载函数需要集中封装，避免 URL、缓存和错误处理分散在业务逻辑中。

## 国家代码匹配

世界地图点击事件返回的 `params.name` 通常是国家英文名或 GeoJSON 中的名称。下钻加载国家 GeoJSON 需要国家代码。

首期维护一个最小国家映射表，覆盖现有业务数据涉及国家：

```js
{
  China: 'CN',
  United States: 'US',
  Japan: 'JP',
  Germany: 'DE',
  United Kingdom: 'GB',
  France: 'FR',
  Australia: 'AU',
  Brazil: 'BR',
  India: 'IN',
  Russia: 'RU',
  Korea: 'KR',
  Singapore: 'SG',
  Canada: 'CA',
  Mexico: 'MX',
  Italy: 'IT'
}
```

如果世界地图数据返回中文国家名，则映射表同步支持中文 key。

## 交互设计

### 世界层级

- 用户可以滚轮缩放和平移地图。
- 鼠标 hover 国家时显示国家名称和提示。
- 双击国家触发下钻。
- 单击散点显示点位详情。

### 国家层级

- 地图切换为对应国家 GeoJSON。
- 保留该国家内的业务散点。
- 提供“返回世界”按钮。
- 用户可以继续缩放和平移，但首期不进入省市级地图。

### 返回逻辑

- 明确提供“返回世界”按钮，避免仅依赖滚轮缩小造成误判。
- 如果用户缩放到接近世界级视野，可以显示返回提示，但不自动切回世界地图。

## ECharts 配置要点

世界和国家地图共用一套配置生成函数：

```js
{
  backgroundColor: 'transparent',
  geo: {
    map: currentMapName,
    roam: true,
    scaleLimit: { min: 1, max: 8 },
    itemStyle: {
      areaColor: '#1e3a5f',
      borderColor: 'rgba(96, 165, 250, 0.8)',
      borderWidth: 1
    },
    emphasis: {
      itemStyle: { areaColor: '#2d5a87' },
      label: { show: true, color: '#fff' }
    }
  },
  series: [
    {
      type: 'scatter',
      coordinateSystem: 'geo',
      data: normalPoints
    },
    {
      type: 'effectScatter',
      coordinateSystem: 'geo',
      data: highlightPoints
    }
  ]
}
```

## 错误处理

- 世界地图加载失败：页面显示错误提示，不初始化图表。
- 国家 GeoJSON 加载失败：保留世界地图状态，提示该国家地图暂不可用。
- 国家名称无法匹配代码：提示“暂不支持该国家下钻”。
- 网络慢：显示 loading 蒙层，避免重复触发下钻。
- 图表容器不存在或已销毁：跳过渲染，避免控制台异常。

## 性能策略

- GeoJSON 按需加载，不预加载所有国家。
- GeoJSON 使用内存缓存，二次进入国家不再请求网络。
- 窗口 resize 时调用 `chart.resize()`。
- 组件销毁时移除监听并调用 `chart.dispose()`。
- 下钻过程中用 `isLoading` 锁定，避免重复注册和并发请求。

## 测试与验证

实现后至少验证：

- 页面首次进入能加载世界地图。
- 双击支持的国家能加载并切换到国家地图。
- 返回世界按钮能恢复世界地图。
- 散点能显示 tooltip 或详情面板。
- GeoJSON 请求失败时不会白屏。
- 浏览器控制台无未处理错误。
- `pnpm run build` 能通过。

## 交付范围

首期交付：

- 新增 `WorldMapDrill.vue` 页面组件。
- 添加必要路由入口，便于在浏览器访问。
- 使用 mock 业务数据展示散点和详情。
- 支持世界到国家一级下钻。
- 支持在线 GeoJSON 加载、缓存和失败提示。

不在首期交付：

- 省市级二次下钻。
- 后端接口接入。
- 离线全量 GeoJSON 数据包。
- 地图瓦片底图。
