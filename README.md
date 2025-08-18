# CRM-LITE Backend

This is the backend for the **CRM-LITE** application — a simple CRM system for tracking leads, follow-ups, and notes.

## Features

- User authentication (Signup / Login) with JWT
- Leads management (CRUD)
- Notes management (append-only timeline)
- Lead badges: `Today` / `Overdue`
- Filters: by status or due today
- SQLite database

---

## Folder Structure

backend/
├─ src/
│ ├─ index.js # Entry point
│ ├─ config/db.js # Database connection
│ ├─ routes/
│ │ ├─ auth.js
│ │ ├─ leads.js
│ │ └─ notes.js
│ └─ middleware/ # Optional JWT middleware
├─ package.json
└─ crm.db # SQLite database

API Endpoints
Authentication
Method	Endpoint	Description
POST	/api/auth/signup	Register new user
POST	/api/auth/login	Login and get JWT token

## API Endpoints

Authentication
| Method | Endpoint           | Description                 |
| ------ | ------------------ | --------------------------- |
| POST   | `/api/auth/signup` | Register a new user         |
| POST   | `/api/auth/login`  | Login and receive JWT token |

Leads
| Method | Endpoint         | Description                                             |
| ------ | ---------------- | ------------------------------------------------------- |
| GET    | `/api/leads`     | Get all leads (optional query: `?status=New&due=today`) |
| POST   | `/api/leads`     | Add a new lead                                          |
| PUT    | `/api/leads/:id` | Update lead (status, nextFollowUp)                      |
| DELETE | `/api/leads/:id` | Delete a lead                                           |

Notes
| Method | Endpoint             | Description              |
| ------ | -------------------- | ------------------------ |
| GET    | `/api/notes/:leadId` | Get all notes for a lead |
| POST   | `/api/notes/:leadId` | Add a note to a lead     |


## Badge Rules

Today: nextFollowUp is today

Overdue: nextFollowUp is in the past and status is not Won or Lost

 ## Testing

Use Postman or Insomnia to test all endpoints

Verify:

Adding leads sets badges correctly

Notes are append-only

Filters by status and due today work correctly

## Dependencies

express – Node.js backend framework

cors – Cross-Origin Resource Sharing

dotenv – Environment variables

sqlite3 – Database

bcrypt – Password hashing

jsonwebtoken – JWT authentication

