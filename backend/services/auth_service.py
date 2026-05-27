from flask_bcrypt import Bcrypt
from models.user import User

class AuthService:
    def __init__(self, bcrypt: Bcrypt):
        self.bcrypt = bcrypt

    def register_user(self, email: str, password: str) -> User:
        hashed_password = self.bcrypt.generate_password_hash(password).decode('utf-8')
        new_user = User(email=email, password=hashed_password)
        return new_user

    def authenticate_user(self, email: str, password: str) -> bool:
        user = User.query.filter_by(email=email).first()
        if user and self.bcrypt.check_password_hash(user.password, password):
            return True
        return False

    def logout_user(self, user_id: int) -> None:
        # Logout logic can be implemented here if needed
        pass