# backend/app/schemas/todo.py
from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

class TodoBase(BaseModel):
    content: str = Field(min_length=1, max_length=100, description="待辦事項內容")
    completed: bool = False

class TodoCreate(BaseModel):
    content: str = Field(min_length=1, max_length=100)

class TodoUpdate(BaseModel):
    content: Optional[str] = Field(None, min_length=1, max_length=100)
    completed: Optional[bool] = None

class TodoResponse(BaseModel):
    id: int
    content: str
    completed: bool
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True # Pydantic v2
