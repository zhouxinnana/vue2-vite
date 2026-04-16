<template>
  <imc-dialog width="40%" :title="title" :visible.sync="dialogVisible" @close="handleClose">
    <p style="color: red; font-size: 14px">
      （当前物料可检验项目列表，常规项目不可取消）
    </p>

    <div class="select-waper">
      <el-select
        v-model="searchValue"
        multiple
        filterable
        reserve-keyword
        placeholder="请输入关键字"
        :loading="loading"
        value-key="projectCode"
        style="flex: 1"
      >
        <el-option
          v-for="item in selectOptions"
          :key="item.projectCode"
          :label="item.projectName"
          :value="item"
        >
          <div class="option-info">
            <span>{{ item.projectName }}</span>
            <span style="color: #8492a6; font-size: 13px">{{ item.projectCode }}</span>
          </div>
        </el-option>
      </el-select>
      <el-button type="primary" :disabled="!searchValue.length" @click="handleAddProject">添加</el-button>
    </div>

    <el-table
      ref="tableRef"
      :data="tableData"
      border
      style="width: 100%; margin-top: 20px"
      @selection-change="handleSelectionChange"
      @select="handleSelect"
      @select-all="handleSelectAll"
    >
      <el-table-column type="selection" width="55" />
      <el-table-column prop="inspectionProjectCode" label="项目编码" />
      <el-table-column prop="inspectionProjectName" label="项目名称" />
      <el-table-column prop="smallSampleName" label="小样名称" />
      <el-table-column prop="smallSamplePreparationType" label="制样类型">
        <template #default="{ row }">
          {{ dict.getLabel(SamplePreparationTypeEnum, row.smallSamplePreparationType) }}
        </template>
      </el-table-column>
      <el-table-column prop="inspectionProjectType" label="项目类型">
        <template #default="{ row }">
          {{ dict.getLabel(RawInspectionProjectType, row.inspectionProjectType) }}
        </template>
      </el-table-column>
    </el-table>

  </imc-dialog>
</template>

<script>
import { BaseFormDialog, BaseFormController, BasePager } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import {
  getAllProjectApi,
  getChemistryApi,
  modifyProjectApi,
} from "@/api/inspectWorkSetting/finalProductInspectionSamples";
import {
  RawInspectionProjectType,
  SamplePreparationTypeEnum,
} from "@/constants/finalProductInspection";
import { dict } from "@/utils/constants";
import { useDictStore } from "@/stores/dict";

export default {
  name: "UpdateProject",
  mixins: [BaseFormDialog, BaseFormController, BasePager],
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
    title: {
      type: String,
      default: "修改项目",
    },
  },
  inject: ["userInfo"],
  data() {
    return {
      searchValue: [],
      tableData: [],
      rules: {
        ...makeRequiredRules({}),
      },
      selectOptions: [],
      selectionList: [],
      loading: false,
    };
  },
  computed: {
    RawInspectionProjectType: () => RawInspectionProjectType,
    SamplePreparationTypeEnum: () => SamplePreparationTypeEnum,
    dict: () => dict,
    dictStore() {
      return useDictStore();
    },
  },
  mounted() {
    this.getTableData();
    this.getSelectAll();
  },
  methods: {
    getTableData() {
      callWithErrorMsg(getAllProjectApi, this.data.id, (data) => {
        this.tableData = data;
        this.$message.success("获取当前小样项目成功");
        this.$nextTick(() => {
          this.tableData.forEach((row) => {
            this.$refs.tableRef.toggleRowSelection(row, true);
          });
        });
      });
    },
    getSelectAll() {
      this.loading = true;
      callWithErrorMsg(getChemistryApi, "", (data) => {
        this.selectOptions = data;
        this.loading = false;
        this.$message.success("获取可选项目成功");
      });
    },
    onShow() {},
    handleSelectionChange(selection) {
      this.selectionList = selection;
    },
    handleSelect(selection, row) {
      if (
        row.inspectionProjectType === RawInspectionProjectType.ROUTINE &&
        !selection.includes(row)
      ) {
        this.$nextTick(() => {
          this.$refs.tableRef.toggleRowSelection(row, true);
        });
      }
    },
    handleSelectAll(selection) {
      const routineRows = this.tableData.filter(
        (row) => row.inspectionProjectType === RawInspectionProjectType.ROUTINE,
      );
      if (routineRows.length > 0) {
        routineRows.forEach((row) => {
          if (!selection.includes(row)) {
            this.$refs.tableRef.toggleRowSelection(row, true);
          }
        });
      }
      this.selectionList = this.$refs.tableRef.selection;
    },
    handleAddProject() {
      const addTableData = this.searchValue.map((el) => {
        const smallSampleName = this.dictStore.getDictName("DEMO", el.demoName) || "";
        return {
          inspectionProjectCode: el.projectCode,
          inspectionProjectName: el.projectName,
          inspectionProjectType: RawInspectionProjectType.EXTRA,
          smallSampleName,
          smallSamplePreparationType: el.smallSamplePreparationType || "",
        };
      });
      this.tableData = this.tableData.concat(addTableData);
      this.searchValue = [];
      this.$nextTick(() => {
        addTableData.forEach((row) => {
          const addedRow = this.tableData.find(
            (r) => r.inspectionProjectCode === row.inspectionProjectCode,
          );
          if (addedRow) {
            this.$refs.tableRef.toggleRowSelection(addedRow, true);
          }
        });
      });
    },
    async doSave() {
      if (this.selectionList.length === 0) {
        this.$message.warning("请至少选择一个项目");
        return;
      }
      let success = false;
      await callWithErrorMsg(
        modifyProjectApi,
        {
          entrustmentId: this.data.id,
          projectDTOList: this.selectionList,
        },
        () => {
          success = true;
          this.$message.success("项目修改成功");
          this.$emit("select-data");
          this.handleClose();
        },
      );
      if (!success) return;
    },
    handleClose() {
      this.$emit("update:visible", false);
      this.$emit("close");
    },
  },
};
</script>

<style scoped lang="scss">
.select-waper {
  display: flex;
  gap: 5px;
}
.option-info {
  display: flex;
  justify-content: space-between;
  width: 100%;
}
</style>
