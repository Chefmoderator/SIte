from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import Annotated, List
from data.db import get_session
from data.model import Seeds
from data.schemas import Seed

router = APIRouter(prefix="/seeds", tags=["Seeds"])
SessionDep = Annotated[AsyncSession, Depends(get_session)]



@router.get("/", response_model=List[Seed])
async def get_seeds(session: SessionDep):
    result = await session.execute(select(Seeds))
    seeds = result.scalars().all()
    return seeds



@router.post("/", response_model=Seed)
async def add_seed(seed: Seed, session: SessionDep):
    new_seed = Seeds(**seed.dict())
    session.add(new_seed)
    await session.commit()
    await session.refresh(new_seed)
    return new_seed



@router.delete("/{seed_id}")
async def remove_seed(seed_id: int, session: SessionDep):
    seed_obj = await session.get(Seeds, seed_id)
    if not seed_obj:
        raise HTTPException(status_code=404, detail="Seed not found")
    await session.delete(seed_obj)
    await session.commit()
    return {"ok": True, "message": f"Seed {seed_id} removed"}



@router.put("/{seed_id}", response_model=Seed)
async def edit_seed(seed_id: int, seed: Seed, session: SessionDep):
    seed_obj = await session.get(Seeds, seed_id)
    if not seed_obj:
        raise HTTPException(status_code=404, detail="Seed not found")

    for key, value in seed.dict().items():
        setattr(seed_obj, key, value)

    await session.commit()
    await session.refresh(seed_obj)
    return seed_obj
