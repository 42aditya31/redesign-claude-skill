@echo off
setlocal
title /redesign by Aditya Sharma
echo Installing personal Claude Code skill...
where.exe node.exe >nul 2>&1
if errorlevel 1 (
  echo Node.js 18 or newer is required. No settings changed.
  pause
  exit /b 1
)
node.exe "%~dp0install.cjs"
set "rc=%errorlevel%"
echo.
pause
exit /b %rc%
