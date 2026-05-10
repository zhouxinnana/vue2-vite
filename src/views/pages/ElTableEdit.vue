<template>
  <div class="el-table-edit-page">
    <h1>ElTable 行内编辑演示</h1>
    
    <div class="toolbar">
      <el-button type="success" @click="handleSaveAll" :loading="saving">
        <i class="el-icon-check"></i> 保存全部
      </el-button>
      <el-button @click="handleReset">
        <i class="el-icon-refresh"></i> 重置
      </el-button>
    </div>
    
    <el-form ref="tableForm" :model="form" label-width="0">
      <el-table
        :data="tableData"
        border
        style="width: 100%"
        class="edit-table"
      >
        <el-table-column type="index" label="序号" width="80" align="center"></el-table-column>
        
        <el-table-column prop="name" label="姓名" min-width="150">
          <template slot-scope="scope">
            <el-form-item
              :prop="`tableData.${scope.$index}.name`"
              :rules="rules.name"
              class="table-form-item"
            >
              <el-input
                v-model="scope.row.name"
                placeholder="请输入姓名"
                size="small"
                clearable
              ></el-input>
            </el-form-item>
          </template>
        </el-table-column>
        
        <el-table-column prop="age" label="年龄" width="120">
          <template slot-scope="scope">
            <el-form-item
              :prop="`tableData.${scope.$index}.age`"
              :rules="rules.age"
              class="table-form-item"
            >
              <el-input-number
                v-model="scope.row.age"
                :min="1"
                :max="150"
                size="small"
                style="width: 100%"
              ></el-input-number>
            </el-form-item>
          </template>
        </el-table-column>
        
        <el-table-column prop="gender" label="性别" width="120">
          <template slot-scope="scope">
            <el-form-item
              :prop="`tableData.${scope.$index}.gender`"
              :rules="rules.gender"
              class="table-form-item"
            >
              <el-select
                v-model="scope.row.gender"
                placeholder="请选择"
                size="small"
                clearable
                style="width: 100%"
                @change="handleGenderChange(scope.row)"
              >
                <el-option label="男" value="male"></el-option>
                <el-option label="女" value="female"></el-option>
              </el-select>
            </el-form-item>
          </template>
        </el-table-column>
        
        <el-table-column prop="department" label="部门" min-width="200">
          <template slot-scope="scope">
            <el-form-item
              :prop="`tableData.${scope.$index}.department`"
              :rules="rules.department"
              class="table-form-item"
            >
              <el-select
                v-if="scope.row.gender === 'male'"
                v-model="scope.row.department"
                multiple
                placeholder="请选择"
                size="small"
                clearable
                style="width: 100%"
              >
                <el-option
                  v-for="item in departmentOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
              <el-select
                v-else-if="scope.row.gender === 'female'"
                v-model="scope.row.department"
                placeholder="请选择"
                size="small"
                clearable
                style="width: 100%"
              >
                <el-option
                  v-for="item in departmentOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
              <span v-else>-</span>
            </el-form-item>
          </template>
        </el-table-column>
        
        <el-table-column prop="phone" label="联系电话" min-width="150">
          <template slot-scope="scope">
            <el-form-item
              :prop="`tableData.${scope.$index}.phone`"
              :rules="rules.phone"
              class="table-form-item"
            >
              <el-input
                v-model="scope.row.phone"
                placeholder="请输入联系电话"
                size="small"
                clearable
                maxlength="11"
              ></el-input>
            </el-form-item>
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="150" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click="handleMoveUp(scope.$index)"
              :disabled="scope.$index === 0"
            >
              上移
            </el-button>
            <el-button
              type="text"
              size="small"
              @click="handleMoveDown(scope.$index)"
              :disabled="scope.$index === form.tableData.length - 1"
            >
              下移
            </el-button>
            <el-button
              type="text"
              size="small"
              class="delete-btn"
              @click="handleDelete(scope.$index)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form>
    
    <el-button class="add-btn" @click="handleAdd">
      <i class="el-icon-plus"></i> 新增
    </el-button>
    
    <div class="tips">
      <h3>使用说明：</h3>
      <ul>
        <li>表格默认展示编辑状态，可直接输入和选择</li>
        <li>点击「新增」按钮添加新行</li>
        <li>点击「保存全部」保存所有更改</li>
        <li>点击「重置」恢复初始数据</li>
        <li>必填字段在保存时会进行校验</li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ElTableEdit',
  data() {
    return {
      form: {
        tableData: []
      },
      originalData: [],
      saving: false,
      departmentOptions: [
        { label: '技术部', value: 'tech' },
        { label: '产品部', value: 'product' },
        { label: '运营部', value: 'operation' },
        { label: '市场部', value: 'marketing' },
        { label: '人事部', value: 'hr' }
      ],
      rules: {
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' },
          { min: 2, max: 10, message: '姓名长度在 2 到 10 个字符', trigger: 'blur' }
        ],
        age: [
          { required: true, message: '请输入年龄', trigger: 'blur' }
        ],
        gender: [
          { required: true, message: '请选择性别', trigger: 'change' }
        ],
        department: [
          { 
            validator: (rule, value, callback) => {
              if (!value || (Array.isArray(value) && value.length === 0)) {
                callback(new Error('请选择部门'));
              } else {
                callback();
              }
            }, 
            trigger: 'change' 
          }
        ],
        phone: [
          { required: true, message: '请输入联系电话', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
        ]
      }
    };
  },
  computed: {
    tableData: {
      get() {
        return this.form.tableData;
      },
      set(val) {
        this.form.tableData = val;
      }
    }
  },
  created() {
    this.initData();
  },
  methods: {
    initData() {
      this.form.tableData = [
        { id: 1, name: '张三', age: 28, gender: 'male', department: 'tech', phone: '13800138001' },
        { id: 2, name: '李四', age: 32, gender: 'female', department: 'product', phone: '13800138002' },
        { id: 3, name: '王五', age: 25, gender: 'male', department: 'operation', phone: '13800138003' }
      ];
      this.originalData = JSON.parse(JSON.stringify(this.form.tableData));
    },
    
    getGenderLabel(value) {
      const map = { male: '男', female: '女' };
      return map[value] || value;
    },
    
    getDepartmentLabel(value) {
      const item = this.departmentOptions.find(opt => opt.value === value);
      return item ? item.label : value;
    },
    
    handleAdd() {
      const newRow = {
        id: Date.now(),
        name: '',
        age: null,
        gender: '',
        department: '',
        phone: ''
      };
      this.form.tableData.unshift(newRow);
    },
    
    handleGenderChange(row) {
      if (row.gender === 'male') {
        row.department = row.department ? [row.department] : [];
      } else if (row.gender === 'female') {
        row.department = Array.isArray(row.department) ? row.department[0] || '' : row.department || '';
      }
    },
    
    handleMoveUp(index) {
      if (index > 0) {
        const temp = this.form.tableData[index];
        this.form.tableData.splice(index, 1);
        this.form.tableData.splice(index - 1, 0, temp);
      }
    },
    
    handleMoveDown(index) {
      if (index < this.form.tableData.length - 1) {
        const temp = this.form.tableData[index];
        this.form.tableData.splice(index, 1);
        this.form.tableData.splice(index + 1, 0, temp);
      }
    },
    
    handleDelete(index) {
      this.$confirm('确定要删除该条数据吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.form.tableData.splice(index, 1);
        this.$message.success('删除成功！');
      }).catch(() => {});
    },
    
    async handleSaveAll() {
      if (this.form.tableData.length === 0) {
        this.$message.info('没有需要保存的数据');
        return;
      }
      
      this.saving = true;
      
      try {
        const valid = await this.$refs.tableForm.validate();
        if (valid) {
          this.originalData = JSON.parse(JSON.stringify(this.form.tableData));
          this.$message.success('全部保存成功！');
        } else {
          this.$message.error('请完善必填信息！');
        }
      } catch (error) {
        console.error(error);
      } finally {
        this.saving = false;
      }
    },
    
    handleReset() {
      this.$confirm('确定要重置数据吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.initData();
        this.$refs.tableForm.clearValidate();
        this.$message.success('重置成功！');
      }).catch(() => {});
    }
  }
};
</script>

<style scoped>
.el-table-edit-page {
  padding: 40px;
  max-width: 1400px;
  margin: 0 auto;
}

.el-table-edit-page h1 {
  color: #42b983;
  margin-bottom: 30px;
  text-align: center;
}

.toolbar {
  margin-bottom: 20px;
}

.toolbar .el-button + .el-button {
  margin-left: 10px;
}

.edit-table {
  margin-bottom: 15px;
}

.add-btn {
  width: 100%;
  margin-bottom: 30px;
}

.table-form-item {
  margin-bottom: 0;
  position: relative;
}

.table-form-item .el-form-item__content {
  margin-left: 0 !important;
  line-height: normal;
}

.table-form-item .el-form-item__error {
  position: absolute;
  top: 100%;
  left: 0;
  padding: 4px 8px;
  font-size: 12px;
  line-height: 1.2;
  white-space: nowrap;
  z-index: 10;
  background: #fef0f0;
  border-radius: 4px;
  border: 1px solid #fde2e2;
  color: #f56c6c;
  margin-top: 2px;
}

.delete-btn {
  color: #f56c6c;
}

.tips {
  background: #f0f9eb;
  border: 1px solid #e1f3d8;
  border-radius: 8px;
  padding: 20px;
}

.tips h3 {
  color: #67c23a;
  margin-bottom: 10px;
  font-size: 16px;
}

.tips ul {
  color: #666;
  line-height: 1.8;
  padding-left: 20px;
}
</style>
