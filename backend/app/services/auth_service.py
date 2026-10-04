from app.config.database import database
from app.services.email_service import send_verification_email
from app.security.security import (
    hash_password,
    verify_password,
    create_access_token
)
from app.services.session_service import create_session
from app.services.email_verification_service import (
    create_email_verification_token
)


users_collection = database["users"]


def create_user(
    name: str,
    email: str,
    password: str,
    institution: str | None = None
):
    email = email.lower().strip()

    existing_user = users_collection.find_one({
        "email": email
    })

    if existing_user:
        return None

    user_document = {
        "name": name.strip(),
        "email": email,
        "institution": institution.strip() if institution else None,
        "password_hash": hash_password(password),
        "email_verified": False
    }

    result = users_collection.insert_one(user_document)

    user_id = str(result.inserted_id)

    verification_token = create_email_verification_token(
        user_id
    )

    send_verification_email(
        user_document["email"],
        verification_token
    )

    return {
        "id": user_id,
        "name": user_document["name"],
        "email": user_document["email"],
        "institution": user_document["institution"]
    }


def authenticate_user(email: str, password: str):
    email = email.lower().strip()

    user = users_collection.find_one({
        "email": email
    })

    if not user:
        return None

    if not verify_password(
        password,
        user["password_hash"]
    ):
        return None
    if user.get("email_verified") is False:
        return "EMAIL_NOT_VERIFIED"

    user_id = str(user["_id"])

    session_id = create_session(user_id)

    token = create_access_token(
        user_id,
        session_id
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }