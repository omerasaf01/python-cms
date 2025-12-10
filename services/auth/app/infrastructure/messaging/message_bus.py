import os

import aio_pika
from pydantic import BaseModel

class BaseEvent(BaseModel):
    event_type: str

class MessageBus:
    def __init__(self, amqp_url: str, exchange_name: str = "user_events"):
        self.amqp_url = amqp_url
        self.exchange_name = exchange_name
        self._connection = None
        self._channel = None
        self._exchange = None

    async def connect(self):
        if not self._connection or self._connection.is_closed:
            self._connection = await aio_pika.connect_robust(self.amqp_url)

        self._channel = await self._connection.channel()
        self._exchange = await self._channel.declare_exchange(
            self.exchange_name,
            aio_pika.ExchangeType.TOPIC,
            durable = True
        )

        if os.environ["ENVIRONMENT"] == "development":
            print("MessageBus connected.")


    async def publish(self, event: BaseEvent):
        if not self._exchange:
            raise ConnectionError(f"MessageBus not connected. Call 'connect' method before publishing events.")

        message_body = event.json().encode("utf-8")
        routing_key = f"{event.__class__.__name__.lower().replace('event', '')}"
        print("ROUTING KEY: ", routing_key)
        await self._exchange.publish(
            aio_pika.Message(
                body = message_body,
                content_type = "application/json",
                delivery_mode = aio_pika.DeliveryMode.PERSISTENT
            ),
            routing_key = routing_key
        )

    async def close(self):
        if self._connection:
            await self._connection.close()
