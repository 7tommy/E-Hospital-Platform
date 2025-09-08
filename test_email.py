#!/usr/bin/env python3
"""
Email Configuration Test Script for E-Hospital
This script tests the SMTP configuration before using it in the main application.
"""

import smtplib
import os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def test_email_configuration():
    """Test the email configuration"""
    
    # Get SMTP settings from environment
    smtp_server = os.getenv('SMTP_SERVER', 'smtp.gmail.com')
    smtp_port = int(os.getenv('SMTP_PORT', '587'))
    smtp_username = os.getenv('SMTP_USERNAME', '')
    smtp_password = os.getenv('SMTP_PASSWORD', '')
    
    print("🔧 Testing Email Configuration")
    print("=" * 40)
    print(f"SMTP Server: {smtp_server}")
    print(f"SMTP Port: {smtp_port}")
    print(f"Username: {smtp_username}")
    print(f"Password: {'*' * len(smtp_password) if smtp_password else 'Not set'}")
    print()
    
    # Check if credentials are set
    if not smtp_username or not smtp_password:
        print("❌ Error: SMTP_USERNAME or SMTP_PASSWORD not set in .env file")
        print("\n📝 Please add the following to your .env file:")
        print("SMTP_USERNAME=your-email@gmail.com")
        print("SMTP_PASSWORD=your-app-password")
        return False
    
    try:
        # Create test message
        msg = MIMEMultipart()
        msg['From'] = smtp_username
        msg['To'] = smtp_username  # Send to yourself for testing
        msg['Subject'] = "E-Hospital Email Configuration Test"
        
        body = """
        <html>
        <body>
            <h2>🎉 Email Configuration Successful!</h2>
            <p>Your E-Hospital password recovery email system is now properly configured.</p>
            <p>This test email confirms that:</p>
            <ul>
                <li>SMTP server connection is working</li>
                <li>Authentication is successful</li>
                <li>Email sending is functional</li>
            </ul>
            <p><strong>E-Hospital Team</strong></p>
        </body>
        </html>
        """
        
        msg.attach(MIMEText(body, 'html'))
        
        # Connect to SMTP server
        print("🔌 Connecting to SMTP server...")
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        
        # Login
        print("🔐 Authenticating...")
        server.login(smtp_username, smtp_password)
        
        # Send email
        print("📧 Sending test email...")
        server.send_message(msg)
        server.quit()
        
        print("✅ Email configuration test successful!")
        print(f"📬 Test email sent to: {smtp_username}")
        print("\n🎯 Your password recovery system is ready to use!")
        
        return True
        
    except smtplib.SMTPAuthenticationError:
        print("❌ Authentication failed!")
        print("\n🔧 Common solutions:")
        print("1. Check your email and password")
        print("2. For Gmail: Use an App Password instead of your regular password")
        print("3. Enable 2-Factor Authentication and generate an App Password")
        print("4. For Outlook: Enable App Passwords in account settings")
        return False
        
    except smtplib.SMTPConnectError:
        print("❌ Connection failed!")
        print(f"\n🔧 Check your SMTP settings:")
        print(f"Server: {smtp_server}")
        print(f"Port: {smtp_port}")
        print("\nCommon SMTP settings:")
        print("Gmail: smtp.gmail.com:587")
        print("Outlook: smtp-mail.outlook.com:587")
        print("Yahoo: smtp.mail.yahoo.com:587")
        return False
        
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        print("\n🔧 Please check your configuration and try again.")
        return False

def show_setup_instructions():
    """Show setup instructions"""
    print("\n📋 Quick Setup Instructions:")
    print("=" * 40)
    print("1. Create a .env file in your project root")
    print("2. Add your email configuration:")
    print()
    print("# Gmail Example:")
    print("SMTP_SERVER=smtp.gmail.com")
    print("SMTP_PORT=587")
    print("SMTP_USERNAME=your-email@gmail.com")
    print("SMTP_PASSWORD=your-16-character-app-password")
    print()
    print("3. Run this script again to test")
    print()
    print("📖 For detailed instructions, see: EMAIL_SETUP_GUIDE.md")

if __name__ == "__main__":
    print("🏥 E-Hospital Email Configuration Test")
    print("=" * 50)
    
    # Check if .env file exists
    if not os.path.exists('.env'):
        print("❌ .env file not found!")
        show_setup_instructions()
    else:
        success = test_email_configuration()
        if not success:
            show_setup_instructions()


