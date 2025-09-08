@echo off
REM E-Hospital Platform - Automated Installation Script
REM For Windows

echo 🏥 E-Hospital Platform - Automated Installation
echo ==============================================

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8+ first.
    echo    Download from: https://www.python.org/downloads/
    pause
    exit /b 1
)

echo ✅ Python found

REM Check if Git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Git is not installed. Please install Git first.
    echo    Download from: https://git-scm.com/downloads
    pause
    exit /b 1
)

echo ✅ Git found

REM Create virtual environment
echo 📦 Creating virtual environment...
python -m venv venv

REM Activate virtual environment
echo 🔧 Activating virtual environment...
call venv\Scripts\activate.bat

REM Upgrade pip
echo ⬆️ Upgrading pip...
python -m pip install --upgrade pip

REM Install dependencies
echo 📚 Installing dependencies...
pip install -r requirements.txt

REM Initialize database
echo 🗄️ Initializing database...
python init_db.py

echo.
echo 🎉 Installation completed successfully!
echo.
echo 🚀 To start the application:
echo    1. Activate virtual environment: venv\Scripts\activate.bat
echo    2. Run the application: python main.py
echo    3. Open browser: http://localhost:8000
echo.
echo 🔑 Sample login credentials:
echo    Admin: admin@ehospital.com / admin123
echo    Patient: john.doe@example.com / patient123
echo    Doctor: dr.cardiologist@ehospital.com / doctor123
echo.
echo 📖 For detailed setup instructions, see SETUP_GUIDE.md
pause
