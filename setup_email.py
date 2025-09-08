#!/usr/bin/env python3
"""
Interactive Email Setup Script for E-Hospital
This script helps you configure email settings interactively.
"""

import os
import getpass

def create_env_file():
    """Create or update .env file with email configuration"""
    
    print("🏥 E-Hospital Email Configuration Setup")
    print("=" * 50)
    print()
    
    # Check if .env exists
    env_exists = os.path.exists('.env')
    if env_exists:
        print("📁 Found existing .env file")
        response = input("Do you want to update the email configuration? (y/n): ").lower()
        if response != 'y':
            print("Setup cancelled.")
            return
    
    print("\n📧 Email Provider Selection:")
    print("1. Gmail (Recommended)")
    print("2. Outlook/Hotmail")
    print("3. Yahoo")
    print("4. Custom SMTP Server")
    
    choice = input("\nSelect your email provider (1-4): ").strip()
    
    # Default settings
    smtp_server = "smtp.gmail.com"
    smtp_port = "587"
    
    if choice == "1":
        smtp_server = "smtp.gmail.com"
        smtp_port = "587"
        print("\n📋 Gmail Setup Instructions:")
        print("1. Enable 2-Factor Authentication in your Google Account")
        print("2. Generate an App Password:")
        print("   - Go to Google Account > Security > 2-Step Verification")
        print("   - Click 'App passwords'")
        print("   - Select 'Mail' and 'Other (Custom name)'")
        print("   - Enter 'E-Hospital' as the name")
        print("   - Copy the 16-character password")
        print()
    elif choice == "2":
        smtp_server = "smtp-mail.outlook.com"
        smtp_port = "587"
        print("\n📋 Outlook Setup Instructions:")
        print("1. Enable 2-Factor Authentication in your Microsoft Account")
        print("2. Generate an App Password")
        print()
    elif choice == "3":
        smtp_server = "smtp.mail.yahoo.com"
        smtp_port = "587"
        print("\n📋 Yahoo Setup Instructions:")
        print("1. Enable 2-Factor Authentication in your Yahoo Account")
        print("2. Generate an App Password")
        print()
    elif choice == "4":
        smtp_server = input("Enter SMTP server (e.g., smtp.yourdomain.com): ").strip()
        smtp_port = input("Enter SMTP port (usually 587): ").strip() or "587"
        print("\n📋 Custom SMTP Setup:")
        print("Make sure your SMTP server supports TLS/SSL")
        print()
    else:
        print("Invalid choice. Using Gmail defaults.")
    
    # Get email credentials
    print("📧 Email Configuration:")
    email = input("Enter your email address: ").strip()
    password = getpass.getpass("Enter your password/app password: ").strip()
    
    if not email or not password:
        print("❌ Email and password are required!")
        return
    
    # Read existing .env content if it exists
    env_content = ""
    if env_exists:
        with open('.env', 'r') as f:
            env_content = f.read()
    
    # Update or add email configuration
    lines = env_content.split('\n') if env_content else []
    new_lines = []
    
    # Email configuration keys
    email_keys = ['SMTP_SERVER', 'SMTP_PORT', 'SMTP_USERNAME', 'SMTP_PASSWORD']
    email_values = [smtp_server, smtp_port, email, password]
    
    # Process existing lines
    email_updated = {key: False for key in email_keys}
    
    for line in lines:
        if line.strip() and not line.startswith('#'):
            key = line.split('=')[0].strip()
            if key in email_keys:
                # Update existing email setting
                index = email_keys.index(key)
                new_lines.append(f"{key}={email_values[index]}")
                email_updated[key] = True
            else:
                # Keep other settings
                new_lines.append(line)
        else:
            # Keep comments and empty lines
            new_lines.append(line)
    
    # Add missing email settings
    for i, key in enumerate(email_keys):
        if not email_updated[key]:
            new_lines.append(f"{key}={email_values[i]}")
    
    # Write .env file
    with open('.env', 'w') as f:
        f.write('\n'.join(new_lines))
    
    print("\n✅ Email configuration saved to .env file!")
    print(f"📧 Email: {email}")
    print(f"🔗 SMTP Server: {smtp_server}:{smtp_port}")
    
    # Test the configuration
    print("\n🧪 Testing email configuration...")
    test_result = test_email_configuration()
    
    if test_result:
        print("\n🎉 Email configuration successful!")
        print("Your password recovery system is now ready to use.")
    else:
        print("\n❌ Email configuration failed.")
        print("Please check your settings and try again.")

def test_email_configuration():
    """Test the email configuration"""
    try:
        import smtplib
        from email.mime.text import MIMEText
        from email.mime.multipart import MIMEMultipart
        from dotenv import load_dotenv
        
        # Load environment variables
        load_dotenv()
        
        # Get SMTP settings
        smtp_server = os.getenv('SMTP_SERVER', '')
        smtp_port = int(os.getenv('SMTP_PORT', '587'))
        smtp_username = os.getenv('SMTP_USERNAME', '')
        smtp_password = os.getenv('SMTP_PASSWORD', '')
        
        if not all([smtp_server, smtp_username, smtp_password]):
            print("❌ Email configuration incomplete!")
            return False
        
        # Create test message
        msg = MIMEMultipart()
        msg['From'] = smtp_username
        msg['To'] = smtp_username
        msg['Subject'] = "E-Hospital Email Test"
        
        body = "<h2>✅ Email Configuration Successful!</h2><p>Your E-Hospital password recovery system is working.</p>"
        msg.attach(MIMEText(body, 'html'))
        
        # Test connection
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(smtp_username, smtp_password)
        server.send_message(msg)
        server.quit()
        
        print("✅ Test email sent successfully!")
        return True
        
    except Exception as e:
        print(f"❌ Test failed: {str(e)}")
        return False

if __name__ == "__main__":
    create_env_file()


