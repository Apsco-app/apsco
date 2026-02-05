from fastapi import FastAPI, Header, HTTPException, Query, Request, UploadFile, File
from supabase_client import supabase
from pydantic import BaseModel
from typing import Optional, List
import uuid
from fastapi.middleware.cors import CORSMiddleware

# IMAGE & OCR
import cv2
import pytesseract
import numpy as np
import re

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================================================
# === DATA MODELS ===
# =========================================================

class UserSyncData(BaseModel):
    role: Optional[str] = None

class PaymentRequest(BaseModel):
    student_id: str
    school_id: str
    amount: float
    phone_number: str 
    network: str 

class ApplicationSubmission(BaseModel):
    school_id: str
    applicant_name: str
    target_grade: str
    guardian_email: Optional[str] = None
    guardian_phone: Optional[str] = None
    is_fee_required: bool
    is_fee_paid: bool
    document_verified: bool

class FeeCheckResponse(BaseModel):
    is_active: bool
    fee_amount: float
    currency: str

class School(BaseModel):
    id: str
    name: str 
    location: Optional[str] = "Uganda"
    type: Optional[str] = "Mixed"
    tuition: Optional[str] = "Contact for fees"
    isOpen: bool = True
    category: Optional[str] = "Day/Boarding"
    image_url: Optional[str] = None

class Ad(BaseModel):
    id: str
    title: str
    desc: str
    imageColor: Optional[str] = '#1E88E5'

# =========================================================
# === IMAGE VERIFICATION LOGIC ===
# =========================================================

def is_blurry(img):
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    v = cv2.Laplacian(gray, cv2.CV_64F).var()
    return v < 100

def is_dark(img):
    return img.mean() < 50

def extract_text(img):
    return pytesseract.image_to_string(img)

def validate_text(text):
    score = 0
    reasons = []

    # Index number
    if not re.search(r"\d{6}/\d{3}", text):
        score += 30
        reasons.append("Invalid index number format")

    # Division
    if not re.search(r"(Division\s*(I|II|III|IV))", text, re.I):
        score += 20
        reasons.append("Division missing")

    # Aggregate
    agg = re.search(r"Aggregate\s*(\d+)", text, re.I)
    if agg:
        val = int(agg.group(1))
        if val < 4 or val > 36:
            score += 40
            reasons.append("Impossible aggregate value")

        if val <= 6:
            score += 20
            reasons.append("Rare aggregate – high risk")
    else:
        score += 30
        reasons.append("Aggregate missing")

    return score, reasons


# ===== EXTRA HARDENING =====

def calculate_aggregate(text):
    grades = re.findall(r"\b[1-9]\b", text)

    if len(grades) < 4:
        return None

    grades = list(map(int, grades))
    best8 = sorted(grades)[:8]
    return sum(best8)


def analyze_layout(img):
    h, w, _ = img.shape
    ratio = w / h

    # Real slips usually portrait
    if ratio < 0.6 or ratio > 0.9:
        return False
    return True


# =========================================================
# === MOBILE ENDPOINTS ===
# =========================================================

@app.get("/api/v1/schools", response_model=List[School])
async def get_schools(category: str = Query(None)):
    try:
        query = supabase.table('registered_schools').select('*')

        if category:
            query = query.eq('category', category)

        response = query.execute()

        cleaned_data = []
        for item in response.data:
            cleaned_data.append({
                "id": str(item.get("id")),
                "name": item.get("school_name", "Unknown School"),
                "location": item.get("location", "Uganda"),
                "type": item.get("school_type", "Mixed"), 
                "tuition": item.get("tuition_range", "Contact for fees"),
                "isOpen": item.get("is_open", True),
                "category": item.get("category", "Boarding")
            })

        return cleaned_data

    except Exception as e:
        print(f"Error fetching schools: {e}")
        return []


@app.get("/api/v1/ads", response_model=List[Ad])
async def get_ads():
    return [
        {"id": "1", "title": "Uganda Martyrs SS", "desc": "Admissions Open", "imageColor": "#1A237E"},
        {"id": "2", "title": "Taibah International", "desc": "Early Bird Discount", "imageColor": "#004D40"},
        {"id": "3", "title": "Hillside Primary", "desc": "Top Performance", "imageColor": "#3E2723"}
    ]


@app.get("/api/v1/fees/check", response_model=FeeCheckResponse)
async def check_class_admission_fee(
    school_id: str = Query(...),
    class_name: str = Query(...)
):
    try:
        response = supabase.table('admission_fees').select('*')\
            .eq('school_id', school_id)\
            .eq('class_name', class_name)\
            .eq('is_active', True).limit(1).execute()

        if response.data:
            fee_data = response.data[0]
            return FeeCheckResponse(
                is_active=fee_data['is_active'],
                fee_amount=float(fee_data['fee_amount']),
                currency=fee_data['currency']
            )

        return FeeCheckResponse(is_active=False, fee_amount=0.0, currency="UGX")

    except Exception as e:
        print(f"Fee check failed: {e}")
        return FeeCheckResponse(is_active=False, fee_amount=0.0, currency="UGX")


@app.post("/api/v1/applications/submit", status_code=201)
async def submit_application(data: ApplicationSubmission):

    if not data.document_verified:
        raise HTTPException(status_code=400, detail="Document verification required.")

    if data.is_fee_required and not data.is_fee_paid:
        raise HTTPException(status_code=400, detail="Payment required.")

    applicant_data = {
        "id": str(uuid.uuid4()),
        "school_id": data.school_id,
        "name": data.applicant_name,
        "class_applying_for": data.target_grade,
        "status": "pending",
        "document_verified": data.document_verified,
        "is_fee_paid": data.is_fee_paid,
        "guardian_email": data.guardian_email,
        "guardian_phone": data.guardian_phone,
    }

    try:
        response = supabase.table('applicants').insert(applicant_data).execute()
        return {"message": "Success", "applicant_id": response.data[0]['id']}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# =========================================================
# === AI DOCUMENT VERIFICATION (UPGRADED) ===
# =========================================================

@app.post("/api/v1/verify-slip")
async def verify_slip(file: UploadFile = File(...)):

    contents = await file.read()
    img = cv2.imdecode(np.frombuffer(contents, np.uint8), cv2.IMREAD_COLOR)

    if img is None:
        return {"status": "fail", "message": "Invalid image"}

    # QUALITY
    if is_dark(img):
        return {"status": "fail", "message": "Image too dark"}

    if is_blurry(img):
        return {"status": "fail", "message": "Image blurry"}

    layout_ok = analyze_layout(img)

    text = extract_text(img)
    risk, reasons = validate_text(text)

    # AGG CHECK
    printed = re.search(r"Aggregate\s*(\d+)", text, re.I)
    calculated = calculate_aggregate(text)

    if printed and calculated:
        if int(printed.group(1)) != calculated:
            risk += 40
            reasons.append("Aggregate mismatch")

    if not layout_ok:
        risk += 20
        reasons.append("Invalid slip layout")

    status = "verified"
    if risk > 50:
        status = "fake"

    # LOG
    try:
        supabase.table("verification_logs").insert({
            "risk": risk,
            "status": status,
            "text": text
        }).execute()
    except:
        pass

    return {
        "status": status,
        "risk_score": risk,
        "reasons": reasons,
        "extracted_text": text
    }
