const { test, expect } = require('@playwright/test');

test('成分允许偏差 - 网络请求分析', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🌐 成分允许偏差 - 网络请求分析');
  console.log('='.repeat(60));
  
  const requests = [];
  const failedRequests = [];
  
  page.on('request', request => {
    requests.push({
      url: request.url(),
      method: request.method(),
      resourceType: request.resourceType()
    });
  });
  
  page.on('requestfailed', request => {
    failedRequests.push({
      url: request.url(),
      failure: request.failure()?.errorText
    });
  });
  
  page.on('response', response => {
    const url = response.url();
    if (response.status() >= 400) {
      console.log(`❌ HTTP ${response.status()}: ${url}`);
    }
  });
  
  try {
    // 1. 访问首页
    console.log('\n📍 步骤1: 访问首页');
    await page.goto('http://localhost:5174/demo/home', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    await page.waitForTimeout(3000);
    
    const homeRequests = [...requests];
    const homeFailed = [...failedRequests];
    console.log(`  首页请求数: ${homeRequests.length}`);
    console.log(`  首页失败请求: ${homeFailed.length}`);
    
    // 2. 清空记录并导航
    requests.length = 0;
    failedRequests.length = 0;
    
    console.log('\n📍 步骤2: 导航到成分允许偏差');
    const qcmMenu = page.locator('.el-submenu__title:has-text("质量控制管理")');
    await qcmMenu.click();
    await page.waitForTimeout(2000);
    
    const compDevItem = page.locator('.el-menu-item:has-text("成分允许偏差")');
    await compDevItem.click();
    await page.waitForTimeout(5000);
    
    // 3. 分析请求
    console.log('\n📍 步骤3: 分析新页面的请求');
    console.log(`  新页面请求数: ${requests.length}`);
    console.log(`  失败请求数: ${failedRequests.length}`);
    
    // 找出失败的请求
    if (failedRequests.length > 0) {
      console.log('\n❌ 失败的请求:');
      failedRequests.forEach((req, i) => {
        console.log(`${i + 1}. ${req.url}`);
        console.log(`   错误: ${req.failure}`);
      });
    }
    
    // 找出 JS 文件请求
    const jsRequests = requests.filter(r => r.resourceType === 'script');
    console.log(`\n📦 JS 文件请求: ${jsRequests.length}`);
    jsRequests.forEach(req => {
      console.log(`  ${req.url}`);
    });
    
    // 截图
    await page.screenshot({ 
      path: 'compdev-network.png', 
      fullPage: true 
    });
    console.log('\n📸 已保存截图: compdev-network.png');
    
    console.log('\n' + '='.repeat(60));
    
  } catch (error) {
    console.error('\n❌ 测试失败:', error.message);
    await page.screenshot({ path: 'compdev-network-error.png', fullPage: true }).catch(() => {});
    throw error;
  }
});
