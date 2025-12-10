from pydantic import BaseModel

class SignupRequestDto(BaseModel):
    name: str
    username: str
    email: str
    password: str
    profile_photo: str
