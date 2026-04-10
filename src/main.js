/*
 * @Author: zhouxin zhouxinnana@gmail.com
 * @Date: 2026-02-02 15:13:15
 * @LastEditors: zhouxin zhouxinnana@gmail.com
 * @LastEditTime: 2026-04-09 18:01:04
 * @FilePath: \vue2-vite\src\main.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import Vue from "vue";
import { createPinia, PiniaVuePlugin } from "pinia";
Vue.use(PiniaVuePlugin);
import pinia from "./stores";
import 'vxe-pc-ui/lib/style.css'; // 图片中为 es/style.css
// import "@/styles/ele/index.scss";
// import "@/styles/index.scss";
import "element-ui/lib/theme-chalk/index.css";
import App from "./App.vue";
import router from "./router";
import ElementUI from "element-ui";
import { registerGlobalComponents } from "@/components/index.js";
import { setupGlobDirectives } from "@/directives/index";
import VxeUI from 'vxe-pc-ui';
import VxeUITable from "vxe-table";
import "vxe-table/lib/style.css"; // 图片中为 es/style.css
// import "@/assets/main.css";

// 完整注册 vxe-table 和 vxe-pc-ui
Vue.use(VxeUI);
Vue.use(VxeUITable);

Vue.use(ElementUI, {
  size: "small",
});
registerGlobalComponents();

Vue.config.warnHandler = () => {
  // 忽略警告`
  return null;
};
setupGlobDirectives(Vue);

// 3. 显式开启调试 (放在 new Vue 之前)
if (process.env.NODE_ENV === "development") {
  Vue.config.devtools = true;
  // 核心：强制注入 Hook
  const win = window;
  if (win.__VUE_DEVTOOLS_GLOBAL_HOOK__) {
    win.__VUE_DEVTOOLS_GLOBAL_HOOK__.Vue = Vue;
  }
}

new Vue({
  router,
  pinia: pinia,
  render: (h) => h(App),
}).$mount("#app");