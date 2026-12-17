from pydantic import BaseModel, Field


class Link(BaseModel):
    title: str
    url: str


class Profile(BaseModel):
    title: str
    avatar: str
    about: list[str]
    background: str
    banner: str


class ProjectShort(BaseModel):
    slug: str
    title: str
    image: str


class Project(BaseModel):
    slug: str
    title: str
    description: str
    since_year: int
    image: str
    background: str
    banner: str
    links: list[Link]


class Interview(BaseModel):
    id: int
    title: str
    text: str


class LoginRequest(BaseModel):
    username: str = Field(min_length=3, max_length=30)
    password: str = Field(min_length=4, max_length=100)


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class User(BaseModel):
    username: str
    display_name: str