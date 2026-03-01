from pydantic import BaseModel


class SigninRequestDto(BaseModel):
    email: str
    password: str