<template>
  <imc-dialog
    width="40%"
    :title="title"
    :visible.sync="dialogVisible"
    @close="handleClose"
  >
    <p style="color: red; font-size: 14px">
      （当前物料可检验项目列表，常规项目不可取消）
    </p>

    <!-- 项目选择区域 -->
    <div class="select-waper">
      <el-select
        v-model="searchValue"
        multiple
        filterable
        reserve-keyword
        placeholder="请输入关键词"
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
            <span style="color: #8492a6; font-size: 13px">{{
              item.projectCode
            }}</span>
          </div>
        </el-option>
      </el-select>
      <el-button
        type="primary"
        :disabled="!searchValue.length"
        @click="handleAddProject"
      >
        添加
      </el-button>
    </div>

    <!-- 已选项目表格 -->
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
      <el-table-column
        prop="smallSamplePreparationType"
        label="制样类型"
      >
        <template #default="{ row }">
          {{ dict.getLabel(SamplePreparationTypeEnum, row.smallSamplePreparationType) }}
        </template>
      </el-table-column>
      <el-table-column
        prop="inspectionProjectType"
        label="项目类型"
      >
        <template #default="{ row }">
          {{ dict.getLabel(RawInspectionProjectType, row.inspectionProjectType) }}
        </template>
      </el-table-column>
    </el-table>

    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="doSave">确定</el-button>
    </template>
  </imc-dialog>
</template>

<script>
import { BaseFormDialog, BaseFormController, BasePager } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import {
  getAllProjectApi,
  getChemistryApi,
  modifyProjectApi,
} from "@/api/inspectWorkSetting/createSamples";
import {
  RawInspectionProjectType,
  SamplePreparationTypeEnum,
  dict,
} from "@/utils/constants";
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
    // 获取当前大样已有的项目列表
    getTableData() {
      callWithErrorMsg(getAllProjectApi, this.data.id, (data) => {
        this.tableData = data;
        this.$message.success("获取小样的项目成功");
        // 默认勾选全部已有项目
        this.$nextTick(() => {
          this.tableData.forEach((row) => {
            this.$refs.tableRef.toggleRowSelection(row, true);
          });
        });
      });
    },
    // 获取所有可选项目
    getSelectAll() {
      this.loading = true;
      callWithErrorMsg(getChemistryApi, "", (data) => {
        this.selectOptions = data;
        this.loading = false;
        this.$message.success("获取所有项目成功");
      });
    },
    onShow() {},
    // 表格复选框变化
    handleSelectionChange(selection) {
      this.selectionList = selection;
    },
    // 单行选择事件（阻止取消常规项目）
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
    // 全选/全不选事件
    handleSelectAll(selection) {
      // 若全不选时，强制选中所有常规项目
      const routineRows = this.tableData.filter(
        (row) => row.inspectionProjectType === RawInspectionProjectType.ROUTINE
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
    // 添加自定义项目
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
      // 添加后默认勾选新增的行
      this.$nextTick(() => {
        addTableData.forEach((row) => {
          const addedRow = this.tableData.find(
            (r) => r.inspectionProjectCode === row.inspectionProjectCode
          );
          if (addedRow) {
            this.$refs.tableRef.toggleRowSelection(addedRow, true);
          }
        });
      });
    },
    // 保存
    async doSave() {
      if (this.selectionList.length === 0) {
        this.$message.warning("请至少选择一个项目");
        return;
      }
      callWithErrorMsg(
        modifyProjectApi,
        {
          entrustmentId: this.data.id,
          projectDTOList: this.selectionList,
        },
        () => {
          this.$message.success("项目修改成功");
          this.$emit("select-data");
          this.handleClose();
        }
      );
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
