import os
import smtplib

from email.message import EmailMessage
from urllib.parse import quote
from dotenv import load_dotenv


load_dotenv()


SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USERNAME = os.getenv("SMTP_USERNAME")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")
FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173"
)


def send_verification_email(
    recipient_email: str,
    verification_token: str
):
    verification_link = (
        f"{FRONTEND_URL}/verify-email"
        f"?token={quote(verification_token)}"
    )

    message = EmailMessage()
    message["Subject"] = "Verify your DrugSense email"
    message["From"] = SMTP_USERNAME
    message["To"] = recipient_email

    message.set_content(
        f"""Hello,

Thank you for creating a DrugSense account.

Please verify your email address by opening the link below:

{verification_link}

This verification link expires in 30 minutes.

If you did not create a DrugSense account, you can ignore this email.

DrugSense
"""
    )

    with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
        server.starttls()
        server.login(
            SMTP_USERNAME,
            SMTP_PASSWORD
        )
        server.send_message(message)


def send_password_reset_email(
    recipient_email: str,
    reset_token: str
):
    reset_link = (
        f"{FRONTEND_URL}/reset-password"
        f"?token={quote(reset_token)}"
    )

    message = EmailMessage()
    message["Subject"] = "Reset your DrugSense password"
    message["From"] = SMTP_USERNAME
    message["To"] = recipient_email

    message.set_content(
        f"""Hello,

We received a request to reset your DrugSense password.

Open the link below to choose a new password:

{reset_link}

This reset link expires in 15 minutes.

If you did not request a password reset, you can ignore this email.

DrugSense
"""
    )

    with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
        server.starttls()
        server.login(
            SMTP_USERNAME,
            SMTP_PASSWORD
        )
        server.send_message(message)