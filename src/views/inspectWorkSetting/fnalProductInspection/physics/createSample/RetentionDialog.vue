<template>
  <imc-dialog width="600px" :title="title" :visible.sync="dialogVisible" @close="handleClose">
    <el-form ref="form" size="small" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="到期时间" prop="automaticSampleTime">
        <el-input
          v-model="form.automaticSampleTime"
          class="full-width-field"
          placeholder="请输入到期时间"
          clearable
          @input="handleAutomaticSampleTimeInput"
        >
          <template slot="append">天</template>
        </el-input>
      </el-form-item>
      <el-form-item label="入库位置" prop="location">
        <el-input
          v-model="form.location"
          class="full-width-field"
          placeholder="请输入入库位置"
          clearable
        />
      </el-form-item>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg } from "@/utils";
import { postRetentionSampleApi } from "@/api/inspectWorkSetting/fnalProductInspection/physics/createSample";

export default {
  name: "RetentionDialog",
  mixins: [BaseFormDialog],
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: "留样信息补充",
    },
  },
  data() {
    return {
      form: {
        automaticSampleTime: "",
        location: "",
      },
      rules: {
        automaticSampleTime: [
          { required: true, message: "请输入到期时间", trigger: "blur" },
          { validator: this.validateAutomaticSampleTime, trigger: "blur" },
        ],
        location: [{ required: true, message: "请输入入库位置", trigger: "blur" }],
      },
    };
  },
  methods: {
    onShow() {
      this.form = {
        automaticSampleTime: "",
        location: "",
      };
    },
    handleAutomaticSampleTimeInput(value) {
      this.form.automaticSampleTime = String(value ?? "").replace(/[^\d]/g, "");
    },
    validateAutomaticSampleTime(rule, value, callback) {
      if (value === "" || value === null || value === undefined) {
        callback(new Error("请输入到期时间"));
        return;
      }
      if (!/^\d+$/.test(String(value))) {
        callback(new Error("请输入整数"));
        return;
      }
      if (Number(value) <= 0) {
        callback(new Error("请输入大于0的整数"));
        return;
      }
      callback();
    },
    async doSave() {
      const valid = await new Promise((resolve) => {
        this.$refs.form.validate((value) => resolve(value));
      });
      if (!valid) return;

      let success = false;
      await callWithErrorMsg(
        postRetentionSampleApi,
        {
          ids: this.data.map((e) => e.id),
          rollType: this.data[0]?.rollType,
          location: this.form.location,
          automaticSampleTime: Number(this.form.automaticSampleTime),
        },
        () => {
          success = true;
          this.$message.success("留样成功");
          this.$emit("success");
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

<style scoped>
.full-width-field {
  width: 100%;
}
</style>
