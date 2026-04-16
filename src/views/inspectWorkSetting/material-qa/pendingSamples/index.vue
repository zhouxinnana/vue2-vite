<template>
  <div ref="parentBoxRef">
    <imc-main-container>
      <el-radio-group
        v-model="inspectionType1"
        class="sample-type"
        @change="handleChangeBigRadio"
      >
        <el-radio
          :label="item.value"
          v-for="item in InspectionTypeEnum.options"
          :key="item.label"
        >
          {{ item.label }}
        </el-radio>
      </el-radio-group>

      <div>
        <el-radio-group
          v-if="inspectionType1 == InspectionTypeEnum.RAW_FUEL_AUXILIARY"
          v-model="inspectionType"
          class="sample-type"
          @change="handleChangeRadio"
        >
          <el-radio
            :label="item.value"
            v-for="item in InspectionTypeCopyEnum.options"
            :key="item.label"
          >
            {{ item.label }}
          </el-radio>
        </el-radio-group>
      </div>

      <!-- 通用查询条件 -->
      <customSearchForm
        v-model="query"
        :columns="formData"
        @search="handleSearch"
        @reset="handleReset"
      ></customSearchForm>

      <div class="tool-warp">
        <div class="table-header-button">
          <el-button type="primary" size="small" @click="handleScanReceive"
            >扫码接样</el-button
          >
          <el-button
            plain
            size="small"
            @click="handleBatchReceive"
            :disabled="!selectedRows.length"
            >批量接样</el-button
          >
          <el-button
            plain
            size="small"
            :disabled="!selectedRows.length"
            @click="handleReprintLabel"
            >补打标签</el-button
          >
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
      >
        <template v-for="(item, index) in TableColumn">
          <el-table-column
            v-if="!item.isHide"
            :key="index"
            v-bind="item"
            :label="item.fieldName"
            :prop="item.fieldEnName"
            :min-width="item.columnwidth"
            :sortable="item.isSort"
            :fixed="
              item.fixColumn == 'unFixed'
                ? null
                : item.fixColumn == 'leftFixed'
                ? 'left'
                : 'right'
            "
          >
            <template slot-scope="{ row }">
              <span v-if="item.options">
                {{ dict.getLabel(item.options, row[item.fieldEnName]) }}
              </span>
              <span v-else>{{ row[item.fieldEnName] }}</span>
            </template>
          </el-table-column>
        </template>
        <el-table-column fixed="right" label="操作" width="150" align="center">
          <template #default="{ row }">
            <imc-button type="text" @click="handleReceive(row)"
              >接样</imc-button
            >
          </template>
        </el-table-column>
      </imc-table>

      <!-- 分页 -->
      <imc-pagination :page-sizes="[15, 20, 50, 100]" />
    </imc-main-container>

    <!-- 添加弹出层 -->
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
    <BatchReturn
      :visible.sync="returnFormVisible"
      :title="returnTitle"
      :data="returnData"
    />
    <ScanConfirm
      :visible.sync="scanFormVisible"
      title="扫码接样"
      v-if="scanFormVisible"
      :scanConfirmMethod="scanConfirmMethod"
    />
    <PrintDialog
      :visible.sync="printFormVisible"
      title="补打印—次加密标签"
      :barcodes="printData"
      @print="handlePrint"
      @cancel="handleCancel"
    />
  </div>
</template>

<script>
import { BaseFormController, BasePager, PagerInitData } from "@/mixins";
import { callWithErrorMsg, makePagerQuery } from "@/utils";
import { formData, TableColumn } from "./data";
import {
  getTableDataApi,
  batchReceiveSamplesApi,
} from "@/api/inspectWorkSetting/pendingSamples";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import { getConfig } from "@/api/index";
import BatchReturn from "./BatchReturn.vue";
import BatchReceive from "./BatchReceive.vue";
import PrintDialog from "@/components/print/PrintDialog.vue";
import ScanConfirm from "@/components/scan/ScanConfirm.vue";
import {
  InspectionTypeEnum,
  InspectionTypeCopyEnum,
  UrgentFlagEnum,
  dict,
} from "@/utils/constants";

export default {
  name: "pendingSamples",
  mixins: [BasePager, BaseFormController, PagerInitData],
  components: {
    customSearchForm,
    BatchReturn,
    BatchReceive,
    PrintDialog,
    ScanConfirm,
  },
  data() {
    return {
      receiveTitle: "",
      receiveData: [],
      receiveFormVisible: false,
      returnTitle: "",
      returnData: [],
      returnFormVisible: false,
      printFormVisible: false,
      printData: [],
      scanFormVisible: false,
      TableColumn: [],
      formData: [],
      defTableColumn: TableColumn,
      defFormData: formData,
      tableLoading: false,
      query: {},
      tableData: [],
      selectionList: [],
      inspectionType1: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
      inspectionType: InspectionTypeCopyEnum.BULK_MATERIAL,
    };
  },
  computed: {
    InspectionTypeEnum: () => InspectionTypeEnum,
    InspectionTypeCopyEnum: () => InspectionTypeCopyEnum,
    UrgentFlagEnum: () => UrgentFlagEnum,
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
              this.TableColumn = this.defaultColumn;
              this.formData = this.defaultData;
            }
            resolve(res);
          })
          .catch(() => {
            reject("获取信息失败");
            this.TableColumn = this.defaultColumn;
            this.formData = this.defaultData;
          });
      });
    },
    // 获取表格数据
    async getTableData() {
      this.tableLoading = true;
      callWithErrorMsg(
        getTableDataApi,
        makePagerQuery(this, {
          ...this.query,
          inspectionType: this.inspectionType,
          supervisionOfficeSampleReceiptTimeStart:
            this.query.supervisionOfficeSampleReceiptTime?.[0],
          supervisionOfficeSampleReceiptTimeEnd:
            this.query.supervisionOfficeSampleReceiptTime?.[1],
          samplingCompletionTimeStart: this.query.samplingCompletionTime?.[0],
          samplingCompletionTimeEnd: this.query.samplingCompletionTime?.[1],
        }),
        (data) => {
          this.tableData = data.list;
          this.total = data.count;
        },
      ).finally(() => (this.tableLoading = false));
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
    handleScanReceive() {
      this.scanFormVisible = true;
    },
    handleReceive(row) {
      this.receiveTitle = "接样";
      this.receiveData = [row];
      this.receiveFormVisible = true;
    },
    handleReturn(row) {
      this.returnTitle = "退回";
      this.returnData = [row];
      this.returnFormVisible = true;
    },
    handleBatchReceive() {
      if (this.selectedRows.length) {
        this.receiveTitle = "批量接样";
        this.receiveData = this.selectedRows;
        this.receiveFormVisible = true;
      } else {
        this.$message.warning("请勾选数据");
      }
    },
    handleBatchReturn() {
      if (this.selectedRows.length) {
        this.returnTitle = "批量退回";
        this.returnData = this.selectedRows;
        this.returnFormVisible = true;
      } else {
        this.$message.warning("请勾选数据");
      }
    },
    handleReprintLabel() {
      if (this.selectedRows.length) {
        this.printData = this.selectedRows.map((el) => {
          return {
            code: el.primaryEncryptionCode,
            material: el.qualityMaterialName,
            date: el.primaryEncryptionTime,
          };
        });
        this.printFormVisible = true;
      } else {
        this.$message.warning("请勾选数据");
      }
    },
    handlePrint() {
      this.$message.success("打印操作已触发");
    },
    handleCancel() {
      this.$message.info("打印操作已取消");
    },
    async scanConfirmMethod(data) {
      const { sampleCode } = data;
      callWithErrorMsg(
        batchReceiveSamplesApi,
        {
          samples: [sampleCode],
          operator: this.userName,
        },
        () => {
          this.$message.success("接样成功");
          this.$parent.handleReset();
          this.handleClose();
        },
      );
    },
  },
  mounted() {
    this.TableColumn = this.defTableColumn;
    this.formData = this.defFormData;
    console.log("this :>> ", this);
  },
};
</script>

<style lang="scss">
.el-message-box {
  border: none;
}

.el-message-box__header {
  background-color: #697dff;
}

.el-message-box__title {
  color: #fff;
}

.el-icon-close:before {
  // color: #fff;
  font-size: 18px;
}

.el-message-box__headerbtn .el-message-box__close {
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
