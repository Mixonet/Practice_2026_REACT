from fastapi import APIRouter, Depends

from app.data import INTERVIEWS
from app.dependencies import get_current_user
from app.schemas import Interview, User

router = APIRouter(prefix="/api/bonus", tags=["bonus"])


@router.get("/interviews", response_model=list[Interview])
def list_interviews(current_user: User = Depends(get_current_user)) -> list[Interview]:
    return INTERVIEWS