<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script>
import { MessageBox } from 'element-ui';
export default {
    data() {
        const sexEditRender = {
            name: 'ElSelect',
            options: [
                { label: '男', value: '1' },
                { label: '女', value: '0' }
            ]
        };
        const sexListEditRender = {
            name: 'ElSelect',
            props: {
                multiple: true
            },
            options: [
                { label: '男', value: '1' },
                { label: '女', value: '0' }
            ],
            events: {
                change(cellParams, eventParams) {
                    const { row, column } = cellParams;
                    console.log('change', row, column.field, eventParams);
                }
            }
        };
        const allList = [
            { label: '前端', value: '前端' },
            { label: '后端', value: '后端' },
            { label: '测试', value: '测试' },
            { label: '产品经理', value: '产品经理' }
        ];
        const roleEditRender = {
            name: 'ElSelect',
            options: [],
            props: {
                remote: true,
                loading: false,
                filterable: true,
                remoteShowSuffix: true,
                remoteMethod(query) {
                    if (query) {
                        roleEditRender.props.loading = true;
                        setTimeout(() => {
                            roleEditRender.props.loading = false;
                            roleEditRender.options = allList.filter((item) => {
                                return item.label.toLowerCase().includes(query.toLowerCase());
                            });
                        }, 200);
                    }
                    else {
                        roleEditRender.options = [];
                    }
                }
            }
        };
        const gridOptions = {
            border: true,
            showOverflow: true,
            keepSource: true,
            editConfig: {
                trigger: 'click',
                mode: 'row'
            },
            editRules: {
                sex: [
                    { required: true, content: '请输入' }
                ],
                sexList: [
                    { required: true, type: 'array', content: '请输入' }
                ]
            },
            columns: [
                { type: 'checkbox', width: 60 },
                { type: 'seq', title: 'Number', width: 80 },
                { field: 'name', title: 'Name', minWidth: 140, editRender: { name: 'ElInput' } },
                { field: 'sex', title: '下拉框', width: 140, editRender: sexEditRender },
                { field: 'sexList', title: '下拉框多选', width: 200, editRender: sexListEditRender },
                { field: 'role', title: '远程搜索', width: 140, editRender: roleEditRender }
            ],
            data: [
                { id: 10001, name: 'Test1', role: '前端', sex: '1', sexList: [] },
                { id: 10002, name: 'Test2', role: '后端', sex: '', sexList: ['0', '1'] },
                { id: 10002, name: 'Test3', role: '', sex: '', sexList: ['0'] }
            ]
        };
        return {
            gridOptions,
            sexEditRender,
            sexListEditRender,
            roleEditRender,
            allList
        };
    },
    methods: {
        async insertEvent() {
            const $grid = this.$refs.gridRef;
            if ($grid) {
                const record = {
                    nickname: ''
                };
                const { row: newRow } = await $grid.insert(record);
                $grid.setEditRow(newRow);
            }
        },
        saveEvent() {
            const $grid = this.$refs.gridRef;
            if ($grid) {
                const { insertRecords, removeRecords, updateRecords } = $grid.getRecordset();
                if (insertRecords.length || removeRecords.length || updateRecords.length) {
                    MessageBox.alert(`insertRecords=${insertRecords.length}; removeRecords=${removeRecords.length}; updateRecords=${updateRecords.length}`);
                }
                else {
                    MessageBox.alert('数据未改动！');
                }
            }
        }
    }
};
</script>
