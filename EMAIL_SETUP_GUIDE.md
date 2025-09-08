# Email Configuration Guide for E-Hospital Password Recovery

## Option 1: Gmail Setup (Recommended)

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account settings
2. Navigate to Security
3. Enable 2-Step Verification

### Step 2: Generate App Password
1. Go to Google Account settings
2. Navigate to Security > 2-Step Verification
3. Click on "App passwords"
4. Select "Mail" and "Other (Custom name)"
5. Enter "E-Hospital" as the name
6. Copy the generated 16-character password

### Step 3: Update Environment Variables
Add these to your `.env` file:

```env
# Email Configuration (Gmail)
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-16-character-app-password
```

## Option 2: Outlook/Hotmail Setup

### Step 1: Enable App Passwords
1. Go to Microsoft Account settings
2. Navigate to Security
3. Enable 2-Step Verification
4. Generate an app password

### Step 2: Update Environment Variables
```env
# Email Configuration (Outlook)
SMTP_SERVER=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USERNAME=your-email@outlook.com
SMTP_PASSWORD=your-app-password
```

## Option 3: Custom SMTP Server

### For any other SMTP provider:
```env
# Email Configuration (Custom)
SMTP_SERVER=your-smtp-server.com
SMTP_PORT=587
SMTP_USERNAME=your-email@domain.com
SMTP_PASSWORD=your-password
```

## Option 4: Development/Testing (No Email)

If you want to test without sending real emails, you can use a mock email service:

```env
# Mock Email for Development
SMTP_SERVER=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USERNAME=your-mailtrap-username
SMTP_PASSWORD=your-mailtrap-password
```

## Testing the Configuration

After setting up, test the email functionality:

1. Visit: http://31.97.113.59/login
2. Click "Forgot Password?"
3. Enter an email address
4. Check if the email is sent successfully

## Troubleshooting

### Common Issues:
1. **Authentication Failed**: Check your app password
2. **Connection Refused**: Verify SMTP server and port
3. **SSL/TLS Issues**: Ensure port 587 is used for TLS

### Security Notes:
- Never commit your `.env` file to version control
- Use app passwords instead of your main password
- Regularly rotate your app passwords
- Consider using environment variables in production

## Production Recommendations

For production deployment:
1. Use a dedicated email service (SendGrid, Mailgun, etc.)
2. Set up proper SPF, DKIM, and DMARC records
3. Monitor email delivery rates
4. Implement rate limiting for password reset requests


