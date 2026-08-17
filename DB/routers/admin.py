from typing import Annotated, List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from data.auth import get_current_admin
from data.db import get_session
from data.model import (
    Users,
    Seeds,
    Orders,
    OrderItems,
)
from data.schemas import (
    UserOut,
    SeedOut,
    OrderOut,
    OrderStatusUpdate,
)


router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)

SessionDep = Annotated[
    AsyncSession,
    Depends(get_session)
]


@router.get("/dashboard")
async def get_dashboard(
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
):
    users_result = await session.execute(
        select(func.count(Users.id)).where(
            Users.is_active == True
        )
    )

    products_result = await session.execute(
        select(func.count(Seeds.id))
    )

    orders_result = await session.execute(
        select(func.count(Orders.id))
    )

    revenue_result = await session.execute(
        select(
            func.coalesce(
                func.sum(Orders.total_price),
                0
            )
        ).where(
            Orders.status == "completed"
        )
    )

    status_result = await session.execute(
        select(
            Orders.status,
            func.count(Orders.id)
        ).group_by(
            Orders.status
        )
    )

    popular_result = await session.execute(
        select(
            OrderItems.seed_id,
            func.sum(OrderItems.quantity).label("quantity")
        )
        .join(
            Orders,
            Orders.id == OrderItems.order_id
        )
        .where(
            Orders.status == "completed"
        )
        .group_by(
            OrderItems.seed_id
        )
        .order_by(
            func.sum(OrderItems.quantity).desc()
        )
        .limit(10)
    )

    recent_result = await session.execute(
        select(Orders)
        .order_by(
            Orders.created_at.desc()
        )
        .limit(10)
    )

    order_statuses = {
        "pending": 0,
        "processing": 0,
        "shipped": 0,
        "completed": 0,
        "cancelled": 0,
    }

    for status, count in status_result.all():
        order_statuses[status] = count

    popular_products = [
        {
            "seed_id": seed_id,
            "quantity": quantity
        }
        for seed_id, quantity in popular_result.all()
    ]

    return {
        "users": users_result.scalar(),
        "products": products_result.scalar(),
        "orders": orders_result.scalar(),
        "revenue": revenue_result.scalar(),
        "order_statuses": order_statuses,
        "popular_products": popular_products,
        "recent_orders": recent_result.scalars().all()
    }


@router.get("/users", response_model=List[UserOut])
async def get_users(
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
):
    result = await session.execute(
        select(Users)
    )

    return result.scalars().all()


@router.patch("/users/{user_id}")
async def update_user(
    user_id: int,
    data: dict,
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
):
    user = await session.get(
        Users,
        user_id
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if "is_active" in data:
        user.is_active = data["is_active"]

    if "is_admin" in data:
        user.is_admin = data["is_admin"]

    await session.commit()
    await session.refresh(user)

    return user


@router.delete("/users/{user_id}")
async def delete_user(
    user_id: int,
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
):
    user = await session.get(
        Users,
        user_id
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    user.is_active = False

    await session.commit()

    return {
        "status": True,
        "message": "User deactivated"
    }


@router.get("/products", response_model=List[SeedOut])
async def get_products(
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
):
    result = await session.execute(
        select(Seeds)
    )

    return result.scalars().all()


@router.post("/products", response_model=SeedOut)
async def create_product(
    data: dict,
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
):
    seed = Seeds(**data)

    session.add(seed)

    await session.commit()
    await session.refresh(seed)

    return seed


@router.patch("/products/{seed_id}", response_model=SeedOut)
async def update_product(
    seed_id: int,
    data: dict,
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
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

    for key, value in data.items():
        if hasattr(seed, key):
            setattr(seed, key, value)

    await session.commit()
    await session.refresh(seed)

    return seed


@router.delete("/products/{seed_id}")
async def delete_product(
    seed_id: int,
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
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

    await session.delete(seed)
    await session.commit()

    return {
        "status": True,
        "message": "Product removed"
    }


@router.get("/orders", response_model=List[OrderOut])
async def get_orders(
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
):
    result = await session.execute(
        select(Orders)
        .order_by(
            Orders.created_at.desc()
        )
    )

    return result.scalars().all()


@router.get("/orders/{order_id}", response_model=OrderOut)
async def get_order(
    order_id: int,
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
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

    return order


@router.patch("/orders/{order_id}/status")
async def update_order_status(
    order_id: int,
    data: OrderStatusUpdate,
    session: SessionDep,
    current_admin: Users = Depends(get_current_admin),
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

    order.status = data.status.value

    await session.commit()
    await session.refresh(order)

    return order