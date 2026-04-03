# Quick Start Guide

Get the Event Requirement Posting application running in under 10 minutes!

## Prerequisites Check
```bash
# Check Node.js version (should be 16+)
node --version

# Check npm version
npm --version

# Optional: Check Git
git --version
```

## Option 1: Automated Setup (Recommended)

### Step 1: Clone Repository
```bash
git clone https://github.com/yourusername/goprat.git
cd goprat
```

### Step 2: Run Setup Script (Windows)
```bash
# For Windows - use PowerShell
.\setup.ps1
```

### Step 3: Start Both Services
```bash
# Terminal 1 - Frontend
cd frontend
npm run dev

# Terminal 2 - Backend
cd backend
npm run dev
```

### Step 4: Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health: http://localhost:5000/health

---

## Option 2: Manual Setup

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   # Create .env.local
   echo NEXT_PUBLIC_API_URL=http://localhost:5000 > .env.local
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   Output should show:
   ```
   ✓ Ready in 2.5s
   ✓ Ready on http://localhost:3000
   ```

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd ../backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create and configure .env file**
   ```bash
   # File: backend/.env
   MONGODB_URI=mongodb://localhost:27017/event_requirements
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   Output should show:
   ```
   ✓ MongoDB connected successfully
   ✓ Server running on port 5000
   ```

---

## Local MongoDB Setup

### Option A: Use MongoDB Community Server

1. **Download MongoDB Community**
   - Windows: https://www.mongodb.com/try/download/community
   - Mac: `brew install mongodb-community`
   - Linux: Follow official docs

2. **Start MongoDB**
   ```bash
   # Windows
   mongod

   # Mac
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongod
   ```

3. **Verify Connection**
   ```bash
   mongosh
   # Should show connection successful
   ```

### Option B: Use MongoDB Atlas (Cloud)

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free

2. **Create Cluster**
   - Select M0 Free tier
   - Choose region (closest to you)

3. **Create Database User**
   - Username: eventapp
   - Password: Strong password

4. **Whitelist IP**
   - Add your IP address to allow connections
   - Or select "Allow access from anywhere"

5. **Get Connection String**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/event_requirements?retryWrites=true&w=majority
   ```

6. **Update .env**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/event_requirements?retryWrites=true&w=majority
   ```

---

## Testing the Application

### Test 1: Form Navigation
1. Go to http://localhost:3000
2. Click through all 4 steps
3. Verify buttons navigate correctly

### Test 2: Event Planner Submission
1. Fill Step 1 with event details
2. Select "Event Planner" category
3. Fill Step 2: Select "Lead Planner", "5-10 years"
4. Fill Step 3: Select "$25k-50k" budget
5. Review & Submit
6. Verify success message

### Test 3: API Verification
1. Open Browser DevTools (F12)
2. Go to Network tab
3. Submit form
4. Verify POST request to `http://localhost:5000/api/requirements` returns 201
5. Check response body for saved data

### Test 4: MongoDB Verification
```bash
# Open MongoDB shell
mongosh

# Switch to database
use event_requirements

# View requirements
db.requirements.find().pretty()

# Count total
db.requirements.countDocuments()
```

---

## Troubleshooting

### Port Already in Use
```bash
# Find what's using port 5000
# Windows (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess

# Mac/Linux
lsof -i :5000

# Kill process and try again
# Change PORT in backend/.env if needed
```

### MongoDB Connection Error
```bash
# Check if MongoDB is running
# Windows: Check Services or Task Manager
# Mac: brew services list
# Linux: sudo systemctl status mongod

# Test connection
mongosh "mongodb://localhost:27017/event_requirements"

# If using Atlas, verify:
# - Correct connection string in .env
# - IP whitelist includes your IP
# - Username/password correct
```

### CORS Errors
```
Error: Access to XMLHttpRequest blocked by CORS policy

Solution:
- Check backend/.env: FRONTEND_URL=http://localhost:3000
- Restart backend server
- Clear browser cache (Ctrl+Shift+Delete)
```

### Next.js Build Errors
```bash
# Clear cache
rm -rf .next
npm run dev

# Or rebuild
npm run build
npm run dev
```

---

## Common Commands

### Frontend
```bash
cd frontend

# Start development
npm run dev

# Build for production
npm run build

# Start production build
npm start

# Lint code
npm run lint
```

### Backend
```bash
cd backend

# Start development
npm run dev

# Build TypeScript
npm run build

# Run compiled code
npm start
```

### MongoDB
```bash
# Start MongoDB shell
mongosh

# Show all databases
show dbs

# Use event_requirements database
use event_requirements

# Show collections
show collections

# Count documents
db.requirements.countDocuments()

# Find all
db.requirements.find()

# Find by category
db.requirements.find({ hiringFor: "eventPlanner" })

# Delete all (careful!)
db.requirements.deleteMany({})
```

---

## Next Steps

Once running locally:

1. **Test all features**
   - All form steps and categories
   - API endpoints with Postman/cURL
   - MongoDB data storage

2. **Customize**
   - Add more event types
   - Add more roles/positions
   - Modify styling

3. **Deploy**
   - Follow [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
   - Get live URLs for Vercel and backend host

4. **Record Demo**
   - Show form flow
   - Show API request/response
   - Show MongoDB data

---

## Project Structure Reference

```
goprat/
├── frontend/          # Next.js app
│   ├── app/          # Pages and layout
│   ├── components/   # React components
│   ├── styles/       # CSS files
│   └── package.json
├── backend/          # Node.js API
│   ├── src/
│   │   ├── models/   # MongoDB schemas
│   │   ├── routes/   # API routes
│   │   ├── controllers/ # Business logic
│   │   └── index.ts  # Server entry
│   └── package.json
└── README.md         # This file
```

---

## Getting Help

1. **Check Error Messages**
   - Browser console (frontend errors)
   - Terminal output (backend errors)
   - Network tab (API errors)

2. **Review Documentation**
   - [README.md](./README.md) - Full documentation
   - [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - API reference
   - [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) - Configuration

3. **Common Issues**
   - MongoDB not connecting: Check MONGODB_URI in .env
   - CORS errors: Verify FRONTEND_URL in backend
   - Form not submitting: Check API URL in frontend

4. **Debug with Postman**
   ```bash
   # Import these URLs to test API
   POST http://localhost:5000/api/requirements
   GET http://localhost:5000/api/requirements
   GET http://localhost:5000/api/requirements/stats
   ```

---

## Tips & Tricks

1. **Fast Restart**
   - Save keyboard shortcuts (Ctrl+C to stop, Up arrow to rerun)
   - Keep two terminals open (one for frontend, one for backend)

2. **Database Inspection**
   - Use MongoDB Compass for visual database management
   - Download from: https://www.mongodb.com/products/compass

3. **API Testing**
   - Use Postman: https://www.postman.com/
   - Quick cURL: `curl http://localhost:5000/api/requirements`

4. **Code Changes**
   - Frontend: Auto-refreshes on save (hot reload)
   - Backend: Restart server on changes (or use ts-node-dev)

---

## Success Checklist

- [ ] Frontend running at localhost:3000
- [ ] Backend running at localhost:5000  
- [ ] MongoDB connected and working
- [ ] Can navigate through form steps
- [ ] Can submit form successfully
- [ ] Can see data in MongoDB
- [ ] API requests in DevTools show 201 status
- [ ] No console errors in frontend or backend

You're ready to start developing! 🚀
