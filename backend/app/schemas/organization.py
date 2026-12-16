
from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime


class OrganizationCreate(BaseModel):
    name: str = Field(min_length=2, max_length=150)
    slug: str = Field(
        min_length=3,
        max_length=100,
        pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$"
    )


class OrganizationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    slug: str
    created_at: datetime


class OrganizationMemberCreate(BaseModel):
    email: str
    role: str = "member"


class OrganizationMemberResponse(BaseModel):
    user_id: str
    full_name: str
    email: str
    role: str
