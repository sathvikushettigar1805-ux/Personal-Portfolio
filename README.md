# Personal Portfolio Website

A full-stack personal portfolio built with React, Express.js, and MongoDB. Projects are stored in and served from a MongoDB database (not hardcoded), and the contact form saves messages directly to the database through a REST API.

**Live Site:** https://personal-portfolio-taupe-six-34.vercel.app
**Live API:** https://sathvik-portfolio-api.onrender.com/api

---

## Tech Stack

**Frontend**
- React (Vite)
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**Deployment**
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## Architecture

```
React Frontend (Vercel)
        │
        ▼  HTTP requests
Express REST API (Render)
        │
        ▼  Mongoose
MongoDB Atlas
```

The frontend never talks to the database directly — all data flows through the Express REST API.

- **Projects**: `React → GET /api/projects → Express → MongoDB`
- **Contact Form**: `React → POST /api/contact → Express (validated) → MongoDB`

---

## Features

- Home, About, Skills, Projects, Certifications, and Contact sections
- Responsive navigation with mobile hamburger menu
- Projects loaded dynamically from MongoDB (not hardcoded)
- Contact form with client- and server-side validation, saved to MongoDB
- Certificate viewer with support for multiple images per certification
- Resume download and view-in-browser buttons
- Scroll-reveal animations with reduced-motion support
- Fully responsive across mobile, tablet, and desktop
- Accessible: skip-to-content link, keyboard navigation, visible focus states, alt text

---

## Project Structure

```
Personal-Portfolio/
├── client/                  React frontend (Vite)
│   ├── public/
│   │   ├── resume.pdf
│   │   └── certificates/
│   └── src/
│       ├── components/      Reusable UI components
│       ├── sections/        Page sections (Home, About, Projects, etc.)
│       ├── services/        API call layer (axios)
│       ├── hooks/           Custom React hooks
│       ├── styles/          CSS files
│       └── constants.js     Static site content
│
└── server/                  Express backend
    ├── config/               MongoDB connection
    ├── models/                Mongoose schemas
    ├── controllers/          Route logic
    ├── routes/                API endpoints
    ├── middleware/           Validation & error handling
    └── seed/                  Script to populate MongoDB with project data
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|--------------|
| GET | `/api/health` | Health check |
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/featured` | Get featured projects only |
| GET | `/api/projects/:id` | Get a single project |
| POST | `/api/contact` | Submit a contact message |

---

## Running Locally

### Prerequisites
- Node.js (v18+)
- A MongoDB Atlas account (or local MongoDB instance)

### 1. Clone the repository
```bash
git clone https://github.com/sathvikushettigar1805-ux/Personal-Portfolio.git
cd Personal-Portfolio
```

### 2. Set up the backend
```bash
cd server
npm install
```

Create a `.env` file in `server/` (use `.env.example` as a reference):
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
CLIENT_URL=http://localhost:5173
```

Seed the database with sample project data:
```bash
npm run seed
```

Start the backend:
```bash
npm run dev
```
The API will run at `http://localhost:5000`.

### 3. Set up the frontend

Open a new terminal:
```bash
cd client
npm install
```

Create a `.env` file in `client/` (use `.env.example` as a reference):
```
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```
The site will run at `http://localhost:5173`.

---

## Environment Variables

**server/.env**
| Variable | Description |
|----------|--------------|
| `MONGO_URI` | MongoDB Atlas connection string |
| `PORT` | Port for the Express server (default: 5000) |
| `CLIENT_URL` | Frontend URL, used for CORS |

**client/.env**
| Variable | Description |
|----------|--------------|
| `VITE_API_BASE_URL` | Base URL of the backend API |

Neither `.env` file is committed to GitHub. See `.env.example` in each folder for the required variable names.

---

## Deployment

- **Frontend** is deployed on Vercel, with `VITE_API_BASE_URL` set to the live Render API URL.
- **Backend** is deployed on Render, with `MONGO_URI` and `CLIENT_URL` set as environment variables in the Render dashboard.
- **Database** is hosted on MongoDB Atlas.

---

## Author

**Sathvik U Shettigar**
Computer Science Engineering Student

- GitHub: [@sathvikushettigar1805-ux](https://github.com/sathvikushettigar1805-ux)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/)
