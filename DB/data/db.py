from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker
from data.model import Base
from config.config import DATABASE_URL

engine = create_async_engine(DATABASE_URL)
new_session = async_sessionmaker(engine, expire_on_commit=False)

async def get_session():
    async with new_session() as session:
        yield session

async def create_all_tables():
    async with engine.begin() as conn:
        print("Создаем таблицы...")
        await conn.run_sync(Base.metadata.create_all)
        print("Таблицы созданы!")
