# PixelProof - Digital Asset Based Document Tamper Detection for BGV

## Overview

PixelProof is a Reboot 2026 hackathon solution for detecting document tampering during Background Verification (BGV). The solution allows a candidate or user to upload a document, verifies the document using AI-based checks, generates a digital fingerprint, stores the document securely, and records immutable proof using GCUL.

The goal is to improve trust in submitted documents, reduce manual verification effort, and provide an audit-ready verification trail.

---

## Recommended Minimal Architecture

For the hackathon/demo, keep the architecture simple and avoid using too many services.

```text
Frontend
   |
   v
Cloud Run Backend API
   |
   +--> GCS - Document Storage
   +--> Vertex AI - Tamper Detection / AI Analysis
   +--> Firestore or BigQuery - Metadata & Results
   +--> GCUL - Immutable Ledger / Blockchain Proof
```

---

## Final Recommended Services

### 1. Cloud Run

Use Cloud Run for hosting the backend APIs and processing logic.

Responsibilities:

- Receive document upload requests
- Trigger document validation workflow
- Generate document fingerprint/hash
- Call AI/tamper detection logic
- Store metadata and results
- Return verification status to frontend

Cloud Run is preferred over GKE for the MVP because it is simpler, serverless, easier to deploy, and has less operational overhead.

---

### 2. Google Cloud Storage (GCS)

Use GCS to store uploaded documents securely.

Responsibilities:

- Store original candidate documents
- Store processed files/images if required
- Maintain document references for audit and review

Example files:

```text
degree-certificate.pdf
id-proof.png
employment-letter.pdf
```

---

### 3. Firestore or BigQuery

Use one database only to keep the solution simple.

#### Option A - Firestore

Recommended if the frontend dashboard needs quick status lookup and operational data.

Store:

- Candidate ID
- Document ID
- File name
- GCS file path
- Document hash
- Risk score
- Verification status
- GCUL transaction/reference ID
- Created timestamp

#### Option B - BigQuery

Recommended if the team already has BigQuery and wants analytics/reporting.

Store:

- Document metadata
- Verification results
- Risk scores
- Audit records
- Fraud trend/reporting data

For the Reboot MVP, use either Firestore or BigQuery, not both.

---

### 4. Vertex AI

Use Vertex AI for AI-based document tamper detection.

Responsibilities:

- Detect visual anomalies
- Identify possible forged sections
- Analyse document image quality
- Generate a confidence/risk score
- Support explainable verification outcome

Example output:

```json
{
  "riskLevel": "LOW",
  "riskScore": 92,
  "status": "VERIFIED",
  "reason": "No major tampering indicators found"
}
```

---

### 5. GCUL - Google Cloud Universal Ledger

Use GCUL for storing immutable document proof.

Responsibilities:

- Store document fingerprint/hash
- Record verification event
- Maintain tamper-evident audit history
- Provide proof that the document state has not changed

Example ledger payload:

```json
{
  "documentId": "DOC-001",
  "hash": "8ac7f6f9b23e...",
  "verificationStatus": "VERIFIED",
  "timestamp": "2026-07-24T18:00:00Z"
}
```

---

## Services to Avoid for MVP

### GKE

Avoid GKE unless Kubernetes is specifically required.

Reasons:

- More setup effort
- Requires deployment YAMLs, services, ingress, and cluster management
- Adds demo risk
- Cloud Run is enough for frontend/backend APIs in a hackathon setup

Use GKE only if:

- The team has already containerised everything for Kubernetes
- You need multiple microservices
- The judging criteria expects Kubernetes/GKE usage

---

## End-to-End Workflow

```text
1. User uploads document from frontend
2. Frontend sends document to Cloud Run backend
3. Backend stores document in GCS
4. Backend generates SHA-256 hash/fingerprint
5. Backend sends document/image to Vertex AI for tamper analysis
6. Vertex AI returns risk score and verification status
7. Backend stores metadata and result in Firestore or BigQuery
8. Backend records document hash and result in GCUL
9. Frontend dashboard displays final trust status
```

---

## Detailed Step-by-Step Implementation

### Step 1 - Finalise Service Set

Use the following services only:

```text
Cloud Run
GCS
Firestore or BigQuery
Vertex AI
GCUL
```

Recommended final choice:

```text
Cloud Run + GCS + Firestore + Vertex AI + GCUL
```

If BigQuery is already available and easier for the team:

```text
Cloud Run + GCS + BigQuery + Vertex AI + GCUL
```

---

### Step 2 - Deploy Backend to Cloud Run

Containerise the backend application.

Example Docker build:

```bash
docker build -t pixelproof-api .
```

Deploy to Cloud Run:

```bash
gcloud run deploy pixelproof-api \
  --source . \
  --region asia-south1 \
  --allow-unauthenticated
```

Backend should expose APIs like:

```text
POST /upload
GET /document/{documentId}
GET /documents
GET /dashboard-summary
```

---

### Step 3 - Deploy Frontend

Deploy the frontend either on Cloud Run or any approved hosting option.

If deploying frontend as container:

```bash
docker build -t pixelproof-ui .

gcloud run deploy pixelproof-ui \
  --source . \
  --region asia-south1 \
  --allow-unauthenticated
```

Frontend should call backend API endpoint:

```text
https://pixelproof-api-xxxxx.run.app
```

---

### Step 4 - Create GCS Bucket

Create one bucket for documents.

Example:

```bash
gcloud storage buckets create gs://pixelproof-documents \
  --location=asia-south1
```

Recommended folder structure:

```text
gs://pixelproof-documents/uploads/
gs://pixelproof-documents/processed/
gs://pixelproof-documents/reports/
```

---

### Step 5 - Generate Document Hash

When a document is uploaded, generate a SHA-256 hash.

Purpose:

- Unique document fingerprint
- Tamper detection reference
- Input for GCUL ledger record

Example:

```text
SHA256(file) = 8ac7f6f9b23e...
```

---

### Step 6 - Integrate Vertex AI

Send the uploaded document or converted image to the AI/tamper detection logic.

Possible checks:

- OCR mismatch
- Metadata mismatch
- Signature tampering
- Logo replacement
- Image manipulation
- Unusual document edits

Expected result:

```json
{
  "documentId": "DOC-001",
  "riskScore": 92,
  "riskLevel": "LOW",
  "status": "VERIFIED"
}
```

---

### Step 7 - Store Metadata in Database

Use Firestore or BigQuery.

Example document metadata:

```json
{
  "candidateId": "CAND-001",
  "documentId": "DOC-001",
  "fileName": "degree-certificate.pdf",
  "gcsPath": "gs://pixelproof-documents/uploads/degree-certificate.pdf",
  "hash": "8ac7f6f9b23e...",
  "riskScore": 92,
  "riskLevel": "LOW",
  "status": "VERIFIED",
  "gculReferenceId": "GCUL-TXN-001",
  "createdAt": "2026-07-24T18:00:00Z"
}
```

---

### Step 8 - Store Proof in GCUL

Record only minimum required information in GCUL.

Do not store full PII or original documents in ledger.

Store:

- Document ID
- Hash
- Verification status
- Timestamp
- Reference ID

Example:

```json
{
  "documentId": "DOC-001",
  "hash": "8ac7f6f9b23e...",
  "status": "VERIFIED",
  "timestamp": "2026-07-24T18:00:00Z"
}
```

---

### Step 9 - Show Result on Dashboard

Dashboard should show:

- Uploaded documents
- Candidate/document ID
- Risk score
- Verification status
- GCUL reference ID
- Audit history

Example statuses:

```text
VERIFIED
REVIEW_REQUIRED
REJECTED
```

---

## Demo Flow for Reboot

Use this simple story during the demo:

```text
1. Candidate uploads a document
2. Document is stored securely in GCS
3. System generates a digital fingerprint
4. AI analyses the document for tampering
5. Risk score is calculated
6. Fingerprint is stored in GCUL for immutable proof
7. Recruiter/HR dashboard shows trust status
```

---

## Suggested Verification Status Logic

```text
Risk Score >= 80  -> VERIFIED
Risk Score 50-79  -> REVIEW_REQUIRED
Risk Score < 50   -> REJECTED
```

---

## Recommended MVP Scope

### Must Have

- Document upload
- Store file in GCS
- Generate SHA-256 hash
- Store metadata in database
- Store hash in GCUL
- Display verification result in dashboard

### Good to Have

- Vertex AI-based tamper score
- Audit history view
- Basic reporting
- Teams/email notification

### Avoid for MVP

- Too many microservices
- Full Kubernetes setup unless already ready
- Complex user management
- Multiple databases
- Over-engineered workflow orchestration

---

## Final Service Recommendation

For the cleanest Reboot MVP:

```text
Cloud Run - Frontend and Backend
GCS - Document Storage
Firestore or BigQuery - Metadata and Results
Vertex AI - Tamper Detection
GCUL - Immutable Ledger
```

Best simplified version:

```text
Cloud Run + GCS + BigQuery + Vertex AI + GCUL
```

If fast operational dashboard is more important:

```text
Cloud Run + GCS + Firestore + Vertex AI + GCUL
```

---

## One-Line Architecture Explanation

Documents are uploaded through the frontend, processed by Cloud Run, stored in GCS, analysed using Vertex AI, metadata is saved in Firestore/BigQuery, and document fingerprints are stored immutably in GCUL for audit and tamper-proof verification.
