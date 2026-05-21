<template>
  <imc-main-container class="tree-select-demo">
    <div class="demo-header">
      <h2>TreeSelect 下拉树测试</h2>
      <p>覆盖单选、多选、前端搜索、清空、字段映射和 change 事件返回节点。</p>
    </div>

    <el-card class="demo-card" shadow="never">
      <div slot="header">单选：默认字段</div>
      <el-form label-width="120px">
        <el-form-item label="选择组织">
          <imc-tree-select
            v-model="singleValue"
            :data="defaultTreeData"
            width="320px"
            default-expand-all
            @change="handleSingleChange"
          />
        </el-form-item>
      </el-form>

      <pre>{{ singleResultText }}</pre>
    </el-card>

    <el-card class="demo-card" shadow="never">
      <div slot="header">多选：接口字段映射</div>
      <el-form label-width="120px">
        <el-form-item label="选择部门">
          <imc-tree-select
            v-model="multipleValue"
            multiple
            :data="apiTreeData"
            :props="apiTreeProps"
            width="360px"
            dropdown-width="360px"
            default-expand-all
            @change="handleMultipleChange"
          />
        </el-form-item>
      </el-form>

      <pre>{{ multipleResultText }}</pre>
    </el-card>

    <el-card class="demo-card" shadow="never">
      <div slot="header">禁用与清空展示</div>
      <el-form label-width="120px">
        <el-form-item label="禁用状态">
          <imc-tree-select
            v-model="disabledValue"
            :data="defaultTreeData"
            width="320px"
            disabled
          />
        </el-form-item>
        <el-form-item label="操作">
          <el-button size="small" @click="resetValues">重置示例值</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="demo-card" shadow="never">
      <div slot="header">极端场景：窄输入框 + 深层级 + 大数据量</div>
      <p class="demo-tip">
        输入框宽度 220px，弹层通过 minDropdownWidth 保持最小 420px；节点文案超出时省略，hover 可查看完整内容。
      </p>
      <el-form label-width="120px">
        <el-form-item label="默认兜底宽度">
          <imc-tree-select
            v-model="largeTreeValue"
            multiple
            :data="largeTreeData"
            width="220px"
            :min-dropdown-width="420"
            default-expand-all
            @change="handleLargeTreeChange"
          />
        </el-form-item>
        <el-form-item label="手动覆盖宽度">
          <imc-tree-select
            v-model="wideTreeValue"
            multiple
            :data="largeTreeData"
            width="220px"
            dropdown-width="520"
            default-expand-all
            @change="handleWideTreeChange"
          />
        </el-form-item>
      </el-form>

      <pre>{{ largeResultText }}</pre>
    </el-card>
  </imc-main-container>
</template>

<script>
export default {
  name: "TreeSelectDemo",
  data() {
    return {
      singleValue: "qa-raw",
      singleSelected: null,
      multipleValue: ["dept-physics", "dept-chemistry"],
      multipleSelected: [],
      disabledValue: "qa-finished",
      largeTreeValue: ["line-1-process-2-check-1-item-2"],
      largeTreeSelected: [],
      wideTreeValue: ["line-2-process-3-check-2-item-1"],
      wideTreeSelected: [],
      apiTreeProps: {
        label: "deptName",
        value: "deptId",
        children: "children",
      },
      defaultTreeData: [
        {
          label: "检验作业管理",
          value: "qa",
          children: [
            { label: "原料检验", value: "qa-raw" },
            { label: "成品检验", value: "qa-finished" },
          ],
        },
        {
          label: "系统管理",
          value: "system",
          children: [
            { label: "用户管理", value: "system-user" },
            { label: "角色管理", value: "system-role" },
          ],
        },
      ],
      apiTreeData: [
        {
          deptName: "实验室中心",
          deptId: "lab-center",
          children: [
            { deptName: "物理实验室", deptId: "dept-physics" },
            { deptName: "化学实验室", deptId: "dept-chemistry" },
            { deptName: "材料实验室", deptId: "dept-material" },
          ],
        },
        {
          deptName: "质量管理部",
          deptId: "quality-center",
          children: [
            { deptName: "来料质量组", deptId: "dept-incoming" },
            { deptName: "制程质量组", deptId: "dept-process" },
          ],
        },
      ],
      largeTreeData: [],
    };
  },
  computed: {
    singleResultText() {
      return JSON.stringify(
        {
          value: this.singleValue,
          selected: this.singleSelected,
        },
        null,
        2
      );
    },
    multipleResultText() {
      return JSON.stringify(
        {
          value: this.multipleValue,
          selected: this.multipleSelected,
        },
        null,
        2
      );
    },
    largeResultText() {
      return JSON.stringify(
        {
          minDropdownWidthValue: this.largeTreeValue,
          minDropdownWidthSelectedCount: this.largeTreeSelected.length,
          dropdownWidthValue: this.wideTreeValue,
          dropdownWidthSelectedCount: this.wideTreeSelected.length,
        },
        null,
        2
      );
    },
  },
  methods: {
    createLargeTreeData() {
      return Array.from({ length: 4 }).map((_, factoryIndex) => {
        const lineNo = factoryIndex + 1;

        return {
          label: `第 ${lineNo} 制造中心 - 超长组织名称用于验证下拉树节点横向展示能力`,
          value: `line-${lineNo}`,
          children: Array.from({ length: 4 }).map((__, processIndex) => {
            const processNo = processIndex + 1;

            return {
              label: `第 ${lineNo}.${processNo} 工序段 - 深层级节点长文案展示测试`,
              value: `line-${lineNo}-process-${processNo}`,
              children: Array.from({ length: 3 }).map((___, checkIndex) => {
                const checkNo = checkIndex + 1;

                return {
                  label: `第 ${lineNo}.${processNo}.${checkNo} 检验组 - 全部展开后验证滚动与省略`,
                  value: `line-${lineNo}-process-${processNo}-check-${checkNo}`,
                  children: Array.from({ length: 4 }).map((____, itemIndex) => {
                    const itemNo = itemIndex + 1;

                    return {
                      label: `第 ${lineNo}.${processNo}.${checkNo}.${itemNo} 末级检测项 - 非常长的树节点名称用于模拟真实业务数据展示不全场景`,
                      value: `line-${lineNo}-process-${processNo}-check-${checkNo}-item-${itemNo}`,
                    };
                  }),
                };
              }),
            };
          }),
        };
      });
    },
    handleSingleChange(value, selected) {
      this.singleValue = value;
      this.singleSelected = selected;
    },
    handleMultipleChange(value, selected) {
      this.multipleValue = value;
      this.multipleSelected = selected;
    },
    resetValues() {
      this.singleValue = "qa-raw";
      this.singleSelected = this.defaultTreeData[0].children[0];
      this.multipleValue = ["dept-physics", "dept-chemistry"];
      this.multipleSelected = [
        this.apiTreeData[0].children[0],
        this.apiTreeData[0].children[1],
      ];
      this.disabledValue = "qa-finished";
      this.largeTreeValue = ["line-1-process-2-check-1-item-2"];
      this.largeTreeSelected = [];
      this.wideTreeValue = ["line-2-process-3-check-2-item-1"];
      this.wideTreeSelected = [];
    },
    handleLargeTreeChange(value, selected) {
      this.largeTreeValue = value;
      this.largeTreeSelected = selected;
    },
    handleWideTreeChange(value, selected) {
      this.wideTreeValue = value;
      this.wideTreeSelected = selected;
    },
  },
  mounted() {
    this.largeTreeData = this.createLargeTreeData();
    this.singleSelected = this.defaultTreeData[0].children[0];
    this.multipleSelected = [
      this.apiTreeData[0].children[0],
      this.apiTreeData[0].children[1],
    ];
  },
};
</script>

<style lang="scss" scoped>
.tree-select-demo {
  .demo-header {
    margin-bottom: 16px;

    h2 {
      margin: 0 0 8px;
      font-size: 20px;
      color: #303133;
    }

    p {
      margin: 0;
      color: #606266;
    }
  }

  .demo-card {
    margin-bottom: 16px;
  }

  .demo-tip {
    margin: 0 0 16px;
    color: #606266;
    line-height: 1.6;
  }

  pre {
    min-height: 80px;
    padding: 12px;
    margin: 12px 0 0;
    overflow: auto;
    line-height: 1.5;
    color: #303133;
    background: #f5f7fa;
    border-radius: 4px;
  }
}
</style>
