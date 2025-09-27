#model.py
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import Integer, String, Boolean

class Base(DeclarativeBase):
    pass

class Users(Base):
    __tablename__ = "Users"

    id: Mapped[int] = mapped_column(Integer,primary_key=True)
    login: Mapped[str] = mapped_column(String(50),nullable=False)
    password: Mapped[str] = mapped_column(String(128),nullable=False)
    is_admin: Mapped[bool] = mapped_column(Boolean, default=False,nullable=False)

    def __repr__(self):
        return f"<User(id={self.id}, login='{self.login}', is_admin={self.is_admin})>"




class Seeds(Base):
    __tablename__ = "seeds"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    title: Mapped[str] = mapped_column(String(100), nullable=False)
    culture: Mapped[str] = mapped_column(String(100), nullable=False)
    product_type: Mapped[str] = mapped_column(String(100), nullable=False)
    status: Mapped[bool] = mapped_column(Boolean, nullable=False)
    sort: Mapped[str] = mapped_column(String(100), nullable=False)
    ripeness_group: Mapped[str] = mapped_column(String(100), nullable=False)
    GMO: Mapped[bool] = mapped_column(Boolean, nullable=False)
    fruit_weight: Mapped[int] = mapped_column(Integer, nullable=False)
    fruit_color: Mapped[str] = mapped_column(String(50), nullable=False)
    country_of_manufacture: Mapped[str] = mapped_column(String(100), nullable=False)
    seeds_in_a_packing: Mapped[int] = mapped_column(Integer, nullable=False)
    type_of_cultivation: Mapped[str] = mapped_column(String(100), nullable=False)
    sowing_dates: Mapped[str] = mapped_column(String(100), nullable=False)
    maturation_period: Mapped[int] = mapped_column(Integer, nullable=False)
    producer: Mapped[str] = mapped_column(String(100), nullable=False)
    image_path: Mapped[str] = mapped_column(String(255), nullable=False)
    price: Mapped[int] = mapped_column(Integer, nullable=False)

