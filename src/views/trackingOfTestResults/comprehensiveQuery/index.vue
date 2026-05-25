<template>
  <div class="comprehensive-query-page">
    <imc-main-container v-if="pageMode === 'list'">
      <div class="page-layout">
      <aside class="material-panel" v-loading="treeLoading">
        <div class="panel-title">物料清单</div>

        <el-input
          v-model="treeKeyword"
          clearable
          prefix-icon="el-icon-search"
          placeholder="请输入你需要搜索的物料"
          class="tree-search"
        />

        <div class="tree-scroll">
          <el-tree
            ref="materialTree"
            class="material-tree"
            node-key="treeNodeKey"
            highlight-current
            :data="materialTreeData"
            :props="treeProps"
            :default-expand-all="true"
            :expand-on-click-node="false"
            :filter-node-method="filterMaterialNode"
            :current-node-key="currentTreeNodeKey"
            @node-click="handleMaterialNodeClick"
          >
            <span slot-scope="{ data }" class="tree-node">
              <span class="tree-node-label">{{ data.name }}</span>
            </span>
          </el-tree>
        </div>
      </aside>

        <section class="main-panel">
        <customSearchForm
          v-model="query"
          class="query-form"
          :columns="searchColumns"
          @change="handleQueryChange"
          @search="handleSearch"
          @reset="handleReset"
        />

        <div class="toolbar-row">
          <div class="toolbar-icon-group">
            <el-tooltip content="导出" placement="top">
              <el-button
                circle
                plain
                size="mini"
                icon="el-icon-download"
                @click="handleExport"
              />
            </el-tooltip>
            <el-tooltip content="刷新" placement="top">
              <el-button
                circle
                plain
                size="mini"
                icon="el-icon-refresh"
                @click="handleRefresh"
              />
            </el-tooltip>
          </div>
        </div>

        <imc-table
          :key="tableKey"
          class="main-table"
          :data="tableData"
          row-key="id"
          useIndex
          border
          height="auto"
          highlight-current-row
          :current-row-key="currentRowId"
          @row-click="handleRowClick"
        >
          <TableColumnItem
            v-for="column in mainTableColumns"
            :key="column.fieldEnName"
            :column="column"
            :get-result-label="getResultLabel"
            :get-entrust-type-label="getEntrustTypeLabel"
            :get-entrust-source-label="getEntrustSourceLabel"
            @view-detail="handleViewDetail"
          />
        </imc-table>

        <div class="pagination-row">
          <imc-pagination :page-sizes="[10, 15, 20, 50, 100]" />
        </div>
        </section>
      </div>
    </imc-main-container>

    <component
      :is="detailComponentName"
      v-else
      :row="detailPageRow"
      v-bind="detailComponentProps"
      @back="handleDetailBack"
    />
  </div>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, makePagerQuery } from "@/utils";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import TableColumnItem from "./TableColumnItem.vue";
import RawMaterialEntrustDetail from "./RawMaterialEntrustDetail.vue";
import IntermediateEntrustDetail from "./IntermediateEntrustDetail.vue";
import AuxiliarySpareEntrustDetail from "./AuxiliarySpareEntrustDetail.vue";
import ByProductEntrustDetail from "./ByProductEntrustDetail.vue";
import IronEntrustDetail from "./IronEntrustDetail.vue";
import {
  MaterialTypeEnum,
  InspectResultEnum,
  EntrustTypeEnum,
  EntrustSourceEnum,
} from "@/constants/comprehensiveQuery";
import {
  createDefaultQuery,
  createAuxiliarySpareQuery,
  createByProductQuery,
  createIronSampleQuery,
  createInspectionResultQuery,
  getSearchColumnsByType,
  getTableColumnsByType,
} from "./data.js";
import {
  bulkPageListApi,
  intermediatePageListApi,
  auxiliaryPageListApi,
  sparePageListApi,
  byProductPageListApi,
  ironPageListApi,
  ironDetailApi,
  byProductDetailApi,
  auxiliaryDetailApi,
  spareDetailApi,
  treeApi,
} from "@/api/trackingOfTestResults/comprehensiveQuery";
import { getInspectResultLabel } from "./resultLabel";

const MATERIAL_TYPE_CODE_MAP = {
  BULK_MATERIAL: MaterialTypeEnum.RAW_MATERIAL,
  INTERMEDIATE_PRODUCT: MaterialTypeEnum.MIDDLE_PRODUCT,
  BY_PRODUCT: MaterialTypeEnum.BY_PRODUCT,
  SPARE_PART: MaterialTypeEnum.SPARE_PARTS,
  AUXILIARY_REFRACTORY: MaterialTypeEnum.AUXILIARY_MATERIAL,
  IRON: MaterialTypeEnum.IRON_SAMPLE,
  STEEL: MaterialTypeEnum.STEEL_SAMPLE,
  "7": MaterialTypeEnum.STEEL_MATERIAL,
};

function getMaterialTypeByCode(code) {
  return MATERIAL_TYPE_CODE_MAP[code] || MaterialTypeEnum.RAW_MATERIAL;
}

function normalizeMaterialTreeNodes(nodes = [], context = {}) {
  const {
    parentTreeNodeKey = "",
    materialType = "",
    materialTypeCode = "",
    level = 0,
  } = context;

  if (!Array.isArray(nodes) || !nodes.length) {
    return [];
  }

  return nodes.filter(Boolean).map((node, index) => {
    const rawKey = String(node.code || node.id || index);
    const treeNodeKey = parentTreeNodeKey
      ? `${parentTreeNodeKey}/${rawKey}`
      : rawKey;

    const isMaterialTypeNode = level === 0;
    const nextMaterialTypeCode = isMaterialTypeNode
      ? node.code
      : materialTypeCode;
    const nextMaterialType = isMaterialTypeNode
      ? getMaterialTypeByCode(node.code)
      : materialType;

    const rawChildren = Array.isArray(node.childrenList) ? node.childrenList : [];
    const isLeafNode = rawChildren.length === 0;

    const childrenList = normalizeMaterialTreeNodes(rawChildren, {
      parentTreeNodeKey: treeNodeKey,
      materialType: nextMaterialType,
      materialTypeCode: nextMaterialTypeCode,
      level: level + 1,
    });

    const name = node.name || node.label || "";

    return {
      ...node,
      name,
      label: name,
      treeNodeKey,
      materialType: nextMaterialType,
      materialTypeCode: nextMaterialTypeCode,
      isMaterialTypeNode,
      isLeafNode,
      childrenList,
    };
  });
}

function createMaterialTreeData(nodes = []) {
  return normalizeMaterialTreeNodes(nodes);
}

function cloneRow(row) {
  return row ? JSON.parse(JSON.stringify(row)) : null;
}

function isRegularEntrustType(value) {
  const normalized = String(value ?? "").trim().toUpperCase();
  if (!normalized) return false;
  return ["常规委托", "常规", "REGULAR", "NORMAL", "COMMON", "0"].includes(normalized);
}

function isTemporaryEntrustType(value) {
  const normalized = String(value ?? "").trim().toUpperCase();
  if (!normalized) return false;
  return ["临时委托", "临时", "TEMPORARY", "TEMP", "T", "3"].includes(normalized);
}

function isInspectionResultType(type) {
  return [
    MaterialTypeEnum.RAW_MATERIAL,
    MaterialTypeEnum.MIDDLE_PRODUCT,
    MaterialTypeEnum.BY_PRODUCT,
    MaterialTypeEnum.AUXILIARY_MATERIAL,
    MaterialTypeEnum.SPARE_PARTS,
    MaterialTypeEnum.IRON_SAMPLE,
  ].includes(type);
}

export default {
  name: "ComprehensiveQuery",
  components: {
    customSearchForm,
    TableColumnItem,
    RawMaterialEntrustDetail,
    IntermediateEntrustDetail,
    AuxiliarySpareEntrustDetail,
    ByProductEntrustDetail,
    IronEntrustDetail,
  },
  mixins: [BasePager],
  data() {
    return {
      query: createDefaultQuery(),
      searchColumns: getSearchColumnsByType(MaterialTypeEnum.RAW_MATERIAL),
      mainTableColumns: getTableColumnsByType(MaterialTypeEnum.RAW_MATERIAL),
      materialTreeData: [],
      treeProps: {
        children: "childrenList",
        label: "name",
      },
      treeKeyword: "",
      treeLoading: false,
      currentTreeNodeKey: "",
      currentMaterialCode: "",
      currentMaterialType: MaterialTypeEnum.RAW_MATERIAL,
      currentMaterialTypeCode: "",
      currentIsMaterialTypeNode: false,
      currentIsLeafMaterialNode: false,
      currentMaterialName: "",
      tableKey: 0,
      pageMode: "list",
      detailPageRow: null,
    };
  },
  watch: {
    treeKeyword(value) {
      this.$nextTick(() => {
        if (this.$refs.materialTree) {
          this.$refs.materialTree.filter(value);
        }
      });
    },
  },
  computed: {
    detailComponentName() {
      if (this.currentMaterialType === MaterialTypeEnum.MIDDLE_PRODUCT) {
        return "IntermediateEntrustDetail";
      }
      if (this.currentMaterialType === MaterialTypeEnum.BY_PRODUCT) {
        return "ByProductEntrustDetail";
      }
      if (
        this.currentMaterialType === MaterialTypeEnum.AUXILIARY_MATERIAL ||
        this.currentMaterialType === MaterialTypeEnum.SPARE_PARTS
      ) {
        return "AuxiliarySpareEntrustDetail";
      }
      if (this.currentMaterialType === MaterialTypeEnum.IRON_SAMPLE) {
        return "IronEntrustDetail";
      }
      return "RawMaterialEntrustDetail";
    },
    detailComponentProps() {
      if (this.currentMaterialType === MaterialTypeEnum.AUXILIARY_MATERIAL) {
        return { detailApi: auxiliaryDetailApi };
      }
      if (this.currentMaterialType === MaterialTypeEnum.SPARE_PARTS) {
        return { detailApi: spareDetailApi };
      }
      if (this.currentMaterialType === MaterialTypeEnum.BY_PRODUCT) {
        return { detailApi: byProductDetailApi };
      }
      if (this.currentMaterialType === MaterialTypeEnum.IRON_SAMPLE) {
        return { detailApi: ironDetailApi };
      }
      return {};
    },
  },
  mounted() {
    this.loadMaterialTree();
  },
  methods: {
    setTreeCurrentKey(key = "") {
      this.currentTreeNodeKey = key || "";
      this.$nextTick(() => {
        if (this.$refs.materialTree) {
          this.$refs.materialTree.setCurrentKey(this.currentTreeNodeKey || null);
        }
      });
    },
    filterMaterialNode(value, data) {
      const keyword = String(value || "").trim();
      if (!keyword) return true;
      return (
        String(data?.name || "").includes(keyword) ||
        String(data?.code || "").includes(keyword)
      );
    },
    async loadMaterialTree() {
      this.treeLoading = true;
      try {
        await callWithErrorMsg(treeApi, undefined, (data) => {
          const treeData = Array.isArray(data) ? data : [];
          this.materialTreeData = createMaterialTreeData(treeData);
          this.selectFirstMaterialNode(true);
        });
      } finally {
        this.treeLoading = false;
      }
    },
    getQueryMaterialName() {
      return !this.currentIsMaterialTypeNode &&
        this.currentIsLeafMaterialNode &&
        this.currentMaterialName
        ? this.currentMaterialName
        : this.query.materialName;
    },
    buildRawMaterialQueryPayload() {
      const inspectionTimeStart = this.query.inspectDate?.[0] || "";
      const inspectionTimeEnd = this.query.inspectDate?.[1] || "";

      return {
        materialName: this.getQueryMaterialName(),
        materialOwner: this.query.materialOwner,
        judgementResult: this.query.judgementResult,
        inspectionTimeStart,
        inspectionTimeEnd,
        batchNo: this.query.batchNo,
        entrustmentCode: this.query.entrustmentCode,
        sampleName: this.query.sampleName,
        heatTapNo: this.query.heatTapNo,
        pourNo: this.query.pourNo,
        sampleCode: this.query.sampleCode,
        lineCode: Array.isArray(this.query.lineCode)
          ? this.query.lineCode.join(",")
          : this.query.lineCode,
        lineName: this.query.lineName,
      };
    },
    buildIntermediateQueryPayload() {
      const inspectionTimeStart = this.query.inspectDate?.[0] || "";
      const inspectionTimeEnd = this.query.inspectDate?.[1] || "";

      return {
        materialName: this.getQueryMaterialName(),
        materialOwner: this.query.materialOwner,
        judgementResult: this.query.judgementResult,
        inspectionTimeStart,
        inspectionTimeEnd,
        batchNo: this.query.batchNo,
        entrustmentCode: this.query.entrustmentCode,
        sampleName: this.query.sampleName,
        heatTapNo: this.query.heatTapNo,
        pourNo: this.query.pourNo,
        sampleCode: this.query.sampleCode,
      };
    },
    buildAuxiliarySpareQueryPayload() {
      const inspectionTimeStart = this.query.inspectDate?.[0] || "";
      const inspectionTimeEnd = this.query.inspectDate?.[1] || "";

      return {
        materialName: this.getQueryMaterialName(),
        materialOwner: this.query.materialOwner,
        judgementResult: this.query.judgementResult,
        inspectionTimeStart,
        inspectionTimeEnd,
        batchNo: this.query.batchNo,
        entrustmentCode: this.query.entrustmentCode,
        sampleName: this.query.sampleName,
      };
    },
    buildByProductQueryPayload() {
      const inspectionTimeStart = this.query.inspectDate?.[0] || "";
      const inspectionTimeEnd = this.query.inspectDate?.[1] || "";

      return {
        materialName: this.getQueryMaterialName(),
        materialOwner: this.query.materialOwner,
        judgementResult: this.query.judgementResult,
        inspectionTimeStart,
        inspectionTimeEnd,
        batchNo: "",
        entrustmentCode: this.query.entrustmentCode,
        sampleName: "",
        heatTapNo: this.query.heatTapNo,
        pourNo: "",
        sampleCode: "",
        lineCode: "",
        lineName: "",
        lineType: this.query.lineType,
      };
    },
    buildIronSampleQueryPayload() {
      const inspectionTimeStart = this.query.inspectDate?.[0] || "";
      const inspectionTimeEnd = this.query.inspectDate?.[1] || "";

      return {
        materialName: this.getQueryMaterialName(),
        materialOwner: this.query.materialOwner,
        judgementResult: this.query.judgementResult,
        inspectionTimeStart,
        inspectionTimeEnd,
        batchNo: this.query.batchNo,
        entrustmentCode: this.query.entrustmentCode,
        sampleName: this.query.sampleName,
        heatTapNo: this.query.heatTapNo,
        pourNo: this.query.pourNo,
        sampleCode: this.query.sampleCode,
        lineCode: Array.isArray(this.query.lineCode)
          ? this.query.lineCode.join(",")
          : this.query.lineCode,
        lineName: this.query.lineName,
      };
    },
    buildCompatibleInspectionResultQueryPayload() {
      const inspectionTimeStart = this.query.inspectDate?.[0] || "";
      const inspectionTimeEnd = this.query.inspectDate?.[1] || "";

      return {
        materialName: this.getQueryMaterialName(),
        materialOwner: this.query.materialOwner,
        judgementResult: this.query.judgementResult || this.query.inspectResult,
        inspectionTimeStart,
        inspectionTimeEnd,
        batchNo: this.query.batchNo,
        entrustmentCode: this.query.entrustmentCode || this.query.entrustCode,
        sampleName: this.query.sampleName,
        heatTapNo: this.query.heatTapNo || this.query.heatNumber,
        pourNo: this.query.pourNo || this.query.tankNo,
        sampleCode: this.query.sampleCode,
        lineCode: this.getQueryLineCode(),
        lineName: this.query.lineName || "",
      };
    },
    getQueryLineCode() {
      const lineCode = Array.isArray(this.query.lineCode)
        ? this.query.lineCode.join(",")
        : this.query.lineCode;
      const furnaceLine = Array.isArray(this.query.furnaceLine)
        ? this.query.furnaceLine.join(",")
        : this.query.furnaceLine;
      return lineCode || furnaceLine || this.query.productionLine || "";
    },
    buildListPayload() {
      if (this.currentMaterialType === MaterialTypeEnum.RAW_MATERIAL) {
        return this.buildRawMaterialQueryPayload();
      }

      if (this.currentMaterialType === MaterialTypeEnum.MIDDLE_PRODUCT) {
        return this.buildIntermediateQueryPayload();
      }

      if (this.currentMaterialType === MaterialTypeEnum.BY_PRODUCT) {
        return this.buildByProductQueryPayload();
      }

      if (
        this.currentMaterialType === MaterialTypeEnum.AUXILIARY_MATERIAL ||
        this.currentMaterialType === MaterialTypeEnum.SPARE_PARTS
      ) {
        return this.buildAuxiliarySpareQueryPayload();
      }

      if (this.currentMaterialType === MaterialTypeEnum.IRON_SAMPLE) {
        return this.buildIronSampleQueryPayload();
      }

      if (isInspectionResultType(this.currentMaterialType)) {
        return this.buildCompatibleInspectionResultQueryPayload();
      }

      return {
        ...this.query,
        materialType: this.currentMaterialType,
        materialCode: this.currentIsMaterialTypeNode ? "" : this.currentMaterialCode,
        inspectDate: undefined,
      };
    },
    createQueryByMaterialType(type) {
      if (
        type === MaterialTypeEnum.AUXILIARY_MATERIAL ||
        type === MaterialTypeEnum.SPARE_PARTS
      ) {
        return createAuxiliarySpareQuery();
      }

      if (type === MaterialTypeEnum.IRON_SAMPLE) {
        return createIronSampleQuery();
      }

      if (type === MaterialTypeEnum.BY_PRODUCT) {
        return createByProductQuery();
      }

      return isInspectionResultType(type)
        ? createInspectionResultQuery()
        : createDefaultQuery();
    },
    handleSearch() {
      this.$handleCurrentChange(1);
    },
    handleReset() {
      this.query = this.createQueryByMaterialType(this.currentMaterialType);
      this.treeKeyword = "";
      this.selectFirstMaterialNode();
      this.handleSearch();
    },
    handleQueryChange() {},
    handleMaterialNodeClick(data) {
      this.applyMaterialNode(data);
      this.handleSearch();
    },
    applyMaterialNode(data) {
      if (!data) return;

      const nextType = data.materialType || MaterialTypeEnum.RAW_MATERIAL;

      this.currentTreeNodeKey = data.treeNodeKey || "";
      this.currentMaterialCode = data.isMaterialTypeNode ? "" : data.code || "";
      this.currentMaterialType = nextType;
      this.currentMaterialTypeCode = data.materialTypeCode || data.code || "";
      this.currentIsMaterialTypeNode = Boolean(data.isMaterialTypeNode);
      this.currentIsLeafMaterialNode = Boolean(data.isLeafNode);
      this.currentMaterialName = data.isMaterialTypeNode ? "" : data.name || "";

      this.setTreeCurrentKey(this.currentTreeNodeKey);

      this.query = this.createQueryByMaterialType(nextType);
      this.searchColumns = getSearchColumnsByType(nextType);
      this.mainTableColumns = getTableColumnsByType(nextType);
    },
    selectFirstMaterialNode(shouldSearch = false) {
      const firstNode = this.materialTreeData[0];
      if (firstNode) {
        this.applyMaterialNode(firstNode);
        if (shouldSearch) {
          this.handleSearch();
        }
      }
    },
    handleRowClick(row) {},
    handleViewDetail(row) {
      const supportedTypes = [
        MaterialTypeEnum.RAW_MATERIAL,
        MaterialTypeEnum.MIDDLE_PRODUCT,
        MaterialTypeEnum.BY_PRODUCT,
        MaterialTypeEnum.AUXILIARY_MATERIAL,
        MaterialTypeEnum.SPARE_PARTS,
        MaterialTypeEnum.IRON_SAMPLE,
      ];

      if (!supportedTypes.includes(this.currentMaterialType)) {
        this.$message.info("当前分类详情功能暂未实现");
        return;
      }

      const entrustType = row?.entrustmentType;
      if (!isRegularEntrustType(entrustType) && !isTemporaryEntrustType(entrustType)) {
        this.$message.info("当前仅支持常规委托和临时委托详情");
        return;
      }

      this.detailPageRow = cloneRow(row);
      this.pageMode = "detail";
    },
    handleDetailBack() {
      this.pageMode = "list";
      this.detailPageRow = null;
    },
    handleExport() {
      this.$message.info("导出功能开发中");
    },
    handleRefresh() {
      this.updateTable();
    },
    getResultLabel(value) {
      return getInspectResultLabel(value);
    },
    getResultClass(value) {
      const classMap = {
        QUALIFIED: "result-qualified",
        UNQUALIFIED: "result-unqualified",
        PENDING: "result-pending",
      };
      return classMap[value] || "";
    },
    getEntrustTypeLabel(value) {
      const option = (EntrustTypeEnum.options || []).find(
        (item) => String(item.value) === String(value)
      );
      return option ? option.label : value || "-";
    },
    getEntrustSourceLabel(value) {
      const option = (EntrustSourceEnum.options || []).find(
        (item) => String(item.value) === String(value)
      );
      return option ? option.label : value || "-";
    },
    getCurrentListApi() {
      const apiMap = {
        [MaterialTypeEnum.RAW_MATERIAL]: bulkPageListApi,
        [MaterialTypeEnum.MIDDLE_PRODUCT]: intermediatePageListApi,
        [MaterialTypeEnum.BY_PRODUCT]: byProductPageListApi,
        [MaterialTypeEnum.AUXILIARY_MATERIAL]: auxiliaryPageListApi,
        [MaterialTypeEnum.SPARE_PARTS]: sparePageListApi,
        [MaterialTypeEnum.IRON_SAMPLE]: ironPageListApi,
      };
      return apiMap[this.currentMaterialType] || null;
    },
    async getTableData() {
      const pagerQuery = makePagerQuery(this, this.buildListPayload());
      const listApi = this.getCurrentListApi();

      if (!listApi) {
        this.tableData = [];
        this.total = 0;
        this.$message.info("当前分类列表接口暂未接入");
        return;
      }

      await callWithErrorMsg(listApi, pagerQuery, (data) => {
        const list = Array.isArray(data?.list) ? data.list : [];
        this.total = Number(data?.count || 0);

        if (this.shouldUseSampleProjectColumns(this.currentMaterialType)) {
          const { normalizedList, dynamicColumns } = this.normalizeSampleProjectListData(list);
          this.tableData = normalizedList;
          this.updateColumnsWithSampleProjects(dynamicColumns);
        } else {
          this.tableData = list;
        }
      });
    },
    getSampleColumnKey(sample = {}, index = 0) {
      const rawKey = sample.smallSampleCode || sample.smallSampleName || index;
      return `sample_${rawKey}`;
    },
    getProjectColumnKey(sampleKey, project = {}, index = 0) {
      const rawKey = project.inspectionProjectCode || project.inspectionProjectName || index;
      return `${sampleKey}_project_${rawKey}`;
    },
    shouldUseSampleProjectColumns(type) {
      return [
        MaterialTypeEnum.RAW_MATERIAL,
        MaterialTypeEnum.MIDDLE_PRODUCT,
        MaterialTypeEnum.BY_PRODUCT,
        MaterialTypeEnum.AUXILIARY_MATERIAL,
        MaterialTypeEnum.SPARE_PARTS,
        MaterialTypeEnum.IRON_SAMPLE,
      ].includes(type);
    },
    getSampleProjectInsertField(type) {
      if (type === MaterialTypeEnum.RAW_MATERIAL) {
        return "sampleNames";
      }
      if (
        [
          MaterialTypeEnum.MIDDLE_PRODUCT,
        ].includes(type)
      ) {
        return "sampleType";
      }
      if (type === MaterialTypeEnum.BY_PRODUCT) {
        return "samplingType";
      }
      if (
        [
          MaterialTypeEnum.AUXILIARY_MATERIAL,
          MaterialTypeEnum.SPARE_PARTS,
        ].includes(type)
      ) {
        return "sampleNames";
      }
      if (type === MaterialTypeEnum.IRON_SAMPLE) {
        return "sampleNames";
      }
      return "";
    },
    normalizeSampleProjectListData(list) {
      const sampleColumnMap = {};

      list.forEach((row) => {
        (row.sampleVOList || []).forEach((sample, sampleIndex) => {
          const sampleKey = this.getSampleColumnKey(sample, sampleIndex);
          const sampleName =
            sample.smallSampleName || sample.smallSampleCode || `样品${sampleIndex + 1}`;

          if (!sampleColumnMap[sampleKey]) {
            sampleColumnMap[sampleKey] = {
              fieldEnName: sampleKey,
              fieldName: sampleName,
              childrenMap: {},
            };
          }

          (sample.projectVOList || []).forEach((project, projectIndex) => {
            const projectKey = this.getProjectColumnKey(sampleKey, project, projectIndex);

            if (!sampleColumnMap[sampleKey].childrenMap[projectKey]) {
              sampleColumnMap[sampleKey].childrenMap[projectKey] = {
                fieldEnName: projectKey,
                fieldName:
                  project.inspectionProjectName ||
                  project.inspectionProjectCode ||
                  `检验项目${projectIndex + 1}`,
                width: 110,
                isDynamicProject: true,
              };
            }
          });
        });
      });

      const dynamicColumns = Object.values(sampleColumnMap).map((sampleColumn) => ({
        fieldEnName: sampleColumn.fieldEnName,
        fieldName: sampleColumn.fieldName,
        children: Object.values(sampleColumn.childrenMap),
      }));

      const normalizedList = list.map((row) => {
        const normalized = this.normalizeListDisplayRow(row);

        (row.sampleVOList || []).forEach((sample, sampleIndex) => {
          const sampleKey = this.getSampleColumnKey(sample, sampleIndex);

          (sample.projectVOList || []).forEach((project, projectIndex) => {
            const projectKey = this.getProjectColumnKey(sampleKey, project, projectIndex);
            normalized[projectKey] = project.inspectionResult ?? "";
          });
        });

        return normalized;
      });

      return { normalizedList, dynamicColumns };
    },
    normalizeListDisplayRow(row = {}) {
      if (this.currentMaterialType === MaterialTypeEnum.RAW_MATERIAL) {
        return this.normalizeRawMaterialDisplayRow(row);
      }

      if (this.currentMaterialType === MaterialTypeEnum.MIDDLE_PRODUCT) {
        return this.normalizeIntermediateDisplayRow(row);
      }

      if (this.currentMaterialType === MaterialTypeEnum.BY_PRODUCT) {
        return this.normalizeByProductDisplayRow(row);
      }

      if (
        this.currentMaterialType === MaterialTypeEnum.AUXILIARY_MATERIAL ||
        this.currentMaterialType === MaterialTypeEnum.SPARE_PARTS
      ) {
        return this.normalizeAuxiliarySpareDisplayRow(row);
      }

      if (this.currentMaterialType === MaterialTypeEnum.IRON_SAMPLE) {
        return this.normalizeIronSampleDisplayRow(row);
      }

      return this.normalizeLegacyDisplayRow(row);
    },
    normalizeRawMaterialDisplayRow(row = {}) {
      return { ...row };
    },
    normalizeIntermediateDisplayRow(row = {}) {
      const sampleVOList = Array.isArray(row.sampleVOList) ? row.sampleVOList : [];
      const firstSample = sampleVOList[0] || {};
      return {
        ...row,
        lineName: row.lineName || row.lineCode,
        productionLine: row.productionLine || row.lineName || row.lineCode,
        sampleType: row.sampleType || firstSample.smallSampleName || row.sampleNames,
        sampleCode: row.sampleCode || firstSample.smallSampleCode,
      };
    },
    normalizeByProductDisplayRow(row = {}) {
      return { ...row };
    },
    normalizeAuxiliarySpareDisplayRow(row = {}) {
      return { ...row };
    },
    normalizeIronSampleDisplayRow(row = {}) {
      return { ...row };
    },
    normalizeLegacyDisplayRow(row = {}) {
      const sampleVOList = Array.isArray(row.sampleVOList) ? row.sampleVOList : [];
      const firstSample = sampleVOList[0] || {};
      return {
        ...row,
        entrustCode: row.entrustCode || row.entrustmentCode,
        entrustType: row.entrustType || row.entrustmentType,
        inspectResult: row.inspectResult || row.judgementResult,
        inspectTeam: row.inspectTeam || row.inspectionGroup,
        inspector: row.inspector || row.inspectorName,
        inspectTime: row.inspectTime || row.inspectionTime,
        recheckFlag: row.recheckFlag || row.reInspectionFlag,
        heatNumber: row.heatNumber || row.heatTapNo,
        tankNo: row.tankNo || row.pourNo,
        furnaceLine: row.furnaceLine || row.lineName || row.lineCode,
        productionLine: row.productionLine || row.lineName || row.lineCode,
        sampleType: row.sampleType || firstSample.smallSampleName || row.sampleNames,
        sampleCode: row.sampleCode || firstSample.smallSampleCode,
        tapOrder: row.tapOrder || row.tapSequence || "",
      };
    },
    updateColumnsWithSampleProjects(dynamicColumns) {
      let baseColumns = getTableColumnsByType(this.currentMaterialType);

      const insertField = this.getSampleProjectInsertField(this.currentMaterialType);
      const insertIndex = baseColumns.findIndex((col) => col.fieldEnName === insertField);

      if (insertIndex === -1 || dynamicColumns.length === 0) {
        this.mainTableColumns = baseColumns;
        this.refreshTableLayout();
        return;
      }

      const newColumns = [
        ...baseColumns.slice(0, insertIndex + 1),
        ...dynamicColumns,
        ...baseColumns.slice(insertIndex + 1),
      ];

      this.mainTableColumns = newColumns;
      this.refreshTableLayout();
    },
    refreshTableLayout() {
      this.tableKey += 1;
    },
  },
};
</script>

<style lang="scss" scoped>
.comprehensive-query-page {
  min-width: 0;
}

.page-layout {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  width: 100%;
  min-width: 0;
}

.material-panel {
  flex: none;
  width: 280px;
  padding: 16px;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  background: #fff;
  box-sizing: border-box;
}

.panel-title {
  margin-bottom: 12px;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.tree-search {
  margin-bottom: 12px;
}

.tree-scroll {
  max-height: calc(100vh - var(--safe-area-vertical) - 260px);
  overflow: auto;
}

.material-tree {
  min-width: 0;
}

.tree-node {
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

.tree-node-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.main-panel {
  flex: 1;
  min-width: 0;
}

.query-form {
  margin-bottom: 12px;
}

.toolbar-row {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-bottom: 12px;
}

.toolbar-icon-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.pagination-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.result-qualified {
  color: #67c23a;
}

.result-unqualified {
  color: #f56c6c;
}

.result-pending {
  color: #e6a23c;
}
</style>
