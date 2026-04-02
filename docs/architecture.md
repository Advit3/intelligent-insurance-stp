# Architecture Overview

## intelligent-insurance-stp
This repository contains the full-stack architecture for the Intelligent Insurance Claim Processing System. 

The system flow:
1. **Frontend**: React client where users submit claims and documents.
2. **Backend**: FastAPI app serving as the orchestration layer.
3. **OCR Service**: Extracts structured data from submitted documents.
4. **Fraud Detection**: Machine learning model (`ml-model/`) evaluates the likelihood of fraud.
5. **Risk Engine**: Rule-based logic assessing user history and claim details.
6. **Decision Engine**: Combines risk and fraud scores to output an automated STP decision.
