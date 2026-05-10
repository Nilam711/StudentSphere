# StudySphere

StudySphere is a full-stack collaborative productivity and study platform for students with:
- JWT authentication
- study rooms
- notes upload/download
- Pomodoro focus timer
- quizzes and scoring
- analytics dashboards
- profile management

## Tech Stack

- Frontend: React, Tailwind CSS, React Router DOM, Axios, Recharts, React Icons (Vite)
- Backend: Node.js, Express.js
- Database: MongoDB Atlas with Mongoose
- Auth: JWT + bcrypt password hashing
- Deploy: Vercel (frontend) + Render (backend)

## Project Structure

```
StudySphere/
  frontend/
    src/
      components/
      pages/
      layouts/
      services/
      context/
      hooks/
      charts/
      assets/
  backend/
    controllers/
    routes/
    models/
    middleware/
    config/
    utils/
    uploads/
```

## Installation Commands

### 1) Install backend

```bash
cd backend
npm install
```

### 2) Install frontend

```bash
cd ../frontend
npm install
```

## Environment Setup

### Backend `.env`

Copy `backend/.env.example` to `backend/.env`.

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/studysphere
JWT_SECRET=super_secret_jwt_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

### Frontend `.env`

Copy `frontend/.env.example` to `frontend/.env`.

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FILE_BASE_URL=http://localhost:5000
```

## Run Locally

### Backend

```bash
cd backend
npm run dev
```

### Frontend

```bash
cd frontend
npm run dev
```

## API Endpoints

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`

### Rooms
- `GET /api/rooms`
- `POST /api/rooms/create`
- `POST /api/rooms/join/:id`

### Notes
- `POST /api/notes/upload`
- `GET /api/notes`

### Quiz
- `POST /api/quiz/create`
- `POST /api/quiz/submit`

### Analytics
- `GET /api/analytics`

## Tailwind Setup (already configured)

- `tailwind.config.js`
- `postcss.config.js`
- `src/index.css` with Tailwind directives

## MongoDB Atlas Setup

1. Create a MongoDB Atlas cluster.
2. Create a database user and allow network access.
3. Copy your connection string into `MONGO_URI`.
4. Start backend and verify `MongoDB connected` in logs.

## Deployment

### Backend on Render

1. Create a new Web Service from `backend/`.
2. Build command: `npm install`
3. Start command: `npm start`
4. Add environment variables from `backend/.env.example`.
5. Set `CLIENT_URL` to your Vercel frontend domain.

### Frontend on Vercel

1. Import repository and select `frontend/` as root.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Add:
   - `VITE_API_BASE_URL=https://<your-render-url>/api`
   - `VITE_FILE_BASE_URL=https://<your-render-url>`

## Code Flow

- Authentication stores JWT in localStorage.
- Axios automatically attaches token to protected API calls.
- React `AuthContext` persists session via `/api/auth/me`.
- Protected routes enforce logged-in access.
- Dashboard and Analytics consume backend analytics data.
- Notes and profile avatar use Multer + static `/uploads`.

