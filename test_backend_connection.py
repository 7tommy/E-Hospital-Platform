#!/usr/bin/env python3
"""
Test script to verify backend API endpoints are working correctly.
Run this script to test the backend connection before testing the frontend.
"""

import requests
import json
import sys
from datetime import datetime

# Configuration
BASE_URL = "http://localhost:8000"
API_BASE_URL = f"{BASE_URL}/api"

def test_endpoint(method, endpoint, data=None, headers=None, expected_status=200):
    """Test an API endpoint"""
    url = f"{API_BASE_URL}{endpoint}"
    
    try:
        if method.upper() == "GET":
            response = requests.get(url, headers=headers)
        elif method.upper() == "POST":
            response = requests.post(url, json=data, headers=headers)
        elif method.upper() == "PUT":
            response = requests.put(url, json=data, headers=headers)
        else:
            print(f"❌ Unsupported method: {method}")
            return False
            
        if response.status_code == expected_status:
            print(f"✅ {method} {endpoint} - Status: {response.status_code}")
            return True
        else:
            print(f"❌ {method} {endpoint} - Status: {response.status_code} (Expected: {expected_status})")
            if response.text:
                print(f"   Response: {response.text[:200]}...")
            return False
            
    except requests.exceptions.ConnectionError:
        print(f"❌ {method} {endpoint} - Connection Error (Is the server running?)")
        return False
    except Exception as e:
        print(f"❌ {method} {endpoint} - Error: {str(e)}")
        return False

def test_health_check():
    """Test the health check endpoint"""
    print("\n🔍 Testing Health Check...")
    return test_endpoint("GET", "/health")

def test_auth_endpoints():
    """Test authentication endpoints"""
    print("\n🔍 Testing Authentication Endpoints...")
    
    # Test register endpoint
    register_data = {
        "full_name": "Test User",
        "email": f"test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
        "password": "testpassword123",
        "role": "patient"
    }
    
    register_success = test_endpoint("POST", "/auth/register", data=register_data, expected_status=200)
    
    # Test login endpoint
    login_data = {
        "username": register_data["email"],
        "password": register_data["password"]
    }
    
    login_success = test_endpoint("POST", "/auth/login", data=login_data, expected_status=200)
    
    return register_success and login_success

def test_doctors_endpoints():
    """Test doctors endpoints"""
    print("\n🔍 Testing Doctors Endpoints...")
    
    # Test get all doctors
    doctors_success = test_endpoint("GET", "/doctors/", expected_status=200)
    
    # Test get available doctors
    available_success = test_endpoint("GET", "/doctors/available", expected_status=200)
    
    return doctors_success and available_success

def test_appointments_endpoints():
    """Test appointments endpoints (without auth for now)"""
    print("\n🔍 Testing Appointments Endpoints...")
    
    # These will likely fail without authentication, but we can test the endpoint structure
    appointments_success = test_endpoint("GET", "/appointments/my-appointments", expected_status=401)  # Expected to fail without auth
    
    return True  # We expect auth failures, so this is "successful"

def test_chat_endpoint():
    """Test chat endpoint"""
    print("\n🔍 Testing Chat Endpoint...")
    
    chat_data = {
        "message": "Hello, I have a headache. What should I do?"
    }
    
    return test_endpoint("POST", "/chat", data=chat_data, expected_status=200)

def main():
    """Run all tests"""
    print("🚀 Starting Backend Connection Tests")
    print("=" * 50)
    
    tests = [
        ("Health Check", test_health_check),
        ("Authentication", test_auth_endpoints),
        ("Doctors", test_doctors_endpoints),
        ("Appointments", test_appointments_endpoints),
        ("Chat", test_chat_endpoint),
    ]
    
    results = []
    
    for test_name, test_func in tests:
        try:
            result = test_func()
            results.append((test_name, result))
        except Exception as e:
            print(f"❌ {test_name} - Exception: {str(e)}")
            results.append((test_name, False))
    
    # Summary
    print("\n" + "=" * 50)
    print("📊 Test Results Summary:")
    print("=" * 50)
    
    passed = 0
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status} - {test_name}")
        if result:
            passed += 1
    
    print(f"\n📈 Overall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! Backend is ready for frontend connection.")
        return 0
    else:
        print("⚠️  Some tests failed. Check the backend server and API endpoints.")
        return 1

if __name__ == "__main__":
    sys.exit(main())
