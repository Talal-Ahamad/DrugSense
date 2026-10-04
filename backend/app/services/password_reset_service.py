import hashlib
import secrets

from bson import ObjectId
from datetime import datetime, timedelta, timezone

from app.config.database import database
from app.security.security import hash_password


password_resets_collection = database["password_resets"]

RESET_TOKEN_EXPIRE_MINUTES = 15


def create_password_reset_token(user_id: str):
    raw_token = secrets.token_urlsafe(32)

    token_hash = hashlib.sha256(
        raw_token.encode("utf-8")
    ).hexdigest()

    now = datetime.now(timezone.utc)

    expires_at = now + timedelta(
        minutes=RESET_TOKEN_EXPIRE_MINUTES
    )

    # Remove previous password reset tokens for this user
    password_resets_collection.delete_many({
        "user_id": user_id
    })

    password_resets_collection.insert_one({
        "user_id": user_id,
        "token_hash": token_hash,
        "created_at": now,
        "expires_at": expires_at,
        "used": False,
        "used_at": None
    })

    return raw_token


def reset_password(token: str, new_password: str) -> bool:
    token_hash = hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()

    now = datetime.now(timezone.utc)

    reset_record = password_resets_collection.find_one({
        "token_hash": token_hash,
        "used": False,
        "expires_at": {
            "$gt": now
        }
    })


    if not reset_record:
        return False

    user_id = reset_record["user_id"]

    try:
        object_id = ObjectId(user_id)
    except Exception:
        return False

    users_collection = database["users"]
    sessions_collection = database["sessions"]

    # Update user's password
    result = users_collection.update_one(
        {
            "_id": object_id
        },
        {
            "$set": {
                "password_hash": hash_password(new_password)
            }
        }
    )

    if result.matched_count != 1:
        return False

    # Mark reset token as used
    password_resets_collection.update_one(
        {
            "_id": reset_record["_id"]
        },
        {
            "$set": {
                "used": True,
                "used_at": now
            }
        }
    )

    # Revoke all existing sessions for this user
    sessions_collection.update_many(
        {
            "user_id": user_id,
            "revoked": False
        },
        {
            "$set": {
                "revoked": True,
                "revoked_at": now
            }
        }
    )

    return True