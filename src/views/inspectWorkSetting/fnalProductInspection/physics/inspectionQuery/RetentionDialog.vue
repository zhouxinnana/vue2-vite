<template>
  <imc-dialog width="600px" :title="title">
    <el-form ref="form" size="small" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="到期时间" prop="date">
        <el-date-picker
          v-model="form.date"
          :append-to-body="false"
          type="datetimerange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd HH:mm:ss"
        />
      </el-form-item>
      <el-form-item label="留样位置" prop="location">
        <el-select v-model="form.location" placeholder="请选择留样位置">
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
import { postPhysicsInspectionQueryRetentionSampleApi } from "@/api/inspectWorkSetting/fnalProductInspection/physics/inspectionQuery";

export default {
  name: "InspectionWorkRetentionDialog",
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
        location: [{ required: true, message: "请选择留样位置", trigger: "change" }],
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
      return this.userInfo?.userName || "system";
    },
  },
  methods: {
    onShow() {
      this.form = {
        date: [],
        location: "",
      };
    },
    doSave() {
      return callWithErrorMsg(
        postPhysicsInspectionQueryRetentionSampleApi,
        {
          ids: this.data.map((item) => item.id),
          location: this.form.location,
          expireTime: this.form.date,
          operator: this.userName,
        },
        () => {
          this.$message.success("留样成功");
          this.$emit("success");
          this.handleClose();
        },
      );
    },
  },
};
</script>

<style scoped></style>

