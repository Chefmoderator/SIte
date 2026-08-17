from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship
from sqlalchemy import Integer, String, Boolean, DateTime, ForeignKey, DECIMAL, func
from passlib.hash import bcrypt


class Base(DeclarativeBase):
    pass


class Users(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    email: Mapped[str] = mapped_column(
        String(128),
        nullable=False,
        unique=True
    )

    first_name: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )

    last_name: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )

    middle_name: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )

    password: Mapped[str] = mapped_column(
        String(128),
        nullable=False
    )

    is_admin: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
        nullable=False
    )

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

    orders: Mapped[list["Orders"]] = relationship(
        "Orders",
        back_populates="user",
        cascade="all, delete-orphan"
    )

    def set_password(self, password: str):
        self.password = bcrypt.hash(password)

    def verify_password(self, password: str):
        return bcrypt.verify(password, self.password)

    def __repr__(self):
        return (
            f"<User(id={self.id}, "
            f"name='{self.last_name} {self.first_name} {self.middle_name}', "
            f"is_admin={self.is_admin})>"
        )


class Seeds(Base):
    __tablename__ = "seeds"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    culture: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    product_type: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )

    sort: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )

    ripeness_group: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )

    GMO: Mapped[bool] = mapped_column(
        Boolean,
        default=False
    )

    fruit_weight: Mapped[int] = mapped_column(
        Integer
    )

    fruit_color: Mapped[str] = mapped_column(
        String(50)
    )

    country_of_manufacture: Mapped[str] = mapped_column(
        String(50)
    )

    seeds_in_a_packing: Mapped[int] = mapped_column(
        Integer
    )

    type_of_cultivation: Mapped[str] = mapped_column(
        String(50)
    )

    sowing_dates: Mapped[str] = mapped_column(
        String(100)
    )

    maturation_period: Mapped[int] = mapped_column(
        Integer
    )

    producer: Mapped[str] = mapped_column(
        String(100)
    )

    image_path: Mapped[str] = mapped_column(
        String(200)
    )

    stock: Mapped[int] = mapped_column(
        Integer,
        default=0,
        nullable=False
    )

    price: Mapped[DECIMAL] = mapped_column(
        DECIMAL(10, 2),
        nullable=False
    )

    favorites: Mapped[list["Favorite"]] = relationship(
        "Favorite",
        back_populates="seed",
        cascade="all, delete-orphan"
    )

    basket: Mapped[list["Basket"]] = relationship(
        "Basket",
        back_populates="seed",
        cascade="all, delete-orphan"
    )

    comparisons: Mapped[list["Comparison"]] = relationship(
        "Comparison",
        back_populates="seed",
        cascade="all, delete-orphan"
    )

    order_items: Mapped[list["OrderItems"]] = relationship(
        "OrderItems",
        back_populates="seed"
    )

    def __repr__(self):
        return (
            f"<Seed(id={self.id}, "
            f"culture='{self.culture}', "
            f"product_type='{self.product_type}')>"
        )


class Favorite(Base):
    __tablename__ = "favorites"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False
    )

    seed_id: Mapped[int] = mapped_column(
        ForeignKey("seeds.id"),
        nullable=False
    )

    user: Mapped["Users"] = relationship(
        "Users",
        back_populates="favorites"
    )

    seed: Mapped["Seeds"] = relationship(
        "Seeds",
        back_populates="favorites"
    )


class Basket(Base):
    __tablename__ = "basket"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False
    )

    seed_id: Mapped[int] = mapped_column(
        ForeignKey("seeds.id"),
        nullable=False
    )

    quantity: Mapped[int] = mapped_column(
        Integer,
        default=1
    )

    user: Mapped["Users"] = relationship(
        "Users",
        back_populates="basket"
    )

    seed: Mapped["Seeds"] = relationship(
        "Seeds",
        back_populates="basket"
    )


class Comparison(Base):
    __tablename__ = "comparisons"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False
    )

    seed_id: Mapped[int] = mapped_column(
        ForeignKey("seeds.id"),
        nullable=False
    )

    culture: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )

    user: Mapped["Users"] = relationship(
        "Users",
        back_populates="comparisons"
    )

    seed: Mapped["Seeds"] = relationship(
        "Seeds",
        back_populates="comparisons"
    )


class Orders(Base):
    __tablename__ = "orders"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False
    )

    status: Mapped[str] = mapped_column(
        String(20),
        default="pending",
        nullable=False
    )

    total_price: Mapped[DECIMAL] = mapped_column(
        DECIMAL(10, 2),
        nullable=False
    )

    created_at: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    user: Mapped["Users"] = relationship(
        "Users",
        back_populates="orders"
    )

    items: Mapped[list["OrderItems"]] = relationship(
        "OrderItems",
        back_populates="order",
        cascade="all, delete-orphan"
    )


class OrderItems(Base):
    __tablename__ = "order_items"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    order_id: Mapped[int] = mapped_column(
        ForeignKey("orders.id"),
        nullable=False
    )

    seed_id: Mapped[int] = mapped_column(
        ForeignKey("seeds.id"),
        nullable=False
    )

    quantity: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    price: Mapped[DECIMAL] = mapped_column(
        DECIMAL(10, 2),
        nullable=False
    )

    order: Mapped["Orders"] = relationship(
        "Orders",
        back_populates="items"
    )

    seed: Mapped["Seeds"] = relationship(
        "Seeds",
        back_populates="order_items"
    )