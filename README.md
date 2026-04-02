# Intelligent Insurance Claim Processing System (STP)

Welcome to the Intelligent Insurance STP project repository. This full-stack application automates insurance claim processing using OCR, machine learning for fraud detection, and a rule-based engine to provide straight-through processing.

## Project Structure
- `backend/` - FastAPI backend to handle API requests, OCR processing, ML predictions, and DB interactions.
- `frontend/` - React frontend with interactive dashboards and claim submission forms.
- `ml-model/` - Scripts and datasets for training the fraud detection model.
- `docs/` - Architecture and system documentation.

## Setup Instructions

### Backend
1. Navigate to the `backend/` directory.
2. Install dependencies: `pip install -r requirements.txt`.
3. Run FastAPI: `uvicorn app.main:app --reload`.

### Frontend
1. Navigate to the `frontend/` directory.
2. Install dependencies: `npm install`.
3. Start the dev server: `npm run dev`.

### ML Model
1. Navigate to `ml-model/`.
2. Run training script: `python train.py`.
