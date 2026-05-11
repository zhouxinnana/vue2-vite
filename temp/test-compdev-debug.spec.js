const { test, expect } = require('@playwright/test');

test('成分允许偏差页面 - Vue 组件调试', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🔧 成分允许偏差页面 Vue 组件调试');
  console.log('='.repeat(60));
  
  const consoleMessages = [];
  page.on('console', msg => {
    consoleMessages.push({ type: msg.type(), text: msg.text() });
  });
  
  const pageErrors = [];
  page.on('pageerror', error => {
    pageErrors.push(error.message);
  });
  
  try {
    await page.goto('http://localhost:5174/质量控制管理/成分允许偏差', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    console.log('✅ 页面已加载');
    
    // 等待足够长的时间让 Vue 渲染
    await page.waitForTimeout(5000);
    
    // 检查 #app 元素
    const appHtml = await page.locator('#app').innerHTML();
    console.log(`\n📄 #app HTML 长度: ${appHtml.length}`);
    
    // 检查 Layout 组件
    const layoutCount = await page.locator('.layout').count();
    console.log(`📊 Layout 组件: ${layoutCount} 个`);
    
    // 检查主容器
    const mainContainerCount = await page.locator('.imc-main-container, [class*="main-container"]').count();
    console.log(`📊 主容器: ${mainContainerCount} 个`);
    
    // 检查所有 div 元素数量
    const divCount = await page.locator('div').count();
    console.log(`📊 div 元素: ${divCount} 个`);
    
    // 获取完整 HTML
    const fullHtml = await page.content();
    console.log(`\n📄 完整 HTML 长度: ${fullHtml.length}`);
    
    // 保存截图
    await page.screenshot({ 
      path: 'compdev-debug.png', 
      fullPage: true 
    });
    console.log('📸 已保存截图: compdev-debug.png');
    
    // 输出控制台消息
    if (consoleMessages.length > 0) {
      console.log('\n📝 控制台消息:');
      consoleMessages.slice(-10).forEach(msg => {
        console.log(`  [${msg.type}] ${msg.text}`);
      });
    }
    
    // 输出页面错误
    if (pageErrors.length > 0) {
      console.log('\n❌ JavaScript 错误:');
      pageErrors.forEach((err, i) => console.log(`${i + 1}. ${err}`));
    }
    
    // 检查是否有错误信息
    const errorText = await page.locator('body').textContent();
    if (errorText.includes('Error') || errorText.includes('error')) {
      console.log('\n⚠️  页面包含错误信息');
    }
    
    console.log('\n' + '='.repeat(60));
    
  } catch (error) {
    console.error('\n❌ 测试失败:', error.message);
    await page.screenshot({ path: 'compdev-debug-error.png', fullPage: true }).catch(() => {});
    
    // 输出所有控制台消息
    console.log('\n所有控制台消息:');
    consoleMessages.forEach(msg => {
      console.log(`  [${msg.type}] ${msg.text}`);
    });
    
    throw error;
  }
});
