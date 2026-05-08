<template>
  <imc-main-container class="composition-allowable-deviation-page">
    <div class="page-layout">
      <aside class="material-panel" v-loading="treeLoading">
        <div class="panel-title">物料清单</div>

        <el-input
          v-model="treeKeyword"
          clearable
          prefix-icon="el-icon-search"
          placeholder="请输入你需要搜索的物料"
          class="tree-search"
        />

        <div class="tree-scroll">
          <el-tree
            ref="materialTree"
            class="material-tree"
            node-key="code"
            highlight-current
            :data="materialTreeData"
            :props="treeProps"
            :default-expand-all="true"
            :expand-on-click-node="false"
            :filter-node-method="filterMaterialNode"
            :current-node-key="currentMaterialCode"
            @node-click="handleMaterialNodeClick"
          >
            <span slot-scope="{ data }" class="tree-node">
              <span class="tree-node-label">{{ data.label }}</span>
            </span>
          </el-tree>
        </div>
      </aside>

      <section class="main-panel">
        <customSearchForm
          v-model="query"
          class="query-form"
          :columns="searchColumns"
          @change="handleQueryChange"
          @search="handleSearch"
          @reset="handleReset"
        />

        <div class="toolbar-row">
          <el-button type="primary" plain @click="handleAdd">
            添加误差配置
          </el-button>

          <div class="toolbar-icon-group">
            <el-tooltip content="导出" placement="top">
              <el-button
                circle
                plain
                size="mini"
                icon="el-icon-download"
                @click="handlePlaceholderAction('导出')"
              />
            </el-tooltip>
            <el-tooltip content="刷新" placement="top">
              <el-button
                circle
                plain
                size="mini"
                icon="el-icon-refresh"
                @click="handleRefresh"
              />
            </el-tooltip>
            <el-tooltip content="全屏" placement="top">
              <el-button
                circle
                plain
                size="mini"
                icon="el-icon-full-screen"
                @click="handlePlaceholderAction('全屏')"
              />
            </el-tooltip>
            <el-tooltip content="设置" placement="top">
              <el-button
                circle
                plain
                size="mini"
                icon="el-icon-setting"
                @click="handlePlaceholderAction('设置')"
              />
            </el-tooltip>
          </div>
        </div>

        <imc-table
          class="main-table"
          :data="tableData"
          row-key="id"
          useIndex
          border
          height="calc(100vh - var(--safe-area-vertical) - 380px)"
          @expand-change="handleExpandChange"
        >
          <el-table-column type="expand" width="48">
            <template slot-scope="{ row }">
              <div class="expand-panel">
                <div class="expand-title">偏差维护信息</div>

                <el-table
                  v-loading="isDetailLoading(row.id)"
                  :data="getDetailRows(row.id)"
                  :span-method="getDetailSpanMethod(row.id)"
                  border
                  size="small"
                  class="detail-table"
                  empty-text="暂无偏差维护信息"
                >
                  <TableColumnItem
                    v-for="column in expandTableColumns"
                    :key="column.fieldEnName"
                    :column="column"
                  />
                </el-table>
              </div>
            </template>
          </el-table-column>

          <TableColumnItem
            v-for="column in mainTableColumns"
            :key="column.fieldEnName"
            :column="column"
          />

          <el-table-column label="操作" width="140" align="center" fixed="right">
            <template slot-scope="{ row }">
              <el-button type="text" size="small" @click.stop="handleEdit(row)">
                编辑
              </el-button>
              <span class="action-split">|</span>
              <el-button
                type="text"
                size="small"
                class="delete-action"
                @click.stop="handleDelete(row)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </imc-table>

        <div class="pagination-row">
          <imc-pagination :page-sizes="[10, 15, 20, 50, 100]" />
        </div>
      </section>
    </div>

    <MaintenanceDialog
      :visible.sync="maintenanceDialogVisible"
      :mode="maintenanceDialogMode"
      :record="maintenanceDialogRecord"
      :material-options="materialOptions"
      @success="handleDialogSuccess"
    />
  </imc-main-container>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, confirm, makePagerQuery } from "@/utils";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import TableColumnItem from "./TableColumnItem.vue";
import MaintenanceDialog from "./MaintenanceDialog.vue";
import {
  cloneMaterialTree,
  MATERIAL_TREE_SEED,
  TREE_ROOT_CODE,
  flattenMaterialTreeOptions,
  formatToleranceText,
} from "@/constants/qualityControlManagementCompositionAllowableDeviation";
import {
  createDefaultQuery,
  createQueryColumns,
  TableColumn as mainTableColumns,
  ExpandTableColumn as expandTableColumns,
} from "./data.js";
import {
  deleteCompositionAllowableDeviationApi,
  getCompositionAllowableDeviationItemApi,
  getCompositionAllowableDeviationListApi,
  getCompositionAllowableDeviationMaterialTreeApi,
} from "@/api/qualityControlManagement/compositionAllowableDeviation";

export default {
  name: "CompositionAllowableDeviation",
  components: {
    customSearchForm,
    TableColumnItem,
    MaintenanceDialog,
  },
  mixins: [BasePager],
  data() {
    const materialOptions = flattenMaterialTreeOptions(MATERIAL_TREE_SEED);

    return {
      query: createDefaultQuery(),
      searchColumns: createQueryColumns(materialOptions),
      mainTableColumns,
      expandTableColumns,
      materialTreeData: cloneMaterialTree(MATERIAL_TREE_SEED),
      treeProps: {
        children: "children",
        label: "label",
      },
      treeKeyword: "",
      treeLoading: false,
      currentMaterialCode: TREE_ROOT_CODE,
      materialOptions,
      detailStateMap: {},
      maintenanceDialogVisible: false,
      maintenanceDialogMode: "add",
      maintenanceDialogRecord: null,
    };
  },
  watch: {
    treeKeyword(value) {
      this.$nextTick(() => {
        if (this.$refs.materialTree) {
          this.$refs.materialTree.filter(value);
        }
      });
    },
  },
  mounted() {
    this.loadMaterialTree();
    this.handleSearch();
    this.$nextTick(() => {
      this.setTreeCurrentKey(this.currentMaterialCode);
    });
  },
  methods: {
    setTreeCurrentKey(code = TREE_ROOT_CODE) {
      this.currentMaterialCode = code || TREE_ROOT_CODE;
      this.$nextTick(() => {
        if (this.$refs.materialTree) {
          this.$refs.materialTree.setCurrentKey(this.currentMaterialCode);
        }
      });
    },
    resolveMaterialName(code) {
      if (!code) return "";
      const matched = this.materialOptions.find((item) => String(item.value) === String(code));
      return matched ? matched.label : "";
    },
    filterMaterialNode(value, data) {
      const keyword = String(value || "").trim();
      if (!keyword) return true;
      return (
        String(data?.label || "").includes(keyword) ||
        String(data?.code || "").includes(keyword)
      );
    },
    async loadMaterialTree() {
      this.treeLoading = true;
      try {
        await callWithErrorMsg(getCompositionAllowableDeviationMaterialTreeApi, (data) => {
          if (Array.isArray(data) && data.length) {
            this.materialTreeData = cloneMaterialTree(data);
          } else {
            this.materialTreeData = cloneMaterialTree(MATERIAL_TREE_SEED);
          }

          this.$nextTick(() => {
            if (this.$refs.materialTree) {
              this.$refs.materialTree.filter(this.treeKeyword);
              this.$refs.materialTree.setCurrentKey(this.currentMaterialCode);
            }
          });
        });
      } finally {
        this.treeLoading = false;
      }
    },
    buildListPayload() {
      const comparisonMethod = Array.isArray(this.query.comparisonMethod)
        ? this.query.comparisonMethod.filter(Boolean).join(",")
        : this.query.comparisonMethod;

      return {
        ...this.query,
        comparisonMethod,
      };
    },
    clearDetailCache() {
      this.detailStateMap = {};
    },
    handleSearch() {
      this.clearDetailCache();
      this.$handleCurrentChange(1);
    },
    handleReset() {
      this.query = createDefaultQuery();
      this.treeKeyword = "";
      this.currentMaterialCode = TREE_ROOT_CODE;
      this.clearDetailCache();
      this.$nextTick(() => {
        this.setTreeCurrentKey(TREE_ROOT_CODE);
      });
      this.$handleCurrentChange(1);
    },
    handleQueryChange({ column, value }) {
      if (column.fieldEnName !== "materialCode") {
        return;
      }

      const nextCode = value || "";
      this.query.materialName = this.resolveMaterialName(nextCode);
      this.setTreeCurrentKey(nextCode || TREE_ROOT_CODE);
    },
    handleMaterialNodeClick(data) {
      const nextCode = data?.code || TREE_ROOT_CODE;

      if (nextCode === TREE_ROOT_CODE) {
        this.query.materialCode = "";
        this.query.materialName = "";
      } else {
        this.query.materialCode = nextCode;
        this.query.materialName = data?.label || "";
      }

      this.setTreeCurrentKey(nextCode);
      this.handleSearch();
    },
    handleAdd() {
      const prefillMaterialCode =
        this.query.materialCode || (this.currentMaterialCode !== TREE_ROOT_CODE ? this.currentMaterialCode : "");

      this.maintenanceDialogMode = "add";
      this.maintenanceDialogRecord = {
        materialCode: prefillMaterialCode,
        materialName: this.resolveMaterialName(prefillMaterialCode),
      };
      this.maintenanceDialogVisible = true;
    },
    handleEdit(row) {
      this.maintenanceDialogMode = "edit";
      this.maintenanceDialogRecord = {
        ...JSON.parse(JSON.stringify(row || {})),
      };
      this.maintenanceDialogVisible = true;
    },
    async handleDelete(row) {
      await confirm(
        "确认是否删除这条成分允许偏差维护信息？",
        () =>
          callWithErrorMsg(deleteCompositionAllowableDeviationApi, row.id, () => {
            this.$message.success("删除成功");
            this.clearDetailCache();
            this.updateTable();
          }),
        {
          title: "删除确认",
          type: "warning",
          confirmButtonText: "确定",
          cancelButtonText: "取消",
        },
      );
    },
    handleDialogSuccess() {
      this.clearDetailCache();
      this.updateTable();
    },
    handlePlaceholderAction(label) {
      this.$message.info(`${label}功能开发中`);
    },
    handleRefresh() {
      this.clearDetailCache();
      this.updateTable();
    },
    isDetailLoading(rowId) {
      return Boolean(this.detailStateMap[String(rowId)]?.loading);
    },
    getDetailRows(rowId) {
      return this.detailStateMap[String(rowId)]?.rows || [];
    },
    normalizeDetailRow(row = {}, index = 0) {
      return {
        id: row.id ?? index + 1,
        itemName: row.itemName || "",
        minValue: row.minValue ?? "",
        maxValue: row.maxValue ?? "",
        tolerance: row.tolerance || formatToleranceText(row),
      };
    },
    getDetailSpanMethod(rowId) {
      return ({ rowIndex, columnIndex }) => {
        if (columnIndex !== 0) {
          return { rowspan: 1, colspan: 1 };
        }

        const detailRows = this.getDetailRows(rowId);
        if (!detailRows.length) {
          return { rowspan: 1, colspan: 1 };
        }

        const currentRow = detailRows[rowIndex];
        if (!currentRow) {
          return { rowspan: 1, colspan: 1 };
        }

        const prevRow = detailRows[rowIndex - 1];
        if (prevRow && prevRow.itemName === currentRow.itemName) {
          return { rowspan: 0, colspan: 0 };
        }

        let rowspan = 1;
        for (let index = rowIndex + 1; index < detailRows.length; index += 1) {
          if (detailRows[index].itemName !== currentRow.itemName) {
            break;
          }
          rowspan += 1;
        }

        return { rowspan, colspan: 1 };
      };
    },
    async ensureDetailLoaded(row) {
      const key = String(row?.id ?? "");
      if (!key) return;

      const state = this.detailStateMap[key];
      if (state?.loading || state?.loaded) return;

      this.$set(this.detailStateMap, key, {
        loading: true,
        loaded: false,
        rows: [],
      });

      try {
        await callWithErrorMsg(getCompositionAllowableDeviationItemApi, row.id, (data) => {
          const rows = Array.isArray(data) ? data.map((item, index) => this.normalizeDetailRow(item, index)) : [];
          this.$set(this.detailStateMap, key, {
            loading: true,
            loaded: true,
            rows,
          });
        });
      } finally {
        const latestState = this.detailStateMap[key];
        if (latestState) {
          this.$set(this.detailStateMap, key, {
            ...latestState,
            loading: false,
          });
        }
      }
    },
    handleExpandChange(row, expandedRows) {
      const isExpanded = Array.isArray(expandedRows)
        ? expandedRows.some((item) => String(item.id) === String(row.id))
        : false;

      if (isExpanded) {
        this.ensureDetailLoaded(row);
      }
    },
    async getTableData() {
      const pagerQuery = makePagerQuery(this, this.buildListPayload());
      await callWithErrorMsg(getCompositionAllowableDeviationListApi, pagerQuery, (data) => {
        this.tableData = Array.isArray(data?.list) ? data.list : [];
        this.total = Number(data?.count || 0);
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.composition-allowable-deviation-page {
  min-width: 0;
}

.page-layout {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  width: 100%;
  min-width: 0;
}

.material-panel {
  flex: none;
  width: 280px;
  padding: 16px;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  background: #fff;
  box-sizing: border-box;
}

.panel-title {
  margin-bottom: 12px;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.tree-search {
  margin-bottom: 12px;
}

.tree-scroll {
  max-height: calc(100vh - var(--safe-area-vertical) - 260px);
  overflow: auto;
}

.material-tree {
  min-width: 0;
}

.tree-node {
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

.tree-node-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.main-panel {
  flex: 1;
  min-width: 0;
  box-sizing: border-box;
}

.query-form {
  margin-bottom: 12px;
}

.toolbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}

.toolbar-icon-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.main-table {
  width: 100%;
}

.pagination-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.expand-panel {
  padding: 12px 0 4px 48px;
}

.expand-title {
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

.detail-table {
  width: 100%;
}

.action-split {
  margin: 0 8px;
  color: #dcdfe6;
}

.delete-action {
  color: #f56c6c;
}

::v-deep .el-tree-node__content {
  height: 34px;
  line-height: 34px;
}

::v-deep .el-tree-node.is-current > .el-tree-node__content {
  background: #ecf5ff;
  color: #409eff;
}

::v-deep .el-tree-node__content:hover {
  background: #f5f7fa;
}
</style>
