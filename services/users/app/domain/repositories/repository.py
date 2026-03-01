from typing import Generic, TypeVar, Optional, List, Any
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.ext.declarative import DeclarativeMeta
from sqlalchemy import select
from sqlalchemy.engine import Result

T = TypeVar('T', bound=DeclarativeMeta)

class BaseRepository(Generic[T]):
    def __init__(self, db: AsyncSession):
        self.db = db
        if not hasattr(self, 'model'):
            raise NotImplementedError("Miras alan sınıflar 'model' özniteliğini tanımlamalıdır.")

    async def get_by_id(self, item_id: Any) -> Optional[T]:
        return await self.db.get(self.model, item_id)

    async def get_all(self, skip: int = 0, limit: int = 100) -> List[T]:
        stmt = select(self.model).offset(skip).limit(limit)
        result: Result = await self.db.execute(stmt)

        return result.scalars().all()

    async def get_first_by(self, **kwargs) -> Optional[T]:
        stmt = select(self.model).filter_by(**kwargs)

        result: Result = await self.db.execute(stmt)
        return result.scalars().first()

    async def create(self, item_data: T) -> T:
        db_item = item_data

        self.db.add(db_item)
        await self.db.commit()
        await self.db.refresh(db_item)
        return db_item

    async def update(self, updated_item: T) -> T:
        self.db.add(updated_item)

        await self.db.commit()
        await self.db.refresh(updated_item)

        return updated_item

    async def delete(self, db_item: T) -> None:
        await self.db.delete(db_item)
        await self.db.commit()