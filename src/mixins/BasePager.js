import { makeMap } from "@/utils/helpers";

export const BasePager = {
  data() {
    return {
      tableLoading: false,
      tableData: [],
      pageSize: 15,
      pageNum: 1,
      total: 0,
      selectionMap: {},
    };
  },
  computed: {
    selectedRows() {
      return Object.values(this.selectionMap).sort(
        (a, b) => b.$sortIndex - a.$sortIndex
      );
    },
  },
  provide() {
    return {
      basePager: this,
    };
  },
  created() {
    this.$sortIndex = 1;
  },
  methods: {
    handleSearch() {
      this.$handleCurrentChange(1);
    },
    $handleCurrentChange(pageNum) {
      this.pageNum = pageNum;
      this.updateTable();
    },
    $handleSizeChange(pageSize) {
      this.pageSize = pageSize;
      this.updateTable();
    },
    async updateTable() {
      this.tableLoading = true;
      try {
        await this.getTableData();
      } finally {
        this.tableLoading = false;
        if (this.useSelection) {
          this.$syncSelection();
        }
      }
    },
    makeIndex(index) {
      return (this.pageNum - 1) * this.pageSize + index + 1;
    },
    // 翻页多选
    resetSelection(rows) {
      // 不加nextTick弹窗中时会出现bug获取不到tableRowKey
      this.$nextTick(() => {
        this.$sortIndex = 1;
        rows?.forEach((row, index) => {
          row.$sortIndex = -index;
        });
        this.selectionMap = rows
          ? makeMap(rows, (map, row) => {
              map[row[this.tableRowKey]] = row;
            })
          : {};
      });
      this.$syncSelection();
    },
    // 移除一个选择项
    removeSelection(row) {
      delete this.selectionMap[row[this.tableRowKey]];
      this.selectionMap = { ...this.selectionMap };
      this.$syncSelection();
    },
    $syncSelection() {
      this.$nextTick(() => {
        this.tableData.forEach((row) => {
          this.tableRef.toggleRowSelection(
            row,
            !!this.selectionMap[row[this.tableRowKey]]
          );
        });
        this.curSelectionLen = this.tableData.filter(
          (row) => !!this.selectionMap[row[this.tableRowKey]]
        ).length;
      });
    },
    $handleSelectTable(selection, row) {
      if (this.curSelectionLen < selection.length) {
        row.$sortIndex = this.$sortIndex++;
        this.selectionMap[row[this.tableRowKey]] = row;
      } else {
        delete this.selectionMap[row[this.tableRowKey]];
      }
      this.selectionMap = { ...this.selectionMap };
      this.curSelectionLen = selection.length;
    },
    $handleSelectAllTable(selection) {
      if (selection.length) {
        selection.forEach((row) => {
          row.$sortIndex = this.$sortIndex++;
          this.selectionMap[row[this.tableRowKey]] = row;
        });
      } else {
        this.tableData.forEach((row) => {
          delete this.selectionMap[row[this.tableRowKey]];
        });
      }
      this.selectionMap = { ...this.selectionMap };
      this.curSelectionLen = selection.length;
    },
  },
};

/**
 * @description: created自动调用getTableData
 **/
export const PagerInitData = {
  mixins: [BasePager],
  created() {
    this.updateTable();
  },
};