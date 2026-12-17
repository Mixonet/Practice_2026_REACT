from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.data import USERS
from app.schemas import User
from app.security import decode_access_token

bearer_scheme = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
) -> User:
    """Достаёт токен из заголовка Authorization и возвращает пользователя.
    Если токена нет или он неверный, отвечает ошибкой 401."""
    unauthorized = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Требуется авторизация",
        headers={"WWW-Authenticate": "Bearer"},
    )
    if credentials is None:
        raise unauthorized

    username = decode_access_token(credentials.credentials)
    if username is None or username not in USERS:
        raise unauthorized

    record = USERS[username]
    return User(username=record["username"], display_name=record["display_name"])