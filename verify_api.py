
import requests
import json

API_KEY = "AIzaSyAjrv75fxuW0fmJ9HHwD636C_HHzNfYdII"
URL = f"https://generativelanguage.googleapis.com/v1beta/models?key={API_KEY}"

try:
    response = requests.get(URL)
    data = response.json()
    print("Available Models:")
    for model in data.get('models', []):
        print(model['name'])
except Exception as e:
    print(f"Error: {e}")
