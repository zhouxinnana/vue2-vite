const { test, expect } = require('@playwright/test');

test('访问本地开发服务器', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🎭 测试访问本地开发服务器');
  console.log('='.repeat(60));
  
  try {
    // 访问本地服务器
    await page.goto('http://localhost:5174/', { 
      waitUntil: 'networkidle',
      timeout: 10000 
    });
    
    console.log('✅ 成功连接到 http://localhost:5174/');
    
    // 获取页面标题
    const title = await page.title();
    console.log(`📄 页面标题: ${title}`);
    
    // 等待页面加载
    await page.waitForLoadState('domcontentloaded');
    
    // 获取页面内容
    const bodyText = await page.locator('body').textContent();
    console.log('\n📝 页面内容预览（前 300 字符）:');
    console.log('-'.repeat(60));
    console.log(bodyText.substring(0, 300));
    
    console.log('\n' + '='.repeat(60));
    console.log('🎉 访问成功！');
    console.log('='.repeat(60));
    
  } catch (error) {
    console.error('\n❌ 访问失败:', error.message);
    throw error;
  }
});
