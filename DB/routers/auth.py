from os.path import exists
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from data.db import get_session
from data.model import Users
from data.schemas import UserCreate
from data.auth import create_access_token

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/register")
async def register(user_data: UserCreate, session: AsyncSession = Depends(get_session)):
    exists = await session.execute(
        select(Users).where(Users.login == user_data.login)
    )
    if exists.scalars().first():
        raise  HTTPException(400, "Login already exists")

    new_user = Users(
        login=user_data.login,
        is_admin=user_data.is_admin
    )
    new_user.set_password(user_data.password)

    session.add(new_user)
    await session.commit()
    await session.refresh(new_user)

    token = create_access_token({
        "user_id": new_user.id,
        "is_admin": new_user.is_admin
    })

    return {"token": token}

@router.post("/login")
async def login(data: UserCreate, session: AsyncSession = Depends(get_session)):

    query = await session.execute(
        select(Users).where(Users.login == data.login)
    )
    user = query.scalars().first()

    if not user or not user.verify_password(data.password):
        raise HTTPException(401, "Wrong login or password")

    token = create_access_token({
        "user_id": user.id,
        "is_admin": user.is_admin
    })

    return {"token": token}