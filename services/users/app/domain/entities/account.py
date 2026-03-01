class Account:
    def __init__(self, username: str, email: str, account_id: str | None = None):
        self.account_id = account_id
        self.username = username
        self.email = email
        self.hashed_password = None

    def update_password(self, hashed_password: str):
        self.hashed_password = hashed_password
