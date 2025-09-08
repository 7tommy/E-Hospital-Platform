# 🤖 AI Chat Assistant

A modern, responsive web-based AI chat interface that uses your `test.py` script as the backend.

## ✨ Features

- **Modern UI/UX**: Clean, responsive design with smooth animations
- **Real-time Chat**: Instant messaging with AI assistant
- **test.py Backend**: Uses your existing Python script for AI calls
- **Status Indicators**: Visual feedback for connection and loading states
- **Mobile Responsive**: Works perfectly on desktop and mobile devices

## 🚀 Quick Start

### Prerequisites
- Python 3.7+
- Your Azure AI inference token (already configured in `test.py`)

### Installation

1. **Install Dependencies** (if not already installed):
   ```bash
   pip3 install azure-ai-inference azure-core
   ```

2. **Start the Server**:
   ```bash
   python3 simple_server.py
   ```

3. **Open in Browser**:
   Navigate to: http://localhost:8080

## 📁 File Structure

```
├── index.html          # Main HTML interface
├── styles.css          # Modern CSS styling
├── script.js           # Frontend JavaScript
├── simple_server.py    # Simple HTTP server
├── test.py             # Your AI backend script
└── README.md           # This file
```

## 🎨 UI Features

- **Gradient Background**: Beautiful purple gradient design
- **Chat Bubbles**: Distinct user and AI message styling
- **Loading Animations**: Smooth loading spinners and transitions
- **Status Bar**: Real-time connection status
- **Auto-scroll**: Messages automatically scroll to bottom
- **Keyboard Support**: Press Enter to send messages

## 🔧 How It Works

1. **Frontend**: Modern HTML/CSS/JS interface
2. **Simple Server**: `simple_server.py` serves the web files and handles API requests
3. **Backend**: `test.py` processes AI requests using Azure AI inference
4. **Communication**: HTTP API calls between frontend and backend

## 🐍 Backend Details

The `test.py` script has been enhanced to:
- Accept command line arguments for user messages
- Return JSON responses for the web interface
- Handle errors gracefully
- Maintain the same Azure AI configuration

### API Flow:
1. User types message in web interface
2. JavaScript sends POST request to `/api/chat`
3. `simple_server.py` receives request and calls `test.py`
4. `test.py` processes message with Azure AI
5. Response is returned to web interface

## 🛠️ Customization

### Modifying AI Behavior
Edit `test.py` to change:
- System prompts
- Model parameters
- Error handling
- Response formatting

### Styling
Modify `styles.css` to customize colors, fonts, and layout.

### Adding Features
Extend `script.js` to add new functionality like:
- Message history
- File uploads
- Voice input
- Custom prompts

## 🔒 Security Notes

- Tokens are stored in `test.py` for security
- Simple HTTP server for development
- Input sanitization prevents XSS attacks

## 🐛 Troubleshooting

### Port Already in Use
If port 8080 is busy, change it in `simple_server.py`:
```python
def run_server(port=8081):  # Change port number
```

### API Errors
Check your token validity and model availability in `test.py`.

### Script Errors
The server will show detailed error messages if `test.py` fails.

## 📱 Mobile Support

The interface is fully responsive and works great on:
- iPhone/iPad
- Android devices
- Tablets
- Desktop browsers

## 🎯 Usage

1. Start the server: `python3 simple_server.py`
2. Open http://localhost:8080 in your browser
3. Type your message and press Enter
4. Wait for the AI response
5. Continue the conversation!

## 🔄 Alternative Servers

If you prefer, you can also use:
- **Flask Server**: `python3 server.py` (uses Flask framework)
- **Direct Python**: Run `python3 test.py "your message"` directly

---

**Enjoy chatting with your AI assistant!** 🚀
