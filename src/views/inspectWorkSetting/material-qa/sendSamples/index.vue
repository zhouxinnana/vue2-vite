<template>
  <div ref="parentBoxRef">
    <imc-main-container>
      <el-radio-group
        v-model="inspectionType1"
        class="sample-type"
        @change="handleChangeBigRadio"
      >
        <el-radio
          v-for="item in InspectionTypeEnum.options"
          :key="item.label"
          :label="item.value"
        >
          {{ item.label }}
        </el-radio>
      </el-radio-group>

      <div>
        <el-radio-group
          v-model="inspectionType"
          class="sample-type"
          @change="handleChangeRadio"
          v-if="inspectionType1 === InspectionTypeEnum.RAW_FUEL_AUXILIARY"
        >
          <el-radio
            v-for="item in InspectionTypeCopyEnum.options"
            :key="item.label"
            :label="item.value"
          >
            {{ item.label }}
          </el-radio>
        </el-radio-group>
      </div>

      <customSearchForm
        v-model="query"
        :columns="formData"
        @search="handleSearch"
        @reset="handleReset"
      />

      <div class="tool-wrapp">
        <div class="table-header-button">
          <el-button
            type="primary"
            size="small"
            @click="handleBatchReturn"
            :disabled="!selectionList.length"
          >
            批量退回
          </el-button>
          <el-button
            plain
            size="small"
            @click="handleDoneReceive"
            :disabled="!selectionList.length"
          >
            制样完成
          </el-button>
          <el-button
            plain
            size="small"
            @click="handleReprintLabel"
            :disabled="!selectionList.length"
          >
            打印全部样品标签
          </el-button>
        </div>
        <div class="tool" ref="toolRef"></div>
      </div>

      <imc-table
        :data="tableData"
        border
        useSelection
        useIndex
        height="auto"
        :tableLoading="tableLoading"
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
            :minWidth="item.columnwidth"
            :sortable="item.isSort"
            :fixed="
              item.fixColumn === 'unFixed'
                ? null
                : item.fixColumn === 'leftFixed'
                ? 'left'
                : 'right'
            "
          >
            <template #default="{ row }">
              <span v-if="item.options">
                {{ dict.getLabel(item.options, row[item.fieldEnName]) }}
              </span>
              <span v-else>{{ row[item.fieldEnName] }}</span>
            </template>
          </el-table-column>
        </template>

        <el-table-column fixed="right" label="操作" width="150" align="center">
          <template #default="{ row }">
            <imc-button type="text" @click.stop="handleReceive(row)">
              完成
            </imc-button>
          </template>
        </el-table-column>
      </imc-table>

      <imc-pagination :page-sizes="[15, 20, 50, 100]" />

      <SubSample
        :data="currentRow"
        v-if="currentRow"
        @on-refresh="getTableData"
      />
    </imc-main-container>

    <BatchReceive
      :visible.sync="receiveFormVisible"
      :title="receiveTitle"
      :data="receiveData"
    />

    <BatchReturn
      :visible.sync="returnFormVisible"
      :title="returnTitle"
      :data="returnData"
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
import {
  getCreateSampleListApi,
  updatePrintFlagApi,
} from "@/api/inspectWorkSetting/createSamples";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import { getConfig } from "@/api";
import BatchReturn from "./BatchReturn.vue";
import BatchReceive from "./BatchReceive.vue";
import SubSample from "./SubSample.vue";
import PrintDialog from "@/components/print/PrintDialog.vue";

// 假设这些枚举与字典已在全局或局部引入
import {
  InspectionTypeEnum,
  InspectionTypeCopyEnum,
  dict,
} from "@/utils/constants";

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
      formVisible: false,
      TableColumn: [],
      formData: [],
      defTableColumn: TableColumn,
      defFormData: formData,
      tableLoading: false,
      query: {},
      tableData: [],
      selectionList: [],
      inspectionType: "BULK_MATERIAL",
      inspectionType1: "RAW_FUEL_AUXILIARY",
      currentRow: "",
    };
  },
  computed: {
    InspectionTypeEnum: () => InspectionTypeEnum,
    InspectionTypeCopyEnum: () => InspectionTypeCopyEnum,
    dict: () => dict,
  },
  methods: {
    // 获取配置信息
    getConfigInfo() {
      return new Promise((resolve, reject) => {
        getConfig({ businessCode: "pendingSamples" })
          .then((res) => {
            if (res.data.data?.properties) {
              console.log("---", JSON.parse(res.data.data.properties));
              this.TableColumn = JSON.parse(
                res.data.data.properties,
              ).tableConfigList;
              this.formData = JSON.parse(
                res.data.data.properties,
              ).queryConfigList;
            } else {
              this.TableColumn = this.defTableColumn;
              this.formData = this.defFormData;
            }
            resolve(res);
          })
          .catch(() => {
            reject("获取信息失败");
            this.TableColumn = this.defTableColumn;
            this.formData = this.defFormData;
          });
      });
    },
    initConfig() {
      this.getConfigInfo().then(() => {
        // 配置加载后的回调，如有需要可在此处调用其他方法
      });
    },
    // 获取表格数据
    getTableData() {
      this.tableLoading = true;
      callWithErrorMsg(
        getCreateSampleListApi,
        makePagerQuery(this, {
          ...this.query,
          inspectionType: this.inspectionType,
          supervisionOfficeSampleReceiptTimeStart:
            this.query.supervisionOfficeSampleReceiptTime?.[0],
          supervisionOfficeSampleReceiptTimeEnd:
            this.query.supervisionOfficeSampleReceiptTime?.[1],
          samplingCompletionTimeStart: this.query.samplingCompletionTime?.[0],
          samplingCompletionTimeEnd: this.query.samplingCompletionTime?.[1],
          firstEncryptedTimeStart: this.query.firstEncryptedTime?.[0],
          firstEncryptedTimeEnd: this.query.firstEncryptedTime?.[1],
        }),
        (data) => {
          this.tableData = data.list;
          this.total = data.count;
          this.currentRow = "";
        },
      ).finally(() => (this.tableLoading = false));
    },
    // 搜索
    handleSearch() {
      this.getTableData();
    },
    // 重置
    handleReset() {
      this.query = {};
      this.handleSearch();
    },
    handleChangeRadio() {
      this.getTableData();
    },
    handleChangeBigRadio(e) {
      if (e === InspectionTypeEnum.RAW_FUEL_AUXILIARY) {
        this.inspectionType = InspectionTypeCopyEnum.BULK_MATERIAL;
      } else {
        this.inspectionType = e;
      }
      this.getTableData();
    },
    handleSelectionChange(e) {
      this.selectionList = e;
    },
    handleRowClick(e) {
      this.currentRow = e;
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
        this.$message.warning("请勾选数据");
      }
    },
    handleBatchReturn() {
      if (this.selectionList.length) {
        this.returnTitle = "批量退回";
        this.returnData = this.selectionList;
        this.returnFormVisible = true;
      } else {
        this.$message.warning("请勾选数据");
      }
    },
    handleReprintLabel() {
      if (this.selectionList.length) {
        this.printData = this.selectionList.map((el) => ({
          code: el.primaryEncryptionCode,
          material: el.qualityMaterialName,
          date: el.primaryEncryptionTime,
        }));
        this.printFormVisible = true;
      } else {
        this.$message.warning("请勾选数据");
      }
    },
    handlePrint() {
      this.$message.success("打印操作已触发");
      callWithErrorMsg(
        updatePrintFlagApi,
        this.selectionList.map((el) => el.id),
        () => {
          this.$message.success("大样打印标签成功");
          this.printFormVisible = false;
          this.getTableData();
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
    this.getTableData();
    // this.initConfig();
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
  padding: 0px 10px;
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
</style>
