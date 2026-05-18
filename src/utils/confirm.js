import { MessageBox, Message } from 'element-ui';

/**
 * 封装一个带加载状态的确认框
 * @param {string} message - 提示信息
 * @param {Function} submit - 提交时执行的异步函数
 * @param {Object} options - MessageBox 的其他选项
 */
export function confirm(message = "确认删除？", submit = () => {}, options = {}) {
  let isLoading = false;

  return MessageBox({
    title: "提示",
    message: message,
    showCancelButton: true,
    showConfirmButton: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    closeOnClickModal: false,
    closeOnPressEscape: false,
    beforeClose: async (action, instance, done) => {
      if (action === 'confirm') {
        if (isLoading) return;

        isLoading = true;
        instance.confirmButtonLoading = true;
        instance.confirmButtonText = '加载中...';

        try {
          await submit();
          done();
        } catch (error) {
          console.error("操作失败:", error);
          Message.error(error.message || "操作失败");
        } finally {
          isLoading = false;
          instance.confirmButtonLoading = false;
          instance.confirmButtonText = '确定';
        }
      } else {
        done();
      }
    },
    ...options
  }).catch(() => {
    console.info('用户取消了操作');
  });
}
