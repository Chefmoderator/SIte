from typing import Annotated, List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from data.auth import get_current_user
from data.db import get_session
from data.model import Users
from data.schemas import UserUpdate, UserOut


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)

SessionDep = Annotated[
    AsyncSession,
    Depends(get_session)
]


@router.get("/", response_model=List[UserOut])
async def get_all_users(
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    if not current_user.is_admin:
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    result = await session.execute(
        select(Users)
    )

    return result.scalars().all()


@router.get("/{user_id}", response_model=UserOut)
async def get_user(
    user_id: int,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    if not current_user.is_admin:
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    user = await session.get(
        Users,
        user_id
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return user


@router.put("/{user_id}", response_model=UserOut)
async def edit_user(
    user_id: int,
    user: UserUpdate,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    if not current_user.is_admin:
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    user_obj = await session.get(
        Users,
        user_id
    )

    if user_obj is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    user_data = user.model_dump(
        exclude_unset=True
    )

    if "password" in user_data:
        user_obj.set_password(
            user_data["password"]
        )
        user_data.pop("password")

    for key, value in user_data.items():
        setattr(user_obj, key, value)

    await session.commit()
    await session.refresh(user_obj)

    return user_obj


@router.patch("/{user_id}/status", response_model=UserOut)
async def change_user_status(
    user_id: int,
    is_active: bool,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    if not current_user.is_admin:
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    user = await session.get(
        Users,
        user_id
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.id == current_user.id and not is_active:
        raise HTTPException(
            status_code=400,
            detail="You cannot deactivate yourself"
        )

    user.is_active = is_active

    await session.commit()
    await session.refresh(user)

    return user


@router.delete("/{user_id}")
async def delete_user(
    user_id: int,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    if not current_user.is_admin:
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    user = await session.get(
        Users,
        user_id
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.id == current_user.id:
        raise HTTPException(
            status_code=400,
            detail="You cannot delete yourself"
        )

    user.is_active = False

    await session.commit()

    return {
        "status": True,
        "message": "User deactivated"
    }