import os

# Секретный ключ, которым подписываются JWT-токены.
SECRET_KEY = os.getenv("SECRET_KEY", "merion-mixon-aprock-super-secret-key-2026-change-me")
ALGORITHM = "HS256"

# Сколько минут живёт токен после входа.
ACCESS_TOKEN_EXPIRE_MINUTES = 60

# Адреса, с которых фронтенду (Vite) разрешено обращаться к API.
CORS_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]