<template>
  <imc-dialog
    width="560px"
    :title="dialogTitle"
    class="role-dialog"
    destroy-on-close
  >
    <el-form
      ref="form"
      :model="form"
      :rules="rules"
      label-width="82px"
      size="small"
      class="role-form"
      v-loading="formLoading"
    >
      <el-row :gutter="16">
        <el-col
          v-for="column in formColumns"
          :key="column.prop"
          :span="column.span || 12"
        >
          <el-form-item
            :label="column.label"
            :prop="column.prop"
            :required="column.required"
          >
            <template v-if="column.type === 'select'">
              <el-select
                v-model="form[column.prop]"
                style="width: 100%"
                :clearable="column.attrs.clearable !== false"
                :filterable="!!column.attrs.filterable"
                :placeholder="column.attrs.placeholder"
                :popper-append-to-body="false"
              >
                <el-option
                  v-for="item in column.attrs.options || []"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </template>

            <template v-else-if="column.type === 'textarea'">
              <el-input
                v-model.trim="form[column.prop]"
                type="textarea"
                style="width: 100%"
                :rows="column.attrs.rows || 3"
                :resize="column.attrs.resize || 'none'"
                :maxlength="column.attrs.maxlength"
                :placeholder="column.attrs.placeholder"
                :clearable="column.attrs.clearable !== false"
              />
            </template>

            <template v-else>
              <el-input
                v-model.trim="form[column.prop]"
                style="width: 100%"
                :maxlength="column.attrs.maxlength"
                :placeholder="column.attrs.placeholder"
                :clearable="column.attrs.clearable !== false"
              />
            </template>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg } from "@/utils";
import {
  createDefaultRoleForm,
} from "@/constants/roleManagement";
import { createFormColumns } from "./data";
import { saveRoleApi } from "@/api/systemManagement/roleManagement";

function clonePlain(value) {
  return JSON.parse(JSON.stringify(value ?? {}));
}

export default {
  name: "RoleManagementDlg",
  mixins: [BaseFormDialog],
  props: {
    mode: {
      type: String,
      default: "add",
    },
  },
  data() {
    return {
      form: createDefaultRoleForm(),
      formColumns: createFormColumns(),
    };
  },
  computed: {
    dialogTitle() {
      return this.mode === "edit" ? "编辑角色" : "新增角色";
    },
    rules() {
      return {
        roleName: [
          { required: true, message: "请输入角色名称", trigger: "blur" },
        ],
        roleCode: [
          { required: true, message: "请输入角色编码", trigger: "blur" },
        ],
        status: [
          { required: true, message: "请选择状态", trigger: "change" },
        ],
      };
    },
  },
  methods: {
    onShow() {
      this.form = {
        ...createDefaultRoleForm(),
        ...clonePlain(this.form),
      };

      this.$nextTick(() => {
        if (this.$refs.form) {
          this.$refs.form.clearValidate();
        }
      });
    },
    async doSave() {
      const payload = clonePlain(this.form);
      await callWithErrorMsg(saveRoleApi, payload, () => {});
      this.$message.success(this.mode === "edit" ? "编辑成功" : "新增成功");
      this.$emit("success");
      this.handleClose();
    },
  },
};
</script>

<style scoped lang="scss">
.role-form {
  min-width: 0;
}
</style>
