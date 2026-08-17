from typing import Annotated, List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from data.db import get_session
from data.model import Seeds
from data.schemas import SeedCreate, SeedOut


router = APIRouter(
    prefix="/seeds",
    tags=["Seeds"]
)

SessionDep = Annotated[
    AsyncSession,
    Depends(get_session)
]


@router.get(
    "/",
    response_model=List[SeedOut]
)
async def get_seeds(
    session: SessionDep,
):
    result = await session.execute(
        select(Seeds)
    )

    return result.scalars().all()


@router.get(
    "/{seed_id}",
    response_model=SeedOut
)
async def get_seed(
    seed_id: int,
    session: SessionDep,
):
    seed = await session.get(
        Seeds,
        seed_id
    )

    if seed is None:
        raise HTTPException(
            status_code=404,
            detail="Seed not found"
        )

    return seed


@router.post(
    "/",
    response_model=SeedOut
)
async def add_seed(
    seed: SeedCreate,
    session: SessionDep,
):
    new_seed = Seeds(
        **seed.model_dump()
    )

    session.add(new_seed)

    await session.commit()
    await session.refresh(new_seed)

    return new_seed


@router.put(
    "/{seed_id}",
    response_model=SeedOut
)
async def edit_seed(
    seed_id: int,
    seed: SeedCreate,
    session: SessionDep,
):
    seed_obj = await session.get(
        Seeds,
        seed_id
    )

    if seed_obj is None:
        raise HTTPException(
            status_code=404,
            detail="Seed not found"
        )

    for key, value in seed.model_dump().items():
        setattr(
            seed_obj,
            key,
            value
        )

    await session.commit()
    await session.refresh(seed_obj)

    return seed_obj


@router.delete(
    "/{seed_id}"
)
async def remove_seed(
    seed_id: int,
    session: SessionDep,
):
    seed_obj = await session.get(
        Seeds,
        seed_id
    )

    if seed_obj is None:
        raise HTTPException(
            status_code=404,
            detail="Seed not found"
        )

    await session.delete(seed_obj)
    await session.commit()

    return {
        "status": True,
        "message": "Seed removed"
    }