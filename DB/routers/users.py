from fastapi import Depends, APIRouter, HTTPException
from sqlalchemy import select
from typing import Annotated, List
from sqlalchemy.ext.asyncio import AsyncSession
from data.db import get_session
from data.model import Users
from data.schemas import UserCreate, UserUpdate, UserOut
from passlib.hash import bcrypt

router = APIRouter(prefix="/users", tags=["Users"])
SessionDep = Annotated[AsyncSession, Depends(get_session)]


@router.get("/", response_model=List[UserOut])
async def get_users(sessions: SessionDep):
    result = await sessions.execute(select(Users))
    users = result.scalars().all()
    return users


@router.post("/", response_model=UserOut)
async def add_user(user: UserCreate, sessions: SessionDep):
    hashed_password = bcrypt.hash(user.password)
    new_user = Users(**user.dict(exclude={"password"}), password=hashed_password)

    sessions.add(new_user)
    await sessions.commit()
    await sessions.refresh(new_user)
    return new_user


@router.delete("/{user_id}")
async def delete_user(user_id: int, sessions: SessionDep):
    user_obj = await sessions.get(Users, user_id)
    if not user_obj:
        raise HTTPException(status_code=404, detail="User not found")
    await sessions.delete(user_obj)
    await sessions.commit()
    return {"ok": True, "message": f"User {user_id} deleted"}


@router.put("/{user_id}", response_model=UserOut)
async def edit_user(user_id: int, user: UserUpdate, sessions: SessionDep):
    user_obj = await sessions.get(Users, user_id)
    if not user_obj:
        raise HTTPException(status_code=404, detail="User not found")

    user_data = user.dict(exclude_unset=True)

    if "password" in user_data:
        user_data["password"] = bcrypt.hash(user_data["password"])

    for key, value in user_data.items():
        setattr(user_obj, key, value)

    await sessions.commit()
    await sessions.refresh(user_obj)
    return user_obj
