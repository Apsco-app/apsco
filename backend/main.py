from fastapi import FastAPI, Header, HTTPException, Depends, Request
from firebase import verify_firebase_token
from supabase_client import supabase
from pydantic import BaseModel
from typing import Optional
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

# --- MODELS ---
class UserSyncData(BaseModel):
    role: Optional[str] = None

class PaymentRequest(BaseModel):
    student_id: str
    school_id: str
    amount: float
    phone_number: str 
    network: str 

# --- AUTH LOGIC ---
@app.post("/auth/sync-user")
async def sync_user(data: UserSyncData, authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="No authorization header")
    token = authorization.replace("Bearer ", "")
    try:
        user = verify_firebase_token(token)
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid Firebase token")

    user_id = user["uid"]
    email = user.get("email")
    name = user.get("name")
    provider = user["firebase"]["sign_in_provider"]
    selected_role = data.role 

    existing = supabase.table("users").select("*").eq("id", user_id).execute()
    if not existing.data:
        supabase.table("users").insert({
            "id": user_id, "email": email, "full_name": name, 
            "provider": provider, "role": selected_role
        }).execute()
    else:
        if selected_role:
            supabase.table("users").update({"role": selected_role}).eq("id", user_id).execute()
    return {"status": "ok", "role_updated": selected_role}

# --- STUDENT VERIFICATION ---
@app.get("/payments/verify/{pay_code}")
async def verify_student(pay_code: str):
    result = supabase.table("students")\
        .select("*, registered_schools(school_name, id)")\
        .eq("student_pay_code", pay_code)\
        .single().execute()
    
    if not result.data:
        raise HTTPException(status_code=404, detail="Student code not recognized")
    
    return {
        "student_name": result.data['full_name'],
        "school_name": result.data['registered_schools']['school_name'],
        "class": result.data['class_level'],
        "balance": result.data['outstanding_balance'],
        "student_id": result.data['id'],
        "school_id": result.data['registered_schools']['id']
    }

# --- BEYONIC PAYMENT INITIATION ---
@app.post("/payments/initiate")
async def initiate_payment(data: PaymentRequest, authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing Token")
    
    token = authorization.replace("Bearer ", "")
    user = verify_firebase_token(token)

    payload = {
        "phonenumber": data.phone_number,
        "amount": data.amount,
        "currency": "UGX",
        "description": f"Fees payment for student {data.student_id}",
        "metadata": {
            "student_id": data.student_id,
            "school_id": data.school_id,
            "user_id": user["uid"]
        },
        "send_instructions": True
    }

    headers = {
        "Authorization": f"Token {BEYONIC_API_KEY}",
        "Content-Type": "application/json"
    }
    
    response = requests.post(
        f"{BEYONIC_BASE_URL}/collectionrequests",
        json=payload,
        headers=headers
    )
    
    res_data = response.json()

    if response.status_code in [200, 201]:
        supabase.table("fee_transactions").insert({
            "student_id": data.student_id,
            "school_id": data.school_id,
            "user_id": user["uid"],
            "amount": data.amount,
            "phone_number": data.phone_number,
            "tx_ref": str(res_data.get("id")), 
            "status": "pending"
        }).execute()

    return res_data

# --- STATUS CHECK & AUTO BALANCE UPDATE ---
@app.get("/payments/status/{transaction_id}")
async def check_payment_status(transaction_id: str, authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing Token")

    headers = {"Authorization": f"Token {BEYONIC_API_KEY}"}
    response = requests.get(f"{BEYONIC_BASE_URL}/collectionrequests/{transaction_id}", headers=headers)
    
    if response.status_code != 200:
        return {"status": "error", "message": "Could not fetch status"}

    res_data = response.json()
    beyonic_status = res_data.get("status")
    
    final_status = "processing"
    
    if beyonic_status == "payout_successful":
        final_status = "success"
        
        # 1. Check if we already processed this success to avoid double-charging
        txn = supabase.table("fee_transactions").select("*").eq("tx_ref", transaction_id).single().execute()
        
        if txn.data and txn.data['status'] == 'pending':
            # 2. Update Transaction Status
            supabase.table("fee_transactions").update({"status": "success"}).eq("tx_ref", transaction_id).execute()
            
            # 3. AUTO-UPDATE STUDENT BALANCE
            student_id = txn.data['student_id']
            amount_paid = txn.data['amount']
            
            # Get current balance
            student = supabase.table("students").select("outstanding_balance").eq("id", student_id).single().execute()
            if student.data:
                new_balance = student.data['outstanding_balance'] - amount_paid
                # Save new balance
                supabase.table("students").update({"outstanding_balance": new_balance}).eq("id", student_id).execute()

    elif beyonic_status in ["failed", "rejected", "cancelled"]:
        final_status = "failed"
        supabase.table("fee_transactions").update({"status": "failed"}).eq("tx_ref", transaction_id).execute()

    return {
        "status": final_status,
        "transaction_id": transaction_id
    }