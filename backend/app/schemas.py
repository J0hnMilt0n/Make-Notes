from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

# User Schemas
class UserBase(BaseModel):
    user_email: EmailStr
    user_name: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    user_id: str
    created_on: datetime
    last_update: datetime

    class Config:
        from_attributes = True

# Note Schemas
class NoteBase(BaseModel):
    note_title: str
    note_content: str

class NoteCreate(NoteBase):
    pass

class NoteUpdate(BaseModel):
    note_title: Optional[str] = None
    note_content: Optional[str] = None

class NoteResponse(NoteBase):
    note_id: str
    created_on: datetime
    last_update: datetime

    class Config:
        from_attributes = True

# Auth Schemas
class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class TokenData(BaseModel):
    user_email: Optional[str] = None
