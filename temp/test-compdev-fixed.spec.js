const { test, expect } = require('@playwright/test');

test('成分允许偏差页面 - 使用正确的路由', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🎭 成分允许偏差页面测试（正确路由）');
  console.log('='.repeat(60));
  
  // 监听控制台消息
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  
  // 监听页面错误
  const pageErrors = [];
  page.on('pageerror', error => {
    pageErrors.push(error.message);
  });
  
  try {
    // 使用 history 模式路由（没有 #）
    await page.goto('http://localhost:5174/质量控制管理/成分允许偏差', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    console.log('✅ 页面已加载');
    console.log(`📍 当前 URL: ${page.url()}`);
    
    // 等待路由切换
    await page.waitForTimeout(3000);
    
    // 查找主要元素
    const mainContainer = await page.locator('.imc-main-container').count();
    console.log(`📊 主容器: ${mainContainer} 个`);
    
    // 查找表格
    const tables = await page.locator('.el-table').count();
    console.log(`📊 表格: ${tables} 个`);
    
    // 查找按钮
    const buttons = await page.locator('.el-button').count();
    console.log(`📊 按钮: ${buttons} 个`);
    
    // 获取页面文本
    const bodyText = await page.locator('body').textContent();
    console.log('\n📝 页面内容预览:');
    console.log('-'.repeat(60));
    console.log(bodyText.substring(0, 800));
    
    // 截图
    await page.screenshot({ 
      path: 'compdev-fixed.png', 
      fullPage: true 
    });
    console.log('\n📸 已保存截图: compdev-fixed.png');
    
    // 输出错误
    if (consoleErrors.length > 0) {
      console.log('\n❌ 控制台错误:');
      consoleErrors.forEach((err, i) => console.log(`${i + 1}. ${err}`));
    }
    
    if (pageErrors.length > 0) {
      console.log('\n❌ 页面错误:');
      pageErrors.forEach((err, i) => console.log(`${i + 1}. ${err}`));
    }
    
    console.log('\n' + '='.repeat(60));
    
  } catch (error) {
    console.error('\n❌ 访问失败:', error.message);
    await page.screenshot({ path: 'compdev-error.png', fullPage: true }).catch(() => {});
    throw error;
  }
});
