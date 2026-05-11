<template>
  <imc-main-container class="composition-deviation-page">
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
              <span class="tree-node-label">{{ data.name }}</span>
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
          height="auto"
          highlight-current-row
          :current-row-key="currentRowId"
          @row-click="handleRowClick"
        >
          <CompositionToleranceTableColumn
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

        <section class="detail-section">
          <div class="section-title">偏差维护信息</div>

          <template v-if="currentRow">
            <el-table
              v-loading="currentDetailLoading"
              :data="currentDetailRows"
              :span-method="getDetailSpanMethod"
              border
              size="small"
              class="detail-table"
              empty-text="暂无偏差维护信息"
            >
              <CompositionToleranceTableColumn
                v-for="column in expandTableColumns"
                :key="column.fieldEnName"
                :column="column"
              />
            </el-table>
          </template>

          <div v-else class="detail-empty">
            请选择上方一条记录查看偏差维护信息
          </div>
        </section>
      </section>
    </div>

    <CompositionToleranceDialog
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
import CompositionToleranceTableColumn from "./CompositionToleranceTableColumn.vue";
import CompositionToleranceDialog from "./CompositionToleranceDialog.vue";
import {
  TREE_ROOT_CODE,
  TREE_ROOT_LABEL,
  flattenMaterialTreeOptions,
  ComparisonMethodEnum,
} from "@/constants/compositionTolerance";
import {
  createDefaultQuery,
  createQueryColumns,
  TableColumn as mainTableColumns,
  ExpandTableColumn as expandTableColumns,
} from "./cfg.js";
import {
  delApi,
  itemApi,
  listApi,
  treeApi,
} from "@/api/qualityControlManagement/compositionTolerance";

function normalizeMaterialTreeNodes(nodes = []) {
  if (!Array.isArray(nodes) || !nodes.length) {
    return [];
  }

  return nodes.filter(Boolean).map((node) => {
    const children = normalizeMaterialTreeNodes(node.materials || node.children || []);
    const name = node.name || node.label || "";

    return {
      ...node,
      name,
      label: name,
      children,
      materials: children,
    };
  });
}

function createMaterialTreeRoot(children = []) {
  return {
    id: TREE_ROOT_CODE,
    code: TREE_ROOT_CODE,
    name: TREE_ROOT_LABEL,
    label: TREE_ROOT_LABEL,
    level: -1,
    parentId: null,
    children,
    materials: children,
  };
}

function createMaterialTreeData(nodes = []) {
  return [createMaterialTreeRoot(normalizeMaterialTreeNodes(nodes))];
}

export default {
  name: "CompositionTolerance",
  components: {
    customSearchForm,
    CompositionToleranceTableColumn,
    CompositionToleranceDialog,
  },
  mixins: [BasePager],
  data() {
    return {
      query: createDefaultQuery(),
      searchColumns: createQueryColumns(),
      mainTableColumns,
      expandTableColumns,
      materialTreeData: createMaterialTreeData(),
      treeProps: {
        children: "children",
        label: "name",
      },
      treeKeyword: "",
      treeLoading: false,
      currentMaterialCode: TREE_ROOT_CODE,
      materialOptions: [],
      detailStateMap: {},
      currentRow: null,
      currentRowId: null,
      maintenanceDialogVisible: false,
      maintenanceDialogMode: "add",
      maintenanceDialogRecord: null,
    };
  },
  computed: {
    currentDetailRows() {
      if (!this.currentRow) {
        return [];
      }

      const state = this.detailStateMap[String(this.currentRow.id)];
      return Array.isArray(state?.rows) ? state.rows : [];
    },
    currentDetailLoading() {
      if (!this.currentRow) {
        return false;
      }

      const state = this.detailStateMap[String(this.currentRow.id)];
      return Boolean(state?.loading);
    },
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
      const matched = this.materialOptions.find(
        (item) => String(item.value) === String(code)
      );
      return matched ? matched.label : "";
    },
    resolveComparisonMethodLabel(value) {
      const matched = (ComparisonMethodEnum.options || []).find(
        (item) => String(item.value) === String(value)
      );
      return matched ? matched.label : value || "-";
    },
    filterMaterialNode(value, data) {
      const keyword = String(value || "").trim();
      if (!keyword) return true;
      return (
        String(data?.name || "").includes(keyword) ||
        String(data?.code || "").includes(keyword)
      );
    },
    async loadMaterialTree() {
      this.treeLoading = true;
      try {
        await callWithErrorMsg(treeApi, (data) => {
          const treeData = Array.isArray(data) ? data : [];
          this.materialTreeData = createMaterialTreeData(treeData);
          this.materialOptions = flattenMaterialTreeOptions(this.materialTreeData);
          this.searchColumns = createQueryColumns(this.materialOptions);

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
    setCurrentRow(row) {
      this.currentRow = row || null;
      this.currentRowId = row?.id || null;

      if (row) {
        this.ensureDetailLoaded(row);
      }
    },
    handleSearch() {
      this.currentRow = null;
      this.currentRowId = null;
      this.clearDetailCache();
      this.$handleCurrentChange(1);
    },
    handleReset() {
      this.query = createDefaultQuery();
      this.treeKeyword = "";
      this.currentMaterialCode = TREE_ROOT_CODE;
      this.currentRow = null;
      this.currentRowId = null;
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
        this.query.materialName = data?.name || "";
      }

      this.setTreeCurrentKey(nextCode);
      this.handleSearch();
    },
    handleAdd() {
      const prefillMaterialCode =
        this.query.materialCode ||
        (this.currentMaterialCode !== TREE_ROOT_CODE
          ? this.currentMaterialCode
          : "");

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
    handleRowClick(row) {
      this.setCurrentRow(row);
    },
    async handleDelete(row) {
      await confirm(
        "确认是否删除这条成分允许偏差信息？",
        () =>
          callWithErrorMsg(delApi, row.id, () => {
            this.$message.success("删除成功");
            if (String(this.currentRowId) === String(row.id)) {
              this.currentRow = null;
              this.currentRowId = null;
            }
            this.clearDetailCache();
            this.updateTable();
          }),
        {
          title: "删除确认",
          type: "warning",
          confirmButtonText: "确定",
          cancelButtonText: "取消",
        }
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
    normalizeDetailRow(row = {}, index = 0) {
      return {
        id: row.id ?? index + 1,
        itemName: row.itemName || "",
        minValue: row.minValue ?? "",
        maxValue: row.maxValue ?? "",
        tolerance: row.tolerance ?? "",
      };
    },
    getDetailSpanMethod({ rowIndex, columnIndex }) {
      if (columnIndex !== 0) {
        return { rowspan: 1, colspan: 1 };
      }

      const detailRows = this.currentDetailRows;
      if (!detailRows.length) {
        return { rowspan: 1, colspan: 1 };
      }

      const current = detailRows[rowIndex];
      if (!current) {
        return { rowspan: 1, colspan: 1 };
      }

      const prev = detailRows[rowIndex - 1];
      if (prev && prev.itemName === current.itemName) {
        return { rowspan: 0, colspan: 0 };
      }

      let rowspan = 1;
      for (let index = rowIndex + 1; index < detailRows.length; index += 1) {
        if (detailRows[index].itemName !== current.itemName) {
          break;
        }
        rowspan += 1;
      }

      return { rowspan, colspan: 1 };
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
        await callWithErrorMsg(itemApi, row.id, (data) => {
          const rows = Array.isArray(data)
            ? data.map((item, index) => this.normalizeDetailRow(item, index))
            : [];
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
    async getTableData() {
      const pagerQuery = makePagerQuery(this, this.buildListPayload());
      await callWithErrorMsg(listApi, pagerQuery, (data) => {
        const list = Array.isArray(data?.list) ? data.list : [];
        this.tableData = list;
        this.total = Number(data?.count || 0);

        const nextCurrent =
          list.find((item) => String(item.id) === String(this.currentRowId)) ||
          list[0] ||
          null;

        this.setCurrentRow(nextCurrent);
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.composition-deviation-page {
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
}

.query-form {
  margin-bottom: 12px;
}

.toolbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.toolbar-icon-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.pagination-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.detail-section {
  margin-top: 20px;
}

.section-title {
  position: relative;
  padding-left: 12px;
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

.section-title::before {
  content: "";
  position: absolute;
  left: 0;
  top: 2px;
  width: 4px;
  height: 16px;
  border-radius: 2px;
  background: #165dff;
}

.detail-summary {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  padding: 10px 12px;
  margin-bottom: 12px;
  border: 1px solid #ebeef5;
  border-radius: 6px;
  background: #fafcff;
  color: #606266;
  font-size: 13px;
}

.detail-summary span {
  white-space: nowrap;
}

.detail-empty {
  padding: 20px 16px;
  border: 1px dashed #dcdfe6;
  border-radius: 6px;
  color: #909399;
  background: #fafafa;
}

.detail-table {
  width: 100%;
}

.action-split {
  display: inline-block;
  margin: 0 6px;
  color: #dcdfe6;
}

.delete-action {
  color: #f56c6c;
}
</style>
