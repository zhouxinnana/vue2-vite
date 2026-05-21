<template>
  <RawMaterialEntrustDetail
    class="intermediate-entrust-detail"
    :row="row"
    :detail-api="intermediateDetailApi"
    :basic-fields="intermediateBasicInfoFields"
    @back="$emit('back')"
  />
</template>

<script>
import { intermediateDetailApi } from "@/api/trackingOfTestResults/comprehensiveQuery";
import RawMaterialEntrustDetail from "./RawMaterialEntrustDetail.vue";
import { intermediateBasicInfoFields } from "./basicInfo";

export default {
  name: "IntermediateEntrustDetail",
  components: {
    RawMaterialEntrustDetail,
  },
  props: {
    row: {
      type: Object,
      default: () => null,
    },
  },
  data() {
    return {
      intermediateDetailApi,
      intermediateBasicInfoFields,
    };
  },
};
</script>
