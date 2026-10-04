from fastapi import APIRouter, HTTPException, status, Depends

from app.config.database import database

from app.schemas.user import (
    UserRegister,
    UserLogin,
    UserResponse,
    TokenResponse,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    VerifyEmailRequest,
    ResendVerificationRequest
)

from app.services.auth_service import (
    create_user,
    authenticate_user
)

from app.services.password_reset_service import (
    create_password_reset_token,
    reset_password
)

from app.services.email_verification_service import (
    create_email_verification_token,
    verify_email_token
)

from app.services.email_service import (
    send_verification_email,
    send_password_reset_email
)

from app.dependencies.auth import (
    get_current_user,
    get_current_session
)

from app.services.session_service import (
    create_session,
    revoke_session
)

from app.security.security import create_access_token


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# -------------------------
# REGISTER
# -------------------------

@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def register(user: UserRegister):
    created_user = create_user(
        name=user.name,
        email=user.email,
        password=user.password,
        institution=user.institution
    )

    if created_user is None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists"
        )

    return created_user


# -------------------------
# LOGIN
# -------------------------

@router.post(
    "/login",
    response_model=TokenResponse
)
def login(user: UserLogin):
    result = authenticate_user(
        email=user.email,
        password=user.password
    )

    if result is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    if result == "EMAIL_NOT_VERIFIED":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Please verify your email address before logging in."
        )

    return result


# -------------------------
# CURRENT USER
# -------------------------

@router.get(
    "/me",
    response_model=UserResponse
)
def get_me(
    current_user=Depends(get_current_user)
):
    return {
        "id": str(current_user["_id"]),
        "name": current_user["name"],
        "email": current_user["email"],
        "institution": current_user.get("institution")
    }


# -------------------------
# LOGOUT
# -------------------------

@router.post("/logout")
def logout(
    current_session=Depends(get_current_session)
):
    session_id = current_session["session_id"]

    revoked = revoke_session(session_id)

    if not revoked:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unable to logout"
        )

    return {
        "message": "Logged out successfully"
    }


# -------------------------
# FORGOT PASSWORD
# -------------------------

@router.post("/forgot-password")
def forgot_password(
    request: ForgotPasswordRequest
):
    email = request.email.lower().strip()

    users_collection = database["users"]

    user = users_collection.find_one({
        "email": email
    })

    generic_message = (
        "If an account with that email exists, "
        "a password reset link has been sent."
    )

    if not user:
        return {
            "message": generic_message
        }

    reset_token = create_password_reset_token(
        str(user["_id"])
    )

    send_password_reset_email(
        user["email"],
        reset_token
    )

    return {
        "message": generic_message
    }


# -------------------------
# RESET PASSWORD
# -------------------------

@router.post("/reset-password")
def reset_user_password(
    request: ResetPasswordRequest
):
    success = reset_password(
        token=request.token,
        new_password=request.new_password
    )

    if not success:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired password reset token"
        )

    return {
        "message": "Password reset successfully"
    }


# -------------------------
# VERIFY EMAIL
# -------------------------

@router.post(
    "/verify-email",
    response_model=TokenResponse
)
def verify_email(
    request: VerifyEmailRequest
):
    user_id = verify_email_token(
        request.token
    )

    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired email verification token"
        )

    session_id = create_session(
        user_id
    )

    access_token = create_access_token(
        user_id,
        session_id
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


# -------------------------
# RESEND VERIFICATION EMAIL
# -------------------------

@router.post("/resend-verification")
def resend_verification(
    request: ResendVerificationRequest
):
    email = request.email.lower().strip()

    users_collection = database["users"]

    user = users_collection.find_one({
        "email": email
    })

    generic_message = (
        "If an unverified account with that email exists, "
        "a verification email has been sent."
    )

    if not user:
        return {
            "message": generic_message
        }

    if user.get("email_verified") is True:
        return {
            "message": generic_message
        }

    verification_token = create_email_verification_token(
        str(user["_id"])
    )

    send_verification_email(
        user["email"],
        verification_token
    )

    return {
        "message": generic_message
    }