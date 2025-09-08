# 🚀 E-Hospital Platform - Complete Setup Guide

This guide will help you set up the E-Hospital platform on a new laptop from scratch.

## 📋 Prerequisites

### Operating System
- **Windows 10/11** (64-bit)
- **macOS** (10.15 or later)
- **Linux** (Ubuntu 20.04+, CentOS 8+, or similar)

## 🔧 Required Software Downloads

### 1. **Python 3.8+ (Required)**
- **Download**: https://www.python.org/downloads/
- **Version**: Python 3.8 or higher (recommended: Python 3.11)
- **Important**: Check "Add Python to PATH" during installation
- **Verify**: Open terminal/command prompt and run `python --version`

### 2. **Git (Required)**
- **Download**: https://git-scm.com/downloads
- **Purpose**: Clone the repository and version control
- **Verify**: Run `git --version` in terminal

### 3. **Code Editor (Recommended)**
Choose one of these:
- **Visual Studio Code**: https://code.visualstudio.com/
- **PyCharm Community**: https://www.jetbrains.com/pycharm/download/
- **Sublime Text**: https://www.sublimetext.com/

### 4. **Terminal/Command Line Tools**
- **Windows**: Use PowerShell or Command Prompt (included)
- **macOS**: Use Terminal (included) or iTerm2
- **Linux**: Use built-in terminal

## 📦 Installation Steps

### Step 1: Clone the Repository
```bash
# Open terminal/command prompt and navigate to desired folder
cd Desktop  # or any folder you prefer

# Clone the repository
git clone https://github.com/7tommy/E-Hospital-Platform.git

# Navigate to the project folder
cd E-Hospital-Platform
```

### Step 2: Create Virtual Environment
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

### Step 3: Install Dependencies
```bash
# Install required packages
pip install -r requirements.txt
```

### Step 4: Initialize Database
```bash
# Initialize the database with sample data
python init_db.py
```

### Step 5: Run the Application
```bash
# Start the server
python main.py
```

### Step 6: Access the Application
- Open your web browser
- Go to: `http://localhost:8000`
- The application should be running!

## 🔑 Sample Login Credentials

### Admin Account
- **Email**: `admin@ehospital.com`
- **Password**: `admin123`

### Patient Account
- **Email**: `john.doe@example.com`
- **Password**: `patient123`

### Doctor Account
- **Email**: `dr.cardiologist@ehospital.com`
- **Password**: `doctor123`

## 🛠️ Optional Tools (Recommended)

### 1. **Database Browser (Optional)**
- **DB Browser for SQLite**: https://sqlitebrowser.org/
- **Purpose**: View and manage the SQLite database

### 2. **API Testing Tool (Optional)**
- **Postman**: https://www.postman.com/downloads/
- **Purpose**: Test API endpoints

### 3. **Version Control GUI (Optional)**
- **GitHub Desktop**: https://desktop.github.com/
- **Purpose**: Easier Git operations

## 🚨 Troubleshooting

### Common Issues and Solutions

#### 1. **Python Not Found**
```bash
# Check if Python is installed
python --version

# If not found, reinstall Python and check "Add to PATH"
```

#### 2. **Pip Not Found**
```bash
# Install pip
python -m ensurepip --upgrade

# Or download get-pip.py and run:
python get-pip.py
```

#### 3. **Virtual Environment Issues**
```bash
# If venv module not found
python -m pip install virtualenv

# Create virtual environment
python -m virtualenv venv
```

#### 4. **Port Already in Use**
```bash
# If port 8000 is busy, change port in main.py
# Look for: uvicorn.run(app, host="0.0.0.0", port=8000)
# Change port to 8001 or any available port
```

#### 5. **Database Connection Issues**
```bash
# Delete existing database and reinitialize
rm ehospital.db
python init_db.py
```

## 📁 Project Structure

```
E-Hospital-Platform/
├── backend/                 # Backend API code
│   ├── core/               # Core configuration
│   ├── database/           # Database models
│   ├── routers/            # API endpoints
│   └── schemas/            # Data validation
├── frontend/               # Frontend static files
│   ├── static/            # CSS, JS, images
│   └── index.html         # Main HTML file
├── main.py                # Application entry point
├── init_db.py             # Database initialization
├── requirements.txt       # Python dependencies
└── README.md             # Project documentation
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the project root:
```env
# Database
DATABASE_URL=sqlite:///./ehospital.db

# Security
SECRET_KEY=your-secret-key-here

# AI Configuration (Optional)
AZURE_AI_TOKEN=your-github-token-here
AZURE_AI_ENDPOINT=https://models.github.ai/inference
AZURE_AI_MODEL=openai/gpt-4o
```

## 🚀 Development Mode

### Enable Debug Mode
```python
# In main.py, change:
DEBUG = True
```

### Hot Reload
```bash
# Install development dependencies
pip install uvicorn[standard]

# Run with hot reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## 📱 Mobile Testing

### Test on Mobile Devices
1. Find your computer's IP address
2. Access from mobile: `http://YOUR_IP:8000`
3. Example: `http://192.168.1.100:8000`

## 🔒 Security Notes

- Change default passwords in production
- Use environment variables for sensitive data
- Enable HTTPS in production
- Regular security updates

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review the README.md file
3. Check the logs in the terminal
4. Ensure all dependencies are installed

## 🎯 Quick Start Commands

```bash
# Complete setup in one go
git clone https://github.com/7tommy/E-Hospital-Platform.git
cd E-Hospital-Platform
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python init_db.py
python main.py
```

## ✅ Verification Checklist

- [ ] Python 3.8+ installed
- [ ] Git installed
- [ ] Repository cloned
- [ ] Virtual environment created and activated
- [ ] Dependencies installed
- [ ] Database initialized
- [ ] Application running on http://localhost:8000
- [ ] Can login with sample credentials
- [ ] All features working (doctors, appointments, AI chat)

---

**🎉 Congratulations! Your E-Hospital platform is now running locally!**
