import { InspectResultEnum } from "../../../constants/comprehensiveQuery.js";

export function getInspectResultLabel(value) {
  const normalized = String(value ?? "");
  const aliasMap = {
    1: InspectResultEnum.QUALIFIED,
    0: InspectResultEnum.UNQUALIFIED,
  };
  const matchedValue = aliasMap[normalized] || value;
  const option = (InspectResultEnum.options || []).find(
    (item) => String(item.value) === String(matchedValue)
  );
  return option ? option.label : value || "-";
}

export default {
  getInspectResultLabel,
};
