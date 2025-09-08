# E-Hospital VPS Deployment Checklist

## Pre-Deployment Checklist

### Server Requirements ✅
- [ ] Ubuntu 20.04+ or CentOS 8+
- [ ] Minimum 2GB RAM (4GB recommended)
- [ ] Minimum 20GB storage
- [ ] Root/sudo access
- [ ] Domain name pointing to server IP

### Domain Setup ✅
- [ ] Domain DNS A record pointing to VPS IP
- [ ] Domain propagation completed (can take up to 48 hours)
- [ ] SSL certificate ready (Let's Encrypt recommended)

### Application Preparation ✅
- [ ] Code committed to Git repository
- [ ] All environment variables documented
- [ ] Database backup strategy planned
- [ ] SSL certificate email configured

## Deployment Steps

### 1. Server Access ✅
- [ ] SSH access to VPS
- [ ] Non-root user with sudo privileges
- [ ] Firewall configured for SSH

### 2. Repository Setup ✅
- [ ] Git installed on server
- [ ] Repository cloned to `/var/www/ehospital`
- [ ] Proper file permissions set

### 3. Backend Setup ✅
- [ ] Python 3.8+ installed
- [ ] Virtual environment created
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] Environment file configured (`.env`)
- [ ] Database initialized (`python init_db.py`)
- [ ] Production main file ready (`main_production.py`)

### 4. Frontend Setup ✅
- [ ] Node.js 16+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] Production build created (`npm run build`)
- [ ] Build files in `frontend-react/build/`

### 5. Web Server Configuration ✅
- [ ] Nginx installed and configured
- [ ] Site configuration in `/etc/nginx/sites-available/ehospital`
- [ ] Site enabled in `/etc/nginx/sites-enabled/`
- [ ] Nginx configuration tested (`nginx -t`)
- [ ] Nginx service restarted

### 6. Application Service ✅
- [ ] Systemd service file created (`/etc/systemd/system/ehospital-backend.service`)
- [ ] Service enabled and started
- [ ] Service status checked (`systemctl status ehospital-backend`)

### 7. File Permissions ✅
- [ ] Application directory owned by `www-data`
- [ ] Upload directories with write permissions
- [ ] Log directories created and accessible

### 8. SSL Certificate ✅
- [ ] Certbot installed
- [ ] SSL certificate obtained
- [ ] Auto-renewal configured
- [ ] HTTPS redirect configured

### 9. Firewall Configuration ✅
- [ ] SSH access allowed
- [ ] HTTP/HTTPS ports open
- [ ] Firewall enabled and active

### 10. Backup Configuration ✅
- [ ] Backup script created
- [ ] Backup directory configured
- [ ] Cron job for daily backups
- [ ] Backup retention policy set

## Post-Deployment Verification

### Health Checks ✅
- [ ] Backend API accessible (`curl http://localhost/api/doctors/`)
- [ ] Frontend accessible (`curl http://localhost/`)
- [ ] SSL certificate working (`curl https://yourdomain.com`)
- [ ] File uploads working
- [ ] Database operations working

### Security Verification ✅
- [ ] Firewall active and configured
- [ ] SSL certificate valid
- [ ] Security headers configured
- [ ] File permissions secure
- [ ] Environment variables secure

### Performance Verification ✅
- [ ] Application loads quickly
- [ ] Static assets cached
- [ ] Database queries optimized
- [ ] Memory usage acceptable
- [ ] CPU usage acceptable

### Monitoring Setup ✅
- [ ] Log monitoring configured
- [ ] Error tracking setup
- [ ] Performance monitoring
- [ ] Backup monitoring
- [ ] SSL certificate monitoring

## Maintenance Tasks

### Daily ✅
- [ ] Check application logs
- [ ] Monitor disk space
- [ ] Verify backups completed
- [ ] Check SSL certificate status

### Weekly ✅
- [ ] Review error logs
- [ ] Check performance metrics
- [ ] Update system packages
- [ ] Test backup restoration

### Monthly ✅
- [ ] Security updates
- [ ] Performance optimization
- [ ] Database maintenance
- [ ] SSL certificate renewal check

## Troubleshooting

### Common Issues ✅
- [ ] 502 Bad Gateway (check backend service)
- [ ] 404 Not Found (check Nginx configuration)
- [ ] Permission denied (check file permissions)
- [ ] SSL errors (check certificate validity)
- [ ] Database errors (check database file)

### Log Locations ✅
- [ ] Application logs: `sudo journalctl -u ehospital-backend -f`
- [ ] Nginx access logs: `/var/log/nginx/access.log`
- [ ] Nginx error logs: `/var/log/nginx/error.log`
- [ ] System logs: `/var/log/syslog`

### Emergency Procedures ✅
- [ ] Backup restoration process
- [ ] Service restart procedures
- [ ] Database recovery process
- [ ] SSL certificate renewal
- [ ] Emergency contact information

## Quick Commands

### Service Management
```bash
# Check service status
sudo systemctl status ehospital-backend

# Restart service
sudo systemctl restart ehospital-backend

# View logs
sudo journalctl -u ehospital-backend -f
```

### Nginx Management
```bash
# Test configuration
sudo nginx -t

# Reload configuration
sudo systemctl reload nginx

# View logs
sudo tail -f /var/log/nginx/error.log
```

### Backup Management
```bash
# Manual backup
sudo /var/www/ehospital/backup.sh

# Check backup directory
ls -la /var/backups/ehospital/
```

### SSL Certificate
```bash
# Check certificate status
sudo certbot certificates

# Renew certificate
sudo certbot renew

# Check renewal logs
sudo tail -f /var/log/letsencrypt/letsencrypt.log
```

## Success Criteria

Your deployment is successful when:
- [ ] Application accessible via HTTPS
- [ ] All features working correctly
- [ ] Performance acceptable
- [ ] Security measures in place
- [ ] Monitoring and backups configured
- [ ] Documentation complete

🎉 **Congratulations! Your E-Hospital application is now live!** 🎉

