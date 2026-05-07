<template>
  <imc-dialog width="560px" :title="title">
    <el-form ref="form" size="small" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="制样编码">
        <el-input type="textarea" :rows="2" :value="sampleCodes" disabled />
      </el-form-item>
      <el-form-item label="留样时长(天)" prop="retentionDuration">
        <el-input-number
          v-model="form.retentionDuration"
          :min="1"
          :step="1"
          controls-position="right"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="留样位置" prop="location">
        <el-select v-model="form.location" placeholder="请选择留样位置" style="width: 100%">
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
import { RETENTION_LOCATION_OPTIONS } from "@/constants/inspectionWork.js";
import { postPhysicsInspectionWorkRetentionSampleApi } from "@/api/inspectWorkSetting/fnalProductInspection/physics/heatRollInspectionWork";

export default {
  name: "InspectionWorkRetentionDialog",
  mixins: [BaseFormDialog],
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    rollType: {
      type: [String, Number],
      default: "",
    },
    title: {
      type: String,
      default: "留样",
    },
  },
  data() {
    return {
      form: {
        retentionDuration: null,
        location: "",
      },
      rules: {
        retentionDuration: [{ required: true, message: "请输入留样时长", trigger: "change" }],
        location: [{ required: true, message: "请选择留样位置", trigger: "change" }],
      },
      options: RETENTION_LOCATION_OPTIONS,
    };
  },
  computed: {
    sampleCodes() {
      return this.data
        .map((item) => item.samplePreparationCode || item.makeCode || item.coilNumber || item.makeNo || item.entrustmentCode || item.entrustCode || item.id)
        .filter(Boolean)
        .join("、");
    },
  },
  methods: {
    onShow() {
      this.form = {
        retentionDuration: null,
        location: "",
      };
    },
    doSave() {
      return callWithErrorMsg(
        postPhysicsInspectionWorkRetentionSampleApi,
        {
          rollType: this.rollType,
          ids: this.data.map((item) => item.id),
          retentionDuration: this.form.retentionDuration,
          location: this.form.location,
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
