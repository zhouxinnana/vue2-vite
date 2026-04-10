/**
 * 自动注册全局组件
 * @description 将 components/imc 目录下的所有 .vue 组件自动注册为全局组件
 * @author hk
 */
import Vue from "vue";

// 使用 Vite 的 glob 导入功能，eager: true 表示立即同步导入
const components = import.meta.glob("@/components/imc/*.vue", { eager: true });

export function registerGlobalComponents() {
  if (!components) return;

  Object.values(components).forEach((module) => {
    // 获取组件实例（通常是 export default 导出的内容）
    const component = module.default;

    // 直接使用组件内部定义的 name 属性作为注册名
    if (component && component.name) {
      try {
        Vue.component(component.name, component);
      } catch (error) {
        console.error("注册全局组件失败:", component.name, error);
      }
    } else {
      // 如果组件没有定义 name 属性，则发出警告
      console.warn("组件缺少 name 属性:", module);
    }
  });
}