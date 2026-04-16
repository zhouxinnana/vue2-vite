<template>
  <div>
    <div class="title-wrapper">
      <span class="title">小样信息</span>
    </div>
    <div class="toolbar">
      <el-button type="primary" size="small" @click="handlePrint">打印样品标签</el-button>
      <el-button plain @click="handlerRetention">留样</el-button>
      <el-button plain @click="handleUpdateProject">项目修改</el-button>
    </div>

    <vxe-table
      border
      :checkbox-config="{ checkField: 'isChecked' }"
      keep-source
      :edit-config="editConfig"
      :data="tableData"
      ref="tableRef"
      @checkbox-change="checkBoxChange"
      @checkbox-all="handleSelectAll"
    >
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="60"></vxe-column>

      <template v-for="item in TableColumn">
        <template v-if="item.fieldEnName === 'remark'">
          <vxe-column
            field="remark"
            :title="item.fieldName"
            min-width="140"
            :edit-render="{ autofocus: '.el-input__inner' }"
            :key="item.fieldEnName"
          >
            <template #edit="{ row }">
              <el-input v-model="row.remark"></el-input>
            </template>
            <template #default="{ row }">
              <span>{{ row.remark }}</span>
            </template>
          </vxe-column>
        </template>
        <template v-else>
          <vxe-column
            :field="item.fieldEnName"
            :title="item.fieldName"
            :key="item.fieldEnName"
          >
            <template #default="{ row }">
              <span v-if="item.options">
                {{ dict.getLabel(item.options, row[item.fieldEnName]) }}
              </span>
              <span v-else>{{ row[item.fieldEnName] }}</span>
            </template>
          </vxe-column>
        </template>
      </template>

      <vxe-column title="操作" width="160" fixed="right">
        <template #default="{ row }">
          <el-button type="text" @click="handleCompleted(row)">完成</el-button>
        </template>
      </vxe-column>
    </vxe-table>

    <PrintDialog
      :visible.sync="printFormVisible"
      title="补打印一次加密标签"
      :barcodes="printData"
      @print-confirm="handleUpdatePrintFlag"
      @cancel="handleCancel"
    />

    <UpdateProject
      :visible.sync="projectFormVisible"
      title="修改项目"
      :data="data"
      @select-data="handleSelectproject"
      @cancel="handleCancel"
      v-if="projectFormVisible"
    />

    <RetentionDialog
      :visible.sync="retentFormVisible"
      title="留样"
      :data="selectionList"
      @cancel="handleCancel"
      v-if="retentFormVisible"
    />
  </div>
</template>

<script>
import { SubTableColumn } from "./data";
import {
  getCreateSampleSubTableApi,
  batchCreateSampleSmallApi,
  updateSmallPrintFlagApi,
} from "@/api/inspectWorkSetting/createSamples";
import { callWithErrorMsg, confirm } from "@/utils";
import PrintDialog from "@/components/print/PrintDialog.vue";
import UpdateProject from "./UpdateProject.vue";
import RetentionDialog from "./RetentionDialog.vue";
// 假设这些枚举已在全局或局部可用
import {
  SmallSamplePreparationStatusEnum,
  TagPrintFlagEnum,
  dict,
} from "@/utils/constants";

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
    UpdateProject,
    RetentionDialog,
  },
  data() {
    const editConfig = {
      mode: "row",
      trigger: "click",
    };
    return {
      retentFormVisible: false,
      printData: [],
      printFormVisible: false,
      projectFormVisible: false,
      TableColumn: SubTableColumn,
      tableLoading: false,
      tableData: [],
      selectionList: [],
      editConfig,
    };
  },
  watch: {
    data: {
      handler(val) {
        this.initTableData(val);
      },
      deep: true,
    },
  },
  computed: {
    SmallSamplePreparationStatusEnum: () => SmallSamplePreparationStatusEnum,
    dict: () => dict,
  },
  methods: {
    initTableData() {
      if (!this.data.id) return;
      callWithErrorMsg(getCreateSampleSubTableApi, this.data.id, (data) => {
        this.tableData = data;
        this.$message.success("查询小样成功");
      });
    },
    handlePrint() {
      if (this.selectionList.length) {
        this.printData = this.selectionList.map((el) => ({
          code: el.firstEncryptedCode,
          material: el.smallSampleName,
          date: el.firstEncryptedTime,
        }));
        this.printFormVisible = true;
      } else {
        this.$message.warning("请勾选数据");
      }
    },
    handleUpdatePrintFlag() {
      callWithErrorMsg(
        updateSmallPrintFlagApi,
        this.selectionList.map((el) => el.id),
        () => {
          this.$message.success("更新小样打印状态成功");
          this.printFormVisible = false;
          this.initTableData();
        }
      );
    },
    handleCancel() {
      // 可留空或处理取消逻辑
    },
    async editRowEvent(row) {
      const $table = this.$refs.tableRef;
      if ($table) {
        await $table.setEditRow(row);
      }
    },
    hasEditStatus(row) {
      const $table = this.$refs.tableRef;
      if ($table) {
        return $table.isEditByRow(row);
      }
      return false;
    },
    onCompleted(row) {
      callWithErrorMsg(
        batchCreateSampleSmallApi,
        {
          id: row.id,
          tagPrintFlag: row.tagPrintFlag,
          remark: row.remark,
        },
        () => {
          this.initTableData();
          this.$message.success("小样完成成功");
        }
      );
    },
    async handleCompleted(row) {
      if (row.tagPrintFlag === TagPrintFlagEnum.NO) {
        this.$message.warning("请先打印标签");
        return;
      }
      const isComplete = this.tableData
        .filter((el) => el.id !== row.id)
        .every(
          (el) =>
            el.smallSamplePreparationStatus ===
            SmallSamplePreparationStatusEnum.COMPLETE
        );
      if (isComplete) {
        confirm("完成最后一个小样，将完成委托？", () => {
          this.onCompleted(row);
          this.$emit("on-refresh");
        });
      } else {
        this.onCompleted(row);
      }
    },
    async saveRowEvent(row) {
      const $table = this.$refs.tableRef;
      if ($table) {
        await $table.clearEdit();
        await $table.reloadRow({ row }, {});
        callWithErrorMsg(batchCreateSampleSmallApi, row, () => {
          this.$message.success("小样完成成功");
        });
      }
    },
    async cancelRowEvent(row) {
      const $table = this.$refs.tableRef;
      if ($table) {
        await $table.clearEdit();
        await $table.revertData(row);
      }
    },
    checkBoxChange({ records }) {
      this.selectionList = records;
    },
    handleSelectAll({ records }) {
      this.selectionList = records;
    },
    handleUpdateProject() {
      this.projectFormVisible = true;
    },
    handleSelectproject() {
      this.initTableData();
    },
    handlerRetention() {
      if (this.selectionList.length) {
        this.retentFormVisible = true;
      } else {
        this.$message.warning("请勾选数据");
      }
    },
  },
  mounted() {
    this.initTableData();
  },
};
</script>

<style scoped>
.title-wrapper {
  margin-bottom: 16px;
}
.title {
  font-size: 16px;
  font-weight: bold;
}
.toolbar {
  margin-bottom: 12px;
}
</style>