# Event Requirement Posting System

Live Link:-https://gopratle1.vercel.app/

A full-stack application built with Next.js (frontend) and Node.js + Express + MongoDB (backend) for posting and managing event staffing requirements across three categories: Event Planners, Performers, and Crew.

## 📋 Project Overview

This system allows users to post requirements for events through a multi-step form that adapts based on the category of hire. The form includes:

- **Step 1**: Event basics (name, type, date/range, location, venue, hiring category)
- **Step 2**: Category-specific initial requirements
- **Step 3**: Category-specific additional requirements
- **Step 4**: Review and submit

## 🏗️ Project Structure

```
goprat/
├── frontend/                    # Next.js frontend application
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── EventForm.tsx      # Main form component
│   │   └── steps/             # Step components
│   │       ├── Step1EventBasics.tsx
│   │       ├── Step2CategorySpecific.tsx
│   │       ├── Step3CategorySpecific.tsx
│   │       └── Step4Submission.tsx
│   ├── styles/                # Component styles
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── .gitignore
│
└── backend/                     # Node.js/Express backend
    ├── src/
    │   ├── models/            # MongoDB models
    │   │   └── Requirement.ts
    │   ├── routes/            # Express routes
    │   │   └── requirements.ts
    │   ├── controllers/       # Route controllers
    │   │   └── requirementController.ts
    │   ├── middlewares/       # Express middlewares
    │   │   └── errorHandler.ts
    │   ├── config/            # Configuration files
    │   │   └── database.ts
    │   └── index.ts          # Server entry point
    ├── package.json
    ├── tsconfig.json
    ├── .env.example
    └── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Node.js v16 or higher
- npm or yarn
- MongoDB (local or Atlas cloud)
- Git

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment variables**
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```
   Frontend will be available at `http://localhost:3000`

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   Edit `.env` with your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/event_requirements?retryWrites=true&w=majority
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```
   Backend API will be available at `http://localhost:5000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Create a Requirement (POST)
```bash
POST /requirements
Content-Type: application/json

{
  "eventName": "Annual Gala 2024",
  "eventType": "wedding",
  "dateRange": {
    "type": "single",
    "date": "2024-05-15"
  },
  "location": "New York, NY",
  "venue": "Grand Ballroom",
  "hiringFor": "eventPlanner",
  "eventPlanner": {
    "position": "lead",
    "experience": "5-10",
    "budget": "25k-50k",
    "skills": "Experience with vendor management"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Requirement posted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "eventName": "Annual Gala 2024",
    "eventType": "wedding",
    ...
    "createdAt": "2024-04-03T10:00:00.000Z",
    "updatedAt": "2024-04-03T10:00:00.000Z"
  }
}
```

#### 2. Get All Requirements (GET)
```bash
GET /requirements
```

**Query Parameters:**
- `hiringFor` - Filter by category (eventPlanner, performer, crew)
- `status` - Filter by status (active, filled, closed)

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

#### 3. Get Requirement by ID (GET)
```bash
GET /requirements/:id
```

#### 4. Get Requirements by Category (GET)
```bash
GET /requirements/category/:category
```

**Categories:** eventPlanner, performer, crew

#### 5. Update Requirement (PUT)
```bash
PUT /requirements/:id
Content-Type: application/json

{
  "eventName": "Updated Event Name",
  ...
}
```

#### 6. Update Requirement Status (PATCH)
```bash
PATCH /requirements/:id/status
Content-Type: application/json

{
  "status": "filled"
}
```

**Status Options:** active, filled, closed

#### 7. Delete Requirement (DELETE)
```bash
DELETE /requirements/:id
```

#### 8. Get Statistics (GET)
```bash
GET /requirements/stats
```

**Response:**
```json
{
  "success": true,
  "statistics": {
    "total": 10,
    "active": 7,
    "filled": 2,
    "closed": 1,
    "byCategory": {
      "eventPlanner": { "total": 3, "active": 2 },
      "performer": { "total": 4, "active": 3 },
      "crew": { "total": 3, "active": 2 }
    },
    "byEventType": {
      "conference": 3,
      "wedding": 4,
      "concert": 3
    }
  }
}
```

## 🏷️ Hiring Categories

### Event Planner
- **Fields**: Position, Experience, Budget, Skills/Expertise
- **Positions**: Lead Planner, Coordinator, Assistant, Specialist
- **Experience Levels**: 0-2 years, 2-5 years, 5-10 years, 10+ years
- **Budget Ranges**: $5k-$10k, $10k-$25k, $25k-$50k, $50k-$100k, $100k+

### Performer
- **Fields**: Genre, Experience, Equipment Needed, Fee
- **Genres**: Live Band, DJ, Solo Singer, Dance, Comedy, Magic, Other
- **Experience**: Beginner, Intermediate, Advanced, Professional
- **Equipment**: Sound System, Lighting, Stage, Dressing Room, Green Room, Parking, Accommodation, Catering

### Crew
- **Fields**: Role, Experience, Team Size, Availability, Shift, Hourly Rate
- **Roles**: Setup/Teardown, Ushers, Security, Parking, Catering, Technical, Logistics
- **Experience**: Entry Level, Intermediate, Experienced
- **Shifts**: Morning, Afternoon, Evening, Flexible

## 🎨 Frontend Features

- **Multi-Step Form**: Progressive form with validation
- **Category-Adaptive Fields**: Form fields change based on hiring category selection
- **Step Indicators**: Visual progress tracking
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Validation**: Instant feedback on form fields
- **Success Messages**: Clear confirmation on successful submission
- **Loading States**: Visual feedback during submission

## 🔧 Backend Features

- **RESTful API**: Comprehensive REST endpoints
- **MongoDB Integration**: Flexible document storage
- **Error Handling**: Centralized error management
- **Request Logging**: Track all API requests
- **CORS Support**: Cross-origin request handling
- **Status Management**: Track requirement lifecycle
- **Statistics & Analytics**: Aggregated requirement data

## 🚢 Deployment

### Frontend (Vercel)

1. **Push code to GitHub**
   ```bash
   git push origin main
   ```

2. **Connect to Vercel**
   - Visit https://vercel.com
   - Import your GitHub repository
   - Set environment variables:
     ```
     NEXT_PUBLIC_API_URL=<your-backend-url>
     ```
   - Deploy

### Backend (Heroku/Railway/Render)

1. **Using Heroku**
   ```bash
   heroku login
   heroku create your-app-name
   heroku config:set MONGODB_URI=<your-mongodb-uri>
   git push heroku main
   ```

2. **Using Railway**
   - Connect GitHub repo
   - Set environment variables
   - Deploy automatically

3. **Using Render**
   - Create new Web Service
   - Connect GitHub repo
   - Set environment variables
   - Deploy

## 📝 Testing

### Manual Testing Checklist

- [ ] Form validation works correctly
- [ ] Category selection changes form fields
- [ ] All required fields are enforced
- [ ] API submissions are successful
- [ ] Data appears correctly in MongoDB
- [ ] Filtering by category works
- [ ] Status updates function properly
- [ ] Statistics are calculated correctly

### Example Test Cases

**Test 1: Event Planner Posting**
1. Select Event Planner category
2. Fill in event basics
3. Select coordinator position with 5-10 years experience
4. Set budget to $25k-$50k
5. Submit and verify in MongoDB

**Test 2: Performer Posting**
1. Select Performer category
2. Fill in event basics
3. Select Live Band genre
4. Check multiple equipment requirements
5. Submit and verify in MongoDB

**Test 3: Crew Posting**
1. Select Crew category
2. Fill in event basics
3. Select Setup/Teardown role
4. Check availability days
5. Submit and verify in MongoDB

## 🔐 Security Considerations

- Use HTTPS for all connections
- Validate all incoming data
- Sanitize input to prevent MongoDB injection
- Use environment variables for sensitive data
- Implement rate limiting for production
- Add authentication if needed (JWT tokens ready in backend)

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify MONGODB_URI in .env
- Check IP whitelist on MongoDB Atlas
- Ensure network connectivity

### CORS Errors
- Check FRONTEND_URL in backend .env
- Verify NEXT_PUBLIC_API_URL in frontend .env.local

### Form Not Submitting
- Check browser console for errors
- Verify all required fields are filled
- Ensure backend is running
- Check network tab in DevTools

## 📖 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)

## 📄 License

This project is open source and available under the MIT License.

## 👥 Support

For issues or questions, please create an issue in the GitHub repository.

---

**Built with ❤️ using Next.js, Node.js, Express, and MongoDB**
