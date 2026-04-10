<!--
 * @Author: zhouxin zhouxinnana@gmail.com
 * @Date: 2026-03-31 17:15:42
 * @LastEditors: zhouxin zhouxinnana@gmail.com
 * @LastEditTime: 2026-03-31 17:50:40
 * @FilePath: \vue2-vite\src\views\VxeGridFooter.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="vxe-grid-footer-container">
    <vxe-grid
      ref="xGrid"
      v-bind="gridOptions"
      :columns="columns"
      :data="tableData"
      :footer-data="footerData"
      show-footer
      @checkbox-change="handleCheckboxChange"
      @checkbox-all="handleCheckboxAll"
    >
    </vxe-grid>

    <div class="footer-info">
      <span>已选择 {{ selectedRows.length }} 条数据</span>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      selectedRows: [],
      tableData: [
        { id: 1, projectName: '二氧化硅(SiO2)', value: 3.50, unit: '%', result: '合格' },
        { id: 2, projectName: '全铁(TFe)', value: 2.28, unit: '%', result: '合格' },
        { id: 3, projectName: '氧化钙(CaO)', value: 1.85, unit: '%', result: '合格' },
        { id: 4, projectName: '氧化镁(MgO)', value: 0.92, unit: '%', result: '合格' },
        { id: 5, projectName: '磷(P)', value: 0.045, unit: '%', result: '合格' }
      ],
      columns: [
        { type: 'checkbox', width: 60, align: 'center' },
        { field: 'projectName', title: '检验项目', width: 180 },
        { field: 'value', title: '检测值', width: 120, align: 'right' },
        { field: 'unit', title: '单位', width: 80, align: 'center' },
        { field: 'result', title: '结果', width: 100, align: 'center' }
      ],
      gridOptions: {
        border: true,
        stripe: true,
        resizable: true,
        height: 400,
        checkboxConfig: {
          reserve: true
        }
      },
      footerData:[{projectName: '报出项目111',value: 'xxxx'}]
    }
  },
  computed: {
    
  },
  methods: {
    handleCheckboxChange({records}) {
      // this.updateSelectedRows()
      console.log(records[0])
    this.footerData = [{...records[0], projectName: '报出项目'}]
    },
    handleCheckboxAll() {
      this.updateSelectedRows()
    },
    updateSelectedRows() {
      // this.selectedRows = this.$refs.xGrid.getCheckboxRecords()
      
    }
  }
}
</script>

<style lang="scss" scoped>
.vxe-grid-footer-container {
  padding: 20px;
  
  .footer-info {
    margin-top: 16px;
    display: flex;
    align-items: center;
    gap: 16px;
  }
}

::v-deep .vxe-table--footer-wrapper {
  background-color: #f5f7fa;
  font-weight: bold;
}
</style>