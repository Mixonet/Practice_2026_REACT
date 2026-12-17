from fastapi import APIRouter, HTTPException, status

from app.data import PROJECTS
from app.schemas import Project, ProjectShort

router = APIRouter(prefix="/api/projects", tags=["projects"])


@router.get("", response_model=list[ProjectShort])
def list_projects() -> list[ProjectShort]:
    return [
        ProjectShort(slug=project.slug, title=project.title, image=project.image)
        for project in PROJECTS
    ]


@router.get("/{slug}", response_model=Project)
def get_project(slug: str) -> Project:
    for project in PROJECTS:
        if project.slug == slug:
            return project
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Ысь! Ходють тут усякие, ать низзя! Страница не найдена!",
    )