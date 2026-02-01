#!/bin/bash
echo "=========================================="
echo "🚀 啟動 Neon Todo 全端開發環境"
echo "=========================================="

# 啟動後端
echo "📦 啟動後端 (FastAPI on port 8000)..."
cd backend
uv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
cd ..

sleep 3

# 啟動前端
echo "🎨 啟動前端 (Express on port 3000)..."
cd frontend
node server.js &
FRONTEND_PID=$!
cd ..

echo ""
echo "=========================================="
echo "✅ 服務已啟動！"
echo ""
echo "🎨 前端: http://localhost:3000"
echo "⚙️  後端: http://localhost:8000"
echo "📚 API 文件: http://localhost:8000/docs"
echo ""
echo "按 Ctrl+C 停止所有服務"
echo "=========================================="

trap "echo '...正在關閉服務'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait
