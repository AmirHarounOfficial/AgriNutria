import requests
import json

BASE_URL = "http://localhost:5000"

def test_health():
    print("\n[Test] Health Check")
    try:
        response = requests.get(f"{BASE_URL}/health")
        print(f"Status: {response.status_code}")
        print(f"Body: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")

def test_optimize_feasible():
    print("\n[Test] Optimize Feasible")
    data = {
        "ingredients": [
            {"id": 1, "name": "Corn", "price": 0.5, "nutrients": {"protein": 10, "ME": 3000}},
            {"id": 2, "name": "Soybean Meal", "price": 1.0, "nutrients": {"protein": 45, "ME": 2500}}
        ],
        "requirements": {
            "protein": 20,
            "ME": 2700
        }
    }
    try:
        response = requests.post(f"{BASE_URL}/optimize", json=data)
        print(f"Status: {response.status_code}")
        res = response.json()
        print(f"Success: {res['success']}")
        print(f"Perfect: {res['is_perfect']}")
        print(f"Cost: {res['total_cost_per_kg']}")
        print(f"Mix: {res['mix']}")
    except Exception as e:
        print(f"Error: {e}")

def test_optimize_infeasible():
    print("\n[Test] Optimize Infeasible (Soft Constraints)")
    # Protein target is impossible (max possible is 45%, we want 60%)
    data = {
        "ingredients": [
            {"id": 1, "name": "Corn", "price": 0.5, "nutrients": {"protein": 10}},
            {"id": 2, "name": "Soybean Meal", "price": 1.0, "nutrients": {"protein": 45}}
        ],
        "requirements": {
            "protein": 60
        }
    }
    try:
        response = requests.post(f"{BASE_URL}/optimize", json=data)
        print(f"Status: {response.status_code}")
        res = response.json()
        print(f"Success: {res['success']}")
        print(f"Perfect: {res['is_perfect']}")
        print(f"Unmet: {res['unmet_requirements']}")
        print(f"Mix: {res['mix']}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_health()
    test_optimize_feasible()
    test_optimize_infeasible()
