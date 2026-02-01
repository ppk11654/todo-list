#!/bin/bash
echo "=========================================="
echo "🔍 P6 最終自我驗證 (Neon Todo)"
echo "=========================================="

ERRORS=0
WARNINGS=0

# 1. 目錄結構檢查
echo ""
echo "📁 [1/6] 目錄結構檢查"
if [ -d "./frontend" ] && [ -d "./backend" ] && [ -f "./frontend/server.js" ] && [ -f "./backend/app/main.py" ]; then
    echo "✅ 全端專案結構正確"
else
    echo "❌ 關鍵檔案或目錄缺失，結構不正確"
    ERRORS=$((ERRORS + 1))
fi

# 2. 依賴檔案檢查
echo ""
echo "📦 [2/6] 依賴檔案檢查"
if [ -f "./frontend/package.json" ]; then
    echo "✅ frontend/package.json 存在"
else
    echo "❌ frontend/package.json 不存在"
    ERRORS=$((ERRORS + 1))
fi
if [ -f "./backend/pyproject.toml" ]; then
    echo "✅ backend/pyproject.toml 存在"
else
    echo "❌ backend/pyproject.toml 不存在"
    ERRORS=$((ERRORS + 1))
fi

# 3. pip 使用檢查
echo ""
echo "🐍 [3/6] Python 套件管理檢查 (uv-only)"
PIP_USAGE=$(grep -r "pip install" . --exclude-dir=node_modules --exclude-dir=.venv 2>/dev/null || true)
if [ -n "$PIP_USAGE" ]; then
    echo "❌ 發現 'pip install' 硬編碼，應改為 uv"
    echo "$PIP_USAGE"
    ERRORS=$((ERRORS + 1))
else
    echo "✅ 未發現 pip install（正確使用 uv）"
fi

# 4. 啟動腳本檢查
echo ""
echo "🚀 [4/6] 啟動腳本檢查"
if [ -f "./start_all.sh" ] && [ -f "./start_all.bat" ]; then
    echo "✅ 跨平台啟動腳本 (start_all) 存在"
else
    echo "❌ 缺少 start_all.sh 或 start_all.bat"
    ERRORS=$((ERRORS + 1))
fi

# 5. README 檢查
echo ""
echo "📖 [5/6] README 檢查"
if [ -f "./README.md" ]; then
    if grep -q "localhost:3000" ./README.md && grep -q "localhost:8000" ./README.md; then
        echo "✅ README 包含前後端啟動網址"
    else
        echo "⚠️ README 缺少 localhost 網址說明"
        WARNINGS=$((WARNINGS + 1))
    fi
else
    echo "❌ README.md 不存在"
    ERRORS=$((ERRORS + 1))
fi

# 6. SQLite 資料庫目錄
echo ""
echo "💾 [6/6] 資料庫目錄檢查"
if [ -d "./backend/data" ]; then
    echo "✅ backend/data 目錄存在"
else
    echo "⚠️ backend/data 目錄不存在（啟動時會自動建立）"
    WARNINGS=$((WARNINGS + 1))
fi

# 總結
echo ""
echo "=========================================="
echo "📊 驗證結果"
echo "=========================================="
echo "❌ 錯誤: $ERRORS"
echo "⚠️ 警告: $WARNINGS"

if [ $ERRORS -gt 0 ]; then
    echo ""
    echo "🛑 驗證失敗！請根據上述錯誤進行修正。"
    exit 1
else
    echo ""
    echo "✅ 驗證通過！專案已準備就緒。"
fi
echo "=========================================="
