<template>
  <div class="table-container">
    <el-table
      ref="mergedTable"
      :data="flatData"
      :span-method="objectSpanMethod"
      border
      @selection-change="handleSelectionChange"
    >
      <el-table-column
        type="selection"
        width="55"
      >
      </el-table-column>
      
      <el-table-column
        v-for="(col, index) in dataColumns"
        :key="index"
        :label="col.label"
        :prop="col.prop"
        :width="col.width"
        align="center"
      >
        <template slot-scope="scope">
          <span v-if="col.prop === 'logicIndex'">
            {{ scope.row.logicIndex }}
          </span>
          
          <span v-else-if="scope.row.isEmptyPlaceholder && !col.merge" style="color: #999; font-style: italic;">
            暂无子项数据
          </span>

          <span v-else>
            {{ scope.row[col.prop] }}
          </span>
        </template>
      </el-table-column>

      <el-table-column
        label="操作"
        width="150"
        align="center"
      >
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button type="text" size="small" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      tableConfigs: [
        { label: "勾选", type: "selection", width: "55", merge: false },
        { label: "序号", prop: "logicIndex", width: "70", merge: true },
        { label: "合同编号", prop: "contractNo", width: "180", merge: true },
        { label: "物料名称", prop: "itemName", merge: false },
        { label: "数量", prop: "amount", width: "120", merge: false }
      ],
      flatData: [], // 扁平化后的最终渲染数组
      spanArr: [],  // 合并辅助数组 [2, 0, 1, 3, 0, 0]
      pageSize: 10,
      currentPage: 1
    };
  },
  computed: {
    dataColumns() {
      return this.tableConfigs.filter(col => col.type !== 'selection');
    }
  },
  created() {
    // 模拟从接口获取嵌套数据
    const mockApiData = [
      {
        id: 'P1',
        contractNo: 'CON-001',
        items: [
          { id: 'C1', itemName: '钢板', amount: 10 },
          { id: 'C2', itemName: '铝卷', amount: 20 }
        ]
      },
      {
        id: 'P2',
        contractNo: 'CON-002',
        items: [] // 模拟子数据为空的情况
      },
      {
        id: 'P3',
        contractNo: 'CON-003',
        items: [{ id: 'C3', itemName: '铜条', amount: 5 }]
      },
      {
        id: 'P4',
        contractNo: 'CON-004',
        items: [
          { id: 'C4', itemName: '钢管', amount: 100 },
          { id: 'C5', itemName: '槽钢', amount: 50 },
          { id: 'C6', itemName: '角钢', amount: 80 }
        ]
      },
      {
        id: 'P5',
        contractNo: 'CON-005',
        items: [
          { id: 'C7', itemName: '螺纹钢', amount: 200 }
        ]
      },
      {
        id: 'P6',
        contractNo: 'CON-006',
        items: []
      },
      {
        id: 'P7',
        contractNo: 'CON-007',
        items: [
          { id: 'C8', itemName: '不锈钢板', amount: 30 },
          { id: 'C9', itemName: '镀锌板', amount: 45 }
        ]
      },
      {
        id: 'P8',
        contractNo: 'CON-008',
        items: [
          { id: 'C10', itemName: 'H型钢', amount: 60 },
          { id: 'C11', itemName: '工字钢', amount: 40 },
          { id: 'C12', itemName: '方管', amount: 35 },
          { id: 'C13', itemName: '圆管', amount: 25 }
        ]
      }
    ];
    this.initTableData(mockApiData);
  },
  methods: {
    /**
     * 核心逻辑：将嵌套转扁平，并处理空数据和合并索引
     */
    initTableData(parentList) {
      const flat = [];
      const spans = [];

      parentList.forEach((parent, pIdx) => {
        // 计算当前行的逻辑序号
        const logicIndex = (this.currentPage - 1) * this.pageSize + pIdx + 1;
        
        // 处理子项：如果为空，造一个占位行，确保父项能显示出来
        const children = parent.items && parent.items.length > 0 
                         ? parent.items 
                         : [{ id: `empty-${parent.id}`, isEmptyPlaceholder: true }];

        children.forEach((child, cIdx) => {
          // 1. 扁平化行数据
          flat.push({
            ...child,
            parentRowId: parent.id,
            contractNo: parent.contractNo,
            logicIndex: logicIndex,
            // 标记是否为该组第一行
            isFirstInGroup: cIdx === 0,
            groupSize: children.length
          });

          // 2. 计算 spanArr (Rowspan 算法)
          if (cIdx === 0) {
            spans.push(children.length); // 第一行记录跨几行
          } else {
            spans.push(0); // 后续行记录为 0，代表被合并
          }
        });
      });

      this.flatData = flat;
      this.spanArr = spans;
    },

    /**
     * 表格合并回调：根据 JSON 配置的 merge 字段动态合并
     */
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      // 第一列是 selection 列，根据 parentRowId 合并
      if (columnIndex === 0) {
        if (row.isFirstInGroup) {
          return {
            rowspan: row.groupSize,
            colspan: 1
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0
          };
        }
      }
      
      // 最后一列是操作列，根据 parentRowId 合并
      const totalColumns = this.dataColumns.length + 2; // selection + dataColumns + 操作列
      if (columnIndex === totalColumns - 1) {
        if (row.isFirstInGroup) {
          return {
            rowspan: row.groupSize,
            colspan: 1
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0
          };
        }
      }
      
      // 获取对应的配置(需要减1因为 selection 列不在 dataColumns 中)
      const config = this.dataColumns[columnIndex - 1];
      
      // merge: false 的列不参与合并,始终显示
      if (!config || config.merge === false) {
        return { rowspan: 1, colspan: 1 };
      }
      
      // merge: true 的列根据行数据进行合并
      if (row.isFirstInGroup) {
        return {
          rowspan: row.groupSize,
          colspan: 1
        };
      } else {
        return {
          rowspan: 0,
          colspan: 0
        };
      }
    },

    handleEdit(row) {
      console.log('编辑:', row);
    },

    handleDelete(row) {
      console.log('删除:', row);
    },

    handleSelectionChange(val) {
      // 提取选中的父 ID 并去重
      const parentIds = [...new Set(val.map(item => item.parentRowId))];
      console.log('选中的父级 IDs:', parentIds);
    }
  }
};
</script>

<style scoped>
/* 修复 Hover 时合并行背景色不统一的问题 */
::v-deep .el-table__row:hover > td {
  background-color: #f5f7fa !important;
}
</style>