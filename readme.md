# Campus Event Registration System

A full-stack MERN application for managing campus events and student registrations.

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Set `MONGODB_URI` to a MongoDB connection string using the `CampusDB` database.

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api` to `http://localhost:5000` locally. For deployment, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL`.


## Live Deployment

- **Frontend:** [Campus Event Registration](https://fsd3-mt2-1-vadn.onrender.com)
- **Backend API health:** [Check API](https://fsd3-mt2-qp40.onrender.com/api/health)



## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/events` | List events |
| POST | `/api/events` | Create an event |
| DELETE | `/api/events/:id` | Delete an event |
| GET | `/api/registrations` | List registrations |
| POST | `/api/registrations` | Register a student |