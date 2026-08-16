import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent


# ============================================================
# BACKEND
# ============================================================

BACKEND_URL = os.getenv(
    "BACKEND_URL",
    "http://127.0.0.1:8000",
)


# ============================================================
# SEMANTIC LAYER / CUBE
# ============================================================

SEMANTIC_LAYER_URL = os.getenv(
    "SEMANTIC_LAYER_URL",
    "http://127.0.0.1:4000",
)

SEMANTIC_LAYER_TOKEN = os.getenv(
    "SEMANTIC_LAYER_TOKEN",
    "",
)


# ============================================================
# OPENAI
# ============================================================

OPENAI_API_KEY = os.getenv(
    "OPENAI_API_KEY",
    "",
)

OPENAI_MODEL = os.getenv(
    "OPENAI_MODEL",
    "gpt-5-mini",
)


# ============================================================
# REQUEST SETTINGS
# ============================================================

REQUEST_TIMEOUT = int(
    os.getenv(
        "REQUEST_TIMEOUT",
        "30",
    )
)


# ============================================================
# MEMORY
# ============================================================

MEMORY_FILE = (
    BASE_DIR
    / "memory"
    / "chat_history.json"
)


# ============================================================
# AGENT
# ============================================================

MAX_HISTORY = int(
    os.getenv(
        "MAX_HISTORY",
        "10",
    )
)
