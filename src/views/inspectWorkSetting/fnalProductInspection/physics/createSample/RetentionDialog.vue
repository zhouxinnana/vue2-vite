<template>
  <imc-dialog width="600px" :title="title" :visible.sync="dialogVisible" @close="handleClose">
    <el-form ref="form" size="small" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="到期时间" prop="date">
        <el-date-picker
          :append-to-body="false"
          v-model="form.date"
          type="datetimerange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd HH:mm:ss"
        />
      </el-form-item>
      <el-form-item label="入库位置" prop="location">
        <el-select v-model="form.location" placeholder="请选择入库位置">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
    </el-form>

  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg } from "@/utils";
import { postRetentionSampleApi } from "@/api/inspectWorkSetting/finalProductInspectionSamples";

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
  inject: ["userInfo"],
  data() {
    return {
      form: {
        date: [],
        location: "",
      },
      rules: {
        date: [{ required: true, message: "请选择到期时间", trigger: "change" }],
        location: [{ required: true, message: "请选择入库位置", trigger: "change" }],
      },
      options: [
        { value: "top", label: "上层" },
        { value: "middle", label: "中层" },
        { value: "bottom", label: "下层" },
      ],
    };
  },
  computed: {
    userName() {
      return this.userInfo?.userName;
    },
  },
  methods: {
    onShow() {},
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
          estimatedOutBoundTime: this.form.date?.[1] || this.form.date?.[0] || "",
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

<style scoped></style>

