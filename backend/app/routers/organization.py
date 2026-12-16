
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.database import get_db
from app.models import User, Organization, Membership
from app.core.dependencies import get_current_user
from app.schemas.organization import (
    OrganizationCreate,
    OrganizationResponse,
    OrganizationMemberCreate,
    OrganizationMemberResponse,
)

router = APIRouter(
    prefix="/organizations",
    tags=["Organizations"]
)

ALLOWED_ROLES = {"admin", "analyst", "member"}


@router.post(
    "",
    response_model=OrganizationResponse,
    status_code=status.HTTP_201_CREATED
)
def create_organization(
    organization_data: OrganizationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    existing = db.query(Organization).filter(
        Organization.slug == organization_data.slug
    ).first()

    if existing:
        raise HTTPException(
            status_code=409,
            detail="Organization slug already exists"
        )

    organization = Organization(
        name=organization_data.name,
        slug=organization_data.slug
    )

    try:
        db.add(organization)
        db.flush()

        membership = Membership(
            user_id=current_user.id,
            organization_id=organization.id,
            role="owner"
        )

        db.add(membership)
        db.commit()
        db.refresh(organization)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Organization could not be created"
        )

    return organization


@router.get("", response_model=list[OrganizationResponse])
def list_my_organizations(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    organizations = (
        db.query(Organization)
        .join(
            Membership,
            Membership.organization_id == Organization.id
        )
        .filter(Membership.user_id == current_user.id)
        .all()
    )

    return organizations


@router.get("/{organization_id}/members",
            response_model=list[OrganizationMemberResponse])
def list_organization_members(
    organization_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    current_membership = db.query(Membership).filter(
        Membership.organization_id == organization_id,
        Membership.user_id == current_user.id
    ).first()

    if not current_membership:
        raise HTTPException(
            status_code=403,
            detail="You are not a member of this organization"
        )

    members = (
        db.query(User, Membership.role)
        .join(Membership, Membership.user_id == User.id)
        .filter(Membership.organization_id == organization_id)
        .all()
    )

    return [
        OrganizationMemberResponse(
            user_id=user.id,
            full_name=user.full_name,
            email=user.email,
            role=role
        )
        for user, role in members
    ]


@router.post("/{organization_id}/members",
             response_model=OrganizationMemberResponse,
             status_code=status.HTTP_201_CREATED)
def add_organization_member(
    organization_id: str,
    member_data: OrganizationMemberCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    owner_membership = db.query(Membership).filter(
        Membership.organization_id == organization_id,
        Membership.user_id == current_user.id,
        Membership.role == "owner"
    ).first()

    if not owner_membership:
        raise HTTPException(
            status_code=403,
            detail="Only the organization owner can add members"
        )

    if member_data.role not in ALLOWED_ROLES:
        raise HTTPException(
            status_code=400,
            detail="Invalid role. Use admin, analyst, or member"
        )

    new_user = db.query(User).filter(
        User.email == member_data.email
    ).first()

    if not new_user:
        raise HTTPException(
            status_code=404,
            detail="User with this email was not found"
        )

    existing_membership = db.query(Membership).filter(
        Membership.organization_id == organization_id,
        Membership.user_id == new_user.id
    ).first()

    if existing_membership:
        raise HTTPException(
            status_code=409,
            detail="User is already a member"
        )

    membership = Membership(
        user_id=new_user.id,
        organization_id=organization_id,
        role=member_data.role
    )

    db.add(membership)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Membership could not be created"
        )

    return OrganizationMemberResponse(
        user_id=new_user.id,
        full_name=new_user.full_name,
        email=new_user.email,
        role=membership.role
    )
