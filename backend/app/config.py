import os

class Config:
    # Placeholder for configuration details
    MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/insurance_db")
    DEBUG = os.getenv("DEBUG", True)
    # Add other config variables here
