from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship
from sqlalchemy import Integer, String, Boolean, DateTime, ForeignKey, DECIMAL, func
from passlib.hash import bcrypt

class Base(DeclarativeBase):
    pass

class Users(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    login: Mapped[str] = mapped_column(String(50), nullable=False, unique=True)
    password: Mapped[str] = mapped_column(String(128), nullable=False)  # Хэш
    is_admin: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)

    created_at: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    last_login: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True),
        nullable=True
    )

    favorites: Mapped[list["Favorite"]] = relationship(
        "Favorite",
        back_populates="user",
        cascade="all, delete-orphan"
    )

    basket: Mapped[list["Basket"]] = relationship(
        "Basket",
        back_populates="user",
        cascade="all, delete-orphan"
    )

    comparisons: Mapped[list["Comparison"]] = relationship(
        "Comparison",
        back_populates="user",
        cascade="all, delete-orphan"
    )

    def set_password(self, password: str):
        self.password = bcrypt.hash(password)

    def verify_password(self, password: str):
        return bcrypt.verify(password, self.password)

    def __repr__(self):
        return f"<User(id={self.id}, login='{self.login}', is_admin={self.is_admin})>"


class Seeds(Base):
    __tablename__ = "seeds"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    culture: Mapped[str] = mapped_column(String(100), nullable=False)
    product_type: Mapped[str] = mapped_column(String(50), nullable=False)
    sort: Mapped[str] = mapped_column(String(50), nullable=False)
    ripeness_group: Mapped[str] = mapped_column(String(50), nullable=False)
    GMO: Mapped[bool] = mapped_column(Boolean, default=False)
    fruit_weight: Mapped[int] = mapped_column(Integer)
    fruit_color: Mapped[str] = mapped_column(String(50))
    country_of_manufacture: Mapped[str] = mapped_column(String(50))
    seeds_in_a_packing: Mapped[int] = mapped_column(Integer)
    type_of_cultivation: Mapped[str] = mapped_column(String(50))
    sowing_dates: Mapped[str] = mapped_column(String(100))
    maturation_period: Mapped[int] = mapped_column(Integer)
    producer: Mapped[str] = mapped_column(String(100))
    image_path: Mapped[str] = mapped_column(String(200))
    price: Mapped[DECIMAL(10, 2)] = mapped_column(DECIMAL(10, 2), nullable=False)

    favorites: Mapped[list["Favorite"]] = relationship("Favorite", back_populates="seed", cascade="all, delete-orphan")
    basket: Mapped[list["Basket"]] = relationship("Basket", back_populates="seed", cascade="all, delete-orphan")
    comparisons: Mapped[list["Comparison"]] = relationship("Comparison", back_populates="seed", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Seed(id={self.id}, culture='{self.culture}', product_type='{self.product_type}')>"

class Favorite(Base):
    __tablename__ = "favorites"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)
    seed_id: Mapped[int] = mapped_column(ForeignKey("seeds.id"), nullable=False)

    user: Mapped["Users"] = relationship("Users", back_populates="favorites")
    seed: Mapped["Seeds"] = relationship("Seeds", back_populates="favorites")

class Basket(Base):
    __tablename__ = "basket"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)
    seed_id: Mapped[int] = mapped_column(ForeignKey("seeds.id"), nullable=False)
    quantity: Mapped[int] = mapped_column(Integer, default=1)

    user: Mapped["Users"] = relationship("Users", back_populates="basket")
    seed: Mapped["Seeds"] = relationship("Seeds", back_populates="basket")

class Comparison(Base):
    __tablename__ = "comparisons"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)
    seed_id: Mapped[int] = mapped_column(ForeignKey("seeds.id"), nullable=False)
    culture: Mapped[str] = mapped_column(String(50), nullable=False)

    user: Mapped["Users"] = relationship("Users", back_populates="comparisons")
    seed: Mapped["Seeds"] = relationship("Seeds", back_populates="comparisons")
