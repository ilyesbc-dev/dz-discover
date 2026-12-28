@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required. Install Node.js 24 or newer first.
  pause
  exit /b 1
)
if not exist "out\index.html" (
  echo This is the source version. Run npm ci and npm run build first.
  pause
  exit /b 1
)
start "DZ DISCOVER local server" cmd /k "node scripts\serve.mjs"
timeout /t 2 /nobreak >nul
start "" "http://localhost:3000"
