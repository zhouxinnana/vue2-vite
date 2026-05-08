<template>
  <div class="inspection-query-page">
    <imc-main-container>
      <ImcUnderlineTabs
        v-model="rollingType"
        :options="rollingTabs"
        direction="horizontal"
        size="default"
        class="rolling-filter"
        @change="handleRollingTypeChange"
      />

      <div class="query-layout">
        <aside class="left-panel">
          <ImcUnderlineTabs
            v-model="experimentProject"
            class="left-tabs"
            :options="experimentProjectTabs"
            direction="vertical"
            indicator-position="left"
            size="default"
            @change="handleProjectChange"
          >
            <template #suffix="{ value }">
              <span class="project-count">({{ projectCountMap[value] || 0 }})</span>
            </template>
          </ImcUnderlineTabs>
        </aside>

        <section class="right-content">
          <el-radio-group v-model="entrustedType" class="sample-type" @change="handleEntrustedTypeChange">
            <el-radio v-for="item in entrustedTypeTabs" :key="item.value" :label="item.value">
              {{ item.label }}
            </el-radio>
          </el-radio-group>

          <customSearchForm
            v-model="query"
            class="search-form"
            :columns="queryColumns"
            @search="handleSearch"
            @reset="handleReset"
          />

          <div class="tool-wrapp">
            <div class="table-header-button">
              <span class="table-title">检验结果列表</span>
            </div>
            <div class="table-summary">共 {{ total }} 条</div>
          </div>

          <imc-table class="result-table" :data="tableData" border row-key="id" useIndex height="auto">
            <TableColumnItem
              v-for="item in resultTableColumns"
              :key="item.fieldEnName"
              :column="item"
              :dict="dict"
            />

            <el-table-column label="操作" width="110" align="center" fixed="right">
              <template #default="{ row }">
                <el-button type="text" size="small" @click.stop="handleViewDetail(row)">
                  查看详情
                </el-button>
              </template>
            </el-table-column>
          </imc-table>

          <div class="pagination-wrapper">
            <imc-pagination :page-sizes="[15, 20, 50, 100]" />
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
} from "./data.js";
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
  props: {
    inspectType: {
      type: [String, Number],
      default: "",
    },
  },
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
      entrustedTypeTabs: inspectionTypeTabs,
      experimentProjectTabs,
      projectCountMap: createProjectCountMap(),
      rollingType: RollingTypeEnum.HOT_ROLLING,
      entrustedType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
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
        entrustedType: this.entrustedType,
      };
    },
    buildCountPayload() {
      return {
        ...normalizeQueryPayload(this.query),
        rollType: this.rollingType,
      };
    },
    syncProjectCountMap(list) {
      const nextMap = createProjectCountMap();
      (Array.isArray(list) ? list : []).forEach((item) => {
        nextMap[String(item.experimentProject)] = Number(item.experimentProjectCount || 0);
      });
      this.projectCountMap = nextMap;
    },
    async updateTable({ refreshCount = true } = {}) {
      const requestToken = ++this.tableRequestToken;
      this.tableLoading = true;
      try {
        await this.getTableData(requestToken, refreshCount);
      } finally {
        if (requestToken === this.tableRequestToken) {
          this.tableLoading = false;
        }
      }
    },
    async getTableData(requestToken, refreshCount = true) {
      const pagerQuery = makePagerQuery(this, this.buildListPayload());

      this.tableData = [];
      this.total = 0;

      if (refreshCount) {
        this.projectCountMap = createProjectCountMap();
      }

      const countRequest = refreshCount
        ? callWithErrorMsg(
            getPhysicsInspectionExperimentProjectCountApi,
            this.inspectType,
            this.rollingType,
            this.buildCountPayload(),
            (data) => {
              if (requestToken !== this.tableRequestToken) return;
              this.syncProjectCountMap(data);
            },
          )
        : Promise.resolve();

      await Promise.allSettled([
        countRequest,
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
      ]);
    },
    refreshTable() {
      return this.updateTable();
    },
    refreshContext({ refreshCount = true } = {}) {
      this.pageNum = 1;
      this.updateTable({ refreshCount });
    },
    handleSearch() {
      this.pageNum = 1;
      this.refreshTable();
    },
    handleReset() {
      this.query = createDefaultQuery();
      this.entrustedType = InspectionTypeEnum.RAW_FUEL_AUXILIARY;
      this.pageNum = 1;
      this.refreshTable();
    },
    handleRollingTypeChange() {
      this.pageNum = 1;
      this.refreshContext();
    },
    handleEntrustedTypeChange() {
      this.pageNum = 1;
      this.refreshContext({ refreshCount: false });
    },
    handleProjectChange() {
      this.pageNum = 1;
      this.refreshTable();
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
    this.refreshContext();
  },
  activated() {
    if (this.skipActivatedRefresh) {
      this.skipActivatedRefresh = false;
      return;
    }
    this.refreshContext();
  },
};
</script>

<style lang="scss" scoped>
.inspection-query-page {
  width: 100%;
}

.rolling-filter {
  margin-bottom: 16px;
}

.query-layout {
  display: flex;
  align-items: flex-start;
  width: 100%;
  min-width: 0;
  overflow: hidden;
}

.left-panel {
  margin-right: 20px;
  flex-shrink: 0;
}

.left-tabs {
  width: 180px;
}

.project-count {
  color: #909399;
  font-size: 13px;
}

.right-content {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.sample-type {
  margin-bottom: 12px;
}

.search-form {
  margin-bottom: 12px;
}

.tool-wrapp {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 0 10px;
}

.table-header-button {
  display: flex;
  align-items: center;
  gap: 12px;
}

.table-title {
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
}

.table-summary {
  flex-shrink: 0;
  color: #909399;
  font-size: 13px;
}

.result-table {
  width: 100%;
}

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

:deep(.imc-underline-tabs.is-vertical .imc-underline-tabs__item) {
  margin-bottom: 8px;
}

:deep(.imc-underline-tabs__item) {
  padding-right: 0;
}
</style>
