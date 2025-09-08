#!/bin/bash

# Quick Upload Script using rsync
# Excludes heavy directories and uploads only essential files

set -e

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${BLUE}🚀 Quick E-Hospital Upload${NC}"

# Configuration
VPS_USER="user"
VPS_IP="your-vps-ip"
VPS_PATH="/home/$VPS_USER/ehospital"

# Check if VPS details are provided
if [ "$VPS_USER" = "user" ] || [ "$VPS_IP" = "your-vps-ip" ]; then
    echo -e "${YELLOW}⚠️  Please update VPS_USER and VPS_IP variables${NC}"
    read -p "Enter VPS username: " VPS_USER
    read -p "Enter VPS IP address: " VPS_IP
fi

echo -e "${GREEN}✅ Uploading to $VPS_USER@$VPS_IP${NC}"

# Create remote directory
ssh $VPS_USER@$VPS_IP "mkdir -p $VPS_PATH"

# Upload using rsync with exclusions
echo -e "${BLUE}📤 Uploading essential files...${NC}"
rsync -avz --progress \
    --exclude='node_modules/' \
    --exclude='__pycache__/' \
    --exclude='*.pyc' \
    --exclude='.git/' \
    --exclude='.env' \
    --exclude='venv/' \
    --exclude='env/' \
    --exclude='frontend-react/build/' \
    --exclude='*.db' \
    --exclude='logs/' \
    --exclude='.DS_Store' \
    --exclude='Thumbs.db' \
    --exclude='*.log' \
    --exclude='uploads/' \
    ./ $VPS_USER@$VPS_IP:$VPS_PATH/

echo -e "${GREEN}✅ Upload completed!${NC}"
echo ""
echo -e "${BLUE}📋 Next steps on your VPS:${NC}"
echo "1. SSH into your VPS:"
echo "   ssh $VPS_USER@$VPS_IP"
echo ""
echo "2. Setup and deploy:"
echo "   cd $VPS_PATH"
echo "   chmod +x deploy.sh"
echo "   ./deploy.sh"
echo ""
echo -e "${GREEN}🎉 Much faster upload!${NC}"

