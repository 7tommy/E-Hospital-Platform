# E-Hospital VPS Deployment

## 🚀 Quick Start

Your E-Hospital application is ready for VPS deployment! This guide will help you deploy your application to a production server.

## 📋 Prerequisites

- **VPS Server**: Ubuntu 20.04+ with minimum 2GB RAM
- **Domain Name**: Pointing to your VPS IP address
- **SSH Access**: To your VPS server
- **Git Repository**: Your code committed to a Git repository

## 🛠️ Deployment Options

### Option 1: Automated Deployment (Recommended)

1. **Upload deployment files to your VPS:**
   ```bash
   # On your local machine
   scp deploy.sh user@your-vps-ip:/home/user/
   scp -r . user@your-vps-ip:/home/user/ehospital-source/
   ```

2. **SSH into your VPS and run the deployment script:**
   ```bash
   ssh user@your-vps-ip
   cd /home/user
   chmod +x deploy.sh
   ./deploy.sh
   ```

3. **Follow the interactive prompts** to configure your domain and SSL certificate.

### Option 2: Manual Deployment

Follow the detailed steps in `deployment-guide.md` for manual deployment.

## 📁 Deployment Files

- **`deploy.sh`**: Automated deployment script
- **`deployment-guide.md`**: Detailed manual deployment guide
- **`DEPLOYMENT_CHECKLIST.md`**: Pre and post-deployment checklist
- **`main_production.py`**: Production-ready FastAPI application
- **`env.example`**: Environment variables template

## ⚙️ Configuration

### Environment Variables

Copy `env.example` to `.env` and configure:

```env
# Database
DATABASE_URL=sqlite:///./ehospital.db

# Security
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS
CORS_ORIGINS=["https://yourdomain.com", "http://localhost:3000"]

# AI Service
AZURE_AI_TOKEN=your-azure-ai-token

# Server
HOST=0.0.0.0
PORT=8000
DEBUG=False
```

### Domain Configuration

1. **Update DNS**: Point your domain to your VPS IP address
2. **Update deploy.sh**: Change `DOMAIN="yourdomain.com"` to your actual domain
3. **Update .env**: Set `CORS_ORIGINS` to include your domain

## 🔧 Post-Deployment

### Health Checks

```bash
# Check backend
curl http://localhost/api/doctors/

# Check frontend
curl http://localhost/

# Check SSL (after certificate installation)
curl https://yourdomain.com/
```

### Monitoring

```bash
# Application logs
sudo journalctl -u ehospital-backend -f

# Nginx logs
sudo tail -f /var/log/nginx/error.log

# System resources
htop
df -h
```

### Maintenance

```bash
# Update application
cd /var/www/ehospital
git pull origin main
source venv/bin/activate
pip install -r requirements.txt
cd frontend-react && npm install && npm run build
sudo systemctl restart ehospital-backend

# Backup database
sudo /var/www/ehospital/backup.sh
```

## 🛡️ Security Features

- **SSL/TLS**: Automatic Let's Encrypt certificate
- **Firewall**: UFW configured for SSH, HTTP, and HTTPS
- **Security Headers**: XSS protection, content security policy
- **File Permissions**: Secure file and directory permissions
- **Environment Variables**: Sensitive data protected

## 📊 Performance Features

- **Static Asset Caching**: 1-year cache for static files
- **Gzip Compression**: Enabled for better performance
- **Database Optimization**: SQLite for small scale, PostgreSQL for large scale
- **Process Management**: Systemd service with auto-restart

## 🔄 Backup & Recovery

### Automatic Backups

- **Daily backups** at 2 AM
- **7-day retention** policy
- **Database and uploads** backed up
- **Compressed archives** for storage efficiency

### Manual Backup

```bash
sudo /var/www/ehospital/backup.sh
```

### Restore from Backup

```bash
# Restore database
sudo cp /var/backups/ehospital/ehospital_YYYYMMDD_HHMMSS.db /var/www/ehospital/ehospital.db

# Restore uploads
sudo tar -xzf /var/backups/ehospital/uploads_YYYYMMDD_HHMMSS.tar.gz -C /
```

## 🚨 Troubleshooting

### Common Issues

1. **502 Bad Gateway**
   ```bash
   sudo systemctl status ehospital-backend
   sudo journalctl -u ehospital-backend -f
   ```

2. **404 Not Found**
   ```bash
   sudo nginx -t
   sudo systemctl status nginx
   ```

3. **Permission Denied**
   ```bash
   sudo chown -R www-data:www-data /var/www/ehospital
   sudo chmod -R 755 /var/www/ehospital
   ```

4. **SSL Certificate Issues**
   ```bash
   sudo certbot certificates
   sudo certbot renew
   ```

### Emergency Procedures

1. **Service Restart**
   ```bash
   sudo systemctl restart ehospital-backend
   sudo systemctl restart nginx
   ```

2. **Database Recovery**
   ```bash
   sudo cp /var/backups/ehospital/ehospital_latest.db /var/www/ehospital/ehospital.db
   sudo chown www-data:www-data /var/www/ehospital/ehospital.db
   ```

3. **Complete Reset**
   ```bash
   sudo systemctl stop ehospital-backend
   cd /var/www/ehospital
   python init_db.py
   sudo systemctl start ehospital-backend
   ```

## 📞 Support

### Log Locations

- **Application**: `sudo journalctl -u ehospital-backend -f`
- **Nginx Access**: `/var/log/nginx/access.log`
- **Nginx Error**: `/var/log/nginx/error.log`
- **System**: `/var/log/syslog`

### Monitoring Commands

```bash
# Check service status
sudo systemctl status ehospital-backend

# Check disk usage
df -h

# Check memory usage
free -h

# Check CPU usage
htop

# Check network connections
netstat -tlnp
```

## 🎯 Success Metrics

Your deployment is successful when:

- ✅ Application accessible via HTTPS
- ✅ All features working correctly
- ✅ Performance acceptable (< 3s load time)
- ✅ Security measures in place
- ✅ Monitoring and backups configured
- ✅ SSL certificate valid and auto-renewing

## 🚀 Go Live Checklist

Before going live:

- [ ] Domain DNS propagated
- [ ] SSL certificate installed
- [ ] Environment variables configured
- [ ] Database initialized with sample data
- [ ] File uploads working
- [ ] Email notifications working (if configured)
- [ ] Backup system tested
- [ ] Monitoring alerts configured
- [ ] Performance tested under load
- [ ] Security scan completed

## 🎉 Congratulations!

Your E-Hospital application is now ready for production! 

**Live URL**: https://yourdomain.com

**Admin Access**: Use the credentials created during database initialization

**Support**: Check logs and monitoring for any issues

---

*For additional support or questions, refer to the troubleshooting section or check the application logs.*

