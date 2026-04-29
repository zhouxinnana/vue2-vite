export const taskTabs = [
  { label: "日常任务维护", value: "maintenance" },
  { label: "日常任务记录", value: "records" },
];

export const selectProps = {
  props: {
    value: "value",
    label: "label",
  },
  "popper-append-to-body": false,
};

export default {
  taskTabs,
  selectProps,
};
