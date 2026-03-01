import aio_pika

from infrastructure.messaging.consumer import on_user_registered


async def start_listening(amqp_url: str):
    connection = await aio_pika.connect_robust(amqp_url)
    channel = await connection.channel()

    EXCHANGE_NAME = "user_events"
    ROUTING_KEY = "user.registered"
    QUEUE_NAME = "user_service_user_registered_queue"

    user_events_exchange = await channel.declare_exchange(
        EXCHANGE_NAME,
        aio_pika.ExchangeType.TOPIC,
        durable=True
    )

    queue = await channel.declare_queue(QUEUE_NAME, durable=True)
    await queue.bind(user_events_exchange, ROUTING_KEY)
    print ("INFO: Listening for messages on queue:", QUEUE_NAME)
    await queue.consume(on_user_registered)

    return connection