from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import Annotated
from data.db import get_session
from data.model import Seeds
from data.schemas import SeedCreate

router = APIRouter(prefix="/seeds", tags=["Seeds"])
SessionDep = Annotated[AsyncSession, Depends(get_session)]


@router.get("/")
async def get_seeds(session: SessionDep):
    result = await session.execute(select(Seeds))
    return result.scalars().all()


@router.post("/")
async def add_seed(seed: SeedCreate, session: SessionDep):
    new_seed = Seeds(**seed.dict())
    session.add(new_seed)
    await session.commit()
    await session.refresh(new_seed)
    return {"ok": True, "seed": new_seed}


@router.delete("/{seed_id}")
async def remove_seed(seed_id: int, session: SessionDep):
    seed_obj = await session.get(Seeds, seed_id)
    if not seed_obj:
        raise HTTPException(status_code=404, detail="Seed not found")
    session.delete(seed_obj)
    await session.commit()
    return {"ok": True}


@router.put("/{seed_id}")
async def edit_seed(seed_id: int, seed: SeedCreate, session: SessionDep):
    seed_obj = await session.get(Seeds, seed_id)
    if not seed_obj:
        raise HTTPException(status_code=404, detail="Seed not found")
    for key, value in seed.dict().items():
        setattr(seed_obj, key, value)
    await session.commit()
    await session.refresh(seed_obj)
    return {"ok": True, "seed": seed_obj}
