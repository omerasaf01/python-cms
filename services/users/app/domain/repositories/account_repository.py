from fastapi.params import Depends
from sqlalchemy.ext.asyncio import AsyncSession

from domain.repositories.repository import BaseRepository
from infrastructure.db.models.account_model import AccountModel
from infrastructure.db.session import get_db


class AccountRepository(BaseRepository[AccountModel]):
    def __init__(self, db: AsyncSession = Depends(get_db)):
        self.model = AccountModel
        super().__init__(db)
