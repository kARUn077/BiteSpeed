# Bitespeed Identity Reconciliation Service

A web service that identifies and keeps track of customer identity across multiple purchases by reconciling different email addresses and phone numbers to the same person.

## Features

- Identity reconciliation based on email and phone number
- Automatic linking of contacts with shared information
- Primary and secondary contact management
- RESTful API endpoint

## Tech Stack

- Node.js with JavaScript
- Express.js
- PostgreSQL
- Deployed on: Render.com

## 🚀 Live Endpoint

**Hosted URL:** https://bitespeed-fgzw.onrender.com

**API Endpoint:** `POST https://bitespeed-fgzw.onrender.com/identify`

## Setup

1. **Clone the repository**

2. **Install dependencies:**
```bash
npm install
```

3. **Setup PostgreSQL Database:**
   - Use local PostgreSQL or free cloud service (Railway/Neon/Supabase)
   - Copy `.env.example` to `.env`
   - Update `DATABASE_URL` with your database credentials

4. **Run database migrations:**
```bash
npm run migrate
```

5. **Start the server:**
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server will run on `http://localhost:3000`

For detailed setup guide in Hindi, see [SETUP_GUIDE.md](SETUP_GUIDE.md)

## API Endpoint

### POST /identify

Identifies and consolidates customer contact information.

**Request Body:**
```json
{
  "email": "string (optional)",
  "phoneNumber": "string (optional)"
}
```

**Response:**
```json
{
  "contact": {
    "primaryContatctId": 1,
    "emails": ["lorraine@hillvalley.edu", "mcfly@hillvalley.edu"],
    "phoneNumbers": ["123456"],
    "secondaryContactIds": [23]
  }
}
```

## Deployment

**Option 1: Render.com (Recommended)**
1. Push code to GitHub
2. Create new Web Service on Render
3. Add PostgreSQL database
4. Set `DATABASE_URL` environment variable
5. Deploy automatically

**Option 2: Railway.app**
1. Push code to GitHub
2. Create new project on Railway
3. Add PostgreSQL plugin
4. Deploy

## ✅ Current Deployment Status

✓ **Live on Render.com**
- URL: https://bitespeed-fgzw.onrender.com
- Database: PostgreSQL on Neon.tech
- Status: Active and running

## Testing

Use the [test-requests.http](test-requests.http) file with REST Client extension in VS Code, or use Postman/Thunder Client to test the API.

### Example Requests

**Request 1: New Contact**
```bash
curl -X POST https://bitespeed-fgzw.onrender.com/identify \
  -H "Content-Type: application/json" \
  -d '{"email":"lorraine@hillvalley.edu","phoneNumber":"123456"}'
```

**Response:**
```json
{
  "contact": {
    "primaryContatctId": 1,
    "emails": ["lorraine@hillvalley.edu"],
    "phoneNumbers": ["123456"],
    "secondaryContactIds": []
  }
}
```

**Request 2: Linked Contact (Same Phone)**
```bash
curl -X POST https://bitespeed-fgzw.onrender.com/identify \
  -H "Content-Type: application/json" \
  -d '{"email":"mcfly@hillvalley.edu","phoneNumber":"123456"}'
```

**Response:**
```json
{
  "contact": {
    "primaryContatctId": 1,
    "emails": ["lorraine@hillvalley.edu", "mcfly@hillvalley.edu"],
    "phoneNumbers": ["123456"],
    "secondaryContactIds": [2]
  }
}
```

## Local Development

1. Clone repo
2. Setup `.env` with local PostgreSQL
3. Run `npm run migrate`
4. Run `npm run dev`
5. Server starts at `http://localhost:3000`

## Admin Endpoints (Local Testing)

- `GET /contacts` - Get all contacts
- `GET /contacts/:id` - Get specific contact
- `DELETE /contacts` - Clear all contacts
- `DELETE /contacts/:id` - Delete specific contact
- `GET /health` - Health check

## Database Schema

**Contact Table:**
- `id` - Primary key
- `phoneNumber` - Customer phone number (optional)
- `email` - Customer email (optional)
- `linkedId` - ID of linked primary contact (optional)
- `linkPrecedence` - "primary" or "secondary"
- `createdAt` - Timestamp
- `updatedAt` - Timestamp
- `deletedAt` - Soft delete timestamp (optional)
## Project Structure

```
src/
├── server.js           # Entry point
├── app.js              # Express app configuration
├── config/
│   └── database.js     # Database connection
├── database/
│   ├── migrate.js      # Schema migration
│   └── clear.js        # Clear database utility
├── controllers/
│   ├── identifyController.js
│   └── adminController.js
├── services/
│   └── identifyService.js      # Core business logic
└── routes/
    ├── identify.js
    └── admin.js

public/                # Frontend UI
├── index.html
├── style.css
└── app.js

.env                   # Environment variables (not in git)
.env.example          # Template for environment variables
package.json
README.md
```

## Key Implementation Details

### Linking Logic
- Contacts with same **email OR phone** are automatically linked
- **First contact** created is "primary"
- **Later contacts** with matching info become "secondary"
- If two primaries match → **older one stays primary**, newer becomes secondary

### Response Format
- **primaryContatctId**: ID of oldest/primary contact
- **emails**: All unique emails (primary contact's email first)
- **phoneNumbers**: All unique phone numbers (primary contact's number first)
- **secondaryContactIds**: Array of all secondary contact IDs

## Submission

This project is submitted for the **Bitespeed Backend Task: Identity Reconciliation**

- GitHub: [Check repository for commits](https://github.com/kARUn0/BitespeedBackend)
- Live API: https://bitespeed-fgzw.onrender.com/identify
- Database: PostgreSQL on Neon.tech Cloud

## Author

Created as a solution for Bitespeed Backend Assignment