from pydantic import BaseModel, Field
from typing import Optional


class Seed(BaseModel):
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
    price: int

class SeedOut(Seed):
    id: int
    model_config = {
        "from_attributes": True
    }


class UserCreate(BaseModel):
    login: str = Field(..., min_length=3, max_length=50)
    password: str = Field(..., min_length=6, max_length=128)
    is_admin: bool = False

class UserUpdate(BaseModel):
    login: Optional[str] = Field(None, min_length=3, max_length=50)
    password: Optional[str] = Field(None, min_length=6, max_length=128)
    is_admin: Optional[bool] = None

class UserOut(BaseModel):
    id: int
    login: str
    is_admin: bool

    model_config = {
        "from_attributes": True
    }


class FavoriteProducts(BaseModel):
    user_id: int
    seed_id: int

    model_config = {
        "from_attributes": True
    }


class ProductInBasket(BaseModel):
    user_id: int
    seed_id: int
    quantity: Optional[int] = 1

    model_config = {
        "from_attributes": True
    }


class ProductComparisons(BaseModel):
    user_id: int
    seed_id: int
    culture: str

    model_config = {
        "from_attributes": True
    }