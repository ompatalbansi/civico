# 🚀 Civico Setup & Installation Guide

**Complete step-by-step guide to setup Civico locally or in production**

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Production Deployment](#production-deployment)
4. [Environment Configuration](#environment-configuration)
5. [Database Setup](#database-setup)
6. [Troubleshooting](#troubleshooting)
7. [Verification Checklist](#verification-checklist)

---

## 🎯 Prerequisites

### System Requirements

**For Local Development**:
- Operating System: Windows, macOS, or Linux
- RAM: 4GB minimum (8GB recommended)
- Disk Space: 2GB minimum
- Internet Connection: Required for npm packages and MongoDB Atlas

### Required Software

#### Windows
```bash
# Check if installed
node --version
npm --version
git --version
```

If not installed:
1. Download [Node.js LTS](https://nodejs.org)
2. Download [Git](https://git-scm.com)
3. Download [MongoDB Community](https://www.mongodb.com/try/download/community) (optional - use Atlas)

#### macOS
```bash
# Using Homebrew
brew install node
brew install git
brew install mongodb-community
```

#### Linux (Ubuntu/Debian)
```bash
# Update package manager
sudo apt update

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Git
sudo apt install git

# Install MongoDB (optional)
sudo apt install mongodb
```

### Verify Installation
```bash
node -v          # Should show v18.0.0 or higher
npm -v           # Should show 9.0.0 or higher
git --version    # Should show git version 2.x
```

---

## 🏗️ Local Development Setup

### Step 1: Clone Repository

```bash
# Clone the main repository
git clone https://github.com/ompatalbansi/civico.git

# Navigate to project directory
cd civico

# List contents
ls
# Output: backend/  civico/  README.md
```

### Step 2: Setup Backend

```bash
# Navigate to backend directory
cd backend/civico_backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Or manually create .env file with following content:
```

**Create `.env` file**:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/civico

# API Configuration
API_KEY=dev_key_123456
FRONTEND_URL=http://localhost:5173

# JWT Secrets (Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
ACCESSTOKENSECRET=your_access_token_secret_here
REFRESHTOKENSECRET=your_refresh_token_secret_here

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
```

**Verify Backend Setup**:
```bash
# Check if node_modules installed
ls node_modules

# Check if .env created
cat .env
```

### Step 3: Start Backend

```bash
# From backend/civico_backend directory
npm run dev
```

**Expected Output**:
```
Server is running on port 5000
db connected
✓ Backend ready
```

### Step 4: Setup Frontend

**In a new terminal tab**:
```bash
# Navigate to frontend
cd civico

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

**Create `.env` file**:
```env
# Backend API
VITE_API=http://localhost:5000
VITE_API_KEY=dev_key_123456
VITE_EMAIL=support@civico.gov
```

**Verify Frontend Setup**:
```bash
# Check if node_modules installed
ls node_modules

# Check if .env created
cat .env
```

### Step 5: Start Frontend

```bash
# From civico directory
npm run dev
```

**Expected Output**:
```
VITE v7.3.1 building for development...
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 6: Access Application

Open browser and navigate to:
```
http://localhost:5173
```

**You should see**:
- Landing page with "Civico" branding
- Navigation bar with light/dark mode toggle
- Feature cards
- Complaint registration button

---

## 🐳 Using MongoDB

### Option A: Local MongoDB

#### Windows
```bash
# Start MongoDB service
mongod

# In another terminal, start MongoDB shell
mongo

# Create database
use civico
db.createCollection("complaints")
db.createCollection("users")

# Insert test admin user
db.users.insertOne({
  userName: "admin",
  password: "admin123"
})

# Verify
db.complaints.find()
db.users.find()
```

#### macOS
```bash
# Start MongoDB
brew services start mongodb-community

# Connect
mongosh

# Create database and collections
use civico
db.createCollection("complaints")
db.createCollection("users")
```

#### Linux
```bash
# Start MongoDB service
sudo systemctl start mongodb

# Connect
mongo

# Create database
use civico
```

### Option B: MongoDB Atlas (Cloud)

1. **Create Account**:
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Click "Register"
   - Create account with email

2. **Create Cluster**:
   - Click "Create" on main dashboard
   - Choose free tier (M0)
   - Select region closest to you
   - Click "Create Cluster"
   - Wait 5-10 minutes for creation

3. **Create Database User**:
   - Click "Database Access" in left sidebar
   - Click "Add New Database User"
   - Username: `civico_user`
   - Password: Generate strong password
   - Click "Add User"

4. **Get Connection String**:
   - Click "Databases" in left sidebar
   - Click "Connect" on your cluster
   - Select "Connect your application"
   - Copy connection string
   - Replace username and password

5. **Update Backend .env**:
```env
MONGODB_URI=mongodb+srv://civico_user:password@cluster.mongodb.net/civico?retryWrites=true&w=majority
```

6. **Allow All IP Addresses** (for development only):
   - Click "Network Access" in left sidebar
   - Click "ADD IP ADDRESS"
   - Enter "0.0.0.0/0"
   - Click "Confirm"

---

## 🚀 Production Deployment

### Heroku Deployment (Easiest)

#### Prerequisites
- Heroku account (free tier available)
- Git installed
- Heroku CLI installed: `npm install -g heroku`

#### Deploy Backend

```bash
# Login to Heroku
heroku login

# Create Heroku app
heroku create civico-backend

# Add MongoDB Atlas connection
heroku config:set MONGODB_URI=mongodb+srv://...

# Add other environment variables
heroku config:set API_KEY=prod_key_xyz
heroku config:set ACCESSTOKENSECRET=xxxxx
heroku config:set REFRESHTOKENSECRET=xxxxx
heroku config:set FRONTEND_URL=https://civico-frontend.netlify.app

# Deploy
cd backend/civico_backend
git push heroku main

# Check logs
heroku logs --tail
```

#### Deploy Frontend (Vercel)

```bash
# Install Vercel CLI
npm install -g vercel

# Build frontend
cd civico
npm run build

# Deploy to Vercel
vercel

# Follow prompts and set environment variables:
# - VITE_API=https://civico-backend.herokuapp.com
# - VITE_API_KEY=prod_key_xyz
```

### DigitalOcean Deployment

1. **Create Droplet**:
   - Login to DigitalOcean
   - Click "Create" → "Droplets"
   - Choose Ubuntu 20.04 LTS
   - Select Basic plan ($5/month)
   - Select closest region
   - Click "Create Droplet"

2. **SSH into Server**:
```bash
ssh root@your_droplet_ip
```

3. **Install Dependencies**:
```bash
# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs

# Install Git
apt install -y git

# Install PM2 (process manager)
npm install -g pm2

# Install Nginx
apt install -y nginx

# Install MongoDB
apt install -y mongodb
```

4. **Clone Repository**:
```bash
cd /home
git clone https://github.com/ompatalbansi/civico.git
cd civico/backend/civico_backend
```

5. **Setup Environment**:
```bash
cp .env.example .env
# Edit .env with production values
nano .env
```

6. **Start Backend with PM2**:
```bash
pm2 start src/server.js --name "civico-backend"
pm2 save
pm2 startup
```

7. **Configure Nginx**:
```bash
# Create Nginx config
nano /etc/nginx/sites-available/civico-backend

# Add:
server {
    listen 80;
    server_name your_domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable site
ln -s /etc/nginx/sites-available/civico-backend /etc/nginx/sites-enabled/

# Test Nginx
nginx -t

# Restart Nginx
systemctl restart nginx
```

8. **Setup SSL (HTTPS)**:
```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d your_domain.com
```

---

## ⚙️ Environment Configuration

### Backend .env (Complete Reference)

```env
# ========== SERVER CONFIGURATION ==========
PORT=5000                                  # Server port (default: 5000)
NODE_ENV=development                       # development | production

# ========== DATABASE ==========
# MongoDB Local
MONGODB_URI=mongodb://localhost:27017/civico

# MongoDB Atlas (Cloud)
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/civico?retryWrites=true&w=majority

# ========== API CONFIGURATION ==========
API_KEY=dev_key_123456                     # Must match frontend API_KEY
FRONTEND_URL=http://localhost:5173         # Frontend URL for CORS

# ========== JWT SECURITY ==========
# Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
ACCESSTOKENSECRET=your_random_secret_here_32_chars_min
REFRESHTOKENSECRET=another_random_secret_here_32_chars_min

# ========== FILE UPLOAD ==========
MAX_FILE_SIZE=10485760                     # 10MB in bytes
UPLOAD_PATH=./uploads                      # Directory for uploads

# ========== PRODUCTION SECURITY ==========
SECURE_COOKIES=true                        # Use HTTPS cookies
SAME_SITE=Strict                           # Cookie SameSite policy
```

### Frontend .env (Complete Reference)

```env
# ========== API CONFIGURATION ==========
VITE_API=http://localhost:5000             # Backend URL
VITE_API_KEY=dev_key_123456                # Must match backend API_KEY
VITE_EMAIL=support@civico.gov              # Support email to display

# ========== OPTIONAL ==========
# VITE_THEME_DEFAULT=light                 # Default theme: light | dark
```

---

## 🗂️ Database Setup

### Create Admin User

#### Via MongoDB Shell
```bash
# Connect to MongoDB
mongosh

# Switch to civico database
use civico

# Create admin user
db.users.insertOne({
  userName: "admin",
  password: "admin123",  // Note: Store hashed in production
  createdAt: new Date()
})

# Verify
db.users.findOne({ userName: "admin" })
```

#### Via MongoDB Compass (GUI)

1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to your MongoDB instance
3. Create database `civico`
4. Create collection `users`
5. Insert document:
```json
{
  "userName": "admin",
  "password": "admin123",
  "createdAt": {
    "$date": "2024-05-24T00:00:00Z"
  }
}
```

### Initialize Collections

```bash
# Create indexes for better performance
db.complaints.createIndex({ email: 1 }, { unique: true })
db.complaints.createIndex({ createdAt: -1 })
db.users.createIndex({ userName: 1 }, { unique: true })

# View all collections
db.getCollectionNames()

# View collection stats
db.complaints.stats()
db.users.stats()
```

---

## ✅ Verification Checklist

### Local Development Checklist

- [ ] Node.js installed (v18+)
- [ ] npm installed (v9+)
- [ ] Git installed
- [ ] MongoDB running (local or Atlas)
- [ ] Backend repository cloned
- [ ] Frontend repository cloned
- [ ] Backend .env created and configured
- [ ] Frontend .env created and configured
- [ ] Backend dependencies installed (`npm install`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Backend started (`npm run dev`)
- [ ] Frontend started (`npm run dev`)
- [ ] Frontend accessible at http://localhost:5173
- [ ] Backend API responding at http://localhost:5000/API_KEY/v1/all
- [ ] Can submit complaint successfully
- [ ] Can view complaints in admin panel
- [ ] Dark mode toggle working
- [ ] Dark mode persists on page reload

### Production Deployment Checklist

- [ ] Domain name registered
- [ ] SSL/TLS certificate obtained
- [ ] MongoDB Atlas cluster created
- [ ] Backend deployed to hosting
- [ ] Frontend deployed to hosting
- [ ] Environment variables configured
- [ ] API_KEY different from development
- [ ] ACCESSTOKENSECRET strong and random
- [ ] REFRESHTOKENSECRET strong and random
- [ ] FRONTEND_URL pointing to production URL
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Error logging setup
- [ ] Database backups configured
- [ ] Monitoring and alerts setup
- [ ] HTTPS enforced
- [ ] Database user has minimal permissions

---

## 🐛 Troubleshooting

### Backend Issues

**Error: "Cannot find module 'express'"**
```bash
# Solution: Install dependencies
cd backend/civico_backend
npm install
```

**Error: "MongoServerError: connect ECONNREFUSED"**
```bash
# Solution: Ensure MongoDB is running
# Local: mongod
# Or update MONGODB_URI to MongoDB Atlas connection string
```

**Error: "Error: listen EADDRINUSE :::5000"**
```bash
# Solution: Port already in use
# Option 1: Kill process on port 5000
lsof -i :5000
kill -9 <PID>

# Option 2: Change port in .env
PORT=5001
```

**Error: "CORS error"**
```bash
# Solution: Update FRONTEND_URL in backend .env
FRONTEND_URL=http://localhost:5173  # For local dev
FRONTEND_URL=https://yourdom.com    # For production
```

### Frontend Issues

**Error: "Unexpected token <"**
```bash
# Solution: Clear cache and restart
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Error: "API calls returning 404"**
```bash
# Solution: Check .env variables
cat .env
# Verify VITE_API and VITE_API_KEY match backend
```

**Error: "Dark mode not working"**
```bash
# Solution: Clear localStorage and restart
# Open DevTools → Application → localStorage
# Delete 'theme' key
# Reload page
```

### Database Issues

**MongoDB connection timeout**
```bash
# Check connection string format
mongodb://user:password@host:port/database

# If using Atlas, ensure:
# 1. IP whitelist includes your IP
# 2. Database user exists
# 3. Database name is correct
```

**Duplicate key error on email**
```bash
# Remove duplicate record
db.complaints.deleteOne({ email: "duplicate@example.com" })
```

---

## 📞 Support

If you encounter issues:

1. **Check DOCUMENTATION.md** in respective folder
2. **Search GitHub Issues**
3. **Create new GitHub Issue** with:
   - Error message
   - Steps to reproduce
   - Environment details
   - Screenshots/logs

---

## 🎉 Next Steps

After successful setup:

1. ✅ Explore the application
2. 📖 Read full documentation
3. 🧪 Test all features
4. 🎨 Customize colors/branding
5. 🚀 Deploy to production
6. 📊 Monitor performance
7. 🤝 Contribute improvements

---

**Happy coding! 🚀**

Last Updated: 2026-05-24
