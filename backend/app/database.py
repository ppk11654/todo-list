# backend/app/database.py
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os

# 確保 data 目錄存在
os.makedirs(os.path.join(os.path.dirname(__file__), '..', 'data'), exist_ok=True)
DATABASE_FILE_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'app.db')

SQLALCHEMY_DATABASE_URL = f"sqlite:///{DATABASE_FILE_PATH}"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
