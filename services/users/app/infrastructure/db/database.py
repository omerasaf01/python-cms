import os

from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession

CONNECTION_STRING = os.environ["CONNECTION_STRING"]

engine = create_async_engine(
    CONNECTION_STRING,
    echo = True,
    future = True
)

async_session_factory = async_sessionmaker(
    engine,
    expire_on_commit=False,
    class_=AsyncSession
)

def get_db_session_factory() -> async_sessionmaker[AsyncSession]:
    return async_session_factory