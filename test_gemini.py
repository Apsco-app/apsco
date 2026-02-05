import requests
import os

API_KEY = "AIzaSyBfqCrQ3ZpmiguGZB_NYeF8I_7kwuqXEwQ"
URL = f"https://generativelanguage.googleapis.com/v1beta/models?key={API_KEY}"

try:
    response = requests.get(URL)
    data = response.json()
    
    if "error" in data:
        print("API Error:", data["error"])
    else:
        print("Available Models:")
        for model in data.get("models", []):
            if "generateContent" in model["supportedGenerationMethods"]:
                print(f"- {model['name']}")
                
    # Also test the specific flash model request
    print("\nTesting gemini-2.0-flash generation:")
    test_url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={API_KEY}"
    payload = {
        "contents": [{
            "parts": [{"text": "Hello"}]
        }]
    }
    test_res = requests.post(test_url, json=payload)
    print(f"Status: {test_res.status_code}")
    print(test_res.text[:200])

except Exception as e:
    print("Script Error:", e)
