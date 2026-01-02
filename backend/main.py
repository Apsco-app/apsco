from fastapi import FastAPI, Header, HTTPException, Query, Request
from firebase import verify_firebase_token
from supabase_client import supabase
from pydantic import BaseModel
from typing import Optional, List
import uuid
import requests
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- CONFIGURATION ---
BEYONIC_API_KEY = "ab594c14986612f6167a975e1c369e71edab6900" 
BEYONIC_BASE_URL = "https://api.onafriq.com/api"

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

# --- Model for sending School data to the Mobile App ---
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
# === NEW MOBILE APP ENDPOINTS (/api/v1) ===
# =========================================================

@app.get("/api/v1/schools", response_model=List[School])
async def get_schools(category: str = Query(None)):
    """
    Fetches schools from your existing 'registered_schools' table.
    """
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
    """
    Returns featured ads.
    """
    # Returning static mock data for now as the 'ads' table might not exist yet
    return [
        {"id": "1", "title": "Uganda Martyrs SS", "desc": "Admissions Open", "imageColor": "#1A237E"},
        {"id": "2", "title": "Taibah International", "desc": "Early Bird Discount", "imageColor": "#004D40"},
        {"id": "3", "title": "Hillside Primary", "desc": "Top Performance", "imageColor": "#3E2723"}
    ]

@app.get("/api/v1/fees/check", response_model=FeeCheckResponse)
async def check_class_admission_fee(
    school_id: str = Query(..., description="ID of the school"),
    class_name: str = Query(..., description="Target class/grade name")
):
    print(f"Fee Check RECEIVED: School ID='{school_id}', Class Name='{class_name}'")
    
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
        if response.data:
            return {"message": "Success", "applicant_id": response.data[0]['id']}
        else:
            raise Exception("No data returned")
    except Exception as e:
        print(f"Submission failed: {e}")
        raise HTTPException(status_code=500, detail=f"Submission failed: {str(e)}")

# =========================================================
# === EXISTING AUTH & PAYMENTS ===
# =========================================================

@app.post("/auth/sync-user")
async def sync_user(data: UserSyncData, authorization: str = Header(None)):
    if not authorization: raise HTTPException(status_code=401, detail="No header")
    token = authorization.replace("Bearer ", "")
    try:
        user = verify_firebase_token(token)
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")

    user_id = user["uid"]
    existing = supabase.table("users").select("*").eq("id", user_id).execute()
    if not existing.data:
        supabase.table("users").insert({
            "id": user_id, "email": user.get("email"), "full_name": user.get("name"), 
            "provider": user["firebase"]["sign_in_provider"], "role": data.role
        }).execute()
    elif data.role:
        supabase.table("users").update({"role": data.role}).eq("id", user_id).execute()
    return {"status": "ok", "role_updated": data.role}

@app.get("/payments/verify/{pay_code}")
async def verify_student(pay_code: str):
    result = supabase.table("students")\
        .select("*, registered_schools(school_name, id)")\
        .eq("student_pay_code", pay_code).single().execute()
    
    if not result.data:
        raise HTTPException(status_code=404, detail="Not found")
    
    return {
        "student_name": result.data['full_name'],
        "school_name": result.data['registered_schools']['school_name'],
        "class": result.data['class_level'],
        "balance": result.data['outstanding_balance'],
        "student_id": result.data['id'],
        "school_id": result.data['registered_schools']['id']
    }

@app.post("/payments/initiate")
async def initiate_payment(data: PaymentRequest, authorization: str = Header(None)):
    if not authorization: raise HTTPException(status_code=401, detail="Missing Token")
    user = verify_firebase_token(authorization.replace("Bearer ", ""))

    payload = {
        "phonenumber": data.phone_number, "amount": data.amount, "currency": "UGX",
        "description": f"Fees payment for student {data.student_id}",
        "metadata": {"student_id": data.student_id, "school_id": data.school_id, "user_id": user["uid"]},
        "send_instructions": True
    }
    headers = {"Authorization": f"Token {BEYONIC_API_KEY}", "Content-Type": "application/json"}
    
    response = requests.post(f"{BEYONIC_BASE_URL}/collectionrequests", json=payload, headers=headers)
    res_data = response.json()

    if response.status_code in [200, 201]:
        supabase.table("fee_transactions").insert({
            "student_id": data.student_id, "school_id": data.school_id, "user_id": user["uid"],
            "amount": data.amount, "phone_number": data.phone_number,
            "tx_ref": str(res_data.get("id")), "status": "pending"
        }).execute()
    return res_data

@app.get("/payments/status/{transaction_id}")
async def check_payment_status(transaction_id: str, authorization: str = Header(None)):
    if not authorization: raise HTTPException(status_code=401, detail="Missing Token")
    
    headers = {"Authorization": f"Token {BEYONIC_API_KEY}"}
    response = requests.get(f"{BEYONIC_BASE_URL}/collectionrequests/{transaction_id}", headers=headers)
    if response.status_code != 200: return {"status": "error", "message": "Fetch failed"}

    res_data = response.json()
    status = res_data.get("status")
    final_status = "processing"

    if status == "payout_successful":
        final_status = "success"
        txn = supabase.table("fee_transactions").select("*").eq("tx_ref", transaction_id).single().execute()
        if txn.data and txn.data['status'] == 'pending':
            supabase.table("fee_transactions").update({"status": "success"}).eq("tx_ref", transaction_id).execute()
            # Update balance
            sid = txn.data['student_id']
            paid = txn.data['amount']
            student = supabase.table("students").select("outstanding_balance").eq("id", sid).single().execute()
            if student.data:
                supabase.table("students").update({"outstanding_balance": student.data['outstanding_balance'] - paid}).eq("id", sid).execute()
    elif status in ["failed", "rejected", "cancelled"]:
        final_status = "failed"
        supabase.table("fee_transactions").update({"status": "failed"}).eq("tx_ref", transaction_id).execute()

    return {"status": final_status, "transaction_id": transaction_id}