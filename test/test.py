import os
import sys
import json
from azure.ai.inference import ChatCompletionsClient
from azure.ai.inference.models import SystemMessage, UserMessage
from azure.core.credentials import AzureKeyCredential

def chat_with_ai(user_message):
    endpoint = "https://models.github.ai/inference"
    model = "openai/gpt-4o"
    token = "openai_api_key_Template";

    try:
        client = ChatCompletionsClient(
            endpoint=endpoint,
            credential=AzureKeyCredential(token),
        )

        response = client.complete(
            messages=[
                SystemMessage("You are a helpful AI assistant. Provide clear, concise, and accurate responses."),
                UserMessage(user_message),
            ],
            model=model
        )

        return {
            "success": True,
            "response": response.choices[0].message.content
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }

if __name__ == "__main__":
    if len(sys.argv) > 1:
        # Get message from command line argument
        user_message = sys.argv[1]
        result = chat_with_ai(user_message)
        print(json.dumps(result))
    else:
        # Original test functionality
        print("Starting script...")
        print("Using endpoint: https://models.github.ai/inference")
        print("Using model: openai/gpt-4o")
        
        result = chat_with_ai("My head is aching what is the first aid to do?")
        
        if result["success"]:
            print("Request completed")
            print("Response received:")
            print(result["response"])
        else:
            print(f"Error occurred: {result['error']}")

