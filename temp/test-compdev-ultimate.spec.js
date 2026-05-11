const { test, expect } = require('@playwright/test');

test('成分允许偏差 - 终极诊断', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🔍 成分允许偏差 - 终极诊断');
  console.log('='.repeat(60));
  
  const allMessages = [];
  page.on('console', msg => {
    allMessages.push({ type: msg.type(), text: msg.text() });
  });
  
  const allErrors = [];
  page.on('pageerror', error => {
    allErrors.push(error.message);
  });
  
  const allRequests = [];
  page.on('requestfailed', request => {
    allRequests.push({
      url: request.url(),
      failure: request.failure()?.errorText
    });
  });
  
  try {
    // 1. 访问首页
    console.log('\n📍 步骤1: 访问首页并等待完全加载');
    await page.goto('http://localhost:5174/demo/home', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    await page.waitForTimeout(5000);
    
    // 2. 导航到目标页面
    console.log('\n📍 步骤2: 导航到成分允许偏差');
    const qcmMenu = page.locator('.el-submenu__title:has-text("质量控制管理")');
    await qcmMenu.click();
    await page.waitForTimeout(2000);
    
    const compDevItem = page.locator('.el-menu-item:has-text("成分允许偏差")');
    await compDevItem.click();
    await page.waitForTimeout(5000);
    
    // 3. 详细检查
    console.log('\n📍 步骤3: 详细页面检查');
    const url = page.url();
    console.log(`  URL: ${url}`);
    
    // 检查 HTML 结构
    const html = await page.content();
    console.log(`  完整 HTML 长度: ${html.length}`);
    
    // 检查 #app
    const appEl = await page.locator('#app');
    const appHtml = await appEl.innerHTML();
    console.log(`  #app HTML 长度: ${appHtml.length}`);
    
    // 检查 Vue 应用状态
    const vueApp = await page.evaluate(() => {
      const app = document.querySelector('#app');
      if (!app) return { error: '没有找到 #app' };
      
      const vueData = app.__vue__;
      if (!vueData) return { error: '没有 Vue 实例' };
      
      return {
        hasVue: true,
        componentName: vueData.$options?.name,
        router: vueData.$router ? '存在' : '不存在',
        route: vueData.$route ? vueData.$route.path : '无'
      };
    });
    console.log('\n📍 Vue 应用状态:');
    console.log(JSON.stringify(vueApp, null, 2));
    
    // 检查路由信息
    const routeInfo = await page.evaluate(() => {
      return {
        currentRoute: window.location.pathname,
        hash: window.location.hash,
        href: window.location.href
      };
    });
    console.log('\n📍 路由信息:');
    console.log(JSON.stringify(routeInfo, null, 2));
    
    // 截图
    await page.screenshot({ 
      path: 'compdev-ultimate.png', 
      fullPage: true 
    });
    console.log('\n📸 已保存截图: compdev-ultimate.png');
    
    // 输出所有控制台消息
    if (allMessages.length > 0) {
      console.log('\n📝 所有控制台消息:');
      allMessages.slice(-20).forEach(msg => {
        console.log(`  [${msg.type}] ${msg.text.substring(0, 200)}`);
      });
    }
    
    // 输出所有错误
    if (allErrors.length > 0) {
      console.log('\n❌ JavaScript 错误:');
      allErrors.forEach(err => console.log(`  ${err}`));
    }
    
    // 输出失败的请求
    if (allRequests.length > 0) {
      console.log('\n❌ 失败的请求:');
      allRequests.forEach(req => {
        console.log(`  ${req.url}`);
        console.log(`    错误: ${req.failure}`);
      });
    }
    
    console.log('\n' + '='.repeat(60));
    
  } catch (error) {
    console.error('\n❌ 测试失败:', error.message);
    await page.screenshot({ path: 'compdev-ultimate-error.png', fullPage: true }).catch(() => {});
    throw error;
  }
});
