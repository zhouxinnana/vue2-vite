<template>
  <el-select
    v-model="internalValue"
    v-bind="$attrs"
    v-on="$listeners"
    :filter-method="filterMethod"
    :remote="true"
    :remote-method="filterMethod"
    v-loadmore="loadMore"
    @visible-change="handleVisibleChange"
  >
    <el-option
      v-for="item in displayOptions"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    >
      <slot :item="item">
        <span>{{ item.label }}</span>
      </slot>
    </el-option>
    
    <div v-if="hasMore" class="scroll-loading-tip">加载中...</div>
  </el-select>
</template>

<script>
export default {
  name: 'SelectScroll',
  inheritAttrs: false, // 阻止属性挂载到组件根节点
  props: {
    value: [String, Number, Array],
    options: {
      type: Array,
      default: () => []
    },
    pageSize: {
      type: Number,
      default: 20
    }
  },
  directives: {
    loadmore: {
      bind(el, binding) {
        const selectWrap = el.querySelector('.el-select-dropdown .el-select-dropdown__wrap');
        if (selectWrap) {
          selectWrap.addEventListener('scroll', function () {
            const isBottom = this.scrollHeight - this.scrollTop <= this.clientHeight + 1;
            if (isBottom) {
              binding.value();
            }
          });
        }
      }
    }
  },
  data() {
    return {
      pageIndex: 1,
      queryText: '',
      filteredOptions: [] // 搜索过滤后的缓存数组
    };
  },
  computed: {
    // v-model 同步
    internalValue: {
      get() { return this.value; },
      set(val) { this.$emit('input', val); }
    },
    // 实际渲染的分页数据
    displayOptions() {
      return this.filteredOptions.slice(0, this.pageIndex * this.pageSize);
    },
    // 是否还有下一页
    hasMore() {
      return this.displayOptions.length < this.filteredOptions.length;
    }
  },
  watch: {
    // 监听外部 options 变化，同步更新内部搜索结果
    options: {
      immediate: true,
      handler(val) {
        this.filteredOptions = val || [];
      }
    }
  },
  methods: {
    // 搜索逻辑
    filterMethod(query) {
      this.queryText = query || '';
      this.pageIndex = 1;
      if (this.queryText) {
        this.filteredOptions = this.options.filter(item =>
          item.label.toLowerCase().includes(this.queryText.toLowerCase())
        );
      } else {
        this.filteredOptions = this.options;
      }
    },
    // 加载下一页
    loadMore() {
      if (this.hasMore) {
        this.pageIndex++;
      }
    },
    // 展开/收起回调
    handleVisibleChange(visible) {
      this.$emit('visible-change', visible);
      if (!visible) {
        // 关闭时重置搜索和分页（延迟处理避免视觉闪烁）
        setTimeout(() => {
          this.queryText = '';
          this.filteredOptions = this.options;
          this.pageIndex = 1;
        }, 200);
      }
    }
  }
};
</script>

<style scoped>
.scroll-loading-tip {
  text-align: center;
  color: #c0c4cc;
  font-size: 12px;
  padding: 8px 0;
}
</style>