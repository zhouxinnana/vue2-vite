const { test, expect } = require('@playwright/test');

test('成分允许偏差页面详细分析', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🔍 成分允许偏差页面详细分析');
  console.log('='.repeat(60));
  
  // 监听控制台消息
  const consoleMessages = [];
  const consoleErrors = [];
  
  page.on('console', msg => {
    const text = msg.text();
    consoleMessages.push({ type: msg.type(), text });
    if (msg.type() === 'error') {
      consoleErrors.push(text);
    }
  });
  
  // 监听页面错误
  const pageErrors = [];
  page.on('pageerror', error => {
    pageErrors.push(error.message);
  });
  
  // 监听请求失败
  const failedRequests = [];
  page.on('requestfailed', request => {
    failedRequests.push({
      url: request.url(),
      failure: request.failure()?.errorText
    });
  });
  
  try {
    // 访问页面
    await page.goto('http://localhost:5174/#/质量控制管理/成分允许偏差', { 
      waitUntil: 'domcontentloaded',
      timeout: 30000 
    });
    
    console.log('✅ 页面 DOM 已加载');
    
    // 等待 Vue 路由切换
    await page.waitForTimeout(3000);
    
    // 检查路由是否匹配
    const currentUrl = page.url();
    console.log(`📍 当前 URL: ${currentUrl}`);
    
    // 查找主要元素
    const mainContainer = await page.locator('.imc-main-container, .main-container, #app').count();
    console.log(`📊 找到主容器: ${mainContainer} 个`);
    
    // 查找表格
    const tables = await page.locator('table, .el-table').count();
    console.log(`📊 找到表格: ${tables} 个`);
    
    // 查找按钮
    const buttons = await page.locator('button, .el-button').count();
    console.log(`📊 找到按钮: ${buttons} 个`);
    
    // 查找搜索表单
    const searchForms = await page.locator('form, .search-form, .custom-search-form').count();
    console.log(`📊 找到搜索表单: ${searchForms} 个`);
    
    // 获取 body 文本
    const bodyText = await page.locator('body').textContent();
    console.log('\n📝 页面文本内容:');
    console.log('-'.repeat(60));
    console.log(bodyText.trim());
    
    // 截图
    await page.screenshot({ 
      path: 'compdev-analysis.png', 
      fullPage: true 
    });
    console.log('\n📸 已保存截图: compdev-analysis.png');
    
    // 输出所有错误
    if (consoleErrors.length > 0) {
      console.log('\n❌ 控制台错误:');
      console.log('-'.repeat(60));
      consoleErrors.forEach((err, i) => {
        console.log(`${i + 1}. ${err}`);
      });
    }
    
    if (pageErrors.length > 0) {
      console.log('\n❌ JavaScript 错误:');
      console.log('-'.repeat(60));
      pageErrors.forEach((err, i) => {
        console.log(`${i + 1}. ${err}`);
      });
    }
    
    if (failedRequests.length > 0) {
      console.log('\n❌ 失败的请求:');
      console.log('-'.repeat(60));
      failedRequests.forEach((req, i) => {
        console.log(`${i + 1}. URL: ${req.url}`);
        console.log(`   错误: ${req.failure}`);
      });
    }
    
    // 如果有错误则失败测试
    if (consoleErrors.length > 0 || pageErrors.length > 0 || failedRequests.length > 0) {
      throw new Error('页面存在错误');
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('✅ 页面分析完成，未发现明显错误');
    console.log('='.repeat(60));
    
  } catch (error) {
    console.error('\n❌ 分析失败:', error.message);
    throw error;
  }
});
