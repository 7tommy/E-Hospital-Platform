from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
from azure.ai.inference import ChatCompletionsClient
from azure.ai.inference.models import SystemMessage, UserMessage
from azure.core.credentials import AzureKeyCredential

app = Flask(__name__)
CORS(app)

# Configuration
endpoint = "https://models.github.ai/inference"
model = "openai/gpt-4o"
token = "YOUR_GITHUB_TOKEN_HERE"

# Initialize Azure client
client = ChatCompletionsClient(
    endpoint=endpoint,
    credential=AzureKeyCredential(token),
)

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    return send_from_directory('.', filename)

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        user_message = data.get('message', '')
        
        if not user_message:
            return jsonify({'error': 'No message provided'}), 400
        
        # Call Azure AI
        response = client.complete(
            messages=[
                SystemMessage("You are a helpful AI assistant. Provide clear, concise, and accurate responses."),
                UserMessage(user_message),
            ],
            model=model
        )
        
        ai_response = response.choices[0].message.content
        
        return jsonify({
            'response': ai_response,
            'status': 'success'
        })
        
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({
            'error': 'An error occurred while processing your request',
            'details': str(e)
        }), 500

@app.route('/api/health')
def health():
    return jsonify({'status': 'healthy'})

if __name__ == '__main__':
    print("🚀 Starting AI Chat Server...")
    print("📱 Open your browser and go to: http://localhost:8080")
    print("🔧 API endpoint: http://localhost:8080/api/chat")
    app.run(debug=True, host='0.0.0.0', port=8080)
