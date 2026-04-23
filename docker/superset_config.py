import os

SECRET_KEY = os.environ.get("SUPERSET_SECRET_KEY", "superset-secret-key-change-in-production")

SQLALCHEMY_DATABASE_URI = "sqlite:////app/superset_home/superset.db"
SQLALCHEMY_TRACK_MODIFICATIONS = False

REDIS_URL = "redis://superset-redis:6379/0"
RESULTS_BACKEND = REDIS_URL
CACHE_CONFIG = {
    "CACHE_TYPE": "redis",
    "CACHE_DEFAULT_TIMEOUT": 300,
    "CACHE_KEY_PREFIX": "superset_",
    "CACHE_REDIS_URL": REDIS_URL,
}
DATA_CACHE_CONFIG = CACHE_CONFIG
FILTER_STATE_CACHE_CONFIG = CACHE_CONFIG
EXPLORE_FORM_DATA_CACHE_CONFIG = CACHE_CONFIG

CORS_OPTIONS = {
    "supports_credentials": True,
    "allow_headers": ["*"],
    "origins": ["http://localhost:3009", "http://localhost:3333"],
}

TALISMAN_ENABLED = False

FEATURE_FLAGS = {
    "EMBEDDED_SUPERSET": True,
}

SESSION_COOKIE_SECURE = False
SESSION_COOKIE_SAMESITE = "Lax"
