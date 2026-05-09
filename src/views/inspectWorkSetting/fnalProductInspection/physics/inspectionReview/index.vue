<template>
  <div ref="parentBoxRef" class="inspection-review-page">
    <imc-main-container>
      <ImcUnderlineTabs
        v-model="rollingType"
        :options="rollingTabs"
        direction="horizontal"
        size="default"
        class="rolling-filter"
        @change="handleRollingTypeChange"
      />

      <div class="review-layout">
        <div class="left-panel">
          <ImcUnderlineTabs
            v-model="currentProject"
            :options="projectTabs"
            direction="vertical"
            indicator-position="left"
            size="default"
            class="left-tabs"
            @change="handleProjectTypeChange"
          >
            <template #suffix="{ item }">
              <span class="project-count">({{ item.count || 0 }})</span>
            </template>
          </ImcUnderlineTabs>
        </div>

        <div class="right-content">
          <el-radio-group v-model="entrustedType" class="sample-type" @change="handleEntrustedTypeChange">
            <el-radio v-for="item in entrustedTypeTabs" :key="item.value" :label="item.value">
              {{ item.label }}
            </el-radio>
          </el-radio-group>

          <customSearchForm v-model="query" :columns="searchColumns" @search="handleSearch" @reset="handleReset" />

          <div class="tool-wrapp">
            <div class="table-header-button">
              <el-button type="primary" size="small" :disabled="!selectedRows.length" @click="handleBatchApprove">
                批量通过
              </el-button>
              <el-button plain size="small" :disabled="!selectedRows.length" @click="handleBatchReject">
                批量不通过
              </el-button>
            </div>

            <div v-if="selectedRows.length" class="selected-summary">
              已选 {{ selectedRows.length }} 条
            </div>
          </div>

          <imc-table
            :data="tableData"
            border
            useSelection
            useIndex
            row-key="id"
            reserve-selection
            height="auto"
          >
            <TableColumnItem v-for="column in tableColumns" :key="column.fieldEnName" :column="column" :dict="dict" />

            <el-table-column fixed="right" label="操作" width="110" align="center">
              <template #default="{ row }">
                <el-button type="text" size="small" @click.stop="handleSingleReview(row)">
                  审核
                </el-button>
              </template>
            </el-table-column>
          </imc-table>

          <div class="pagination-wrapper">
            <imc-pagination :page-sizes="[15, 20, 50, 100]" />
          </div>
        </div>
      </div>
    </imc-main-container>

    <BatchRejectDialog
      :visible.sync="rejectFormVisible"
      :title="rejectTitle"
      :data="rejectData"
      :roll-type="rollingType"
      @success="handleRejectSuccess"
    />
  </div>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, confirm, makePagerQuery } from "@/utils";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import ImcUnderlineTabs from "@/components/imc/UnderlineTabs.vue";
import TableColumnItem from "./TableColumnItem.vue";
import BatchRejectDialog from "./BatchRejectDialog.vue";
import { dict } from "@/utils/constants";
import { InspectionTypeEnum, RollingTypeEnum } from "@/constants/finalProductInspection";
import { formData as reviewFormData, TableColumn as reviewTableColumn } from "./data";
import {
  reviewFieldMap,
  reviewMessage,
  reviewTableColumnOptions,
  rollingTabs,
  sampleTabs,
} from "@/constants/finalProductInspectionReview";
import {
  batchPhysicsInspectionReviewApproveApi,
  getPhysicsInspectionReviewExperimentProjectCountApi,
  getPhysicsInspectionReviewListApi,
} from "@/api/inspectWorkSetting/fnalProductInspection/physics/inspectionReview";

function cloneColumns(columns) {
  return columns.map((column) => ({
    ...column,
    attrs: column.attrs ? { ...column.attrs } : column.attrs,
  }));
}

function mergeColumnOptions(columns, optionMap) {
  return cloneColumns(columns).map((column) => {
    const options = optionMap[column.fieldEnName];
    return options
      ? {
          ...column,
          options,
        }
      : column;
  });
}

function normalizeRow(row) {
  const normalized = { ...row };

  Object.entries(reviewFieldMap).forEach(([legacyField, semanticField]) => {
    if (normalized[semanticField] === undefined && normalized[legacyField] !== undefined) {
      normalized[semanticField] = normalized[legacyField];
    }
  });

  return normalized;
}

function normalizeRows(rows) {
  return Array.isArray(rows) ? rows.map((row) => normalizeRow(row)) : [];
}

function normalizeProjectTabs(rows) {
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

function resolveProjectValue(tabs, preferredValue) {
  const nextValue = String(preferredValue ?? "");
  if (nextValue && Array.isArray(tabs) && tabs.some((item) => String(item.value) === nextValue)) {
    return nextValue;
  }

  return String(tabs?.[0]?.value ?? "");
}

function buildQueryPayload(sourceQuery) {
  const payload = {};

  Object.entries(sourceQuery || {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;

    if (key === "inspectionTime" && Array.isArray(value) && value.length === 2) {
      payload.inspectionTimeStart = value[0];
      payload.inspectionTimeEnd = value[1];
      return;
    }

    payload[reviewFieldMap[key] || key] = value;
  });

  return payload;
}

export default {
  name: "PhysicsInspectionReview",
  props: {
    inspectType: {
      type: [String, Number],
      default: "",
    },
  },
  mixins: [BasePager],
  components: {
    customSearchForm,
    ImcUnderlineTabs,
    TableColumnItem,
    BatchRejectDialog,
  },
  data() {
    return {
      query: {},
      searchColumns: cloneColumns(reviewFormData),
      tableColumns: mergeColumnOptions(reviewTableColumn, reviewTableColumnOptions),
      rollingTabs,
      entrustedTypeTabs: sampleTabs,
      projectTabs: [],
      rollingType: RollingTypeEnum.HOT_ROLLING,
      entrustedType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
      currentProject: "",
      rejectTitle: reviewMessage.batchRejectTitle,
      rejectData: [],
      rejectFormVisible: false,
      tableRequestToken: 0,
    };
  },
  computed: {
    dict: () => dict,
  },
  methods: {
    async updateTable({ refreshCount = true } = {}) {
      const requestToken = ++this.tableRequestToken;
      this.tableLoading = true;
      try {
        await this.getTableData(requestToken, refreshCount);
      } finally {
        if (requestToken === this.tableRequestToken) {
          this.tableLoading = false;
        }
        if (requestToken === this.tableRequestToken && this.useSelection) {
          this.$syncSelection();
        }
      }
    },
    refreshTable(options = {}) {
      return this.updateTable(options);
    },
    buildQueryPayload() {
      return {
        ...buildQueryPayload(this.query),
        experimentProject: this.currentProject,
        entrustedType: this.entrustedType,
        rollType: this.rollingType,
      };
    },
    async getTableData(requestToken, refreshCount = true) {
      const payload = this.buildQueryPayload();
      const pagerQuery = makePagerQuery(this, payload);

      this.tableData = [];
      this.total = 0;

      let nextTabs = this.projectTabs;

      if (refreshCount) {
        try {
          await callWithErrorMsg(
            getPhysicsInspectionReviewExperimentProjectCountApi,
            this.inspectType,
            this.rollingType,
            (data) => {
              if (requestToken !== this.tableRequestToken) return;
              nextTabs = normalizeProjectTabs(data);
            },
          );
        } catch (error) {
          return;
        }

        if (requestToken !== this.tableRequestToken) return;
        this.projectTabs = nextTabs;
      }

      const selectedProject = resolveProjectValue(nextTabs, this.currentProject);
      this.currentProject = selectedProject;

      if (!selectedProject) {
        this.projectTabs = [];
        return;
      }

      try {
        await callWithErrorMsg(
          getPhysicsInspectionReviewListApi,
          selectedProject,
          this.inspectType,
          this.rollingType,
          pagerQuery,
          (data) => {
            if (requestToken !== this.tableRequestToken) return;
            this.tableData = normalizeRows(data.list || []);
            this.total = Number(data.count || 0);
          },
        );
      } catch (error) {
        return;
      }
    },
    handleSearch() {
      this.resetSelection([]);
      this.pageNum = 1;
      this.refreshTable({ refreshCount: false });
    },
    handleReset() {
      this.query = {};
      this.entrustedType = InspectionTypeEnum.RAW_FUEL_AUXILIARY;
      this.resetSelection([]);
      this.pageNum = 1;
      this.refreshTable({ refreshCount: false });
    },
    handleRollingTypeChange() {
      this.resetSelection([]);
      this.pageNum = 1;
      this.refreshTable();
    },
    handleEntrustedTypeChange() {
      this.resetSelection([]);
      this.pageNum = 1;
      this.refreshTable({ refreshCount: false });
    },
    handleProjectTypeChange(value) {
      this.currentProject = value;
      this.resetSelection([]);
      this.pageNum = 1;
      this.refreshTable({ refreshCount: false });
    },
    handleSingleReview() {
      this.$message.info(reviewMessage.singleReviewTip);
    },
    handleBatchApprove() {
      const rows = this.selectedRows.slice();
      if (!rows.length) {
        this.$message.warning(reviewMessage.noSelection);
        return;
      }

      return confirm(
        reviewMessage.batchApproveConfirm,
        async () => {
          return callWithErrorMsg(
            batchPhysicsInspectionReviewApproveApi,
            this.rollingType,
            {
              idList: rows.map((item) => item.id),
              auditRejectReason: "",
            },
            () => {
              this.$message.success(reviewMessage.batchApproveSuccess);
              this.resetSelection([]);
              this.refreshTable({ refreshCount: false });
            },
          );
        },
        {
          title: reviewMessage.batchApproveTitle,
        },
      );
    },
    handleBatchReject() {
      if (!this.selectedRows.length) {
        this.$message.warning(reviewMessage.noSelection);
        return;
      }

      this.rejectTitle = reviewMessage.batchRejectTitle;
      this.rejectData = this.selectedRows.slice();
      this.rejectFormVisible = true;
    },
    handleRejectSuccess() {
      this.resetSelection([]);
      this.refreshTable({ refreshCount: false });
    },
  },
  mounted() {
    this.refreshTable();
  },
  activated() {
    this.refreshTable();
  },
};
</script>

<style lang="scss" scoped>
.inspection-review-page {
  width: 100%;
}

.rolling-filter {
  margin-bottom: 16px;
}

.review-layout {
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

.tool-wrapp {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 0 10px;
}

.table-header-button {
  display: flex;
  gap: 12px;
}

.selected-summary {
  flex-shrink: 0;
  color: #909399;
  font-size: 13px;
}

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}
</style>
