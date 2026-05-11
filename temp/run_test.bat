@echo off
echo Testing Python Playwright...
python -m playwright --version
if errorlevel 1 (
    echo Failed to run playwright
) else (
    echo Running test script...
    python "d:\code\vue2-vite\test_playwright_temp.py"
)
pause
