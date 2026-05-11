const { test, expect } = require('@playwright/test');

test('抓取百度搜索结果 h3 标签', async ({ page }) => {
  console.log('='.repeat(60));
  console.log('🎭 开始测试 Playwright - 抓取百度搜索结果 h3 标签');
  console.log('='.repeat(60));
  
  // 访问百度
  await page.goto('https://www.baidu.com', { 
    waitUntil: 'networkidle',
    timeout: 30000 
  });
  
  console.log('📄 已访问百度首页');
  
  // 在搜索框输入内容
  const searchBox = page.locator('#kw');
  await searchBox.fill('Playwright');
  console.log('🔍 已输入搜索关键词: Playwright');
  
  // 点击搜索按钮
  await page.locator('#su').click();
  console.log('⏳ 等待搜索结果加载...');
  
  // 等待搜索结果出现
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  // 获取页面标题
  const title = await page.title();
  console.log(`\n📄 页面标题: ${title}`);
  
  // 获取 h3 标签
  const h3Elements = await page.locator('h3').all();
  console.log(`\n📊 找到 ${h3Elements.length} 个 h3 标签`);
  
  console.log('\n✅ h3 标签内容:');
  console.log('='.repeat(60));
  
  for (let i = 0; i < h3Elements.length; i++) {
    const text = await h3Elements[i].textContent();
    const href = await h3Elements[i].locator('a').getAttribute('href');
    console.log(`${(i + 1).toString().padStart(2)}. ${text}`);
    if (href) {
      console.log(`   链接: ${href}`);
    }
    console.log('');
  }
  
  console.log('='.repeat(60));
  console.log('🎉 测试完成！共抓取到 ' + h3Elements.length + ' 个 h3 标签');
  console.log('='.repeat(60));
  
  // 断言至少找到一个 h3 标签
  expect(h3Elements.length).toBeGreaterThan(0);
});
