@echo off
title Baba Farid Real Estate — Local Server
cd /d "%~dp0"
echo ============================================
echo   Baba Farid Real Estate - Starting Website
echo ============================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Please install Node.js LTS from https://nodejs.org
  pause
  exit /b 1
)
if not exist "node_modules" (
  echo Installing project dependencies...
  call npm install
)
echo Starting dev server and opening browser...
start "" http://localhost:5173
call npm run dev
pause
