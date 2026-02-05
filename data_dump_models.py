import requests
import json
import os

API_KEY = "AIzaSyBfqCrQ3ZpmiguGZB_NYeF8I_7kwuqXEwQ"
URL = f"https://generativelanguage.googleapis.com/v1beta/models?key={API_KEY}"

try:
    response = requests.get(URL)
    data = response.json()
    
    with open("gemini_models.json", "w") as f:
        json.dump(data, f, indent=2)
        
    print("Models saved to gemini_models.json")

except Exception as e:
    print("Script Error:", e)
