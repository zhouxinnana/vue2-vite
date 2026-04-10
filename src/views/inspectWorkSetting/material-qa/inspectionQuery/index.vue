<template>
  <div class="inspection-query-page">
    <div class="page-header">
      <h2>检验结果查询</h2>
    </div>
    
    <div class="search-form">
      <el-form :inline="true" :model="searchForm" class="demo-form-inline">
        <el-form-item label="检验日期">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          ></el-date-picker>
        </el-form-item>
        
        <el-form-item label="物料名称">
          <el-input v-model="searchForm.materialName" placeholder="请输入物料名称" clearable></el-input>
        </el-form-item>
        
        <el-form-item label="检验状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable>
            <el-option label="全部" value=""></el-option>
            <el-option label="待检验" value="pending"></el-option>
            <el-option label="检验中" value="inspecting"></el-option>
            <el-option label="已完成" value="completed"></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    
    <div class="table-container">
      <el-table
        :data="tableData"
        :loading="loading"
        border
        style="width: 100%"
      >
        <el-table-column type="index" label="序号" width="60" align="center"></el-table-column>
        <el-table-column prop="sampleNo" label="样品编号" min-width="150"></el-table-column>
        <el-table-column prop="materialName" label="物料名称" min-width="150"></el-table-column>
        <el-table-column prop="batchNo" label="批次号" min-width="120"></el-table-column>
        <el-table-column prop="inspectDate" label="检验日期" width="120"></el-table-column>
        <el-table-column prop="inspector" label="检验人" width="100"></el-table-column>
        <el-table-column prop="status" label="检验状态" width="100">
          <template slot-scope="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ getStatusLabel(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleView(scope.row)">查看</el-button>
            <el-button type="text" size="small" @click="handleExport(scope.row)">导出</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="pagination-container" v-if="pagination.total > 0">
        <el-pagination
          background
          layout="total, prev, pager, next, jumper"
          :total="pagination.total"
          :current-page="pagination.current"
          :page-size="pagination.pageSize"
          @current-change="handlePageChange"
        ></el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'InspectionQuery',
  data() {
    return {
      searchForm: {
        dateRange: [],
        materialName: '',
        status: ''
      },
      tableData: [],
      loading: false,
      pagination: {
        current: 1,
        pageSize: 10,
        total: 0
      }
    };
  },
  created() {
    this.loadData();
  },
  methods: {
    getStatusType(status) {
      const map = {
        pending: 'warning',
        inspecting: 'primary',
        completed: 'success'
      };
      return map[status] || 'info';
    },
    
    getStatusLabel(status) {
      const map = {
        pending: '待检验',
        inspecting: '检验中',
        completed: '已完成'
      };
      return map[status] || status;
    },
    
    handleSearch() {
      this.pagination.current = 1;
      this.loadData();
    },
    
    handleReset() {
      this.searchForm = {
        dateRange: [],
        materialName: '',
        status: ''
      };
      this.handleSearch();
    },
    
    loadData() {
      this.loading = true;
      
      setTimeout(() => {
        this.tableData = [
          {
            id: 1,
            sampleNo: 'SAM-2025-001',
            materialName: '钢板',
            batchNo: 'BATCH-2025-001',
            inspectDate: '2025-03-20',
            inspector: '张三',
            status: 'completed'
          },
          {
            id: 2,
            sampleNo: 'SAM-2025-002',
            materialName: '铝卷',
            batchNo: 'BATCH-2025-002',
            inspectDate: '2025-03-21',
            inspector: '李四',
            status: 'inspecting'
          },
          {
            id: 3,
            sampleNo: 'SAM-2025-003',
            materialName: '铜条',
            batchNo: 'BATCH-2025-003',
            inspectDate: '2025-03-22',
            inspector: '王五',
            status: 'pending'
          }
        ];
        this.pagination.total = 3;
        this.loading = false;
      }, 500);
    },
    
    handlePageChange(page) {
      this.pagination.current = page;
      this.loadData();
    },
    
    handleView(row) {
      this.$message.info(`查看详情：${row.sampleNo}`);
    },
    
    handleExport(row) {
      this.$message.success(`导出数据：${row.sampleNo}`);
    }
  }
};
</script>

<style lang="scss" scoped>
.inspection-query-page {
  padding: 20px;
  
  .page-header {
    margin-bottom: 20px;
    
    h2 {
      color: #303133;
      font-size: 18px;
      margin: 0;
    }
  }
  
  .search-form {
    background: #fff;
    padding: 20px;
    border-radius: 4px;
    margin-bottom: 20px;
  }
  
  .table-container {
    background: #fff;
    padding: 20px;
    border-radius: 4px;
    
    .pagination-container {
      margin-top: 20px;
      text-align: right;
    }
  }
}
</style>
