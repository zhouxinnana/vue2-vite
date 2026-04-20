<template>
  <imc-dialog
    width="930px"
    :title="title"
    :visible.sync="dialogVisible"
    :use-footer="false"
    @close="handleClose"
  >
    <div class="import-dialog">
      <div class="import-tip">
        <span>请下载表格模板，按格式修改后导入</span>
        <el-button type="primary" size="small" class="download-btn" @click="handleDownloadTemplate">
          <i class="el-icon-download"></i>
          下载模板
        </el-button>
      </div>

      <el-upload
        ref="uploadRef"
        class="import-upload"
        drag
        :action="uploadAction"
        :auto-upload="false"
        :limit="1"
        :show-file-list="false"
        accept=".xls,.xlsx"
        :on-change="handleFileChange"
        :on-remove="handleFileRemove"
        :before-upload="beforeUpload"
      >
        <div class="upload-panel">
          <div class="upload-icon">
            <i class="el-icon-upload2"></i>
          </div>
          <div class="upload-main">
            <span class="upload-text">
              将文件拖拽至此区域，或
              <em>点击上传</em>
            </span>
            <span class="upload-hint">仅支持扩展名：xls、xlsx文件</span>
            <span v-if="fileName" class="upload-file-name">已选择：{{ fileName }}</span>
          </div>
        </div>
      </el-upload>
    </div>
  </imc-dialog>
</template>

<script>
export default {
  name: "PendingSamplesImportDialog",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "导入",
    },
  },
  data() {
    return {
      uploadAction: "",
      fileName: "",
    };
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(value) {
        this.$emit("update:visible", value);
      },
    },
  },
  watch: {
    visible(value) {
      if (value) {
        this.fileName = "";
      }
    },
  },
  methods: {
    handleDownloadTemplate() {
      this.$message.info("模板下载功能暂未接入");
    },
    beforeUpload(file) {
      const isExcel = /\.(xls|xlsx)$/i.test(file.name);
      if (!isExcel) {
        this.$message.warning("仅支持上传 xls、xlsx 文件");
        return false;
      }
      return true;
    },
    handleFileChange(file) {
      const currentFile = file?.raw || file;
      if (!currentFile) {
        this.fileName = "";
        return;
      }
      const isExcel = /\.(xls|xlsx)$/i.test(currentFile.name);
      if (!isExcel) {
        this.$message.warning("仅支持上传 xls、xlsx 文件");
        this.fileName = "";
        this.$refs.uploadRef?.clearFiles();
        return;
      }
      this.fileName = currentFile.name || "";
    },
    handleFileRemove() {
      this.fileName = "";
    },
    handleClose() {
      this.fileName = "";
      this.$emit("update:visible", false);
      this.$emit("close");
    },
  },
};
</script>

<style scoped lang="scss">
.import-dialog {
  padding: 6px 0 10px;
}

.import-tip {
  height: 58px;
  background: #f5f6fa;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  color: #6b7280;
  border-radius: 2px;
  font-size: 14px;
}

.download-btn {
  min-width: 112px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.import-upload {
  margin-top: 8px;
  width: 100%;
}

.import-upload::v-deep .el-upload,
.import-upload::v-deep .el-upload-dragger {
  width: 100%;
}

.import-upload::v-deep .el-upload-dragger {
  height: 300px;
  border: 1px dashed #c8ccd6;
  border-radius: 0;
  background: #fff;
}

.upload-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #6b7280;
}

.upload-icon {
  width: 56px;
  height: 56px;
  margin-bottom: 14px;
  color: #6f7dff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 54px;
  line-height: 1;
}

.upload-main {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.upload-text {
  font-size: 18px;
  color: #303133;

  em {
    color: #6f7dff;
    font-style: normal;
  }
}

.upload-hint {
  font-size: 14px;
  color: #909399;
}

.upload-file-name {
  font-size: 13px;
  color: #6f7dff;
}

.import-dialog::v-deep .el-dialog__header {
  padding: 0 20px;
  height: 44px;
  line-height: 44px;
  background: linear-gradient(90deg, #6d78ff 0%, #7482ff 100%);
}

.import-dialog::v-deep .el-dialog__title {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
}

.import-dialog::v-deep .el-dialog__headerbtn {
  top: 10px;
  right: 14px;
}

.import-dialog::v-deep .el-dialog__close {
  color: #fff;
  font-size: 22px;
}

.import-dialog::v-deep .el-dialog__body {
  padding: 28px 18px 34px;
}
</style>
