from fastapi import APIRouter, Depends, HTTPException, status

from app.data import USERS
from app.dependencies import get_current_user
from app.schemas import LoginRequest, Token, User
from app.security import create_access_token, verify_password

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/login", response_model=Token)
def login(credentials: LoginRequest) -> Token:
    record = USERS.get(credentials.username)
    if record is None or not verify_password(credentials.password, record["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Неверный логин или пароль",
        )
    return Token(access_token=create_access_token(record["username"]))


@router.get("/me", response_model=User)
def read_me(current_user: User = Depends(get_current_user)) -> User:
    return current_user