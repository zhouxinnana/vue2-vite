<template>
  <div class="inspection-query-page">
    <imc-main-container>
      <div class="page-layout">
        <aside class="left-panel">
          <div class="panel-head">
            <div class="panel-title">实验项目</div>
            <div class="panel-tip">共 10 项</div>
          </div>

          <ImcUnderlineTabs
            v-model="experimentProject"
            class="project-tabs"
            :options="experimentProjectTabs"
            direction="vertical"
            indicator-position="left"
            size="default"
            item-width="100%"
            @change="handleProjectChange"
          >
            <template #suffix="{ value }">
              <span class="project-count">{{ projectCountMap[value] ?? 0 }}</span>
            </template>
          </ImcUnderlineTabs>
        </aside>

        <section class="right-panel">
          <div class="filter-card">
            <div class="filter-row">
              <div class="filter-block">
                <div class="filter-label">滚动类型</div>
                <el-radio-group
                  v-model="rollingType"
                  class="rolling-group"
                  size="small"
                  @change="handleRollingTypeChange"
                >
                  <el-radio-button
                    v-for="item in rollingTabs"
                    :key="item.value"
                    :label="item.value"
                  >
                    {{ item.label }}
                  </el-radio-button>
                </el-radio-group>
              </div>

              <div class="filter-block">
                <div class="filter-label">检验类型</div>
                <el-radio-group
                  v-model="inspectType"
                  class="inspect-group"
                  @change="handleInspectTypeChange"
                >
                  <el-radio v-for="item in inspectionTypeTabs" :key="item.value" :label="item.value">
                    {{ item.label }}
                  </el-radio>
                </el-radio-group>
              </div>
            </div>

            <customSearchForm
              v-model="query"
              class="search-form"
              :columns="queryColumns"
              @search="handleSearch"
              @reset="handleReset"
            />
          </div>

          <div class="table-card">
            <div class="tool-wrapp">
              <div class="table-header-button">
                <span class="table-title">检验结果列表</span>
              </div>
              <div class="table-summary">共 {{ total }} 条数据</div>
            </div>

            <imc-table
              class="result-table"
              :data="tableData"
              border
              row-key="id"
              highlight-current-row
              height="calc(100vh - var(--safe-area-vertical) - 430px)"
            >
              <el-table-column type="index" label="序号" width="60" align="center" />

              <TableColumnItem
                v-for="item in resultTableColumns"
                :key="item.fieldEnName"
                :column="item"
                :dict="dict"
              />

              <el-table-column label="操作" width="110" align="center" fixed="right">
                <template #default="{ row }">
                  <el-button type="text" @click.stop="handleViewDetail(row)">
                    查看详情
                  </el-button>
                </template>
              </el-table-column>
            </imc-table>

            <div class="pagination-row">
              <imc-pagination :page-sizes="[15, 20, 50, 100]" />
            </div>
          </div>
        </section>
      </div>
    </imc-main-container>

    <ResultDetailDialog
      :visible.sync="detailVisible"
      :title="detailTitle"
      :row="detailRow"
      :roll-type="rollingType"
      @closed="handleDetailClosed"
    />
  </div>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, makePagerQuery } from "@/utils";
import { dict } from "@/utils/constants";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import ImcUnderlineTabs from "@/components/imc/UnderlineTabs.vue";
import TableColumnItem from "./TableColumnItem.vue";
import ResultDetailDialog from "./ResultDetailDialog.vue";
import {
  createDefaultQuery,
  createProjectCountMap,
  experimentProjectTabs,
  inspectionTypeTabs,
  normalizeQueryPayload,
  queryColumns,
  resultTableColumns,
  rollingTabs,
  ExperimentProjectEnum,
  InspectionTypeEnum,
  RollingTypeEnum,
} from "./constants";
import {
  getPhysicsInspectionExperimentProjectCountApi,
  getPhysicsInspectionResultPageListApi,
} from "@/api/inspectWorkSetting/fnalProductInspection/physics/inspectionQueryResult";

function cloneRow(row) {
  return row ? JSON.parse(JSON.stringify(row)) : null;
}

export default {
  name: "PhysicsInspectionQuery",
  mixins: [BasePager],
  components: {
    customSearchForm,
    ImcUnderlineTabs,
    TableColumnItem,
    ResultDetailDialog,
  },
  data() {
    return {
      query: createDefaultQuery(),
      queryColumns,
      resultTableColumns,
      rollingTabs,
      inspectionTypeTabs,
      experimentProjectTabs,
      projectCountMap: createProjectCountMap(),
      rollingType: RollingTypeEnum.HOT_ROLLING,
      inspectType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
      experimentProject: experimentProjectTabs[0]?.value || ExperimentProjectEnum.TENSILE,
      detailVisible: false,
      detailTitle: "结果详情",
      detailRow: null,
      tableRequestToken: 0,
      skipActivatedRefresh: true,
    };
  },
  computed: {
    dict: () => dict,
  },
  methods: {
    buildListPayload() {
      return {
        ...normalizeQueryPayload(this.query),
        experimentProject: this.experimentProject,
        rollType: this.rollingType,
        inspectType: this.inspectType,
      };
    },
    buildCountPayload() {
      return {
        ...normalizeQueryPayload(this.query),
        rollType: this.rollingType,
        inspectType: this.inspectType,
      };
    },
    syncProjectCountMap(list) {
      const nextMap = createProjectCountMap();
      (Array.isArray(list) ? list : []).forEach((item) => {
        nextMap[String(item.experimentProject)] = Number(item.experimentProjectCount || 0);
      });
      this.projectCountMap = nextMap;
    },
    async updateTable() {
      const requestToken = ++this.tableRequestToken;
      this.tableLoading = true;
      try {
        await this.getTableData(requestToken);
      } finally {
        if (requestToken === this.tableRequestToken) {
          this.tableLoading = false;
        }
      }
    },
    async getTableData(requestToken) {
      const pagerQuery = makePagerQuery(this, this.buildListPayload());
      const countQuery = this.buildCountPayload();

      this.tableData = [];
      this.total = 0;
      this.projectCountMap = createProjectCountMap();

      await Promise.allSettled([
        callWithErrorMsg(
          getPhysicsInspectionResultPageListApi,
          this.experimentProject,
          this.inspectType,
          this.rollingType,
          pagerQuery,
          (data) => {
            if (requestToken !== this.tableRequestToken) return;
            const list = Array.isArray(data?.list) ? data.list : [];
            this.tableData = list;
            this.total = Number(data?.count || 0);
          },
        ),
        callWithErrorMsg(
          getPhysicsInspectionExperimentProjectCountApi,
          this.inspectType,
          this.rollingType,
          countQuery,
          (data) => {
            if (requestToken !== this.tableRequestToken) return;
            this.syncProjectCountMap(data);
          },
        ),
      ]);
    },
    handleSearch() {
      this.$handleCurrentChange(1);
    },
    handleReset() {
      this.query = createDefaultQuery();
      this.$handleCurrentChange(1);
    },
    handleRollingTypeChange() {
      this.$handleCurrentChange(1);
    },
    handleInspectTypeChange() {
      this.$handleCurrentChange(1);
    },
    handleProjectChange() {
      this.$handleCurrentChange(1);
    },
    handleViewDetail(row) {
      const rowCopy = cloneRow(row);
      this.detailRow = rowCopy;
      this.detailTitle = rowCopy?.experimentProjectName
        ? `结果详情 - ${rowCopy.experimentProjectName}`
        : "结果详情";
      this.detailVisible = true;
    },
    handleDetailClosed() {
      this.detailRow = null;
    },
  },
  mounted() {
    this.updateTable();
  },
  activated() {
    if (this.skipActivatedRefresh) {
      this.skipActivatedRefresh = false;
      return;
    }
    this.updateTable();
  },
};
</script>

<style lang="scss" scoped>
.inspection-query-page {
  width: 100%;
}

.page-layout {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  width: 100%;
  min-width: 0;
}

.left-panel {
  flex: 0 0 220px;
  min-width: 220px;
  padding: 16px 14px 18px;
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f7f9ff 100%);
  border: 1px solid #e6ebf5;
  box-shadow: 0 8px 28px rgba(56, 72, 110, 0.06);
}

.panel-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 14px;
}

.panel-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.panel-tip {
  font-size: 12px;
  color: #8b95a7;
}

.project-tabs {
  width: 100%;
}

.project-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 30px;
  padding: 0 8px;
  margin-left: 8px;
  border-radius: 999px;
  background: rgba(79, 108, 247, 0.1);
  color: #4f6cf7;
  font-size: 12px;
  font-weight: 600;
}

.right-panel {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.filter-card,
.table-card {
  border-radius: 14px;
  background: #fff;
  border: 1px solid #e6ebf5;
  box-shadow: 0 8px 28px rgba(56, 72, 110, 0.05);
}

.filter-card {
  padding: 16px 18px 10px;
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 28px;
  margin-bottom: 12px;
}

.filter-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-label {
  font-size: 13px;
  color: #52607a;
  font-weight: 600;
}

.rolling-group :deep(.el-radio-button__inner) {
  min-width: 72px;
}

.inspect-group {
  min-height: 34px;
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.search-form {
  margin-top: 4px;
}

.table-card {
  padding: 14px 16px 16px;
}

.tool-wrapp {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
}

.table-header-button {
  display: flex;
  align-items: center;
  gap: 10px;
}

.table-title {
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
}

.table-summary {
  font-size: 13px;
  color: #6b7280;
}

.result-table {
  width: 100%;
}

.pagination-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

:deep(.el-radio-button:first-child .el-radio-button__inner) {
  border-top-left-radius: 8px;
  border-bottom-left-radius: 8px;
}

:deep(.el-radio-button:last-child .el-radio-button__inner) {
  border-top-right-radius: 8px;
  border-bottom-right-radius: 8px;
}

:deep(.el-radio-button__inner) {
  height: 34px;
  line-height: 32px;
}

:deep(.imc-underline-tabs.is-vertical .imc-underline-tabs__item) {
  margin-bottom: 8px;
}

:deep(.imc-underline-tabs__item) {
  padding-right: 0;
}
</style>
