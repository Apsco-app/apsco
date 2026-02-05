from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from supabase_client import supabase

router = APIRouter()

class VerifyRequest(BaseModel):
    id_token: str

@router.post("/verify")
def verify_user(data: VerifyRequest):
    # Verify the Supabase JWT
    try:
        user_response = supabase.auth.get_user(data.id_token)
        if not user_response.user:
             raise HTTPException(status_code=401, detail="Invalid token")
        
        user_id = user_response.user.id
        # email = user_response.user.email # unused for now
        
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Token verification failed: {str(e)}")

    # Check if user exists in public profile table (populated by trigger)
    result = supabase.table("users").select("*").eq("id", user_id).execute()

    if result.data:
        user = result.data[0]
        return {
            "user_id": user["id"],
            "role": user.get("role", "user"), # Handle missing role gracefully
            "is_active": True # Assume active if they can login
        }
    else:
        # Fallback if trigger failed (though it shouldn't) - wait or error? 
        # For now, let's just return basic info from auth
        # Or trying to insert if missing (idempotent)
        return {
            "user_id": user_id,
            "role": "user",
            "is_active": True
        }

