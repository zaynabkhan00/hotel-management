# Hotel Management System - Developer Documentation

## Overview
This is a full-stack Hotel Management System built using the MERN stack (MongoDB, Express, React, Node.js). It features role-based access control for Admins, Staff, and Guests, real-time notifications, and comprehensive management of rooms, bookings, and billing.

## Technology Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide React, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **Real-time**: Socket.io.
- **Authentication**: JWT (JSON Web Tokens) & Bcrypt.

## Project Structure
```
e:/Hotel-management/
├── Backend/
│   ├── Connection/       # Database connection
│   ├── Middleware/       # Auth, Logger, File Upload
│   ├── Model/           # Mongoose Schemas (Admin, Guest)
│   ├── Routes/          # API Routes (Admin, Staff, Guest)
│   └── uploads/         # Static file serving
├── Frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── layouts/     # Dashboard layouts
│   │   ├── pages/       # Page views
│   │   └── context/     # Auth & Socket context
```

## Setup & Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### Backend Setup
1. Navigate to `/Backend`.
2. Install dependencies: `npm install`.
3. Start the server: `node index.js`.
4. Server runs on `http://localhost:3000`.

### Frontend Setup
1. Navigate to `/Frontend`.
2. Install dependencies: `npm install`.
3. Start development server: `npm run dev`.
4. App runs on `http://localhost:5173`.

## Key Features & Security
- **Authentication**: All protected routes require a JWT token in cookies.
- **Authorization**: Middleware checks for roles `AuthorizeRoles('Admin', 'Staff')`.
- **Encryption**: Passwords are hashed using `bcrypt` (Salt rounds: 10).
- **Validation**: Input validation on key endpoints.

## API Endpoints (Key)
- **Auth**: `/users/login`, `/users/register`.
- **Rooms**: `/rooms/getallrooms`, `/rooms/addroom`.
- **Bookings**: `/reservations/addreservation`.
- **Invoices**: `/invoices/create`.

## Testing
- Manual testing via Postman.
- Frontend testing via browser interaction.

## Scalability
- The backend is stateless (JWT), allowing for horizontal scaling behind a load balancer.
- Database access is modularized via Mongoose models.
"# hotel-management" 
