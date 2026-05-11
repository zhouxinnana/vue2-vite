const { test, expect } = require('@playwright/test');

test('成分允许偏差 - 完整测试流程', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🎯 成分允许偏差完整测试');
  console.log('='.repeat(60));
  
  const consoleMessages = [];
  page.on('console', msg => {
    consoleMessages.push({ type: msg.type(), text: msg.text() });
  });
  
  const pageErrors = [];
  page.on('pageerror', error => {
    pageErrors.push(error.message);
  });
  
  const failedRequests = [];
  page.on('requestfailed', request => {
    failedRequests.push({
      url: request.url(),
      failure: request.failure()?.errorText
    });
  });
  
  try {
    // 1. 先访问首页
    console.log('\n📍 步骤1: 访问首页');
    await page.goto('http://localhost:5174/demo/home', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    await page.waitForTimeout(3000);
    
    let appHtml = await page.locator('#app').innerHTML();
    console.log(`  首页 HTML 长度: ${appHtml.length}`);
    console.log(`  首页包含内容: ${appHtml.length > 100}`);
    
    // 2. 检查首页的菜单结构
    console.log('\n📍 步骤2: 分析菜单结构');
    const allMenuItems = await page.locator('.el-menu-item, .el-submenu__title').all();
    console.log(`  找到 ${allMenuItems.length} 个菜单项`);
    
    // 3. 点击质量控制管理菜单
    console.log('\n📍 步骤3: 点击质量控制管理');
    for (const item of allMenuItems) {
      const text = await item.textContent();
      if (text.includes('质量控制管理')) {
        await item.click();
        await page.waitForTimeout(1000);
        console.log(`  已点击: ${text.trim()}`);
        break;
      }
    }
    
    // 4. 点击成分允许偏差
    console.log('\n📍 步骤4: 点击成分允许偏差');
    await page.waitForTimeout(500);
    
    // 尝试不同的选择器
    const submenuItems = await page.locator('.el-menu-item, [role="menuitem"]').all();
    console.log(`  找到 ${submenuItems.length} 个子菜单项`);
    
    for (const item of submenuItems) {
      const text = await item.textContent();
      if (text.includes('成分允许偏差')) {
        console.log(`  点击: ${text.trim()}`);
        await item.click();
        await page.waitForTimeout(3000);
        break;
      }
    }
    
    // 5. 检查结果
    console.log('\n📍 步骤5: 检查页面结果');
    const finalUrl = page.url();
    console.log(`  最终 URL: ${finalUrl}`);
    
    appHtml = await page.locator('#app').innerHTML();
    console.log(`  最终 HTML 长度: ${appHtml.length}`);
    
    // 检查页面内容
    const bodyText = await page.locator('body').textContent();
    const hasCompDev = bodyText.includes('成分允许偏差');
    const hasMaterial = bodyText.includes('物料');
    console.log(`  包含"成分允许偏差": ${hasCompDev}`);
    console.log(`  包含"物料": ${hasMaterial}`);
    
    // 截图
    await page.screenshot({ 
      path: 'compdev-full-test.png', 
      fullPage: true 
    });
    console.log('\n📸 已保存截图: compdev-full-test.png');
    
    // 输出所有错误
    if (consoleMessages.length > 0) {
      const errors = consoleMessages.filter(m => m.type === 'error');
      if (errors.length > 0) {
        console.log('\n❌ 控制台错误:');
        errors.forEach(err => console.log(`  ${err.text}`));
      }
    }
    
    if (pageErrors.length > 0) {
      console.log('\n❌ JavaScript 错误:');
      pageErrors.forEach(err => console.log(`  ${err}`));
    }
    
    if (failedRequests.length > 0) {
      console.log('\n❌ 失败的请求:');
      failedRequests.forEach(req => {
        console.log(`  ${req.url} - ${req.failure}`);
      });
    }
    
    console.log('\n' + '='.repeat(60));
    
    // 如果页面内容为空，说明有问题
    if (appHtml.length < 100) {
      console.log('\n⚠️  页面内容为空，可能存在 bug');
    } else {
      console.log('\n✅ 页面正常渲染');
    }
    
  } catch (error) {
    console.error('\n❌ 测试失败:', error.message);
    await page.screenshot({ path: 'compdev-full-error.png', fullPage: true }).catch(() => {});
    throw error;
  }
});
