import os

from fastapi import Depends

from infrastructure.messaging.message_bus import MessageBus

message_bus = MessageBus(amqp_url=os.environ["AMQP_URL"])

def get_message_bus() -> MessageBus:
    return message_bus

MessageBusDep = Depends(get_message_bus) # <-- Bu artık burada tanımlı