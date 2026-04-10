<template>
  <div class="vxe-grid-container">
    <div class="header-tool">
      <div class="calc-box">
        请选择计算方式：
        <el-radio-group v-model="calcMode" @change="handleModeChange">
          <el-radio label="mean">均值</el-radio>
          <el-radio label="manual">手动选择</el-radio>
        </el-radio-group>
      </div>
    </div>

    <vxe-grid
      ref="xGrid"
      v-bind="gridOptions"
      :data="tableData"
      :footer-method="footerMethod"
      :cell-class-name="cellClassName"
      @cell-click="handleCellClick"
      @checkbox-change="handleCheckboxChange"
      @checkbox-all="handleCheckboxChange"
    >
    </vxe-grid>
  </div>
</template>

<script>
export default {
  data() {
    return {
      calcMode: 'manual',
      // 1. 动态列配置
      dynamicHeaders: [
        { field: "P-SiO2", title: "二氧化硅(SiO2)" },
        { field: "P-TFe", title: "全铁(TFe)" },
        { field: "H-Iuw", title: "全局水分(H-Iuw)" }
      ],
      // 2. 表格数据
      tableData: [
        { id: "1", inspectionTime: "2026-02-03 10:40", "P-SiO2": "3.50", "P-TFe": "2.28", "H-Iuw": "1.72" },
        { id: "2", inspectionTime: "2026-02-03 11:30", "P-SiO2": "2.32", "P-TFe": "2.69", "H-Iuw": "1.56" },
        { id: "3", inspectionTime: "2026-02-03 14:20", "P-SiO2": "1.80", "P-TFe": "2.10", "H-Iuw": "2.05" }
      ],
      selectedCells: {}, // { field: rowIndex }
      selectRecords: [], // 当前勾选的行数据
    };
  },
  computed: {
    // 3. 基础表格配置
    gridOptions() {
      return {
        border: true,
        showFooter: true, // 开启表尾
        rowConfig: { isHover: true, keyField: 'id' },
        columnConfig: { resizable: true },
        checkboxConfig: { reserve: true, trigger: 'cell' },
        columns: [
          { type: 'checkbox', width: 60, align: 'center' },
          { field: 'inspectionTime', title: '检验时间', width: 180, align: 'center' },
          ...this.dynamicHeaders.map(h => ({
            field: h.field,
            title: h.title,
            align: 'center'
          }))
        ]
      };
    }
  },
  methods: {
    // 4. 计算表尾数据 (核心功能 5)
    footerMethod({ columns }) {
      return [
        columns.map((column, columnIndex) => {
          if (columnIndex === 0) return '';
          if (columnIndex === 1) return '计算结果';
          
          const field = column.property;
          
          // 均值模式逻辑 (功能 5-2)
          if (this.calcMode === 'mean') {
            if (this.selectRecords.length > 0) {
              const values = this.selectRecords
                .map(row => parseFloat(row[field]))
                .filter(v => !isNaN(v));
              const sum = values.reduce((a, b) => a + b, 0);
              return values.length ? (sum / values.length).toFixed(2) : '0.00';
            }
            return '';
          } 
          
          // 手动模式逻辑 (功能 5-1)
          const selIndex = this.selectedCells[field];
          if (selIndex !== undefined && this.tableData[selIndex]) {
            return this.tableData[selIndex][field];
          }
          return '';
        })
      ];
    },

    // 5. 单元格点击处理 (功能 3)
    handleCellClick({ row, column, $rowIndex }) {
      if (this.calcMode === 'mean') return; // 均值模式不响应点击
      
      const field = column.property;
      if (!this.dynamicHeaders.some(h => h.field === field)) return;

      // 每一列只能选择一个 (功能 3-2)
      if (this.selectedCells[field] === $rowIndex) {
        this.$delete(this.selectedCells, field);
      } else {
        this.$set(this.selectedCells, field, $rowIndex);
      }
      
      // 更新表尾视图
      this.$refs.xGrid.updateFooter();
    },

    // 6. 勾选行逻辑 (功能 4)
    handleCheckboxChange({ records }) {
      this.selectRecords = records;
      if (this.calcMode === 'mean') {
        this.$refs.xGrid.updateFooter();
      }
    },

    // 7. 动态类名 (功能 3-1)
    cellClassName({ row, column, $rowIndex }) {
      if (this.calcMode === 'manual' && this.selectedCells[column.property] === $rowIndex) {
        return 'highlight-cell';
      }
      return '';
    },

    // 模式切换
    handleModeChange() {
      this.selectedCells = {};
      this.$refs.xGrid.updateFooter();
    }
  }
};
</script>

<style lang="scss" scoped>
.vxe-grid-container {
  padding: 20px;

  .header-tool { margin-bottom: 15px; }

  // 单元格高亮样式
  // ::v-deep .highlight-cell {
  //   background-color: #fce1b1 !important; // 淡黄色
  //   cursor: pointer;
  //   font-weight: bold;
  // }

  // // 表尾结果行样式
  // ::v-deep .vxe-table--footer-wrapper {
  //   background-color: #f5f7fa;
  //   color: #409eff;
  //   font-weight: bold;
  // }
}
</style>