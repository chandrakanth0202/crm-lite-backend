## CRM-LITE Backend

Backend for CRM-LITE, a simple CRM system to manage leads, follow-ups, and notes.

# Features

User authentication (Signup / Login) using JWT

Leads management (Create, Read, Update, Delete)

Notes management (append-only timeline per lead)

Lead badges: Today / Overdue

Filters: by status or due today

SQLite database for storage

RESTful API design

# Folder Structure
backend/
├── src/
│   ├── index.js          # Entry point
│   ├── config/
│   │    └── db.js        # SQLite connection
│   ├── routes/
│   │    ├── auth.js
│   │    ├── leads.js
│   │    └── notes.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── utils/
├── package.json
└── .env

Environment Variables (.env)

##  Create a .env file in the backend root:

PORT=5000
JWT_SECRET=your_jwt_secret


PORT → port for backend server

JWT_SECRET → secret key for JWT authentication

Database Schema (SQLite)
Users Table
Column	Type
id	INTEGER PRIMARY KEY AUTOINCREMENT
email	TEXT UNIQUE NOT NULL
passwordHash	TEXT NOT NULL
Leads Table
Column	Type
id	INTEGER PRIMARY KEY AUTOINCREMENT
name	TEXT NOT NULL
company	TEXT
email	TEXT
phone	TEXT
status	TEXT (New, Contacted, Negotiating, Won, Lost)
nextFollowUp	TEXT (YYYY-MM-DD)
createdAt	TEXT
updatedAt	TEXT
Notes Table
Column	Type
id	INTEGER PRIMARY KEY AUTOINCREMENT
leadId	INTEGER REFERENCES Leads(id)
authorId	INTEGER REFERENCES Users(id)
body	TEXT NOT NULL
createdAt	TEXT
API Endpoints
Auth
Method	Endpoint	Body	Description
POST	/api/auth/signup	{email, password}	Register a new user
POST	/api/auth/login	{email, password}	Login and get JWT
Leads
Method	Endpoint	Body / Params	Description
GET	/api/leads	?status=&dueToday=true	List leads with filters
POST	/api/leads	{name, company, email, phone, status, nextFollowUp}	Create a new lead
PUT	/api/leads/:id	{status, nextFollowUp}	Update lead details
DELETE	/api/leads/:id		Delete a lead
Notes
Method	Endpoint	Body	Description
GET	/api/notes/:leadId		Get all notes for a lead
POST	/api/notes	{leadId, body}	Add a note to a lead
Run Backend

# Navigate to the backend folder:

cd backend


# Install dependencies:

npm install


# Run backend server:

npm run dev


Backend will run on http://localhost:5000

Backend Test Screenshots

# Included screenshots of:

User signup/login

CRUD operations on leads

Adding notes

Filters working

Status updates showing Today/Overdue badges

# Screenshots

https://drive.google.com/drive/folders/1754Z9z35NfJhYbo7GVJ3Kqy5hfTTjJjR?usp=sharing

## Notes

.env should not be pushed to GitHub.

SQLite database file (crm.db) can be committed for demo purposes or generated automatically on first run.

node_modules/ is ignored via .gitignore
