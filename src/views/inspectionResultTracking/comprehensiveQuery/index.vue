<template>
  <imc-main-container class="comprehensive-query-page">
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
          <el-table-column
            v-for="column in mainTableColumns"
            :key="column.fieldEnName"
            :prop="column.fieldEnName"
            :label="column.fieldName"
            :width="column.width"
            :min-width="column.minWidth"
            :align="column.align || 'center'"
            :fixed="column.fixed"
            show-overflow-tooltip
          >
            <template slot-scope="{ row }">
              <template v-if="column.fieldEnName === 'inspectResult'">
                <span :class="getResultClass(row.inspectResult)">
                  {{ getResultLabel(row.inspectResult) }}
                </span>
              </template>
              <template v-else-if="column.fieldEnName === 'recheckFlag'">
                {{ row.recheckFlag === 'YES' ? '是' : '否' }}
              </template>
              <template v-else>
                {{ row[column.fieldEnName] || '-' }}
              </template>
            </template>
          </el-table-column>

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

    <ResultDetailDialog
      :visible.sync="detailDialogVisible"
      :title="detailDialogTitle"
      :row="detailDialogRecord"
    />
  </imc-main-container>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, makePagerQuery } from "@/utils";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import ResultDetailDialog from "./ResultDetailDialog.vue";
import {
  TREE_ROOT_CODE,
  TREE_ROOT_LABEL,
  MaterialTypeEnum,
  InspectResultEnum,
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

function normalizeMaterialTreeNodes(nodes = []) {
  if (!Array.isArray(nodes) || !nodes.length) {
    return [];
  }
  return nodes.filter(Boolean).map((node) => {
    const children = normalizeMaterialTreeNodes(node.children || []);
    const name = node.name || node.label || "";
    return {
      ...node,
      name,
      label: name,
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

export default {
  name: "ComprehensiveQuery",
  components: {
    customSearchForm,
    ResultDetailDialog,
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
      detailDialogVisible: false,
      detailDialogTitle: "检验结果详情",
      detailDialogRecord: null,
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

      return {
        ...this.query,
        materialType: this.currentMaterialType,
        materialCode: this.currentMaterialCode === TREE_ROOT_CODE ? "" : this.currentMaterialCode,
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

      this.searchColumns = getSearchColumnsByType(nextType);
      this.mainTableColumns = getTableColumnsByType(nextType);

      this.handleSearch();
    },
    resolveMaterialType(data) {
      if (!data) return MaterialTypeEnum.RAW_MATERIAL;

      if (data.code === MaterialTypeEnum.RAW_MATERIAL ||
          data.code === MaterialTypeEnum.MIDDLE_PRODUCT ||
          data.code === MaterialTypeEnum.BY_PRODUCT ||
          data.code === MaterialTypeEnum.AUXILIARY_MATERIAL) {
        return data.code;
      }

      const parentCode = data.parentId;
      if (parentCode === MaterialTypeEnum.RAW_MATERIAL) return MaterialTypeEnum.RAW_MATERIAL;
      if (parentCode === MaterialTypeEnum.MIDDLE_PRODUCT) return MaterialTypeEnum.MIDDLE_PRODUCT;
      if (parentCode === MaterialTypeEnum.BY_PRODUCT) return MaterialTypeEnum.BY_PRODUCT;
      if (parentCode === MaterialTypeEnum.AUXILIARY_MATERIAL) return MaterialTypeEnum.AUXILIARY_MATERIAL;

      return MaterialTypeEnum.RAW_MATERIAL;
    },
    handleRowClick(row) {},
    handleViewDetail(row) {
      this.detailDialogRecord = row;
      this.detailDialogVisible = true;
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