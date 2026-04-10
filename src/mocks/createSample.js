/**
 * createSample 接口的 mock 数据
 * 按照功能模块组织
 * 包含全局数据管理、字典数据结构和数据操作接口
 */

// ==================== 字典数据定义 ====================

const DICTIONARIES = {
  sampleType: [
    { name: '原材料', code: 'raw_material' },
    { name: '半成品', code: 'semi_finished' },
    { name: '成品', code: 'finished_product' }
  ],
  sampleStatus: [
    { name: '待接样', code: 'pending' },
    { name: '已接样', code: 'received' },
    { name: '检测中', code: 'testing' },
    { name: '已完成', code: 'completed' },
    { name: '已退回', code: 'returned' }
  ],
  projectType: [
    { name: '研发项目', code: 'rd_project' },
    { name: '生产项目', code: 'production_project' }
  ],
  projectStatus: [
    { name: '进行中', code: 'ongoing' },
    { name: '已完成', code: 'completed' },
    { name: '暂停', code: 'paused' }
  ],
  testResult: [
    { name: '合格', code: 'qualified' },
    { name: '不合格', code: 'unqualified' },
    { name: '待检测', code: 'pending' }
  ]
}

// ==================== 全局数据存储 ====================

class GlobalDataManager {
  constructor() {
    this._data = {
      samples: [],
      projects: [],
      retains: [],
      completes: []
    }
    this._lock = false
    this._initializeData()
  }

  _initializeData() {
    this._data.projects = [
      { id: 1, projectCode: 'PROJ001', projectName: '测试项目A', projectType: DICTIONARIES.projectType[0], status: DICTIONARIES.projectStatus[0], createTime: '2024-01-01 09:00:00', manager: '张经理' },
      { id: 2, projectCode: 'PROJ002', projectName: '测试项目B', projectType: DICTIONARIES.projectType[1], status: DICTIONARIES.projectStatus[0], createTime: '2024-01-05 10:00:00', manager: '李经理' },
      { id: 3, projectCode: 'PROJ003', projectName: '测试项目C', projectType: DICTIONARIES.projectType[0], status: DICTIONARIES.projectStatus[1], createTime: '2023-12-01 11:00:00', manager: '王经理' },
      { id: 4, projectCode: 'PROJ004', projectName: '测试项目D', projectType: DICTIONARIES.projectType[1], status: DICTIONARIES.projectStatus[0], createTime: '2024-01-10 14:00:00', manager: '赵经理' },
      { id: 5, projectCode: 'PROJ005', projectName: '测试项目E', projectType: DICTIONARIES.projectType[0], status: DICTIONARIES.projectStatus[2], createTime: '2023-11-20 15:00:00', manager: '刘经理' }
    ]
    
    for (let i = 1; i <= 100; i++) {
      this._data.samples.push({
        id: i,
        sampleCode: `SAMPLE${String(i).padStart(6, '0')}`,
        sampleName: `测试样品${i}`,
        projectName: '测试项目A',
        projectCode: 'PROJ001',
        sampleType: DICTIONARIES.sampleType[i % 3],
        sampleStatus: DICTIONARIES.sampleStatus[i % 5],
        submitTime: '2024-01-15 10:30:00',
        submitUser: '张三',
        department: '研发部',
        remark: '备注信息',
        testItems: [
          { id: 1, itemName: '外观检查', testStandard: 'GB/T 1234-2020', testMethod: '目测法', testResult: DICTIONARIES.testResult[0], tester: '李四', testTime: '2024-01-16 14:20:00' },
          { id: 2, itemName: '尺寸测量', testStandard: 'GB/T 5678-2021', testMethod: '卡尺测量', testResult: DICTIONARIES.testResult[0], tester: '王五', testTime: '2024-01-16 15:30:00' },
          { id: 3, itemName: '硬度测试', testStandard: 'GB/T 9012-2019', testMethod: '洛氏硬度计', testResult: DICTIONARIES.testResult[2], tester: '', testTime: '' }
        ],
        attachments: [
          { id: 1, fileName: '样品照片.jpg', fileSize: '1.2MB', uploadTime: '2024-01-15 10:35:00', uploader: '张三' },
          { id: 2, fileName: '检测报告.pdf', fileSize: '2.5MB', uploadTime: '2024-01-16 16:00:00', uploader: '李四' }
        ]
      })
    }
  }

  _acquireLock() {
    while (this._lock) {
      throw new Error('数据操作正在进行中，请稍后重试')
    }
    this._lock = true
  }

  _releaseLock() {
    this._lock = false
  }

  getData() {
    return JSON.parse(JSON.stringify(this._data))
  }

  getSamples(filter = {}) {
    let samples = [...this._data.samples]
    
    if (filter.sampleStatus) {
      samples = samples.filter(s => s.sampleStatus.code === filter.sampleStatus)
    }
    if (filter.projectCode) {
      samples = samples.filter(s => s.projectCode === filter.projectCode)
    }
    
    return samples
  }

  getSampleById(id) {
    return this._data.samples.find(s => s.id === Number(id))
  }

  getProjects(filter = {}) {
    let projects = [...this._data.projects]
    
    if (filter.name) {
      projects = projects.filter(p => 
        p.projectName.includes(filter.name) || 
        p.projectCode.includes(filter.name)
      )
    }
    if (filter.status) {
      projects = projects.filter(p => p.status.code === filter.status)
    }
    
    return projects
  }

  markAsComplete(sampleId, status = 'completed') {
    this._acquireLock()
    try {
      const sample = this._data.samples.find(s => s.id === Number(sampleId))
      if (!sample) {
        throw new Error('样品不存在')
      }
      
      const statusDict = DICTIONARIES.sampleStatus.find(s => s.code === status)
      if (!statusDict) {
        throw new Error('无效的状态值')
      }
      
      sample.sampleStatus = statusDict
      const completeRecord = {
        completeId: Date.now(),
        sampleId: Number(sampleId),
        status: statusDict,
        completeTime: new Date().toLocaleString('zh-CN'),
        completeUser: '当前用户'
      }
      this._data.completes.push(completeRecord)
      
      return completeRecord
    } finally {
      this._releaseLock()
    }
  }

  markAsRetained(sampleId, retainReason) {
    this._acquireLock()
    try {
      const sample = this._data.samples.find(s => s.id === Number(sampleId))
      if (!sample) {
        throw new Error('样品不存在')
      }
      
      const retainRecord = {
        retainId: Date.now(),
        sampleId: Number(sampleId),
        retainReason,
        retainTime: new Date().toLocaleString('zh-CN'),
        retainUser: '当前用户'
      }
      this._data.retains.push(retainRecord)
      
      return retainRecord
    } finally {
      this._releaseLock()
    }
  }

  batchReceive(sampleIds) {
    this._acquireLock()
    try {
      const results = {
        successCount: 0,
        failedCount: 0,
        failedIds: [],
        successIds: []
      }
      
      sampleIds.forEach(id => {
        const sample = this._data.samples.find(s => s.id === Number(id))
        if (sample && sample.sampleStatus.code === 'pending') {
          sample.sampleStatus = DICTIONARIES.sampleStatus[1]
          results.successCount++
          results.successIds.push(id)
        } else {
          results.failedCount++
          results.failedIds.push(id)
        }
      })
      
      return results
    } finally {
      this._releaseLock()
    }
  }

  batchReturn(sampleIds) {
    this._acquireLock()
    try {
      const results = {
        successCount: 0,
        failedCount: 0,
        failedIds: [],
        successIds: []
      }
      
      sampleIds.forEach(id => {
        const sample = this._data.samples.find(s => s.id === Number(id))
        if (sample) {
          sample.sampleStatus = DICTIONARIES.sampleStatus[4]
          results.successCount++
          results.successIds.push(id)
        } else {
          results.failedCount++
          results.failedIds.push(id)
        }
      })
      
      return results
    } finally {
      this._releaseLock()
    }
  }

  getDictionary(dictName) {
    return DICTIONARIES[dictName] || []
  }

  updateDictionary(dictName, items) {
    if (!DICTIONARIES[dictName]) {
      throw new Error(`字典 ${dictName} 不存在`)
    }
    
    if (!Array.isArray(items)) {
      throw new Error('字典数据必须是数组')
    }
    
    items.forEach(item => {
      if (!item.name || !item.code) {
        throw new Error('字典项必须包含 name 和 code 属性')
      }
    })
    
    DICTIONARIES[dictName] = items
    return DICTIONARIES[dictName]
  }

  addDictionaryItem(dictName, item) {
    if (!DICTIONARIES[dictName]) {
      throw new Error(`字典 ${dictName} 不存在`)
    }
    
    if (!item.name || !item.code) {
      throw new Error('字典项必须包含 name 和 code 属性')
    }
    
    DICTIONARIES[dictName].push(item)
    return DICTIONARIES[dictName]
  }

  reset() {
    this._acquireLock()
    try {
      this._data = {
        samples: [],
        projects: [],
        retains: [],
        completes: []
      }
      this._initializeData()
    } finally {
      this._releaseLock()
    }
  }
}

const dataManager = new GlobalDataManager()

// ==================== 工具函数 ====================

function generateTraceId() {
  const fileId = Date.now() + '_' + Math.random().toString(36).substr(2, 9)
  return `upload-trace-${fileId}`
}

function createResponse(data = {}, message = '操作成功') {
  return {
    code: '200',
    message,
    traceId: generateTraceId(),
    possibleReason: null,
    suggestMeasure: null,
    data,
    success: true
  }
}

function createErrorResponse(message = '操作失败', code = '500') {
  return {
    code,
    message,
    traceId: generateTraceId(),
    possibleReason: null,
    suggestMeasure: null,
    data: null,
    success: false
  }
}

// ==================== Mock 接口定义 ====================

const mock = [
  // 获取接样清单表格数据接口
  {
    url: '/mocks/web/createSample/getList',
    method: 'post',
    response: ({ body }) => {
      try {
        const { pageNum = 1, pageSize = 10, sampleStatus, projectCode } = body || {}
        const allSamples = dataManager.getSamples({ sampleStatus, projectCode })
        const total = allSamples.length
        const startIndex = (pageNum - 1) * pageSize
        const endIndex = startIndex + pageSize
        const list = allSamples.slice(startIndex, endIndex)
        
        return createResponse({
          list,
          total,
          page: pageNum,
          pageSize
        })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  },

  // 根据接样id获取子表格数据接口
  {
    url: '/mocks/web/createSample/getDetail/:id',
    method: 'get',
    response: ({ params }) => {
      try {
        const id = params.id
        const detail = dataManager.getSampleById(id)
        
        if (!detail) {
          return createErrorResponse('样品不存在', '404')
        }
        
        return createResponse({ detail })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  },

  // 批量退回接样接口
  {
    url: '/mocks/web/createSample/batchReturn',
    method: 'post',
    response: ({ body }) => {
      try {
        const ids = body || []
        const result = dataManager.batchReturn(ids)
        
        return createResponse({
          ...result,
          message: `成功退回 ${result.successCount} 条接样记录`
        })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  },

  // 批量接样接口
  {
    url: '/mocks/web/createSample/batchCreate',
    method: 'post',
    response: ({ body }) => {
      try {
        const ids = body || []
        const result = dataManager.batchReceive(ids)
        
        return createResponse({
          ...result,
          message: `成功接样 ${result.successCount} 条记录`
        })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  },

  // 留样接口
  {
    url: '/mocks/web/createSample/retainSample',
    method: 'post',
    response: ({ body }) => {
      try {
        const { sampleId, retainReason } = body || {}
        
        if (!sampleId) {
          return createErrorResponse('样品ID不能为空', '400')
        }
        
        const result = dataManager.markAsRetained(sampleId, retainReason)
        
        return createResponse({
          ...result,
          message: '留样成功'
        })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  },

  // 查询所有项目
  {
    url: '/mocks/web/createSample/getAllProject',
    method: 'post',
    response: ({ body }) => {
      try {
        const { name, status } = body || {}
        const projects = dataManager.getProjects({ name, status })
        
        return createResponse({
          projects,
          total: projects.length
        })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  },

  // 小样完成接口
  {
    url: '/mocks/web/createSample/completeSmallSample',
    method: 'post',
    response: ({ body }) => {
      try {
        const { sampleId, status } = body || {}
        
        if (!sampleId) {
          return createErrorResponse('样品ID不能为空', '400')
        }
        
        const result = dataManager.markAsComplete(sampleId, status)
        
        return createResponse({
          ...result,
          message: '小样完成成功'
        })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  },

  // 获取字典数据接口
  {
    url: '/mocks/web/createSample/getDictionary',
    method: 'post',
    response: ({ body }) => {
      try {
        const { dictName } = body || {}
        
        if (!dictName) {
          return createErrorResponse('字典名称不能为空', '400')
        }
        
        const dictionary = dataManager.getDictionary(dictName)
        
        if (!dictionary || dictionary.length === 0) {
          return createErrorResponse('字典不存在', '404')
        }
        
        return createResponse({
          dictName,
          items: dictionary
        })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  },

  // 获取所有字典接口
  {
    url: '/mocks/web/createSample/getAllDictionaries',
    method: 'get',
    response: () => {
      try {
        const dictionaries = {}
        Object.keys(DICTIONARIES).forEach(key => {
          dictionaries[key] = DICTIONARIES[key]
        })
        
        return createResponse({
          dictionaries
        })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  },

  // 更新字典接口
  {
    url: '/mocks/web/createSample/updateDictionary',
    method: 'post',
    response: ({ body }) => {
      try {
        const { dictName, items } = body || {}
        
        if (!dictName || !items) {
          return createErrorResponse('字典名称和字典数据不能为空', '400')
        }
        
        const result = dataManager.updateDictionary(dictName, items)
        
        return createResponse({
          dictName,
          items: result,
          message: '字典更新成功'
        })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  },

  // 重置数据接口
  {
    url: '/mocks/web/createSample/resetData',
    method: 'post',
    response: () => {
      try {
        dataManager.reset()
        
        return createResponse({
          message: '数据重置成功'
        })
      } catch (error) {
        return createErrorResponse(error.message)
      }
    }
  }
]

export default mock
export { dataManager, DICTIONARIES }
