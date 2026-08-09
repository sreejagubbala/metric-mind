import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()


BASE_DIR = Path(__file__).resolve().parent


# Backend
BACKEND_URL = os.getenv(
    "BACKEND_URL",
    "http://127.0.0.1:8000"
)


# Semantic Layer
SEMANTIC_LAYER_URL = os.getenv(
    "SEMANTIC_LAYER_URL",
    "http://127.0.0.1:4000"
)


# OpenAI
OPENAI_API_KEY = os.getenv(
    "OPENAI_API_KEY",
    ""
)

OPENAI_MODEL = os.getenv(
    "OPENAI_MODEL",
    "gpt-5-mini"
)


# Request settings
REQUEST_TIMEOUT = int(
    os.getenv("REQUEST_TIMEOUT", "30")
)


# Memory
MEMORY_FILE = BASE_DIR / "memory" / "chat_history.json"


# Agent
MAX_HISTORY = int(
    os.getenv("MAX_HISTORY", "10")
)