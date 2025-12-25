from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from firebase import verify_firebase_token
from supabase_client import supabase

router = APIRouter()

class VerifyRequest(BaseModel):
    id_token: str

@router.post("/verify")
def verify_user(data: VerifyRequest):
    decoded = verify_firebase_token(data.id_token)

    if not decoded:
        raise HTTPException(status_code=401, detail="Invalid token")

    firebase_uid = decoded["uid"]
    email = decoded.get("email")
    phone = decoded.get("phone_number")

    # Check if user exists
    result = supabase.table("users") \
        .select("*") \
        .eq("firebase_uid", firebase_uid) \
        .execute()

    if result.data:
        user = result.data[0]
    else:
        insert = supabase.table("users").insert({
            "firebase_uid": firebase_uid,
            "email": email,
            "phone_number": phone,
        }).execute()
        user = insert.data[0]

    return {
        "user_id": user["id"],
        "role": user["role"],
        "is_active": user["is_active"]
    }
