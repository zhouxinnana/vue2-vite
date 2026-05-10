<template>
  <div class="print-test-page">
    <h2>打印测试页面</h2>
    
    <!-- 数据表格 -->
    <div class="data-table-section">
      <h3>条形码数据</h3>
      <el-card>
        <el-table
          ref="multipleTable"
          :data="barcodes"
          tooltip-effect="dark"
          style="width: 100%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column
            type="selection"
            width="55"
          />
          <el-table-column
            prop="code"
            label="编码"
            width="200"
          />
          <el-table-column
            prop="material"
            label="物料"
          />
          <el-table-column
            prop="date"
            label="日期"
            width="180"
          />
        </el-table>
      </el-card>
    </div>
    
    <div class="test-buttons">
      <el-button type="primary" @click="openPrintDialog" :disabled="selectedBarcodes.length === 0">
        打开打印弹窗
      </el-button>
      <el-button @click="clearSelection">
        清空选择
      </el-button>
    </div>
    
    <!-- 打印弹窗组件 -->
    <print-dialog
      :visible.sync="showPrintDialog"
      :title="'补打印一次加密标签 勾选->打印'"
      :width="'500px'"
      :barcodes="selectedBarcodes.length > 0 ? selectedBarcodes : barcodes"
      :copy-num="copyNum"
      @print="handlePrint"
      @cancel="handleCancel"
    />
    
    <!-- 打印结果 -->
    <div class="print-result" v-if="printResult">
      <h3>打印结果</h3>
      <el-card>
        <el-descriptions :column="1" border>
          <el-descriptions-item label="打印数量">
            {{ printResult.barcodes.length }} 个条形码
          </el-descriptions-item>
          <el-descriptions-item label="打印份数">
            {{ printResult.copyNum }} 份
          </el-descriptions-item>
          <el-descriptions-item label="条形码信息">
            <el-table :data="printResult.barcodes" size="small">
              <el-table-column prop="code" label="编码" width="200" />
              <el-table-column prop="material" label="物料" />
              <el-table-column prop="date" label="日期" width="180" />
            </el-table>
          </el-descriptions-item>
        </el-descriptions>
      </el-card>
    </div>
  </div>
</template>

<script>
import PrintDialog from '@/components/PrintDialog.vue'

export default {
  name: 'PrintTest',
  components: {
    PrintDialog
  },
  data() {
    return {
      showPrintDialog: false,
      copyNum: 1,
      barcodes: [
        {
          code: 'YPBM202401020001',
          material: '17202009 铁矿石',
          date: '2023-04-26 15:46:23'
        },
        {
          code: 'YPBM202401020002',
          material: '17202010 铜矿石',
          date: '2023-04-27 10:30:15'
        },
        {
          code: 'YPBM202401020003',
          material: '17202011 铝矿石',
          date: '2023-04-28 14:20:08'
        },
        {
          code: 'YPBM202401020004',
          material: '17202012 锌矿石',
          date: '2023-04-29 09:15:30'
        },
        {
          code: 'YPBM202401020005',
          material: '17202013 铅矿石',
          date: '2023-04-30 16:45:12'
        }
      ],
      selectedBarcodes: [],
      printResult: null
    }
  },
  methods: {
    handleSelectionChange(val) {
      this.selectedBarcodes = val
    },
    openPrintDialog() {
      if (this.selectedBarcodes.length > 0) {
        this.showPrintDialog = true
      } else {
        this.$message.warning('请至少选择一条数据')
      }
    },
    clearSelection() {
      this.$refs.multipleTable.clearSelection()
    },
    handlePrint(data) {
      this.printResult = data
      this.$message.success('打印操作已触发')
      console.log('打印数据:', data)
    },
    handleCancel() {
      this.$message.info('打印操作已取消')
    }
  }
}
</script>

<style scoped>
.print-test-page {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.print-test-page h2 {
  color: #42b983;
  margin-bottom: 30px;
  text-align: center;
}

.data-table-section {
  margin-bottom: 30px;
}

.data-table-section h3 {
  margin-bottom: 15px;
  color: #2c3e50;
}

.test-buttons {
  margin-bottom: 30px;
  text-align: center;
}

.print-result {
  margin-top: 30px;
}

.print-result h3 {
  margin-bottom: 20px;
  color: #2c3e50;
}
</style>