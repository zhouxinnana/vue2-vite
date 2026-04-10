/**
 * HTTP 请求封装
 * 基于 fetch API 实现
 * 功能：请求拦截、响应处理、错误捕获、超时控制、请求取消
 */

class Http {
  constructor() {
    this.baseURL = ''
    this.timeout = 30000 // 默认超时时间 30s
    this.controllerMap = new Map() // 用于存储请求控制器
  }

  /**
   * 设置基础配置
   * @param {Object} config 配置对象
   */
  config(config) {
    if (config.baseURL) {
      this.baseURL = config.baseURL
    }
    if (config.timeout) {
      this.timeout = config.timeout
    }
    return this
  }

  /**
   * 生成请求 ID
   * @returns {String} 请求 ID
   */
  generateRequestId() {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  /**
   * 取消请求
   * @param {String} requestId 请求 ID
   */
  cancel(requestId) {
    if (this.controllerMap.has(requestId)) {
      const controller = this.controllerMap.get(requestId)
      controller.abort()
      this.controllerMap.delete(requestId)
      return true
    }
    return false
  }

  /**
   * 取消所有请求
   */
  cancelAll() {
    for (const [requestId, controller] of this.controllerMap) {
      controller.abort()
    }
    this.controllerMap.clear()
  }

  /**
   * 请求拦截器
   * @param {Object} config 请求配置
   * @returns {Object} 处理后的请求配置
   */
  requestInterceptor(config) {
    // 统一添加请求头
    const headers = {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
      ...config.headers
    }

    // 处理请求参数
    let body = null
    if (config.method.toLowerCase() !== 'get' && config.data) {
      body = JSON.stringify(config.data)
    }

    return {
      ...config,
      headers,
      body
    }
  }

  /**
   * 响应处理
   * @param {Response} response 响应对象
   * @returns {Promise} 处理后的响应数据
   */
  async responseHandler(response) {
    if (!response.ok) {
      // 服务器错误
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`)
    }

    try {
      // 克隆响应对象，避免多次读取 body 导致的错误
      const clonedResponse = response.clone()
      const data = await clonedResponse.json()
      // 业务错误处理
      if (data.code && data.code !== '200' && !data.success) {
        throw new Error(data.message || '业务处理失败')
      }
      return data
    } catch (error) {
      if (error instanceof SyntaxError) {
        // 尝试读取文本格式
        try {
          const clonedResponse = response.clone()
          const textData = await clonedResponse.text()
          return {
            code: '200',
            message: '请求成功',
            success: true,
            data: textData
          }
        } catch {
          throw new Error('响应数据格式错误')
        }
      }
      throw error
    }
  }

  /**
   * 错误处理
   * @param {Error} error 错误对象
   * @returns {Object} 错误处理结果
   */
  errorHandler(error) {
    let errorMessage = '网络请求失败'
    let errorCode = '500'

    if (error.name === 'AbortError') {
      errorMessage = '请求已取消'
      errorCode = '400'
    } else if (error.message.includes('Fetch API')) {
      errorMessage = '网络连接失败，请检查网络设置'
      errorCode = '404'
    } else {
      errorMessage = error.message
    }

    // 统一错误处理逻辑（如弹窗提示、日志记录等）
    console.error('HTTP Error:', errorMessage)

    return {
      code: errorCode,
      message: errorMessage,
      success: false,
      data: null
    }
  }

  /**
   * 发送请求
   * @param {String} url 请求地址
   * @param {Object} options 请求选项
   * @returns {Promise} 请求结果
   */
  async request(url, options = {}) {
    const requestId = this.generateRequestId()
    const controller = new AbortController()
    this.controllerMap.set(requestId, controller)

    try {
      // 构建请求配置
      const config = {
        url,
        method: options.method || 'GET',
        headers: options.headers || {},
        data: options.data || null,
        timeout: options.timeout || this.timeout
      }

      // 请求拦截
      const processedConfig = this.requestInterceptor(config)

      // 构建 fetch 选项
      const fetchOptions = {
        method: processedConfig.method,
        headers: processedConfig.headers,
        signal: controller.signal
      }

      if (processedConfig.body) {
        fetchOptions.body = processedConfig.body
      }

      // 构建完整 URL
      const fullUrl = this.baseURL ? `${this.baseURL}${processedConfig.url}` : processedConfig.url

      // 超时处理
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => {
          reject(new Error(`Request timeout after ${processedConfig.timeout}ms`))
          this.cancel(requestId)
        }, processedConfig.timeout)
      })

      // 发送请求
      const response = await Promise.race([
        fetch(fullUrl, fetchOptions),
        timeoutPromise
      ])

      // 响应处理
      const result = await this.responseHandler(response)
      return result
    } catch (error) {
      // 错误处理
      return this.errorHandler(error)
    } finally {
      // 清理控制器
      this.controllerMap.delete(requestId)
    }
  }

  /**
   * GET 请求
   * @param {String} url 请求地址
   * @param {Object} params 请求参数
   * @param {Object} options 请求选项
   * @returns {Promise} 请求结果
   */
  get(url, params = {}, options = {}) {
    // 处理查询参数
    let queryString = ''
    if (Object.keys(params).length > 0) {
      queryString = '?' + new URLSearchParams(params).toString()
    }
    return this.request(`${url}${queryString}`, {
      method: 'GET',
      ...options
    })
  }

  /**
   * POST 请求
   * @param {String} url 请求地址
   * @param {Object} data 请求数据
   * @param {Object} options 请求选项
   * @returns {Promise} 请求结果
   */
  post(url, data = {}, options = {}) {
    return this.request(url, {
      method: 'POST',
      data,
      ...options
    })
  }

  /**
   * PUT 请求
   * @param {String} url 请求地址
   * @param {Object} data 请求数据
   * @param {Object} options 请求选项
   * @returns {Promise} 请求结果
   */
  put(url, data = {}, options = {}) {
    return this.request(url, {
      method: 'PUT',
      data,
      ...options
    })
  }

  /**
   * DELETE 请求
   * @param {String} url 请求地址
   * @param {Object} data 请求数据
   * @param {Object} options 请求选项
   * @returns {Promise} 请求结果
   */
  delete(url, data = {}, options = {}) {
    return this.request(url, {
      method: 'DELETE',
      data,
      ...options
    })
  }
}

// 导出单例
const http = new Http()
export default http

// 导出请求方法
export const get = http.get.bind(http)
export const post = http.post.bind(http)
export const put = http.put.bind(http)
export const del = http.delete.bind(http)