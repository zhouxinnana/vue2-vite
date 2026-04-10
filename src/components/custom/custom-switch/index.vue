<template>
  <el-switch
    v-bind="$attrs"
    :value="value"
    @input="$emit('input', $event)"
    @change="$emit('change', $event)"
  />
</template>
<script>
export default {
  name: 'CustomSwitch',
  props: {
    value: {
      type: [Boolean, String, Number],
      default: false,
    },
  },
};
</script>
