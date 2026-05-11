const { test, expect } = require('@playwright/test');

test('从首页导航到成分允许偏差', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🎯 从首页导航到成分允许偏差');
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
    // 1. 首先访问首页
    console.log('📍 步骤1: 访问首页');
    await page.goto('http://localhost:5174/demo/home', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    await page.waitForTimeout(3000);
    
    let appHtml = await page.locator('#app').innerHTML();
    console.log(`  首页 HTML 长度: ${appHtml.length}`);
    
    // 检查首页内容
    const homeText = await page.locator('body').textContent();
    console.log(`  首页包含 "Demo 页面": ${homeText.includes('Demo')}`);
    
    // 2. 查找菜单并点击
    console.log('\n📍 步骤2: 查找质量控制管理菜单');
    const menuItems = await page.locator('.el-menu-item, .el-submenu__title').all();
    console.log(`  找到菜单项: ${menuItems.length} 个`);
    
    for (let i = 0; i < menuItems.length; i++) {
      const text = await menuItems[i].textContent();
      if (text.includes('质量控制管理')) {
        console.log(`  点击菜单: ${text}`);
        await menuItems[i].click();
        await page.waitForTimeout(1000);
        break;
      }
    }
    
    // 3. 查找子菜单
    console.log('\n📍 步骤3: 查找成分允许偏差子菜单');
    const subMenuItems = await page.locator('.el-menu-item, [role="menuitem"]').all();
    console.log(`  找到子菜单项: ${subMenuItems.length} 个`);
    
    for (let i = 0; i < subMenuItems.length; i++) {
      const text = await subMenuItems[i].textContent();
      if (text.includes('成分允许偏差')) {
        console.log(`  点击子菜单: ${text}`);
        await subMenuItems[i].click();
        await page.waitForTimeout(3000);
        break;
      }
    }
    
    // 4. 检查当前页面
    console.log('\n📍 步骤4: 检查当前页面');
    const currentUrl = page.url();
    console.log(`  当前 URL: ${currentUrl}`);
    
    appHtml = await page.locator('#app').innerHTML();
    console.log(`  当前 HTML 长度: ${appHtml.length}`);
    
    // 检查是否有表格
    const tables = await page.locator('.el-table, table').count();
    console.log(`  表格数量: ${tables}`);
    
    // 截图
    await page.screenshot({ 
      path: 'compdev-navigation.png', 
      fullPage: true 
    });
    console.log('\n📸 已保存截图: compdev-navigation.png');
    
    // 输出控制台错误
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
    await page.screenshot({ path: 'compdev-nav-error.png', fullPage: true }).catch(() => {});
    throw error;
  }
});
