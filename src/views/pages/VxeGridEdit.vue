<template>
  <div class="data-collection-container">
    <el-radio-group v-model="calcMode" style="margin-bottom: 20px">
      <el-radio label="mean">均值模式</el-radio>
      <el-radio label="manual">手动模式</el-radio>
    </el-radio-group>

    <el-table
      ref="multipleTable"
      :data="combinedData"
      :row-key="getRowKey" 
      border
      :cell-class-name="tableCellClassName"
      :span-method="arraySpanMethod"
      @cell-click="handleCellClick"
      @selection-change="handleSelectionChange"
      class="custom-table"
    >
      <el-table-column 
        type="selection" 
        width="55" 
        :reserve-selection="true"
        :selectable="checkSelectable">
      </el-table-column>

      <el-table-column prop="inspectionTime" label="检验时间" width="150"></el-table-column>

      <el-table-column
        v-for="col in dynamicHeaders"
        :key="col.projectCode"
        :prop="col.projectCode"
        :label="col.projectName"
        align="center"
      ></el-table-column>
    </el-table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      calcMode: 'manual',
      dynamicHeaders: [
        { projectCode: "P-SiO2", projectName: "二氧化硅(SiO2)" },
        { projectCode: "P-TFe", projectName: "全铁(TFe)" }
      ],
      tableData: [
        { id: "101", inspectionTime: "10:00", "P-SiO2": "3.50", "P-TFe": "2.28" },
        { id: "102", inspectionTime: "11:00", "P-SiO2": "2.32", "P-TFe": "2.69" }
      ],
      selectedCells: {}, 
      multipleSelection: [],
      // 固定结果行的 ID，防止重绘导致勾选丢失
      resultRowId: 'FIXED_RESULT_ID'
    };
  },
  computed: {
    combinedData() {
      // 构造结果行
      const resultRow = { 
        id: this.resultRowId,
        isResultRow: true, 
        inspectionTime: '计算结果' 
      };
      
      // 填充计算数值
      this.dynamicHeaders.forEach(col => {
        const code = col.projectCode;
        if (this.calcMode === 'mean' && this.multipleSelection.length > 0) {
          const sum = this.multipleSelection.reduce((a, b) => a + parseFloat(b[code] || 0), 0);
          resultRow[code] = (sum / this.multipleSelection.length).toFixed(2);
        } else {
          const selIdx = this.selectedCells[code];
          resultRow[code] = (selIdx !== undefined) ? this.tableData[selIdx][code] : '';
        }
      });
      
      return [...this.tableData, resultRow];
    }
  },
  methods: {
    getRowKey(row) {
      return row.id; // 必须返回唯一标识
    },
    checkSelectable(row) {
      return !row.isResultRow; // 结果行不可选
    },
    handleSelectionChange(val) {
      this.multipleSelection = val; // 更新勾选数据
    },
    handleCellClick(row, column, cell, event) {
      if (row.isResultRow || this.calcMode === 'mean') return;
      const prop = column.property;
      if (!prop || prop === 'inspectionTime') return;
      
      const rowIndex = this.tableData.indexOf(row);
      if (this.selectedCells[prop] === rowIndex) {
        this.$delete(this.selectedCells, prop);
      } else {
        this.$set(this.selectedCells, prop, rowIndex);
      }
    },
    tableCellClassName({ row, column, rowIndex }) {
      if (row.isResultRow) return 'result-row';
      if (this.calcMode === 'manual' && this.selectedCells[column.property] === rowIndex) {
        return 'highlight-cell';
      }
      return '';
    },
    arraySpanMethod({ row, columnIndex }) {
      if (row.isResultRow && columnIndex === 0) return [0, 0];
      if (row.isResultRow && columnIndex === 1) return [1, 2];
    }
  }
};
</script>

<style lang="scss" scoped>
::v-deep .custom-table {
  // 1. 确保选中行的优先级高于自定义高亮
  .el-table__row.selection-row td {
    background-color: #f0f9eb !important; 
  }

  // 2. 单元格高亮
  .highlight-cell {
    background-color: #fce1b1 !important;
    font-weight: bold;
  }

  // 3. 结果行样式
  .result-row {
    background-color: #f5f7fa !important;
    td { color: #409eff; font-weight: bold; }
  }
}
</style>