const { test, expect } = require('@playwright/test');

test('成分允许偏差 - 最终验证', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('✅ 成分允许偏差 - 最终验证');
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
    // 1. 访问首页
    console.log('\n📍 步骤1: 访问首页');
    await page.goto('http://localhost:5174/demo/home', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    await page.waitForTimeout(3000);
    
    // 2. 展开并点击菜单
    console.log('\n📍 步骤2: 导航到成分允许偏差页面');
    const qcmMenu = page.locator('.el-submenu__title:has-text("质量控制管理")');
    await qcmMenu.click();
    await page.waitForTimeout(1000);
    
    const compDevItem = page.locator('.el-menu-item:has-text("成分允许偏差")');
    await compDevItem.click();
    await page.waitForTimeout(5000);
    
    // 3. 验证页面内容
    console.log('\n📍 步骤3: 验证页面内容');
    const url = page.url();
    console.log(`  URL: ${url}`);
    
    const appHtml = await page.locator('#app').innerHTML();
    console.log(`  HTML 长度: ${appHtml.length}`);
    
    // 检查关键元素
    const mainContainer = await page.locator('.composition-deviation-page, .imc-main-container').count();
    console.log(`  主容器: ${mainContainer} 个`);
    
    const materialPanel = await page.locator('.material-panel').count();
    console.log(`  物料面板: ${materialPanel} 个`);
    
    const searchForm = await page.locator('.custom-search-form').count();
    console.log(`  搜索表单: ${searchForm} 个`);
    
    const tables = await page.locator('.el-table').count();
    console.log(`  表格: ${tables} 个`);
    
    const buttons = await page.locator('.el-button').count();
    console.log(`  按钮: ${buttons} 个`);
    
    // 获取页面文本
    const bodyText = await page.locator('body').textContent();
    console.log('\n📝 页面内容预览:');
    console.log('-'.repeat(60));
    console.log(bodyText.substring(0, 500));
    
    // 截图
    await page.screenshot({ 
      path: 'compdev-final-verification.png', 
      fullPage: true 
    });
    console.log('\n📸 已保存截图: compdev-final-verification.png');
    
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
    
    // 验证结果
    if (appHtml.length > 100 && mainContainer > 0) {
      console.log('✅ 页面正常渲染！');
    } else {
      console.log('❌ 页面渲染异常！');
    }
    
  } catch (error) {
    console.error('\n❌ 测试失败:', error.message);
    await page.screenshot({ path: 'compdev-final-error.png', fullPage: true }).catch(() => {});
    throw error;
  }
});
