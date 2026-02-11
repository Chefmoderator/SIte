from fastapi import Depends, APIRouter, HTTPException
from sqlalchemy import select
from typing import Annotated, List
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError

from data.db import get_session
from data.model import Basket
from data.schemas import ProductInBasket

router = APIRouter(prefix="/basket", tags=["Basket"])
SessionDep = Annotated[AsyncSession, Depends(get_session)]
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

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


@router.get("/", response_model=List[ProductInBasket])
async def get_user_basket(user_id: int = Depends(get_current_user), session: SessionDep = SessionDep):
    result = await session.execute(select(Basket).where(Basket.user_id == user_id))
    basket_items = result.scalars().all()
    return basket_items


@router.post("/", response_model=ProductInBasket)
async def add_to_basket(item: ProductInBasket, user_id: int = Depends(get_current_user), session: SessionDep = SessionDep):
    exists = await session.execute(
        select(Basket).where(
            Basket.user_id == user_id,
            Basket.seed_id == item.seed_id
        )
    )
    if exists.scalars().first():
        raise HTTPException(status_code=400, detail="Item already in basket")

    new_item = Basket(user_id=user_id, seed_id=item.seed_id)
    session.add(new_item)
    await session.commit()
    await session.refresh(new_item)
    return new_item


@router.delete("/{basket_id}")
async def delete_from_basket(basket_id: int, user_id: int = Depends(get_current_user), session: SessionDep = SessionDep):
    item = await session.get(Basket, basket_id)
    if not item or item.user_id != user_id:
        raise HTTPException(status_code=404, detail="Item not found or not yours")

    await session.delete(item)
    await session.commit()
    return {"ok": True, "message": f"Item {basket_id} removed from basket"}
