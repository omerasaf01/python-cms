from sqlalchemy.ext.asyncio import AsyncSession

from domain.repositories.repository import BaseRepository
from infrastructure.db.models.user import UserModel


class UserRepository(BaseRepository[UserModel]):
    def __init__(self, db: AsyncSession):
        self.model = UserModel
        super().__init__(db)