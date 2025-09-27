from fastapi import Depends, APIRouter, HTTPException
from sqlalchemy import select
from typing import Annotated
from sqlalchemy.ext.asyncio import AsyncSession
from data.db import get_session
from data.model import Users  # <-- должно быть Users
from data.schemas import UserCreate

router = APIRouter(prefix="/users", tags=["Users"])
SessionDep = Annotated[AsyncSession, Depends(get_session)]

@router.get("/")
async def get_users(sessions: SessionDep):
    users_obj = await sessions.execute(select(Users))
    return users_obj.scalars().all()

@router.post("/")
async def add_user(user: UserCreate, sessions: SessionDep):
    new_user = Users(**user.dict())
    sessions.add(new_user)
    await sessions.commit()
    return {"ok": True}

@router.delete("/{user_id}")
async def delete_user(user_id: int, sessions: SessionDep):
    user_obj = await sessions.get(Users, user_id)
    if not user_obj:
        raise HTTPException(status_code=404, detail="User not found")
    await sessions.delete(user_obj)
    await sessions.commit()
    return {"ok": True}

@router.put("/{user_id}")
async def edit_user(user_id: int, sessions: SessionDep, user: UserCreate):
    user_obj = await sessions.get(Users, user_id)
    if not user_obj:
        raise HTTPException(status_code=404, detail="User not found")
    for key, value in user.dict().items():
        setattr(user_obj, key, value)
    await sessions.commit()
    await sessions.refresh(user_obj)
    return {"ok": True, "user": user_obj}
