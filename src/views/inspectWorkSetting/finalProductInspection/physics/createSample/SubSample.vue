<template>
  <div>
    <imc-section-header title="试验信息">
      <el-button plain size="small" @click="handlerRetention">留样</el-button>
      <el-button type="primary" size="small" @click="handlePrint">打印样品标签</el-button>
      <el-button plain size="small" @click="handleBatchCompleted">制样完成</el-button>
    </imc-section-header>

    <div v-loading="tableLoading" class="sub-table-loading">
      <vxe-table
        ref="tableRef"
        border
        keep-source
        :checkbox-config="{ checkField: 'isChecked' }"
        :data="tableData"
        @checkbox-change="checkBoxChange"
        @checkbox-all="handleSelectAll"
      >
        <vxe-column type="checkbox" width="60"></vxe-column>
        <vxe-column type="seq" width="60" title="序号"></vxe-column>

        <template v-for="item in TableColumn">
          <vxe-column
            v-if="!item.children || !item.children.length"
            :key="item.fieldEnName"
            :field="item.fieldEnName"
            :title="item.fieldName"
            :min-width="item.columnWidth"
          >
            <template #default="{ row }">
              <span v-if="item.options">{{ dict.getLabel(item.options, row[item.fieldEnName]) }}</span>
              <span v-else>{{ row[item.fieldEnName] }}</span>
            </template>
          </vxe-column>

          <vxe-column
            v-else
            :key="item.fieldEnName"
            :title="item.fieldName"
            :min-width="item.columnWidth"
          >
            <template v-for="child in item.children">
              <vxe-column
                :key="child.fieldEnName"
                :field="child.fieldEnName"
                :title="child.fieldName"
                :min-width="child.columnWidth"
              >
                <template #default="{ row }">
                  <span v-if="child.options">{{ dict.getLabel(child.options, row[child.fieldEnName]) }}</span>
                  <span v-else>{{ row[child.fieldEnName] }}</span>
                </template>
              </vxe-column>
            </template>
          </vxe-column>
        </template>

        <vxe-column title="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="text" @click="handleCompleted(row)">完成</el-button>
          </template>
        </vxe-column>
      </vxe-table>
    </div>

    <PrintDialog
      :visible.sync="printFormVisible"
      title="补打印一次加密标签"
      :barcodes="printData"
      @print-confirm="handleUpdatePrintFlag"
      @cancel="handleCancel"
    />

    <RetentionDialog
      v-if="retentFormVisible"
      :visible.sync="retentFormVisible"
      title="留样"
      :data="selectionList"
      @cancel="handleCancel"
      @success="handleRefresh"
    />

    <BatchReceive
      :visible.sync="receiveFormVisible"
      :title="receiveTitle"
      :data="receiveData"
      :confirm-action="confirmBatchComplete"
      success-message="小样制样完成"
      @success="handleRefresh"
    />
  </div>
</template>

<script>
import { SubTableColumn } from "./data";
import {
  getCreateSampleSubTableApi,
  batchCreateSampleSmallApi,
  updateSmallPrintFlagApi,
} from "@/api/inspectWorkSetting/finalProductInspectionSamples";
import { callWithErrorMsg } from "@/utils";
import PrintDialog from "@/components/print/PrintDialog.vue";
import RetentionDialog from "./RetentionDialog.vue";
import BatchReceive from "./BatchReceive.vue";
import { TagPrintFlagEnum } from "@/constants/finalProductInspection";
import { dict } from "@/utils/constants";

export default {
  name: "SubSample",
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    PrintDialog,
    RetentionDialog,
    BatchReceive,
  },
  data() {
    return {
      retentFormVisible: false,
      printData: [],
      printFormVisible: false,
      receiveFormVisible: false,
      receiveTitle: "",
      receiveData: [],
      TableColumn: SubTableColumn,
      tableData: [],
      tableLoading: false,
      selectionList: [],
    };
  },
  watch: {
    data: {
      handler() {
        this.initTableData();
      },
      deep: true,
    },
  },
  computed: {
    dict: () => dict,
  },
  methods: {
    initTableData() {
      if (!this.data.id) return Promise.resolve();
      this.tableLoading = true;
      return callWithErrorMsg(getCreateSampleSubTableApi, this.data.id, (data) => {
        this.tableData = data;
      }).finally(() => {
        this.tableLoading = false;
      });
    },
    handlePrint() {
      if (this.selectionList.length) {
        this.printData = this.selectionList.map((el) => ({
          code: el.specimenCode || el.samplePreparationCode || el.id,
          material: el.testCategory || el.testType || "未知试样",
          date: el.testTemperature || this.data.samplingTime || "",
        }));
        this.printFormVisible = true;
      } else {
        this.$message.warning("请选择数据");
      }
    },
    handleUpdatePrintFlag() {
      callWithErrorMsg(
        updateSmallPrintFlagApi,
        this.selectionList.map((el) => el.id),
        () => {
          this.$message.success("更新小样打印状态成功");
          this.printFormVisible = false;
          this.handleRefresh();
        },
      );
    },
    handleCancel() {},
    confirmBatchComplete(rows) {
      return Promise.all(
        rows.map(
          (row) =>
            new Promise((resolve) => {
              callWithErrorMsg(
                batchCreateSampleSmallApi,
                {
                  id: row.id,
                  tagPrintFlag: row.tagPrintFlag,
                  remark: row.returnReason,
                },
                () => resolve(),
              );
            }),
        ),
      );
    },
    handleCompleted(row) {
      if (row.tagPrintFlag === TagPrintFlagEnum.NO) {
        this.$message.warning("请先打印标签");
        return;
      }
      this.receiveTitle = "制样完成";
      this.receiveData = [row];
      this.receiveFormVisible = true;
    },
    handleBatchCompleted() {
      if (!this.selectionList.length) {
        this.$message.warning("请选择数据");
        return;
      }
      const pendingRows = this.selectionList.filter((row) => row.tagPrintFlag === TagPrintFlagEnum.NO);
      if (pendingRows.length) {
        this.$message.warning("请先打印选中数据的标签");
        return;
      }
      this.receiveTitle = "批量制样完成";
      this.receiveData = this.selectionList;
      this.receiveFormVisible = true;
    },
    checkBoxChange({ records }) {
      this.selectionList = records;
    },
    handleSelectAll({ records }) {
      this.selectionList = records;
    },
    handlerRetention() {
      if (this.selectionList.length) {
        this.retentFormVisible = true;
      } else {
        this.$message.warning("请选择数据");
      }
    },
    handleRefresh() {
      this.initTableData();
      this.$emit("on-refresh");
    },
  },
  mounted() {
    this.initTableData();
  },
};
</script>

<style scoped>
.sub-table-loading {
  min-height: 120px;
}
</style>
