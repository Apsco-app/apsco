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
    class_id: str
    full_name: str
    date_of_birth: Optional[str] = None
    gender: Optional[str] = None
    former_school: Optional[str] = None
    student_email: Optional[str] = None
    phone: Optional[str] = None
    aggregates: Optional[dict] = None
    documents: Optional[dict] = None

class FeeCheckResponse(BaseModel):
    is_active: bool
    fee_amount: float
    currency: str

class School(BaseModel):
    id: str
    name: str 
    address: Optional[str] = None
    type: Optional[str] = None
    phone: Optional[str] = None
    contact_email: Optional[str] = None
    logo_url: Optional[str] = None
    status: Optional[str] = "pending"
    is_admissions_open: bool = False

class Ad(BaseModel):
    id: str
    title: str
    desc: str
    imageColor: Optional[str] = '#1E88E5'

class HomeStats(BaseModel):
    total_schools: int
    open_admissions: int
    districts: int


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
async def get_schools(status: str = Query(None)):
    """
    Fetch schools from the 'schools' table.
    Maps database columns to the frontend-expected format.
    """
    try:
        query = supabase.table('schools').select('*')

        if status:
            query = query.eq('status', status)

        response = query.execute()

        cleaned_data = []
        for item in response.data:
            cleaned_data.append({
                "id": str(item.get("id")),
                "name": item.get("name", "Unknown School"),
                "address": item.get("address"),
                "type": item.get("type"),
                "phone": item.get("phone") or item.get("phone_number"),
                "contact_email": item.get("contact_email"),
                "logo_url": item.get("logo_url"),
                "status": item.get("status", "pending"),
                "is_admissions_open": item.get("is_admissions_open", False),
            })

        return cleaned_data

    except Exception as e:
        print(f"Error fetching schools: {e}")
        return []


@app.get("/api/v1/stats", response_model=HomeStats)
async def get_home_stats():
    """
    Get aggregated stats for the homepage.
    """
    try:
        # Get all schools
        schools_response = supabase.table('schools').select('id, address, is_admissions_open').execute()
        schools = schools_response.data or []
        
        total_schools = len(schools)
        open_admissions = sum(1 for s in schools if s.get('is_admissions_open'))
        
        # Count unique districts from addresses
        addresses = [s.get('address') for s in schools if s.get('address')]
        districts = len(set(addresses))
        
        return HomeStats(
            total_schools=total_schools,
            open_admissions=open_admissions,
            districts=districts
        )
    except Exception as e:
        print(f"Error fetching stats: {e}")
        return HomeStats(total_schools=0, open_admissions=0, districts=0)


@app.get("/api/v1/ads", response_model=List[Ad])
async def get_ads():
    """
    Fetch featured ads. Currently returns static data.
    Could be connected to an 'ads' table in the future.
    """
    return [
        {"id": "1", "title": "Uganda Martyrs SS", "desc": "Admissions Open", "imageColor": "#1A237E"},
        {"id": "2", "title": "Taibah International", "desc": "Early Bird Discount", "imageColor": "#004D40"},
        {"id": "3", "title": "Hillside Primary", "desc": "Top Performance", "imageColor": "#3E2723"}
    ]


@app.get("/api/v1/classes/{school_id}")
async def get_school_classes(school_id: str):
    """
    Fetch classes for a specific school.
    """
    try:
        response = supabase.table('classes').select('*').eq('school_id', school_id).execute()
        return response.data or []
    except Exception as e:
        print(f"Error fetching classes: {e}")
        return []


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
    """
    Submit a new application to the 'applicants' table.
    Uses the correct column names from the database schema.
    """
    applicant_data = {
        "school_id": data.school_id,
        "class_id": data.class_id,
        "full_name": data.full_name,
        "date_of_birth": data.date_of_birth,
        "gender": data.gender,
        "former_school": data.former_school,
        "student_email": data.student_email,
        "phone": data.phone,
        "aggregates": data.aggregates,
        "documents": data.documents,
        "status": "pending",
    }

    try:
        response = supabase.table('applicants').insert(applicant_data).execute()
        return {"message": "Application submitted successfully", "applicant_id": response.data[0]['id']}
    except Exception as e:
        print(f"Application submit error: {e}")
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


# Health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "healthy"}
