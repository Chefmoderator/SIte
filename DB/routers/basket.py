from typing import Annotated, List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from data.auth import get_current_user
from data.db import get_session
from data.model import Basket, Seeds, Users
from data.schemas import BasketCreate, BasketOut


router = APIRouter(
    prefix="/basket",
    tags=["Basket"]
)

SessionDep = Annotated[
    AsyncSession,
    Depends(get_session)
]


@router.get("/", response_model=List[BasketOut])
async def get_user_basket(
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    result = await session.execute(
        select(Basket).where(
            Basket.user_id == current_user.id
        )
    )

    return result.scalars().all()


@router.post("/", response_model=BasketOut)
async def add_to_basket(
    item: BasketCreate,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    # Проверяем, существует ли товар
    seed = await session.get(
        Seeds,
        item.seed_id
    )

    if seed is None:
        raise HTTPException(
            status_code=404,
            detail="Seed not found"
        )

    # Проверяем, хватает ли товара на складе
    if item.quantity > seed.stock:
        raise HTTPException(
            status_code=400,
            detail=f"Only {seed.stock} items left in stock"
        )

    # Проверяем, есть ли этот товар уже в корзине
    result = await session.execute(
        select(Basket).where(
            Basket.user_id == current_user.id,
            Basket.seed_id == item.seed_id,
        )
    )

    basket_item = result.scalars().first()

    # Если товар уже есть в корзине
    if basket_item:
        new_quantity = (
            basket_item.quantity + item.quantity
        )

        # Проверяем общее количество
        if new_quantity > seed.stock:
            raise HTTPException(
                status_code=400,
                detail=f"Only {seed.stock} items left in stock"
            )

        basket_item.quantity = new_quantity

        await session.commit()
        await session.refresh(basket_item)

        return basket_item

    # Если товара ещё нет в корзине
    basket_item = Basket(
        user_id=current_user.id,
        seed_id=item.seed_id,
        quantity=item.quantity,
    )

    session.add(basket_item)

    await session.commit()
    await session.refresh(basket_item)

    return basket_item


@router.delete("/{seed_id}")
async def delete_from_basket(
    seed_id: int,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    result = await session.execute(
        select(Basket).where(
            Basket.user_id == current_user.id,
            Basket.seed_id == seed_id,
        )
    )

    basket_item = result.scalars().first()

    if basket_item is None:
        raise HTTPException(
            status_code=404,
            detail="Item not found"
        )

    await session.delete(basket_item)
    await session.commit()

    return {
        "status": True,
        "message": "Item removed from basket"
    }