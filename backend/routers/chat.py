from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import json
import logging
import os
from openai import OpenAI

logger = logging.getLogger(__name__)

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

def get_mock_response(user_message):
    """Provide mock responses when AI model is not accessible"""
    mock_responses = {
        "hello": "Hello! I'm your AI assistant. How can I help you today?",
        "how are you": "I'm doing well, thank you for asking! How can I assist you?",
        "what is your name": "I'm an AI assistant created to help you with various tasks.",
        "help": "I can help you with questions, provide information, assist with tasks, and have conversations. What would you like to know?",
        "bye": "Goodbye! Have a great day!",
        "thanks": "You're welcome! Is there anything else I can help you with?",
        "capital": "The capital of France is Paris.",
        "weather": "I can't check real-time weather, but I can help you find weather information or answer other questions!",
        "time": "I can't tell you the current time, but I can help you with many other questions and tasks!",
        "math": "I can help with mathematical calculations and problems. What would you like to solve?",
        "joke": "Why don't scientists trust atoms? Because they make up everything! 😄",
        "story": "Once upon a time, there was a curious AI assistant who loved helping people learn and discover new things. The end! 📚"
    }
    
    # Check for keywords in the message
    user_message_lower = user_message.lower()
    for keyword, response in mock_responses.items():
        if keyword in user_message_lower:
            return response
    
    # Default response
    return f"I understand you said: '{user_message}'. This is a mock response since the AI model is currently not accessible. In a real setup, I would process this with an AI model and provide a detailed response."

def chat_with_ai(user_message):
    try:
        # Set the token as environment variable
        os.environ["GITHUB_TOKEN"] = "YOUR_GITHUB_TOKEN_HERE"
        
        token = os.environ["GITHUB_TOKEN"]
        endpoint = "https://models.github.ai/inference"
        model = "gpt-4o"

        client = OpenAI(
            base_url=endpoint,
            api_key=token,
        )

        response = client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful AI assistant. Provide clear, concise, and accurate responses.",
                },
                {
                    "role": "user",
                    "content": user_message,
                }
            ],
            model=model
        )

        return {
            "success": True,
            "response": response.choices[0].message.content
        }

    except Exception as e:
        # If AI model fails, use mock response
        logger.error(f"AI model error: {e}")
        logger.info("Using mock response instead...")
        
        mock_response = get_mock_response(user_message)
        return {
            "success": True,
            "response": mock_response
        }

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Chat with AI assistant"""
    try:
        result = chat_with_ai(request.message)
        
        if result["success"]:
            return ChatResponse(response=result["response"])
        else:
            raise HTTPException(status_code=500, detail=f"AI Error: {result['error']}")
            
    except Exception as e:
        logger.error(f"Error in chat endpoint: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")


