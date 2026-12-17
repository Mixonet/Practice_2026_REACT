import hashlib
import hmac
import secrets
from datetime import datetime, timedelta, timezone

import jwt

from app.config import ACCESS_TOKEN_EXPIRE_MINUTES, ALGORITHM, SECRET_KEY


def hash_password(password: str, salt: str | None = None) -> str:
    """Превращает пароль в хеш вида 'соль$хеш'. Сам пароль нигде не хранится."""
    if salt is None:
        salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt.encode("utf-8"), 100_000
    )
    return f"{salt}${digest.hex()}"


def verify_password(password: str, stored_hash: str) -> bool:
    """Проверяет, подходит ли введённый пароль к сохранённому хешу."""
    salt = stored_hash.split("$", 1)[0]
    return hmac.compare_digest(hash_password(password, salt), stored_hash)


def create_access_token(username: str) -> str:
    """Создаёт JWT-токен с именем пользователя и сроком действия."""
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    payload = {"sub": username, "exp": expire}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def decode_access_token(token: str) -> str | None:
    """Возвращает имя пользователя из токена или None, если токен плохой или истёк."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.PyJWTError:
        return None
    return payload.get("sub")