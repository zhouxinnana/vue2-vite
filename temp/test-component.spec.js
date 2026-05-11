const { test, expect } = require('@playwright/test');

test('访问成分允许偏差页面并分析问题', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🎭 访问成分允许偏差页面');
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
    // 访问成分允许偏差页面
    await page.goto('http://localhost:5174/#/质量控制管理/成分允许偏差', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    console.log('✅ 页面已加载');
    
    // 等待一段时间让所有资源加载
    await page.waitForTimeout(3000);
    
    // 获取页面标题
    const title = await page.title();
    console.log(`📄 页面标题: ${title}`);
    
    // 截图
    await page.screenshot({ 
      path: 'component-page-error.png', 
      fullPage: true 
    });
    console.log('📸 已保存截图: component-page-error.png');
    
    // 获取控制台错误
    if (consoleErrors.length > 0) {
      console.log('\n❌ 控制台错误:');
      console.log('-'.repeat(60));
      consoleErrors.forEach((err, i) => {
        console.log(`${i + 1}. ${err}`);
      });
    }
    
    // 获取页面错误
    if (pageErrors.length > 0) {
      console.log('\n❌ JavaScript 错误:');
      console.log('-'.repeat(60));
      pageErrors.forEach((err, i) => {
        console.log(`${i + 1}. ${err}`);
      });
    }
    
    // 获取失败的请求
    if (failedRequests.length > 0) {
      console.log('\n❌ 失败的请求:');
      console.log('-'.repeat(60));
      failedRequests.forEach((req, i) => {
        console.log(`${i + 1}. URL: ${req.url}`);
        console.log(`   错误: ${req.failure}`);
      });
    }
    
    // 尝试获取页面内容
    const bodyHTML = await page.locator('body').innerHTML();
    console.log('\n📝 页面 HTML 长度:', bodyHTML.length);
    console.log('页面内容预览（前 500 字符）:');
    console.log('-'.repeat(60));
    console.log(bodyHTML.substring(0, 500));
    
    console.log('\n' + '='.repeat(60));
    
  } catch (error) {
    console.error('\n❌ 访问失败:', error.message);
    
    // 即使失败也截图
    await page.screenshot({ 
      path: 'component-page-error.png', 
      fullPage: true 
    }).catch(() => {});
    
    // 输出所有收集的信息
    if (consoleErrors.length > 0) {
      console.log('\n控制台错误:');
      consoleErrors.forEach((err, i) => console.log(`${i + 1}. ${err}`));
    }
    
    if (pageErrors.length > 0) {
      console.log('\n页面错误:');
      pageErrors.forEach((err, i) => console.log(`${i + 1}. ${err}`));
    }
    
    throw error;
  }
});
