<template>
  <div ref="parentBoxRef">
    <imc-main-container>
      <el-tabs v-model="rollingType" class="rolling-tabs" @tab-click="handleRollingTypeChange">
        <el-tab-pane
          v-for="item in RollingTypeEnum.options"
          :key="item.value"
          :label="item.label"
          :name="item.value"
        />
      </el-tabs>

      <el-radio-group v-model="inspectionType1" class="sample-type" @change="handleChangeBigRadio">
        <el-radio v-for="item in InspectionTypeEnum.options" :key="item.label" :label="item.value">
          {{ item.label }}
        </el-radio>
      </el-radio-group>

      <customSearchForm v-model="query" :columns="formData" @search="handleSearch" @reset="handleReset" />

      <div class="tool-wrapp">
        <div class="table-header-button">
          <el-button type="primary" size="small" :disabled="!selectionList.length" @click="handleBatchReturn">
            批量退回
          </el-button>
          <el-button plain size="small" :disabled="!selectionList.length" @click="handleReprintLabel">
            打印样品标签
          </el-button>
          <el-button plain size="small" :disabled="!selectionList.length" @click="handleDoneReceive">
            制样完成
          </el-button>
        </div>
        <div ref="toolRef" class="tool"></div>
      </div>

      <imc-table
        :data="tableData"
        border
        useSelection
        useIndex
        height="auto"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <template v-for="(item, index) in TableColumn">
          <el-table-column
            v-if="!item.isHide"
            :key="index"
            v-bind="item"
            :label="item.fieldName"
            :prop="item.fieldEnName"
            :minWidth="item.columnWidth"
            :sortable="item.issort"
            :fixed="item.fixColumn === 'unFixed' ? null : item.fixColumn === 'leftFixed' ? 'left' : 'right'"
          >
            <template #default="{ row }">
              <span v-if="item.options">{{ dict.getLabel(item.options, row[item.fieldEnName]) }}</span>
              <span v-else>{{ row[item.fieldEnName] }}</span>
            </template>
          </el-table-column>
        </template>

        <el-table-column fixed="right" label="操作" width="150" align="center">
          <template #default="{ row }">
            <imc-button type="text" @click.stop="handleReceive(row)">完成</imc-button>
            <imc-button type="text" @click.stop="handleReturn(row)">退回</imc-button>
          </template>
        </el-table-column>
      </imc-table>

      <div class="table-footer">
        <div class="pagination-wrapper">
          <imc-pagination :page-sizes="[15, 20, 50, 100]" />
        </div>

        <div v-if="currentRow" class="sub-table-wrapper">
          <SubSample :data="currentRow" @on-refresh="updateTable" />
        </div>
      </div>
    </imc-main-container>

    <BatchReceive
      :visible.sync="receiveFormVisible"
      :title="receiveTitle"
      :data="receiveData"
      success-message="大样制样完成"
      @success="updateTable"
    />
    <BatchReturn
      :visible.sync="returnFormVisible"
      :title="returnTitle"
      :data="returnData"
      success-message="退回成功"
      @success="updateTable"
    />

    <PrintDialog
      :visible.sync="printFormVisible"
      title="补打印一次加密标签"
      :barcodes="printData"
      @print-confirm="handlePrint"
      @cancel="handleCancel"
    />
  </div>
</template>

<script>
import { BaseFormController, BasePager } from "@/mixins";
import { callWithErrorMsg, makePagerQuery } from "@/utils";
import { formData, TableColumn } from "./data";
import { getCreateSampleListApi, updatePrintFlagApi } from "@/api/inspectWorkSetting/finalProductInspectionSamples";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import BatchReturn from "./BatchReturn.vue";
import BatchReceive from "./BatchReceive.vue";
import SubSample from "./SubSample.vue";
import PrintDialog from "@/components/print/PrintDialog.vue";
import { InspectionTypeEnum, RollingTypeEnum } from "@/constants/finalProductInspection";
import { dict } from "@/utils/constants";

export default {
  name: "createSample",
  mixins: [BasePager, BaseFormController],
  components: {
    customSearchForm,
    BatchReturn,
    BatchReceive,
    SubSample,
    PrintDialog,
  },
  data() {
    return {
      printData: [],
      printFormVisible: false,
      receiveTitle: "",
      receiveData: "",
      receiveFormVisible: false,
      returnTitle: "",
      returnData: "",
      returnFormVisible: false,
      TableColumn: [],
      formData: [],
      defTableColumn: TableColumn,
      defFormData: formData,
      tableLoading: false,
      query: {},
      tableData: [],
      selectionList: [],
      rollingType: RollingTypeEnum.HOT_ROLLING,
      inspectionType1: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
      currentRow: "",
    };
  },
  computed: {
    InspectionTypeEnum: () => InspectionTypeEnum,
    RollingTypeEnum: () => RollingTypeEnum,
    dict: () => dict,
  },
  methods: {
    getTableData() {
      return callWithErrorMsg(
        getCreateSampleListApi,
        makePagerQuery(this, {
          ...this.query,
          rollingType: this.rollingType,
          inspectionType: this.inspectionType1,
        }),
        (data) => {
          this.tableData = data.list;
          this.total = data.count;
          this.currentRow = "";
        },
      );
    },
    handleSearch() {
      this.updateTable();
    },
    handleReset() {
      this.query = {};
      this.updateTable();
    },
    handleRollingTypeChange() {
      this.updateTable();
    },
    handleChangeBigRadio() {
      this.updateTable();
    },
    handleSelectionChange(rows) {
      this.selectionList = rows;
    },
    handleRowClick(row) {
      this.currentRow = row;
    },
    handleReceive(row) {
      this.receiveTitle = "制样完成";
      this.receiveData = [row];
      this.receiveFormVisible = true;
    },
    handleReturn(row) {
      this.returnTitle = "退回";
      this.returnData = [row];
      this.returnFormVisible = true;
    },
    handleDoneReceive() {
      if (this.selectionList.length) {
        this.receiveTitle = "制样完成";
        this.receiveData = this.selectionList;
        this.receiveFormVisible = true;
      } else {
        this.$message.warning("请选择数据");
      }
    },
    handleBatchReturn() {
      if (this.selectionList.length) {
        this.returnTitle = "批量退回";
        this.returnData = this.selectionList;
        this.returnFormVisible = true;
      } else {
        this.$message.warning("请选择数据");
      }
    },
    handleReprintLabel() {
      if (this.selectionList.length) {
        this.printData = this.selectionList.map((el) => ({
          code: el.primaryEncryptionCode || el.entrustmentCode || el.id,
          material: el.steelGrade || el.qualityMaterialName || "未知牌号",
          date: el.primaryEncryptionTime || el.samplingTime,
        }));
        this.printFormVisible = true;
      } else {
        this.$message.warning("请选择数据");
      }
    },
    handlePrint() {
      this.$message.success("打印操作已触发");
      callWithErrorMsg(
        updatePrintFlagApi,
        this.selectionList.map((el) => el.id),
        () => {
          this.$message.success("样品标签打印状态更新成功");
          this.printFormVisible = false;
          this.updateTable();
        },
      );
    },
    handleCancel() {
      this.$message.info("打印操作已取消");
    },
  },
  mounted() {
    this.TableColumn = this.defTableColumn;
    this.formData = this.defFormData;
    this.updateTable();
  },
};
</script>

<style lang="scss">
.el-message-box {
  border: none;
}
.el-message-box_header {
  background-color: #697dff;
}
.el-message-box_title {
  color: #fff;
}
.el-icon-close:before {
  font-size: 18px;
}
.el-message-box_headerbtn .el-message-box_close {
  color: #fff;
}
.tool-wrapp {
  padding: 0 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.table-header-button {
  flex: 1;
}
.sample-type {
  margin-bottom: 20px;
}
.rolling-tabs {
  margin-bottom: 12px;
}
.table-footer {
  margin-top: 12px;
}
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
}
.sub-table-wrapper {
  margin-top: 16px;
}
</style>
