from uuid import uuid4

from sqlalchemy import Column, UUID, String

from infrastructure.db.models import Base


class UserModel(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    account_id = Column(UUID(as_uuid=True))
    name = Column(String)
    username = Column(String, unique=True)
    email = Column(String, unique=True)
    profile_photo = Column(String, nullable=True)
