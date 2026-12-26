from pathlib import Path
import os

from dotenv import load_dotenv

load_dotenv()

# ============================================================
# PROJECT PATH
# ============================================================

BASE_DIR = Path(__file__).resolve().parent.parent

# ============================================================
# APPLICATION
# ============================================================

PROJECT_NAME = "MetricMind"
VERSION = "1.0.0"

# ============================================================
# DATABASE
# ============================================================

DATABASE_URL = os.getenv(
    "DATABASE_URL",  # set this in .env; do not commit real passwords
    "postgresql+psycopg2://postgres:postgres@localhost:5432/metricmind",
)

# ============================================================
# JWT
# ============================================================

SECRET_KEY = os.getenv(
    "SECRET_KEY",
    "metricmind-secret-key-change-in-production",
)

ALGORITHM = os.getenv(
    "ALGORITHM",
    "HS256",
)

ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv(
        "ACCESS_TOKEN_EXPIRE_MINUTES",
        "60",
    )
)

# ============================================================
# DATASET
# ============================================================

DATASET_PATH = (
    BASE_DIR
    / "datasets"
    / "raw"
    / "global_superstore.csv"
)

# ============================================================
# AI AGENT
# ============================================================

AI_AGENT_URL = os.getenv(
    "AI_AGENT_URL",
    "http://localhost:8001",
)

# ============================================================
# SEMANTIC LAYER
# ============================================================

SEMANTIC_LAYER_URL = os.getenv(
    "SEMANTIC_LAYER_URL",
    "http://localhost:4000",
)
