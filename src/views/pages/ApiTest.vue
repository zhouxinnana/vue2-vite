<template>
  <div style="padding: 20px;">
    <vxe-grid
      ref="xGrid"
      v-bind="gridOptions"
      @checkbox-change="handleCheckboxChange"
      @checkbox-all="handleCheckboxChange"
    ></vxe-grid>
  </div>
</template>

<script>
export default {
  name: 'SampleResultTable',
  data() {
    return {
      gridOptions: {
        border: true,
        showFooter: true,
        align: 'center',
        // 绑定表尾方法
        footerMethod: this.calcFooterResult,
        
        columns: [
          { type: 'checkbox', width: 60 },
          { field: 'typeLabel', title: '小样类型', width: 120 },
          { field: 'itemA', title: '检验项目A' },
          { field: 'itemB', title: '检验项目B' },
          { field: 'itemC', title: '检验项目C' },
          { field: 'itemD', title: '检验项目D' },
          { field: 'itemE', title: '检验项目E' },
          { field: 'itemF', title: '检验项目F' }
        ],
        
        // 模拟数据：增加 status 字段用于判断“是否完成”
        data: [
          { id: 1, typeLabel: '正样',   itemA: 2, itemB: 8, itemC: 8, itemD: 50, itemE: 69, itemF: 8, status: '完成' },
          { id: 2, typeLabel: '复检样', itemA: 2, itemB: 8, itemC: 8, itemD: 2,  itemE: 8,  itemF: 8, status: '待定' },
          // 假设再复样有些项目为空，以测试容错
          { id: 3, typeLabel: '再复样', itemA: 3, itemB: 6, itemC: 3, itemD: '', itemE: '', itemF: '', status: '完成' }
        ],
        
        // 可选：为表尾设置特定样式
        footerCellStyle: ({ column }) => {
          if (column.property === 'typeLabel') {
            return { fontWeight: 'bold' };
          }
          return null;
        }
      }
    };
  },
  methods: {
    // 1. 处理复选框的互斥逻辑，并触发更新
    handleCheckboxChange({ records, row }) {
      const $grid = this.$refs.xGrid;
      if (!$grid) return;

      const checkedTypes = records.map(r => r.typeLabel);

      // 互斥判断：正样和复检样不能同时存在
      if (checkedTypes.includes('正样') && checkedTypes.includes('复检样')) {
        // 找出需要被取消勾选的那一行 (如果当前点的是正样，就取消复检样)
        const rowToUncheck = row.typeLabel === '正样' 
          ? records.find(r => r.typeLabel === '复检样')
          : records.find(r => r.typeLabel === '正样');
          
        if (rowToUncheck) {
          $grid.setCheckboxRow(rowToUncheck, false);
        }
      }

      // 每次勾选变化，强制刷新表尾
      this.$nextTick(() => {
        $grid.updateFooter();
      });
    },

    // 2. 核心：计算报出结果
    calcFooterResult({ columns }) {
      const $grid = this.$refs.xGrid;
      // 如果表格还没挂载，返回空
      if (!$grid) return [[]];

      // 获取当前选中的行
      const selectedRecords = $grid.getCheckboxRecords();

      const resultRow = columns.map((column) => {
        // 第一列和第二列固定显示内容
        if (column.type === 'checkbox') return '';
        if (column.property === 'typeLabel') return '报出结果';

        // 如果没有勾选任何数据，显示为空
        if (selectedRecords.length === 0) return '';

        // 如果只勾选了一条，直接显示该条的数据
        if (selectedRecords.length === 1) {
          return selectedRecords[0][column.property] ?? '';
        }

        /* ----- 勾选多条时的优先级逻辑 ----- */
        
        // 优先级 1：优先显示状态为“完成”的
        const completedRow = selectedRecords.find(row => row.status === '完成' && this.isValidValue(row[column.property]));
        if (completedRow) {
          return completedRow[column.property];
        }

        // 优先级 2：显示“再复样”
        const zaiFuRow = selectedRecords.find(row => row.typeLabel === '再复样' && this.isValidValue(row[column.property]));
        if (zaiFuRow) {
          return zaiFuRow[column.property];
        }

        // 优先级 3：显示“正样”或“复检样” (因为做了互斥，这里只会有一个存在)
        const normalRow = selectedRecords.find(row => ['正样', '复检样'].includes(row.typeLabel) && this.isValidValue(row[column.property]));
        if (normalRow) {
          return normalRow[column.property];
        }

        // 如果都没匹配上，显示空
        return '';
      });

      return [resultRow];
    },

    // 辅助方法：判断值是否有效（排除空字符串、null、undefined，但保留数字 0）
    isValidValue(val) {
      return val !== '' && val !== null && val !== undefined;
    }
  }
};
</script>