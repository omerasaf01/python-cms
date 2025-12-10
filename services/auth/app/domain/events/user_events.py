import uuid

from infrastructure.messaging.message_bus import BaseEvent


class UserRegisteredEvent(BaseEvent):
    account_id: uuid.UUID
    name: str
    username: str
    email: str
    profile_photo: str | None = None
    event_type: str = "UserRegisteredEvent"