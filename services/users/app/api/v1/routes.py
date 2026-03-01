import os

from fastapi import APIRouter, Depends

from api.v1.controllers.auth_controller import AuthController
from dto.request.signin_request_dto import SigninRequestDto
from dto.request.signup_request_dto import SignupRequestDto

router = APIRouter(
    prefix="/auth",
    tags=["auth"]
)

ControllerDep = Depends(AuthController)

@router.post("/sign-up")
async def sign_up(request: SignupRequestDto, controller: AuthController = ControllerDep):
    return await controller.sign_up(request)

@router.post("/sign-in")
async def sign_in(request: SigninRequestDto, controller: AuthController = ControllerDep):
    return await controller.sign_in(request)
