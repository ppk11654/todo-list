# ✨ Neon Todo - 霓虹待辦清單

> 一個使用 Node.js/Express + Python/FastAPI + SQLite 打造的全端待辦清單應用，具有未來科技感的霓虹與玻璃擬態介面。

## 🚀 快速開始

### 環境需求
- Node.js 18+ (下載: https://nodejs.org/)
- Python 3.10+ (下載: https://www.python.org/)
- uv (Python 套件管理器, 安裝: `pip install uv` 或 `curl -LsSf https://astral.sh/uv/install.sh | sh`)

### 安裝步驟

**1. Clone 專案**
```bash
git clone <your-repo-url>
cd neon-todo
```

**2. 安裝後端依賴**
```bash
cd backend
uv sync
cd ..
```

**3. 安裝前端依賴**
```bash
cd frontend
npm install
cd ..
```

**4. 啟動服務**

在專案根目錄執行：

Mac/Linux:
```bash
chmod +x start_all.sh
./start_all.sh
```

Windows:
```bat
start_all.bat
```

### 存取網址
| 服務 | 網址 |
|------|------|
| 🎨 前端應用 | http://localhost:3000 |
| ⚙️ 後端 API | http://localhost:8000 |
| 📚 API 文件 (Swagger UI) | http://localhost:8000/docs |

---

## 📁 專案結構
```
neon-todo/
├── frontend/
│   ├── server.js
│   ├── package.json
│   └── public/
│       ├── index.html
│       ├── css/style.css
│       └── js/
│           ├── api.js
│           ├── main.js
│           └── components/
│               ├── modal.js
│               ├── toast.js
│               └── todo.js
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models/todo.py
│   │   ├── schemas/todo.py
│   │   └── routers/todo.py
│   ├── data/app.db
│   └── pyproject.toml
├── README.md
├── start_all.sh
└── start_all.bat
```

## 🛠 技術棧
- **前端**: Node.js, Express (用於靜態伺服), Vanilla HTML/CSS/JS
- **後端**: Python, FastAPI
- **資料庫**: SQLite
- **套件管理**: npm (前端) / uv (後端)
- **API 文件**: Swagger UI (由 FastAPI 自動生成)

## 📝 功能列表
- [x] **顯示待辦**: 以玻璃擬態卡片風格展示所有待辦事項。
- [x] **空狀態與讀取**: 優雅處理資料載入中和列表為空的狀態。
- [x] **新增待辦**: 透過玻璃態 Modal 新增待辦，具備前端驗證。
- [x] **刪除待辦**: 提供確認對話框，防止誤刪。
- [x] **即時回饋**: 使用 Toast 通知使用者操作結果 (成功/失敗)。
- [x] **響應式設計**: 介面適應不同螢幕尺寸。
- [x] **動態效果**: 包含載入動畫、卡片交錯進入、按鈕光暈等特效。

## 🔧 API 端點
| 方法 | 路徑 | 說明 |
|------|------|------|
| `GET` | `/api/todos` | 取得所有待辦事項 |
| `POST`| `/api/todos` | 新增一筆待辦事項 |
| `GET` | `/api/todos/{id}` | 取得指定 ID 的待辦事項 |
| `PUT` | `/api/todos/{id}` | 更新指定 ID 的待辦事項 |
| `DELETE`| `/api/todos/{id}` | 刪除指定 ID 的待辦事項 |

---

## ❓ 常見問題

**Q: 啟動後端出現 "uv: command not found"**
A: 請確認已全域安裝 uv。執行 `pip install uv` 或參考官方文件：https://github.com/astral-sh/uv

**Q: Windows 啟動腳本的視窗閃退**
A: 請直接在 CMD 或 PowerShell 中執行 `start_all.bat`，不要雙擊。如果仍有問題，請分別進入 `frontend` 和 `backend` 目錄手動執行啟動指令。
