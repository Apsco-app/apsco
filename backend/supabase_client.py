import os
from dotenv import load_dotenv
from supabase import create_client

load_dotenv()  # ← THIS LINE FIXES EVERYTHING



supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_SERVICE_ROLE_KEY")
)
