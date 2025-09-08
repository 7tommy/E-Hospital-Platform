# E-Hospital VPS Deployment Guide

## Prerequisites

### Server Requirements
- **OS**: Ubuntu 20.04+ or CentOS 8+
- **RAM**: Minimum 2GB (4GB recommended)
- **Storage**: Minimum 20GB
- **Python**: 3.8+
- **Node.js**: 16+
- **Nginx**: Latest stable version
- **PostgreSQL/MySQL**: For production database (optional, SQLite works for small scale)

### Domain Setup
- Domain name pointing to your VPS IP
- SSL certificate (Let's Encrypt recommended)

## Step 1: Server Preparation

### Update System
```bash
sudo apt update && sudo apt upgrade -y
```

### Install Required Packages
```bash
# Install Python, Node.js, Nginx, and other dependencies
sudo apt install -y python3 python3-pip python3-venv nodejs npm nginx git curl

# Install additional system dependencies
sudo apt install -y build-essential libpq-dev python3-dev
```

### Install Node.js (if not available in package manager)
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## Step 2: Application Setup

### Clone Repository
```bash
cd /var/www
sudo git clone <your-repository-url> ehospital
sudo chown -R $USER:$USER ehospital
cd ehospital
```

### Backend Setup

#### Create Virtual Environment
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

#### Environment Configuration
```bash
cp env.example .env
nano .env
```

**Configure these variables:**
```env
# Database
DATABASE_URL=sqlite:///./ehospital.db

# Security
SECRET_KEY=your-super-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS
CORS_ORIGINS=["https://yourdomain.com", "http://localhost:3000"]

# AI Service
AZURE_AI_TOKEN=your-azure-ai-token

# File Upload
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880
```

#### Database Setup
```bash
python init_db.py
```

#### Test Backend
```bash
python main.py
```

### Frontend Setup

#### Install Dependencies
```bash
cd frontend-react
npm install
```

#### Build for Production
```bash
npm run build
```

#### Test Frontend
```bash
npm start
```

## Step 3: Nginx Configuration

### Create Nginx Configuration
```bash
sudo nano /etc/nginx/sites-available/ehospital
```

**Add this configuration:**
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Frontend (React build)
    location / {
        root /var/www/ehospital/frontend-react/build;
        try_files $uri $uri/ /index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }

    # Backend API
    location /api/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Uploads
    location /uploads/ {
        alias /var/www/ehospital/uploads/;
        expires 1y;
        add_header Cache-Control "public";
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
}
```

### Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/ehospital /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## Step 4: Systemd Service Setup

### Create Backend Service
```bash
sudo nano /etc/systemd/system/ehospital-backend.service
```

**Add this configuration:**
```ini
[Unit]
Description=E-Hospital Backend
After=network.target

[Service]
Type=simple
User=www-data
Group=www-data
WorkingDirectory=/var/www/ehospital
Environment=PATH=/var/www/ehospital/venv/bin
ExecStart=/var/www/ehospital/venv/bin/python main.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

### Enable and Start Service
```bash
sudo systemctl daemon-reload
sudo systemctl enable ehospital-backend
sudo systemctl start ehospital-backend
sudo systemctl status ehospital-backend
```

## Step 5: SSL Certificate (Let's Encrypt)

### Install Certbot
```bash
sudo apt install certbot python3-certbot-nginx
```

### Get SSL Certificate
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Auto-renewal
```bash
sudo crontab -e
# Add this line:
0 12 * * * /usr/bin/certbot renew --quiet
```

## Step 6: Firewall Configuration

### Configure UFW
```bash
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

## Step 7: File Permissions

### Set Proper Permissions
```bash
sudo chown -R www-data:www-data /var/www/ehospital
sudo chmod -R 755 /var/www/ehospital
sudo chmod -R 777 /var/www/ehospital/uploads
```

## Step 8: Monitoring and Logs

### View Logs
```bash
# Backend logs
sudo journalctl -u ehospital-backend -f

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Health Check
```bash
curl -I https://yourdomain.com
curl -I https://yourdomain.com/api/doctors/
```

## Step 9: Database Backup (Optional)

### Create Backup Script
```bash
nano /var/www/ehospital/backup.sh
```

**Add this content:**
```bash
#!/bin/bash
BACKUP_DIR="/var/backups/ehospital"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR

# Backup database
cp /var/www/ehospital/ehospital.db $BACKUP_DIR/ehospital_$DATE.db

# Backup uploads
tar -czf $BACKUP_DIR/uploads_$DATE.tar.gz /var/www/ehospital/uploads/

# Keep only last 7 days of backups
find $BACKUP_DIR -name "*.db" -mtime +7 -delete
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
```

### Make Executable and Schedule
```bash
chmod +x /var/www/ehospital/backup.sh
crontab -e
# Add this line for daily backup at 2 AM:
0 2 * * * /var/www/ehospital/backup.sh
```

## Troubleshooting

### Common Issues

1. **Port 8000 not accessible**
   - Check if backend service is running: `sudo systemctl status ehospital-backend`
   - Check firewall: `sudo ufw status`

2. **Nginx 502 Bad Gateway**
   - Check backend logs: `sudo journalctl -u ehospital-backend -f`
   - Verify backend is running on port 8000: `netstat -tlnp | grep 8000`

3. **File upload issues**
   - Check upload directory permissions: `ls -la /var/www/ehospital/uploads/`
   - Verify nginx configuration for uploads

4. **Database issues**
   - Check database file permissions: `ls -la /var/www/ehospital/ehospital.db`
   - Reinitialize database if needed: `python init_db.py`

### Performance Optimization

1. **Enable Gzip compression in Nginx**
2. **Configure caching headers**
3. **Use CDN for static assets**
4. **Implement database connection pooling**
5. **Add monitoring with tools like htop, iotop**

## Security Checklist

- [ ] Firewall configured
- [ ] SSL certificate installed
- [ ] Strong secret key set
- [ ] File permissions secured
- [ ] Regular backups scheduled
- [ ] System updates automated
- [ ] Security headers configured
- [ ] Rate limiting implemented (optional)

## Maintenance

### Update Application
```bash
cd /var/www/ehospital
git pull origin main
source venv/bin/activate
pip install -r requirements.txt
cd frontend-react
npm install
npm run build
sudo systemctl restart ehospital-backend
sudo systemctl reload nginx
```

### Monitor Resources
```bash
# Check disk usage
df -h

# Check memory usage
free -h

# Check CPU usage
htop

# Check service status
sudo systemctl status ehospital-backend
sudo systemctl status nginx
```

Your E-Hospital application is now ready for production! 🚀

