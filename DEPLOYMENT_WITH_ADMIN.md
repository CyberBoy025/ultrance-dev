# 🚀 Deploying with Admin Panel on Hostinger

## Overview

Your admin panel requires **Node.js hosting** because it uses:
- ✅ API routes (`/api/admin/*`)
- ✅ Database (Prisma with SQLite)
- ✅ Authentication (NextAuth)
- ✅ Server-side rendering

## Deployment Options

### Option 1: Hostinger VPS (Recommended for Admin Panel)

Hostinger VPS plans support Node.js and give you full control.

#### Step 1: Get Hostinger VPS

1. Purchase a Hostinger VPS plan
2. You'll get SSH access to your server

#### Step 2: Connect to Your VPS

```bash
ssh root@your-server-ip
```

#### Step 3: Install Node.js and PM2

```bash
# Update system
apt update && apt upgrade -y

# Install Node.js (version 18 or 20)
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Install PM2 (process manager)
npm install -g pm2

# Install Git
apt install -y git
```

#### Step 4: Clone and Setup Your Project

```bash
# Navigate to web directory
cd /var/www

# Clone your project (or upload via SFTP)
git clone <your-repo-url> ultrance-dev
cd ultrance-dev

# Install dependencies
npm install

# Generate Prisma client
npm run prisma:generate

# Build the project
npm run build
```

#### Step 5: Setup Database

```bash
# SQLite is already included, but for production, consider PostgreSQL
# For now, copy your dev.db or run migrations
npm run prisma:migrate

# Or copy your existing database
# scp dev.db root@your-server:/var/www/ultrance-dev/
```

#### Step 6: Setup Environment Variables

Create `.env` file:

```bash
nano .env
```

Add your environment variables:
```env
DATABASE_URL="file:./prisma/prod.db"
NEXTAUTH_SECRET="your-secret-key-here-minimum-32-characters"
NEXTAUTH_URL="https://yourdomain.com"
```

Generate a secret:
```bash
openssl rand -base64 32
```

#### Step 7: Start with PM2

```bash
# Start the application
pm2 start npm --name "ultrance-dev" -- start

# Make it start on boot
pm2 startup
pm2 save

# Check status
pm2 status
pm2 logs ultrance-dev
```

#### Step 8: Setup Nginx Reverse Proxy

```bash
# Install Nginx
apt install -y nginx

# Create Nginx config
nano /etc/nginx/sites-available/ultrance-dev
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:
```bash
ln -s /etc/nginx/sites-available/ultrance-dev /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

#### Step 9: Setup SSL (Let's Encrypt)

```bash
# Install Certbot
apt install -y certbot python3-certbot-nginx

# Get SSL certificate
certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Option 2: Hostinger Business Hosting (Node.js Support)

Some Hostinger Business plans support Node.js apps.

#### Steps:

1. **Enable Node.js** in hPanel
2. **Upload your project** via FTP/SFTP to your hosting directory
3. **Install dependencies** via SSH:
   ```bash
   npm install
   npm run prisma:generate
   npm run build
   ```
4. **Setup environment variables** in hPanel or `.env` file
5. **Start the app** - Hostinger may have a Node.js app manager in hPanel

### Option 3: Hybrid Approach (Recommended)

Deploy **public pages as static** and **admin panel separately**:

1. **Public site**: Deploy static export to Hostinger Shared Hosting (`public_html`)
2. **Admin panel**: Deploy full Node.js app to subdomain like `admin.yourdomain.com`

This way:
- ✅ Public site is fast and cheap (static hosting)
- ✅ Admin panel has full functionality (Node.js)
- ✅ Better security (admin on separate subdomain)

#### Setup Subdomain:

1. Create subdomain in Hostinger hPanel: `admin.yourdomain.com`
2. Point it to a VPS or Node.js hosting
3. Deploy admin app there
4. Update `NEXTAUTH_URL` to `https://admin.yourdomain.com`

## Database Considerations

### Current Setup (SQLite)
- ✅ Works for development
- ⚠️ Not ideal for production (concurrency issues)
- 📁 Database file: `prisma/dev.db`

### Production Recommendation: PostgreSQL

1. **Install PostgreSQL on VPS**:
   ```bash
   apt install -y postgresql postgresql-contrib
   ```

2. **Create database**:
   ```bash
   sudo -u postgres psql
   CREATE DATABASE ultrance_dev;
   CREATE USER ultrance_user WITH PASSWORD 'your-secure-password';
   GRANT ALL PRIVILEGES ON DATABASE ultrance_dev TO ultrance_user;
   \q
   ```

3. **Update Prisma schema**:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

4. **Update .env**:
   ```env
   DATABASE_URL="postgresql://ultrance_user:your-password@localhost:5432/ultrance_dev"
   ```

5. **Run migrations**:
   ```bash
   npm run prisma:migrate
   ```

## Environment Variables Checklist

Create `.env` file in your project root:

```env
# Database
DATABASE_URL="file:./prisma/prod.db"  # or PostgreSQL URL

# NextAuth
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="https://yourdomain.com"

# Optional: If using external services
# SMTP settings for email notifications
# etc.
```

## Security Checklist

- [ ] Change default admin password
- [ ] Use strong `NEXTAUTH_SECRET` (32+ characters)
- [ ] Use HTTPS (SSL certificate)
- [ ] Keep Node.js and dependencies updated
- [ ] Use PostgreSQL instead of SQLite for production
- [ ] Set up regular database backups
- [ ] Configure firewall (only allow SSH, HTTP, HTTPS)
- [ ] Use environment variables (never commit secrets)

## Admin Panel Features

Your admin panel includes:
- 📊 **Dashboard**: Statistics and overview
- 📝 **Blog Management**: Create, edit, publish blog posts
- 🚀 **Project Management**: Manage portfolio projects
- 📅 **Bookings**: Manage Calendly booking requests
- 📧 **Messages**: View contact form submissions
- ⚙️ **Settings**: Site configuration

## Troubleshooting

### Admin Panel Not Loading

1. Check Node.js is running: `pm2 status`
2. Check logs: `pm2 logs ultrance-dev`
3. Verify environment variables are set
4. Check database connection
5. Verify NEXTAUTH_SECRET is set

### Database Errors

1. Check `DATABASE_URL` in `.env`
2. Run migrations: `npm run prisma:migrate`
3. Generate Prisma client: `npm run prisma:generate`
4. Check file permissions on SQLite database

### Authentication Not Working

1. Verify `NEXTAUTH_SECRET` is set (minimum 32 characters)
2. Check `NEXTAUTH_URL` matches your domain
3. Clear browser cookies and try again
4. Check server logs for errors

## Quick Deploy Script

Save this as `deploy.sh`:

```bash
#!/bin/bash
cd /var/www/ultrance-dev
git pull origin main
npm install
npm run prisma:generate
npm run build
pm2 restart ultrance-dev
echo "Deployment complete!"
```

Make it executable:
```bash
chmod +x deploy.sh
```

Use it to deploy updates:
```bash
./deploy.sh
```

## Need Help?

- Check PM2 logs: `pm2 logs ultrance-dev`
- Check Nginx logs: `tail -f /var/log/nginx/error.log`
- Check system resources: `htop` or `df -h`
- Test database connection: `npm run prisma:studio` (local)

---

**Recommended Setup**: Use VPS for admin panel, static export for public site on subdomain or separate domain.

