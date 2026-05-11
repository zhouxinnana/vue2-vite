#!/usr/bin/env python
# -*- coding: utf-8 -*-
import sys
import os

# 尝试导入 playwright，如果失败则给出提示
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print("=" * 60)
    print("❌ 错误: 未找到 Playwright 模块")
    print("=" * 60)
    print("\n请运行以下命令安装 Playwright:")
    print("  python -m pip install playwright")
    print("  python -m playwright install chromium")
    print("\n或者如果你使用的是特定的 Python 版本:")
    print(f"  当前 Python: {sys.executable}")
    print("=" * 60)
    sys.exit(1)

def test_baidu():
    print("=" * 60)
    print("🎭 开始测试 Playwright - 抓取百度首页 h3 标签")
    print("=" * 60)
    
    try:
        with sync_playwright() as p:
            print("\n🚀 启动浏览器...")
            browser = p.chromium.launch(headless=True)
            page = browser.new_page()
            
            print("📄 访问百度...")
            page.goto("https://www.baidu.com", wait_until="networkidle")
            
            # 获取 h3 标签内容
            print("🔍 查找 h3 标签...")
            h3_elements = page.query_selector_all("h3")
            
            print("\n" + "=" * 60)
            print(f"✅ 成功找到 {len(h3_elements)} 个 h3 标签:")
            print("=" * 60)
            
            for i, h3 in enumerate(h3_elements, 1):
                text = h3.inner_text()
                print(f"{i:2d}. {text}")
            
            print("=" * 60)
            print("🎉 测试完成!")
            print("=" * 60)
            
            browser.close()
            
    except Exception as e:
        print("\n" + "=" * 60)
        print(f"❌ 测试失败: {str(e)}")
        print("=" * 60)
        import traceback
        traceback.print_exc()
        sys.exit(1)

if __name__ == "__main__":
    test_baidu()
