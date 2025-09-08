# AI Diagnosis Debugging Guide

## 🚨 Issue: No Results When Clicking Analyze Button

### ✅ **What's Fixed:**
1. **Frontend Implementation**: Complete AI diagnosis page with proper UI
2. **API Endpoint**: Corrected from `/ai-diagnosis/analyze` to `/api/ai/analyze`
3. **Authentication**: Fixed token access from `token` to `authToken`
4. **Error Handling**: Added comprehensive error logging

### 🔍 **Step-by-Step Debugging:**

#### 1. **Check if you're logged in**
- Make sure you're logged in as a **patient** user
- Only patients can use AI diagnosis
- Check browser console for authentication errors

#### 2. **Check if you have a patient profile**
- The AI diagnosis requires a patient profile to be created
- If you don't have one, you'll get: "Patient profile not found. Please create your profile first."
- Go to your profile page and create a patient profile

#### 3. **Check browser console for errors**
- Open Developer Tools (F12)
- Go to Console tab
- Look for any error messages when clicking the analyze button

#### 4. **Test the API directly**
```bash
# Test if server is running
curl http://localhost:8000/health

# Test API endpoint (will fail without auth, but should return 403, not 404)
curl -X POST http://localhost:8000/api/ai/analyze \
  -H "Content-Type: application/json" \
  -d '{"symptoms": "headache"}'
```

#### 5. **Common Error Messages & Solutions:**

| Error Message | Solution |
|---------------|----------|
| "Please log in to use AI diagnosis" | Log in as a patient user |
| "Patient profile not found" | Create a patient profile in your account |
| "Only patients can use AI diagnosis" | Make sure you're logged in as a patient, not a doctor |
| "Failed to analyze symptoms (Status: 500)" | Check server logs for AI engine errors |
| "AI analysis failed: Age must be a non-negative integer" | ✅ **FIXED** - Age calculation issue resolved |
| "table ai_diagnoses has no column named urgency_level" | ✅ **FIXED** - Database schema updated |
| "Network error" | Make sure backend server is running (`python main.py`) |

### 🛠️ **Quick Fixes:**

#### **If you're not logged in:**
1. Go to the login page
2. Log in with a patient account
3. Try the AI diagnosis again

#### **If you don't have a patient profile:**
1. Go to your profile page
2. Fill out the patient information form
3. Save your profile
4. Try the AI diagnosis again

#### **If the server isn't running:**
```bash
# Start the backend server
python main.py

# In another terminal, start the frontend
cd frontend-react
npm start
```

### 🎯 **Expected Behavior:**

1. **Enter symptoms** in the text area
2. **Click "ANALYZE SYMPTOMS"** button
3. **See loading spinner** while processing
4. **Results appear** showing:
   - AI Diagnosis text
   - Confidence Score
   - Recommended Specialist
   - Urgency Level
   - Similar Cases (if available)

### 📱 **Test with these symptoms:**
- "headache and nausea"
- "chest pain and shortness of breath"
- "fever and cough"
- "abdominal pain and vomiting"

### 🔧 **If still not working:**

1. **Check server logs** for any Python errors
2. **Check browser network tab** to see the actual API request/response
3. **Verify OpenAI API key** is set in `.env` file
4. **Try refreshing the page** and logging in again

### 📞 **Need Help?**
- Check the browser console for detailed error messages
- Look at the server terminal for backend errors
- The AI diagnosis system has fallback functionality, so it should work even without OpenAI API
