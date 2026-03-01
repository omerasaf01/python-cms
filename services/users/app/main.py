from contextlib import asynccontextmanager

from alembic import command
from alembic.config import Config
from dotenv import load_dotenv
load_dotenv()
from scalar_fastapi import get_scalar_api_reference
from fastapi import FastAPI, Depends
import os
import uvicorn

from infrastructure.di.dependencies import message_bus

from api.v1.routes import router


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Applying Migrations... 1")

    database_url = os.environ["CONNECTION_STRING"].replace("+asyncpg", "")
    print("DATABASE_URL: ", database_url)

    alembic_cfg = Config("alembic.ini")
    alembic_cfg.set_main_option("sqlalchemy.url", database_url)

    try:
        command.upgrade(alembic_cfg, "head")
        print("Alembic migrations completed")

    except Exception as e:
        print("Migration failed:", e)

    print("Migrations applied successfully.")

    try:
        print("Starting message bus...")
        await message_bus.connect()
        print("Message bus connected successfully")

    except Exception as e:
        print(f"An error occurred while message bus creating: {e}")

    yield

    print("Closing message bus...")
    await message_bus.close()
app = FastAPI(
    title="Auth Service",
    lifespan=lifespan
)

@app.get("/scalar", include_in_schema=False)
async def scalar_html():
    return get_scalar_api_reference(
        # Your OpenAPI document
        openapi_url=app.openapi_url,
        # Avoid CORS issues (optional)
        scalar_proxy_url="https://proxy.scalar.com",
    )

app.include_router(router=router, prefix="/api/v1")

def main():
    uvicorn.run(host=os.environ["HOST"], port=int(os.environ["PORT"]), app="main:app", reload=(os.environ["ENVIRONMENT"] == "development"))

if __name__ == "__main__":
    main()
