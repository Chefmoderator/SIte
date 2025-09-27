from fastapi import FastAPI
from routers import seeds, users
from data.db import create_all_tables

app = FastAPI()

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



app.include_router(seeds.router)
app.include_router(users.router)

@app.post("/create_tables")
async def create_tables():
    await create_all_tables()
    return {"ok": True}