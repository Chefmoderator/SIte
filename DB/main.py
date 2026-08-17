from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from data.db import create_all_tables
from routers import (
    auth,
    basket,
    comparisons,
    favorites,
    seeds,
    users,
    orders,
    admin
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    print(">>> START STARTUP")

    try:
        print(">>> BEFORE create_all_tables")
        await create_all_tables()
        print(">>> AFTER create_all_tables")
    except Exception as e:
        print(">>> ERROR:", repr(e))
        raise

    print(">>> STARTUP FINISHED")
    yield

    print(">>> SHUTDOWN")


app = FastAPI(
    title="Seed Shop API",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    print("ROOT")
    return {"status": "ok"}

app.include_router(auth.router)
app.include_router(seeds.router)
app.include_router(users.router)
app.include_router(favorites.router)
app.include_router(basket.router)
app.include_router(comparisons.router)
app.include_router(orders.router)
app.include_router(admin.router)