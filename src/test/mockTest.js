/**
 * 测试 mock 接口
 * 验证从请求发起、mock 拦截到响应接收的完整链路
 */

import {
  getCreateSampleListApi,
  getCreateSampleDetailApi,
  batchReturnCreateSampleApi,
  batchCreateSampleApi,
  retainSampleApi,
  getAllProject,
  completeSmallSampleApi
} from '@/api/createSample'

// TODO
// 测试函数
async function testMockApi() {
  console.log('开始测试 mock 接口...')

  try {
    // 测试 1: 获取接样清单表格数据接口
    console.log('\n1. 测试 getCreateSampleListApi...')
    const listResult = await getCreateSampleListApi({ page: 1, pageSize: 10 })
    console.log('结果:', listResult)

    // 测试 2: 根据接样id获取子表格数据接口
    console.log('\n2. 测试 getCreateSampleDetailApi...')
    const detailResult = await getCreateSampleDetailApi(1)
    console.log('结果:', detailResult)

    // 测试 3: 批量退回接样接口
    console.log('\n3. 测试 batchReturnCreateSampleApi...')
    const batchReturnResult = await batchReturnCreateSampleApi([1, 2, 3])
    console.log('结果:', batchReturnResult)

    // 测试 4: 批量接样接口
    console.log('\n4. 测试 batchCreateSampleApi...')
    const batchCreateResult = await batchCreateSampleApi([4, 5, 6])
    console.log('结果:', batchCreateResult)

    // 测试 5: 留样接口
    console.log('\n5. 测试 retainSampleApi...')
    const retainResult = await retainSampleApi({ sampleId: 1, retainReason: '测试留样' })
    console.log('结果:', retainResult)

    // 测试 6: 查询所有项目
    console.log('\n6. 测试 getAllProject...')
    const projectResult = await getAllProject({ name: '测试项目' })
    console.log('结果:', projectResult)

    // 测试 7: 小样完成接口
    console.log('\n7. 测试 completeSmallSampleApi...')
    const completeResult = await completeSmallSampleApi({ sampleId: 1, status: 'completed' })
    console.log('结果:', completeResult)

    console.log('\n所有接口测试完成！')
  } catch (error) {
    console.error('测试过程中出现错误:', error)
  }
}

// 导出测试函数
export { testMockApi }

// 如果直接运行此文件，则执行测试
if (import.meta.url === `file://${process.argv[1]}`) {
  testMockApi()
}