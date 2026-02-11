from fastapi import Depends, APIRouter, HTTPException
from sqlalchemy import select
from typing import Annotated, List
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError

from data.db import get_session
from data.model import Comparison
from data.schemas import ProductComparisons

router = APIRouter(prefix="/comparisons", tags=["Comparisons"])
SessionDep = Annotated[AsyncSession, Depends(get_session)]
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")  # путь к логину

SECRET_KEY = "25678"
ALGORITHM = "HS256"

async def get_current_user(token: str = Depends(oauth2_scheme)) -> int:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: int = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        return user_id
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")


@router.get("/", response_model=List[ProductComparisons])
async def get_comparisons(user_id: int = Depends(get_current_user), session: SessionDep = SessionDep):
    result = await session.execute(
        select(Comparison).where(Comparison.user_id == user_id)
    )
    items = result.scalars().all()
    return items


@router.post("/", response_model=ProductComparisons)
async def add_to_comparisons(item: ProductComparisons, user_id: int = Depends(get_current_user), session: SessionDep = SessionDep):
    exists = await session.execute(
        select(Comparison).where(
            Comparison.user_id == user_id,
            Comparison.seed_id == item.seed_id
        )
    )
    if exists.scalars().first():
        raise HTTPException(status_code=400, detail="Item already in comparisons")

    new_item = Comparison(user_id=user_id, seed_id=item.seed_id, culture=item.culture)
    session.add(new_item)
    await session.commit()
    await session.refresh(new_item)
    return new_item


@router.delete("/{comparison_id}")
async def delete_comparison(comparison_id: int, user_id: int = Depends(get_current_user), session: SessionDep = SessionDep):
    item = await session.get(Comparison, comparison_id)
    if not item or item.user_id != user_id:
        raise HTTPException(status_code=404, detail="Item not found or not yours")

    await session.delete(item)
    await session.commit()
    return {"ok": True, "message": f"Comparison item {comparison_id} removed"}
