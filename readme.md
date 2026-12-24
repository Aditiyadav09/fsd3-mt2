# Campus Facility Complaint Management System

A full-stack MERN application for submitting and managing campus facility complaints.

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Set `MONGO_URI` to a MongoDB connection string using the `CampusComplaintDB` database.

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api` to `http://localhost:5001` locally. For deployment, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL`.


## Live Deployment

- **Frontend:** [Campus Event Registration](https://fsd3-mt2-1-vadn.onrender.com)
- **Backend API health:** [Check API](https://fsd3-mt2-qp40.onrender.com/api/health)

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/complaints` | List complaints |
| POST | `/api/complaints` | Create a complaint |
| GET | `/api/complaints/:id` | Get one complaint |
| PUT | `/api/complaints/:id` | Update a complaint |
| DELETE | `/api/complaints/:id` | Delete a complaint |
| GET | `/api/dashboard` | Get dashboard counts |
| GET | `/api/health` | Check API health |