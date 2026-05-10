<template>
  <div class="vxe-table-page">
    <h2>VXE Table 行内编辑演示</h2>
    
    <div class="toolbar">
      <button @click="insertEvent" class="btn btn-primary">新增行</button>
      <button @click="removeSelectRow" class="btn btn-danger">删除选中</button>
      <button @click="saveData" class="btn btn-success">保存数据</button>
    </div>

    <div class="table-container">
      <vxe-table
        ref="xTable"
        show-footer
        :footerData=footerData
        border
        resizable
        show-overflow
        :data="tableData"
        :edit-config="editConfig"
        :checkbox-config="checkboxConfig"
        @edit-closed="editClosedEvent"
        @checkbox-change="handleCheckboxChange"
        @checkbox-all="handleCheckboxAll"
      >
        <vxe-table-column type="checkbox" width="60"></vxe-table-column>
        <vxe-table-column    field="seq" type="seq" width="60" title="序号"></vxe-table-column>
        
        <vxe-table-column
          field="name"
          title="姓名"
          :edit-render="{name: 'input', attrs: {type: 'text'}}"
          :rules="[{required: true, message: '姓名不能为空'}]"
        ></vxe-table-column>
        
        <vxe-table-column
          field="age"
          title="年龄"
          :edit-render="{name: 'input', attrs: {type: 'number', min: 0, max: 120}}"
          :rules="[{required: true, message: '年龄不能为空'}, {type: 'number', min: 0, max: 120, message: '年龄必须在0-120之间'}]"
        ></vxe-table-column>
        
        <vxe-table-column
          field="email"
          title="邮箱"
          :edit-render="{name: 'input', attrs: {type: 'email'}}"
          :rules="[{required: true, message: '邮箱不能为空'}, {type: 'email', message: '邮箱格式不正确'}]"
        ></vxe-table-column>
        
        <vxe-table-column
          field="role"
          title="角色"
          :edit-render="{
            name: 'select',
            options: roleList,
            props: {placeholder: '请选择角色'}
          }"
          :rules="[{required: true, message: '角色不能为空'}]"
        ></vxe-table-column>
        
        <vxe-table-column
          field="date"
          title="入职日期"
          :edit-render="{name: 'input', attrs: {type: 'date'}}"
          :rules="[{required: true, message: '入职日期不能为空'}]"
        ></vxe-table-column>
        
        <vxe-table-column
          field="status"
          title="状态"
          :edit-render="{
            name: 'select',
            options: statusList,
            props: {placeholder: '请选择状态'}
          }"
        ></vxe-table-column>
        
        <vxe-table-column
          field="action"
          title="操作"
          width="120"
          :edit-render="{}"
        >
          <template v-slot="scope">
            <template v-if="scope.row.isEdit">
              <button @click="saveRow(scope.row)" class="btn-small btn-success">保存</button>
              <button @click="cancelRow(scope.row)" class="btn-small btn-secondary">取消</button>
            </template>
            <template v-else>
              <button @click="editRow(scope.row)" class="btn-small btn-primary">编辑</button>
              <button @click="deleteRow(scope.row)" class="btn-small btn-danger">删除</button>
            </template>
          </template>
        </vxe-table-column>
      </vxe-table>
    </div>

    <div class="info-panel">
      <h3>编辑状态管理</h3>
      <p>当前编辑行数: {{ editRowCount }}</p>
      <p>总数据行数: {{ tableData.length }}</p>
      <p>选中行数: {{ selectRowCount }}</p>
    </div>

    <div class="tips">
      <h3>功能说明</h3>
      <ul>
        <li>点击表格单元格即可进入编辑模式</li>
        <li>支持数据验证（必填、数字、邮箱格式等）</li>
        <li>支持行内编辑状态管理（编辑/保存/取消）</li>
        <li>支持批量删除选中行</li>
        <li>支持新增行和保存数据</li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'VxeTables',
  data() {
    return {
      tableData: [
        { id: 1, name: '张三', age: 28, email: 'zhangsan@example.com', role: '1', date: '2020-01-15', status: '1', checked: false, isEdit: false },
        { id: 2, name: '李四', age: 32, email: 'lisi@example.com', role: '2', date: '2019-06-20', status: '1', checked: false, isEdit: false },
        { id: 3, name: '王五', age: 25, email: 'wangwu@example.com', role: '3', date: '2021-03-10', status: '2', checked: false, isEdit: false },
        { id: 4, name: '赵六', age: 30, email: 'zhaoliu@example.com', role: '1', date: '2018-11-05', status: '1', checked: false, isEdit: false },
        { id: 5, name: '孙七', age: 27, email: 'sunqi@example.com', role: '2', date: '2020-08-22', status: '1', checked: false, isEdit: false }
      ],
      roleList: [
        { label: '管理员', value: '1' },
        { label: '开发者', value: '2' },
        { label: '测试员', value: '3' },
        { label: '产品经理', value: '4' }
      ],
      statusList: [
        { label: '在职', value: '1' },
        { label: '离职', value: '2' },
        { label: '休假', value: '3' }
      ],
      nextId: 6,
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      checkboxConfig: {
        checkField: 'checked'
      },
      footerData: [
        { seq: '合计', name: '280', age: 'xxxx' },
        { seq: '合计', name: '280', age: 'xxxx' }
      ]
    }
  },
  computed: {
    editRowCount() {
      return this.tableData.filter(row => row.isEdit).length
    },
    selectRowCount() {
      return this.tableData.filter(row => row.checked).length
    }
  },
  methods: {
    handleCheckboxChange() {
      console.log('单行勾选事件触发')
    },

    handleCheckboxAll() {
      console.log('全选/取消全选事件触发')
    },

    insertEvent() {
      const newRow = {
        id: this.nextId++,
        name: '',
        age: null,
        email: '',
        role: '',
        date: '',
        status: '1',
        checked: false,
        isEdit: true
      }
      this.tableData.push(newRow)
      this.$nextTick(() => {
        this.$refs.xTable.setActiveRow(newRow)
      })
    },

    removeSelectRow() {
      const selectRecords = this.$refs.xTable.getCheckboxRecords()
      if (selectRecords.length === 0) {
        alert('请先选择要删除的行')
        return
      }
      if (confirm(`确定要删除选中的 ${selectRecords.length} 行数据吗？`)) {
        this.tableData = this.tableData.filter(row => !row.checked)
        alert('删除成功')
      }
    },

    saveData() {
      this.$refs.xTable.validate(valid => {
        if (valid) {
          alert('数据验证通过，保存成功！')
          console.log('保存的数据:', this.tableData)
        } else {
          alert('数据验证失败，请检查输入')
        }
      })
    },

    editRow(row) {
      row.isEdit = true
      this.$nextTick(() => {
        this.$refs.xTable.setActiveRow(row)
      })
    },

    saveRow(row) {
      this.$refs.xTable.validate(row).then(valid => {
        if (valid) {
          row.isEdit = false
          alert('保存成功')
        } else {
          alert('数据验证失败')
        }
      })
    },

    cancelRow(row) {
      row.isEdit = false
      alert('已取消编辑')
    },

    deleteRow(row) {
      if (confirm(`确定要删除 "${row.name}" 这一行数据吗？`)) {
        const index = this.tableData.findIndex(item => item.id === row.id)
        if (index > -1) {
          this.tableData.splice(index, 1)
          alert('删除成功')
        }
      }
    },

    editClosedEvent({ row, column }) {
      const field = column.property
      if (row[field] === '') {
        const originalRow = this.tableData.find(item => item.id === row.id)
        if (originalRow) {
          row[field] = originalRow[field]
        }
      }
    }
  }
}
</script>

<style scoped>
.vxe-table-page {
  padding: 20px;
}

.vxe-table-page h2 {
  color: #42b983;
  margin-bottom: 20px;
}

.toolbar {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.table-container {
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s;
  color: white;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  background: #42b983;
}

.btn-primary:hover {
  background: #389e71;
}

.btn-danger {
  background: #e74c3c;
}

.btn-danger:hover {
  background: #c0392b;
}

.btn-success {
  background: #27ae60;
}

.btn-success:hover {
  background: #219150;
}

.btn-secondary {
  background: #95a5a6;
}

.btn-secondary:hover {
  background: #7f8c8d;
}

.btn-small {
  padding: 5px 10px;
  font-size: 12px;
  margin-right: 5px;
}

.info-panel {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  border-left: 4px solid #42b983;
}

.info-panel h3 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.info-panel p {
  margin: 8px 0;
  color: #666;
}

.tips {
  background: #e8f5e9;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #42b983;
}

.tips h3 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.tips ul {
  list-style: none;
  padding: 0;
}

.tips li {
  padding: 8px 0;
  padding-left: 20px;
  position: relative;
  color: #666;
}

.tips li:before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #42b983;
  font-weight: bold;
}
</style>