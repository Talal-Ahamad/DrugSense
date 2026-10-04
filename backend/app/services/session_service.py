from datetime import datetime, timezone
from uuid import uuid4

from app.config.database import database


sessions_collection = database["sessions"]


def create_session(user_id: str):
    session_id = str(uuid4())
    now = datetime.now(timezone.utc)

    session_document = {
        "session_id": session_id,
        "user_id": user_id,
        "created_at": now,
        "last_used_at": now,
        "revoked": False,
        "revoked_at": None
    }

    sessions_collection.insert_one(session_document)

    return session_id

def revoke_session(session_id: str) -> bool:
    now = datetime.now(timezone.utc)

    result = sessions_collection.update_one(
        {
            "session_id": session_id,
            "revoked": False
        },
        {
            "$set": {
                "revoked": True,
                "revoked_at": now,
                "last_used_at": now
            }
        }
    )

    return result.modified_count == 1