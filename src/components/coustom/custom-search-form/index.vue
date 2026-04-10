<!--
 * @Author: 邓滔
 * @LastEditors: 最后更新作者
 * @FileDescription: 自定义搜索表单组件
-->
<template>
  <div
    :class="{ 'is-unfold': isUnfold }"
    class="custom-search-form"
    @submit.prevent="$emit('search')"
  >
    <!-- form 组件 -->
    <customForm
      v-bind="$attrs"
      :columns="columns"
      @change="$emit('change', $event)"
    >
      <template #[item]="data" v-for="item in Object.keys($slots)">
        <slot :name="item" :data="data"></slot>
      </template>
    </customForm>

    <div class="custom-search-form-controls">
      <el-button type="primary" @click="$emit('search')">查询</el-button>
      <el-button @click="$emit('reset')">重置</el-button>

      <el-button v-if="unfold || showUnfold" type="text" @click="handleUnfold">
        {{ unfoldString }}
        <i :class="unfoldIcon" />
      </el-button>
    </div>
  </div>
</template>

<script>
import customForm from "@/components/custom/custom-form/index.vue";

export default {
  name: "CustomSearchForm",
  components: {
    customForm,
  },
  props: {
    columns: {
      type: Array,
      default: () => [],
    },
    unfold: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      isUnfold: false,
    };
  },
  computed: {
    // isUnfold() {
    //   return false;
    // },
    unfoldString() {
      return this.isUnfold ? "展开" : "收起";
    },
    unfoldIcon() {
      return this.isUnfold ? "el-icon-arrow-down" : "el-icon-arrow-up";
    },
    showUnfold() {
      return (
        this.columns.filter((col) => !col.isHide || col.isHide === undefined)
          .length > 3
      );
    },
  },
  methods: {
    handleUnfold() {
      this.isUnfold = !this.isUnfold;
    },
  },
};
</script>

<style scoped lang="scss">
.custom-search-form {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr auto;

  .custom-search-form-controls {
    padding-left: 20px;
  }
}

::v-deep {
  .el-form-item {
    margin-bottom: 12px;
  }
}

.is-unfold {
  height: 44px;
  overflow: hidden;
}
</style>