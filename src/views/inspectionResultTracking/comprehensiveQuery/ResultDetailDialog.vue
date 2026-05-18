<template>
  <el-dialog
    class="result-detail-dialog"
    :visible.sync="dialogVisible"
    :title="title"
    width="900px"
    top="5vh"
    append-to-body
    :close-on-click-modal="false"
    destroy-on-close
    @closed="handleClosed"
  >
    <div v-if="rowData" class="detail-body">
      <el-tabs v-model="activeTab" class="detail-tabs">
        <el-tab-pane label="基本信息" name="basic">
          <el-descriptions :column="2" border class="basic-descriptions">
            <el-descriptions-item label="委托编码">{{ rowData.entrustCode || '-' }}</el-descriptions-item>
            <el-descriptions-item label="批次号">{{ rowData.batchNo || '-' }}</el-descriptions-item>
            <el-descriptions-item label="委托类型">{{ rowData.entrustType || '-' }}</el-descriptions-item>
            <el-descriptions-item label="物料所属">{{ rowData.materialOwner || '-' }}</el-descriptions-item>
            <el-descriptions-item label="物料名称">{{ rowData.materialName || '-' }}</el-descriptions-item>
            <el-descriptions-item label="委托来源">{{ rowData.entrustSource || '-' }}</el-descriptions-item>
            <template v-if="isMiddleProduct">
              <el-descriptions-item label="炉/铁次号">{{ rowData.heatNumber || '-' }}</el-descriptions-item>
              <el-descriptions-item label="炉机线">{{ rowData.furnaceLine || '-' }}</el-descriptions-item>
              <el-descriptions-item label="子工序">{{ rowData.subProcess || '-' }}</el-descriptions-item>
              <el-descriptions-item label="产线">{{ rowData.productionLine || '-' }}</el-descriptions-item>
              <el-descriptions-item label="取样类型">{{ rowData.sampleType || '-' }}</el-descriptions-item>
            </template>
            <el-descriptions-item label="检验结果">{{ rowData.inspectResult || '-' }}</el-descriptions-item>
            <el-descriptions-item label="检验班组">{{ rowData.inspectTeam || '-' }}</el-descriptions-item>
            <el-descriptions-item label="检验人">{{ rowData.inspector || '-' }}</el-descriptions-item>
            <el-descriptions-item label="检验时间">{{ rowData.inspectTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="是否发起复检">{{ rowData.recheckFlag === 'YES' ? '是' : '否' }}</el-descriptions-item>
            <el-descriptions-item label="备注" :span="2">{{ rowData.remark || '-' }}</el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>

        <el-tab-pane label="成分明细" name="component">
          <el-table
            v-loading="componentLoading"
            :data="componentRows"
            border
            size="small"
            height="300"
            empty-text="暂无成分明细"
          >
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="itemName" label="检验项目" align="center" />
            <el-table-column prop="value" label="检验值" align="center" />
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="历史记录" name="history">
          <el-table
            v-loading="historyLoading"
            :data="historyRows"
            border
            size="small"
            height="300"
            empty-text="暂无历史记录"
          >
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="operateTime" label="操作时间" align="center" />
            <el-table-column prop="operator" label="操作人" align="center" />
            <el-table-column prop="result" label="检验结果" align="center" />
            <el-table-column prop="remark" label="备注" align="center" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
    <div v-else class="detail-empty">请选择一条记录查看详情。</div>
  </el-dialog>
</template>

<script>
import { MaterialTypeEnum } from "@/constants/comprehensiveQuery";
import { callWithErrorMsg } from "@/utils";
import { detailApi } from "@/api/inspectionResultTracking/comprehensiveQuery";

function cloneRow(row) {
  return row ? JSON.parse(JSON.stringify(row)) : null;
}

export default {
  name: "ResultDetailDialog",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "详情",
    },
    row: {
      type: Object,
      default: () => null,
    },
  },
  data() {
    return {
      activeTab: "basic",
      componentLoading: false,
      componentRows: [],
      historyLoading: false,
      historyRows: [],
      requestToken: 0,
    };
  },
  computed: {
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
    isMiddleProduct() {
      const type = this.rowData?.materialType;
      return (
        type === MaterialTypeEnum.MIDDLE_PRODUCT ||
        type === MaterialTypeEnum.BY_PRODUCT ||
        type === MaterialTypeEnum.AUXILIARY_MATERIAL
      );
    },
  },
  watch: {
    visible: {
      immediate: true,
      handler(value) {
        if (value) {
          this.resetState();
          this.loadDetailData();
        }
      },
    },
    row: {
      deep: true,
      handler() {
        if (!this.visible) return;
        this.resetState();
        this.loadDetailData();
      },
    },
  },
  methods: {
    resetState() {
      this.requestToken += 1;
      this.activeTab = "basic";
      this.componentRows = [];
      this.historyRows = [];
      this.componentLoading = false;
      this.historyLoading = false;
    },
    async loadDetailData() {
      if (!this.rowData?.id) return;
      const token = this.requestToken;
      this.componentLoading = true;
      this.historyLoading = true;

      try {
        await callWithErrorMsg(detailApi, this.rowData.id, (data) => {
          if (token !== this.requestToken) return;
          if (data) {
            this.componentRows = Array.isArray(data.componentList) ? data.componentList : [];
            this.historyRows = Array.isArray(data.historyList) ? data.historyList : [];
          }
        });
      } finally {
        if (token === this.requestToken) {
          this.componentLoading = false;
          this.historyLoading = false;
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