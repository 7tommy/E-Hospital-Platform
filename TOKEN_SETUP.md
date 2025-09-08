# 🔑 GitHub Token Setup Guide

## Your GitHub Token
```
[YOUR_TOKEN_HERE]
```

## 🚀 How to Use Your Token

### Method 1: Environment Variable (Recommended)

1. **Create a `.env` file** in the project root:
```bash
# Create .env file
touch .env
```

2. **Add your token to the `.env` file**:
```env
AZURE_AI_TOKEN=[YOUR_TOKEN_HERE]
```

3. **The application will automatically use this token**

### Method 2: Direct Configuration

If you want to use the token directly in the code (for local development only):

1. **Update `backend/core/config.py`**:
```python
AZURE_AI_TOKEN: str = "[YOUR_TOKEN_HERE]"
```

2. **Update `backend/routers/chat.py`**:
```python
os.environ["GITHUB_TOKEN"] = "[YOUR_TOKEN_HERE]"
```

3. **Update `test/server.py`**:
```python
token = "[YOUR_TOKEN_HERE]"
```

## 🔒 Security Notes

- **Never commit the actual token to GitHub**
- **Use environment variables for production**
- **Keep your token private and secure**
- **Regenerate the token if it's compromised**

## 🧪 Testing the AI Chat

1. **Start the application**:
```bash
python main.py
```

2. **Open the chat feature** in the web interface
3. **Test with a medical question** like:
   - "What are the symptoms of a heart attack?"
   - "How do I treat a fever?"
   - "What should I do for a sprained ankle?"

## 🚨 Troubleshooting

### If AI Chat Doesn't Work:
1. **Check if the token is set correctly**
2. **Verify the token has the right permissions**
3. **Check the console for error messages**
4. **Ensure you're connected to the internet**

### Token Permissions Required:
- `repo` (for GitHub repositories)
- `read:user` (for user information)

## 📝 Quick Setup Commands

```bash
# Create .env file with your token
echo "AZURE_AI_TOKEN=[YOUR_TOKEN_HERE]" > .env

# Start the application
python main.py
```

## 🎯 What This Token Enables

- ✅ AI-powered medical chat
- ✅ Symptom analysis
- ✅ First aid recommendations
- ✅ Medical information queries
- ✅ 24/7 medical assistance

Your E-Hospital platform will now have full AI capabilities!