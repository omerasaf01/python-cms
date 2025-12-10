import os

from sqlalchemy.ext.asyncio import create_async_engine

CONNECTION_STRING = os.environ["CONNECTION_STRING"]

engine = create_async_engine(
    CONNECTION_STRING,
    echo = True,
    future = True
)
