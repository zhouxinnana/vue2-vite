const { test, expect } = require('@playwright/test');

test('成分允许偏差 - 使用正确的英文路由路径', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🎯 成分允许偏差 - 使用正确的路由');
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
    // 使用正确的英文路由路径
    const targetPath = '/qualityControlManagement/compositionTolerance';
    console.log(`📍 目标路径: ${targetPath}`);
    
    await page.goto(`http://localhost:5174${targetPath}`, { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    console.log(`✅ 页面已加载`);
    console.log(`📍 当前 URL: ${page.url()}`);
    
    // 等待足够长的时间让 Vue 渲染
    await page.waitForTimeout(5000);
    
    // 检查 #app 元素
    const appHtml = await page.locator('#app').innerHTML();
    console.log(`\n📄 #app HTML 长度: ${appHtml.length}`);
    
    // 检查 Layout 组件
    const layoutCount = await page.locator('.layout').count();
    console.log(`📊 Layout 组件: ${layoutCount} 个`);
    
    // 检查主容器
    const mainContainerCount = await page.locator('.composition-deviation-page, .imc-main-container').count();
    console.log(`📊 主容器: ${mainContainerCount} 个`);
    
    // 检查物料面板
    const materialPanel = await page.locator('.material-panel, .panel-title').count();
    console.log(`📊 物料面板: ${materialPanel} 个`);
    
    // 检查表格
    const tables = await page.locator('.el-table, table').count();
    console.log(`📊 表格: ${tables} 个`);
    
    // 检查搜索表单
    const searchForm = await page.locator('.custom-search-form, form').count();
    console.log(`📊 搜索表单: ${searchForm} 个`);
    
    // 获取页面文本
    const bodyText = await page.locator('body').textContent();
    console.log('\n📝 页面文本内容:');
    console.log('-'.repeat(60));
    console.log(bodyText.trim());
    
    // 截图
    await page.screenshot({ 
      path: 'compdev-correct-route.png', 
      fullPage: true 
    });
    console.log('\n📸 已保存截图: compdev-correct-route.png');
    
    // 输出错误
    const errors = consoleMessages.filter(m => m.type === 'error');
    if (errors.length > 0) {
      console.log('\n❌ 控制台错误:');
      errors.forEach(err => console.log(`  ${err.text}`));
    }
    
    if (pageErrors.length > 0) {
      console.log('\n❌ JavaScript 错误:');
      pageErrors.forEach(err => console.log(`  ${err}`));
    }
    
    console.log('\n' + '='.repeat(60));
    
  } catch (error) {
    console.error('\n❌ 测试失败:', error.message);
    await page.screenshot({ path: 'compdev-error.png', fullPage: true }).catch(() => {});
    throw error;
  }
});
