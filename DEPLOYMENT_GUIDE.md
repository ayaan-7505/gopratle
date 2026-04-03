# Deployment Guide

Complete guide to deploy the Event Requirement Posting application to production.

## Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] API tested with Postman/cURL
- [ ] Environment variables configured
- [ ] Database backups created
- [ ] Code committed to GitHub
- [ ] All tests passing
- [ ] No console errors or warnings
- [ ] CORS configured correctly

## Frontend Deployment (Vercel)

### Step 1: Prepare Git Repository

```bash
cd frontend

# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial frontend commit"
```

### Step 2: Push to GitHub

```bash
# Create new repository on GitHub
# https://github.com/new

# Add remote and push
git remote add origin https://github.com/yourusername/goprat-frontend.git
git branch -M main
git push -u origin main
```

### Step 3: Connect to Vercel

1. **Sign up/Login to Vercel**
   - Go to https://vercel.com
   - Sign in with GitHub

2. **Import Project**
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Project**
   ```
   Framework Preset: Next.js
   Root Directory: ./
   Build Command: npm run build
   Output Directory: .next
   Install Command: npm install
   ```

4. **Set Environment Variables**
   - Click "Environment Variables"
   - Add variable:
     ```
     Name: NEXT_PUBLIC_API_URL
     Value: https://your-backend-domain.com/api
     Scope: Production, Preview, Development
     ```

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)

### Step 4: Get Vercel URL

- Your app will be available at: `https://your-project.vercel.app`
- Note this URL for backend CORS configuration

### Verify Frontend Deployment

```bash
# Test API connection
curl https://your-project.vercel.app

# Check API calls
# Open DevTools → Network tab → test form submission
```

---

## Backend Deployment (Choose One Option)

### OPTION A: Heroku Deployment

Easiest option for beginners. Includes free tier (with limitations in 2024).

#### Step 1: Install Heroku CLI

```bash
# Windows (Chocolatey)
choco install heroku-cli

# Mac (Homebrew)
brew tap heroku/brew && brew install heroku

# Linux
curl https://cli.heroku.com/install.sh | sh
```

#### Step 2: Login to Heroku

```bash
heroku login
# Browser opens for authentication
```

#### Step 3: Create Heroku App

```bash
cd backend

# Create new app
heroku create your-app-name

# Verify creation
heroku apps
```

#### Step 4: Configure Database

**Option A: Using MongoDB Atlas**

```bash
# Set MongoDB URI
heroku config:set MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/event_requirements?retryWrites=true&w=majority"

# Verify
heroku config
```

**Option B: Using Heroku with mLab (if available)**

```bash
# Add MongoDB add-on
heroku addons:create mongolab:sandbox

# Verify
heroku config
```

#### Step 5: Set Other Environment Variables

```bash
heroku config:set NODE_ENV=production
heroku config:set FRONTEND_URL=https://your-frontend.vercel.app
heroku config:set PORT=5000
```

#### Step 6: Deploy

```bash
# Deploy using Git
git push heroku main

# View logs
heroku logs --tail

# Open app
heroku open
```

#### Step 7: Verify Deployment

```bash
# Test health endpoint
curl https://your-app-name.herokuapp.com/health

# Should return: {"status":"OK"}
```

---

### OPTION B: Railway Deployment

Modern alternative with good free tier (includes $5/month credit).

#### Step 1: Create Railway Account

- Go to https://railway.app
- Sign up with GitHub

#### Step 2: Create New Project

1. Click "New Project"
2. Select "GitHub Repo"
3. Choose your backend repository

#### Step 3: Configure Build Settings

Railway auto-detects Node.js. Verify in Settings:
```
Build Command: npm install && npm run build
Start Command: npm start
```

#### Step 4: Add Environment Variables

In Railway dashboard:
1. Settings → Variables
2. Add each variable:
   ```
   MONGODB_URI = mongodb+srv://...
   PORT = 5000
   NODE_ENV = production
   FRONTEND_URL = https://your-frontend.vercel.app
   ```

#### Step 5: Deploy

- Railway auto-deploys when you push to main
- Check Deployments tab for status

#### Step 6: Get Railway URL

- Copy public URL from Railway dashboard
- Format: `https://projectname-production.railway.app`

---

### OPTION C: Render Deployment

Good free tier with 750 hours per month.

#### Step 1: Create Render Account

- Go to https://render.com
- Sign up with GitHub

#### Step 2: Create Web Service

1. New → Web Service
2. Connect GitHub repo (backend folder)
3. Name: `event-requirements-api`

#### Step 3: Configure Service

```
Environment: Node
Build Command: npm install && npm run build
Start Command: npm start
Plan: Free
```

#### Step 4: Add Environment Variables

In Settings → Environment:
```
MONGODB_URI = mongodb+srv://...
PORT = 5000
NODE_ENV = production
FRONTEND_URL = https://your-frontend.vercel.app
```

#### Step 5: Deploy

- Render auto-deploys on push
- Watch Build Logs for errors

#### Step 6: Get Render URL

- Copy from Service URL: `https://projectname.onrender.com`

---

## Post-Deployment Configuration

### Update Frontend with Backend URL

If backend URL wasn't set during deployment:

**For Vercel:**
1. Go to Project Settings
2. Environment Variables
3. Update `NEXT_PUBLIC_API_URL` to your backend URL
4. Redeploy

**Command:**
```bash
# or use Vercel CLI
vercel env add NEXT_PUBLIC_API_URL
```

### Test Full Integration

```bash
# 1. Test Frontend loads
curl https://your-frontend.vercel.app

# 2. Test Backend API
curl https://your-backend-url.com/health

# 3. Test Full Flow
# Go to frontend → fill form → submit
# Check Network tab → POST to /api/requirements

# 4. Verify Database
mongodbsh "mongodb+srv://..."
use event_requirements
db.requirements.find()
```

### Monitor Logs

**Vercel Frontend:**
```bash
# View logs
vercel logs <project-name>

# Watch logs
vercel logs <project-name> --follow
```

**Heroku Backend:**
```bash
# View recent logs
heroku logs --tail

# Filter errors
heroku logs --tail | grep ERROR
```

**Railway/Render:**
- Check dashboard for real-time logs

---

## Production Best Practices

### Security

1. **Environment Variables**
   - Never commit .env
   - Use platform secrets (Vercel, Heroku, etc.)
   - Rotate secrets regularly

2. **Database**
   - Use MongoDB Atlas with strong passwords
   - Enable IP whitelist
   - Regular backups
   - Monitor database usage

3. **CORS**
   - Restrict to production domains only
   - Review CORS headers
   - Don't use `*` in production

### Performance

1. **Frontend Optimization**
   - Enable gzip compression (Vercel does this)
   - Optimize images
   - Code splitting
   - Caching headers

2. **Backend Optimization**
   - Add database indexing
   - Implement caching
   - Pagination for large datasets
   - Rate limiting

3. **Monitoring**
   - Set up error tracking (Sentry)
   - Monitor API response times
   - Track database performance
   - Setup alerts

### Backups

1. **Database Backups**
   ```bash
   # MongoDB Atlas automatic backups
   # Go to Cluster → Backup
   # Enable automatic backups
   ```

2. **Code Backups**
   - Always push to GitHub
   - Create releases/tags

3. **Disaster Recovery**
   - Document recovery procedures
   - Test restore process
   - Keep backup of database dumps

---

## Troubleshooting Deployment

### Frontend Issues

**Blank Page**
- Check browser console for errors
- Verify API URL is correct
- Check CORS configuration

**API Not Found**
```
Solution:
- Update NEXT_PUBLIC_API_URL in Vercel
- Ensure backend URL is correct
- Redeploy frontend
```

**Build Failed**
```bash
# Check build logs
# Verify package.json dependencies
# Test locally: npm run build
```

### Backend Issues

**Application Crashed**
```bash
# View logs to find error
heroku logs --tail
# or check Render/Railway logs

# Common causes:
# - MongoDB connection failed
# - Missing environment variables
# - Port already in use
```

**Database Connection Error**
```
Solution:
- Verify MONGODB_URI format
- Check IP whitelist on MongoDB Atlas
- Test connection string locally
- Verify database name
```

**CORS Errors**
```
Solution:
- Update FRONTEND_URL in backend
- Restart backend
- Clear browser cache
```

---

## Scaling & Performance

### When You Need to Scale

1. **Upgrade Database**
   - MongoDB Atlas: Upgrade cluster tier
   - Monitor connection limits
   - Enable sharding if needed

2. **Upgrade Backend**
   - Move from free to paid tier
   - Increase memory/CPU
   - Add horizontal scaling

3. **Add Caching**
   - Redis for session storage
   - CDN for static files
   - Database query caching

4. **Database Optimization**
   - Add indexes on frequently queried fields
   - Archive old requirements
   - Monitor query performance

---

## Domain Names

### Connect Custom Domain

**Vercel Frontend:**
1. Project Settings → Domains
2. Add custom domain
3. Update DNS records (instructions provided)
4. Wait for SSL (24 hours)

**Backend (Heroku/Railway):**
1. Add domain in service settings
2. Update DNS CNAME record
3. SSL auto-enabled

Example DNS Records:
```
Frontend: example.com CNAME yourdomain.vercel.app
Backend: api.example.com CNAME yourdomain.herokuapp.com
```

---

## CI/CD Pipeline

### Automatic Deployments

Vercel and Railway auto-deploy on push to main:

```
GitHub Push → Cloud Provider Build → Tests → Deploy
```

### Manual Deployments

If needed:

**Vercel:**
```bash
npm install -g vercel
vercel --prod
```

**Heroku:**
```bash
git push heroku main
```

**Railway/Render:**
- Manual redeploy from dashboard

---

## Monitoring & Alerts

### Setup Monitoring

1. **Vercel Analytics**
   - Built-in Web Analytics
   - Monitoring → Configure
   - View performance metrics

2. **Error Tracking**
   - Add Sentry: https://sentry.io
   - Get DSN from Sentry
   - Integrate into backend

3. **Database Monitoring**
   - MongoDB Atlas monitoring
   - Set up alerts for high CPU
   - Monitor connection count

4. **Uptime Monitoring**
   - Use https://www.uptimerobot.com
   - Monitor health endpoints
   - Get alerts on downtime

---

## Success Verification

Complete this checklist to confirm successful deployment:

- [ ] Frontend accessible at HTTPS URL
- [ ] Backend API returning 200 on /health
- [ ] Form submission works end-to-end
- [ ] Data persists in production database
- [ ] No CORS errors in browser
- [ ] API logs show successful requests
- [ ] Database backups configured
- [ ] Monitoring/alerts setup
- [ ] Custom domain connected (optional)
- [ ] HTTPS/SSL enabled everywhere

---

## Next Steps

After successful deployment:

1. **Share with others**
   - Get feedback from users
   - Gather feature requests

2. **Monitor & Iterate**
   - Watch error logs
   - Optimize based on usage
   - Add requested features

3. **Record Demo**
   - Record 5-7 min video
   - Show all features
   - Share on GitHub

4. **Document**
   - Keep README updated
   - Document any customizations
   - Create issues for improvements

Good luck with your deployment! 🚀
