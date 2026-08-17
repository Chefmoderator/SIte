from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime
from decimal import Decimal
from enum import Enum


class SeedCreate(BaseModel):
    culture: str
    product_type: str
    sort: str
    ripeness_group: str
    GMO: bool
    fruit_weight: int
    fruit_color: str
    country_of_manufacture: str
    seeds_in_a_packing: int
    type_of_cultivation: str
    sowing_dates: str
    maturation_period: int
    producer: str
    image_path: str
    stock: int = Field(
        ...,
        ge=0
    )
    price: Decimal

class SeedOut(SeedCreate):
    id: int

    model_config = {
        "from_attributes": True
    }


class UserRegister(BaseModel):
    email: EmailStr

    first_name: str = Field(
        ...,
        min_length=2,
        max_length=50
    )

    last_name: str = Field(
        ...,
        min_length=2,
        max_length=50
    )

    middle_name: Optional[str] = Field(
        None,
        max_length=50
    )

    password: str = Field(
        ...,
        min_length=6,
        max_length=128
    )


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    first_name: Optional[str] = Field(
        None,
        min_length=2,
        max_length=50
    )

    last_name: Optional[str] = Field(
        None,
        min_length=2,
        max_length=50
    )

    middle_name: Optional[str] = Field(
        None,
        max_length=50
    )

    password: Optional[str] = Field(
        None,
        min_length=6,
        max_length=128
    )


class UserOut(BaseModel):
    id: int
    email: EmailStr

    first_name: str
    last_name: str
    middle_name: Optional[str]

    is_admin: bool
    is_active: bool

    created_at: datetime
    last_login: Optional[datetime]

    model_config = {
        "from_attributes": True
    }


class FavoriteCreate(BaseModel):
    seed_id: int


class FavoriteOut(BaseModel):
    id: int
    user_id: int
    seed_id: int

    model_config = {
        "from_attributes": True
    }


class BasketCreate(BaseModel):
    seed_id: int
    quantity: int = Field(
        default=1,
        ge=1
    )


class BasketOut(BaseModel):
    id: int
    user_id: int
    seed_id: int
    quantity: int

    model_config = {
        "from_attributes": True
    }


class ComparisonCreate(BaseModel):
    seed_id: int
    culture: str


class ComparisonOut(BaseModel):
    id: int
    user_id: int
    seed_id: int
    culture: str

    model_config = {
        "from_attributes": True
    }


class OrderStatus(str, Enum):
    pending = "pending"
    processing = "processing"
    shipped = "shipped"
    completed = "completed"
    cancelled = "cancelled"


class OrderCreate(BaseModel):
    pass


class OrderItemCreate(BaseModel):
    seed_id: int
    quantity: int = Field(
        ...,
        ge=1
    )


class OrderItemOut(BaseModel):
    id: int
    order_id: int
    seed_id: int

    quantity: int
    price: Decimal

    model_config = {
        "from_attributes": True
    }


class OrderStatusUpdate(BaseModel):
    status: OrderStatus


class OrderOut(BaseModel):
    id: int
    user_id: int

    status: OrderStatus

    total_price: Decimal

    created_at: datetime
    updated_at: datetime

    items: list[OrderItemOut] = []

    model_config = {
        "from_attributes": True
    }