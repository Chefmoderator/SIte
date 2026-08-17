from typing import Annotated, List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from data.auth import get_current_user
from data.db import get_session
from data.model import Favorite, Users
from data.schemas import FavoriteCreate, FavoriteOut


router = APIRouter(
    prefix="/favorites",
    tags=["Favorites"]
)

SessionDep = Annotated[
    AsyncSession,
    Depends(get_session)
]


@router.get(
    "/",
    response_model=List[FavoriteOut]
)
async def get_user_favorites(
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    result = await session.execute(
        select(Favorite).where(
            Favorite.user_id == current_user.id
        )
    )

    return result.scalars().all()


@router.post(
    "/",
    response_model=FavoriteOut
)
async def add_to_favorite(
    data: FavoriteCreate,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    exists = await session.execute(
        select(Favorite).where(
            Favorite.user_id == current_user.id,
            Favorite.seed_id == data.seed_id
        )
    )

    if exists.scalars().first():
        raise HTTPException(
            status_code=400,
            detail="Product already in favorites"
        )

    favorite = Favorite(
        user_id=current_user.id,
        seed_id=data.seed_id
    )

    session.add(favorite)

    await session.commit()
    await session.refresh(favorite)

    return favorite


@router.delete(
    "/{seed_id}"
)
async def remove_favorite(
    seed_id: int,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    result = await session.execute(
        select(Favorite).where(
            Favorite.user_id == current_user.id,
            Favorite.seed_id == seed_id
        )
    )

    favorite = result.scalars().first()

    if favorite is None:
        raise HTTPException(
            status_code=404,
            detail="Favorite not found"
        )

    await session.delete(favorite)
    await session.commit()

    return {
        "status": True,
        "message": "Product removed from favorites"
    }