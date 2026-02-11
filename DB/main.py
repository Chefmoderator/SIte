from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import seeds, users, favorites, basket, comparisons
from data.db import create_all_tables

app = FastAPI(title="Seed Shop API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(seeds.router)
app.include_router(users.router)
app.include_router(favorites.router)
app.include_router(basket.router)
app.include_router(comparisons.router)

@app.post("/create_tables")
async def create_tables():
    await create_all_tables()
    return {"ok": True}
