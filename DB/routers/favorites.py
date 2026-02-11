from fastapi import Depends, APIRouter, HTTPException
from sqlalchemy import select
from typing import Annotated, List
from sqlalchemy.ext.asyncio import AsyncSession
from data.db import get_session
from data.model import Favorite
from data.schemas import FavoriteProducts, UserOut
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError

router = APIRouter(prefix="/favorites", tags=["Favorites"])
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


@router.get("/", response_model=List[FavoriteProducts])
async def get_user_favorites(user_id: int = Depends(get_current_user), session: SessionDep = SessionDep):
    result = await session.execute(
        select(Favorite).where(Favorite.user_id == user_id)
    )
    favorites = result.scalars().all()
    return favorites


@router.post("/", response_model=FavoriteProducts)
async def add_to_favorite(data: FavoriteProducts, user_id: int = Depends(get_current_user), session: SessionDep = SessionDep):
    exists = await session.execute(
        select(Favorite).where(
            Favorite.user_id == user_id,
            Favorite.seed_id == data.seed_id
        )
    )

    if exists.scalars().first():
        raise HTTPException(status_code=400, detail="Product already in favorites")

    new_favorite = Favorite(user_id=user_id, seed_id=data.seed_id)
    session.add(new_favorite)
    await session.commit()
    await session.refresh(new_favorite)
    return new_favorite


@router.delete("/{seed_id}")
async def remove_favorite(seed_id: int, user_id: int = Depends(get_current_user), session: SessionDep = SessionDep):
    query = await session.execute(
        select(Favorite).where(
            Favorite.user_id == user_id,
            Favorite.seed_id == seed_id
        )
    )
    favorite_obj = query.scalars().first()
    if not favorite_obj:
        raise HTTPException(status_code=404, detail="Favorite not found")

    await session.delete(favorite_obj)
    await session.commit()
    return {"ok": True, "message": f"Favorite {seed_id} removed for user {user_id}"}
