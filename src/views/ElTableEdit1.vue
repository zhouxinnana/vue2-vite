<template>
  <div style="padding: 20px;">
    <div v-for="(group, type) in processedGroups" :key="type" style="margin-bottom: 40px;">
      <h3>分类：{{ type }}</h3>
      
      <vxe-grid
        border
        resizable
        :columns="group.columns"
        :data="group.tableData"
        :merge-cells="group.mergeCells"> <!-- 关键：绑定合并规则 -->
        
        <!-- ID 列插槽 -->
        <template v-slot:id_info="{ row }">
          <span>{{ row.id }}</span>
        </template>

        <!-- 动态 count 字段的插槽 -->
        <template v-for="col in group.dynamicFields" v-slot:[col]="{ row }">
          <span :key="col">
            {{ col }}:{{ row[col] }}
          </span>
        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      rawData: [
        { id: 1, name: "苹果", type: "水果", subList: [{ name: "红富士", enName: "Red Fuji", count: 100 }] },
        { id: 4, name: "苹果", type: "水果", subList: [{ name: "青苹", enName: "Green Apple", count: 50 }] }, // 模拟重复品类
        { id: 2, name: "青菜", type: "蔬菜" },
        { id: 3, name: "香蕉", type: "水果", subList: [{ name: "长香蕉", enName: "Long Banana", count: 100 }] },
      ],
      processedGroups: {}
    };
  },
  created() {
    this.handleDataTransform();
  },
  methods: {
    handleDataTransform() {
      const groups = {};

      // 1. 分组与数据平铺
      this.rawData.forEach(item => {
        const { type, subList = [] } = item;
        if (!groups[type]) {
          groups[type] = {
            tableData: [],
            columns: [
              { field: 'id', title: 'ID', width: 80 },
              { field: 'name', title: '品类名称', width: 120 } // 需要合并的列
            ],
            dynamicFields: [],
            mergeCells: [] // 存放合并规则
          };
        }

        const newRow = { ...item };
        subList.forEach(sub => {
          newRow[sub.enName] = sub.count;
          if (!groups[type].columns.some(col => col.field === sub.enName)) {
            groups[type].columns.push({
              field: sub.enName,
              title: sub.name,
              slots: { default: sub.enName }
            });
            groups[type].dynamicFields.push(sub.enName);
          }
        });
        groups[type].tableData.push(newRow);
      });

      // 2. 计算合并规则 (针对每组的 name 列)
      Object.keys(groups).forEach(type => {
        const tableData = groups[type].tableData;
        const mergeCells = [];
        let count = 1;

        for (let i = 0; i < tableData.length; i++) {
          // 如果下一行和当前行名称相同，则累加合并数
          if (tableData[i + 1] && tableData[i].name === tableData[i + 1].name) {
            count++;
          } else {
            // 当 count > 1 时，添加合并规则
            if (count > 1) {
              mergeCells.push({
                row: i - count + 1, // 起始行索引
                col: 1,             // 品类名称在 columns 中的索引 (ID是0, name是1)
                rowspan: count,     // 合并几行
                colspan: 1          // 合并几列
              });
            }
            count = 1; // 重置
          }
        }
        groups[type].mergeCells = mergeCells;
      });

      this.processedGroups = groups;
    }
  }
};
</script>