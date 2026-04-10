<template><BaseCustomForm v-bind="$attrs" v-on="$listeners"><slot /><template #last><slot name="last" /></template></BaseCustomForm></template>
<script>
import BaseCustomForm from '../../coustom/custom-form/index.vue';
export default { name: 'CustomForm', components: { BaseCustomForm } };
</script>
