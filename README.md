# Society Maintenance Tracker

A full-stack web application for managing society maintenance complaints and notices. The system provides separate dashboards for residents and administrators, allowing efficient complaint tracking, status updates, and society-wide announcements.

## Live Demo

- Frontend: https://society-maintenance-tracker-ns0mbn9px-kirti13.vercel.app/
- Backend API: https://society-maintenance-tracker-lmwr.onrender.com/

## Features

### Resident
- Register and login securely.
- Create maintenance complaints with image upload.
- Track complaint status and priority.
- View complaint history.
- Access the society notice board.

### Admin
- View and manage all complaints.
- Filter complaints by category, status, priority, and date.
- Update complaint status and priority.
- Add status notes.
- Create and delete society notices.
- View dashboard statistics.

## Tech Stack

**Frontend**
- React
- React Router
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- JWT Authentication
- Multer
- bcrypt

**Database & Services**
- PostgreSQL (Neon)
- Cloudinary (Image Storage)
- Resend (Email Service)

**Deployment**
- Frontend: Vercel
- Backend: Render

## Project Structure

```text
society-maintenance-tracker/
│
├── client/          # React frontend
├── server/          # Express backend
├── README.md
└── .gitignore
```

## Installation

### Clone the repository

```bash
git clone https://github.com/Kirti1055/society-maintenance-tracker.git
cd society-maintenance-tracker
```

### Backend

```bash
cd server
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the `server` folder and add:

```env
PORT=5000
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
OVERDUE_DAYS=7

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=your_email
```

For the frontend (production), add:

```env
VITE_API_URL=https://society-maintenance-tracker-lmwr.onrender.com
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/complaints` | Create complaint |
| GET | `/api/complaints` | Get resident complaints |
| GET | `/api/notices` | View notices |
| GET | `/api/admin/complaints` | View all complaints |
| PATCH | `/api/admin/complaints/:id/status` | Update complaint status |
| PATCH | `/api/admin/complaints/:id/priority` | Update complaint priority |
| POST | `/api/admin/notices` | Create notice |
| DELETE | `/api/admin/notices/:id` | Delete notice |

## Future Improvements

- Email notifications
- Push notifications
- Visitor management
- Maintenance payment tracking
- Mobile application