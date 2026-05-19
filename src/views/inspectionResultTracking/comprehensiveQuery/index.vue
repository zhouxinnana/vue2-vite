<template>
  <div class="comprehensive-query-page">
    <imc-main-container v-if="pageMode === 'list'">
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
          <div class="toolbar-icon-group">
            <el-tooltip content="导出" placement="top">
              <el-button
                circle
                plain
                size="mini"
                icon="el-icon-download"
                @click="handleExport"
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
          <TableColumnItem
            v-for="column in displayColumns"
            :key="column.fieldEnName"
            :column="column"
            :get-result-label="getResultLabel"
            :get-entrust-type-label="getEntrustTypeLabel"
          />
          <el-table-column label="操作" width="100" align="center" fixed="right">
            <template slot-scope="{ row }">
              <el-button type="text" size="small" @click.stop="handleViewDetail(row)">
                详情
              </el-button>
            </template>
          </el-table-column>
        </imc-table>

        <div class="pagination-row">
          <imc-pagination :page-sizes="[10, 15, 20, 50, 100]" />
        </div>
        </section>
      </div>
    </imc-main-container>

    <RawMaterialTemporaryEntrustDetail
      v-else-if="isTemporaryDetail"
      :row="detailPageRow"
      @back="handleDetailBack"
    />
    <RawMaterialRegularEntrustDetail
      v-else
      :row="detailPageRow"
      @back="handleDetailBack"
    />
  </div>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, makePagerQuery } from "@/utils";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import TableColumnItem from "./TableColumnItem.vue";
import RawMaterialRegularEntrustDetail from "./RawMaterialRegularEntrustDetail.vue";
import RawMaterialTemporaryEntrustDetail from "./RawMaterialTemporaryEntrustDetail.vue";
import {
  TREE_ROOT_CODE,
  TREE_ROOT_LABEL,
  MaterialTypeEnum,
  InspectResultEnum,
  EntrustTypeEnum,
  MATERIAL_TREE_SEED,
} from "@/constants/comprehensiveQuery";
import {
  createDefaultQuery,
  getSearchColumnsByType,
  getTableColumnsByType,
} from "./data.js";
import {
  listApi,
  treeApi,
} from "@/api/inspectionResultTracking/comprehensiveQuery";

function normalizeMaterialTreeNodes(nodes = [], parentCode = null) {
  if (!Array.isArray(nodes) || !nodes.length) {
    return [];
  }
  return nodes.filter(Boolean).map((node) => {
    const children = normalizeMaterialTreeNodes(node.children || [], node.code);
    const name = node.name || node.label || "";
    return {
      ...node,
      name,
      label: name,
      parentId: node.parentId ?? parentCode,
      children,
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
  };
}

function createMaterialTreeData(nodes = []) {
  return [createMaterialTreeRoot(normalizeMaterialTreeNodes(nodes))];
}

function cloneRow(row) {
  return row ? JSON.parse(JSON.stringify(row)) : null;
}

function isRegularEntrustType(value) {
  const normalized = String(value ?? "").trim().toUpperCase();
  if (!normalized) return true;
  return ["常规委托", "常规", "REGULAR", "NORMAL", "COMMON", "0"].includes(normalized);
}

function isTemporaryEntrustType(value) {
  const normalized = String(value ?? "").trim().toUpperCase();
  if (!normalized) return false;
  return ["临时委托", "临时", "TEMPORARY", "TEMP", "T"].includes(normalized);
}

export default {
  name: "ComprehensiveQuery",
  components: {
    customSearchForm,
    TableColumnItem,
    RawMaterialRegularEntrustDetail,
    RawMaterialTemporaryEntrustDetail,
  },
  mixins: [BasePager],
  data() {
    return {
      query: createDefaultQuery(),
      searchColumns: getSearchColumnsByType(MaterialTypeEnum.RAW_MATERIAL),
      mainTableColumns: getTableColumnsByType(MaterialTypeEnum.RAW_MATERIAL),
      materialTreeData: createMaterialTreeData(MATERIAL_TREE_SEED),
      treeProps: {
        children: "children",
        label: "name",
      },
      treeKeyword: "",
      treeLoading: false,
      currentMaterialCode: TREE_ROOT_CODE,
      currentMaterialType: MaterialTypeEnum.RAW_MATERIAL,
      pageMode: "list",
      detailPageRow: null,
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
  computed: {
    displayColumns() {
      return this.mainTableColumns.filter((col) => col.fieldEnName !== "action");
    },
    isTemporaryDetail() {
      return isTemporaryEntrustType(this.detailPageRow && this.detailPageRow.entrustType);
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
        await callWithErrorMsg(treeApi, undefined, (data) => {
          const treeData = Array.isArray(data) ? data : [];
          this.materialTreeData = createMaterialTreeData(treeData);
        });
      } finally {
        this.treeLoading = false;
      }
    },
    buildListPayload() {
      const inspectDateStart = this.query.inspectDate?.[0] || "";
      const inspectDateEnd = this.query.inspectDate?.[1] || "";
      const isRootNode = this.currentMaterialCode === TREE_ROOT_CODE;
      const isTypeNode = this.currentMaterialCode === this.currentMaterialType;

      return {
        ...this.query,
        materialType: isRootNode ? "" : this.currentMaterialType,
        materialCode: isRootNode || isTypeNode ? "" : this.currentMaterialCode,
        inspectDateStart,
        inspectDateEnd,
        inspectDate: undefined,
      };
    },
    handleSearch() {
      this.$handleCurrentChange(1);
    },
    handleReset() {
      this.query = createDefaultQuery();
      this.treeKeyword = "";
      this.currentMaterialCode = TREE_ROOT_CODE;
      this.$nextTick(() => {
        this.setTreeCurrentKey(TREE_ROOT_CODE);
      });
      this.handleSearch();
    },
    handleQueryChange() {},
    handleMaterialNodeClick(data) {
      const nextCode = data?.code || TREE_ROOT_CODE;
      const nextType = this.resolveMaterialType(data);

      this.currentMaterialCode = nextCode;
      this.currentMaterialType = nextType;
      this.setTreeCurrentKey(nextCode);

      this.query = createDefaultQuery();
      this.searchColumns = getSearchColumnsByType(nextType);
      this.mainTableColumns = getTableColumnsByType(nextType);

      this.handleSearch();
    },
    resolveMaterialType(data) {
      if (!data) return MaterialTypeEnum.RAW_MATERIAL;

      const typeValues = (MaterialTypeEnum.options || []).map((item) => item.value);
      if (typeValues.includes(data.code)) return data.code;
      if (typeValues.includes(data.parentId)) return data.parentId;

      return MaterialTypeEnum.RAW_MATERIAL;
    },
    handleRowClick(row) {},
    handleViewDetail(row) {
      if (this.currentMaterialType !== MaterialTypeEnum.RAW_MATERIAL) {
        this.$message.info("当前分类详情功能暂未实现");
        return;
      }

      if (!isRegularEntrustType(row?.entrustType) && !isTemporaryEntrustType(row?.entrustType)) {
        this.$message.info("当前仅支持常规委托和临时委托详情");
        return;
      }

      this.detailPageRow = cloneRow(row);
      this.pageMode = "detail";
    },
    handleDetailBack() {
      this.pageMode = "list";
      this.detailPageRow = null;
    },
    handleExport() {
      this.$message.info("导出功能开发中");
    },
    handleRefresh() {
      this.updateTable();
    },
    getResultLabel(value) {
      const option = (InspectResultEnum.options || []).find(
        (item) => String(item.value) === String(value)
      );
      return option ? option.label : value || "-";
    },
    getResultClass(value) {
      const classMap = {
        QUALIFIED: "result-qualified",
        UNQUALIFIED: "result-unqualified",
        PENDING: "result-pending",
      };
      return classMap[value] || "";
    },
    getEntrustTypeLabel(value) {
      const option = (EntrustTypeEnum.options || []).find(
        (item) => String(item.value) === String(value)
      );
      return option ? option.label : value || "-";
    },
    async getTableData() {
      const pagerQuery = makePagerQuery(this, this.buildListPayload());
      await callWithErrorMsg(listApi, pagerQuery, (data) => {
        const list = Array.isArray(data?.list) ? data.list : [];
        this.tableData = list;
        this.total = Number(data?.count || 0);
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.comprehensive-query-page {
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
  justify-content: flex-end;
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

.result-qualified {
  color: #67c23a;
}

.result-unqualified {
  color: #f56c6c;
}

.result-pending {
  color: #e6a23c;
}
</style>
