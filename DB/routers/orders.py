from typing import Annotated, List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from data.auth import get_current_user
from data.db import get_session
from data.model import Basket, Orders, OrderItems, Seeds, Users
from data.schemas import OrderOut


router = APIRouter(
    prefix="/orders",
    tags=["Orders"]
)

SessionDep = Annotated[
    AsyncSession,
    Depends(get_session)
]


@router.post("/", response_model=OrderOut)
async def create_order(
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    result = await session.execute(
        select(Basket).where(
            Basket.user_id == current_user.id
        )
    )

    basket_items = result.scalars().all()

    if not basket_items:
        raise HTTPException(
            status_code=400,
            detail="Basket is empty"
        )

    total_price = 0

    for basket_item in basket_items:
        seed = await session.get(
            Seeds,
            basket_item.seed_id
        )

        if seed is None:
            raise HTTPException(
                status_code=404,
                detail=f"Seed {basket_item.seed_id} not found"
            )

        if basket_item.quantity > seed.stock:
            raise HTTPException(
                status_code=400,
                detail=(
                    f"Not enough stock for seed {seed.id}. "
                    f"Only {seed.stock} items left"
                )
            )

        total_price += (
            seed.price * basket_item.quantity
        )

    order = Orders(
        user_id=current_user.id,
        status="pending",
        total_price=total_price,
    )

    session.add(order)

    await session.flush()

    for basket_item in basket_items:
        seed = await session.get(
            Seeds,
            basket_item.seed_id
        )

        order_item = OrderItems(
            order_id=order.id,
            seed_id=seed.id,
            quantity=basket_item.quantity,
            price=seed.price,
        )

        session.add(order_item)

        seed.stock -= basket_item.quantity

        await session.delete(basket_item)

    await session.commit()
    await session.refresh(order)

    return order


@router.get("/", response_model=List[OrderOut])
async def get_user_orders(
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    result = await session.execute(
        select(Orders).where(
            Orders.user_id == current_user.id
        )
    )

    return result.scalars().all()


@router.get("/{order_id}", response_model=OrderOut)
async def get_order(
    order_id: int,
    session: SessionDep,
    current_user: Users = Depends(get_current_user),
):
    order = await session.get(
        Orders,
        order_id
    )

    if order is None:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    if order.user_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    return order