<!--
 * @Author: zhouxin zhouxinnana@gmail.com
 * @Date: 2026-03-24 09:09:57
 * @LastEditors: zhouxin zhouxinnana@gmail.com
 * @LastEditTime: 2026-03-24 11:11:05
 * @FilePath: \vue2-vite\src\views\EmptyPage.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div style="padding: 50px;">
    <h3>大数据量滚动下拉框</h3>
    
    <select-scroll
      v-model="selected"
      :options="hugeData"
      placeholder="请选择（支持搜索）"
      clearable
      filterable
      multiple
      style="width: 300px;"
      @change="handleSelectChange"
    >
      <template v-slot="{ item }">
        <i class="el-icon-user"></i>
        <span style="margin-left: 8px">{{ item.label }}</span>
      </template>
    </select-scroll>
  </div>
</template>

<script>
import SelectScroll from '@/components/SelectScroll.vue';

export default {
  components: { SelectScroll },
  data() {
    return {
      selected: '',
      hugeData: [] // 存放 2000+ 条数据
    };
  },
  created() {
    // 模拟 2000 条数据
    this.hugeData = Array.from({ length: 2000 }, (_, i) => ({
      label: `选项名称-${i + 1}`,
      value: i + 1
    }));
  },
  methods: {
    handleSelectChange(val) {
      console.log('当前选中值:', val);
    }
  }
};
</script>