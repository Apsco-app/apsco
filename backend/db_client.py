# backend/db_client.py

import os
from dotenv import load_dotenv
from supabase import create_client, Client

# Load environment variables from a .env file (recommended)
load_dotenv()

# --- Supabase Configuration ---
# NOTE: Ensure these environment variables are set in your FastAPI environment or .env file
SUPABASE_URL: str = os.environ.get("SUPABASE_URL", "YOUR_SUPABASE_PROJECT_URL")
SUPABASE_KEY: str = os.environ.get("SUPABASE_KEY", "YOUR_SUPABASE_SERVICE_KEY") 
# IMPORTANT: Use the SERVICE ROLE KEY here for backend operations (inserting, querying sensitive tables)

def initialize_supabase() -> Client:
    """Initializes and returns the Supabase client."""
    if SUPABASE_URL == "YOUR_SUPABASE_PROJECT_URL" or SUPABASE_KEY == "YOUR_SUPABASE_SERVICE_KEY":
        print("CRITICAL ERROR: Supabase environment variables not configured.")
        # In a production app, you would raise an exception here
    
    return create_client(SUPABASE_URL, SUPABASE_KEY)

supabase: Client = initialize_supabase()

# You should also add a .env file to your backend folder:
# .env content:
# SUPABASE_URL="https://xxxxxxxxxxxxx.supabase.co"
# SUPABASE_KEY="eyJhbGciOiJIUzI1NiI..." # Use the service_role key for the backend