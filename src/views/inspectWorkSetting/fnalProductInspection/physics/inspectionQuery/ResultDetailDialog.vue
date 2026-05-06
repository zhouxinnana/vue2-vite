<template>
  <el-dialog
    class="result-detail-dialog"
    :visible.sync="dialogVisible"
    :title="title"
    width="1180px"
    top="5vh"
    append-to-body
    :close-on-click-modal="false"
    destroy-on-close
    @closed="handleClosed"
  >
    <div v-if="rowData" class="detail-body">
      <el-tabs v-model="activeTab" class="detail-tabs">
        <el-tab-pane
          v-for="tab in detailTabs"
          :key="tab.value"
          :label="tab.label"
          :name="tab.value"
        >
          <template v-if="tab.value === 'basic'">
            <el-descriptions :column="3" border class="basic-descriptions">
              <el-descriptions-item
                v-for="field in detailBasicFields"
                :key="field.fieldEnName"
                :span="field.span || 1"
                :label="field.fieldName"
              >
                {{ formatFieldValue(field, rowData[field.fieldEnName]) }}
              </el-descriptions-item>
            </el-descriptions>
          </template>

          <template v-else-if="tab.value === 'project'">
            <el-table
              v-loading="projectLoading"
              :data="projectRows"
              border
              size="small"
              height="300"
              row-key="id"
              empty-text="暂无检验项目结果"
            >
              <el-table-column type="index" label="序号" width="60" align="center" />
              <TableColumnItem
                v-for="item in projectResultColumns"
                :key="item.fieldEnName"
                :column="item"
                :dict="dict"
              />
            </el-table>
          </template>

          <template v-else-if="tab.value === 'history'">
            <el-table
              v-loading="historyLoading"
              :data="historyRows"
              border
              size="small"
              height="300"
              row-key="id"
              empty-text="暂无历史记录"
            >
              <el-table-column type="index" label="序号" width="60" align="center" />
              <TableColumnItem
                v-for="item in historyTableColumns"
                :key="item.fieldEnName"
                :column="item"
                :dict="dict"
              />
            </el-table>
          </template>

          <template v-else>
            <el-table
              v-loading="fileLoading"
              :data="attachmentRows"
              border
              size="small"
              height="300"
              row-key="filePath"
              empty-text="暂无附件"
            >
              <el-table-column type="index" label="序号" width="60" align="center" />
              <TableColumnItem
                v-for="item in attachmentTableColumns"
                :key="item.fieldEnName"
                :column="item"
                :dict="dict"
              />
            </el-table>
          </template>
        </el-tab-pane>
      </el-tabs>
    </div>
    <div v-else class="detail-empty">请选择一条结果记录查看详情。</div>
  </el-dialog>
</template>

<script>
import { dict } from "@/utils/constants";
import TableColumnItem from "./TableColumnItem.vue";
import {
  attachmentTableColumns,
  detailTabs,
  detailBasicFields,
  historyTableColumns,
  projectResultColumns,
} from "./constants";
import {
  getPhysicsInspectionResultFileListApi,
  getPhysicsInspectionResultHistoryListApi,
} from "@/api/inspectWorkSetting/fnalProductInspection/physics/inspectionQueryResult";
import { callWithErrorMsg } from "@/utils";

function cloneRow(row) {
  return row ? JSON.parse(JSON.stringify(row)) : null;
}

function resolveFileName(filePath) {
  const text = String(filePath || "");
  if (!text) return "-";
  const parts = text.split("/");
  return parts[parts.length - 1] || text;
}

function resolveFileType(filePath) {
  const text = String(filePath || "");
  const match = text.match(/\.([a-z0-9]+)$/i);
  return match ? match[1].toUpperCase() : "FILE";
}

export default {
  name: "ResultDetailDialog",
  components: {
    TableColumnItem,
  },
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "结果详情",
    },
    row: {
      type: Object,
      default: () => null,
    },
    rollType: {
      type: [String, Number],
      default: "",
    },
  },
  data() {
    return {
      activeTab: "basic",
      projectLoading: false,
      historyRows: [],
      attachmentPaths: [],
      historyLoading: false,
      fileLoading: false,
      historyLoaded: false,
      fileLoaded: false,
      requestToken: 0,
    };
  },
  computed: {
    dict: () => dict,
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(value) {
        this.$emit("update:visible", value);
      },
    },
    rowData() {
      return cloneRow(this.row);
    },
    projectRows() {
      return Array.isArray(this.rowData?.projectList) ? this.rowData.projectList : [];
    },
    attachmentRows() {
      return this.attachmentPaths.map((item, index) => ({
        id: index + 1,
        fileName: resolveFileName(item),
        filePath: item,
        fileType: resolveFileType(item),
      }));
    },
    detailBasicFields: () => detailBasicFields,
    projectResultColumns: () => projectResultColumns,
    historyTableColumns: () => historyTableColumns,
    attachmentTableColumns: () => attachmentTableColumns,
    detailTabs: () => detailTabs,
  },
  watch: {
    visible: {
      immediate: true,
      handler(value) {
        if (value) {
          this.resetState();
          this.loadCurrentTabData();
        }
      },
    },
    row: {
      deep: true,
      handler() {
        if (!this.visible) return;
        this.resetState();
        this.loadCurrentTabData();
      },
    },
    activeTab() {
      this.loadCurrentTabData();
    },
  },
  methods: {
    resetState() {
      this.requestToken += 1;
      this.activeTab = "basic";
      this.historyRows = [];
      this.attachmentPaths = [];
      this.historyLoaded = false;
      this.fileLoaded = false;
      this.historyLoading = false;
      this.fileLoading = false;
    },
    loadCurrentTabData() {
      if (!this.rowData?.id) return;
      if (this.activeTab === "history") {
        this.loadHistory();
      }
      if (this.activeTab === "files") {
        this.loadFiles();
      }
    },
    formatFieldValue(field, value) {
      const nextValue = value === null || value === undefined || value === "" ? "-" : value;
      if (field.options) {
        return this.dict.getLabel(field.options, String(nextValue));
      }
      return nextValue;
    },
    async loadHistory() {
      if (!this.rowData?.id || this.historyLoaded || this.historyLoading) return;
      const token = this.requestToken;
      this.historyLoading = true;
      try {
        await callWithErrorMsg(
          getPhysicsInspectionResultHistoryListApi,
          this.rowData?.rollType || this.rollType,
          this.rowData.id,
          (data) => {
            if (token !== this.requestToken) return;
            this.historyRows = Array.isArray(data) ? data : [];
            this.historyLoaded = true;
          },
        );
      } finally {
        if (token === this.requestToken) {
          this.historyLoading = false;
        }
      }
    },
    async loadFiles() {
      if (!this.rowData?.id || this.fileLoaded || this.fileLoading) return;
      const token = this.requestToken;
      this.fileLoading = true;
      try {
        await callWithErrorMsg(
          getPhysicsInspectionResultFileListApi,
          this.rowData?.rollType || this.rollType,
          this.rowData.id,
          (data) => {
            if (token !== this.requestToken) return;
            this.attachmentPaths = Array.isArray(data) ? data : [];
            this.fileLoaded = true;
          },
        );
      } finally {
        if (token === this.requestToken) {
          this.fileLoading = false;
        }
      }
    },
    handleClosed() {
      this.$emit("closed");
    },
  },
};
</script>

<style lang="scss" scoped>
.detail-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.basic-descriptions {
  width: 100%;
}

.detail-tabs {
  width: 100%;
}

.detail-empty {
  padding: 36px 0 12px;
  text-align: center;
  color: #909399;
  font-size: 14px;
}

.result-detail-dialog::v-deep .el-dialog__body {
  padding-top: 12px;
}

.result-detail-dialog::v-deep .el-tabs__nav-wrap::after {
  height: 1px;
}
</style>
