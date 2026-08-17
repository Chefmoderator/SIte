from typing import Annotated, List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from data.auth import get_current_user
from data.db import get_session
from data.model import Comparison, Users
from data.schemas import ComparisonCreate, ComparisonOut


router = APIRouter(
    prefix="/comparisons",
    tags=["Comparisons"]
)

SessionDep = Annotated[
    AsyncSession,
    Depends(get_session)
]


@router.get(
    "/",
    response_model=List[ComparisonOut]
)
async def get_comparisons(
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    result = await session.execute(
        select(Comparison).where(
            Comparison.user_id == current_user.id
        )
    )

    return result.scalars().all()


@router.post(
    "/",
    response_model=ComparisonOut
)
async def add_to_comparisons(
    item: ComparisonCreate,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    exists = await session.execute(
        select(Comparison).where(
            Comparison.user_id == current_user.id,
            Comparison.seed_id == item.seed_id
        )
    )

    if exists.scalars().first():
        raise HTTPException(
            status_code=400,
            detail="Item already in comparisons"
        )

    comparison = Comparison(
        user_id=current_user.id,
        seed_id=item.seed_id,
        culture=item.culture
    )

    session.add(comparison)

    await session.commit()
    await session.refresh(comparison)

    return comparison


@router.delete(
    "/{seed_id}"
)
async def delete_comparison(
    seed_id: int,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    result = await session.execute(
        select(Comparison).where(
            Comparison.user_id == current_user.id,
            Comparison.seed_id == seed_id
        )
    )

    comparison = result.scalars().first()

    if comparison is None:
        raise HTTPException(
            status_code=404,
            detail="Comparison not found"
        )

    await session.delete(comparison)
    await session.commit()

    return {
        "status": True,
        "message": "Product removed from comparisons"
    }