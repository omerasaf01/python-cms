class UserRegisteredCommand:
    def __init__(self, name: str, username: str, email: str, password: str, account_id: str, profile_photo: str):
        self.username = username
        self.email = email
        self.password = password
        self.name = name
        self.account_id = account_id
        self.profile_photo = profile_photo