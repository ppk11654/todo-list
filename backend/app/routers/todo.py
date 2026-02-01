# backend/app/routers/todo.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models.todo import Todo
from app.schemas.todo import TodoCreate, TodoResponse, TodoUpdate

router = APIRouter()

@router.get("/", response_model=List[TodoResponse])
def get_all_todos(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """取得所有待辦事項"""
    todos = db.query(Todo).order_by(Todo.created_at.desc()).offset(skip).limit(limit).all()
    return todos

@router.post("/", response_model=TodoResponse, status_code=status.HTTP_201_CREATED)
def create_todo(todo_data: TodoCreate, db: Session = Depends(get_db)):
    """新增一筆待辦事項"""
    # 移除前後空白
    content = todo_data.content.strip()
    if not content:
        raise HTTPException(status_code=422, detail="內容不可為空")
        
    new_todo = Todo(content=content)
    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)
    return new_todo

@router.get("/{todo_id}", response_model=TodoResponse)
def get_one_todo(todo_id: int, db: Session = Depends(get_db)):
    """取得單一待辦事項"""
    todo = db.query(Todo).filter(Todo.id == todo_id).first()
    if not todo:
        raise HTTPException(status_code=404, detail=f"找不到 ID 為 {todo_id} 的待辦事項")
    return todo
    
@router.put("/{todo_id}", response_model=TodoResponse)
def update_todo(todo_id: int, todo_data: TodoUpdate, db: Session = Depends(get_db)):
    """更新待辦事項 (內容或完成狀態)"""
    todo = db.query(Todo).filter(Todo.id == todo_id).first()
    if not todo:
        raise HTTPException(status_code=404, detail=f"找不到 ID 為 {todo_id} 的待辦事項")
    
    update_data = todo_data.model_dump(exclude_unset=True)
    
    # 檢查內容是否為空字串
    if "content" in update_data and not update_data["content"].strip():
        raise HTTPException(status_code=422, detail="內容不可為空")
    
    for key, value in update_data.items():
        setattr(todo, key, value)
    
    db.commit()
    db.refresh(todo)
    return todo

@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(todo_id: int, db: Session = Depends(get_db)):
    """刪除待辦事項"""
    todo = db.query(Todo).filter(Todo.id == todo_id).first()
    if not todo:
        raise HTTPException(status_code=404, detail=f"找不到 ID 為 {todo_id} 的待辦事項")
    
    db.delete(todo)
    db.commit()
    return None
