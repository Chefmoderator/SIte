from pydantic import BaseModel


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
    price: int

class UserCreate(BaseModel):
    login: str
    password: str
    is_admin: bool