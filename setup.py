#!/usr/bin/env python3
"""
Setup script for E-Hospital Platform
"""

import os
import sys
import subprocess
import shutil
from pathlib import Path

def print_banner():
    """Print the E-Hospital banner"""
    print("=" * 60)
    print("🏥 E-Hospital Platform Setup")
    print("Intelligent Electronic Healthcare Automation Platform")
    print("=" * 60)
    print("Developed by: Edward Abass Tholley & Haja Marie Conteh")
    print("Supervisor: Jonathan Thomas")
    print("Institution: IPAM-USL")
    print("=" * 60)

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Error: Python 3.8 or higher is required")
        print(f"Current version: {sys.version}")
        sys.exit(1)
    print(f"✅ Python version: {sys.version.split()[0]}")

def check_dependencies():
    """Check if required system dependencies are installed"""
    print("\n🔍 Checking system dependencies...")
    
    # Check for Redis (optional)
    if shutil.which("redis-server"):
        print("✅ Redis is installed")
    else:
        print("⚠️  Redis is not installed (optional for caching)")
    
    print("✅ Using SQLite database (no additional installation required)")
    return True

def install_python_dependencies():
    """Install Python dependencies"""
    print("\n📦 Installing Python dependencies...")
    
    try:
        subprocess.run([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"], 
                      check=True, capture_output=True, text=True)
        print("✅ Python dependencies installed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Error installing dependencies: {e}")
        print(f"Error output: {e.stderr}")
        return False

def setup_environment():
    """Setup environment variables"""
    print("\n⚙️  Setting up environment...")
    
    env_file = Path(".env")
    env_example = Path("env.example")
    
    if env_file.exists():
        print("✅ .env file already exists")
        return True
    
    if not env_example.exists():
        print("❌ env.example file not found")
        return False
    
    # Copy env.example to .env
    shutil.copy(env_example, env_file)
    print("✅ Created .env file from env.example")
    print("⚠️  Please edit .env file with your configuration values")
    
    return True

def setup_database():
    """Setup database"""
    print("\n🗄️  Setting up database...")
    
    try:
        # Run database initialization
        subprocess.run([sys.executable, "init_db.py"], check=True)
        print("✅ Database setup completed")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Error setting up database: {e}")
        return False

def create_directories():
    """Create necessary directories"""
    print("\n📁 Creating directories...")
    
    directories = [
        "uploads",
        "logs",
        "chroma_db"
    ]
    
    for directory in directories:
        Path(directory).mkdir(exist_ok=True)
        print(f"✅ Created directory: {directory}")

def run_tests():
    """Run basic tests"""
    print("\n🧪 Running basic tests...")
    
    try:
        # Test database connection
        from backend.database.database import engine
        with engine.connect() as conn:
            conn.execute("SELECT 1")
        print("✅ Database connection test passed")
        
        # Test AI components
        from ai_components.ai_diagnosis import ai_diagnosis_engine
        print("✅ AI components loaded successfully")
        
        print("✅ All basic tests passed")
        return True
    except Exception as e:
        print(f"❌ Test failed: {e}")
        return False

def print_next_steps():
    """Print next steps for the user"""
    print("\n" + "=" * 60)
    print("🎉 Setup completed successfully!")
    print("=" * 60)
    print("\n📋 Next steps:")
    print("1. Edit .env file with your configuration:")
    print("   - Database connection details")
    print("   - OpenAI API key")
    print("   - Secret key")
    print("   - Email settings")
    print("\n2. Start the application:")
    print("   python main.py")
    print("\n3. Access the application:")
    print("   - Web interface: http://localhost:8000")
    print("   - API documentation: http://localhost:8000/docs")
    print("\n4. Sample login credentials:")
    print("   - Patient: john.doe@example.com / patient123")
    print("   - Doctor: dr.cardiologist@ehospital.com / doctor123")
    print("   - Admin: admin@ehospital.com / admin123")
    print("\n📚 Documentation:")
    print("   - API docs: docs/API_DOCUMENTATION.md")
    print("   - README: README.md")
    print("\n🆘 Support:")
    print("   - GitHub Issues: https://github.com/ehospital/platform/issues")
    print("   - Email: support@ehospital.com")
    print("=" * 60)

def main():
    """Main setup function"""
    print_banner()
    
    # Check Python version
    check_python_version()
    
    # Check system dependencies
    if not check_dependencies():
        print("\n❌ Please install required system dependencies and try again")
        sys.exit(1)
    
    # Install Python dependencies
    if not install_python_dependencies():
        print("\n❌ Failed to install Python dependencies")
        sys.exit(1)
    
    # Setup environment
    if not setup_environment():
        print("\n❌ Failed to setup environment")
        sys.exit(1)
    
    # Create directories
    create_directories()
    
    # Setup database
    if not setup_database():
        print("\n❌ Failed to setup database")
        print("Please check your database configuration in .env file")
        sys.exit(1)
    
    # Run tests
    if not run_tests():
        print("\n⚠️  Some tests failed, but setup can continue")
    
    # Print next steps
    print_next_steps()

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n❌ Setup cancelled by user")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")
        sys.exit(1) 