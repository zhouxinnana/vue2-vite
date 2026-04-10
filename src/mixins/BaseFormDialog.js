import { hasOwnProperty } from "@/utils/helpers";

/**
 * 基础弹窗 Mixin
 */
export const BaseDialog = {
  props: {
    /**
     * @type boolean
     * @description 控制显示隐藏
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
     * @description 统一控制显示隐藏的逻辑 显示时的额外操作（如设置弹窗标题等）由业务组件定义 onShow 方法实现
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
     * @description 统一弹窗关闭方法
     */
    handleClose() {
      this.$emit("update:visible", false);
    },
  },
};

/**
 * 基础表单 Mixin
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
     * @description 统一表单验证 表单保存方法 doSave 由业务组件实现
     */
    handleSure() {
      // 弹窗里面必须是 visible true 才执行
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
          this.doSave();
        } finally {
          this.formLoading = false;
        }
      };

      if (this.$refs.form) {
        console.log(123);
        this.$refs.form.validate(async (flag) => {
          if (flag) {
            next();
          }
        });
      } else {
        console.log(456);
        next();
      }
    },
  },
};

/**
 * @description 弹窗表单的 mixin
 */
export const BaseFormDialog = {
  props: {
    /**
     * @type Object
     * @description 只用于接收表单数据 其他数据在具体业务组件里定义 props 接收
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
 * @description 弹窗表单宿主父组件的控制器 mixin 用于控制弹窗表单的显示隐藏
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