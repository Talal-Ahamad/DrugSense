import os

from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL")
DATABASE_NAME = os.getenv("DATABASE_NAME")

if not MONGODB_URL:
    raise ValueError("MONGODB_URL is not configured")

if not DATABASE_NAME:
    raise ValueError("DATABASE_NAME is not configured")

client = MongoClient(MONGODB_URL)

database = client[DATABASE_NAME]