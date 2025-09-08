@echo off
REM E-Hospital Platform - Token Setup Script for Windows

echo 🔑 Setting up GitHub token for AI functionality...

REM Create .env file with the token
echo AZURE_AI_TOKEN=[YOUR_TOKEN_HERE] > .env

echo ✅ Token configured successfully!
echo.
echo 🚀 To start the application with AI features:
echo    python main.py
echo.
echo 🧪 Test the AI chat feature in the web interface
echo    Open: http://localhost:8000
echo.
echo 📖 For more details, see TOKEN_SETUP.md
pause