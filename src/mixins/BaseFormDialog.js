import { hasOwnProperty } from "@/utils/helpers";

/**
 * 基础弹窗 mixin
 */
export const BaseDialog = {
  props: {
    /**
     * 弹窗显隐
     */
    visible: { type: Boolean, required: true },
  },
  data() {
    return {
      title: "",
    };
  },
  provide() {
    return {
      baseDialog: this,
    };
  },
  watch: {
    /**
     * 弹窗打开时回调 onShow
     */
    visible(visible) {
      if (visible) {
        this.$onShow();
      }
    },
  },
  methods: {
    $onShow() {
      this.onShow?.();
    },
    /**
     * 关闭弹窗
     */
    handleClose() {
      this.$emit("update:visible", false);
    },
  },
};

/**
 * 表单弹窗 mixin
 */
export const BaseForm = {
  data() {
    return {
      form: {},
      formLoading: false,
    };
  },
  methods: {
    /**
     * 提交表单
     * 1. 如果存在表单校验，先校验
     * 2. 校验通过后执行 doSave
     * 3. 保存期间显示 loading
     */
    async handleSure() {
      if (
        this.$options.propsData &&
        hasOwnProperty(this.$options.propsData, "visible") &&
        !this.visible
      ) {
        return;
      }

      const next = async () => {
        this.formLoading = true;
        try {
          await this.doSave?.();
        } finally {
          this.formLoading = false;
        }
      };

      if (this.$refs.form) {
        const flag = await new Promise((resolve) => {
          this.$refs.form.validate((valid) => resolve(valid));
        });
        if (flag) {
          await next();
        }
      } else {
        await next();
      }
    },
  },
};

/**
 * 表单弹窗 mixin
 */
export const BaseFormDialog = {
  props: {
    /**
     * 业务数据
     */
    data: { type: [Object, Array] },
  },
  mixins: [BaseDialog, BaseForm],
  methods: {
    $onShow() {
      if (this.data) {
        this.form = JSON.parse(JSON.stringify(this.data));
      }
      this.onShow?.();
      this.$refs.form &&
        this.$nextTick(() => {
          this.$refs.form.clearValidate();
        });
    },
  },
};

/**
 * 表单控制器工厂
 */
export function BaseFormController(prefix) {
  return {
    data() {
      return makeFormController(prefix);
    },
  };
}

BaseFormController.options = {
  data() {
    return makeFormController("");
  },
};

function makeFormController(prefix) {
  const data = {};
  data[prefix + (prefix ? "F" : "f") + "ormVisible"] = false;
  data[prefix + (prefix ? "F" : "f") + "orm"] = {};
  return data;
}
