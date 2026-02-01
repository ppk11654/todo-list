# backend/app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.database import engine, Base
from app.models import * # 匯入所有 models 以便建立資料表
from app.routers import todo

@asynccontextmanager
async def lifespan(app: FastAPI):
    # 啟動時建立資料表
    Base.metadata.create_all(bind=engine)
    print("✅ 資料庫資料表已建立或已存在")
    yield

app = FastAPI(
    title="Neon Todo API",
    description="一個充滿未來科技感的待辦清單 API",
    version="1.0.0",
    lifespan=lifespan
)

# CORS 設定
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 引入路由
app.include_router(todo.router, prefix="/api/todos", tags=["Todos"])

@app.get("/", tags=["Root"])
def root():
    return {"message": "Welcome to Neon Todo API", "docs_url": "/docs"}

@app.get("/health", tags=["Health Check"])
def health_check():
    return {"status": "healthy"}
