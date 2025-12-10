from domain.entities.account import Account
from infrastructure.db.models.account_model import AccountModel


class AccountMapper:
    @staticmethod
    def to_model(entity: Account):
        return AccountModel(
            id=entity.account_id,
            username=entity.username,
            email=entity.email,
            password_hash=entity.hashed_password
        )

    @staticmethod
    def to_entity(model):
        return Account(
            account_id=model.id,
            username=model.username,
            email=model.email,
        )

    @staticmethod
    def to_dto(model):
        pass
