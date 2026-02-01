@echo off
chcp 65001 >nul
echo ==========================================
echo 🚀 啟動 Neon Todo 全端開發環境
echo ==========================================

SET PYTHONIOENCODING=utf-8

echo 📦 啟動後端 (FastAPI on port 8000)...
:: 改用虛擬環境中的 python 直接啟動，避免 uv 的輸入重新導向問題
start "Backend-FastAPI" cmd /k "cd backend && .venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

timeout /t 3 /nobreak >nul

echo 🎨 啟動前端 (Express on port 3000)...
start "Frontend-Express" cmd /k "cd frontend && node server.js"

echo.
echo ==========================================
echo ✅ 服務啟動指令已送出！
echo.
echo 🎨 前端串接位址: http://localhost:3000
echo ⚙️  後端 API 位址: http://localhost:8000
echo 📚 API 文件: http://localhost:8000/docs
echo.
echo 請在新開啟的視窗中查看執行狀況。
echo ==========================================
