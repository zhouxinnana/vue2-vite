<template>
  <div class="inspection-query-page">
    <div v-if="pageMode === 'list'" class="inspection-query-page__list">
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
            <el-button-group class="shift-filter" aria-label="班别切换">
              <el-button
                v-for="item in shiftTabs"
                :key="item.value"
                size="small"
                class="shift-button"
                :style="{ width: '60px' }"
                :type="query.shiftType === item.value ? 'primary' : 'default'"
                @click="handleShiftTypeChange(item.value)"
              >
                {{ item.label }}
              </el-button>
            </el-button-group>

            <ImcUnderlineTabs
              v-model="experimentProject"
              class="left-tabs"
              :options="experimentProjectTabs"
              direction="vertical"
              indicator-position="left"
              size="default"
              @change="handleProjectChange"
            >
              <template #suffix="{ item }">
                <span class="project-count">({{ item.count || 0 }})</span>
              </template>
            </ImcUnderlineTabs>
          </aside>

          <section class="right-content">
            <customSearchForm
              v-model="query"
              class="search-form"
              :columns="queryColumns"
              @search="handleSearch"
              @reset="handleReset"
            />

            <el-radio-group v-model="entrustedType" class="sample-type" @change="handleEntrustedTypeChange">
              <el-radio v-for="item in entrustedTypeTabs" :key="item.value" :label="item.value">
                {{ item.label }}
              </el-radio>
            </el-radio-group>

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
    </div>

    <QueryDetailPage
      v-else
      :row="detailPageRow"
      :roll-type="rollingType"
      @back="handleDetailBack"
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
import QueryDetailPage from "./QueryDetailPage.vue";
import {
  createDefaultQuery,
  inspectionTypeTabs,
  normalizeQueryPayload,
  queryColumns,
  resultTableColumns,
  rollingTabs,
  shiftTabs,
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

function normalizeExperimentProjectTabs(rows) {
  if (!Array.isArray(rows)) return [];

  return rows
    .map((item) => {
      const value = String(item?.experimentProject ?? "");
      if (!value) return null;

      return {
        value,
        label: String(item?.experimentProjectName ?? value),
        count: Number(item?.experimentProjectCount || 0),
      };
    })
    .filter(Boolean);
}

function resolveExperimentProjectValue(tabs, preferredValue) {
  const nextValue = String(preferredValue ?? "");
  if (nextValue && Array.isArray(tabs) && tabs.some((item) => String(item.value) === nextValue)) {
    return nextValue;
  }

  return String(tabs?.[0]?.value ?? "");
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
    QueryDetailPage,
  },
  data() {
    return {
      query: createDefaultQuery(),
      queryColumns,
      resultTableColumns,
      rollingTabs,
      shiftTabs,
      entrustedTypeTabs: inspectionTypeTabs,
      experimentProjectTabs: [],
      rollingType: RollingTypeEnum.HOT_ROLLING,
      entrustedType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
      experimentProject: "",
      detailPageRow: null,
      pageMode: "list",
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
        shiftType: this.query.shiftType || "",
      };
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

      let nextTabs = this.experimentProjectTabs;

      if (refreshCount) {
        try {
          await callWithErrorMsg(
            getPhysicsInspectionExperimentProjectCountApi,
            this.inspectType,
            this.rollingType,
            this.buildCountPayload(),
            (data) => {
              if (requestToken !== this.tableRequestToken) return;
              nextTabs = normalizeExperimentProjectTabs(data);
            },
          );
        } catch (error) {
          return;
        }

        if (requestToken !== this.tableRequestToken) return;
        this.experimentProjectTabs = nextTabs;
      }

      const selectedProject = resolveExperimentProjectValue(nextTabs, this.experimentProject);
      this.experimentProject = selectedProject;

      if (!selectedProject) {
        this.experimentProjectTabs = [];
        return;
      }

      try {
        await callWithErrorMsg(
          getPhysicsInspectionResultPageListApi,
          selectedProject,
          this.inspectType,
          this.rollingType,
          pagerQuery,
          (data) => {
            if (requestToken !== this.tableRequestToken) return;
            const list = Array.isArray(data?.list) ? data.list : [];
            this.tableData = list;
            this.total = Number(data?.count || 0);
          },
        );
      } catch (error) {
        return;
      }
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
    handleShiftTypeChange(value) {
      if (this.query.shiftType === value) return;
      this.$set(this.query, "shiftType", value);
      this.pageNum = 1;
      this.refreshContext();
    },
    handleEntrustedTypeChange() {
      this.pageNum = 1;
      this.refreshContext({ refreshCount: false });
    },
    handleProjectChange() {
      this.pageNum = 1;
      this.refreshContext({ refreshCount: false });
    },
    handleViewDetail(row) {
      this.detailPageRow = cloneRow(row);
      this.pageMode = "detail";
    },
    handleDetailBack() {
      this.pageMode = "list";
      this.detailPageRow = null;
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
  height: 100%;
}

.rolling-filter {
  margin-bottom: 16px;
}

.query-layout {
  display: flex;
  align-items: stretch;
  width: 100%;
  min-width: 0;
  overflow: hidden;
}

.left-panel {
  margin-right: 20px;
  flex-shrink: 0;
}

.shift-filter {
  display: inline-block;
  width: 180px;
  margin-bottom: 12px;
}

.shift-button {
  padding-left: 0;
  padding-right: 0;
}

.shift-filter :deep(.shift-button.el-button--default) {
  background-color: #f5f7fa;
  border-color: #dcdfe6;
  color: #606266;
}

.shift-filter :deep(.shift-button.el-button--default:hover),
.shift-filter :deep(.shift-button.el-button--default:focus) {
  background-color: #ecf5ff;
  border-color: #b3d8ff;
  color: #409eff;
}

.shift-filter :deep(.shift-button.el-button--primary) {
  color: #fff;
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
  align-items: stretch;
}

.sample-type {
  margin-bottom: 12px;
}

.search-form {
  margin-bottom: 12px;
  flex-shrink: 0;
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
