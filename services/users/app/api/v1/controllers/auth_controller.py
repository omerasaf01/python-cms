from fastapi.params import Depends

from domain.services.auth_service import AuthService
from dto.request.signin_request_dto import SigninRequestDto
from dto.request.signup_request_dto import SignupRequestDto

class AuthController:
    def __init__(self, auth_service: AuthService = Depends(AuthService)):
        self.auth_service = auth_service

    async def sign_up(self, request: SignupRequestDto) -> dict[str, bool]:
        return await self.auth_service.sign_up(request)

    async def sign_in(self, request: SigninRequestDto):
        return await self.auth_service.sign_in(request)
