from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.responses import JSONResponse
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from data.db import get_session
from data.model import Users
from data.schemas import UserRegister, UserLogin
from data.auth import create_access_token, decode_token


router = APIRouter(
    prefix="/auth",
    tags=["Auth"]
)


@router.post("/register")
async def register(
    user_data: UserRegister,
    session: AsyncSession = Depends(get_session)
):
    email_exists = await session.execute(
        select(Users).where(
            Users.email == user_data.email
        )
    )

    if email_exists.scalars().first():
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    new_user = Users(
        email=user_data.email,
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        middle_name=user_data.middle_name,
    )

    new_user.set_password(user_data.password)

    session.add(new_user)

    await session.commit()
    await session.refresh(new_user)

    token = create_access_token({
        "user_id": new_user.id,
        "is_admin": new_user.is_admin
    })

    response = JSONResponse({
        "status": True
    })

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=60 * 60 * 24
    )

    return response


@router.post("/login")
async def login(
    data: UserLogin,
    session: AsyncSession = Depends(get_session)
):
    query = await session.execute(
        select(Users).where(
            Users.email == data.email
        )
    )

    user = query.scalars().first()

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Wrong email or password"
        )

    if not user.verify_password(data.password):
        raise HTTPException(
            status_code=401,
            detail="Wrong email or password"
        )

    if not user.is_active:
        raise HTTPException(
            status_code=403,
            detail="User account is inactive"
        )

    token = create_access_token({
        "user_id": user.id,
        "is_admin": user.is_admin
    })

    response = JSONResponse({
        "status": True
    })

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=60 * 60 * 24
    )

    return response


@router.get("/profile")
async def check_auth(
    request: Request,
    session: AsyncSession = Depends(get_session)
):
    token = request.cookies.get("access_token")

    if token is None:
        raise HTTPException(
            status_code=401,
            detail="Not authenticated"
        )

    payload = decode_token(token)

    user = await session.get(
        Users,
        payload["user_id"]
    )

    if user is None:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    if not user.is_active:
        raise HTTPException(
            status_code=403,
            detail="User account is inactive"
        )

    return {
        "authenticated": True,
        "user": {
            "id": user.id,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "middle_name": user.middle_name,
            "is_admin": user.is_admin,
            "is_active": user.is_active
        }
    }


@router.post("/logout")
async def logout():
    response = JSONResponse({
        "status": True
    })

    response.delete_cookie("access_token")

    return response