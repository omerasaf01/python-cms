from automapper import mapper

from application.commands.user_registered_command import UserRegisteredCommand
from domain.repositories.user_repository import UserRepository
from infrastructure.db.models.user import UserModel


class UserRegisteredCommandHandler:
    def __init__(self, user_repo = UserRepository):
        self.user_repo = user_repo

    async def handle(self, request: UserRegisteredCommand):
        user_model = mapper.to(UserModel).map(request)
        await self.user_repo.create(user_model)