import {
  MaterialTypeEnum,
  InspectResultEnum,
  EntrustTypeEnum,
  RecheckFlagEnum,
} from "@/constants/comprehensiveQuery";

export { MaterialTypeEnum, InspectResultEnum, EntrustTypeEnum, RecheckFlagEnum };

export function getLabelByValue(enumObj, value) {
  const option = (enumObj.options || []).find(
    (item) => String(item.value) === String(value)
  );
  return option ? option.label : value || "-";
}

export function getInspectResultLabel(value) {
  return getLabelByValue(InspectResultEnum, value);
}

export function getEntrustTypeLabel(value) {
  return getLabelByValue(EntrustTypeEnum, value);
}

export function getRecheckFlagLabel(value) {
  return getLabelByValue(RecheckFlagEnum, value);
}
