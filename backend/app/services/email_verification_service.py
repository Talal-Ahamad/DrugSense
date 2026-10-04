import hashlib
import secrets

from datetime import datetime, timedelta, timezone
from bson import ObjectId

from app.config.database import database


email_verifications_collection = database["email_verifications"]
users_collection = database["users"]

VERIFICATION_TOKEN_EXPIRE_MINUTES = 30


def create_email_verification_token(user_id: str) -> str:
    raw_token = secrets.token_urlsafe(32)

    token_hash = hashlib.sha256(
        raw_token.encode("utf-8")
    ).hexdigest()

    now = datetime.now(timezone.utc)

    expires_at = now + timedelta(
        minutes=VERIFICATION_TOKEN_EXPIRE_MINUTES
    )

    email_verifications_collection.delete_many({
        "user_id": user_id
    })

    email_verifications_collection.insert_one({
        "user_id": user_id,
        "token_hash": token_hash,
        "created_at": now,
        "expires_at": expires_at,
        "used": False,
        "used_at": None
    })

    return raw_token


def verify_email_token(token: str) -> str | None:
    token_hash = hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()

    now = datetime.now(timezone.utc)

    verification_record = email_verifications_collection.find_one({
        "token_hash": token_hash,
        "used": False,
        "expires_at": {
            "$gt": now
        }
    })

    if not verification_record:
        return None

    user_id = verification_record["user_id"]

    try:
        object_id = ObjectId(user_id)
    except Exception:
        return None

    user = users_collection.find_one({
        "_id": object_id
    })

    if not user:
        return None

    users_collection.update_one(
        {
            "_id": object_id
        },
        {
            "$set": {
                "email_verified": True
            }
        }
    )

    email_verifications_collection.update_one(
        {
            "_id": verification_record["_id"]
        },
        {
            "$set": {
                "used": True,
                "used_at": now
            }
        }
    )

    return user_id