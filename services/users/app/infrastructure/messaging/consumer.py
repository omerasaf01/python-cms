import json

from aio_pika import IncomingMessage
from automapper import mapper

from application.command_handlers.user_registered_handler import UserRegisteredCommandHandler
from application.commands.user_registered_command import UserRegisteredCommand
from domain.repositories.user_repository import UserRepository
from infrastructure.db.database import get_db_session_factory

SessionLocal = get_db_session_factory()

async def on_user_registered(message: IncomingMessage):
    async with message.process():
        try:
            event_data = json.loads(message.body.decode())
            print(f"INFO: New Event Received: {event_data}")

            async with SessionLocal() as session:
                try:
                    user_repo = UserRepository(session)
                    handler = UserRegisteredCommandHandler(user_repo)
                    command = mapper.to(UserRegisteredCommand).map(event_data)

                    await handler.handle(command)

                    await session.commit()
                    print(f"INFO: Event Processed Successfully for user: {command.username}")

                except Exception as e:
                    await session.rollback()
                    print(f"Transaction HATASI: {e}. Geri alındı (Rollback).")
                    await message.nack(requeue=False)

        except Exception as e:
            print("ERROR: Failed to process message:", e)