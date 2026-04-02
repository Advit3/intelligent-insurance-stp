from fastapi import FastAPI
from app.routes import claim_routes

app = FastAPI(title="Intelligent Insurance STP API")

# Mount routes
app.include_router(claim_routes.router, prefix="/api/v1/claims")

@app.get("/")
def read_root():
    return {"message": "Welcome to Intelligent Insurance STP API"}
