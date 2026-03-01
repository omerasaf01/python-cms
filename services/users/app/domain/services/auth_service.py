from datetime import datetime, timezone, timedelta
import os

import jwt
from fastapi.params import Depends
from pwdlib import PasswordHash
from starlette.exceptions import HTTPException
from starlette.status import HTTP_401_UNAUTHORIZED, HTTP_409_CONFLICT

from domain.entities.account import Account
from domain.events.user_events import UserRegisteredEvent
from domain.repositories.account_repository import AccountRepository
from dto.request.signin_request_dto import SigninRequestDto
from dto.request.signup_request_dto import SignupRequestDto
from infrastructure.db.models import AccountModel
from infrastructure.di.dependencies import MessageBusDep, get_message_bus
from infrastructure.messaging.message_bus import MessageBus
from mappers.account_mapper import AccountMapper

ALGORITHM = "HS256"

class AuthService:
    def __init__(self, account_repo: AccountRepository = Depends(AccountRepository), message_bus: MessageBus = Depends(get_message_bus)):
        self.account_repository = account_repo
        self.message_bus = message_bus

    async def sign_up(self, request: SignupRequestDto) -> dict[str, bool]:
        username_check = await self.account_repository.get_first_by(username=request.username)
        email_check = await self.account_repository.get_first_by(email=request.username)

        if username_check is not None or email_check is not None:
            raise HTTPException(
                status_code=HTTP_409_CONFLICT,
                detail="Username or email already exists."
            )

        password_hash = PasswordHash.recommended()
        hashed_password = password_hash.hash(request.password)
        account = Account(
            username=request.username,
            email=request.email
        )
        account.update_password(hashed_password)
        account_model = AccountMapper.to_model(account)
        result = await self.account_repository.create(account_model)

        await self.message_bus.publish(UserRegisteredEvent(
            account_id = result.id,
            name = request.name,
            email = request.email,
            username = request.username,
            profile_photo = request.profile_photo
        ))

        return { "IsSuccess": True }

    async def sign_in(self, request: SigninRequestDto):
        account_model: AccountModel = await self.account_repository.get_first_by(email=request.email)

        if account_model is None:
            raise HTTPException(status_code=HTTP_401_UNAUTHORIZED, detail="Invalid email or password.")

        password_hash = PasswordHash.recommended()
        is_valid_password = password_hash.verify(request.password, account_model.password_hash)

        if not is_valid_password:
            raise HTTPException(status_code=HTTP_401_UNAUTHORIZED, detail="Invalid email or password.")

        account = AccountMapper.to_entity(account_model)
        access_token = self._create_access_token(account)

        return { "access_token": access_token, "token_type": "bearer" }

    @staticmethod
    def _create_access_token(account: Account) -> str:
        payload = { "sub": account.username, "exp": None }
        secret_key = os.environ["SECRET_KEY"]
        expire_minutes = os.environ["ACCESS_TOKEN_EXPIRE_MINUTES"]
        algorithm = ALGORITHM

        payload["exp"] = str(datetime.now(timezone.utc) + timedelta(minutes=int(expire_minutes)))
        encoded_jwt = jwt.encode(payload, secret_key, algorithm=algorithm)

        return encoded_jwt
