from pydantic import BaseModel
from typing import Optional

class ClaimSubmit(BaseModel):
    policy_number: str
    incident_date: str
    description: str
    # Placeholder for other fields

class ClaimResponse(BaseModel):
    claim_id: str
    status: str
    message: Optional[str] = None
